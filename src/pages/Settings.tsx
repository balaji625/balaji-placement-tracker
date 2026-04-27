import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun, Download, Trash2, Palette, LogOut, User as UserIcon } from "lucide-react";
import { db, ref, set, get, userPath } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useState } from "react";

const Settings = () => {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const [busy, setBusy] = useState(false);

  const exportJSON = async () => {
    if (!user) return;
    setBusy(true);
    try {
      const snap = await get(ref(db, `users/${user.uid}`));
      const data = snap.val() || {};
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `placement-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Backup downloaded");
    } catch (e) {
      toast.error("Export failed");
    } finally {
      setBusy(false);
    }
  };

  const reset = async (key?: string) => {
    if (!user) return;
    const what = key ? `Reset ${key}?` : "Reset ALL progress? This cannot be undone.";
    if (!confirm(what)) return;
    setBusy(true);
    try {
      const path = key ? userPath(user.uid, key) : `users/${user.uid}`;
      await set(ref(db, path), null);
      toast.success(key ? `${key} reset` : "Progress reset");
    } catch {
      toast.error("Reset failed");
    } finally {
      setBusy(false);
    }
  };

  const themes = [
    { name: "Indigo", primary: "243 75% 59%", glow: "262 83% 68%" },
    { name: "Violet", primary: "262 83% 60%", glow: "280 85% 70%" },
    { name: "Teal", primary: "175 75% 42%", glow: "190 90% 50%" },
    { name: "Emerald", primary: "152 65% 42%", glow: "172 75% 50%" },
    { name: "Rose", primary: "340 80% 55%", glow: "10 85% 62%" },
    { name: "Amber", primary: "32 95% 50%", glow: "12 90% 58%" },
  ];

  const setThemeColor = (p: string, g: string) => {
    document.documentElement.style.setProperty("--primary", p);
    document.documentElement.style.setProperty("--primary-glow", g);
    document.documentElement.style.setProperty("--ring", p);
    localStorage.setItem("themeColors", JSON.stringify({ p, g }));
    toast.success("Accent updated");
  };

  const sections = ["dsa", "webdev", "python", "core", "aptitude", "tasks", "studyTime"];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight"><span className="text-gradient">Settings</span></h1>
        <p className="text-muted-foreground text-sm mt-1">Customize your experience</p>
      </div>

      {/* Profile */}
      <div className="pro-card p-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center text-white text-xl font-bold shadow-md">
            {(user?.displayName || user?.email || "U").charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-lg truncate">{user?.displayName || "Learner"}</p>
            <p className="text-sm text-muted-foreground truncate">{user?.email}</p>
          </div>
          <button onClick={logout} className="px-4 py-2 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive text-sm font-medium flex items-center gap-2 transition">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {/* Appearance */}
      <div className="pro-card p-6 space-y-5">
        <h3 className="font-semibold text-lg">Appearance</h3>
        <button onClick={toggle} className="flex items-center gap-3 w-full p-3.5 rounded-xl bg-secondary hover:bg-muted border border-border transition">
          {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          <span className="font-medium">{theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
        </button>

        <div>
          <p className="text-sm font-medium mb-3 flex items-center gap-2"><Palette className="w-4 h-4" /> Accent Color</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {themes.map((t) => (
              <button key={t.name} onClick={() => setThemeColor(t.primary, t.glow)} className="p-3 rounded-xl bg-secondary hover:bg-muted border border-border transition text-left">
                <div className="w-full h-10 rounded-lg mb-2 shadow-sm" style={{ background: `linear-gradient(135deg, hsl(${t.primary}), hsl(${t.glow}))` }} />
                <p className="text-xs font-medium">{t.name}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Data */}
      <div className="pro-card p-6 space-y-3">
        <h3 className="font-semibold text-lg">Data Management</h3>
        <button onClick={exportJSON} disabled={busy} className="flex items-center gap-3 w-full p-3.5 rounded-xl bg-secondary hover:bg-muted border border-border transition">
          <Download className="w-5 h-5" />
          <span className="font-medium">Export JSON Backup</span>
        </button>

        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2 mt-3">Reset individual sections</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {sections.map((s) => (
              <button key={s} onClick={() => reset(s)} disabled={busy} className="px-3 py-2 rounded-lg bg-secondary hover:bg-destructive/10 hover:text-destructive border border-border text-sm font-medium transition capitalize">
                {s}
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => reset()} disabled={busy} className="flex items-center gap-3 w-full p-3.5 rounded-xl bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/20 transition">
          <Trash2 className="w-5 h-5" />
          <span className="font-medium">Reset All Progress</span>
        </button>
      </div>

      <div className="pro-card p-6">
        <h3 className="font-semibold text-lg mb-2">About</h3>
        <p className="text-sm text-muted-foreground">Personal placement preparation tracker. Powered by React + Firebase Auth + Realtime Database.</p>
      </div>
    </div>
  );
};

export default Settings;
