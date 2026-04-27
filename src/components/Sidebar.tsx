import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Code2, Globe, BookOpen, Brain, CalendarCheck,
  RefreshCcw, BarChart3, Settings, Sparkles, LogOut, Moon, Sun, Terminal
} from "lucide-react";
const PyIcon = Terminal;
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/dsa", label: "DSA Tracker", icon: Code2 },
  { to: "/webdev", label: "Web Dev", icon: Globe },
  { to: "/python", label: "Python Tech", icon: PyIcon },
  { to: "/core", label: "Core Subjects", icon: BookOpen },
  { to: "/aptitude", label: "Aptitude", icon: Brain },
  { to: "/planner", label: "Daily Planner", icon: CalendarCheck },
  { to: "/revision", label: "Revision Engine", icon: RefreshCcw },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export const Sidebar = () => {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out");
    navigate("/login", { replace: true });
  };

  const initial = (user?.displayName || user?.email || "U").charAt(0).toUpperCase();
  const displayName = user?.displayName || user?.email?.split("@")[0] || "Learner";

  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="hidden lg:flex fixed left-5 top-5 bottom-5 w-64 z-40 flex-col pro-card p-4"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-2 py-2 mb-4">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-md">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-bold text-sm leading-tight">Balaji Placement Tracker</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto pr-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "gradient-primary text-white shadow-md"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`
            }
          >
            <l.icon className="w-4 h-4 shrink-0" />
            <span className="flex-1">{l.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Theme toggle */}
      <button
        onClick={toggle}
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-secondary text-muted-foreground hover:text-foreground transition mt-3 border border-border"
      >
        {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        {theme === "dark" ? "Light Mode" : "Dark Mode"}
      </button>

      {/* User card */}
      <div className="mt-3 p-3 rounded-xl bg-secondary border border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold truncate">{displayName}</p>
            <p className="text-[11px] text-muted-foreground truncate">{user?.email}</p>
          </div>
          <button onClick={handleLogout} className="text-muted-foreground hover:text-destructive transition" title="Logout">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.aside>
  );
};

export const MobileNav = () => {
  return (
    <nav className="lg:hidden fixed bottom-3 left-3 right-3 z-40 pro-card p-2">
      <div className="flex justify-between overflow-x-auto gap-1">
        {links.slice(0, 6).map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg text-[10px] font-medium transition-all min-w-[58px] ${
                isActive ? "gradient-primary text-white shadow-sm" : "text-muted-foreground"
              }`
            }
          >
            <l.icon className="w-4 h-4" />
            {l.label.split(" ")[0]}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
