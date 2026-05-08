-- PX Quantum Flow Intelligence Engine Schema
-- Execute this script in your Supabase SQL Editor.

-- 1. Create the Intelligence Core Table
CREATE TABLE IF NOT EXISTS public.px_intelligence_core (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    category TEXT NOT NULL CHECK (category IN ('macro', 'tactical', 'operational', 'risk')),
    market_bias TEXT NOT NULL CHECK (market_bias IN ('bullish', 'bearish', 'neutral', 'any')),
    min_confidence NUMERIC DEFAULT 0,
    max_risk NUMERIC DEFAULT 100,
    volatility_state TEXT NOT NULL CHECK (volatility_state IN ('high', 'medium', 'low', 'any')),
    narrative_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.px_intelligence_core ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS Policies
-- Allow read access to authenticated users
DROP POLICY IF EXISTS "Allow authenticated users to read intelligence" ON public.px_intelligence_core;
CREATE POLICY "Allow authenticated users to read intelligence" 
ON public.px_intelligence_core 
FOR SELECT 
TO authenticated 
USING (true);

-- 4. Seed Proprietary Intelligence Narratives

-- MACRO NARRATIVES (Used in NarrativeEngine & MacroBriefings)
INSERT INTO public.px_intelligence_core (category, market_bias, min_confidence, max_risk, volatility_state, narrative_text) VALUES
('macro', 'bullish', 0.6, 60, 'any', 'Institutional liquidity accumulating across tech sector equities following favorable macro prints.'),
('macro', 'bullish', 0.7, 50, 'any', 'Macro environment shifting towards risk-on parameters; systematic inflows detected.'),
('macro', 'bullish', 0.5, 70, 'low', 'Capital re-allocating efficiently into high-beta structures amidst suppressed volatility.'),
('macro', 'bearish', 0.6, 100, 'any', 'Algorithmic distribution detected across major risk assets as macro pressure increases.'),
('macro', 'bearish', 0.7, 100, 'high', 'Volatility conditions continue building ahead of central bank commentary. Capital rotating into safe havens.'),
('macro', 'bearish', 0.5, 100, 'high', 'Treasury compression continues elevating safe-haven demand across major sessions.'),
('macro', 'bearish', 0.6, 100, 'medium', 'Liquidity compression intensifying; institutional capital seeking defensive positioning.'),
('macro', 'neutral', 0.0, 100, 'low', 'Global market systems holding equilibrium; awaiting directional macroeconomic catalysts.'),
('macro', 'neutral', 0.0, 100, 'any', 'Macro liquidity remains concentrated around New York session transitions.'),
('macro', 'neutral', 0.0, 100, 'low', 'Cross-asset volatility remains contained. Equities tracking historical correlations.'),
('macro', 'any', 0.0, 100, 'low', 'Global liquidity pool holding equilibrium. No immediate macro catalysts detected.');

-- TACTICAL NARRATIVES (Used in InvestorBriefings line 1 & 3)
INSERT INTO public.px_intelligence_core (category, market_bias, min_confidence, max_risk, volatility_state, narrative_text) VALUES
('tactical', 'bullish', 0.8, 40, 'any', 'High-conviction signal verified. Algorithmic accumulation detected across systematic nodes.'),
('tactical', 'bullish', 0.6, 60, 'any', 'Signal resolution stable. Positive liquidity drift expected in prevailing structures.'),
('tactical', 'bullish', 0.0, 100, 'any', 'Signal fidelity degraded. Maintaining marginal exposure to high-beta assets.'),
('tactical', 'bearish', 0.8, 100, 'any', 'High-conviction defensive rotation prioritizing sovereign treasuries.'),
('tactical', 'bearish', 0.6, 100, 'any', 'Algorithmic derisking observed in core pairs. Defensive structures intact.'),
('tactical', 'bearish', 0.0, 100, 'any', 'Signal fidelity degraded. Maintaining cautious defensive positioning.'),
('tactical', 'neutral', 0.8, 100, 'any', 'High-conviction equilibrium maintained across asset classes.'),
('tactical', 'neutral', 0.0, 100, 'any', 'Global macro pressure evenly distributed. Awaiting directional catalyst.');

-- RISK & OPERATIONAL NARRATIVES (Used in InvestorBriefings line 2)
INSERT INTO public.px_intelligence_core (category, market_bias, min_confidence, max_risk, volatility_state, narrative_text) VALUES
('risk', 'any', 0.0, 100, 'high', 'Risk distribution asymmetric. Tactical exposure restricted to preserve capital velocity.'),
('risk', 'any', 0.0, 60, 'medium', 'Risk distribution normalizing. Standard institutional exposure limits currently apply.'),
('risk', 'any', 0.0, 30, 'low', 'Risk distribution optimal. Exposure limits safely maintained across operational silos.');

-- 5. Persistent Global Ecosystem State
CREATE TABLE IF NOT EXISTS public.px_ecosystem_state (
    id INTEGER PRIMARY KEY DEFAULT 1,
    market_bias TEXT NOT NULL CHECK (market_bias IN ('bullish', 'bearish', 'neutral')),
    volatility_level TEXT NOT NULL CHECK (volatility_level IN ('low', 'medium', 'high')),
    ai_activity_level NUMERIC DEFAULT 0.5,
    macro_pressure NUMERIC DEFAULT 0.5,
    operational_tension NUMERIC DEFAULT 0.2,
    session_override_state JSONB DEFAULT '[]'::jsonb,
    is_session_override_active BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    -- Ensure singleton
    CONSTRAINT singleton_check CHECK (id = 1)
);

ALTER TABLE public.px_ecosystem_state ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow authenticated users to read ecosystem state" ON public.px_ecosystem_state;
CREATE POLICY "Allow authenticated users to read ecosystem state" 
ON public.px_ecosystem_state 
FOR SELECT TO authenticated USING (true);

-- Security Note: Subqueries in RLS can be expensive, but acceptable for admin overrides.
-- Only 'admin' or 'operator' can update state.
DROP POLICY IF EXISTS "Allow operational roles to update ecosystem state" ON public.px_ecosystem_state;
CREATE POLICY "Allow operational roles to update ecosystem state" 
ON public.px_ecosystem_state 
FOR UPDATE TO authenticated 
USING (
    (SELECT access_level FROM profiles WHERE id = auth.uid()) IN ('admin', 'operator')
);

INSERT INTO public.px_ecosystem_state (id, market_bias, volatility_level) 
VALUES (1, 'neutral', 'medium') 
ON CONFLICT (id) DO NOTHING;

-- 6. Enable Realtime for Ecosystem State
-- NOTE: You must also go to Supabase Dashboard -> Database -> Replication -> Enable for 'px_ecosystem_state'

-- 7. Update Portfolio Snapshots RLS for Global Management
-- Assumes existing RLS policy exists and this augments it. Admins can update any portfolio.
DROP POLICY IF EXISTS "Allow admins to read all portfolios" ON public.portfolio_snapshots;
CREATE POLICY "Allow admins to read all portfolios" 
ON public.portfolio_snapshots 
FOR SELECT TO authenticated 
USING (
    user_id = auth.uid() OR 
    (SELECT access_level FROM profiles WHERE id = auth.uid()) = 'admin'
);

DROP POLICY IF EXISTS "Allow admins to update all portfolios" ON public.portfolio_snapshots;
CREATE POLICY "Allow admins to update all portfolios" 
ON public.portfolio_snapshots 
FOR UPDATE TO authenticated 
USING (
    (SELECT access_level FROM profiles WHERE id = auth.uid()) = 'admin'
);
