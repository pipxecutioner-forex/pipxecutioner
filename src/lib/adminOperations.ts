import { createClient } from '@/utils/supabase/client';
import { PortfolioSnapshot } from '@/store/useSystemStore';

/**
 * Admin Operations Utility
 * 
 * Future Auditability Prep:
 * All administrative actions channel through these functions.
 * In the future, an interceptor can be added here to write to an `audit_logs` table 
 * for compliance and operational tracking.
 */

export interface EcosystemStateUpdate {
  market_bias?: 'bullish' | 'bearish' | 'neutral';
  volatility_level?: 'low' | 'medium' | 'high';
  ai_activity_level?: number;
  macro_pressure?: number;
  operational_tension?: number;
  session_override_state?: string[];
  is_session_override_active?: boolean;
}

export async function updateEcosystemState(payload: EcosystemStateUpdate): Promise<boolean> {
  const supabase = createClient();
  
  // AUDIT HOOK: logAction('UPDATE_ECOSYSTEM_STATE', payload);

  const { error } = await supabase
    .from('px_ecosystem_state')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', 1);

  if (error) {
    console.error('[ADMIN.OPS] Failed to update ecosystem state:', error);
    return false;
  }
  return true;
}

export async function updateUserPortfolio(userId: string, updates: Partial<PortfolioSnapshot>): Promise<boolean> {
  const supabase = createClient();
  
  // AUDIT HOOK: logAction('UPDATE_USER_PORTFOLIO', { targetUser: userId, updates });

  const { error } = await supabase
    .from('portfolio_snapshots')
    .update(updates)
    .eq('user_id', userId);

  if (error) {
    console.error('[ADMIN.OPS] Failed to update user portfolio:', error);
    return false;
  }
  return true;
}

export async function injectIntelligenceNarrative(
  category: string, 
  bias: string, 
  volatility: string, 
  text: string
): Promise<boolean> {
  const supabase = createClient();
  
  // AUDIT HOOK: logAction('INJECT_NARRATIVE', { category, text });

  const { error } = await supabase
    .from('px_intelligence_core')
    .insert({
      category,
      market_bias: bias,
      volatility_state: volatility,
      narrative_text: text,
      min_confidence: 0,
      max_risk: 100
    });

  if (error) {
    console.error('[ADMIN.OPS] Failed to inject narrative:', error);
    return false;
  }
  return true;
}
