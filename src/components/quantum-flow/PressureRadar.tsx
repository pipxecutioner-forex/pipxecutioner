"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

export function PressureRadar() {
  const { volatilityLevel, marketCondition, portfolioData, isPortfolioLoading } = useSystemStore();

  const riskScore = portfolioData?.risk_score ?? (volatilityLevel === 'high' ? 80 : volatilityLevel === 'medium' ? 50 : 20);
  
  // High risk = faster radar, Low risk = slower radar
  // Max speed = 2s, Min speed = 12s
  const speed = Math.max(2, 12 - (riskScore / 10));
  
  const baseColor = marketCondition === 'bullish' ? '#10b981' : marketCondition === 'bearish' ? '#ef4444' : '#d4af37';
  const colorClass = marketCondition === 'bullish' ? 'bg-emerald' : marketCondition === 'bearish' ? 'bg-crimson' : 'bg-gold';

  return (
    <div className="glass-panel p-6 w-full max-w-md relative overflow-hidden mt-6 group">
      {/* Subtle sweep line on panel background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100"
        animate={{ y: ['-100%', '200%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center justify-between relative z-10">
        <span className="flex items-center gap-2">
          <motion.span 
            className="w-1 h-1 rounded-full bg-gray-400"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          Macro Pressure Radar
        </span>
        <span className="font-mono text-gray-400">{volatilityLevel.toUpperCase()} VOLATILITY</span>
      </div>

      <div className="relative w-full aspect-square max-w-[200px] mx-auto flex items-center justify-center">
        {/* Radar Grids (More tactical, lower opacity) */}
        <div className="absolute inset-0 rounded-full border border-white/5" />
        <div className="absolute inset-5 rounded-full border border-white/5" />
        <div className="absolute inset-10 rounded-full border border-white/10 stroke-dasharray-[2_4]" style={{ borderStyle: 'dashed' }} />
        <div className="absolute inset-16 rounded-full border border-white/10" />
        
        {/* Crosshairs */}
        <div className="absolute w-full h-[1px] bg-white/5" />
        <div className="absolute h-full w-[1px] bg-white/5" />

        {/* Center Node */}
        <div className={cn("absolute w-1.5 h-1.5 rounded-full shadow-[0_0_15px_currentColor]", colorClass)} />

        {/* Radar Sweep (Soft, slow gradient) */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-20"
          style={{
            background: `conic-gradient(from 0deg, transparent 80%, ${baseColor} 100%)`
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        />

        {/* Volatility Pulse Ripples (Expanding rings from center) */}
        <motion.div 
          className="absolute inset-0 rounded-full border border-white opacity-0"
          style={{ borderColor: baseColor }}
          animate={{ scale: [0.2, 1], opacity: [0.3, 0] }}
          transition={{ duration: speed * 0.8, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.div 
          className="absolute inset-0 rounded-full border border-white opacity-0"
          style={{ borderColor: baseColor }}
          animate={{ scale: [0.2, 1], opacity: [0.3, 0] }}
          transition={{ duration: speed * 0.8, repeat: Infinity, ease: "easeOut", delay: speed * 0.4 }}
        />

        {/* Tactical Blips (Fading with sweep) */}
        <motion.div 
          className={cn("absolute w-1 h-1 rounded-full left-[30%] top-[35%] shadow-lg", colorClass)}
          animate={{ opacity: [0, 0.8, 0], scale: [1, 1.5, 1] }}
          transition={{ duration: speed, repeat: Infinity, delay: speed * 0.2 }}
        />
        <motion.div 
          className={cn("absolute w-1.5 h-1.5 rounded-full right-[25%] bottom-[30%] shadow-lg", colorClass)}
          animate={{ opacity: [0, 0.6, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: speed, repeat: Infinity, delay: speed * 0.7 }}
        />
      </div>

      <div className="mt-6 flex justify-between text-[9px] uppercase tracking-widest text-gray-500 relative z-10">
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 border border-gray-500 rounded-sm" />
          Liquidity Comp.
        </span>
        <span className="text-gray-400">Scanning...</span>
      </div>
    </div>
  );
}
