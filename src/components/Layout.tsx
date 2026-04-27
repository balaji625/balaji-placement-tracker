import { ReactNode, useEffect, useState } from "react";
import { Sidebar, MobileNav } from "./Sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { FOOTER_QUOTES } from "@/lib/dsaQuestions";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <MobileNav />
      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="lg:ml-72 px-5 lg:px-10 py-8 pb-28 lg:pb-10 max-w-7xl mx-auto"
      >
        {children}
        <Footer />
      </motion.main>
    </div>
  );
};

const Footer = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % FOOTER_QUOTES.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <footer className="mt-12">
      <div className="pro-card p-6 text-center overflow-hidden relative">
        <div className="absolute inset-0 gradient-primary opacity-[0.06]" />
        <div className="relative">
          <p className="text-lg lg:text-xl font-bold text-gradient">
            Balaji Placement Tracker — Discipline + Patience = Placement Success
          </p>
          <div className="h-6 mt-3 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={idx}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="text-sm text-muted-foreground italic absolute inset-0"
              >
                "{FOOTER_QUOTES[idx]}"
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </footer>
  );
};
