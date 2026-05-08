"use client";

import { motion } from "framer-motion";

const TERMINAL_LOGS = [
  "14:02:11 | PORTFOLIO_SYNC | Asset allocation parameters verified.",
  "14:02:18 | MACRO_SCAN | Assessing liquidity depth across Tokyo session.",
  "14:02:24 | RISK_ENGINE | VaR thresholds maintaining nominal levels.",
  "14:02:30 | AI_CORE | Cross-asset correlation matrix updated successfully.",
  "14:02:35 | NET_FLOW | Capital migration from treasuries to equities confirmed."
];

export function AmbientTerminalStream() {
  return (
    <div className="fixed bottom-0 left-0 w-full h-8 border-t border-white/5 z-50 overflow-hidden flex items-center bg-obsidian/80 backdrop-blur-md">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-obsidian to-transparent z-10" />
      
      <div className="flex items-center whitespace-nowrap pl-8">
        <motion.div
          className="flex items-center gap-16 text-[9px] uppercase tracking-[0.25em] font-mono text-gray-600"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {/* Duplicate for seamless loop */}
          {[...TERMINAL_LOGS, ...TERMINAL_LOGS].map((log, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-1 h-3 bg-white/10" />
              {log}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
