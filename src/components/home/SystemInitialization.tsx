"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const textSequence = [
  "INITIALIZING PX QUANTUM FLOW",
  "SYNCHRONIZING LIVE MARKET INTELLIGENCE",
  "ESTABLISHING GLOBAL DATA STREAMS"
];

export function SystemInitialization({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step < textSequence.length) {
      const timer = setTimeout(() => {
        setStep(step + 1);
      }, 700); // 700ms per text step (total ~2.1s)
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 400); // Small pause before fading out
      return () => clearTimeout(timer);
    }
  }, [step, onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian pointer-events-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.5, duration: 1.5, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-glow/5 via-obsidian to-obsidian" />
      
      {/* Subtle macro grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <motion.div 
          className="w-16 h-16 rounded-full border border-emerald-glow/30 flex items-center justify-center"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-2 h-2 bg-emerald-glow rounded-full animate-pulse" />
        </motion.div>
        
        <div className="h-6 overflow-hidden">
          <motion.div
            key={step}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-emerald-glow tracking-[0.3em] text-xs font-medium uppercase"
          >
            {textSequence[step] || "ACCESS GRANTED"}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
