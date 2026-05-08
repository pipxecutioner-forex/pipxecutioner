"use client";

import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

export function PerformanceIntelligence() {
  return (
    <section className="relative flex flex-col justify-center px-8 md:px-24 py-32 z-20">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">
            Performance Intelligence
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl text-lg font-light leading-relaxed">
            Institutional-grade analytics and glowing equity curves representing absolute precision in macro capital deployment.
          </p>
        </motion.div>

        <GlassPanel className="p-8 h-96 relative overflow-hidden flex flex-col" intensity="medium">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
          <h3 className="text-gray-300 font-medium tracking-widest text-xs uppercase mb-8 z-10">
            PX Quantum Fund Tracking
          </h3>
          <div className="flex-grow flex items-end justify-between relative z-10 px-4">
            {/* Simulated cinematic glowing graph */}
            <svg viewBox="0 0 1000 300" className="absolute bottom-0 left-0 w-full h-full preserve-3d">
              <defs>
                <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path 
                d="M 0,300 L 0,250 Q 150,200 300,220 T 600,100 T 1000,50 L 1000,300 Z" 
                fill="url(#glowGradient)" 
              />
              <motion.path 
                d="M 0,250 Q 150,200 300,220 T 600,100 T 1000,50" 
                fill="none" 
                stroke="#d4af37" 
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
                style={{ filter: 'drop-shadow(0px 0px 8px rgba(212,175,55,0.6))' }}
              />
            </svg>
            <div className="absolute right-8 top-8 text-right z-10">
              <div className="text-gold text-4xl font-light tracking-wider">+42.8%</div>
              <div className="text-gray-400 text-xs tracking-widest uppercase mt-1">YTD Return</div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}

export function ControlRoomPreview() {
  return (
    <section className="relative flex flex-col justify-center px-8 md:px-24 py-32 z-20 bg-gradient-to-t from-obsidian-light/50 to-transparent">
      <div className="max-w-6xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <div className="w-16 h-16 mx-auto rounded-full border border-gold/30 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(212,175,55,0.1)]">
            <span className="text-gold tracking-widest text-xs font-bold">PX</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase mb-6">
            Access The Control Room
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed mb-12">
            The nexus of institutional macro deployment. Manage risk, review AI investor briefings, and command portfolio intelligence from a single point of truth.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
            {["Live Risk Systems", "AI Investor Briefings", "Portfolio Command"].map((item, i) => (
              <GlassPanel key={item} intensity="low" className="p-6 border-gold/10 hover:border-gold/30 transition-colors">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                  <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                </div>
                <h4 className="text-white text-sm tracking-widest font-medium uppercase mb-2">{item}</h4>
                <div className="w-8 h-0.5 bg-gold/30" />
              </GlassPanel>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function AIBriefings() {
  return (
    <section className="relative flex flex-col justify-center px-8 md:px-24 py-20 z-20">
      <div className="max-w-4xl mx-auto w-full text-center">
        <GlassPanel intensity="low" className="p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-glow/5 via-transparent to-emerald-glow/5" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="relative z-10"
          >
            <h3 className="text-emerald-glow font-medium tracking-widest text-xs uppercase mb-8">
              Institutional AI Briefing
            </h3>
            <p className="text-xl md:text-3xl text-gray-200 font-light leading-relaxed tracking-wide">
              "Gold remains structurally supported following broad dollar weakness and declining treasury yields. PX Quantum Flow advises maintaining core long positioning across all macro horizons."
            </p>
            <div className="mt-8 text-xs text-gray-500 tracking-widest uppercase">
              Generated by PX Quantum Flow — 14:02 GMT
            </div>
          </motion.div>
        </GlassPanel>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[70vh] px-8 md:px-24 pb-32 z-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-center flex flex-col items-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight uppercase mb-8 max-w-4xl leading-tight">
          Enter The Next Generation Of Market Intelligence
        </h2>
        
        <LuxuryButton variant="primary" className="px-12 py-5 text-lg">
          ACCESS PX CONTROL ROOM
        </LuxuryButton>
      </motion.div>
    </section>
  );
}
