import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Star, ExternalLink, Filter } from "lucide-react";
import { useFirebaseData } from "@/hooks/useFirebaseData";
import { PRELOADED_DSA, type DSAQuestion } from "@/lib/dsaQuestions";
import { SectionTimer } from "@/components/SectionTimer";
import { toast } from "sonner";

const STATUSES: DSAQuestion["status"][] = ["Not Started", "Learning", "Solved", "Revised"];
const DIFFS: DSAQuestion["difficulty"][] = ["Easy", "Medium", "Hard"];

const statusColor = (s: string) => {
  if (s === "Solved") return "bg-success/20 text-success border-success/30";
  if (s === "Revised") return "bg-primary/20 text-primary border-primary/30";
  if (s === "Learning") return "bg-warning/20 text-warning border-warning/30";
  return "bg-muted text-muted-foreground border-border";
};
const diffColor = (d: string) => {
  if (d === "Easy") return "text-success";
  if (d === "Medium") return "text-warning";
  return "text-destructive";
};

const DSATracker = () => {
  const defaultMap = useMemo(() => Object.fromEntries(PRELOADED_DSA.map((q) => [q.id, q])), []);
  const [questions, setQuestions] = useFirebaseData<Record<string, DSAQuestion>>("dsa", defaultMap);

  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All");
  const [diff, setDiff] = useState("All");
  const [status, setStatus] = useState("All");
  const [favOnly, setFavOnly] = useState(false);
  const [pendingOnly, setPendingOnly] = useState(false);
  const [editing, setEditing] = useState<DSAQuestion | null>(null);

  const merged = { ...defaultMap, ...(questions || {}) };
  const list = Object.values(merged);

  const topics = ["All", ...Array.from(new Set(list.map((q) => q.topic)))];

  const filtered = list.filter((q) => {
    if (search && !q.name.toLowerCase().includes(search.toLowerCase()) && !String(q.number).includes(search)) return false;
    if (topic !== "All" && q.topic !== topic) return false;
    if (diff !== "All" && q.difficulty !== diff) return false;
    if (status !== "All" && q.status !== status) return false;
    if (favOnly && !q.favorite) return false;
    if (pendingOnly && (q.status === "Solved" || q.status === "Revised")) return false;
    return true;
  });

  const updateQ = (id: string, patch: Partial<DSAQuestion>) => {
    const next = { ...merged[id], ...patch };
    setQuestions({ ...merged, [id]: next });
  };

  const solved = list.filter((q) => q.status === "Solved" || q.status === "Revised").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">DSA <span className="text-gradient">Tracker</span></h1>
          <p className="text-muted-foreground text-sm mt-1">{solved} / {list.length} solved · Top 50 LeetCode</p>
        </div>
      </div>

      <SectionTimer section="DSA" />

      {/* Filters */}
      <div className="glass-card p-4 space-y-3">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or #" className="w-full pl-9 pr-3 py-2 rounded-lg bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className="px-3 py-2 rounded-lg bg-secondary border border-border text-sm">
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select value={diff} onChange={(e) => setDiff(e.target.value)} className="px-3 py-2 rounded-lg bg-secondary border border-border text-sm">
            <option>All</option>{DIFFS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="px-3 py-2 rounded-lg bg-secondary border border-border text-sm">
            <option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <button onClick={() => setFavOnly((v) => !v)} className={`px-3 py-1.5 rounded-lg border transition ${favOnly ? "gradient-warm text-white border-transparent" : "bg-secondary border-border"}`}>⭐ Favorites</button>
          <button onClick={() => setPendingOnly((v) => !v)} className={`px-3 py-1.5 rounded-lg border transition ${pendingOnly ? "gradient-primary text-white border-transparent" : "bg-secondary border-border"}`}>Pending only</button>
          <button onClick={() => { setSearch(""); setTopic("All"); setDiff("All"); setStatus("All"); setFavOnly(false); setPendingOnly(false); }} className="px-3 py-1.5 rounded-lg bg-secondary border border-border flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> Clear
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50">
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3">Topic</th>
                <th className="p-3">Diff</th>
                <th className="p-3">Status</th>
                <th className="p-3">Conf</th>
                <th className="p-3">Rev</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q) => (
                <tr key={q.id} className="border-t border-border hover:bg-secondary/30 transition">
                  <td className="p-3 font-mono text-xs">{q.number}</td>
                  <td className="p-3 font-medium">
                    <button onClick={() => setEditing(q)} className="hover:text-primary text-left">{q.name}</button>
                  </td>
                  <td className="p-3 text-xs text-muted-foreground">{q.topic}</td>
                  <td className={`p-3 text-xs font-semibold ${diffColor(q.difficulty)}`}>{q.difficulty}</td>
                  <td className="p-3">
                    <select
                      value={q.status}
                      onChange={(e) => {
                        const newStatus = e.target.value as DSAQuestion["status"];
                        const patch: Partial<DSAQuestion> = { status: newStatus };
                        if (newStatus === "Solved" || newStatus === "Revised") {
                          patch.lastSolved = new Date().toISOString();
                          if (newStatus === "Revised") patch.revisionCount = (q.revisionCount || 0) + 1;
                        }
                        updateQ(q.id, patch);
                        toast.success(`${q.name} → ${newStatus}`);
                      }}
                      className={`text-xs px-2 py-1 rounded border ${statusColor(q.status)} bg-transparent`}
                    >
                      {STATUSES.map((s) => <option key={s} value={s} className="bg-card text-foreground">{s}</option>)}
                    </select>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button key={n} onClick={() => updateQ(q.id, { confidence: n })} className={`w-2 h-4 rounded-sm transition ${n <= q.confidence ? "bg-primary" : "bg-muted"}`} />
                      ))}
                    </div>
                  </td>
                  <td className="p-3 text-xs text-muted-foreground">{q.revisionCount || 0}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => updateQ(q.id, { favorite: !q.favorite })}>
                        <Star className={`w-4 h-4 transition ${q.favorite ? "fill-warning text-warning" : "text-muted-foreground hover:text-warning"}`} />
                      </button>
                      <a href={q.link} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="p-8 text-center text-muted-foreground">No questions match filters</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit modal */}
      <AnimatePresence>
        {editing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setEditing(null)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="glass-card p-6 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
              <h3 className="font-bold text-lg mb-1">{editing.name}</h3>
              <p className="text-xs text-muted-foreground mb-4">#{editing.number} · {editing.topic} · {editing.difficulty}</p>
              <label className="text-xs font-medium text-muted-foreground">Notes</label>
              <textarea
                defaultValue={editing.notes}
                onBlur={(e) => updateQ(editing.id, { notes: e.target.value })}
                rows={5}
                placeholder="Approach, complexity, gotchas..."
                className="w-full mt-1 p-3 rounded-lg bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <div className="mt-4 flex justify-end gap-2">
                <a href={editing.link} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-secondary text-sm flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> Open on LeetCode
                </a>
                <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg gradient-primary text-white text-sm">Done</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DSATracker;
