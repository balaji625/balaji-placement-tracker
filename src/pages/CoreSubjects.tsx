import { useFirebaseData } from "@/hooks/useFirebaseData";
import { CORE_SUBJECTS } from "@/lib/dsaQuestions";
import { SectionTimer } from "@/components/SectionTimer";
import { motion } from "framer-motion";

const STATUSES = ["Not Started", "Learning", "Completed", "Revised"];
const colorOf = (s: string) => {
  if (s === "Completed") return "gradient-success";
  if (s === "Revised") return "gradient-primary";
  if (s === "Learning") return "gradient-warm";
  return "bg-muted";
};

const CoreSubjects = () => {
  const [data, setData] = useFirebaseData<Record<string, string>>("core", {});
  const set = (key: string, status: string) => setData({ ...data, [key]: status });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Core <span className="text-gradient">Subjects</span></h1>
        <p className="text-muted-foreground text-sm mt-1">Master computer science fundamentals</p>
      </div>
      <SectionTimer section="Core" />

      <div className="grid lg:grid-cols-2 gap-4">
        {CORE_SUBJECTS.map((sub, si) => (
          <motion.div key={sub.subject} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: si * 0.06 }} className="glass-card p-5">
            <h3 className="font-bold text-lg mb-4 text-gradient-accent">{sub.subject}</h3>
            <div className="space-y-2">
              {sub.topics.map((t) => {
                const key = `${sub.subject}__${t}`;
                const status = data[key] || "Not Started";
                return (
                  <div key={t} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-secondary/40 hover:bg-secondary/70 transition">
                    <span className="text-sm font-medium">{t}</span>
                    <div className="flex gap-1">
                      {STATUSES.map((s) => (
                        <button key={s} onClick={() => set(key, s)} className={`text-[10px] px-2 py-1 rounded-md font-medium transition ${status === s ? `${colorOf(s)} text-white shadow` : "bg-card text-muted-foreground hover:text-foreground"}`}>
                          {s.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CoreSubjects;
