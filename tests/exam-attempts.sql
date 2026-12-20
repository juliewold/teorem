-- Run against a disposable PostgreSQL database with the Supabase auth fixture and
-- database/migrations/20261224_exam_attempts.sql (and its exam tables) already applied.
-- Every case runs in one transaction that is rolled back at the end.
\set ON_ERROR_STOP on
BEGIN;

INSERT INTO auth.users (id) VALUES
  ('00000000-0000-4000-8000-000000000021'), ('00000000-0000-4000-8000-000000000022');

-- Helper: switch to the signed-in role for one user.
CREATE OR REPLACE FUNCTION pg_temp.as_user(uid uuid) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE authenticated';
  PERFORM set_config('request.jwt.claim.sub', uid::text, true);
  PERFORM set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated')::text, true);
END $$;

-- 1. Start: duration comes from the server, resume returns the same attempt, and the
--    snapshot marks auto-gradable tasks as choice tasks.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000021');
DO $$
DECLARE a1 uuid; a2 uuid; r record;
BEGIN
  a1 := public.start_exam_attempt('bank:2026-8', 600, (SELECT jsonb_agg(jsonb_build_object('key', 'e26a-' || i, 'label', 'Oppgave ' || i, 'kind', 'choice')) FROM generate_series(1, 20) AS i) || '[{"key":"e26a-99","label":"Oppgave 99","kind":"text"}]'::jsonb);
  a2 := public.start_exam_attempt('bank:2026-8', 0, '[]'::jsonb);
  IF a1 IS DISTINCT FROM a2 THEN RAISE EXCEPTION 'Resume must return the active attempt'; END IF;
  SELECT * INTO r FROM public.exam_attempts WHERE id = a1;
  IF r.duration_seconds <> 240 * 60 THEN RAISE EXCEPTION 'Duration must come from exam_sets'; END IF;
  IF r.deadline_at <> r.started_at + make_interval(secs => 240 * 60 + 600) THEN
    RAISE EXCEPTION 'Deadline must be start plus duration plus extra time';
  END IF;
  IF (SELECT answer_kind FROM public.exam_attempt_tasks WHERE attempt_id = a1 AND task_key = 'e26a-1') <> 'choice' THEN
    RAISE EXCEPTION 'Task with a key must be a choice task';
  END IF;
  IF (SELECT answer_kind FROM public.exam_attempt_tasks WHERE attempt_id = a1 AND task_key = 'e26a-99') <> 'text' THEN
    RAISE EXCEPTION 'Text task outside the graded set must stay a text task';
  END IF;
END $$;

-- 2. Extra time is bounded.
DO $$
BEGIN
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 4000, '[{"key":"e26a-1","label":"Oppgave 1","kind":"choice"}]'::jsonb);
    RAISE EXCEPTION 'Extra time above one hour must be rejected';
  EXCEPTION WHEN invalid_parameter_value THEN NULL;
  END;
END $$;

-- 3. Clients cannot write tables directly, cannot change timing, and cannot read keys.
DO $$
DECLARE a1 uuid;
BEGIN
  SELECT id INTO a1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000021';
  BEGIN
    UPDATE public.exam_attempts SET deadline_at = now() + interval '10 years' WHERE id = a1;
    RAISE EXCEPTION 'Client changed the deadline';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.exam_attempts (user_id, exam_ref, subject_id, exam_title, duration_seconds, deadline_at)
    VALUES ('00000000-0000-4000-8000-000000000021', 'bank:2026-8', 'tdt4120', 'x', 60, now() + interval '1 day');
    RAISE EXCEPTION 'Client inserted an attempt directly';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    PERFORM 1 FROM public.exam_bank_keys;
    RAISE EXCEPTION 'Client read the answer keys';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

