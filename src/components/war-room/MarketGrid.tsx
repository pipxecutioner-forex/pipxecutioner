"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ASSETS = [
  { sym: "XAUUSD", trend: 1, flow: 85, vol: "2.34" },
  { sym: "DXY", trend: -1, flow: 62, vol: "1.12" },
  { sym: "US10Y", trend: 1, flow: 78, vol: "1.85" },
  { sym: "OIL", trend: -1, flow: 45, vol: "3.42" },
  { sym: "NQ100", trend: 0, flow: 50, vol: "4.15" },
  { sym: "BTC", trend: 1, flow: 92, vol: "5.80" },
  { sym: "VIX", trend: -1, flow: 30, vol: "2.10" },
  { sym: "BND", trend: 0, flow: 55, vol: "0.85" },
  { sym: "EURUSD", trend: 1, flow: 68, vol: "1.45" },
  { sym: "USDJPY", trend: -1, flow: 82, vol: "1.95" },
];

export function MarketGrid() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel p-5 w-full flex flex-col relative overflow-hidden bg-obsidian/60 border border-white/10"
    >
      <div className="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-medium mb-4 flex items-center justify-between border-b border-white/5 pb-2">
        <span>Global Market Grid</span>
        <span className="font-mono text-emerald-glow animate-pulse">SYNCED</span>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
        {ASSETS.map((asset, i) => {
          const colorClass = asset.trend > 0 ? "text-emerald-glow" : asset.trend < 0 ? "text-crimson-glow" : "text-gold";
          const bgColor = asset.trend > 0 ? "bg-emerald" : asset.trend < 0 ? "bg-crimson" : "bg-gold";

          return (
              <motion.div 
                key={asset.sym}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="flex flex-col gap-1.5 group cursor-pointer p-2 -mx-2 rounded-sm transition-all duration-500 hover:bg-white/5 relative overflow-hidden"
              >
                {/* Cinematic Edge Highlight */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
                
                <div className="flex items-center justify-between relative z-10">
                  <span className="text-[10px] font-mono text-gray-400 group-hover:text-gray-100 font-bold tracking-widest transition-colors duration-500">{asset.sym}</span>
                  <span className={cn("text-[9px] font-mono transition-all duration-500 group-hover:drop-shadow-[0_0_8px_currentColor]", colorClass)}>
                    {asset.trend > 0 ? "LONG" : asset.trend < 0 ? "SHRT" : "HOLD"}
                  </span>
                </div>
              
              {/* Liquidity Sparkline / Concentration Bar */}
              <div className="h-[2px] w-full bg-white/5 relative overflow-hidden z-10">
                <motion.div 
                  className={cn("absolute top-0 left-0 h-full", bgColor)}
                  initial={{ width: 0 }}
                  animate={{ width: `${asset.flow}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 + i * 0.05 }}
                />
              </div>
              
              <div className="text-[8px] text-gray-600 font-mono flex justify-between uppercase">
                <span>Vol: {asset.vol}%</span>
                <span>Liq: {asset.flow}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
