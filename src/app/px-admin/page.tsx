"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { useSystemStore, PortfolioSnapshot, UserProfile } from '@/store/useSystemStore';
import { hasPermission } from '@/lib/permissions';
import { updateEcosystemState, updateUserPortfolio, injectIntelligenceNarrative } from '@/lib/adminOperations';
import { createClient } from '@/utils/supabase/client';

export default function PxAdminPage() {
  const { userProfile, marketCondition, volatilityLevel, aiActivityLevel, isSessionOverrideActive, sessionOverrideState } = useSystemStore();
  const [activeTab, setActiveTab] = useState<'ecosystem' | 'portfolio' | 'intelligence'>('ecosystem');

  // Search User State
  const [searchEmail, setSearchEmail] = useState('');
  const [targetUser, setTargetUser] = useState<UserProfile | null>(null);
  const [targetPortfolio, setTargetPortfolio] = useState<PortfolioSnapshot | null>(null);

  const canView = hasPermission(userProfile?.access_level, 'VIEW_ADMIN_TERMINAL');
  const canEditState = hasPermission(userProfile?.access_level, 'EDIT_ECOSYSTEM_STATE');
  const canEditPortfolios = hasPermission(userProfile?.access_level, 'EDIT_PORTFOLIOS');
  const canEditNarratives = hasPermission(userProfile?.access_level, 'EDIT_NARRATIVES');

  if (!canView) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian">
        <div className="text-center flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full border border-crimson flex items-center justify-center bg-crimson/10 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
            <span className="text-crimson font-bold text-xl">X</span>
          </div>
          <h1 className="text-2xl font-mono tracking-widest text-crimson-glow uppercase">Classified Area</h1>
          <p className="text-gray-400 font-mono text-xs tracking-widest">Access level insufficient. Uplink terminated.</p>
        </div>
      </div>
    );
  }

  // --- Ecosystem Control Handlers ---
  const handleStateChange = async (key: string, value: any) => {
    if (!canEditState) return;
    await updateEcosystemState({ [key]: value });
  };

  const handleSessionToggle = async (session: string) => {
    if (!canEditState) return;
    const newOverride = sessionOverrideState.includes(session)
      ? sessionOverrideState.filter(s => s !== session)
      : [...sessionOverrideState, session];
    await updateEcosystemState({ session_override_state: newOverride });
  };

  // --- Portfolio Handlers ---
  const searchUser = async () => {
    if (!searchEmail || !canEditPortfolios) return;
    const supabase = createClient();
    
    // Find Profile
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('email', searchEmail)
      .single();
      
    if (profileData) {
      setTargetUser(profileData);
      const { data: portfolioData } = await supabase
        .from('portfolio_snapshots')
        .select('*')
        .eq('user_id', profileData.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      
      if (portfolioData) setTargetPortfolio(portfolioData as PortfolioSnapshot);
    } else {
      setTargetUser(null);
      setTargetPortfolio(null);
      alert("Operative not found.");
    }
  };

  const updatePortfolio = async (key: keyof PortfolioSnapshot, value: number) => {
    if (!targetPortfolio || !canEditPortfolios) return;
    const updated = { ...targetPortfolio, [key]: value };
    setTargetPortfolio(updated);
    await updateUserPortfolio(targetPortfolio.user_id, { [key]: value });
  };

  // --- Narrative Handlers ---
  const handleInjectNarrative = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canEditNarratives) return;
    const formData = new FormData(e.currentTarget);
    const success = await injectIntelligenceNarrative(
      formData.get('category') as string,
      formData.get('bias') as string,
      formData.get('volatility') as string,
      formData.get('text') as string
    );
    if (success) {
      alert("Narrative Injected Successfully.");
      (e.target as HTMLFormElement).reset();
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <header className="mb-12 flex justify-between items-end border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 bg-emerald-glow rounded-full animate-pulse" />
            <span className="text-emerald-glow tracking-[0.2em] text-[10px] font-mono uppercase">
              Secure Operations Terminal
            </span>
          </div>
          <h1 className="text-3xl font-light text-white tracking-widest uppercase">PX Admin Core</h1>
        </div>
        <div className="text-right">
          <p className="text-gray-400 font-mono text-[10px] uppercase tracking-wider mb-1">
            Active Operative: <span className="text-white">{userProfile?.email}</span>
          </p>
          <p className="text-gold font-mono text-[10px] uppercase tracking-wider">
            Clearance Level: {userProfile?.access_level}
          </p>
        </div>
      </header>

      {/* Admin Nav */}
      <div className="flex gap-4 mb-8">
        {[
          { id: 'ecosystem', label: 'Ecosystem Control', icon: '◱' },
          { id: 'portfolio', label: 'Portfolio Ops', icon: '◩' },
          { id: 'intelligence', label: 'Narrative Engine', icon: '◪' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 border text-xs font-mono tracking-widest uppercase transition-all duration-300 flex items-center gap-3
              ${activeTab === tab.id ? 'bg-white/10 border-white/20 text-white' : 'bg-transparent border-white/5 text-gray-500 hover:text-gray-300'}`}
          >
            <span>{tab.icon}</span> {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ECOSYSTEM CONTROL */}
        {activeTab === 'ecosystem' && (
          <motion.div key="ecosystem" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <GlassPanel className="p-8" intensity="high">
              <h2 className="text-gray-300 font-mono text-sm uppercase tracking-widest mb-6 pb-4 border-b border-white/10">Macro Parameters</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-3">Market Bias</label>
                  <div className="flex gap-2">
                    {['bullish', 'neutral', 'bearish'].map(bias => (
                      <button 
                        key={bias} 
                        onClick={() => handleStateChange('market_bias', bias)}
                        className={`flex-1 py-2 border text-xs tracking-wider uppercase transition-colors ${marketCondition === bias ? 'bg-white/10 border-white/30 text-white' : 'border-white/5 text-gray-500 hover:border-white/20'}`}
                        disabled={!canEditState}
                      >
                        {bias}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-3">Volatility State</label>
                  <div className="flex gap-2">
                    {['low', 'medium', 'high'].map(vol => (
                      <button 
                        key={vol} 
                        onClick={() => handleStateChange('volatility_level', vol)}
                        className={`flex-1 py-2 border text-xs tracking-wider uppercase transition-colors ${volatilityLevel === vol ? 'bg-white/10 border-white/30 text-white' : 'border-white/5 text-gray-500 hover:border-white/20'}`}
                        disabled={!canEditState}
                      >
                        {vol}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-3">AI Intelligence Activity ({aiActivityLevel.toFixed(2)})</label>
                  <input 
                    type="range" min="0" max="1" step="0.1" 
                    value={aiActivityLevel} 
                    onChange={(e) => handleStateChange('ai_activity_level', parseFloat(e.target.value))}
                    disabled={!canEditState}
                    className="w-full accent-gold"
                  />
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="p-8" intensity="high">
              <h2 className="text-gray-300 font-mono text-sm uppercase tracking-widest mb-6 pb-4 border-b border-white/10">Session Simulator</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-obsidian border border-white/5">
                  <span className="text-xs uppercase tracking-widest text-gray-300">Enable Session Override</span>
                  <button 
                    onClick={() => handleStateChange('is_session_override_active', !isSessionOverrideActive)}
                    disabled={!canEditState}
                    className={`w-12 h-6 rounded-full border transition-colors relative ${isSessionOverrideActive ? 'border-emerald bg-emerald/20' : 'border-white/10 bg-obsidian-light'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full transition-all ${isSessionOverrideActive ? 'bg-emerald left-7' : 'bg-gray-500 left-1'}`} />
                  </button>
                </div>

                <div className={`transition-opacity duration-300 ${isSessionOverrideActive ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-3">Simulate Institutional Flow</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Tokyo', 'London', 'New York', 'Sydney'].map(session => {
                      const isActive = sessionOverrideState.includes(session);
                      return (
                        <button 
                          key={session} 
                          onClick={() => handleSessionToggle(session)}
                          className={`p-3 border text-left flex justify-between items-center transition-colors ${isActive ? 'bg-emerald/10 border-emerald/30 text-white' : 'bg-obsidian border-white/5 text-gray-500'}`}
                        >
                          <span className="text-xs tracking-wider uppercase">{session}</span>
                          {isActive && <div className="w-1.5 h-1.5 bg-emerald-glow rounded-full animate-pulse" />}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 text-[10px] text-gray-500 uppercase tracking-widest">
                    * Activating multiple regions simultaneously engages high-tension overlap protocol globally.
                  </p>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        )}

        {/* PORTFOLIO OPERATIONS */}
        {activeTab === 'portfolio' && (
          <motion.div key="portfolio" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <GlassPanel className="p-8 max-w-2xl mx-auto" intensity="high">
              <h2 className="text-gray-300 font-mono text-sm uppercase tracking-widest mb-6 pb-4 border-b border-white/10">Institutional Directory</h2>
              
              <div className="flex gap-3 mb-8">
                <input 
                  type="email" 
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  placeholder="Operative Email..." 
                  className="flex-1 bg-obsidian border border-white/10 px-4 py-2 text-sm text-white focus:outline-none focus:border-gold"
                />
                <button onClick={searchUser} className="px-6 py-2 bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest hover:bg-white/10 transition-colors">
                  Search
                </button>
              </div>

              {targetUser && targetPortfolio ? (
                <div className="space-y-6">
                  <div className="p-4 border border-emerald/20 bg-emerald/5 flex justify-between items-center">
                    <div>
                      <p className="text-xs font-mono text-emerald uppercase tracking-widest mb-1">Operative Located</p>
                      <p className="text-white tracking-widest">{targetUser.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Level</p>
                      <p className="text-sm text-gray-300 font-mono">{targetUser.access_level}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-obsidian border border-white/5">
                      <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">Equity Override ($)</label>
                      <input 
                        type="number" 
                        value={targetPortfolio.equity}
                        onChange={(e) => updatePortfolio('equity', Number(e.target.value))}
                        disabled={!canEditPortfolios}
                        className="w-full bg-transparent border-b border-white/20 text-white text-xl py-1 focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div className="p-4 bg-obsidian border border-white/5">
                      <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">Risk Score (0-100)</label>
                      <input 
                        type="number" 
                        value={targetPortfolio.risk_score}
                        onChange={(e) => updatePortfolio('risk_score', Number(e.target.value))}
                        disabled={!canEditPortfolios}
                        className="w-full bg-transparent border-b border-white/20 text-white text-xl py-1 focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                </div>
              ) : targetUser ? (
                <p className="text-sm text-gray-500 font-mono">No portfolio snapshot exists for this operative.</p>
              ) : null}
            </GlassPanel>
          </motion.div>
        )}

        {/* INTELLIGENCE INJECTION */}
        {activeTab === 'intelligence' && (
          <motion.div key="intelligence" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <GlassPanel className="p-8 max-w-2xl mx-auto" intensity="high">
              <h2 className="text-gray-300 font-mono text-sm uppercase tracking-widest mb-6 pb-4 border-b border-white/10">Manual Narrative Injection</h2>
              <form onSubmit={handleInjectNarrative} className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">Category</label>
                    <select name="category" className="w-full bg-obsidian border border-white/10 p-2 text-xs text-white focus:outline-none">
                      <option value="tactical">Tactical</option>
                      <option value="macro">Macro</option>
                      <option value="risk">Risk</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">Bias Match</label>
                    <select name="bias" className="w-full bg-obsidian border border-white/10 p-2 text-xs text-white focus:outline-none">
                      <option value="any">Any</option>
                      <option value="bullish">Bullish</option>
                      <option value="bearish">Bearish</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">Vol Match</label>
                    <select name="volatility" className="w-full bg-obsidian border border-white/10 p-2 text-xs text-white focus:outline-none">
                      <option value="any">Any</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">Institutional Briefing Text</label>
                  <textarea 
                    name="text"
                    required
                    rows={4}
                    className="w-full bg-obsidian border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-gold resize-none"
                    placeholder="Enter classified narrative text for ecosystem distribution..."
                  />
                </div>

                <div className="text-right">
                  <button type="submit" disabled={!canEditNarratives} className="px-8 py-3 bg-white/10 text-white font-mono text-xs uppercase tracking-widest hover:bg-white/20 transition-colors border border-white/20">
                    Inject Sequence
                  </button>
                </div>
              </form>
            </GlassPanel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
