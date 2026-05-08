"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

export function CapitalFlows() {
  const marketCondition = useSystemStore(state => state.marketCondition);
  const activeColor = marketCondition === 'bullish' ? '#10b981' : marketCondition === 'bearish' ? '#ef4444' : '#d4af37';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel p-6 w-full h-[220px] flex flex-col justify-between relative overflow-hidden group"
    >
      <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium flex justify-between z-10">
        <span>Capital Flow Migration</span>
        <span className="font-mono text-gray-600 flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-white/20 animate-pulse" />
          LIVE
        </span>
      </div>

      <div className="relative flex-1 flex items-center justify-between mt-4 z-10 px-4">
        
        {/* Nodes */}
        <div className="flex flex-col gap-8 relative z-20">
          <div className="flex items-center gap-3">
            <motion.div 
              className="w-2 h-2 rounded-full border border-white/30 bg-white/5"
              animate={{ borderColor: ['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.3)'] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <span className="text-[9px] uppercase tracking-widest text-gray-400 font-mono">Cash</span>
          </div>
          <div className="flex items-center gap-3">
            <motion.div 
              className="w-2 h-2 rounded-full border border-white/30 bg-white/5"
              animate={{ borderColor: ['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.3)'] }}
              transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            />
            <span className="text-[9px] uppercase tracking-widest text-gray-400 font-mono">Bonds</span>
          </div>
        </div>

        {/* Central Core Node (PX Router) */}
        <div className="relative flex flex-col items-center">
          {/* Orbital rings around router */}
          <motion.div 
            className="absolute w-12 h-12 rounded-full border border-white/5"
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute top-0 left-1/2 w-1 h-1 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
          </motion.div>
          <motion.div 
            className="absolute w-8 h-8 rounded-full border border-white/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />

          <div className="w-5 h-5 rounded-full border border-white/30 bg-obsidian-light flex items-center justify-center relative z-10 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
            <motion.div 
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: activeColor }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          
          {/* Terminal Router Label */}
          <div className="absolute -bottom-8 flex flex-col items-center gap-1">
            <span className="text-[8px] uppercase tracking-[0.3em] text-gray-400 font-mono whitespace-nowrap">
              PX Router
            </span>
            <motion.div 
              className="w-4 h-[1px]"
              style={{ backgroundColor: activeColor }}
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>

        {/* Output Nodes */}
        <div className="flex flex-col gap-8 items-end relative z-20">
          <div className="flex items-center gap-3">
            <span className="text-[9px] uppercase tracking-widest text-gray-200 font-mono">Equities</span>
            <div className={cn(
              "w-2 h-2 rounded-full shadow-[0_0_12px_currentColor]",
              marketCondition === 'bullish' ? 'bg-emerald-glow text-emerald-glow' : marketCondition === 'bearish' ? 'bg-crimson-glow text-crimson-glow' : 'bg-gold text-gold'
            )} />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[9px] uppercase tracking-widest text-gray-400 font-mono">Gold</span>
            <div className="w-2 h-2 rounded-full border border-white/20 bg-white/5" />
          </div>
        </div>

        {/* SVG Flow Lines (Premium Data Transitions) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
          {/* Faint static background paths */}
          <path d="M 40 40 C 100 40, 150 70, 200 70" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <path d="M 40 100 C 100 100, 150 70, 200 70" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <path d="M 200 70 C 250 70, 300 40, 360 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <path d="M 200 70 C 250 70, 300 100, 360 100" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

          {/* Active Capital Rotation Paths */}
          {/* Path 1: Cash to Router */}
          <motion.path 
            d="M 40 40 C 100 40, 150 70, 200 70" 
            fill="none" stroke={activeColor} strokeWidth="1.5" strokeDasharray="15 150" strokeLinecap="round"
            animate={{ strokeDashoffset: [165, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{ opacity: 0.7 }}
          />

          {/* Path 2: Router to Equities */}
          <motion.path 
            d="M 200 70 C 250 70, 300 40, 360 40" 
            fill="none" stroke={activeColor} strokeWidth="2" strokeDasharray="20 150" strokeLinecap="round"
            animate={{ strokeDashoffset: [170, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
          />
        </svg>

      </div>
    </motion.div>
  );
}
