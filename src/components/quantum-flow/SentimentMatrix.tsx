"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

const ASSETS = [
  { symbol: "XAUUSD", name: "Gold", state: "BULLISH", conf: 84, msg: "Safe haven inflows strengthening across major sessions." },
  { symbol: "DXY", name: "US Dollar", state: "BEARISH", conf: 62, msg: "Yield compression driving capital rotation." },
  { symbol: "BTCUSD", name: "Bitcoin", state: "BULLISH", conf: 91, msg: "Institutional liquidity accumulating at key support." },
  { symbol: "US10Y", name: "Bonds", state: "NEUTRAL", conf: 45, msg: "Consolidating ahead of Federal Reserve commentary." },
  { symbol: "NQ100", name: "Nasdaq", state: "BEARISH", conf: 78, msg: "Risk-off conditions triggering algorithmic distribution." }
];

export function SentimentMatrix() {
  const { marketCondition: globalCondition, portfolioData } = useSystemStore();

  return (
    <div className="flex flex-col gap-4 w-full max-w-sm relative z-10">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-slow" />
          Live Sentiment Matrix
        </div>
        {portfolioData && (
          <div className="font-mono text-emerald-glow opacity-80">
            SYS.CONF: {(portfolioData.ai_confidence * 100).toFixed(1)}%
          </div>
        )}
      </div>
      
      {ASSETS.map((asset, i) => (
        <motion.div
          key={asset.symbol}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-4 relative group overflow-hidden"
        >
          {/* Subtle hover sweep */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
          
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="font-medium text-gray-200 tracking-wide">{asset.symbol}</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">{asset.name}</div>
            </div>
            <div className="text-right">
              <div className={cn(
                "text-xs font-bold tracking-widest",
                asset.state === "BULLISH" ? "text-emerald-glow" : asset.state === "BEARISH" ? "text-crimson-glow" : "text-gold"
              )}>
                {asset.state}
              </div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">{asset.conf}% CONF</div>
            </div>
          </div>
          
          <div className="text-xs text-gray-400/80 leading-relaxed font-light">
            {asset.msg}
          </div>

          {/* Neural Activity Bar */}
          <div className="absolute bottom-0 left-0 h-[1px] bg-white/10 w-full overflow-hidden">
            <motion.div 
              className={cn(
                "h-full w-1/3",
                asset.state === "BULLISH" ? "bg-emerald" : asset.state === "BEARISH" ? "bg-crimson" : "bg-gold"
              )}
              animate={{ x: ["-100%", "300%"] }}
              transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
