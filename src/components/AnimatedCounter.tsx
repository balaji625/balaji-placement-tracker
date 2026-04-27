import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

export const AnimatedCounter = ({ value, suffix = "", className = "" }: { value: number; suffix?: string; className?: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, { duration: 1.2, ease: "easeOut" });
    return controls.stop;
  }, [value, count]);

  return (
    <span className={className}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

export const ProgressCircle = ({ value, size = 100, stroke = 8, label, gradient = "primary" }: { value: number; size?: number; stroke?: number; label?: string; gradient?: "primary" | "accent" | "success" | "warm" }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const gradId = `grad-${gradient}`;
  const colors: Record<string, [string, string]> = {
    primary: ["hsl(var(--primary))", "hsl(var(--primary-glow))"],
    accent: ["hsl(var(--accent))", "hsl(var(--primary))"],
    success: ["hsl(var(--success))", "hsl(180 70% 50%)"],
    warm: ["hsl(var(--warning))", "hsl(var(--destructive))"],
  };
  const [c1, c2] = colors[gradient];

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <AnimatedCounter value={value} suffix="%" className="text-xl font-bold" />
        {label && <span className="text-[10px] text-muted-foreground mt-0.5">{label}</span>}
      </div>
    </div>
  );
};
