import { useMemo } from "react";
import { useFirebaseData } from "@/hooks/useFirebaseData";
import { PRELOADED_DSA, type DSAQuestion } from "@/lib/dsaQuestions";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, TrendingDown, Calendar, CheckCircle2 } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

const Analytics = () => {
  const defaultMap = useMemo(() => Object.fromEntries(PRELOADED_DSA.map((q) => [q.id, q])), []);
  const [questions] = useFirebaseData<Record<string, DSAQuestion>>("dsa", defaultMap);
  const [studyTime] = useFirebaseData<Record<string, Record<string, number>>>("studyTime", {});

  const list = Object.values({ ...defaultMap, ...(questions || {}) });
  const solved = list.filter((q) => q.status === "Solved" || q.status === "Revised").length;

  // Per-topic stats
  const topicStats: Record<string, { total: number; solved: number }> = {};
  for (const q of list) {
    if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, solved: 0 };
    topicStats[q.topic].total++;
    if (q.status === "Solved" || q.status === "Revised") topicStats[q.topic].solved++;
  }
  const topicArr = Object.entries(topicStats).map(([topic, s]) => ({ topic, percent: Math.round((s.solved / s.total) * 100), ...s }));
  const strongest = [...topicArr].sort((a, b) => b.percent - a.percent)[0];
  const weakest = [...topicArr].sort((a, b) => a.percent - b.percent)[0];

  // 7-day chart with most-active day
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });
  const weekData = weekDays.map((d) => {
    const key = d.toISOString().slice(0, 10);
    const ms = Object.values(studyTime?.[key] || {}).reduce((s, v) => s + v, 0);
    return { day: d.toLocaleDateString("en", { weekday: "short" }), date: key, hours: +(ms / 3_600_000).toFixed(2) };
  });
  const mostActive = [...weekData].sort((a, b) => b.hours - a.hours)[0];
  const consistency = Math.round((weekData.filter((d) => d.hours > 0).length / 7) * 100);

  // Heatmap (last 12 weeks)
  const heatDays = Array.from({ length: 84 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (83 - i));
    const key = d.toISOString().slice(0, 10);
    const ms = Object.values(studyTime?.[key] || {}).reduce((s, v) => s + v, 0);
    return { date: key, hours: ms / 3_600_000 };
  });
  const heatColor = (h: number) => {
    if (h === 0) return "bg-muted/50";
    if (h < 1) return "bg-primary/30";
    if (h < 2) return "bg-primary/55";
    if (h < 4) return "bg-primary/80";
    return "gradient-primary";
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold"><span className="text-gradient">Analytics</span></h1>
        <p className="text-muted-foreground text-sm mt-1">Insights from your study patterns</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Solved" value={<AnimatedCounter value={solved} />} icon={<CheckCircle2 className="w-5 h-5" />} gradient="success" />
        <StatCard title="Most Active" value={mostActive?.day || "—"} icon={<Calendar className="w-5 h-5" />} gradient="primary" />
        <StatCard title="Strongest" value={strongest?.topic.split(" ")[0] || "—"} icon={<TrendingUp className="w-5 h-5" />} gradient="accent" />
        <StatCard title="Consistency" value={consistency + "%"} icon={<Trophy className="w-5 h-5" />} gradient="warm" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
          <h3 className="font-semibold mb-4">Topic Strength</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topicArr} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <YAxis dataKey="topic" type="category" stroke="hsl(var(--muted-foreground))" fontSize={11} width={100} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
              <Bar dataKey="percent" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
          <h3 className="font-semibold mb-2">Study Heatmap (12 weeks)</h3>
          <p className="text-xs text-muted-foreground mb-4">Each square is one day · darker = more hours</p>
          <div className="grid grid-rows-7 grid-flow-col gap-1">
            {heatDays.map((d) => (
              <div key={d.date} className={`w-3 h-3 rounded-sm ${heatColor(d.hours)}`} title={`${d.date}: ${d.hours.toFixed(1)}h`} />
            ))}
          </div>
          {weakest && (
            <div className="mt-6 p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-destructive" />
              <p className="text-sm">Weakest topic: <span className="font-semibold">{weakest.topic}</span> ({weakest.percent}%)</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
