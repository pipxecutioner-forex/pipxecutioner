export type MarketSession = 'Sydney' | 'Tokyo' | 'London' | 'New York';

export interface SessionCharacteristics {
  pacingMultiplier: number;
  tensionLevel: number; // 0 to 1
  narrativeTone: string;
}

export interface SessionStateData {
  activeSessions: MarketSession[];
  isOverlap: boolean;
  characteristics: SessionCharacteristics;
}

/**
 * Calculates current active market sessions based on UTC time.
 * Standard UTC Hours (Non-DST adjusted for institutional consistency):
 * Sydney: 22:00 - 07:00
 * Tokyo: 23:00 - 08:00
 * London: 07:00 - 16:00
 * New York: 12:00 - 21:00
 */
export function getCurrentSessionState(): SessionStateData {
  const now = new Date();
  const utcHour = now.getUTCHours();
  
  const activeSessions: MarketSession[] = [];

  // Sydney (22:00 to 07:00)
  if (utcHour >= 22 || utcHour < 7) activeSessions.push('Sydney');
  
  // Tokyo (23:00 to 08:00)
  if (utcHour >= 23 || utcHour < 8) activeSessions.push('Tokyo');
  
  // London (07:00 to 16:00)
  if (utcHour >= 7 && utcHour < 16) activeSessions.push('London');
  
  // New York (12:00 to 21:00)
  if (utcHour >= 12 && utcHour < 21) activeSessions.push('New York');

  const isOverlap = activeSessions.length > 1;

  let pacingMultiplier = 1.0;
  let tensionLevel = 0.2;
  let narrativeTone = 'neutral';

  if (isOverlap) {
    pacingMultiplier = 1.3;
    tensionLevel = 0.8;
    narrativeTone = 'high-tension';
  } else if (activeSessions.includes('New York')) {
    pacingMultiplier = 1.2;
    tensionLevel = 0.6;
    narrativeTone = 'aggressive';
  } else if (activeSessions.includes('London')) {
    pacingMultiplier = 1.1;
    tensionLevel = 0.5;
    narrativeTone = 'macro-driven';
  } else if (activeSessions.includes('Tokyo') || activeSessions.includes('Sydney')) {
    pacingMultiplier = 0.8;
    tensionLevel = 0.1;
    narrativeTone = 'patient';
  }

  return {
    activeSessions,
    isOverlap,
    characteristics: {
      pacingMultiplier,
      tensionLevel,
      narrativeTone,
    }
  };
}
