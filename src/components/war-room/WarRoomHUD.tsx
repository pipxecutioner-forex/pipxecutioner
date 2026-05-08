"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

export function WarRoomHUD() {
  const { marketCondition, portfolioData } = useSystemStore();
  
  const activeBias = portfolioData?.market_bias || marketCondition;
  const riskScore = portfolioData?.risk_score ?? 30;

  const color = activeBias === 'bullish' ? '#10b981' : activeBias === 'bearish' ? '#ef4444' : '#d4af37';
  
  // High risk = faster rings (e.g. 60s), Low risk = slower rings (e.g. 180s)
  const ringDuration = Math.max(40, 180 - riskScore);
  const hazeDuration = Math.max(5, 15 - (riskScore / 10));

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
      
      {/* Background Tension Haze */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ 
          background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)` 
        }}
        animate={{ opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: hazeDuration, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Massive Angular Targeting Brackets */}
      <div className="absolute w-[800px] h-[800px] opacity-20">
        {/* Top Left Bracket */}
        <motion.div 
          className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2"
          style={{ borderColor: color }}
          initial={{ opacity: 0, x: -20, y: -20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        {/* Top Right Bracket */}
        <motion.div 
          className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-white"
          initial={{ opacity: 0, x: 20, y: -20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        {/* Bottom Left Bracket */}
        <motion.div 
          className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-white"
          initial={{ opacity: 0, x: -20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        {/* Bottom Right Bracket */}
        <motion.div 
          className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2"
          style={{ borderColor: color }}
          initial={{ opacity: 0, x: 20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </div>

      {/* Inner Precision Crosshairs */}
      <div className="absolute w-[600px] h-[600px] opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="white" strokeWidth="0.1" strokeDasharray="1 8" />
          <line x1="50" y1="0" x2="50" y2="10" stroke="white" strokeWidth="0.2" />
          <line x1="50" y1="90" x2="50" y2="100" stroke="white" strokeWidth="0.2" />
          <line x1="0" y1="50" x2="10" y2="50" stroke="white" strokeWidth="0.2" />
          <line x1="90" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.2" />
        </svg>
      </div>

      {/* Dynamic Data Ring */}
      <motion.div 
        className="absolute w-[700px] h-[700px] opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: ringDuration, repeat: Infinity, ease: "linear" }}
      >
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="49" fill="none" stroke={color} strokeWidth="0.2" strokeDasharray="20 40 5 40" />
        </svg>
      </motion.div>

      {/* Center Reticle */}
      <div className="absolute w-8 h-8 opacity-30 flex items-center justify-center">
        <div className="absolute w-[1px] h-full bg-white/50" />
        <div className="absolute h-[1px] w-full bg-white/50" />
        <motion.div 
          className="absolute w-2 h-2 rounded-full border border-white"
          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
