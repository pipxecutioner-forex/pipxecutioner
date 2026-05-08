"use client";

import { CoreOverlay } from "@/components/quantum-flow/CoreOverlay";
import { SentimentMatrix } from "@/components/quantum-flow/SentimentMatrix";
import { NarrativeEngine } from "@/components/quantum-flow/NarrativeEngine";
import { PressureRadar } from "@/components/quantum-flow/PressureRadar";
import { SessionFlow } from "@/components/quantum-flow/SessionFlow";
import { IntelligenceStream } from "@/components/quantum-flow/IntelligenceStream";
import { motion } from "framer-motion";

export default function QuantumFlowPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col pt-24 pb-16">
      
      {/* 
        Ambient Environmental Intelligence Behavior
        Tiny pulses and observations that float in the extreme background
      */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          className="absolute top-[20%] left-[10%] w-1 h-1 rounded-full bg-white/20"
          animate={{ opacity: [0, 0.8, 0], scale: [1, 2, 1] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
        <motion.div 
          className="absolute top-[60%] right-[15%] w-1.5 h-1.5 rounded-full bg-gold/20"
          animate={{ opacity: [0, 0.6, 0], scale: [1, 3, 1] }}
          transition={{ duration: 6, repeat: Infinity, delay: 3 }}
        />
        <div className="absolute top-[30%] right-[25%] text-[8px] font-mono text-white/10 tracking-widest hidden lg:block">
          SYS_SYNC_OK
        </div>
        <div className="absolute bottom-[40%] left-[20%] text-[8px] font-mono text-white/10 tracking-widest hidden lg:block">
          NET_FLOW_ACTIVE
        </div>
      </div>

      {/* Centerpiece HUD framing the Globe */}
      <CoreOverlay />

      {/* Main Content Layout */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 lg:px-12 flex-grow flex flex-col justify-between">
        
        {/* Top Header */}
        <div className="mb-12 relative">
          <motion.div 
            className="absolute -left-4 top-1/2 w-1 h-8 bg-white/5 -translate-y-1/2"
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <h1 className="text-3xl font-light tracking-[0.2em] uppercase text-white/90 flex items-center gap-3">
            PX Quantum <span className="text-emerald-glow font-medium">Flow</span>
            <motion.span 
              className="w-1.5 h-1.5 rounded-full bg-emerald-glow hidden md:block"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </h1>
          <p className="text-xs uppercase tracking-widest text-gray-500 mt-2 font-mono flex items-center gap-2">
            Neural Macro Intelligence Core
          </p>
        </div>

        {/* Middle Intelligence Arrays */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0 mt-8">
          
          {/* Left Flank: Sentiment */}
          <div className="w-full lg:w-[400px]">
            <SentimentMatrix />
          </div>

          {/* Right Flank: Narrative & Radar */}
          <div className="w-full lg:w-[400px] flex flex-col items-end gap-8">
            <NarrativeEngine />
            <PressureRadar />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 mb-8">
          <SessionFlow />
        </div>
      </div>

      {/* Ambient Stream */}
      <IntelligenceStream />

      {/* Cinematic Edge Lighting / Vignette */}
      <div className="pointer-events-none fixed inset-0 z-5 shadow-[inset_0_0_150px_rgba(5,5,5,0.8)]" />
    </div>
  );
}
