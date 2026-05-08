"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@/utils/supabase/client";
import { useSystemStore, UserProfile } from "@/store/useSystemStore";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const BOOT_SEQUENCE = [
  "Authenticating Operative...",
  "Decrypting Profile Data...",
  "Restoring Continuity...",
  "Ecosystem Online"
];

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [isInitializing, setIsInitializing] = useState(true);
  const [bootTextIndex, setBootTextIndex] = useState(0);
  const { setUserProfile, setIsEcosystemReady, resetAuthenticatedState, setAuthStatus } = useSystemStore();
  const pathname = usePathname();
  const hasBooted = useRef(false);

  useEffect(() => {
    let isMounted = true;
    const supabase = createClient();

    async function executeBootSequence(userId?: string) {
      if (hasBooted.current) {
         if (isMounted) setIsInitializing(false);
         return;
      }
      hasBooted.current = true;
      setBootTextIndex(0);
      
      if (userId) {
        // Stage 1: Auth Confirmed
        if (isMounted) setAuthStatus('authenticated');
        await new Promise(r => setTimeout(r, 600));
        if (!isMounted) return;
        setBootTextIndex(1);
        
        // Stage 2: Profile Load
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();
        
        if (data && isMounted) setUserProfile(data as UserProfile);

        await new Promise(r => setTimeout(r, 600));
        if (!isMounted) return;
        setBootTextIndex(2);

        // Stage 3: Ecosystem State Initialization
        await new Promise(r => setTimeout(r, 600));
        if (!isMounted) return;
        setBootTextIndex(3);
        
        // Stage 4: Handoff
        await new Promise(r => setTimeout(r, 400));
      } else {
        // Fast-track if unauthenticated
        resetAuthenticatedState();
        await new Promise(r => setTimeout(r, 300));
      }

      if (isMounted) {
        setIsInitializing(false);
        setIsEcosystemReady(true);
      }
    }

    // Attempt initial session read
    supabase.auth.getSession().then(({ data: { session } }) => {
      executeBootSequence(session?.user?.id);
    });

    // Listen for live auth events
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && session?.user) {
        if (isMounted) {
          if (!hasBooted.current) {
            executeBootSequence(session.user.id);
          } else {
            // If they sign in and it's already booted, silently sync profile
            setAuthStatus('authenticated');
            supabase.from('profiles').select('*').eq('id', session.user.id).single()
              .then(({ data }) => { if (data && isMounted) setUserProfile(data as UserProfile) });
          }
        }
      } else if (event === 'SIGNED_OUT') {
        resetAuthenticatedState();
        hasBooted.current = false; // Reset so they see the boot sequence next time they arrive
        if (isMounted) setIsInitializing(true); // Prepare boot sequence overlay for next login
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [setUserProfile, setIsEcosystemReady, resetAuthenticatedState, setAuthStatus]);

  // Determine if we are on a protected route that requires a profile
  const isProtectedRoute = 
    pathname.startsWith('/control-room') || 
    pathname.startsWith('/war-room') || 
    pathname.startsWith('/quantum-flow');

  return (
    <>
      <AnimatePresence>
        {isInitializing && isProtectedRoute && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center pointer-events-auto"
          >
            <motion.div 
              className="w-16 h-16 rounded-full border-t-2 border-r-2 border-gold"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            
            <div className="mt-8 h-4 relative w-64 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={bootTextIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="absolute text-[10px] font-mono tracking-[0.4em] uppercase text-gold/70 text-center whitespace-nowrap"
                >
                  {BOOT_SEQUENCE[bootTextIndex]}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none mix-blend-overlay" />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* The main app content renders continuously behind the overlay */}
      {children}
    </>
  );
}
