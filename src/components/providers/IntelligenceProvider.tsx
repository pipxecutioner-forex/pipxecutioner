"use client";

import { useEffect, useRef } from "react";
import { useSystemStore } from "@/store/useSystemStore";
import { useIntelligenceStore, IntelligenceNarrative } from "@/store/useIntelligenceStore";
import { createClient } from "@/utils/supabase/client";

export function IntelligenceProvider({ children }: { children: React.ReactNode }) {
  const { authStatus, portfolioData, volatilityLevel, marketCondition } = useSystemStore();
  const { 
    setNarratives, 
    setIsIntelligenceLoading, 
    resetIntelligence,
    macroNarratives, tacticalNarratives, riskNarratives,
    setIndex
  } = useIntelligenceStore();

  const isFetchingRef = useRef(false);

  // Sync Data
  useEffect(() => {
    let isMounted = true;
    const supabase = createClient();

    if (authStatus === 'unauthenticated') {
      resetIntelligence();
      isFetchingRef.current = false;
      return;
    }

    if (authStatus === 'initializing') {
      setIsIntelligenceLoading(true);
      return;
    }

    // authStatus === 'authenticated'
    async function fetchIntelligence() {
      if (isFetchingRef.current) return;
      isFetchingRef.current = true;
      setIsIntelligenceLoading(true);

      try {
        const activeBias = portfolioData?.market_bias || marketCondition;
        const conf = portfolioData?.ai_confidence ?? 0.8;
        const risk = portfolioData?.risk_score ?? 30;
        const vol = volatilityLevel;

        const { data, error } = await supabase
          .from('px_intelligence_core')
          .select('*')
          .lte('min_confidence', conf)
          .gte('max_risk', risk)
          .in('market_bias', [activeBias, 'any'])
          .in('volatility_state', [vol, 'any']);

        if (!isMounted) return;

        if (error || !data) {
          console.error("[SYS.INTEL] Failed to fetch intelligence nodes.", error?.message);
        } else {
          // Categorize and filter ensuring we don't have empty arrays if possible
          const narratives = data as IntelligenceNarrative[];
          const macro = narratives.filter(n => n.category === 'macro');
          const tactical = narratives.filter(n => n.category === 'tactical');
          const riskNodes = narratives.filter(n => n.category === 'risk');

          // Inject Session-Aware Dynamic Narrative
          const state = useSystemStore.getState();
          const { activeSessions, isSessionOverlap, sessionCharacteristics } = state;
          
          let dynamicNarrativeText = '';
          if (isSessionOverlap) {
            dynamicNarrativeText = `${activeSessions.join('/')} overlap active: Heightened directional pressure and macro narrative intensity. Tension level at ${sessionCharacteristics.tensionLevel * 100}%.`;
          } else if (activeSessions.includes('New York')) {
            dynamicNarrativeText = `New York session active. Volatility reactive and catalyst-sensitive. Expected directional pressure.`;
          } else if (activeSessions.includes('London')) {
            dynamicNarrativeText = `London session active. Macro positioning driving institutional flow.`;
          } else if (activeSessions.includes('Tokyo')) {
            dynamicNarrativeText = `Tokyo session active. Asian liquidity building. Restrained accumulation observed.`;
          } else {
            dynamicNarrativeText = `Sydney session active. Low liquidity environment, awaiting Asian open.`;
          }

          const dynamicNarrative: IntelligenceNarrative = {
            id: 'session-dynamic',
            category: 'tactical',
            market_bias: 'any',
            min_confidence: 0,
            max_risk: 100,
            volatility_state: 'any',
            narrative_text: `[SESSION INTELLIGENCE] ${dynamicNarrativeText}`
          };

          // Fallbacks in case the database is empty or queries return nothing
          if (macro.length > 0) setNarratives('macro', macro);
          else setNarratives('macro', [{ id: '1', category: 'macro', market_bias: 'any', min_confidence: 0, max_risk: 100, volatility_state: 'any', narrative_text: "Systematic intelligence link degraded. Re-establishing connection..." }]);

          if (tactical.length > 0) setNarratives('tactical', [dynamicNarrative, ...tactical]);
          else setNarratives('tactical', [dynamicNarrative, { id: '2', category: 'tactical', market_bias: 'any', min_confidence: 0, max_risk: 100, volatility_state: 'any', narrative_text: "Tactical data stream unavailable." }]);

          if (riskNodes.length > 0) setNarratives('risk', riskNodes);
          else setNarratives('risk', [{ id: '3', category: 'risk', market_bias: 'any', min_confidence: 0, max_risk: 100, volatility_state: 'any', narrative_text: "Risk parameters unverified." }]);
        }
      } catch (err) {
        console.error("[SYS.INTEL] Intelligence sync exception.", err);
      } finally {
        if (isMounted) {
          setIsIntelligenceLoading(false);
          isFetchingRef.current = false;
        }
      }
    }

    fetchIntelligence();

    return () => {
      isMounted = false;
    };
  }, [authStatus, portfolioData, volatilityLevel, marketCondition, setNarratives, setIsIntelligenceLoading, resetIntelligence]);

  // Rotator Tickers
  useEffect(() => {
    // Rotating Macro every 10 seconds
    const macroTimer = setInterval(() => {
      if (macroNarratives.length > 0) {
        useIntelligenceStore.getState().setIndex('macro', (useIntelligenceStore.getState().macroIndex + 1) % macroNarratives.length);
      }
    }, 10000);

    // Rotating Tactical every 12 seconds
    const tacticalTimer = setInterval(() => {
      if (tacticalNarratives.length > 0) {
        useIntelligenceStore.getState().setIndex('tactical', (useIntelligenceStore.getState().tacticalIndex + 1) % tacticalNarratives.length);
      }
    }, 12000);

    // Rotating Risk every 15 seconds
    const riskTimer = setInterval(() => {
      if (riskNarratives.length > 0) {
        useIntelligenceStore.getState().setIndex('risk', (useIntelligenceStore.getState().riskIndex + 1) % riskNarratives.length);
      }
    }, 15000);

    return () => {
      clearInterval(macroTimer);
      clearInterval(tacticalTimer);
      clearInterval(riskTimer);
    };
  }, [macroNarratives.length, tacticalNarratives.length, riskNarratives.length]);

  return <>{children}</>;
}
