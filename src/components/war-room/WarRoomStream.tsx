"use client";

import { motion } from "framer-motion";

const ALERTS = [
  "GLOBAL_MACRO_NODE_1: Liquidity compression expanding in Eurozone.",
  "VOL_SCANNER: Cross-asset correlation spike detected.",
  "AI_SYSTEM_09: Safe haven inflows actively monitored.",
  "GEO_POL_MONITOR: Tension matrix registering elevated stress.",
  "MACRO_ENGINE: Capital rotation from high-beta into defensive assets confirmed."
];

export function WarRoomStream() {
  return (
    <div className="fixed bottom-0 left-0 w-full h-6 border-t border-white/10 z-50 overflow-hidden flex items-center bg-obsidian">
      <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-obsidian to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-obsidian to-transparent z-10" />
      
      <div className="flex items-center whitespace-nowrap pl-4">
        <motion.div
          className="flex items-center gap-16 text-[8px] uppercase tracking-[0.3em] font-mono text-gray-400"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {[...ALERTS, ...ALERTS].map((alert, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-white/40">[{new Date().toISOString().substring(11, 19)}]</span>
              {alert}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
