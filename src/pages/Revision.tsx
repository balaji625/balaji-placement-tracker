import { useFirebaseData } from "@/hooks/useFirebaseData";
import { PRELOADED_DSA, type DSAQuestion } from "@/lib/dsaQuestions";
import { motion } from "framer-motion";
import { AlertCircle, RefreshCcw, TrendingDown, Lightbulb } from "lucide-react";
import { useMemo } from "react";

const Revision = () => {
  const defaultMap = useMemo(() => Object.fromEntries(PRELOADED_DSA.map((q) => [q.id, q])), []);
  const [questions] = useFirebaseData<Record<string, DSAQuestion>>("dsa", defaultMap);
  const [webdev] = useFirebaseData<Record<string, { status?: string; confidence?: number; lastStudied?: string | null }>>("webdev", {});
  const [python] = useFirebaseData<Record<string, { status?: string; confidence?: number; lastStudied?: string | null }>>("python", {});
  const [core] = useFirebaseData<Record<string, string>>("core", {});

  const list = Object.values({ ...defaultMap, ...(questions || {}) });

  const overdue = list.filter((q) => {
    if (q.status !== "Solved" && q.status !== "Revised") return false;
    if (!q.lastSolved) return true;
    return (Date.now() - new Date(q.lastSolved).getTime()) / 86400000 >= 7;
  });

  const lowConf = list.filter((q) => q.confidence > 0 && q.confidence <= 2);
  const pending = list.filter((q) => q.status === "Not Started" || q.status === "Learning");

  // Web Dev / Python items needing revision: Completed >7 days ago OR confidence < 50
  const isStale = (v: { status?: string; confidence?: number; lastStudied?: string | null } | undefined) => {
    if (!v) return false;
    if (v.status !== "Completed" && v.status !== "Revised") return false;
    if ((v.confidence ?? 0) < 50) return true;
    if (!v.lastStudied) return true;
    return (Date.now() - new Date(v.lastStudied).getTime()) / 86400000 >= 7;
  };
  const webRevise = Object.entries(webdev || {}).filter(([_, v]) => isStale(v)).map(([k]) => k);
  const pyRevise = Object.entries(python || {}).filter(([_, v]) => isStale(v)).map(([k]) => k);
  const coreLearning = Object.entries(core || {}).filter(([_, v]) => v === "Learning").map(([k]) => k);

  const suggestions: string[] = [];
  if (overdue[0]) suggestions.push(`Revise "${overdue[0].name}" — last solved over a week ago`);
  if (lowConf[0]) suggestions.push(`Practice "${lowConf[0].name}" — your confidence is low`);
  if (pending[0]) suggestions.push(`Solve "${pending[0].name}" next to keep momentum`);
  if (webRevise[0]) suggestions.push(`Revise ${webRevise[0].split("__").slice(-1)[0]} in Web Dev`);
  if (pyRevise[0]) suggestions.push(`Revise ${pyRevise[0].split("__").slice(-1)[0]} in Python`);
  if (coreLearning[0]) suggestions.push(`Continue learning ${coreLearning[0].split("__")[1]} in Core`);

  const Section = ({ title, icon, items, gradient }: { title: string; icon: React.ReactNode; items: DSAQuestion[]; gradient: string }) => (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl ${gradient} flex items-center justify-center text-white`}>{icon}</div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs text-muted-foreground">{items.length} items</p>
        </div>
      </div>
      <div className="space-y-2 max-h-72 overflow-y-auto">
        {items.slice(0, 12).map((q) => (
          <a key={q.id} href={q.link} target="_blank" rel="noreferrer" className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/40 hover:bg-secondary transition">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{q.name}</p>
              <p className="text-xs text-muted-foreground">#{q.number} · {q.topic}</p>
            </div>
            <span className="text-xs text-primary">→</span>
          </a>
        ))}
        {items.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">All clear! 🎉</p>}
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Revision <span className="text-gradient">Engine</span></h1>
        <p className="text-muted-foreground text-sm mt-1">Smart suggestions based on your progress</p>
      </div>

      {suggestions.length > 0 && (
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-5 relative overflow-hidden">
          <div className="absolute -top-4 -right-4 w-32 h-32 gradient-primary opacity-10 blur-2xl rounded-full" />
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-warning" />
            <h3 className="font-semibold">Smart Suggestions</h3>
          </div>
          <ul className="space-y-2 relative">
            {suggestions.map((s, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-start gap-2 text-sm">
                <span className="text-primary mt-1">▸</span>
                <span>{s}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-3 gap-4">
        <Section title="Not Revised in 7+ Days" icon={<RefreshCcw className="w-5 h-5" />} items={overdue} gradient="gradient-primary" />
        <Section title="Low Confidence" icon={<TrendingDown className="w-5 h-5" />} items={lowConf} gradient="gradient-warm" />
        <Section title="Pending Topics" icon={<AlertCircle className="w-5 h-5" />} items={pending} gradient="gradient-accent" />
      </div>
    </div>
  );
};

export default Revision;
