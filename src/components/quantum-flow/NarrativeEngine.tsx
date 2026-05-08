"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useIntelligenceStore } from "@/store/useIntelligenceStore";

export function NarrativeEngine() {
  const { macroNarratives, macroIndex } = useIntelligenceStore();

  const activeNarrative = macroNarratives[macroIndex]?.narrative_text || "Establishing secure macro intelligence uplink...";
  const totalNodes = Math.max(3, macroNarratives.length);

  return (
    <div className="glass-panel p-6 w-full max-w-md relative overflow-hidden group">
      {/* Top subtle border glow */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      {/* Quiet Intelligence Generation Motion (Subtle sweeping scan line) */}
      <motion.div 
        className="absolute top-0 bottom-0 left-0 w-[150px] bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg]"
        animate={{ x: ['-200%', '400%'] }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            {/* Slower, calmer pulse */}
            <span className="w-2 h-2 rounded-full bg-white absolute animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite] opacity-30" />
            <span className="w-1.5 h-1.5 rounded-full bg-white relative opacity-80" />
          </div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-medium">
            AI Macro Analysis
          </div>
        </div>
        
        {/* Subtle processing indicator */}
        <motion.div 
          className="flex gap-0.5"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="w-0.5 h-2 bg-gold/50" />
          <span className="w-0.5 h-3 bg-gold/50" />
          <span className="w-0.5 h-1.5 bg-gold/50" />
        </motion.div>
      </div>

      <div className="h-[80px] relative z-10 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={macroIndex}
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 text-sm md:text-base text-gray-200 font-light leading-relaxed tracking-wide"
          >
            "{activeNarrative}"
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Bars */}
      <div className="mt-4 flex gap-1 relative z-10">
        {Array.from({ length: totalNodes }).map((_, i) => (
          <div 
            key={i} 
            className="h-[1px] flex-1 bg-white/5 overflow-hidden relative"
          >
            {i === macroIndex && (
              <motion.div 
                className="absolute top-0 left-0 bottom-0 bg-gold/60"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 10, ease: "linear" }}
              />
            )}
            {i < macroIndex && <div className="absolute inset-0 bg-gold/20" />}
          </div>
        ))}
      </div>
    </div>
  );
}