-- 4. Answers: saved while active; no correct choice is visible before finishing.
DO $$
DECLARE a1 uuid; res jsonb; t jsonb;
BEGIN
  SELECT id INTO a1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000021';
  res := public.save_exam_answer(a1, 'e26a-1', '1', NULL, true);
  IF (res->>'ok')::boolean IS NOT TRUE THEN RAISE EXCEPTION 'Save while active must succeed'; END IF;
  res := public.save_exam_answer(a1, 'e26a-99', NULL, 'Mitt svar', false);
  IF (res->>'ok')::boolean IS NOT TRUE THEN RAISE EXCEPTION 'Text save must succeed'; END IF;
  BEGIN
    PERFORM public.save_exam_answer(a1, 'e26a-1', 'ab', NULL, false);
    RAISE EXCEPTION 'Invalid choice must be rejected';
  EXCEPTION WHEN invalid_parameter_value THEN NULL;
  END;
  res := public.get_exam_attempt(a1);
  FOR t IN SELECT value FROM jsonb_array_elements(res->'tasks') LOOP
    IF t->>'correctChoice' IS NOT NULL THEN
      RAISE EXCEPTION 'Correct choice must not be visible during the attempt';
    END IF;
  END LOOP;
  IF (res->'tasks'->0->>'marked')::boolean IS NOT TRUE THEN RAISE EXCEPTION 'Mark must be stored'; END IF;
  BEGIN
    PERFORM public.set_exam_self_assessment(a1, 'e26a-1', 'correct');
    RAISE EXCEPTION 'Self-assessment must wait until the attempt is finished';
  EXCEPTION WHEN raise_exception THEN NULL;
  END;
END $$;

-- 5. Another user sees nothing and cannot write to the attempt.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000022');
DO $$
DECLARE a1 uuid;
BEGIN
  SELECT id INTO a1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000021';
  IF EXISTS (SELECT 1 FROM public.exam_attempts) OR EXISTS (SELECT 1 FROM public.exam_attempt_answers) THEN
    RAISE EXCEPTION 'Another user can read attempts';
  END IF;
  BEGIN
    PERFORM public.save_exam_answer(a1, 'e26a-1', '0', NULL, false);
    RAISE EXCEPTION 'Another user saved into the attempt';
  EXCEPTION WHEN no_data_found OR SQLSTATE 'P0002' THEN NULL;
  END;
  BEGIN
    PERFORM public.get_exam_attempt(a1);
    RAISE EXCEPTION 'Another user read the attempt';
  EXCEPTION WHEN SQLSTATE 'P0002' THEN NULL;
  END;
END $$;

-- 6. Expiry, simulated as the database owner: late saves are rejected, the attempt is
--    finished at the deadline, and choice answers are graded on the server.
RESET ROLE;
ALTER TABLE public.exam_attempts DISABLE TRIGGER guard_exam_attempt_update;
UPDATE public.exam_attempts
   SET started_at = now() - interval '5 hours', deadline_at = now() - interval '1 minute'
 WHERE user_id = '00000000-0000-4000-8000-000000000021';
ALTER TABLE public.exam_attempts ENABLE TRIGGER guard_exam_attempt_update;
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000021');
DO $$
DECLARE a1 uuid; res jsonb; r record;
BEGIN
  SELECT id INTO a1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000021';
  res := public.save_exam_answer(a1, 'e26a-1', '2', NULL, false);
  IF (res->>'ok')::boolean IS NOT FALSE OR res->>'status' <> 'expired' THEN
    RAISE EXCEPTION 'Late save must be rejected as expired';
  END IF;
  SELECT * INTO r FROM public.exam_attempts WHERE id = a1;
  IF r.status <> 'expired' OR r.finished_at > r.deadline_at THEN
    RAISE EXCEPTION 'Attempt must be expired at the deadline';
  END IF;
  -- Choice 0 is correct for e26a-1, so the stored answer from before the deadline is '1'.
  IF (SELECT is_correct FROM public.exam_attempt_answers WHERE attempt_id = a1 AND task_key = 'e26a-1') IS NOT FALSE THEN
    RAISE EXCEPTION 'Automatic grading is wrong';
  END IF;
  res := public.get_exam_attempt(a1);
  IF res->'tasks'->0->>'correctChoice' IS DISTINCT FROM '0' THEN
    RAISE EXCEPTION 'Correct choice must be visible after the attempt is finished';
  END IF;
  IF public.submit_exam_attempt(a1) <> 'expired' THEN
    RAISE EXCEPTION 'Submitting after the deadline must keep the expired status';
  END IF;
