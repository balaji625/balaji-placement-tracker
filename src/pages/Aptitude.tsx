import { useFirebaseData } from "@/hooks/useFirebaseData";
import { APTITUDE_CATEGORIES } from "@/lib/dsaQuestions";
import { SectionTimer } from "@/components/SectionTimer";
import { motion } from "framer-motion";

interface AptItem { accuracy: number; tests: number; speed: string; weakAreas: string }

const Aptitude = () => {
  const [data, setData] = useFirebaseData<Record<string, AptItem>>("aptitude", {});
  const update = (cat: string, patch: Partial<AptItem>) => {
    setData({ ...data, [cat]: { accuracy: 0, tests: 0, speed: "", weakAreas: "", ...data[cat], ...patch } });
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Aptitude <span className="text-gradient">Tracker</span></h1>
        <p className="text-muted-foreground text-sm mt-1">Sharpen your problem-solving speed</p>
      </div>
      <SectionTimer section="Aptitude" />

      <div className="grid md:grid-cols-2 gap-4">
        {APTITUDE_CATEGORIES.map((cat, i) => {
          const item = data[cat] || { accuracy: 0, tests: 0, speed: "", weakAreas: "" };
          return (
            <motion.div key={cat} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }} className="glass-card p-5">
              <h3 className="font-bold text-gradient-accent mb-4">{cat}</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground">Accuracy %</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input type="range" min={0} max={100} value={item.accuracy} onChange={(e) => update(cat, { accuracy: +e.target.value })} className="flex-1 accent-primary" />
                    <span className="text-sm font-bold w-12 text-right">{item.accuracy}%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground">Tests Taken</label>
                    <input type="number" value={item.tests} onChange={(e) => update(cat, { tests: +e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary border border-border text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Speed (Q/min)</label>
                    <input value={item.speed} onChange={(e) => update(cat, { speed: e.target.value })} placeholder="e.g. 2" className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary border border-border text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Weak Areas</label>
                  <textarea rows={2} value={item.weakAreas} onChange={(e) => update(cat, { weakAreas: e.target.value })} placeholder="Topics to focus on..." className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary border border-border text-sm resize-none" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Aptitude;
