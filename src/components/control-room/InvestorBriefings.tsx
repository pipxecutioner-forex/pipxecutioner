"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { useIntelligenceStore } from "@/store/useIntelligenceStore";
import { cn } from "@/lib/utils";

export function InvestorBriefings() {
  const { portfolioData } = useSystemStore();
  const { tacticalNarratives, tacticalIndex } = useIntelligenceStore();

  const aiConf = portfolioData?.ai_confidence ?? 0.8;
  const isConfident = aiConf > 0.6;
  const accentColor = isConfident ? "bg-emerald-glow/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]" : "bg-gold/40 shadow-[0_0_10px_rgba(212,175,55,0.3)]";

  const activeNarrative = tacticalNarratives[tacticalIndex]?.narrative_text || "Establishing secure tactical uplink...";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel p-6 w-full flex flex-col gap-4 relative overflow-hidden h-[180px] border border-white/5 group"
    >
      {/* Subtle background radar scan overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
      <motion.div 
        className="absolute top-0 bottom-0 left-0 w-[50px] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent skew-x-[-20deg]"
        animate={{ x: ['-200%', '800%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <div className="flex items-center justify-between relative z-10 border-b border-white/5 pb-3">
        <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            {/* Slower, more institutional pulse if confident */}
            <span className={cn(
              "absolute rounded-full opacity-30",
              isConfident ? "w-2 h-2 bg-emerald-glow animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" : "w-2 h-2 bg-gold animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"
            )} />
            <span className={cn("w-1.5 h-1.5 rounded-full relative", isConfident ? "bg-emerald-glow" : "bg-gold")} />
          </div>
          Executive Briefing
        </div>
        
        {/* Live Analysis Processing Indicator */}
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
            Processing
          </span>
          <motion.div 
            className={cn("w-1 h-3", isConfident ? "bg-emerald-glow/40" : "bg-white/20")}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: isConfident ? 2 : 1.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>

      <div className="flex-1 relative z-10 mt-1 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={tacticalIndex}
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Stronger typography hierarchy */}
            <div className={cn("text-[9px] font-mono mb-2 tracking-widest uppercase", isConfident ? "text-emerald-glow/70" : "text-gold/70")}>
              AI Insight {(tacticalIndex % Math.max(1, tacticalNarratives.length)) + 1}/{Math.max(1, tacticalNarratives.length)}
            </div>
            <div className="text-sm text-gray-200 font-light leading-relaxed tracking-wide">
              "{activeNarrative}"
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Line */}
      <div className="absolute bottom-0 left-0 h-[1px] bg-white/5 w-full">
        <motion.div 
          key={tacticalIndex}
          className={cn("h-full", accentColor)}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 12, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
