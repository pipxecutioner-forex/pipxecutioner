"use client";

import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function MarketWarRoomPreview() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-24 py-20 z-20 bg-gradient-to-b from-transparent to-obsidian/90">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">
            Market War Room
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            NASA mission control for macro markets. Monitor central bank liquidity, volatility radars, and economic pulse systems in real-time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
          {/* Volatility Radar */}
          <GlassPanel className="col-span-1 lg:col-span-4 p-6 relative overflow-hidden" intensity="high">
            <h3 className="text-gray-300 font-medium tracking-widest text-xs uppercase mb-6 z-10 relative">
              Volatility Radar
            </h3>
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <div className="w-64 h-64 border border-emerald-glow rounded-full relative">
                <div className="absolute inset-0 border border-emerald-glow/50 rounded-full scale-75" />
                <div className="absolute inset-0 border border-emerald-glow/20 rounded-full scale-50" />
                {/* Radar Sweep */}
                <motion.div 
                  className="absolute top-1/2 left-1/2 w-32 h-1 bg-gradient-to-r from-emerald-glow to-transparent origin-left"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>
            {/* Target blips */}
            <div className="absolute top-[40%] left-[60%] w-2 h-2 bg-crimson rounded-full animate-ping" />
            <div className="absolute top-[60%] left-[30%] w-2 h-2 bg-gold rounded-full animate-ping" style={{ animationDelay: '1s' }} />
          </GlassPanel>

          {/* Central Bank Monitoring & Heatmap */}
          <GlassPanel className="col-span-1 lg:col-span-8 p-6 flex flex-col" intensity="medium">
            <h3 className="text-gray-300 font-medium tracking-widest text-xs uppercase mb-6">
              Macro Liquidity Pressure
            </h3>
            
            <div className="flex-grow grid grid-cols-5 grid-rows-3 gap-2">
              {Array.from({ length: 15 }).map((_, i) => {
                // Generate a random intensity class for the heatmap
                const isRed = i % 7 === 0;
                const isGreen = i % 3 === 0 && !isRed;
                const bgClass = isRed ? 'bg-crimson/80' : isGreen ? 'bg-emerald-glow/80' : 'bg-obsidian-light border border-white/5';
                
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className={`rounded shadow-inner ${bgClass}`}
                  />
                )
              })}
            </div>
            
            <div className="mt-6 flex justify-between items-center text-xs text-gray-500 uppercase tracking-widest border-t border-white/10 pt-4">
              <span>FED: Hawkish Bias</span>
              <span>ECB: Neutral</span>
              <span>BOJ: Intervening</span>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
