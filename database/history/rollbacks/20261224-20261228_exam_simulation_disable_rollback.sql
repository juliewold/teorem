-- Rolls back the exam simulation from the client side. Migrations 20261224 to 20261228 stay in place.
--
-- This does not delete any data: attempts, answers, progress, durations and the account deletion
-- manifest are kept. Users keep their own data, and account deletion keeps working. Only the client's
-- right to call the exam functions is removed. The frontend must be rolled back to a build without
-- the exam simulation before or together with this script, so that no client calls the functions.
--
-- To enable the simulation again, run the GRANT block at the bottom of this file.
BEGIN;

REVOKE EXECUTE ON FUNCTION public.start_exam_attempt(text, integer, jsonb) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.save_exam_answer(uuid, text, text, text, boolean) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.submit_exam_attempt(uuid) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.set_exam_self_assessment(uuid, text, text) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.get_exam_attempt(uuid) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.list_exam_attempts(text) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.check_exam_bank_answer(text, integer[]) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.get_exam_bank_solution(text) FROM authenticated;

COMMIT;

-- Enable again (run only if the simulation is to be used again):
-- GRANT EXECUTE ON FUNCTION public.start_exam_attempt(text, integer, jsonb) TO authenticated;
-- GRANT EXECUTE ON FUNCTION public.save_exam_answer(uuid, text, text, text, boolean) TO authenticated;
-- GRANT EXECUTE ON FUNCTION public.submit_exam_attempt(uuid) TO authenticated;
-- GRANT EXECUTE ON FUNCTION public.set_exam_self_assessment(uuid, text, text) TO authenticated;
-- GRANT EXECUTE ON FUNCTION public.get_exam_attempt(uuid) TO authenticated;
-- GRANT EXECUTE ON FUNCTION public.list_exam_attempts(text) TO authenticated;
-- GRANT EXECUTE ON FUNCTION public.check_exam_bank_answer(text, integer[]) TO authenticated;
-- GRANT EXECUTE ON FUNCTION public.get_exam_bank_solution(text) TO authenticated;
