import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useFirebaseData } from "@/hooks/useFirebaseData";
import { SectionTimer } from "@/components/SectionTimer";
import { RoadmapPhase, flattenRoadmap } from "@/lib/dsaQuestions";
import { ChevronDown, ChevronRight, ExternalLink, Sparkles, CheckCircle2, Circle, Loader2, RefreshCw, Star } from "lucide-react";
import { toast } from "sonner";

export type RoadmapStatus = "Not Started" | "Learning" | "Practicing" | "Completed" | "Revised";

export interface RoadmapItem {
  status: RoadmapStatus;
  confidence: number;       // 0-100
  notes: string;
  resource: string;
  timeSpent: number;        // minutes
  lastStudied: string | null;
}

const STATUSES: RoadmapStatus[] = ["Not Started", "Learning", "Practicing", "Completed", "Revised"];

const STATUS_STYLE: Record<RoadmapStatus, string> = {
  "Not Started": "bg-muted text-muted-foreground border-border",
  "Learning": "bg-warning/15 text-warning border-warning/30",
  "Practicing": "bg-accent/15 text-accent border-accent/30",
  "Completed": "bg-success/15 text-success border-success/30",
  "Revised": "bg-primary/15 text-primary border-primary/30",
};

const STATUS_ICON: Record<RoadmapStatus, React.ReactNode> = {
  "Not Started": <Circle className="w-3.5 h-3.5" />,
  "Learning": <Loader2 className="w-3.5 h-3.5" />,
  "Practicing": <Sparkles className="w-3.5 h-3.5" />,
  "Completed": <CheckCircle2 className="w-3.5 h-3.5" />,
  "Revised": <RefreshCw className="w-3.5 h-3.5" />,
};

const defaultItem: RoadmapItem = {
  status: "Not Started",
  confidence: 0,
  notes: "",
  resource: "",
  timeSpent: 0,
  lastStudied: null,
};

