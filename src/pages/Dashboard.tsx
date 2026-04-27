import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Clock, ListTodo, RefreshCcw, Trophy, Target, BookOpen, Code2 } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { ProgressCircle, AnimatedCounter } from "@/components/AnimatedCounter";
import { useFirebaseData } from "@/hooks/useFirebaseData";
import { useAuth } from "@/contexts/AuthContext";
import { PRELOADED_DSA, QUOTES, WEB_DEV_TOPICS, CORE_SUBJECTS, APTITUDE_CATEGORIES, type DSAQuestion } from "@/lib/dsaQuestions";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, CartesianGrid } from "recharts";

interface Task { id: string; title: string; done: boolean; due?: string; priority?: string }

const Dashboard = () => {
  const { user } = useAuth();
  const [now, setNow] = useState(new Date());
  const [questions] = useFirebaseData<Record<string, DSAQuestion>>("dsa", Object.fromEntries(PRELOADED_DSA.map((q) => [q.id, q])));
  const [webdev] = useFirebaseData<Record<string, { status?: string; completion?: number }>>("webdev", {});
  const [python] = useFirebaseData<Record<string, { status?: string }>>("python", {});
  const [core] = useFirebaseData<Record<string, string>>("core", {});
  const [apt] = useFirebaseData<Record<string, { accuracy: number; tests: number }>>("aptitude", {});
  const [tasks] = useFirebaseData<Record<string, Task>>("tasks", {});
  const [studyTime] = useFirebaseData<Record<string, Record<string, number>>>("studyTime", {});
  const [streak] = useFirebaseData<{ current: number; lastDate: string }>("streak", { current: 0, lastDate: "" });

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const qList = Object.values(questions || {});
  const dsaSolved = qList.filter((q) => q.status === "Solved" || q.status === "Revised").length;
  const dsaProgress = Math.round((dsaSolved / Math.max(qList.length, 1)) * 100);

  // WebDev now uses roadmap items keyed by phase__topic__subtopic with status
  const webEntries = Object.values(webdev || {});
  const webCompleted = webEntries.filter((w: any) => w?.status === "Completed" || w?.status === "Revised" || (typeof w?.completion === "number" && w.completion >= 100)).length;
  const webProgress = webEntries.length ? Math.round((webCompleted / webEntries.length) * 100) : 0;

  const pyEntries = Object.values(python || {});
  const pyCompleted = pyEntries.filter((p: any) => p?.status === "Completed" || p?.status === "Revised").length;
  const pythonProgress = pyEntries.length ? Math.round((pyCompleted / pyEntries.length) * 100) : 0;

  const coreTotal = CORE_SUBJECTS.reduce((sum, c) => sum + c.topics.length, 0);
  const coreCompleted = Object.values(core || {}).filter((s) => s === "Completed" || s === "Revised").length;
  const coreProgress = Math.round((coreCompleted / coreTotal) * 100);

  const aptList = Object.values(apt || {});
  const aptProgress = aptList.length ? Math.round(aptList.reduce((s, a) => s + (a.accuracy || 0), 0) / APTITUDE_CATEGORIES.length) : 0;

  const totalProgress = Math.round((dsaProgress + webProgress + pythonProgress + coreProgress + aptProgress) / 5);

  const today = now.toISOString().slice(0, 10);
  const todayMs = Object.values(studyTime?.[today] || {}).reduce((s, v) => s + v, 0);
  const hoursToday = (todayMs / 3_600_000).toFixed(1);

  const taskList = Object.values(tasks || {});
  const pendingTasks = taskList.filter((t) => !t.done).length;

  const revisionDue = qList.filter((q) => {
    if (q.status !== "Solved" && q.status !== "Revised") return false;
    if (!q.lastSolved) return true;
    const days = (Date.now() - new Date(q.lastSolved).getTime()) / 86400000;
    return days >= 7;
  }).length;

  // Weekly chart data
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().slice(0, 10);
  });
  const weekData = weekDays.map((d) => ({
    day: new Date(d).toLocaleDateString("en", { weekday: "short" }),
    hours: +(Object.values(studyTime?.[d] || {}).reduce((s, v) => s + v, 0) / 3_600_000).toFixed(2),
  }));

  // Topic completion pie
  const topics = ["DSA", "Web Dev", "Core", "Aptitude"];
  const topicValues = [dsaProgress, webProgress, coreProgress, aptProgress];
  const pieData = topics.map((name, i) => ({ name, value: topicValues[i] }));
  const COLORS = ["hsl(252 83% 60%)", "hsl(190 95% 55%)", "hsl(152 70% 45%)", "hsl(38 95% 55%)"];

  // Monthly growth
  const monthData = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    const key = d.toISOString().slice(0, 10);
    return {
      day: i + 1,
      hours: +(Object.values(studyTime?.[key] || {}).reduce((s, v) => s + v, 0) / 3_600_000).toFixed(2),
    };
  });

  const quote = QUOTES[Math.floor(now.getMinutes() / 8) % QUOTES.length];

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 lg:p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 gradient-primary opacity-20 blur-3xl rounded-full" />
        <div className="relative grid lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{now.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} · {now.toLocaleTimeString()}</p>
            <h1 className="text-3xl lg:text-5xl font-extrabold mb-2 tracking-tight">
              Welcome back, <span className="text-gradient">{user?.displayName || user?.email?.split("@")[0] || "Learner"}</span>
            </h1>
            <p className="text-muted-foreground italic mt-3 text-lg">"{quote}"</p>
          </div>
          <div className="flex items-center gap-6">
            <ProgressCircle value={totalProgress} size={140} stroke={10} label="Total" gradient="primary" />
          </div>
        </div>
      </motion.div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Daily Streak" value={<><AnimatedCounter value={streak?.current || 0} /> days</>} icon={<Flame className="w-5 h-5" />} gradient="warm" delay={0.05} />
        <StatCard title="Hours Today" value={hoursToday + "h"} icon={<Clock className="w-5 h-5" />} gradient="accent" delay={0.1} />
        <StatCard title="Pending Tasks" value={<AnimatedCounter value={pendingTasks} />} icon={<ListTodo className="w-5 h-5" />} gradient="primary" delay={0.15} />
        <StatCard title="Revision Due" value={<AnimatedCounter value={revisionDue} />} icon={<RefreshCcw className="w-5 h-5" />} gradient="success" delay={0.2} />
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { title: "DSA", value: dsaProgress, icon: Code2, grad: "primary" as const },
          { title: "Web Dev", value: webProgress, icon: Target, grad: "accent" as const },
          { title: "Python", value: pythonProgress, icon: Target, grad: "success" as const },
          { title: "Core Subjects", value: coreProgress, icon: BookOpen, grad: "primary" as const },
          { title: "Aptitude", value: aptProgress, icon: Trophy, grad: "warm" as const },
        ].map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.05 }}
            className="glass-card p-5 flex items-center gap-4"
          >
            <ProgressCircle value={s.value} size={80} stroke={6} gradient={s.grad} />
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{s.title}</p>
              <p className="text-lg font-bold mt-1">{s.value}% complete</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5 lg:col-span-2">
          <h3 className="font-semibold mb-4">Weekly Study Hours</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
              <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass-card p-5">
          <h3 className="font-semibold mb-4">Topic Completion</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={4} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {pieData.map((p, i) => (
              <div key={p.name} className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                <span className="text-muted-foreground">{p.name}</span>
                <span className="font-semibold ml-auto">{p.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5">
        <h3 className="font-semibold mb-4">Monthly Growth</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthData}>
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
            <Line type="monotone" dataKey="hours" stroke="url(#lineGrad)" strokeWidth={3} dot={{ fill: "hsl(var(--primary))", r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default Dashboard;
