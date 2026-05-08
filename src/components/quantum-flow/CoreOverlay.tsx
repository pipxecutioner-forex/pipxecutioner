"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";

export function CoreOverlay() {
  const marketCondition = useSystemStore(state => state.marketCondition);
  const emissiveColor = marketCondition === 'bullish' ? '#10b981' : marketCondition === 'bearish' ? '#ef4444' : '#d4af37';

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
      
      {/* Background Macro Grid (Distant Depth) */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.02] transform scale-[2] pointer-events-none" />

      {/* Atmospheric Midground Haze */}
      <motion.div 
        className="absolute w-[800px] h-[800px] rounded-full blur-[100px] opacity-10"
        style={{ backgroundColor: emissiveColor }}
        animate={{ opacity: [0.05, 0.15, 0.05], scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Outer framing ring */}
      <motion.div 
        className="absolute w-[800px] h-[800px] rounded-full border border-white/5"
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
      >
        <svg className="w-full h-full opacity-30" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 6" />
        </svg>
      </motion.div>

      {/* Inner complex data ring */}
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full border border-gold/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
      >
        <svg className="w-full h-full opacity-40 text-gold" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="8 4 1 4" />
        </svg>
      </motion.div>

      {/* Flowing Liquidity Paths (Neural Data Streams) */}
      <svg className="absolute w-[700px] h-[700px] opacity-40" viewBox="0 0 100 100" style={{ color: emissiveColor }}>
        {/* Orbital Path 1 */}
        <motion.circle 
          cx="50" cy="50" r="40" 
          fill="none" stroke="currentColor" strokeWidth="0.15" strokeDasharray="40 100" strokeLinecap="round"
          animate={{ strokeDashoffset: [140, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        {/* Orbital Path 2 (Reverse) */}
        <motion.circle 
          cx="50" cy="50" r="35" 
          fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="20 120" strokeLinecap="round"
          animate={{ strokeDashoffset: [0, 140] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      {/* Center targeting crosshairs */}
      <div className="absolute w-[450px] h-[450px] opacity-40">
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2" />
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2" />
      </div>
      
      {/* Animated data pulses radiating outwards (Intelligence Waves) */}
      <motion.div 
        className="absolute w-[250px] h-[250px] rounded-full border border-emerald/20"
        animate={{ scale: [1, 3], opacity: [0.3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.div 
        className="absolute w-[250px] h-[250px] rounded-full border border-emerald/10"
        animate={{ scale: [1, 3], opacity: [0.3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeOut", delay: 3 }}
      />

      {/* Foreground Ambient Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/40 rounded-full blur-[1px]"
            initial={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%`,
              opacity: 0
            }}
            animate={{ 
              top: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 15 + Math.random() * 20, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>
    </div>
  );
}
