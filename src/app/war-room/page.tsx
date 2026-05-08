import { WarRoomHUD } from "@/components/war-room/WarRoomHUD";
import { MarketGrid } from "@/components/war-room/MarketGrid";
import { MacroBriefings } from "@/components/war-room/MacroBriefings";
import { TacticalRadar } from "@/components/war-room/TacticalRadar";
import { GlobalFlowMap } from "@/components/war-room/GlobalFlowMap";
import { WarRoomStream } from "@/components/war-room/WarRoomStream";

export default function WarRoomPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col pt-24 pb-8">
      
      {/* 
        The Globe is persistent globally via layout.tsx.
        Here we add a subtle atmospheric tension haze over the background,
        but we don't push the globe backward. It acts as the tactical centerpiece.
      */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(5,5,5,0.8)]" />
        
        {/* Subtle environmental particles specific to the war room */}
        <div className="absolute top-[30%] left-[10%] w-1 h-1 bg-white/30 rounded-full animate-ping" />
        <div className="absolute top-[60%] right-[15%] w-1 h-1 bg-white/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
      </div>

      {/* Massive Central Targeting HUD */}
      <WarRoomHUD />

      {/* Edge-to-Edge Tactical Grid Layout */}
      <div className="relative z-10 w-full px-4 lg:px-8 flex-grow flex flex-col justify-between h-full pointer-events-none">
        
        {/* Top Header */}
        <div className="mb-4 flex justify-between items-start pointer-events-auto">
          <div>
            <h1 className="text-3xl font-light tracking-[0.2em] uppercase text-white/90">
              Market <span className="text-crimson-glow font-medium">War Room</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-2 font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 border border-crimson-glow rounded-sm flex items-center justify-center">
                <span className="w-0.5 h-0.5 bg-crimson-glow animate-pulse" />
              </span>
              Global Macro Intelligence Command
            </p>
          </div>
        </div>

        {/* Tactical Flanks */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-0 mt-4 pointer-events-auto h-full">
          
          {/* Left Flank: Market Grid */}
          <div className="w-full lg:w-[400px]">
            <MarketGrid />
          </div>

          {/* Right Flank: Briefings & Radar */}
          <div className="w-full lg:w-[350px] flex flex-col gap-6 items-end">
            <MacroBriefings />
            <TacticalRadar />
          </div>
        </div>

        {/* Bottom Section: Flow Map */}
        <div className="w-full mt-auto pointer-events-auto">
          <GlobalFlowMap />
        </div>
      </div>

      {/* Ambient Institutional Stream */}
      <WarRoomStream />
    </div>
  );
}
