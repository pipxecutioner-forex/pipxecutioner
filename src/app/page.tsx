"use client";

import { useState } from "react";
import { SystemInitialization } from "@/components/home/SystemInitialization";
import { HeroSection } from "@/components/home/HeroSection";
import { QuantumFlowPreview } from "@/components/home/QuantumFlowPreview";
import { MarketWarRoomPreview } from "@/components/home/MarketWarRoomPreview";
import { PerformanceIntelligence, ControlRoomPreview, AIBriefings, FinalCTA } from "@/components/home/ClosingSections";

export default function Home() {
  const [isInitialized, setIsInitialized] = useState(false);

  return (
    <>
      {/* 
        Section 0 - System Initialization 
        Renders over everything until complete.
      */}
      {!isInitialized && (
        <SystemInitialization onComplete={() => setIsInitialized(true)} />
      )}

      {/* 
        Main Page Content
        Only fully reveals once initialization finishes, 
        but we mount it so the 3D canvas (behind it) can load.
      */}
      <div className={`transition-opacity duration-1000 ${isInitialized ? 'opacity-100' : 'opacity-0'}`}>
        <HeroSection />
        <QuantumFlowPreview />
        <MarketWarRoomPreview />
        
        <PerformanceIntelligence />
        <ControlRoomPreview />
        <AIBriefings />
        <FinalCTA />
      </div>
    </>
  );
}
