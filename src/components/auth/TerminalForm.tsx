"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export type AuthMode = 'login' | 'signup' | 'forgot_password';

interface TerminalFormProps {
  onAuthorize: (formData: FormData, mode: AuthMode) => void;
  isAuthenticating: boolean;
  error?: string;
  successMessage?: string;
  mode: AuthMode;
  setMode: (mode: AuthMode) => void;
}

export function TerminalForm({ onAuthorize, isAuthenticating, error, successMessage, mode, setMode }: TerminalFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [instId, setInstId] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email && (mode === 'forgot_password' || password)) {
      const formData = new FormData(e.currentTarget);
      onAuthorize(formData, mode);
    }
  };

  const submitText = 
    mode === 'login' ? "Establish Secure Uplink" :
    mode === 'signup' ? "Initialize Protocol" :
    "Transmit Recovery Key";

  const loadingText =
    mode === 'login' ? "Verifying Institutional Identity..." :
    mode === 'signup' ? "Establishing Operative Protocol..." :
    "Transmitting Quantum Recovery Key...";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full relative z-10">
      <AnimatePresence mode="wait">
        {!isAuthenticating ? (
          <motion.div 
            key={`form-${mode}`}
            initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(8px)", y: -10 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5"
          >
            {error && (
              <div className="text-[10px] uppercase tracking-widest text-crimson-glow font-mono border border-crimson/20 bg-crimson/5 px-4 py-3 text-center">
                {error}
              </div>
            )}
            {successMessage && (
              <div className="text-[10px] uppercase tracking-widest text-emerald-glow font-mono border border-emerald/20 bg-emerald/5 px-4 py-3 text-center leading-relaxed">
                {successMessage}
              </div>
            )}
            
            {/* Optional Institutional ID (Only on Signup or Login) */}
            <AnimatePresence>
              {mode !== 'forgot_password' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-col gap-2 overflow-hidden"
                >
                  <label className="text-[9px] uppercase tracking-[0.2em] font-mono text-gray-500">
                    Institutional Verification ID (Optional)
                  </label>
                  <input 
                    type="text" 
                    name="instId"
                    value={instId}
                    onChange={(e) => setInstId(e.target.value)}
                    className="w-full bg-obsidian-light/30 border border-white/5 rounded-none px-4 py-3 text-sm text-gray-200 font-mono tracking-widest focus:outline-none focus:border-gold/50 focus:bg-white/[0.02] transition-colors duration-500"
                    placeholder="PX-INST-XXXX"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-[9px] uppercase tracking-[0.2em] font-mono text-gray-500 flex justify-between">
                <span>Secure Email Uplink</span>
                <span className="text-emerald/50">Required</span>
              </label>
              <input 
                type="email" 
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-obsidian-light/30 border border-white/5 rounded-none px-4 py-3 text-sm text-gray-200 font-mono tracking-widest focus:outline-none focus:border-emerald/50 focus:bg-white/[0.02] transition-colors duration-500"
                placeholder="operative@institution.com"
              />
            </div>

            {/* Password */}
            <AnimatePresence>
              {mode !== 'forgot_password' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-col gap-2 overflow-hidden"
                >
                  <label className="text-[9px] uppercase tracking-[0.2em] font-mono text-gray-500">
                    {mode === 'signup' ? 'Generate Quantum Key' : 'Quantum Encryption Key'}
                  </label>
                  <input 
                    type="password" 
                    name="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-obsidian-light/30 border border-white/5 rounded-none px-4 py-3 text-sm text-gray-200 font-mono tracking-widest focus:outline-none focus:border-emerald/50 focus:bg-white/[0.02] transition-colors duration-500"
                    placeholder="••••••••••••"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Authorize Button */}
            <button 
              type="submit"
              className="mt-2 w-full relative overflow-hidden group border border-white/10 bg-white/5 py-4 flex items-center justify-center hover:border-emerald/50 transition-colors duration-700"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
              <span className="relative z-10 text-[11px] uppercase tracking-[0.3em] font-medium text-gray-300 group-hover:text-emerald-glow transition-colors duration-500">
                {submitText}
              </span>
            </button>

            {/* Mode Switching (Cinematic Toggles) */}
            <div className="flex flex-col items-center gap-3 mt-4 pt-4 border-t border-white/5">
              {mode === 'login' && (
                <>
                  <button type="button" onClick={() => setMode('signup')} className="text-[9px] uppercase tracking-[0.2em] font-mono text-gray-500 hover:text-white transition-colors duration-300 cursor-pointer">
                    [ Request Terminal Access ]
                  </button>
                  <button type="button" onClick={() => setMode('forgot_password')} className="text-[9px] uppercase tracking-[0.2em] font-mono text-gray-600 hover:text-gray-300 transition-colors duration-300 cursor-pointer">
                    Initiate Password Recovery
                  </button>
                </>
              )}
              {mode === 'signup' && (
                <button type="button" onClick={() => setMode('login')} className="text-[9px] uppercase tracking-[0.2em] font-mono text-gray-500 hover:text-white transition-colors duration-300 cursor-pointer">
                  [ Return to Secure Uplink ]
                </button>
              )}
              {mode === 'forgot_password' && (
                <button type="button" onClick={() => setMode('login')} className="text-[9px] uppercase tracking-[0.2em] font-mono text-gray-500 hover:text-white transition-colors duration-300 cursor-pointer">
                  [ Abort Recovery ]
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-12 gap-6"
          >
            <motion.div 
              className="w-12 h-12 rounded-full border-t-2 border-r-2 border-emerald-glow"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="text-[10px] font-mono text-emerald-glow uppercase tracking-[0.3em] h-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <TypewriterText text={loadingText} delay={0} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

// Sub-component for typewriter effect during auth
function TypewriterText({ text, delay }: { text: string, delay: number }) {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  return <span>{displayText}</span>;
}
