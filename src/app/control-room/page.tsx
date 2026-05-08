import { PortfolioOverview } from "@/components/control-room/PortfolioOverview";
import { PerformanceCurve } from "@/components/control-room/PerformanceCurve";
import { InvestorBriefings } from "@/components/control-room/InvestorBriefings";
import { RiskIntelligence } from "@/components/control-room/RiskIntelligence";
import { CapitalFlows } from "@/components/control-room/CapitalFlows";
import { AmbientTerminalStream } from "@/components/control-room/AmbientTerminalStream";

export default function ControlRoomPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col pt-24 pb-16">
      
      {/* 
        Deep cinematic vignette and depth overlay to push the holographic 
        globe further into the background specifically for the Control Room.
      */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-obsidian/50 backdrop-blur-[1px]" />
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(5,5,5,1)]" />
        
        {/* Ambient Institutional Terminal Energy (Subtle Sync Pulses) */}
        <div className="absolute top-[15%] left-[5%] w-1.5 h-1.5 rounded-full bg-white/20 animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite]" />
        <div className="absolute top-[20%] right-[8%] text-[8px] font-mono text-white/10 tracking-widest hidden lg:block">
          SYS.SYNC.LIVE
        </div>
        <div className="absolute bottom-[25%] left-[10%] text-[8px] font-mono text-white/10 tracking-widest hidden lg:block">
          NET_VOL: STABLE
        </div>
        <div className="absolute bottom-[30%] right-[15%] w-1 h-1 rounded-full bg-gold/20 animate-pulse" />
      </div>

      {/* Main Command Console Layout */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex-grow flex flex-col">
        
        {/* Terminal Header */}
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-light tracking-[0.2em] uppercase text-white/90">
              PX Control <span className="text-gold font-medium">Room</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-2 font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-glow rounded-full animate-pulse" />
              Private Institutional Terminal
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[9px] uppercase tracking-widest text-gray-600 font-mono">
            <span>Server: SECURE_NODE_01</span>
            <span>Latency: 12ms</span>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="flex flex-col lg:flex-row gap-6 w-full">
          
          {/* Left Flank (Primary Metrics & Performance) */}
          <div className="flex flex-col gap-6 w-full lg:w-[65%]">
            <PortfolioOverview />
            <PerformanceCurve />
            <CapitalFlows />
          </div>

          {/* Right Flank (Intelligence & Risk) */}
          <div className="flex flex-col gap-6 w-full lg:w-[35%]">
            <InvestorBriefings />
            <RiskIntelligence />
            
            {/* Tactical spacer or subtle additional metrics could go here. 
                For now, we keep the clean luxury minimalism. */}
            <div className="flex-1 glass-panel border border-white/5 opacity-50 hidden lg:flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] transform scale-150" />
              <div className="text-[9px] uppercase tracking-[0.3em] text-gray-600 font-mono">
                Awaiting Input
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient Terminal Logging */}
      <AmbientTerminalStream />
    </div>
  );
}
