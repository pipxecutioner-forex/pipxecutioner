"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { useIntelligenceStore } from "@/store/useIntelligenceStore";
import { cn } from "@/lib/utils";

export function MacroBriefings() {
  const volatilityLevel = useSystemStore(state => state.volatilityLevel);
  const { macroNarratives, macroIndex } = useIntelligenceStore();

  const isHighVol = volatilityLevel === 'high';
  const activeNarrative = macroNarratives[macroIndex]?.narrative_text || "Establishing secure macro intelligence uplink...";

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel p-5 w-full flex flex-col relative overflow-hidden bg-obsidian/80 border-t-2 border-white/20"
    >
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
        <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-mono flex items-center gap-2">
          <div className={cn("w-2 h-2", isHighVol ? "bg-crimson-glow" : "bg-emerald-glow")} />
          Macro Catalyst Alert
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Threat Lvl</span>
          <span className={cn("text-[9px] font-mono font-bold px-1.5 py-0.5 rounded", isHighVol ? "bg-crimson/20 text-crimson-glow" : "bg-emerald/20 text-emerald-glow")}>
            {isHighVol ? "ELEVATED" : "NOMINAL"}
          </span>
        </div>
      </div>

      <div className="h-[80px] relative z-10 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={macroIndex}
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 text-[13px] text-gray-200 font-mono leading-relaxed tracking-wider"
          >
            &gt; {activeNarrative}
            <motion.span 
              className="inline-block w-2 h-3 bg-white/50 ml-1 translate-y-0.5"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
