"use client";

import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useSystemStore } from "@/store/useSystemStore";

export function QuantumFlowPreview() {
  const activeSessions = useSystemStore((state) => state.activeSessions);
  const isSessionOverlap = useSystemStore((state) => state.isSessionOverlap);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-24 py-20 z-20">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 bg-emerald-glow rounded-full animate-pulse" />
            <span className="text-emerald-glow tracking-[0.2em] text-sm font-semibold uppercase">
              Intelligence Layer
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            PX Quantum Flow
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl text-lg font-light leading-relaxed">
            Visualizing Tokyo → London → New York liquidity migration as flowing global macro intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sentiment Systems */}
          <GlassPanel className="p-8 lg:col-span-1 flex flex-col gap-6" intensity="high">
            <h3 className="text-gray-300 font-medium tracking-widest text-xs uppercase mb-4 border-b border-white/10 pb-4">
              Live Sentiment Core
            </h3>
            
            {[
              { asset: "XAUUSD", sentiment: "BULLISH", confidence: 84, color: "text-emerald-glow" },
              { asset: "DXY", sentiment: "BEARISH", confidence: 62, color: "text-crimson-glow" },
              { asset: "OIL", sentiment: "BULLISH", confidence: 71, color: "text-emerald-glow" },
              { asset: "BTC", sentiment: "VOLATILE", confidence: 45, color: "text-gold" }
            ].map((item) => (
              <div key={item.asset} className="flex flex-col gap-2 group">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white font-medium">{item.asset}</span>
                  <span className={`tracking-wider ${item.color} font-medium text-xs`}>
                    {item.sentiment}
                  </span>
                </div>
                <div className="h-1 w-full bg-obsidian-light rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.confidence}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={`h-full ${item.color.replace('text', 'bg')}`}
                  />
                </div>
              </div>
            ))}
          </GlassPanel>

          {/* Market Pulse Core / Liquidity Flow */}
          <GlassPanel className="p-8 lg:col-span-2 relative overflow-hidden" intensity="medium">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
            
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start">
                <h3 className="text-gray-300 font-medium tracking-widest text-xs uppercase">
                  Global Macro Flow
                </h3>
                <div className="px-3 py-1 rounded-full bg-emerald-glow/10 border border-emerald-glow/30 text-emerald-glow text-xs flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${isSessionOverlap ? 'bg-gold animate-ping' : 'bg-emerald-glow animate-pulse'}`} />
                  ACTIVE: {activeSessions.join(' / ').toUpperCase()}
                </div>
              </div>

              {/* Simulated Flow Visualization */}
                <div className="py-12 flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <div className={`text-center transition-all duration-500 ${activeSessions.includes('Tokyo') || activeSessions.includes('Sydney') ? 'opacity-100 scale-110' : 'opacity-40'}`}>
                      <div className={`w-16 h-16 rounded-full border ${activeSessions.includes('Tokyo') ? 'border-emerald-glow/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-white/20'} flex items-center justify-center mb-3`}>
                        <span className={activeSessions.includes('Tokyo') ? 'text-emerald-glow font-bold' : 'text-gold'}>TYO</span>
                      </div>
                    </div>
                  
                  <div className="flex-grow h-px bg-gradient-to-r from-transparent via-emerald-glow/50 to-transparent mx-4 relative overflow-hidden">
                    <motion.div 
                      className="absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-glow to-transparent"
                      animate={{ x: ["-100%", "300%"] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    />
                  </div>

                    <div className={`text-center transition-all duration-500 ${activeSessions.includes('London') ? 'opacity-100 scale-110' : 'opacity-40'}`}>
                      <div className={`w-16 h-16 rounded-full border ${activeSessions.includes('London') ? 'border-emerald-glow/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-white/20'} flex items-center justify-center mb-3`}>
                        <span className={activeSessions.includes('London') ? 'text-emerald-glow font-bold' : 'text-gold'}>LDN</span>
                      </div>
                    </div>

                  <div className="flex-grow h-px bg-gradient-to-r from-transparent via-emerald-glow/50 to-transparent mx-4 relative overflow-hidden">
                    <motion.div 
                      className="absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-glow to-transparent"
                      animate={{ x: ["-100%", "300%"] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: 1 }}
                    />
                  </div>

                    <div className={`text-center transition-all duration-500 ${activeSessions.includes('New York') ? 'opacity-100 scale-110' : 'opacity-40'}`}>
                      <div className={`w-16 h-16 rounded-full border ${activeSessions.includes('New York') ? 'border-emerald-glow/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-white/20'} flex items-center justify-center mb-3`}>
                        <span className={activeSessions.includes('New York') ? 'text-emerald-glow font-bold' : 'text-gold'}>NYK</span>
                      </div>
                    </div>
                </div>
              </div>

              {/* AI Reasoning Panel */}
              <div className="mt-8 bg-obsidian-light p-4 rounded-lg border border-white/5">
                <p className="text-sm text-gray-400 leading-relaxed">
                  <strong className="text-white">AI REASONING:</strong> Liquidity migrating rapidly from London close into NY open. Treasury yields exhibiting weakness, supporting structural bids in safe-haven assets.
                </p>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
