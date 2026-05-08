"use client";

import { useEffect } from 'react';
import { useSystemStore } from '@/store/useSystemStore';
import { getCurrentSessionState } from '@/lib/sessionUtils';
import { createClient } from '@/utils/supabase/client';

export function EcosystemSyncProvider({ children }: { children: React.ReactNode }) {
  const { setSessionState, setEcosystemState, isSessionOverrideActive, sessionOverrideState } = useSystemStore();

  useEffect(() => {
    let isMounted = true;
    const supabase = createClient();

    // 1. Fetch persistent state on load
    async function fetchPersistentState() {
      const { data, error } = await supabase
        .from('px_ecosystem_state')
        .select('*')
        .eq('id', 1)
        .maybeSingle();

      if (error) {
        console.error('[SYS.ECO] Error loading persistent state.', error);
        return;
      }
      if (!data) {
        console.log('[SYS.ECO] No persistent state found. Using defaults.');
        return;
      }

      if (isMounted) {
        setEcosystemState({
          marketCondition: data.market_bias,
          volatilityLevel: data.volatility_level,
          aiActivityLevel: Number(data.ai_activity_level),
          macroPressure: Number(data.macro_pressure),
          operationalTension: Number(data.operational_tension),
          isSessionOverrideActive: data.is_session_override_active,
          sessionOverrideState: data.session_override_state || []
        });
      }
    }

    fetchPersistentState();

    // 2. Subscribe to realtime ecosystem updates
    const channel = supabase.channel('ecosystem-state-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'px_ecosystem_state',
          filter: 'id=eq.1'
        },
        (payload) => {
          const newData = payload.new;
          if (isMounted) {
            console.log('[SYS.ECO] Realtime state update received.');
            setEcosystemState({
              marketCondition: newData.market_bias,
              volatilityLevel: newData.volatility_level,
              aiActivityLevel: Number(newData.ai_activity_level),
              macroPressure: Number(newData.macro_pressure),
              operationalTension: Number(newData.operational_tension),
              isSessionOverrideActive: newData.is_session_override_active,
              sessionOverrideState: newData.session_override_state || []
            });
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [setEcosystemState]);

  // 3. Independent Time Sync (affected by overrides)
  useEffect(() => {
    const syncSession = () => {
      if (isSessionOverrideActive && sessionOverrideState.length > 0) {
        // Mock the state based on the override array
        const isOverlap = sessionOverrideState.length > 1;
        let pacingMultiplier = 1.0;
        let tensionLevel = 0.2;
        let narrativeTone = 'neutral';
      
        if (isOverlap) {
          pacingMultiplier = 1.3;
          tensionLevel = 0.8;
          narrativeTone = 'high-tension';
        } else if (sessionOverrideState.includes('New York')) {
          pacingMultiplier = 1.2;
          tensionLevel = 0.6;
          narrativeTone = 'aggressive';
        } else if (sessionOverrideState.includes('London')) {
          pacingMultiplier = 1.1;
          tensionLevel = 0.5;
          narrativeTone = 'macro-driven';
        } else if (sessionOverrideState.includes('Tokyo') || sessionOverrideState.includes('Sydney')) {
          pacingMultiplier = 0.8;
          tensionLevel = 0.1;
          narrativeTone = 'patient';
        }

        setSessionState(sessionOverrideState, isOverlap, { pacingMultiplier, tensionLevel, narrativeTone });
      } else {
        // Real-world time
        const state = getCurrentSessionState();
        setSessionState(state.activeSessions, state.isOverlap, state.characteristics);
      }
    };
    
    syncSession();
    const intervalId = setInterval(syncSession, 60000);

    return () => clearInterval(intervalId);
  }, [setSessionState, isSessionOverrideActive, sessionOverrideState]);

  return <>{children}</>;
}
