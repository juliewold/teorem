-- Server-side validation of answers and task lists (migration 20261228).
-- Run against the isolated or disposable test database with the earlier exam migrations applied.
-- Every case runs in one transaction that is rolled back at the end.
\set ON_ERROR_STOP on
BEGIN;

INSERT INTO auth.users (id) VALUES
  ('00000000-0000-4000-8000-000000000031'), ('00000000-0000-4000-8000-000000000032');

-- A PDF exam with a duration, for the text-task cases. Rolled back with the rest.
UPDATE public.exams SET duration_minutes = 60 WHERE id = '00000000-0000-4000-8000-000000000042';

CREATE OR REPLACE FUNCTION pg_temp.as_user(uid uuid) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE authenticated';
  PERFORM set_config('request.jwt.claim.sub', uid::text, true);
  PERFORM set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated')::text, true);
END $$;

-- The registered list for bank:2026-8, as the client sends it.
-- Test helpers read the registry as the owner, the way the server functions do.
CREATE OR REPLACE FUNCTION pg_temp.option_count(p_card text) RETURNS integer LANGUAGE sql SECURITY DEFINER AS $$
  SELECT option_count::integer FROM public.exam_bank_keys WHERE card_id = p_card
$$;

CREATE OR REPLACE FUNCTION pg_temp.bank_list() RETURNS jsonb LANGUAGE sql SECURITY DEFINER AS $$
  SELECT jsonb_agg(jsonb_build_object('key', s.card_id, 'label', 'Oppgave ' || s.sort_order, 'kind', 'choice') ORDER BY s.sort_order)
    FROM public.exam_bank_set_cards s WHERE s.exam_ref = 'bank:2026-8'
$$;

-- 1. Choice answers must be an option the card has. The first index past the last option is refused.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000031');
DO $$
DECLARE a1 uuid; n integer; res jsonb;
BEGIN
  a1 := public.start_exam_attempt('bank:2026-8', 0, pg_temp.bank_list());
  n := pg_temp.option_count('e26a-1');
  BEGIN
    PERFORM public.save_exam_answer(a1, 'e26a-1', n::text, NULL, false);
    RAISE EXCEPTION 'An index outside the card must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  res := public.save_exam_answer(a1, 'e26a-1', (n - 1)::text, NULL, false);
  IF (res->>'ok')::boolean IS NOT TRUE THEN RAISE EXCEPTION 'The last option must be accepted'; END IF;
  IF (SELECT choice_key FROM public.exam_attempt_answers WHERE attempt_id = a1 AND task_key = 'e26a-1') <> (n - 1)::text THEN
    RAISE EXCEPTION 'The accepted option was not stored';
  END IF;
END $$;

-- 2. The practice check refuses an option the card does not have, and accepts one it has.
--    User 32 has no attempt yet, so the card is not locked for that user.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000032');
DO $$
DECLARE n integer; res jsonb;
BEGIN
  n := pg_temp.option_count('e26a-2');
  BEGIN
    PERFORM public.check_exam_bank_answer('e26a-2', ARRAY[n]);
    RAISE EXCEPTION 'The practice check must refuse an option outside the card';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  BEGIN
    PERFORM public.check_exam_bank_answer('e26a-2', ARRAY[9]);
    RAISE EXCEPTION 'The practice check must refuse index 9 on a card with fewer options';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  res := public.check_exam_bank_answer('e26a-2', ARRAY[0]);
  IF NOT (res ? 'correct') THEN RAISE EXCEPTION 'A valid option must return a verdict'; END IF;
END $$;

