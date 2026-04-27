import { ReactNode } from "react";
import { motion } from "framer-motion";

export const StatCard = ({
  title,
  value,
  icon,
  gradient = "primary",
  delay = 0,
}: {
  title: string;
  value: ReactNode;
  icon: ReactNode;
  gradient?: "primary" | "accent" | "success" | "warm";
  delay?: number;
}) => {
  const gradMap = {
    primary: "gradient-primary",
    accent: "gradient-accent",
    success: "gradient-success",
    warm: "gradient-warm",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass-card p-5 relative overflow-hidden group"
    >
      <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full ${gradMap[gradient]} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`} />
      <div className="flex items-start justify-between relative">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl ${gradMap[gradient]} flex items-center justify-center text-white shadow-lg`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};
