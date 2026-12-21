-- Run against a disposable PostgreSQL database with the Supabase auth fixture and
-- database/migrations/20261225_exam_bank_answer_protection.sql (and 20261224) already applied.
-- Every case runs in one transaction that is rolled back at the end.
\set ON_ERROR_STOP on
BEGIN;

INSERT INTO auth.users (id) VALUES
  ('00000000-0000-4000-8000-000000000031'), ('00000000-0000-4000-8000-000000000032');

CREATE OR REPLACE FUNCTION pg_temp.as_user(uid uuid) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE authenticated';
  PERFORM set_config('request.jwt.claim.sub', uid::text, true);
  PERFORM set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated')::text, true);
END $$;

-- 1. Keys and solutions are not readable by any client role, not even by the signed-in user.
DO $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE authenticated';
  PERFORM 1 FROM public.exam_bank_keys;
  RAISE EXCEPTION 'authenticated read exam_bank_keys';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;
DO $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE authenticated';
  PERFORM 1 FROM public.exam_bank_solutions;
  RAISE EXCEPTION 'authenticated read exam_bank_solutions';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;
DO $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE anon';
  PERFORM 1 FROM public.exam_bank_keys;
  RAISE EXCEPTION 'anon read exam_bank_keys';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;

-- 2. Anonymous callers cannot grade or read solutions.
DO $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE anon';
  PERFORM public.check_exam_bank_answer('e26a-1', ARRAY[0]);
  RAISE EXCEPTION 'anon called check_exam_bank_answer';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;
DO $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE anon';
  PERFORM public.get_exam_bank_solution('e26a-1');
  RAISE EXCEPTION 'anon called get_exam_bank_solution';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;

-- 3. Practice checks on the server: single and multi answers, and invalid input.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000031');
DO $$
DECLARE r jsonb; multi_card text; multi_key smallint[];
BEGIN
  r := public.check_exam_bank_answer('e26a-1', ARRAY[0]);
  IF (r->>'correct')::boolean IS NOT TRUE OR r->'correctChoices' <> '[0]'::jsonb THEN
    RAISE EXCEPTION 'Correct single choice not accepted: %', r;
  END IF;
  r := public.check_exam_bank_answer('e26a-1', ARRAY[1]);
  IF (r->>'correct')::boolean IS NOT FALSE THEN
    RAISE EXCEPTION 'Wrong single choice accepted: %', r;
  END IF;
  IF (public.check_exam_bank_answer('e26a-1', ARRAY[]::integer[])->>'correct')::boolean IS NOT FALSE THEN
    RAISE EXCEPTION 'Empty answer accepted';
  END IF;
  BEGIN
    PERFORM public.check_exam_bank_answer('e26a-1', ARRAY[9]);
    RAISE EXCEPTION 'Out of range choice accepted';
  EXCEPTION WHEN invalid_parameter_value THEN NULL;
  END;
  BEGIN
    PERFORM public.check_exam_bank_answer('e26a-999', ARRAY[0]);
    RAISE EXCEPTION 'Unknown card accepted';
  EXCEPTION WHEN sqlstate 'P0001' THEN NULL;
  END;
  EXECUTE 'RESET ROLE';
  SELECT card_id, correct_choices INTO multi_card, multi_key FROM public.exam_bank_keys
   WHERE cardinality(correct_choices) > 1 ORDER BY card_id LIMIT 1;
  EXECUTE 'SET LOCAL ROLE authenticated';
  IF multi_card IS NULL THEN RAISE EXCEPTION 'No multi-answer card in the key table'; END IF;
  r := public.check_exam_bank_answer(multi_card, multi_key::integer[]);
  IF (r->>'correct')::boolean IS NOT TRUE THEN RAISE EXCEPTION 'Exact multi answer not accepted'; END IF;
  r := public.check_exam_bank_answer(multi_card, multi_key[1:cardinality(multi_key)-1]::integer[]);
  IF (r->>'correct')::boolean IS NOT FALSE THEN RAISE EXCEPTION 'Partial multi answer accepted'; END IF;
END $$;

-- 4. The solution is returned to a signed-in user.
DO $$
DECLARE s jsonb;
BEGIN
  s := public.get_exam_bank_solution('e26a-1');
  IF s->>'answer' IS NULL OR s->'steps' IS NULL THEN RAISE EXCEPTION 'Solution text missing'; END IF;
END $$;

-- 4b. A simulation must match the registered set exactly: partial, mixed and foreign lists are refused.
DO $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE authenticated';
  PERFORM set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000031', true);
  PERFORM set_config('request.jwt.claims', json_build_object('sub', '00000000-0000-4000-8000-000000000031', 'role', 'authenticated')::text, true);
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0, '[{"key":"e26a-1","label":"Oppgave 1","kind":"choice"}]'::jsonb);
    RAISE EXCEPTION 'Partial simulation was started';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0, (SELECT jsonb_agg(jsonb_build_object('key', 'e23a-' || i, 'label', 'Oppgave ' || i, 'kind', 'choice')) FROM generate_series(1, 20) AS i));
    RAISE EXCEPTION 'Foreign-card simulation was started';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
END $$;

-- 5. A bank task in a simulation in progress is locked for that user only, until the attempt is finished.
DO $$
DECLARE a uuid;
BEGIN
  PERFORM pg_temp.as_user('00000000-0000-4000-8000-000000000031');
  a := public.start_exam_attempt('bank:2026-8', 0, (SELECT jsonb_agg(jsonb_build_object('key', 'e26a-' || i, 'label', 'Oppgave ' || i, 'kind', 'choice')) FROM generate_series(1, 20) AS i));
  BEGIN
    PERFORM public.check_exam_bank_answer('e26a-1', ARRAY[0]);
    RAISE EXCEPTION 'Locked task was checked during the simulation';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    PERFORM public.get_exam_bank_solution('e26a-1');
    RAISE EXCEPTION 'Locked solution was returned during the simulation';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  -- A card outside the simulated set stays open for practice.
  PERFORM public.check_exam_bank_answer('e23a-1', ARRAY[0]);
  -- Another user is not affected by this user's simulation.
  PERFORM pg_temp.as_user('00000000-0000-4000-8000-000000000032');
  PERFORM public.check_exam_bank_answer('e26a-1', ARRAY[0]);
  -- Finishing the attempt releases the task.
  RESET ROLE;
  PERFORM public.finish_exam_attempt(a, true);
  PERFORM pg_temp.as_user('00000000-0000-4000-8000-000000000031');
  IF (public.check_exam_bank_answer('e26a-1', ARRAY[0])->>'correct')::boolean IS NOT TRUE THEN
    RAISE EXCEPTION 'Task not released after the attempt was finished';
  END IF;
END $$;

RESET ROLE;
ROLLBACK;
