-- Supabase Row-Level Security (RLS) & Auth Audit Script
-- Use this during Vibe-Code Rescue audits (Lovable / Bolt / Cursor apps)

-- 1. Find all public tables that have RLS DISABLED (CRITICAL EXPOSURE)
SELECT
    schemaname,
    tablename,
    rowsecurity AS rls_enabled
FROM pg_tables
WHERE schemaname = 'public'
  AND rowsecurity = false
ORDER BY tablename;

-- 2. Inspect existing RLS policies across public schema
SELECT
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- 3. Template: Safe user-scoped RLS policy pattern
-- ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Users can only access their own invoices"
--   ON public.invoices
--   FOR ALL
--   TO authenticated
--   USING (auth.uid() = user_id)
--   WITH CHECK (auth.uid() = user_id);
