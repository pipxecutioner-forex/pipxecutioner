"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

const REGIONS = [
  { name: "US Markets", x: "15%" },
  { name: "London", x: "35%" },
  { name: "Europe", x: "50%" },
  { name: "Middle East", x: "65%" },
  { name: "Tokyo / Asia", x: "85%" },
];

export function GlobalFlowMap() {
  const { marketCondition, portfolioData } = useSystemStore();
  
  const activeBias = portfolioData?.market_bias || marketCondition;
  const riskScore = portfolioData?.risk_score ?? 30;

  const color = activeBias === 'bullish' ? '#10b981' : activeBias === 'bearish' ? '#ef4444' : '#d4af37';
  
  // Base durations for flows, adjusted by risk score. Higher risk = faster flows
  const flowSpeedMultiplier = Math.max(0.5, 1.5 - (riskScore / 100));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full h-[150px] relative mt-8 z-10 border-t border-white/5"
    >
      <div className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-gray-500 font-mono">
        Global Liquidity Map
      </div>

      {/* SVG Flow Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        {/* Main Base Arc */}
        <path d="M 0 100 Q 50% 150 100% 100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        
        {/* Active Rotational Flows */}
        <motion.path 
          d="M 15% 115 Q 35% 50 50% 120" 
          fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="20 150" strokeLinecap="round"
          animate={{ strokeDashoffset: [170, 0] }}
          transition={{ duration: 4 * flowSpeedMultiplier, repeat: Infinity, ease: "linear" }}
        />
        <motion.path 
          d="M 50% 120 Q 65% 50 85% 115" 
          fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="30 200" strokeLinecap="round"
          animate={{ strokeDashoffset: [230, 0] }}
          transition={{ duration: 5 * flowSpeedMultiplier, repeat: Infinity, ease: "linear", delay: 1 * flowSpeedMultiplier }}
        />
        <motion.path 
          d="M 85% 115 Q 50% 200 15% 115" 
          fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="10 300" strokeLinecap="round"
          animate={{ strokeDashoffset: [310, 0] }}
          transition={{ duration: 6 * flowSpeedMultiplier, repeat: Infinity, ease: "linear", delay: 2 * flowSpeedMultiplier }}
        />
      </svg>

      {/* Region Nodes */}
      {REGIONS.map((region, i) => (
        <div 
          key={region.name} 
          className="absolute flex flex-col items-center gap-2 transform -translate-x-1/2"
          style={{ left: region.x, top: "115px" }}
        >
          <div className="w-1.5 h-1.5 rounded-sm bg-white/20 rotate-45" />
          <span className="text-[8px] uppercase tracking-widest text-gray-500 font-mono whitespace-nowrap">
            {region.name}
          </span>
        </div>
      ))}
    </motion.div>
  );
}
