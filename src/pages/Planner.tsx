import { useState } from "react";
import { useFirebaseData } from "@/hooks/useFirebaseData";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Check, CheckCircle2, Circle } from "lucide-react";
import { toast } from "sonner";

interface Task {
  id: string;
  title: string;
  done: boolean;
  due: string;
  priority: "Low" | "Medium" | "High";
  notes: string;
  createdAt: string;
}

const PRIORITY_COLORS: Record<string, string> = {
  Low: "bg-success/20 text-success",
  Medium: "bg-warning/20 text-warning",
  High: "bg-destructive/20 text-destructive",
};

const Planner = () => {
  const [tasks, setTasks] = useFirebaseData<Record<string, Task>>("tasks", {});
  const [title, setTitle] = useState("");
  const [due, setDue] = useState(new Date().toISOString().slice(0, 10));
  const [priority, setPriority] = useState<Task["priority"]>("Medium");
  const [notes, setNotes] = useState("");

  const addTask = () => {
    if (!title.trim()) return;
    const id = `t_${Date.now()}`;
    setTasks({ ...tasks, [id]: { id, title, done: false, due, priority, notes, createdAt: new Date().toISOString() } });
    setTitle(""); setNotes("");
    toast.success("Task added");
  };

  const toggle = (id: string) => setTasks({ ...tasks, [id]: { ...tasks[id], done: !tasks[id].done } });
  const remove = (id: string) => {
    const next = { ...tasks }; delete next[id];
    setTasks(next);
    toast.success("Task removed");
  };

  const list = Object.values(tasks || {}).sort((a, b) => Number(a.done) - Number(b.done) || (a.due || "").localeCompare(b.due || ""));
  const today = new Date().toISOString().slice(0, 10);
  const todayTasks = list.filter((t) => t.due === today && !t.done);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Daily <span className="text-gradient">Planner</span></h1>
        <p className="text-muted-foreground text-sm mt-1">{todayTasks.length} tasks due today</p>
      </div>

      <div className="glass-card p-5 space-y-3">
        <h3 className="font-semibold">Add Task</h3>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What do you need to do?" className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" />
        <div className="grid sm:grid-cols-3 gap-3">
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className="px-3 py-2 rounded-lg bg-secondary border border-border text-sm" />
          <select value={priority} onChange={(e) => setPriority(e.target.value as Task["priority"])} className="px-3 py-2 rounded-lg bg-secondary border border-border text-sm">
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
          <button onClick={addTask} className="px-4 py-2 rounded-lg gradient-primary text-white font-medium flex items-center justify-center gap-1.5 hover:opacity-90">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Notes (optional)" className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-sm resize-none" />
      </div>

      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {list.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`glass-card p-4 flex items-start gap-3 ${t.done ? "opacity-60" : ""}`}
            >
              <button onClick={() => toggle(t.id)} className="mt-0.5">
                {t.done ? <CheckCircle2 className="w-5 h-5 text-success" /> : <Circle className="w-5 h-5 text-muted-foreground hover:text-primary transition" />}
              </button>
              <div className="flex-1 min-w-0">
                <p className={`font-medium ${t.done ? "line-through" : ""}`}>{t.title}</p>
                {t.notes && <p className="text-xs text-muted-foreground mt-0.5">{t.notes}</p>}
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${PRIORITY_COLORS[t.priority]}`}>{t.priority}</span>
                  {t.due && <span className="text-[10px] text-muted-foreground">Due {t.due}</span>}
                </div>
              </div>
              <button onClick={() => remove(t.id)} className="text-muted-foreground hover:text-destructive transition">
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {list.length === 0 && <div className="glass-card p-8 text-center text-muted-foreground text-sm">No tasks yet. Add one above!</div>}
      </div>
    </div>
  );
};

export default Planner;
