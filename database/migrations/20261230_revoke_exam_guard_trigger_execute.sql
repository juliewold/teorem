-- The exam attempt guard is a trigger function. A trigger fires without the invoking role needing
-- EXECUTE on the function (the privilege is checked when the trigger is created). Supabase grants
-- EXECUTE to anon on new public functions by default, and 20261224_exam_attempts.sql only revoked
-- PUBLIC, which does not remove the direct anon/authenticated grants. Remove them here.
-- Found by the Supabase Security Advisor emulation (anon_security_definer_function_executable).
-- Behaviour is unchanged: the trigger still runs for every UPDATE on public.exam_attempts.
-- Rollback: database/rollbacks/20261230_revoke_exam_guard_trigger_execute_rollback.sql
BEGIN;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger t JOIN pg_proc p ON p.oid = t.tgfoid
                 JOIN pg_namespace n ON n.oid = p.pronamespace
                 WHERE n.nspname = 'public' AND p.proname = 'guard_exam_attempt_update'
                   AND NOT t.tgisinternal) THEN
    RAISE EXCEPTION 'Pre-check failed: guard_exam_attempt_update is not attached as a trigger';
  END IF;
END $$;

REVOKE ALL ON FUNCTION public.guard_exam_attempt_update() FROM PUBLIC, anon, authenticated;

COMMIT;
