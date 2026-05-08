"use client";

import { motion } from "framer-motion";

export function SecurityHUD() {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
      
      {/* Heavy vignette to black out the background globe */}
      <div className="absolute inset-0 bg-obsidian/80 backdrop-blur-md" />
      <div className="absolute inset-0 shadow-[inset_0_0_300px_rgba(5,5,5,1)]" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.03] transform scale-150" />

      {/* Horizontal Scanning Line */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald/20 to-transparent"
        animate={{ y: ['0vh', '100vh'] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* Ambient Security Nodes (Corners) */}
      <div className="absolute top-12 left-12 flex items-center gap-2">
        <motion.div 
          className="w-1.5 h-1.5 bg-emerald-glow rounded-full"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="text-[8px] uppercase tracking-[0.4em] font-mono text-gray-600">Secure.Node.Alpha</span>
      </div>

      <div className="absolute bottom-12 right-12 flex items-center gap-2">
        <span className="text-[8px] uppercase tracking-[0.4em] font-mono text-gray-600">Net.Flow.Lock</span>
        <motion.div 
          className="w-1.5 h-1.5 border border-emerald-glow rounded-sm"
          animate={{ rotate: 180 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Vertical crosshair lines to ground the center panel */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/[0.02] to-transparent -translate-x-1/2" />
      <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-y-1/2" />
    </div>
  );
}
