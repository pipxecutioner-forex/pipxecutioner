import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils'; // Assuming we need a standard tailwind-merge util

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  intensity?: 'low' | 'medium' | 'high';
}

export function GlassPanel({ children, intensity = 'medium', className, ...props }: GlassPanelProps) {
  const intensityClasses = {
    low: 'bg-obsidian/40 backdrop-blur-sm border-white/5',
    medium: 'bg-obsidian/60 backdrop-blur-md border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]',
    high: 'bg-graphite/80 backdrop-blur-xl border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]'
  };

  return (
    <div 
      className={cn(
        'rounded-xl border transition-all duration-300',
        intensityClasses[intensity],
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-xl pointer-events-none" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
