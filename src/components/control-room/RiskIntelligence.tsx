"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

export function RiskIntelligence() {
  const volatilityLevel = useSystemStore(state => state.volatilityLevel);
  const isHighRisk = volatilityLevel === 'high';
  
  const riskColor = isHighRisk ? '#ef4444' : '#d4af37';
  const riskClass = isHighRisk ? 'text-crimson-glow' : 'text-gold';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel p-6 w-full h-[220px] flex gap-6 relative overflow-hidden group"
    >
      <div className="flex-1 flex flex-col justify-between z-10">
        <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium">
          Risk & Volatility
        </div>
        
        <div>
          <div className="text-[9px] uppercase tracking-widest text-gray-600 font-mono mb-1">
            Drawdown Pressure
          </div>
          <div className={cn("text-2xl font-light tracking-widest", riskClass)}>
            {isHighRisk ? 'ELEVATED' : 'NOMINAL'}
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col">
            <div className="text-[8px] uppercase tracking-widest text-gray-600 font-mono">VaR (95%)</div>
            <div className="text-sm text-gray-300 font-medium">1.24%</div>
          </div>
          <div className="flex flex-col">
            <div className="text-[8px] uppercase tracking-widest text-gray-600 font-mono">Beta</div>
            <div className="text-sm text-gray-300 font-medium">0.82</div>
          </div>
        </div>
      </div>

      <div className="relative w-[120px] h-[120px] self-center flex items-center justify-center shrink-0 z-10">
        {/* Radar grids */}
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-4 rounded-full border border-white/5" style={{ borderStyle: 'dashed' }} />
        <div className="absolute inset-8 rounded-full border border-white/5" />
        
        {/* Crosshair */}
        <div className="absolute w-full h-[1px] bg-white/5" />
        <div className="absolute h-full w-[1px] bg-white/5" />

        {/* Heat matrix polygon */}
        <motion.svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100">
          <motion.polygon 
            points={isHighRisk ? "50,20 80,40 70,80 30,80 20,40" : "50,30 70,45 60,70 40,70 30,45"}
            fill={riskColor}
            stroke={riskColor}
            strokeWidth="1"
            animate={{ 
              points: [
                "50,30 70,45 60,70 40,70 30,45", 
                "50,25 75,40 65,75 35,75 25,40", 
                "50,30 70,45 60,70 40,70 30,45"
              ] 
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>
      </div>

      {/* Atmospheric danger glow */}
      {isHighRisk && (
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-crimson/20 blur-3xl rounded-full" />
      )}
    </motion.div>
  );
}
