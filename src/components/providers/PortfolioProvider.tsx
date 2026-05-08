"use client";

import { useEffect, useRef } from "react";
import { useSystemStore, PortfolioSnapshot } from "@/store/useSystemStore";
import { createClient } from "@/utils/supabase/client";

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const { authStatus, setPortfolioData, setIsPortfolioLoading } = useSystemStore();
  const isFetchingRef = useRef(false);

  useEffect(() => {
    let isMounted = true;
    const supabase = createClient();

    if (authStatus === 'unauthenticated') {
      setPortfolioData(null);
      setIsPortfolioLoading(false);
      isFetchingRef.current = false;
      return;
    }

    if (authStatus === 'initializing') {
      setIsPortfolioLoading(true);
      return;
    }

    // authStatus === 'authenticated'
    async function fetchPortfolio() {
      if (isFetchingRef.current) return;
      isFetchingRef.current = true;
      setIsPortfolioLoading(true);

      try {
        const { data: { session } } = await supabase.auth.getSession();
        const userId = session?.user?.id;
        
        if (!userId) {
          if (isMounted) setPortfolioData(null);
          return;
        }

        // Add a slight cinematic delay to sync with boot sequence
        await new Promise(r => setTimeout(r, 800));

        // 2. Fetch scoped to the authenticated user ID strictly
        const { data, error } = await supabase
          .from('portfolio_snapshots')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (!isMounted) return;

        if (error) {
          console.error("[SYS.PORTFOLIO] Error retrieving portfolio data.", error.message);
          setPortfolioData(null);
        } else if (!data) {
          console.log(`[SYS.PORTFOLIO] No existing snapshot found for operative ${userId}. Awaiting initialization.`);
          setPortfolioData(null);
        } else {
          console.log(`[SYS.PORTFOLIO] Isolated snapshot synced for operative ${userId}.`);
          setPortfolioData(data as PortfolioSnapshot);
        }
      } catch (err) {
        console.error("[SYS.PORTFOLIO] Exception during portfolio sync.", err);
        if (isMounted) {
          setPortfolioData(null);
        }
      } finally {
        if (isMounted) {
          setIsPortfolioLoading(false);
          isFetchingRef.current = false;
        }
      }
    }

    fetchPortfolio();

    return () => {
      isMounted = false;
    };
  }, [authStatus, setPortfolioData, setIsPortfolioLoading]);

  return <>{children}</>;
}
