"use client";

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, Stars, Cloud } from '@react-three/drei';
import Globe from './Globe';
import { useSystemStore } from '@/store/useSystemStore';
import { useIntelligenceStore } from '@/store/useIntelligenceStore';
import { Suspense } from 'react';

export default function AmbientLayer() {
  const { marketCondition, systemMode, portfolioData, sessionCharacteristics, isSessionOverlap } = useSystemStore();
  const { isIntelligenceLoading } = useIntelligenceStore();

  // Operational Mode Lighting Shifts
  const isLogin = systemMode === 'login';
  const isWarRoom = systemMode === 'war-room';

  // Reactivity variables
  const activeBias = portfolioData?.market_bias || marketCondition;
  const aiConf = portfolioData?.ai_confidence ?? 0.8;
  const riskScore = portfolioData?.risk_score ?? 30;

  // Confidence Reactivity
  const pulseClass = aiConf > 0.8 ? 'animate-pulse-slow' : 'animate-pulse';
  const baseOpacity = isLogin ? 5 : isWarRoom ? 25 : 15;
  const glowOpacity = aiConf > 0.8 ? baseOpacity : Math.max(5, baseOpacity - 5);

  // Risk & Session Reactivity - subtle crimson/amber underlay for high risk or high session tension
  const showTensionHaze = riskScore > 60 || sessionCharacteristics.tensionLevel > 0.5;
  const tensionColor = (riskScore > 80 || isSessionOverlap) ? 'from-crimson/10' : 'from-gold/5';

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-obsidian">
      {/* Background macro grid for depth */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.03] transform scale-150" />
      
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        {/* Faint holographic fog for subtle depth */}
        <fogExp2 attach="fog" args={['#050505', 0.025]} />
        
        <Suspense fallback={null}>
          <Environment preset="city" />
          
          {/* Distant Starfield for deep background */}
          <Stars 
            radius={100} 
            depth={50} 
            count={3000} 
            factor={3} 
            saturation={0} 
            fade 
            speed={0.5} 
          />
          
          {/* Foreground Neural Dust Particles (slower, larger stars) */}
          <Stars 
            radius={50} 
            depth={20} 
            count={1000} 
            factor={6} 
            saturation={0.5} 
            fade 
            speed={1.5} 
          />
          
          <Globe />

          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            enableRotate={false} 
            autoRotate 
            autoRotateSpeed={0.2 * sessionCharacteristics.pacingMultiplier} // Very slow camera orbital movement modulated by session
          />
        </Suspense>
      </Canvas>
      
      {/* Volumetric Fog / Gradient Overlay for cinematic blending */}
      <div 
        className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-1000 ease-in-out ${
          isLogin ? 'from-obsidian via-obsidian/90 to-obsidian/80 opacity-100' :
          isWarRoom ? 'from-obsidian via-obsidian/60 to-transparent opacity-80' :
          'from-obsidian via-obsidian/40 to-transparent opacity-90'
        }`}
      />

      {/* Intelligence Sync Overlay (Subtle processing haze) */}
      {isIntelligenceLoading && !isLogin && (
        <div className="absolute inset-0 bg-white/[0.01] mix-blend-overlay animate-pulse pointer-events-none transition-opacity duration-1000" />
      )}

      {/* Subtle Tension Haze based on Risk Score */}
      {showTensionHaze && !isLogin && (
        <div 
          className={`absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] ${tensionColor} via-transparent to-transparent opacity-50 mix-blend-screen pointer-events-none transition-opacity duration-[4000ms]`}
        />
      )}
      
      {/* Reactive Atmospheric Glow based on condition with slow breathing animation */}
      <div 
        className={`absolute inset-0 transition-opacity duration-[3000ms] ease-in-out ${pulseClass} mix-blend-screen pointer-events-none opacity-${glowOpacity} ${
          activeBias === 'bullish' ? 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-glow/40 via-transparent to-transparent' : 
          activeBias === 'bearish' ? 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-crimson/40 via-transparent to-transparent' : 
          'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent'
        }`}
        style={{ animationDuration: `${(aiConf > 0.8 ? 4 : 2) / sessionCharacteristics.pacingMultiplier}s` }}
      />
    </div>
  );
}
