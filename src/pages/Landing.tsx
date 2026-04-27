import { motion } from "framer-motion";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRight, Code2, Globe, BookOpen, BarChart3, Clock, RefreshCcw, Sparkles, ChevronRight, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

const features = [
  {
    title: "DSA Tracker",
    description: "Track LeetCode progress topic-wise with confidence levels.",
    icon: Code2,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Web Dev Roadmap",
    description: "Learn React, Python, FastAPI, SQL step by step.",
    icon: Globe,
    color: "from-purple-500 to-indigo-400"
  },
  {
    title: "Core Subjects",
    description: "OOPS, DBMS, CN, OS, System Design preparation.",
    icon: BookOpen,
    color: "from-orange-500 to-amber-400"
  },
  {
    title: "Smart Analytics",
    description: "Graphs, streaks, weak areas, and growth tracking.",
    icon: BarChart3,
    color: "from-emerald-500 to-teal-400"
  },
  {
    title: "Study Timer",
    description: "Section-wise timer and deep focus mode.",
    icon: Clock,
    color: "from-pink-500 to-rose-400"
  },
  {
    title: "Revision Engine",
    description: "Auto reminders for pending and weak topics.",
    icon: RefreshCcw,
    color: "from-violet-500 to-purple-400"
  }
];

const stats = [
  { value: "50+", label: "DSA Problems Ready" },
  { value: "100+", label: "Topics to Learn" },
  { value: "Real-time", label: "Progress Tracking" },
  { value: "Smart", label: "Revision Engine" }
];

const marqueeText = [
  "Discipline beats motivation",
  "Solve one more problem today",
  "Stay consistent",
  "Offer letter loading..."
];

const Landing = () => {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-foreground font-sans selection:bg-primary/20 overflow-x-hidden">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-border/50 py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-md">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Balaji Placement Tracker</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#stats" className="hover:text-foreground transition-colors">Stats</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden sm:inline-flex px-4 py-2 text-sm font-medium hover:text-primary transition-colors">
              Login
            </Link>
            <Link to="/register" className="px-5 py-2.5 bg-foreground text-background text-sm font-medium rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-5 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-40 left-[-200px] w-[500px] h-[500px] bg-violet-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

          {/* Left Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border shadow-sm mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Placement Season Ready</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 text-balance leading-[1.1]"
            >
              Balaji Placement <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">Tracker</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-balance"
            >
              Your all-in-one system to crack placements with discipline, consistency, and smart tracking. Stop guessing, start preparing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Link to="/register" className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-full font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group">
                Register <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#features" className="w-full sm:w-auto px-8 py-3.5 bg-white text-foreground border border-border rounded-full font-semibold shadow-sm hover:bg-gray-50 flex items-center justify-center transition-colors">
                Explore Features
              </a>
            </motion.div>
          </div>

          {/* Right Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-1/2 relative z-10"
          >
            <div className="relative mx-auto max-w-[500px] aspect-square">
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl shadow-black/5 border border-border select-none"
              >
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><CheckCircle2 className="w-5 h-5" /></div>
                  <div>
                    <p className="text-sm font-bold">100 Days Streak!</p>
                    <p className="text-xs text-muted-foreground">Consistency is key</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl shadow-black/5 border border-border select-none"
              >
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-600"><BarChart3 className="w-5 h-5" /></div>
                  <div>
                    <p className="text-sm font-bold">Graph Theory</p>
                    <p className="text-xs text-muted-foreground">Revision due today</p>
                  </div>
                </div>
              </motion.div>

              {/* Main abstract mock */}
              <div className="absolute inset-0 bg-white rounded-[2rem] shadow-2xl shadow-blue-900/10 border border-border p-6 overflow-hidden flex flex-col">
                <div className="w-full h-8 bg-gray-50 rounded-lg mb-6 border border-gray-100 flex items-center px-4 gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  <div className="ml-4 w-48 h-4 bg-gray-200 rounded-sm"></div>
                </div>
                <div className="flex gap-4 mb-6">
                  <div className="w-1/3 h-24 bg-blue-50 rounded-xl border border-blue-100 p-3">
                    <div className="w-8 h-8 rounded-full bg-blue-200 mb-3"></div>
                    <div className="w-16 h-3 bg-blue-200 rounded-sm mb-2"></div>
                    <div className="w-10 h-4 bg-blue-400 rounded-sm"></div>
                  </div>
                  <div className="w-1/3 h-24 bg-violet-50 rounded-xl border border-violet-100 p-3">
                    <div className="w-8 h-8 rounded-full bg-violet-200 mb-3"></div>
                    <div className="w-16 h-3 bg-violet-200 rounded-sm mb-2"></div>
                    <div className="w-10 h-4 bg-violet-400 rounded-sm"></div>
                  </div>
                  <div className="w-1/3 h-24 bg-indigo-50 rounded-xl border border-indigo-100 p-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-200 mb-3"></div>
                    <div className="w-16 h-3 bg-indigo-200 rounded-sm mb-2"></div>
                    <div className="w-10 h-4 bg-indigo-400 rounded-sm"></div>
                  </div>
                </div>
                <div className="flex-1 bg-gray-50 rounded-xl border border-gray-100 p-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex justify-between items-center mb-4 last:mb-0">
                      <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 rounded-lg bg-gray-200"></div>
                        <div>
                          <div className="w-24 h-3 bg-gray-200 rounded-sm mb-2"></div>
                          <div className="w-16 h-2 bg-gray-200 rounded-sm"></div>
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center">
                        <ChevronRight className="w-3 h-3 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-4 bg-gradient-to-r from-blue-600 to-violet-600 overflow-hidden flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 pr-16 items-center text-white/90 font-medium tracking-wide"
        >
          {[...marqueeText, ...marqueeText, ...marqueeText].map((text, i) => (
            <div key={i} className="flex items-center gap-16">
              <span>{text}</span>
              <Sparkles className="w-4 h-4 text-white/50" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stats Section */}
      <section id="stats" className="py-20 lg:py-24 px-5 bg-white border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center divide-x-0 lg:divide-x divide-border">
            {stats.map((s, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                key={i}
                className="flex flex-col items-center"
              >
                <div className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-600 mb-2">{s.value}</div>
                <div className="text-sm lg:text-base font-medium text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 lg:py-32 px-5 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 tracking-tight">Everything you need to succeed</h2>
            <p className="text-lg text-muted-foreground">A unified platform to track, learn, and revise all computer science concepts effectively.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((f, i) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                key={i}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-border/50 group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 shadow-md shadow-blue-900/5 group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-5 relative overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-blue-600 to-violet-600 rounded-[2.5rem] p-10 lg:p-16 text-white shadow-2xl shadow-blue-900/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 blur-3xl rounded-full" />

            <h2 className="text-3xl lg:text-5xl font-bold mb-6 tracking-tight relative z-10">Start Your Journey Today</h2>
            <p className="text-lg lg:text-xl text-white/80 mb-10 max-w-2xl mx-auto relative z-10">Join thousands of students preparing systematically for their dream tech companies.</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <Link to="/register" className="w-full sm:w-auto px-8 py-3.5 bg-white text-blue-600 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-center">
                Register
              </Link>
              <Link to="/login" className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors text-center">
                Log In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="font-bold text-lg">Balaji Placement Tracker © 2026</span>
          </div>
          <p className="text-muted-foreground font-medium italic">"Consistency Today, Victory Tomorrow."</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
