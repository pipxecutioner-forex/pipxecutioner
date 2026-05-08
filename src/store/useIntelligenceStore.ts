import { create } from 'zustand';

export interface IntelligenceNarrative {
  id: string;
  category: 'macro' | 'tactical' | 'operational' | 'risk';
  market_bias: 'bullish' | 'bearish' | 'neutral' | 'any';
  min_confidence: number;
  max_risk: number;
  volatility_state: 'high' | 'medium' | 'low' | 'any';
  narrative_text: string;
}

interface IntelligenceState {
  macroNarratives: IntelligenceNarrative[];
  tacticalNarratives: IntelligenceNarrative[];
  riskNarratives: IntelligenceNarrative[];
  
  macroIndex: number;
  tacticalIndex: number;
  riskIndex: number;

  isIntelligenceLoading: boolean;

  setNarratives: (category: 'macro' | 'tactical' | 'risk', narratives: IntelligenceNarrative[]) => void;
  setIndex: (category: 'macro' | 'tactical' | 'risk', index: number) => void;
  setIsIntelligenceLoading: (loading: boolean) => void;
  resetIntelligence: () => void;
}

export const useIntelligenceStore = create<IntelligenceState>((set) => ({
  macroNarratives: [],
  tacticalNarratives: [],
  riskNarratives: [],

  macroIndex: 0,
  tacticalIndex: 0,
  riskIndex: 0,

  isIntelligenceLoading: true,

  setNarratives: (category, narratives) => set((state) => ({
    [`${category}Narratives`]: narratives,
    [`${category}Index`]: 0, // Reset index when narratives update
  })),

  setIndex: (category, index) => set({
    [`${category}Index`]: index,
  }),

  setIsIntelligenceLoading: (loading) => set({ isIntelligenceLoading: loading }),

  resetIntelligence: () => set({
    macroNarratives: [],
    tacticalNarratives: [],
    riskNarratives: [],
    macroIndex: 0,
    tacticalIndex: 0,
    riskIndex: 0,
    isIntelligenceLoading: true,
  })
}));
