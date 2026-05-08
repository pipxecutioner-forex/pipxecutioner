"use client";

import { motion } from "framer-motion";

const ALERTS = [
  "SYSTEM_LOG_001: Macro liquidity pool expansion detected in EURUSD.",
  "AI_NODE_7A: Cross-asset correlation increasing between XAU and US10Y.",
  "VOL_SCANNER: Intraday volatility compressing ahead of session open.",
  "SYSTEM_LOG_002: Algorithmic volume spike recorded at 14:02 GMT.",
  "AI_NODE_3B: Risk-off parameters satisfied; awaiting confirmation."
];

export function IntelligenceStream() {
  return (
    <div className="fixed bottom-0 left-0 w-full h-8 bg-obsidian-light border-t border-white/5 z-50 overflow-hidden flex items-center">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-obsidian-light to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-obsidian-light to-transparent z-10" />
      
      <div className="flex items-center whitespace-nowrap">
        <motion.div
          className="flex items-center gap-16 text-[10px] uppercase tracking-[0.2em] font-mono text-gray-500"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {/* Duplicate array to create seamless loop */}
          {[...ALERTS, ...ALERTS].map((alert, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-1 h-1 bg-gold rounded-full opacity-50" />
              {alert}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
