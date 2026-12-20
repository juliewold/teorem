-- Kontosletting og brukerisolasjon for eksamenssimuleringen.
-- Kjøres bare mot en disponibel testdatabase (current_database() = 'exam_deletion_test').
-- Hele testen rulles tilbake, og alle brukere er syntetiske.
\set ON_ERROR_STOP on
DO $$ BEGIN
  IF current_database() <> 'exam_deletion_test' THEN RAISE EXCEPTION 'Disposable test database required'; END IF;
END $$;

BEGIN;

CREATE TEMP TABLE t_users (name text PRIMARY KEY, id uuid NOT NULL) ON COMMIT DROP;
INSERT INTO t_users VALUES ('gone', '20000000-0000-4000-8000-000000000001'), ('kept', '20000000-0000-4000-8000-000000000002');

INSERT INTO auth.users (id, aud, role, email, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
SELECT id, 'authenticated', 'authenticated', name || '@example.invalid', '{}'::jsonb, '{}'::jsonb, now(), now()
  FROM t_users JOIN (VALUES ('gone'), ('kept')) v(n) ON v.n = t_users.name;

INSERT INTO public.exams (id, subject_id, title) VALUES ('00000000-0000-4000-8000-0000000000aa', 'tdt4120', 'Syntetisk eksamen');
INSERT INTO public.profiles (id, role) SELECT id, 'user' FROM t_users;
INSERT INTO public.exam_bank_progress (user_id, card_id, level) SELECT id, 'e26a-1', 'yellow' FROM t_users;
INSERT INTO public.exam_task_progress (user_id, exam_id, task_label, completed)
  SELECT id, '00000000-0000-4000-8000-0000000000aa', 'oppgave 1a', true FROM t_users;

-- Each user starts a simulation as that user (auth.uid() comes from the JWT claim).
DO $$
DECLARE u record; tasks jsonb := (SELECT jsonb_agg(jsonb_build_object('key', 'e26a-' || i, 'label', 'Oppgave ' || i, 'kind', 'choice')) FROM generate_series(1, 20) AS i);
BEGIN
  FOR u IN SELECT * FROM t_users LOOP
    PERFORM set_config('request.jwt.claims', json_build_object('sub', u.id, 'role', 'authenticated')::text, true);
    PERFORM set_config('role', 'authenticated', true);
    PERFORM public.start_exam_attempt('bank:2026-8', 0, tasks);
    PERFORM public.save_exam_answer((SELECT id FROM public.exam_attempts WHERE user_id = u.id), 'e26a-1', '0', NULL, false);
    PERFORM set_config('role', 'postgres', true);
  END LOOP;
END $$;

DO $$
DECLARE
  gone uuid := (SELECT id FROM t_users WHERE name = 'gone');
  kept uuid := (SELECT id FROM t_users WHERE name = 'kept');
  n_before integer; n_after integer;
BEGIN
  -- Before deletion both users have rows in every personal table.
  SELECT count(*) INTO n_before FROM public.exam_attempt_answers WHERE user_id IN (gone, kept);
  IF n_before <> 2 THEN RAISE EXCEPTION 'Setup failed: expected 2 answers, got %', n_before; END IF;

  -- Preflight must accept the account, then Auth deletion removes its personal rows.
  PERFORM public.account_deletion_preflight(gone);
  DELETE FROM auth.users WHERE id = gone;

  SELECT count(*) INTO n_after FROM public.exam_attempts WHERE user_id = gone;
  IF n_after <> 0 THEN RAISE EXCEPTION 'Deleted user still has exam attempts: %', n_after; END IF;
  SELECT count(*) INTO n_after FROM public.exam_attempt_tasks WHERE user_id = gone;
  IF n_after <> 0 THEN RAISE EXCEPTION 'Deleted user still has attempt tasks: %', n_after; END IF;
  SELECT count(*) INTO n_after FROM public.exam_attempt_answers WHERE user_id = gone;
  IF n_after <> 0 THEN RAISE EXCEPTION 'Deleted user still has attempt answers: %', n_after; END IF;
  SELECT count(*) INTO n_after FROM public.exam_bank_progress WHERE user_id = gone;
  IF n_after <> 0 THEN RAISE EXCEPTION 'Deleted user still has bank progress: %', n_after; END IF;
  SELECT count(*) INTO n_after FROM public.exam_task_progress WHERE user_id = gone;
  IF n_after <> 0 THEN RAISE EXCEPTION 'Deleted user still has task progress: %', n_after; END IF;
  SELECT count(*) INTO n_after FROM public.profiles WHERE id = gone;
  IF n_after <> 0 THEN RAISE EXCEPTION 'Deleted user still has a profile: %', n_after; END IF;

  -- The other user is untouched.
  SELECT count(*) INTO n_after FROM public.exam_attempt_answers WHERE user_id = kept;
  IF n_after <> 1 THEN RAISE EXCEPTION 'Other user lost answers: %', n_after; END IF;
  SELECT count(*) INTO n_after FROM public.exam_attempts WHERE user_id = kept AND status = 'in_progress';
  IF n_after <> 1 THEN RAISE EXCEPTION 'Other user lost the active attempt: %', n_after; END IF;
  SELECT count(*) INTO n_after FROM public.exam_bank_progress WHERE user_id = kept;
  IF n_after <> 1 THEN RAISE EXCEPTION 'Other user lost bank progress: %', n_after; END IF;
  RAISE NOTICE 'account deletion: ok';
END $$;

ROLLBACK;
