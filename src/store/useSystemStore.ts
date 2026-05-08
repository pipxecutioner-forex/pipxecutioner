import { create } from 'zustand';

type MarketCondition = 'bullish' | 'bearish' | 'neutral';
type VolatilityLevel = 'low' | 'medium' | 'high';
export type SystemMode = 'home' | 'quantum-flow' | 'war-room' | 'control-room' | 'login';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  onboarding_completed: boolean;
  access_level: string;
  created_at: string;
}

export interface InstitutionalMetrics {
  active_strategy?: string;
  allocations?: {
    equities?: number;
    treasuries?: number;
    commodities?: number;
    [key: string]: number | undefined;
  };
  [key: string]: any;
}

export interface PortfolioSnapshot {
  id?: string;
  user_id: string;
  equity: number;
  daily_pnl: number;
  weekly_pnl: number;
  ai_confidence: number;
  risk_score: number;
  market_bias: MarketCondition;
  institutional_metrics: InstitutionalMetrics;
  created_at?: string;
}

interface SystemState {
  // Market State
  marketCondition: MarketCondition;
  volatilityLevel: VolatilityLevel;
  setMarketCondition: (condition: MarketCondition) => void;
  setVolatilityLevel: (level: VolatilityLevel) => void;

  // AI/Ambient State
  aiActivityLevel: number; // 0 to 1
  macroPressure: number; // 0 to 1
  operationalTension: number; // 0 to 1
  setAiActivityLevel: (level: number) => void;

  // Active Session & Overrides
  activeSessions: string[];
  isSessionOverlap: boolean;
  isSessionOverrideActive: boolean;
  sessionOverrideState: string[];
  sessionCharacteristics: {
    pacingMultiplier: number;
    tensionLevel: number;
    narrativeTone: string;
  };
  setSessionState: (
    activeSessions: string[],
    isOverlap: boolean,
    characteristics: { pacingMultiplier: number; tensionLevel: number; narrativeTone: string }
  ) => void;

  // Ecosystem Sync
  setEcosystemState: (state: Partial<SystemState>) => void;

  // Operational Mode
  systemMode: SystemMode;
  setSystemMode: (mode: SystemMode) => void;

  // Operative Profile
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile | null) => void;

  // Ecosystem Initialization
  isEcosystemReady: boolean;
  setIsEcosystemReady: (ready: boolean) => void;

  // Portfolio Data
  portfolioData: PortfolioSnapshot | null;
  setPortfolioData: (data: PortfolioSnapshot | null) => void;
  isPortfolioLoading: boolean;
  setIsPortfolioLoading: (loading: boolean) => void;

  // Auth Status Machine
  authStatus: 'initializing' | 'authenticated' | 'unauthenticated';
  setAuthStatus: (status: 'initializing' | 'authenticated' | 'unauthenticated') => void;

  // Session Reset
  resetAuthenticatedState: () => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  marketCondition: 'neutral',
  volatilityLevel: 'medium',
  setMarketCondition: (condition) => set({ marketCondition: condition }),
  setVolatilityLevel: (level) => set({ volatilityLevel: level }),

  aiActivityLevel: 0.5,
  macroPressure: 0.5,
  operationalTension: 0.2,
  setAiActivityLevel: (level) => set({ aiActivityLevel: level }),

  activeSessions: ['New York'],
  isSessionOverlap: false,
  isSessionOverrideActive: false,
  sessionOverrideState: [],
  sessionCharacteristics: { pacingMultiplier: 1.0, tensionLevel: 0.2, narrativeTone: 'neutral' },
  setSessionState: (sessions, overlap, characteristics) => set({
    activeSessions: sessions,
    isSessionOverlap: overlap,
    sessionCharacteristics: characteristics
  }),

  setEcosystemState: (stateUpdate) => set(stateUpdate),

  systemMode: 'home',
  setSystemMode: (mode) => set({ systemMode: mode }),

  userProfile: null,
  setUserProfile: (profile) => set({ userProfile: profile }),

  isEcosystemReady: false,
  setIsEcosystemReady: (ready) => set({ isEcosystemReady: ready }),

  portfolioData: null,
  setPortfolioData: (data) => set({ portfolioData: data }),
  isPortfolioLoading: true,
  setIsPortfolioLoading: (loading) => set({ isPortfolioLoading: loading }),

  authStatus: 'initializing',
  setAuthStatus: (status) => set({ authStatus: status }),

  resetAuthenticatedState: () => set({
    authStatus: 'unauthenticated',
    userProfile: null,
    portfolioData: null,
    isEcosystemReady: false,
    isPortfolioLoading: true,
    marketCondition: 'neutral',
    volatilityLevel: 'medium',
    aiActivityLevel: 0.5
  }),
}));
