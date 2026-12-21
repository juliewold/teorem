-- Restores the direct EXECUTE grants removed by 20261230_revoke_exam_guard_trigger_execute.sql.
-- Changes no rows.
BEGIN;
GRANT EXECUTE ON FUNCTION public.guard_exam_attempt_update() TO anon, authenticated;
COMMIT;
