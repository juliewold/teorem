-- Stored exam sets with several fields per task: start, save, grading with points, criteria and what is hidden.
-- Run with python3 supabase/tests/run.py. Everything runs in one transaction that is rolled back.
\set ON_ERROR_STOP on
BEGIN;

INSERT INTO auth.users (id) VALUES
  ('00000000-0000-4000-8000-000000000061'), ('00000000-0000-4000-8000-000000000062');
INSERT INTO public.subject_publications (subject_id, is_published) VALUES ('tdt9999', true)
  ON CONFLICT (subject_id) DO UPDATE SET is_published = true;
INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published) VALUES ('tdt9999', 'exams', true)
  ON CONFLICT (subject_id, feature_id) DO UPDATE SET is_published = true;

INSERT INTO public.exam_sets (ref, subject_id, title, duration_minutes, year, session, origin)
VALUES ('set:test-1', 'tdt9999', 'Test', 60, 2026, 'Desember', 'teorem');
INSERT INTO public.exam_set_tasks (exam_ref, task_key, sort_order, label, title, content, solution) VALUES
  ('set:test-1', 't1', 0, 'Oppgave 1', 'Uttrykk', '{"parts": []}', '{"think": ["hemmelig"]}'),
  ('set:test-1', 't2', 1, 'Oppgave 2', 'Kode', '{"parts": []}', '{"think": ["hemmelig"]}');
INSERT INTO public.exam_set_fields (exam_ref, field_key, task_key, sort_order, kind, points, option_count, accepted, criteria) VALUES
  ('set:test-1', 't1-a', 't1', 0, 'choice', 0.8, 12, '{3,11}', '[]'),
  ('set:test-1', 't1-b', 't1', 1, 'choice', 0.8, 3, '{2}', '[]'),
  ('set:test-1', 't1-c', 't1', 2, 'short', 0.4, NULL, '{i+1,1+i}', '[]'),
  ('set:test-1', 't2-kode', 't2', 0, 'code', 5, NULL, '{}', '[{"text": "Løkke", "points": 2}, {"text": "Retur", "points": 3}]');

CREATE OR REPLACE FUNCTION pg_temp.as_user(uid uuid) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  EXECUTE 'RESET ROLE';
  EXECUTE 'SET LOCAL ROLE authenticated';
  PERFORM set_config('request.jwt.claim.sub', uid::text, true);
  PERFORM set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated')::text, true);
