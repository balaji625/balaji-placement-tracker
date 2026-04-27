import { useEffect, useState, useRef } from "react";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";
import { db, ref, set, userPath, onValue } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";

export const SectionTimer = ({ section }: { section: string }) => {
  const { user } = useAuth();
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [todayTotal, setTodayTotal] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    if (!user) return;
    const r = ref(db, userPath(user.uid, `studyTime/${today}/${section}`));
    const unsub = onValue(r, (snap) => setTodayTotal(snap.val() || 0));
    return () => unsub();
  }, [section, today, user?.uid]);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const flush = (extraMs: number) => {
    if (extraMs <= 0 || !user) return;
    set(ref(db, userPath(user.uid, `studyTime/${today}/${section}`)), todayTotal + extraMs);
  };

  const handlePause = () => {
    setRunning(false);
    flush(seconds * 1000);
    setSeconds(0);
  };

  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600).toString().padStart(2, "0");
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  const totalDisplay = ((todayTotal + seconds * 1000) / 3_600_000).toFixed(2);

  return (
    <div className="pro-card p-4 flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-md">
          <Timer className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium">{section} Timer</p>
          <p className="font-mono font-bold text-lg leading-tight">{fmt(seconds)}</p>
        </div>
      </div>
      <div className="flex gap-2 ml-auto">
        {!running ? (
          <button onClick={() => setRunning(true)} className="px-3.5 py-2 rounded-lg gradient-success text-white text-sm font-medium flex items-center gap-1.5 hover:opacity-90 shadow-sm transition">
            <Play className="w-3.5 h-3.5" /> Start
          </button>
        ) : (
          <button onClick={handlePause} className="px-3.5 py-2 rounded-lg gradient-warm text-white text-sm font-medium flex items-center gap-1.5 hover:opacity-90 shadow-sm transition">
            <Pause className="w-3.5 h-3.5" /> Pause
          </button>
        )}
        <button onClick={handleReset} className="px-3.5 py-2 rounded-lg bg-secondary text-sm font-medium flex items-center gap-1.5 hover:bg-muted border border-border transition">
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
      <div className="w-full lg:w-auto text-xs text-muted-foreground border-t lg:border-t-0 lg:border-l border-border pt-2 lg:pt-0 lg:pl-4">
        Today: <span className="font-semibold text-foreground">{totalDisplay}h</span>
      </div>
    </div>
  );
};
