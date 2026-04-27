import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export const AuthLayout = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) => {
  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Motivational Panel */}
      <div className="hidden lg:flex w-1/2 gradient-primary p-12 text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-white opacity-20 blur-3xl rounded-full" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent opacity-30 blur-3xl rounded-full" />

        <div className="relative z-10 flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 hover:bg-white/10 px-4 py-2 rounded-full transition text-white/90 hover:text-white backdrop-blur-sm border border-white/10">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium text-sm">Back to Home</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium backdrop-blur-sm shadow-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>Placement Preparation Hub</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold leading-[1.15] mb-6 tracking-tight">
              Consistency Today. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
                Victory Tomorrow.
              </span>
            </h1>
            <p className="text-lg text-white/80 leading-relaxed font-medium">
              Your all-in-one system to crack placements with discipline, consistency, and smart tracking. Start your journey today.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10">
          <p className="text-sm text-white/60 font-medium">Balaji Placement Tracker © 2026</p>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-background">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] gradient-primary opacity-5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] gradient-accent opacity-5 blur-[100px] rounded-full pointer-events-none lg:hidden" />
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md relative z-10"
        >
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <p className="font-bold text-xl tracking-tight text-foreground">Balaji Placement</p>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-2">{title}</h2>
            <p className="text-muted-foreground text-sm font-medium">{subtitle}</p>
          </div>

          <div className="pro-card p-6 sm:p-8 backdrop-blur-xl bg-background/60 border border-border/50 shadow-xl shadow-black/5">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
