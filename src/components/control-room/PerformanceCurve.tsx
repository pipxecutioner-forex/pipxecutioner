"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useSystemStore } from "@/store/useSystemStore";
import { cn } from "@/lib/utils";

export function PerformanceCurve() {
  const marketCondition = useSystemStore(state => state.marketCondition);
  const isBullish = marketCondition !== 'bearish';
  
  const strokeColor = isBullish ? '#10b981' : '#ef4444'; // Emerald or Crimson
  const gradientId = isBullish ? 'glow-emerald' : 'glow-crimson';

  const [hoverX, setHoverX] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Map client X to SVG viewBox (900 width)
    const x = ((e.clientX - rect.left) / rect.width) * 900;
    setHoverX(x);
  };

  // Cinematic Bezier Curve for institutional equity graph
  const pathData = isBullish 
    ? "M 0 150 C 100 140, 200 160, 300 120 C 400 80, 500 130, 600 60 C 700 -10, 800 40, 900 20"
    : "M 0 50 C 100 40, 200 80, 300 60 C 400 40, 500 110, 600 130 C 700 150, 800 120, 900 160";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel w-full h-[300px] relative overflow-hidden flex flex-col justify-end border border-white/5"
    >
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-1">
        <div className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-medium flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-sm bg-white/20" />
          Volatility-Adjusted Performance
        </div>
        <div className="text-2xl font-light text-white tracking-widest mt-1">
          YTD +18.4%
        </div>
      </div>

      <div className="absolute top-6 right-6 z-10 text-right hidden sm:block">
        <div className="text-[10px] uppercase tracking-widest text-gray-600 font-mono mb-1">
          Sharpe Ratio
        </div>
        <div className="text-sm font-medium text-gray-300">
          2.84
        </div>
      </div>

      {/* Grid lines for institutional realism */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="w-full h-1/4 border-b border-white" />
        <div className="w-full h-1/4 border-b border-white" />
        <div className="w-full h-1/4 border-b border-white" />
      </div>

      {/* The Cinematic SVG Chart */}
      <svg 
        className="w-full h-[200px] absolute bottom-0 left-0 cursor-crosshair" 
        preserveAspectRatio="none" 
        viewBox="0 0 900 200"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverX(null)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.4" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Fill Area */}
        <motion.path 
          d={`${pathData} L 900 200 L 0 200 Z`} 
          fill={`url(#${gradientId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />

        {/* Glowing Stroke */}
        <motion.path 
          d={pathData} 
          fill="none" 
          stroke={strokeColor} 
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0px 0px 8px ${strokeColor})` }}
        />

        {/* Leading Edge Node */}
        <motion.circle 
          cx="900" 
          cy={isBullish ? 20 : 160} 
          r="4" 
          fill="#fff" 
          stroke={strokeColor}
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
          style={{ filter: `drop-shadow(0px 0px 10px #fff)` }}
        />

        {/* Interactive Tactical Crosshair */}
        {hoverX !== null && (
          <g>
            <motion.line
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              x1={hoverX} y1="0" x2={hoverX} y2="200"
              stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" strokeDasharray="4 4"
            />
            {/* Tactical Tooltip */}
            <motion.rect
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              x={Math.max(25, Math.min(875, hoverX - 30))} 
              y="20" 
              width="60" 
              height="24"
              fill="rgba(5,5,5,0.9)" 
              stroke="rgba(255,255,255,0.15)" 
              rx="4"
              style={{ backdropFilter: "blur(4px)" }}
            />
            <motion.text 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              x={Math.max(55, Math.min(905, hoverX))} 
              y="36" 
              fill="white" 
              fontSize="10" 
              fontFamily="monospace" 
              textAnchor="middle"
              className="tracking-widest"
            >
              +{(hoverX / 90).toFixed(2)}%
            </motion.text>
          </g>
        )}
      </svg>
    </motion.div>
  );
}