END $$;
-- Runs a statement that must fail with one error code.
CREATE OR REPLACE FUNCTION pg_temp.must_fail(what text, code text, statement text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  BEGIN
    EXECUTE statement;
  EXCEPTION WHEN OTHERS THEN
    IF SQLSTATE = code THEN RETURN; END IF;
    RAISE EXCEPTION '%: expected %, got % (%)', what, code, SQLSTATE, SQLERRM;
  END;
  RAISE EXCEPTION '%: was allowed', what;
END $$;

-- 1. Before an attempt: tasks are readable, keys and solutions are not in them, and the tables are closed.
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000061');
DO $$
DECLARE s jsonb := public.get_exam_set('set:test-1');
BEGIN
  IF jsonb_array_length(s->'tasks') <> 2 OR jsonb_array_length(s->'tasks'->0->'fields') <> 3 THEN RAISE EXCEPTION 'Wrong tasks: %', s; END IF;
  IF s::text ~ 'hemmelig|accepted|criteria|Retur' THEN RAISE EXCEPTION 'The set shows keys or solutions'; END IF;
  PERFORM pg_temp.must_fail('solution before any attempt', '42501', $q$SELECT public.get_exam_set_solution('set:test-1', 't1')$q$);
  PERFORM pg_temp.must_fail('direct read of tasks', '42501', 'SELECT 1 FROM public.exam_set_tasks');
  PERFORM pg_temp.must_fail('direct read of fields', '42501', 'SELECT 1 FROM public.exam_set_fields');
  PERFORM pg_temp.must_fail('own task list', '22023', $q$SELECT public.start_exam_attempt('set:test-1', 0, '[{"key":"t1-a"}]')$q$);
END $$;

-- 2. During the attempt: solutions are locked, and every field is checked and saved on its own.
DO $$
DECLARE a uuid := public.start_exam_attempt('set:test-1', 0, NULL); r jsonb;
BEGIN
  r := public.get_exam_attempt(a);
  IF jsonb_array_length(r->'tasks') <> 4 OR r->'tasks'->0->>'group' <> 't1' OR (r->'tasks'->3->>'points')::numeric <> 5 THEN
    RAISE EXCEPTION 'Wrong fields: %', r;
  END IF;
  PERFORM pg_temp.must_fail('solution during the attempt', '42501', $q$SELECT public.get_exam_set_solution('set:test-1', 't2')$q$);
  PERFORM pg_temp.must_fail('option that does not exist', '22023', format($q$SELECT public.save_exam_answer(%L, 't1-a', '12', NULL, false)$q$, a));
  PERFORM pg_temp.must_fail('option with a leading zero', '22023', format($q$SELECT public.save_exam_answer(%L, 't1-a', '03', NULL, false)$q$, a));
  PERFORM pg_temp.must_fail('assessment during the attempt', 'P0001', format($q$SELECT public.set_exam_criteria(%L, 't2-kode', '{0}')$q$, a));
  PERFORM public.save_exam_answer(a, 't1-a', '11', NULL, true);
  PERFORM public.save_exam_answer(a, 't1-b', '0', NULL, false);
  PERFORM public.save_exam_answer(a, 't1-c', NULL, ' i + 1', false);
  PERFORM public.save_exam_answer(a, 't2-kode', NULL, E'def f():\n    return 1', false);
  IF public.get_exam_attempt(a)::text ~ '"isCorrect": (true|false)|"awarded": [0-9]' THEN RAISE EXCEPTION 'Grading is visible during the attempt'; END IF;
END $$;

-- 3. After the attempt: partial points, code left for the student, and criteria added up by the server.
DO $$
DECLARE a uuid; r jsonb; l jsonb;
BEGIN
  SELECT id INTO a FROM public.exam_attempts WHERE user_id = '00000000-0000-4000-8000-000000000061';
  PERFORM public.submit_exam_attempt(a);
  r := public.get_exam_attempt(a)->'tasks';
  IF (r->0->>'awarded')::numeric <> 0.8 OR (r->1->>'awarded')::numeric <> 0 OR (r->2->>'awarded')::numeric <> 0.4 THEN RAISE EXCEPTION 'Wrong points: %', r; END IF;
  IF r->3->>'awarded' IS NOT NULL OR r->3->>'isCorrect' IS NOT NULL THEN RAISE EXCEPTION 'Code must not be graded: %', r->3; END IF;
  IF public.set_exam_criteria(a, 't2-kode', '{1,1}') <> 3 THEN RAISE EXCEPTION 'Criteria must give 3 points'; END IF;
  l := public.list_exam_attempts('tdt9999')->0;
  IF (l->>'awardedPoints')::numeric <> 4.2 OR (l->>'maxPoints')::numeric <> 7 OR (l->>'taskCount')::integer <> 2 OR (l->>'answeredCount')::integer <> 2 THEN
    RAISE EXCEPTION 'Wrong summary: %', l;
  END IF;
  PERFORM pg_temp.must_fail('criterion that does not exist', '22023', format($q$SELECT public.set_exam_criteria(%L, 't2-kode', '{2}')$q$, a));
  PERFORM pg_temp.must_fail('criteria for a choice', '22023', format($q$SELECT public.set_exam_criteria(%L, 't1-a', '{0}')$q$, a));
  IF public.set_exam_criteria(a, 't2-kode', NULL) IS NOT NULL THEN RAISE EXCEPTION 'The assessment must be removable'; END IF;
  IF public.get_exam_set_solution('set:test-1', 't1')->'fields'->'t1-b'->'accepted'->>0 <> '2' THEN RAISE EXCEPTION 'Solution lacks the key'; END IF;
  -- A new attempt locks the solutions again.
  PERFORM public.start_exam_attempt('set:test-1', 0, NULL);
  PERFORM pg_temp.must_fail('solution during a second attempt', '42501', $q$SELECT public.get_exam_set_solution('set:test-1', 't1')$q$);
END $$;

-- 3b. When the time runs out the answers are graded without a submission, and late saves are refused.
RESET ROLE;
ALTER TABLE public.exam_attempts DISABLE TRIGGER USER;
UPDATE public.exam_attempts SET started_at = now() - interval '3 hours', deadline_at = now() - interval '2 hours'
 WHERE exam_ref = 'set:test-1' AND status = 'in_progress';
ALTER TABLE public.exam_attempts ENABLE TRIGGER USER;
INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key)
  SELECT id, user_id, 't1-a', '3' FROM public.exam_attempts WHERE exam_ref = 'set:test-1' AND status = 'in_progress';
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000061');
DO $$
DECLARE a uuid; r jsonb;
BEGIN
  SELECT id INTO a FROM public.exam_attempts WHERE status = 'in_progress' AND exam_ref = 'set:test-1';
  r := public.save_exam_answer(a, 't1-b', '2', NULL, false);
  IF r->>'ok' <> 'false' OR r->>'status' <> 'expired' THEN RAISE EXCEPTION 'A late save was accepted: %', r; END IF;
  r := public.get_exam_attempt(a)->'tasks';
  IF (r->0->>'awarded')::numeric <> 0.8 OR r->1->>'choiceKey' IS NOT NULL THEN RAISE EXCEPTION 'Wrong grading after the time ran out: %', r; END IF;
  PERFORM public.get_exam_set_solution('set:test-1', 't1');
