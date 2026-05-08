"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AuthChamberProps {
  children: ReactNode;
}

export function AuthChamber({ children }: AuthChamberProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 w-full max-w-[480px]"
    >
      <div className="glass-panel p-10 md:p-14 relative overflow-hidden bg-obsidian/60 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
        
        {/* Top Edge Glow */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        
        {/* Subtle moving radial gradient for cinematic edge lighting */}
        <motion.div 
          className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(16,185,129,0.3) 0%, transparent 50%)' }}
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col items-center w-full">
          {/* Lock Icon / Logo area */}
          <div className="w-12 h-12 rounded border border-white/20 mb-8 flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />
            <div className="w-3 h-3 bg-white/40 group-hover:bg-emerald-glow transition-colors" />
            
            {/* Corner brackets */}
            <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/50" />
            <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-white/50" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-white/50" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/50" />
          </div>

          <div className="text-center mb-10 w-full border-b border-white/5 pb-8">
            <h1 className="text-xl md:text-2xl font-light tracking-[0.3em] uppercase text-white/90">
              Authorized <span className="font-medium text-white">Entry</span>
            </h1>
            <p className="text-[9px] uppercase tracking-widest text-gray-500 mt-3 font-mono">
              Secure Institutional Network
            </p>
          </div>

          {children}
        </div>
      </div>
    </motion.div>
  );
}
