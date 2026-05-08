"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";

export function TacticalRadar() {
  const volatilityLevel = useSystemStore(state => state.volatilityLevel);
  const color = volatilityLevel === 'high' ? '#ef4444' : volatilityLevel === 'medium' ? '#d4af37' : '#10b981';
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel p-5 w-full flex flex-col relative overflow-hidden border border-white/5 bg-obsidian/50"
    >
      <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-mono mb-4 flex items-center justify-between">
        <span>Volatility Scanner</span>
        <span className="text-[9px] text-gray-600">SYS_RADAR_01</span>
      </div>

      <div className="relative w-full aspect-square max-w-[180px] mx-auto flex items-center justify-center">
        {/* Angular Tactical Grids */}
        <div className="absolute inset-0 border border-white/10 rotate-45" />
        <div className="absolute inset-6 border border-white/5 rotate-45" />
        <div className="absolute inset-12 border border-white/5 rotate-45" />
        
        {/* Crosshairs */}
        <div className="absolute w-full h-[1px] bg-white/10" />
        <div className="absolute h-full w-[1px] bg-white/10" />

        {/* Angular Sweep */}
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{ background: `conic-gradient(from 0deg, transparent 80%, ${color} 100%)` }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Pressure Waves */}
        <motion.div 
          className="absolute w-4 h-4 border"
          style={{ borderColor: color }}
          animate={{ scale: [1, 15], opacity: [0.8, 0], rotate: 45 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
        />

        {/* Tactical Nodes */}
        <div className="absolute top-[20%] left-[30%] w-1.5 h-1.5 bg-white/50 rotate-45" />
        <div className="absolute bottom-[25%] right-[20%] w-1 h-1 bg-white/50 rotate-45" />
      </div>

      <div className="mt-4 flex justify-between text-[8px] uppercase tracking-widest text-gray-500 font-mono">
        <span>Macro Stress</span>
        <span className="text-white/60">SCANNING</span>
      </div>
    </motion.div>
  );
}
