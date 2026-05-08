"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSystemStore, SystemMode } from "@/store/useSystemStore";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { hasPermission } from "@/lib/permissions";

const links = [
  { name: "HOME", path: "/" },
  { name: "PX QUANTUM FLOW", path: "/quantum-flow" },
  { name: "MARKET WAR ROOM", path: "/war-room" },
  { name: "PX CONTROL ROOM", path: "/control-room" },
];

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { marketCondition, setSystemMode, userProfile } = useSystemStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Initialize Supabase client outside effect
  const supabase = createClient();

  useEffect(() => {
    let mode: SystemMode = 'home';
    if (pathname.startsWith('/quantum-flow')) mode = 'quantum-flow';
    else if (pathname.startsWith('/war-room')) mode = 'war-room';
    else if (pathname.startsWith('/control-room')) mode = 'control-room';
    else if (pathname.startsWith('/login')) mode = 'login';
    setSystemMode(mode);
  }, [pathname, setSystemMode]);

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const glowColor = 
    marketCondition === 'bullish' ? 'bg-emerald-glow' :
    marketCondition === 'bearish' ? 'bg-crimson-glow' :
    'bg-gold';

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between pointer-events-none"
    >
      {/* Brand Identity */}
      <div className="flex items-center gap-4 pointer-events-auto group">
        <div className={cn("w-2 h-2 rounded-full animate-pulse-slow", glowColor)} />
        <Link href="/">
          <span className="font-bold tracking-[0.2em] text-lg hover:text-gold transition-colors duration-300">
            PIPXECUTIONER
          </span>
        </Link>
      </div>

      {/* Floating Glass Navbar */}
      <div className="hidden md:flex items-center gap-1 bg-obsidian/40 backdrop-blur-md border border-white/10 rounded-full px-2 py-1 pointer-events-auto">
        {links.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link 
              key={link.path} 
              href={link.path}
              className="relative px-6 py-2 rounded-full text-xs font-medium tracking-wider transition-colors duration-300"
            >
              <span className={cn("relative z-10", isActive ? "text-white" : "text-gray-400 hover:text-gray-200")}>
                {link.name}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
        {hasPermission(userProfile?.access_level, 'VIEW_ADMIN_TERMINAL') && (
          <Link
            href="/px-admin"
            className="relative px-6 py-2 rounded-full text-xs font-medium tracking-wider transition-colors duration-300 group"
          >
            <span className={cn("relative z-10", pathname === '/px-admin' ? "text-gold" : "text-gray-500 group-hover:text-gold")}>
              PX ADMIN
            </span>
            {pathname === '/px-admin' && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-gold/10 border border-gold/20 rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        )}
      </div>

      {/* Intentional Institutional Access Gateway */}
      <div className="pointer-events-auto">
        {!isAuthenticated ? (
          <Link 
            href="/login" 
            className="group relative flex items-center gap-3 px-5 py-2 bg-obsidian-light/30 backdrop-blur-md border border-white/10 transition-all duration-500 hover:bg-white/5 hover:border-emerald/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
          >
            {/* Cinematic Edge Illumination */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
            
            <span className="relative z-10 text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-gray-400 group-hover:text-white transition-colors duration-300">
              Secure Access ↗
            </span>
            
            {/* Tactical Sync Pulse */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="absolute w-2 h-2 bg-emerald-glow rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-40 group-hover:opacity-80 transition-opacity" />
              <div className="w-1.5 h-1.5 bg-emerald-glow rounded-full relative" />
            </div>
          </Link>
        ) : (
          <button 
            onClick={handleLogout}
            className="group relative flex items-center gap-3 px-5 py-2 bg-obsidian-light/30 backdrop-blur-md border border-white/10 transition-all duration-500 hover:bg-crimson/5 hover:border-crimson/30 hover:shadow-[0_0_20px_rgba(220,38,38,0.1)] cursor-pointer"
          >
            {/* Cinematic Edge Illumination */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-crimson/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
            
            <span className="relative z-10 text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-gray-400 group-hover:text-white transition-colors duration-300">
              Disconnect Uplink ↘
            </span>
            
            {/* Tactical Sync Pulse */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="absolute w-2 h-2 bg-crimson-glow rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-40 group-hover:opacity-80 transition-opacity" />
              <div className="w-1.5 h-1.5 bg-crimson-glow rounded-full relative" />
            </div>
          </button>
        )}
      </div>
    </motion.nav>
  );
}