export const RoadmapTracker = ({
  storageKey,
  roadmap,
  title,
  subtitle,
  timerSection,
  accent = "primary",
}: {
  storageKey: string;
  roadmap: RoadmapPhase[];
  title: string;
  subtitle: string;
  timerSection: string;
  accent?: "primary" | "accent";
}) => {
  const [data, setData] = useFirebaseData<Record<string, RoadmapItem>>(storageKey, {});
  const [openPhase, setOpenPhase] = useState<string | null>(roadmap[0]?.phase || null);
  const [openTopic, setOpenTopic] = useState<string | null>(null);

  const flat = useMemo(() => flattenRoadmap(roadmap), [roadmap]);

  const totals = useMemo(() => {
    const total = flat.length;
    let completed = 0, learning = 0, practicing = 0, revised = 0;
    for (const f of flat) {
      const it = data[f.key];
      if (!it) continue;
      if (it.status === "Completed") completed++;
      else if (it.status === "Learning") learning++;
      else if (it.status === "Practicing") practicing++;
      else if (it.status === "Revised") { completed++; revised++; }
    }
    const percent = Math.round((completed / Math.max(total, 1)) * 100);
    return { total, completed, learning, practicing, revised, percent };
  }, [flat, data]);

  // Next recommended subtopic = first not-Completed/Revised in roadmap order
  const nextStep = useMemo(() => {
    return flat.find((f) => {
      const s = data[f.key]?.status || "Not Started";
      return s !== "Completed" && s !== "Revised";
    });
  }, [flat, data]);

  const update = (key: string, patch: Partial<RoadmapItem>) => {
    const cur = data[key] || defaultItem;
    const next = { ...cur, ...patch };
    if (patch.status && (patch.status === "Completed" || patch.status === "Revised" || patch.status === "Learning" || patch.status === "Practicing")) {
      next.lastStudied = new Date().toISOString();
    }
    setData({ ...data, [key]: next });
  };

  const phaseStats = (p: RoadmapPhase) => {
    const subs = p.topics.flatMap((t) => t.subtopics.map((s) => `${p.phase}__${t.name}__${s}`));
    const done = subs.filter((k) => {
      const s = data[k]?.status;
      return s === "Completed" || s === "Revised";
    }).length;
    return { done, total: subs.length, pct: Math.round((done / Math.max(subs.length, 1)) * 100) };
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {title} <span className={accent === "accent" ? "text-gradient-accent" : "text-gradient"}>Roadmap</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-1">{subtitle}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Overall</p>
          <p className="text-2xl font-bold">{totals.percent}%</p>
        </div>
      </div>

      <SectionTimer section={timerSection} />

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total", value: totals.total, color: "text-foreground" },
          { label: "Completed", value: totals.completed, color: "text-success" },
          { label: "Learning", value: totals.learning, color: "text-warning" },
          { label: "Practicing", value: totals.practicing, color: "text-accent" },
          { label: "Revised", value: totals.revised, color: "text-primary" },
        ].map((s) => (
          <div key={s.label} className="pro-card p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Next step */}
      {nextStep && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="pro-card p-5 flex items-start gap-4 relative overflow-hidden"
        >
          <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center text-white shadow-md shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-primary uppercase tracking-wider">Next recommended step</p>
            <p className="font-semibold mt-0.5 truncate">
              {nextStep.topic} → <span className="text-gradient">{nextStep.subtopic}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">{nextStep.phase}</p>
          </div>
          <button
            onClick={() => {
              update(nextStep.key, { status: "Learning" });
              setOpenPhase(nextStep.phase);
              setOpenTopic(nextStep.topic);
              toast.success(`Started learning ${nextStep.subtopic}`);
            }}
            className="px-3.5 py-2 rounded-lg gradient-primary text-white text-sm font-medium shadow-sm hover:opacity-95"
          >
            Start
          </button>
        </motion.div>
      )}

      {/* Phases */}
      <div className="space-y-3">
        {roadmap.map((p, pi) => {
          const stats = phaseStats(p);
          const isOpen = openPhase === p.phase;
          return (
            <motion.div
              key={p.phase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: pi * 0.04 }}
              className="pro-card overflow-hidden"
            >
              <button
                onClick={() => setOpenPhase(isOpen ? null : p.phase)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-secondary/40 transition"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                  {pi + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{p.phase}</h3>
                    <span className="text-xs text-muted-foreground">· {stats.done}/{stats.total} done</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.description}</p>
                  <div className="mt-2 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full gradient-primary transition-all" style={{ width: `${stats.pct}%` }} />
                  </div>
                </div>
                <span className="text-sm font-bold text-muted-foreground w-12 text-right">{stats.pct}%</span>
                {isOpen ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
              </button>

              {isOpen && (
                <div className="border-t border-border bg-secondary/30 p-4 space-y-3">
                  {p.topics.map((t) => {
                    const tKey = `${p.phase}__${t.name}`;
                    const open = openTopic === tKey;
                    const subKeys = t.subtopics.map((s) => `${p.phase}__${t.name}__${s}`);
                    const doneCount = subKeys.filter((k) => {
                      const s = data[k]?.status;
                      return s === "Completed" || s === "Revised";
                    }).length;
                    const tPct = Math.round((doneCount / Math.max(subKeys.length, 1)) * 100);

                    return (
                      <div key={t.name} className="bg-card border border-border rounded-xl overflow-hidden">
                        <button
                          onClick={() => setOpenTopic(open ? null : tKey)}
                          className="w-full flex items-center gap-3 p-3.5 text-left hover:bg-secondary/40 transition"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-sm">{t.name}</p>
                              <span className="text-[11px] text-muted-foreground">{doneCount}/{subKeys.length}</span>
                              {t.resource && (
                                <a href={t.resource} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-muted-foreground hover:text-primary">
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                            <div className="mt-1.5 h-1 w-full bg-muted rounded-full overflow-hidden">
                              <div className={`h-full ${accent === "accent" ? "gradient-accent" : "gradient-primary"}`} style={{ width: `${tPct}%` }} />
                            </div>
                          </div>
                          <span className="text-xs font-semibold w-10 text-right">{tPct}%</span>
                          {open ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                        </button>

                        {open && (
                          <div className="border-t border-border p-3 space-y-2">
                            {t.subtopics.map((sub) => {
                              const key = `${p.phase}__${t.name}__${sub}`;
                              const item = data[key] || defaultItem;
                              return (
                                <div key={sub} className="rounded-lg bg-secondary/40 p-3">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <p className="font-medium text-sm flex-1 min-w-[120px]">{sub}</p>
                                    <select
                                      value={item.status}
                                      onChange={(e) => update(key, { status: e.target.value as RoadmapStatus })}
                                      className={`text-xs px-2 py-1 rounded-md border ${STATUS_STYLE[item.status]}`}
                                    >
                                      {STATUSES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                      ))}
                                    </select>
                                    <button
                                      onClick={() => update(key, { status: item.status === "Completed" ? "Revised" : "Completed" })}
                                      className="text-muted-foreground hover:text-primary"
                                      title="Toggle Completed/Revised"
                                    >
                                      {STATUS_ICON[item.status]}
                                    </button>
                                  </div>
                                  <div className="mt-2 grid sm:grid-cols-[1fr_auto] gap-2 items-center">
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <span className="text-[10px] text-muted-foreground w-16">Confidence</span>
                                        <input
                                          type="range" min={0} max={100}
                                          value={item.confidence}
                                          onChange={(e) => update(key, { confidence: +e.target.value })}
                                          className="flex-1 accent-primary"
                                        />
                                        <span className="text-[11px] font-mono w-10 text-right">{item.confidence}%</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <input
                                        type="number" min={0}
                                        value={item.timeSpent}
                                        onChange={(e) => update(key, { timeSpent: +e.target.value })}
                                        className="w-20 text-xs px-2 py-1 rounded-md bg-background border border-border"
                                        placeholder="min"
                                      />
                                      <span className="text-[10px] text-muted-foreground">min</span>
                                    </div>
                                  </div>
                                  <div className="mt-2 flex flex-wrap gap-2">
                                    <input
                                      value={item.resource}
                                      onChange={(e) => update(key, { resource: e.target.value })}
                                      placeholder="Resource link / course"
                                      className="flex-1 min-w-[160px] text-xs px-2.5 py-1.5 rounded-md bg-background border border-border"
                                    />
                                    {item.resource && (
                                      <a href={item.resource} target="_blank" rel="noreferrer" className="text-xs px-2.5 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1">
                                        <ExternalLink className="w-3 h-3" /> Open
                                      </a>
                                    )}
                                  </div>
                                  <textarea
                                    value={item.notes}
                                    onChange={(e) => update(key, { notes: e.target.value })}
                                    rows={1}
                                    placeholder="Notes / takeaways..."
                                    className="mt-2 w-full text-xs px-2.5 py-1.5 rounded-md bg-background border border-border resize-y"
                                  />
                                  {item.lastStudied && (
                                    <p className="mt-1.5 text-[10px] text-muted-foreground">
                                      Last studied: {new Date(item.lastStudied).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