END $$;

-- 7. Self-assessment after finishing; invalid values are rejected.
DO $$
DECLARE a1 uuid;
BEGIN
  SELECT id INTO a1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000021';
  PERFORM public.set_exam_self_assessment(a1, 'e26a-99', 'partial');
  BEGIN
    PERFORM public.set_exam_self_assessment(a1, 'e26a-99', 'great');
    RAISE EXCEPTION 'Invalid self-assessment must be rejected';
  EXCEPTION WHEN invalid_parameter_value THEN NULL;
  END;
  IF (SELECT self_assessment FROM public.exam_attempt_answers WHERE attempt_id = a1 AND task_key = 'e26a-99') <> 'partial' THEN
    RAISE EXCEPTION 'Self-assessment was not stored';
  END IF;
END $$;

-- 8. A new attempt can start after the old one has finished, and the list reports it.
DO $$
DECLARE a2 uuid; lst jsonb;
BEGIN
  a2 := public.start_exam_attempt('bank:2026-8', 0, (SELECT jsonb_agg(jsonb_build_object('key', 'e26a-' || i, 'label', 'Oppgave ' || i, 'kind', 'choice')) FROM generate_series(1, 20) AS i));
  IF a2 IS NULL THEN RAISE EXCEPTION 'New attempt must start'; END IF;
  lst := public.list_exam_attempts('tdt4120');
  IF jsonb_array_length(lst) <> 2 THEN RAISE EXCEPTION 'List must show both attempts'; END IF;
END $$;

-- 9. Timing and identity cannot be changed, even by the owner of the table.
RESET ROLE;
DO $$
DECLARE a1 uuid;
BEGIN
  SELECT id INTO a1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000021' ORDER BY started_at LIMIT 1;
  BEGIN
    UPDATE public.exam_attempts SET started_at = started_at - interval '1 hour' WHERE id = a1;
    RAISE EXCEPTION 'Start time was changed';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    UPDATE public.exam_attempts SET status = 'in_progress', finished_at = NULL WHERE id = a1;
    RAISE EXCEPTION 'A finished attempt was reopened';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

-- 10. Deletion manifest covers all personal exam tables.
DO $$
BEGIN
  IF (SELECT count(*) FROM public.account_deletion_targets()
       WHERE table_name IN ('exam_attempts', 'exam_attempt_tasks', 'exam_attempt_answers')) <> 3 THEN
    RAISE EXCEPTION 'Deletion manifest misses exam attempt tables';
  END IF;
END $$;

-- 11. A graded task must belong to the registered set. Every set card has a key by foreign key, so a
--     set with incomplete keys cannot be registered and cannot be simulated with misleading grading.
--     User 22 has no active attempt.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000022');
DO $$
BEGIN
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0, (SELECT jsonb_agg(jsonb_build_object('key', 'e26a-' || i, 'label', 'Oppgave ' || i, 'kind', 'choice')) FROM generate_series(1, 19) AS i) || '[{"key":"e26a-999","label":"Oppgave 999","kind":"choice"}]'::jsonb);
    RAISE EXCEPTION 'A graded task outside the set must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0, '[{"key":"e26a-1","label":"Oppgave 1"}]'::jsonb);
    RAISE EXCEPTION 'A task without a declared kind must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  IF EXISTS (SELECT 1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000022') THEN
    RAISE EXCEPTION 'A rejected start must not leave an attempt behind';
  END IF;
END $$;

ROLLBACK;
