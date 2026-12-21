-- Checks the exam simulation rollback. Run only on the disposable database exam_deletion_test:
--   psql "postgresql://postgres:postgres@127.0.0.1:57322/exam_deletion_test" -X -v ON_ERROR_STOP=1 -f tests/exam-rollback.sql
-- The rollback script makes changes, so the test restores the grants at the end.
\set ON_ERROR_STOP on
\c exam_deletion_test
DO $$
BEGIN
  IF current_database() <> 'exam_deletion_test' THEN
    RAISE EXCEPTION 'This test runs only on exam_deletion_test';
  END IF;
END $$;

CREATE TEMP TABLE before_counts AS
  SELECT (SELECT count(*) FROM public.exam_attempts) AS attempts,
         (SELECT count(*) FROM public.exam_attempt_answers) AS answers,
         (SELECT count(*) FROM public.exam_bank_progress) AS progress,
         (SELECT count(*) FROM public.exam_bank_solutions) AS solutions;

\i database/rollbacks/20261224-20261228_exam_simulation_disable_rollback.sql

DO $$
DECLARE b record;
BEGIN
  SELECT * INTO b FROM before_counts;
  IF (SELECT count(*) FROM public.exam_attempts) <> b.attempts
     OR (SELECT count(*) FROM public.exam_attempt_answers) <> b.answers
     OR (SELECT count(*) FROM public.exam_bank_progress) <> b.progress
     OR (SELECT count(*) FROM public.exam_bank_solutions) <> b.solutions THEN
    RAISE EXCEPTION 'The rollback changed data';
  END IF;
  IF has_function_privilege('authenticated', 'public.start_exam_attempt(text, integer, jsonb)', 'EXECUTE')
     OR has_function_privilege('authenticated', 'public.check_exam_bank_answer(text, integer[])', 'EXECUTE') THEN
    RAISE EXCEPTION 'Client access was not removed';
  END IF;
  RAISE NOTICE 'rollback keeps data and removes client access';
END $$;

-- Restore the grants so the disposable database is back in the state of the feature branch.
GRANT EXECUTE ON FUNCTION public.start_exam_attempt(text, integer, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.save_exam_answer(uuid, text, text, text, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_exam_attempt(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.set_exam_self_assessment(uuid, text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_exam_attempt(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.list_exam_attempts(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.check_exam_bank_answer(text, integer[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_exam_bank_solution(text) TO authenticated;
