"use client";

import { motion } from "framer-motion";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { useSystemStore } from "@/store/useSystemStore";

const marketData = [
  { pair: "XAUUSD", price: "2,341.50", change: "+0.45%" },
  { pair: "DXY", price: "104.20", change: "-0.12%" },
  { pair: "OIL", price: "82.40", change: "+1.20%" },
  { pair: "NQ100", price: "18,240.25", change: "+0.85%" },
  { pair: "BTC", price: "64,200.00", change: "-2.10%" },
  { pair: "VIX", price: "14.20", change: "-5.40%" },
];

export function HeroSection() {
  const aiActivityLevel = useSystemStore((state) => state.aiActivityLevel);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-24 pt-20 pb-10">
      
      {/* Live Market Strip */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute top-24 left-0 right-0 flex justify-center z-20 pointer-events-none"
      >
        <div className="flex gap-8 bg-obsidian-light/60 backdrop-blur-md border border-white/5 rounded-full px-8 py-3 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          {marketData.map((item, i) => (
            <div key={item.pair} className="flex gap-3 text-xs tracking-wider">
              <span className="text-gray-400 font-medium">{item.pair}</span>
              <span className="text-white">{item.price}</span>
              <span className={item.change.startsWith('+') ? 'text-emerald-glow' : 'text-crimson-glow'}>
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-4xl mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            PIPXECUTIONER
          </h1>
          <p className="text-lg md:text-xl text-gray-400 font-light tracking-wide mb-12 max-w-2xl">
            AI-Powered Market Intelligence & Capital Analytics. <br/>
            Enter the classified institutional intelligence network.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <LuxuryButton variant="primary">
              ENTER PX CONTROL ROOM
            </LuxuryButton>
            <LuxuryButton variant="outline">
              EXPLORE PX QUANTUM FLOW
            </LuxuryButton>
          </div>
        </motion.div>
      </div>

      {/* Hero Ambient Intelligence Output */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ delay: 5, duration: 8, repeat: Infinity, repeatDelay: 5 }}
        className="absolute bottom-12 left-8 md:left-24 max-w-md z-20"
      >
        <div className="flex items-start gap-4">
          <div className="mt-1 w-1.5 h-1.5 bg-emerald-glow rounded-full animate-pulse" />
          <p className="text-xs text-gray-400 tracking-wider font-light leading-relaxed">
            "PX Quantum Flow detects elevated safe haven pressure across London and New York sessions."
          </p>
        </div>
      </motion.div>

    </section>
  );
}
