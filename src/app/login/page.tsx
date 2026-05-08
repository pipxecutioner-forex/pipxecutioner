"use client";

import { useState } from "react";
import { AuthChamber } from "@/components/auth/AuthChamber";
import { TerminalForm, AuthMode } from "@/components/auth/TerminalForm";
import { SecurityHUD } from "@/components/auth/SecurityHUD";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function LoginPage() {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [successMessage, setSuccessMessage] = useState<string | undefined>();
  const [mode, setMode] = useState<AuthMode>('login');

  const router = useRouter();
  const supabase = createClient();

  const handleAuthorize = async (formData: FormData, currentMode: AuthMode) => {
    setIsAuthenticating(true);
    setError(undefined);
    setSuccessMessage(undefined);
    
    // Slight cinematic delay to guarantee the typewriter sequence plays
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email && currentMode !== 'login') {
      setError("Institutional validation failed: Missing target uplink.");
      setIsAuthenticating(false);
      return;
    }

    if ((!email || !password) && currentMode !== 'forgot_password') {
      setError("Institutional validation failed: Missing credentials.");
      setIsAuthenticating(false);
      return;
    }

    if (currentMode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message);
        setIsAuthenticating(false);
      } else {
        router.push("/control-room");
      }
    } else if (currentMode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
        setIsAuthenticating(false);
      } else {
        setSuccessMessage("Protocol established. Verification required via secure uplink.");
        setIsAuthenticating(false);
      }
    } else if (currentMode === 'forgot_password') {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) {
        setError(error.message);
        setIsAuthenticating(false);
      } else {
        setSuccessMessage("Recovery initiated. Check secure uplink.");
        setIsAuthenticating(false);
        setMode('login');
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-6">
      
      {/* Background ambient security layer */}
      <SecurityHUD />

      {/* Main Authorization Terminal */}
      <AuthChamber>
        <TerminalForm 
          onAuthorize={handleAuthorize} 
          isAuthenticating={isAuthenticating} 
          error={error}
          successMessage={successMessage}
          mode={mode}
          setMode={(m) => {
            setMode(m);
            setError(undefined);
            setSuccessMessage(undefined);
          }}
        />
      </AuthChamber>
    </div>
  );
}