END $$;

-- 4. Another student cannot assess or read the attempt.
RESET ROLE;
CREATE TEMP TABLE attempt AS SELECT id FROM public.exam_attempts WHERE exam_ref = 'set:test-1';
GRANT SELECT ON attempt TO authenticated;
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000062');
SELECT pg_temp.must_fail('another attempt', 'P0002', format($q$SELECT public.set_exam_criteria(%L, 't2-kode', '{0}')$q$, id)) FROM attempt;
SELECT pg_temp.must_fail('solution after the attempt of another student', '42501', $q$SELECT public.get_exam_set_solution('set:test-1', 't1')$q$);

-- 5. An unpublished course is closed for students, also for the list of sets.
RESET ROLE;
UPDATE public.subject_publications SET is_published = false WHERE subject_id = 'tdt9999';
SELECT pg_temp.as_user('00000000-0000-4000-8000-000000000062');
DO $$
BEGIN
  PERFORM pg_temp.must_fail('set in an unpublished course', '42501', $q$SELECT public.get_exam_set('set:test-1')$q$);
  PERFORM pg_temp.must_fail('solution in an unpublished course', '42501', $q$SELECT public.get_exam_set_solution('set:test-1', 't1')$q$);
  PERFORM pg_temp.must_fail('attempt in an unpublished course', '42501', $q$SELECT public.start_exam_attempt('set:test-1', 0, NULL)$q$);
  IF EXISTS (SELECT 1 FROM public.exam_sets WHERE ref = 'set:test-1') THEN RAISE EXCEPTION 'The set is listed'; END IF;
END $$;

-- 6. Nobody can call the new functions without signing in.
RESET ROLE;
DO $$
BEGIN
  IF has_function_privilege('anon', 'public.get_exam_set(text)', 'EXECUTE')
     OR has_function_privilege('anon', 'public.get_exam_set_solution(text,text)', 'EXECUTE')
     OR has_function_privilege('anon', 'public.set_exam_criteria(uuid,text,integer[])', 'EXECUTE') THEN
    RAISE EXCEPTION 'anon can run a new function';
  END IF;
END $$;

ROLLBACK;
