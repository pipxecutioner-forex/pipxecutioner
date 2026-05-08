import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface LuxuryButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
}

export function LuxuryButton({ children, variant = 'primary', className, ...props }: LuxuryButtonProps) {
  const baseClasses = "group relative px-8 py-3 rounded-md overflow-hidden font-medium tracking-widest uppercase text-sm transition-all duration-700 flex items-center justify-center backdrop-blur-xl shadow-lg";
  
  const variants = {
    primary: "bg-gold/5 text-gold-light border border-gold/20 hover:bg-gold/15 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]",
    secondary: "bg-obsidian/60 text-gray-300 border border-white/5 hover:border-white/20 hover:text-white hover:bg-obsidian-light/80 hover:shadow-[0_0_25px_rgba(255,255,255,0.08)]",
    outline: "bg-emerald-glow/5 text-emerald-glow border border-emerald/20 hover:bg-emerald-glow/10 hover:border-emerald-glow/80 hover:shadow-[0_0_30px_rgba(16,185,129,0.25)]"
  };

  return (
    <motion.button
      whileHover={{ scale: 0.995 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    >
      {/* Background radial gradient that tracks hover state / adds depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      
      {/* Soft inner glow reflection */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />

      <span className="relative z-10 flex items-center gap-3">
        {children}
      </span>

      {/* Cinematic sweeping glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
    </motion.button>
  );
}
