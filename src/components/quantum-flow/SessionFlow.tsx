"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

const SESSIONS = [
  { name: "Tokyo", active: false, time: "00:00 - 09:00 GMT" },
  { name: "London", active: true, time: "08:00 - 17:00 GMT" },
  { name: "New York", active: true, time: "13:00 - 22:00 GMT" }
];

export function SessionFlow() {
  const marketCondition = useSystemStore(state => state.marketCondition);
  const activeColor = marketCondition === 'bullish' ? 'bg-emerald-glow' : marketCondition === 'bearish' ? 'bg-crimson-glow' : 'bg-gold';

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 relative z-10">
      <div className="flex items-center justify-between mb-4 px-4">
        <div className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
          Global Liquidity Migration
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-mono flex items-center gap-2">
          <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", activeColor)} />
          Cross-Session Overlap Detected
        </div>
      </div>

      <div className="glass-panel p-6 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Background Flow Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent -translate-y-1/2" />
          <motion.div 
            className={cn("absolute top-1/2 left-0 w-32 h-[2px] -translate-y-1/2 blur-[2px]", activeColor)}
            animate={{ x: ["-100%", "800%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {SESSIONS.map((session, index) => (
          <div key={session.name} className="relative z-10 flex-1 text-center md:text-left flex flex-col items-center md:items-start w-full">
            <div className="flex items-center gap-3 mb-2">
              <div className={cn(
                "w-2 h-2 rounded-full transition-colors duration-1000",
                session.active ? activeColor : "bg-white/10"
              )} />
              <span className={cn(
                "uppercase tracking-widest text-sm font-medium transition-colors duration-1000",
                session.active ? "text-gray-200" : "text-gray-600"
              )}>
                {session.name}
              </span>
            </div>
            <div className="text-[10px] text-gray-500 font-mono tracking-wider ml-5">
              {session.time}
            </div>
            
            {/* Connection Lines (Hidden on mobile) */}
            {index < SESSIONS.length - 1 && (
              <div className="hidden md:block absolute right-0 top-3 w-1/4 h-[1px] bg-white/10" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
