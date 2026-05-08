"use client";

import { motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

export function PortfolioOverview() {
  const { portfolioData, isPortfolioLoading } = useSystemStore();

  const formatEquity = (value: number) => {
    if (value >= 1e9) return { val: (value / 1e9).toFixed(1), suffix: 'B' };
    if (value >= 1e6) return { val: (value / 1e6).toFixed(1), suffix: 'M' };
    return { val: value.toLocaleString(), suffix: '' };
  };

  const getPnlPercentage = () => {
    if (!portfolioData) return 0;
    return ((portfolioData.daily_pnl / portfolioData.equity) * 100).toFixed(2);
  };

  if (isPortfolioLoading || !portfolioData) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 w-full flex flex-col gap-6 relative overflow-hidden"
      >
        <div className="flex items-center justify-between opacity-50">
          <div className="flex flex-col gap-2">
            <div className="w-32 h-3 bg-white/10 rounded animate-pulse" />
            <div className="w-48 h-8 bg-white/10 rounded animate-pulse" />
          </div>
          <div className="flex flex-col gap-2 items-end">
            <div className="w-24 h-3 bg-white/10 rounded animate-pulse" />
            <div className="w-32 h-6 bg-white/10 rounded animate-pulse" />
          </div>
        </div>
        <div className="h-[1px] w-full bg-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-white/20 animate-[translateX_2s_infinite]" />
        </div>
        <div className="grid grid-cols-3 gap-4 opacity-50">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex flex-col gap-2">
              <div className="w-16 h-3 bg-white/10 rounded animate-pulse" />
              <div className="w-20 h-6 bg-white/10 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  const equity = formatEquity(portfolioData.equity);
  const pnlPercent = getPnlPercentage();
  const isPositive = portfolioData.daily_pnl >= 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel p-6 w-full flex flex-col gap-6 relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-[2s] ease-in-out" />
      
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <div className="text-[10px] uppercase tracking-[0.25em] text-gray-500 mb-1 font-medium">
            Total Capital Exposure
          </div>
          <div className="text-3xl font-light tracking-wider text-white flex items-center gap-3">
            ${equity.val}<span className="text-gray-500 text-xl">{equity.suffix}</span>
            <span className={cn(
              "text-sm font-mono tracking-normal px-2 py-0.5 rounded border flex items-center gap-1",
              isPositive 
                ? "text-emerald-glow bg-emerald-glow/10 border-emerald/20" 
                : "text-crimson-glow bg-crimson-glow/10 border-crimson/20"
            )}>
              <span className={cn(
                "w-1 h-1 rounded-full animate-pulse",
                isPositive ? "bg-emerald-glow" : "bg-crimson-glow"
              )} />
              {isPositive ? '+' : ''}{pnlPercent}%
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-right">
          <div className="flex flex-col">
            <div className="text-[9px] uppercase tracking-widest text-gray-600 font-mono mb-1">
              Active Strategy
            </div>
            <div className="text-xs uppercase tracking-widest text-gray-300 font-medium border border-white/10 px-3 py-1 rounded bg-white/5">
              {portfolioData.institutional_metrics.active_strategy || 'SYSTEM-DEFAULT'}
            </div>
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-white/5 relative">
        <motion.div 
          className={cn(
            "absolute left-0 top-0 h-full w-1/4",
            portfolioData.market_bias === 'bullish' ? 'bg-emerald-glow' : portfolioData.market_bias === 'bearish' ? 'bg-crimson-glow' : 'bg-gold'
          )}
          animate={{ x: ['-100%', '400%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Equities", val: `${portfolioData.institutional_metrics.allocations?.equities || 0}%`, color: "text-emerald-glow" },
          { label: "Treasuries", val: `${portfolioData.institutional_metrics.allocations?.treasuries || 0}%`, color: "text-gray-300" },
          { label: "Commodities", val: `${portfolioData.institutional_metrics.allocations?.commodities || 0}%`, color: "text-gold" }
        ].map(item => (
          <div key={item.label} className="flex flex-col gap-1">
            <div className="text-[9px] uppercase tracking-widest text-gray-500 font-mono">
              {item.label}
            </div>
            <div className={cn("text-lg font-light tracking-wide", item.color)}>
              {item.val}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
