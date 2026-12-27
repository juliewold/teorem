-- Manual deployment only. Do NOT apply to production until the admin account has a
-- verified TOTP factor AND the app can enroll it. Otherwise admins lose admin access
-- until they enroll. See docs/auth-admin-mfa.md for the rollout order.
--
-- Requires an aal2 session (a second factor passed in this login) for admin rights.
-- Three layers, so no admin check can bypass it:
--   1. public.is_admin_mfa(): role admin AND aal2. Used by the admin helper below.
--   2. public.can_manage_note_folders() delegates to it. Every SECURITY DEFINER
--      admin function that calls the helper inherits the MFA requirement.
--   3. A restrictive SELECT policy on profiles: admin rows are invisible unless the
--      session is aal2. Inline EXISTS checks on profiles run as the caller, so they
--      see no admin row without MFA.
BEGIN;

-- Pre-check: the migration expects the current admin helper.
DO $$
BEGIN
  IF to_regprocedure('public.can_manage_note_folders()') IS NULL THEN
    RAISE EXCEPTION 'Pre-check failed: public.can_manage_note_folders() not found';
  END IF;
  IF to_regprocedure('public.is_admin_mfa()') IS NOT NULL THEN
    RAISE EXCEPTION 'Pre-check failed: public.is_admin_mfa() already exists';
  END IF;
END $$;

CREATE FUNCTION public.is_admin_mfa() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = auth.uid() AND p.role = 'admin'
  )
  AND coalesce(auth.jwt() ->> 'aal', '') = 'aal2';
$$;
REVOKE ALL ON FUNCTION public.is_admin_mfa() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin_mfa() TO anon, authenticated;

-- Existing callers keep their signature and grants; only the check changes.
CREATE OR REPLACE FUNCTION public.can_manage_note_folders() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT public.is_admin_mfa();
$$;

-- Inline admin checks read profiles under RLS. Hide admin rows from non-aal2 sessions.
-- Restrictive, so it ANDs with every existing permissive policy on profiles.
DROP POLICY IF EXISTS profiles_admin_role_requires_mfa ON public.profiles;
CREATE POLICY profiles_admin_role_requires_mfa ON public.profiles AS RESTRICTIVE
  FOR SELECT TO anon, authenticated
  USING (role <> 'admin' OR coalesce(auth.jwt() ->> 'aal', '') = 'aal2');

COMMIT;