-- 3. A simulation list must be exactly the registered set. Each refused list leaves no attempt behind.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000032');
DO $$
DECLARE lst jsonb; full_list jsonb;
BEGIN
  full_list := pg_temp.bank_list();

  -- Extra text task on top of the full set.
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0, full_list || '[{"key":"e26a-99","label":"Oppgave 99","kind":"text"}]'::jsonb);
    RAISE EXCEPTION 'An extra text task must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;

  -- Same count, but one card is replaced by a duplicate.
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0,
      (SELECT jsonb_agg(x) FROM (SELECT x FROM jsonb_array_elements(full_list) x LIMIT 19) s) || jsonb_build_array(full_list->0));
    RAISE EXCEPTION 'A duplicated task must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;

  -- A card that exists in the bank but is not in this set.
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0,
      (SELECT jsonb_agg(x) FROM (SELECT x FROM jsonb_array_elements(full_list) x LIMIT 19) s) || '[{"key":"e18d-1","label":"Oppgave 1","kind":"choice"}]'::jsonb);
    RAISE EXCEPTION 'A foreign task must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;

  -- One card missing.
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0,
      (SELECT jsonb_agg(x) FROM (SELECT x FROM jsonb_array_elements(full_list) x LIMIT 19) s));
    RAISE EXCEPTION 'An incomplete list must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;

  -- A registered card declared as a text task, which would avoid grading.
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0,
      jsonb_build_array(jsonb_build_object('key', 'e26a-1', 'label', 'Oppgave 1', 'kind', 'text')) || (SELECT jsonb_agg(x) FROM (SELECT x FROM jsonb_array_elements(full_list) x OFFSET 1) s));
    RAISE EXCEPTION 'A card declared as text must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;

  -- Not a list, and an element that is not an object.
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0, '{"key":"e26a-1"}'::jsonb);
    RAISE EXCEPTION 'A non-array list must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  BEGIN
    PERFORM public.start_exam_attempt('bank:2026-8', 0, jsonb_build_array('e26a-1'));
    RAISE EXCEPTION 'A string element must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;

  IF EXISTS (SELECT 1 FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000032') THEN
    RAISE EXCEPTION 'A rejected start must not leave an attempt behind';
  END IF;
END $$;

-- 4. The server sets the label and order of each task. A list with other labels and another order
--    starts the same attempt as the registered list.
DO $$
DECLARE a1 uuid; wrong jsonb;
BEGIN
  wrong := (SELECT jsonb_agg(jsonb_build_object('key', x->>'key', 'label', 'Hacket ' || i, 'kind', 'choice') ORDER BY i DESC)
              FROM jsonb_array_elements(pg_temp.bank_list()) WITH ORDINALITY AS t(x, i));
  a1 := public.start_exam_attempt('bank:2026-8', 0, wrong);
  IF (SELECT count(*) FROM public.exam_attempt_tasks WHERE attempt_id = a1 AND label LIKE 'Hacket%') <> 0 THEN
    RAISE EXCEPTION 'A client label must not be stored';
  END IF;
  IF (SELECT task_key FROM public.exam_attempt_tasks WHERE attempt_id = a1 AND sort_order = 0)
     <> (SELECT jsonb_path_query_first(pg_temp.bank_list(), '$[0].key')#>>'{}') THEN
    RAISE EXCEPTION 'The order must come from the server';
  END IF;
END $$;

-- 5. PDF exams: the list comes from the exam row. A list sent by the client is refused, and text
--    answers are stored as text.
DO $$
DECLARE a1 uuid; res jsonb;
BEGIN
  BEGIN
    PERFORM public.start_exam_attempt('db:00000000-0000-4000-8000-000000000042', 0,
      '[{"key":"1a","label":"Oppgave 1a","kind":"text"}]'::jsonb);
    RAISE EXCEPTION 'A client task list for a PDF exam must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
  a1 := public.start_exam_attempt('db:00000000-0000-4000-8000-000000000042', 0, '[]'::jsonb);
  IF (SELECT count(*) FROM public.exam_attempt_tasks WHERE attempt_id = a1 AND answer_kind = 'text') <> 3 THEN
    RAISE EXCEPTION 'The PDF exam must have its own three text tasks';
  END IF;
  res := public.save_exam_answer(a1, '1a', '1', 'Svar på langsvar', false);
  IF (res->>'ok')::boolean IS NOT TRUE THEN RAISE EXCEPTION 'A text answer must be saved'; END IF;
  IF (SELECT choice_key FROM public.exam_attempt_answers WHERE attempt_id = a1 AND task_key = '1a') IS NOT NULL THEN
    RAISE EXCEPTION 'A choice key on a text task must not be stored';
  END IF;
  BEGIN
    PERFORM public.save_exam_answer(a1, '1a', NULL, repeat('x', 20001), false);
    RAISE EXCEPTION 'A text answer above 20000 characters must be rejected';
  EXCEPTION WHEN sqlstate '22001' THEN NULL;
  END;
  BEGIN
    PERFORM public.save_exam_answer(a1, 'ikke-oppgave', NULL, 'x', false);
    RAISE EXCEPTION 'An answer to an unknown task must be rejected';
  EXCEPTION WHEN sqlstate '22023' THEN NULL;
  END;
END $$;

ROLLBACK;
