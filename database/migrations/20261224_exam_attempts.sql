-- Exam simulation: attempts, answers, server-enforced deadlines and automatic grading.
-- Requires 20261203_exam_bank_progress.sql (account deletion targets) and the existing
-- exams and exam_task_progress tables. Existing exam, progress and note data is not changed.
--
-- Trust model:
--   * Clients never write these tables. All writes go through the SECURITY DEFINER
--     functions below, which read time from the database (now()), never from the client.
--   * Start time, deadline, duration, status and grading columns cannot be changed by
--     any role except through those functions (a trigger also blocks changes to them).
--   * Answer keys live in exam_answer_keys, which no client role can read. The correct
--     choice is returned only after the attempt is finished.
--   * Tasks are snapshotted at start with stable keys, so later content changes do not
--     change or break attempts that already exist.
BEGIN;

-- 1. Original duration, registered only where it is known from the exam document.
ALTER TABLE public.exams
  ADD COLUMN IF NOT EXISTS duration_minutes integer
  CHECK (duration_minutes IS NULL OR duration_minutes BETWEEN 1 AND 1440);

-- 2. Sets from Eksamensbanken that may be simulated, with their verified duration.
CREATE TABLE IF NOT EXISTS public.exam_sets (
  ref text PRIMARY KEY CHECK (ref ~ '^bank:[a-z0-9-]{1,60}$'),
  subject_id text NOT NULL CHECK (char_length(subject_id) BETWEEN 1 AND 40),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  duration_minutes integer NOT NULL CHECK (duration_minutes BETWEEN 1 AND 1440),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.exam_sets ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exam_sets FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.exam_sets TO authenticated;
DROP POLICY IF EXISTS exam_sets_read ON public.exam_sets;
CREATE POLICY exam_sets_read ON public.exam_sets
  FOR SELECT TO authenticated USING (true);

-- 3. Server-side answer keys. Only security definer functions read this table.
CREATE TABLE IF NOT EXISTS public.exam_answer_keys (
  exam_ref text NOT NULL CHECK (exam_ref ~ '^bank:[a-z0-9-]{1,60}$'),
  task_key text NOT NULL CHECK (char_length(task_key) BETWEEN 1 AND 120),
  correct_choice text NOT NULL CHECK (correct_choice ~ '^[0-9]$'),
  PRIMARY KEY (exam_ref, task_key)
);
ALTER TABLE public.exam_answer_keys ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exam_answer_keys FROM PUBLIC, anon, authenticated;

-- 4. Attempts.
CREATE TABLE IF NOT EXISTS public.exam_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_ref text NOT NULL CHECK (exam_ref ~ '^(bank:[a-z0-9-]{1,60}|db:[0-9a-f-]{36})$'),
  subject_id text NOT NULL CHECK (char_length(subject_id) BETWEEN 1 AND 40),
  exam_title text NOT NULL CHECK (char_length(exam_title) BETWEEN 1 AND 200),
  duration_seconds integer NOT NULL CHECK (duration_seconds BETWEEN 60 AND 86400),
  extra_seconds integer NOT NULL DEFAULT 0 CHECK (extra_seconds BETWEEN 0 AND 3600),
  started_at timestamptz NOT NULL DEFAULT now(),
  deadline_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted', 'expired')),
  finished_at timestamptz,
  CHECK (deadline_at > started_at),
  CHECK ((status = 'in_progress') = (finished_at IS NULL)),
  UNIQUE (id, user_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS exam_attempts_one_active
  ON public.exam_attempts (user_id, exam_ref) WHERE status = 'in_progress';
CREATE INDEX IF NOT EXISTS exam_attempts_user_started
  ON public.exam_attempts (user_id, started_at DESC);

-- 5. Tasks snapshotted at start.
CREATE TABLE IF NOT EXISTS public.exam_attempt_tasks (
  attempt_id uuid NOT NULL,
  user_id uuid NOT NULL,
  task_key text NOT NULL CHECK (char_length(task_key) BETWEEN 1 AND 120),
  label text NOT NULL CHECK (char_length(label) BETWEEN 1 AND 60),
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  answer_kind text NOT NULL CHECK (answer_kind IN ('choice', 'text')),
  PRIMARY KEY (attempt_id, task_key),
  UNIQUE (attempt_id, sort_order),
  FOREIGN KEY (attempt_id, user_id) REFERENCES public.exam_attempts(id, user_id) ON DELETE CASCADE
);

-- 6. Answers. Rows exist only once a task has been touched.
CREATE TABLE IF NOT EXISTS public.exam_attempt_answers (
  attempt_id uuid NOT NULL,
  user_id uuid NOT NULL,
  task_key text NOT NULL,
  choice_key text CHECK (choice_key IS NULL OR choice_key ~ '^[0-9]$'),
  answer_text text CHECK (answer_text IS NULL OR char_length(answer_text) <= 20000),
  marked boolean NOT NULL DEFAULT false,
  is_correct boolean,
  self_assessment text NOT NULL DEFAULT 'unrated'
    CHECK (self_assessment IN ('unrated', 'correct', 'partial', 'wrong')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (attempt_id, task_key),
  FOREIGN KEY (attempt_id, task_key) REFERENCES public.exam_attempt_tasks(attempt_id, task_key) ON DELETE CASCADE,
  FOREIGN KEY (attempt_id, user_id) REFERENCES public.exam_attempts(id, user_id) ON DELETE CASCADE
);

-- 7. Immutable columns. Only status and finished_at may change, once, from in_progress.
CREATE OR REPLACE FUNCTION public.guard_exam_attempt_update()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NEW.id IS DISTINCT FROM OLD.id
     OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.exam_ref IS DISTINCT FROM OLD.exam_ref
     OR NEW.subject_id IS DISTINCT FROM OLD.subject_id
     OR NEW.exam_title IS DISTINCT FROM OLD.exam_title
     OR NEW.duration_seconds IS DISTINCT FROM OLD.duration_seconds
     OR NEW.extra_seconds IS DISTINCT FROM OLD.extra_seconds
     OR NEW.started_at IS DISTINCT FROM OLD.started_at
     OR NEW.deadline_at IS DISTINCT FROM OLD.deadline_at THEN
    RAISE EXCEPTION 'Exam attempt timing and identity cannot be changed' USING ERRCODE = '42501';
  END IF;
  IF OLD.status <> 'in_progress' AND NEW.status IS DISTINCT FROM OLD.status THEN
    RAISE EXCEPTION 'A finished exam attempt cannot change status' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.guard_exam_attempt_update() FROM PUBLIC;
DROP TRIGGER IF EXISTS guard_exam_attempt_update ON public.exam_attempts;
CREATE TRIGGER guard_exam_attempt_update BEFORE UPDATE ON public.exam_attempts
FOR EACH ROW EXECUTE FUNCTION public.guard_exam_attempt_update();

-- 8. Row level security: owner reads only. Writes happen only through the functions below.
ALTER TABLE public.exam_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_attempt_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_attempt_answers ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exam_attempts, public.exam_attempt_tasks, public.exam_attempt_answers
  FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.exam_attempts, public.exam_attempt_tasks, public.exam_attempt_answers
  TO authenticated;

DROP POLICY IF EXISTS exam_attempts_owner_read ON public.exam_attempts;
CREATE POLICY exam_attempts_owner_read ON public.exam_attempts
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
DROP POLICY IF EXISTS exam_attempt_tasks_owner_read ON public.exam_attempt_tasks;
CREATE POLICY exam_attempt_tasks_owner_read ON public.exam_attempt_tasks
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
DROP POLICY IF EXISTS exam_attempt_answers_owner_read ON public.exam_attempt_answers;
CREATE POLICY exam_attempt_answers_owner_read ON public.exam_attempt_answers
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

-- 9. Finish an attempt. Grades choice tasks against the server-side key.
-- Internal: called only from the functions below.
CREATE OR REPLACE FUNCTION public.finish_exam_attempt(p_attempt_id uuid, p_force boolean DEFAULT false)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  a public.exam_attempts;
BEGIN
  SELECT * INTO a FROM public.exam_attempts WHERE id = p_attempt_id FOR UPDATE;
  IF NOT FOUND OR a.status <> 'in_progress' THEN
    RETURN;
  END IF;
  IF NOT p_force AND now() < a.deadline_at THEN
    RETURN;
  END IF;

  UPDATE public.exam_attempts
     SET status = CASE WHEN now() < a.deadline_at THEN 'submitted' ELSE 'expired' END,
         finished_at = LEAST(now(), a.deadline_at)
   WHERE id = p_attempt_id;

  UPDATE public.exam_attempt_answers ans
     SET is_correct = CASE WHEN ans.choice_key IS NULL THEN NULL
                           ELSE ans.choice_key = k.correct_choice END
    FROM public.exam_attempt_tasks t
    JOIN public.exam_answer_keys k
      ON k.exam_ref = a.exam_ref AND k.task_key = t.task_key
   WHERE ans.attempt_id = p_attempt_id
     AND t.attempt_id = p_attempt_id
     AND t.task_key = ans.task_key
     AND t.answer_kind = 'choice';
END $$;
REVOKE ALL ON FUNCTION public.finish_exam_attempt(uuid, boolean) FROM PUBLIC, anon, authenticated;

-- 10. Start an attempt, or resume the active one. Duration comes from the server.
CREATE OR REPLACE FUNCTION public.start_exam_attempt(
  p_exam_ref text, p_extra_seconds integer, p_tasks jsonb
) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := auth.uid();
  v_subject text;
  v_title text;
  v_minutes integer;
  v_active uuid;
  v_attempt uuid;
  v_now timestamptz := now();
  v_extra integer;
  v_task jsonb;
  v_kind text;
  v_order integer := 0;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  v_extra := COALESCE(p_extra_seconds, 0);
  IF v_extra < 0 OR v_extra > 3600 THEN
    RAISE EXCEPTION 'Ugyldig tilleggstid' USING ERRCODE = '22023';
  END IF;

  IF p_exam_ref ~ '^db:[0-9a-f-]{36}$' THEN
    SELECT e.subject_id, e.title, e.duration_minutes
      INTO v_subject, v_title, v_minutes
      FROM public.exams e WHERE e.id = substring(p_exam_ref FROM 4)::uuid;
  ELSIF p_exam_ref ~ '^bank:[a-z0-9-]{1,60}$' THEN
    SELECT s.subject_id, s.title, s.duration_minutes
      INTO v_subject, v_title, v_minutes
      FROM public.exam_sets s WHERE s.ref = p_exam_ref;
  ELSE
    RAISE EXCEPTION 'Ukjent eksamen' USING ERRCODE = '22023';
  END IF;

  IF v_subject IS NULL THEN
    RAISE EXCEPTION 'Fant ikke eksamenen' USING ERRCODE = 'P0002';
  END IF;
  IF v_minutes IS NULL THEN
    RAISE EXCEPTION 'Varigheten for denne eksamenen er ikke registrert' USING ERRCODE = 'P0001';
  END IF;

  -- Resume the active attempt, or finish it first if its time has run out.
  SELECT id INTO v_active FROM public.exam_attempts
   WHERE user_id = uid AND exam_ref = p_exam_ref AND status = 'in_progress';
  IF v_active IS NOT NULL THEN
    PERFORM public.finish_exam_attempt(v_active, false);
    SELECT id INTO v_active FROM public.exam_attempts
     WHERE user_id = uid AND exam_ref = p_exam_ref AND status = 'in_progress';
    IF v_active IS NOT NULL THEN
      RETURN v_active;
    END IF;
  END IF;

  INSERT INTO public.exam_attempts (
    user_id, exam_ref, subject_id, exam_title, duration_seconds, extra_seconds, started_at, deadline_at
  ) VALUES (
    uid, p_exam_ref, v_subject, v_title, v_minutes * 60, v_extra, v_now,
    v_now + make_interval(secs => v_minutes * 60 + v_extra)
  ) RETURNING id INTO v_attempt;

  -- PDF exams: tasks are the labels stored on the exam and are written by hand, so they are text tasks.
  IF p_exam_ref ~ '^db:' THEN
    FOR v_task IN
      SELECT jsonb_build_object('key', lbl, 'label', lbl)
        FROM public.exams e, unnest(e.relevant_tasks) WITH ORDINALITY AS t(lbl, idx)
       WHERE e.id = substring(p_exam_ref FROM 4)::uuid
       ORDER BY idx
    LOOP
      INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind)
      VALUES (v_attempt, uid, v_task->>'key', v_task->>'label', v_order, 'text');
      v_order := v_order + 1;
    END LOOP;
  ELSE
    -- Bank sets: the client declares each task's kind. A choice task is only accepted when the
    -- server holds its answer key, so a set with incomplete keys cannot be graded misleadingly.
    IF p_tasks IS NULL OR jsonb_typeof(p_tasks) <> 'array' THEN
      RAISE EXCEPTION 'Ugyldig oppgaveliste' USING ERRCODE = '22023';
    END IF;
    FOR v_task IN SELECT value FROM jsonb_array_elements(p_tasks) LOOP
      v_kind := v_task->>'kind';
      IF v_kind IS NULL OR v_kind NOT IN ('choice', 'text') THEN
        RAISE EXCEPTION 'Ugyldig oppgavetype' USING ERRCODE = '22023';
      END IF;
      IF v_kind = 'choice' AND NOT EXISTS (
        SELECT 1 FROM public.exam_answer_keys k
         WHERE k.exam_ref = p_exam_ref AND k.task_key = v_task->>'key'
      ) THEN
        RAISE EXCEPTION 'Fasit mangler for flervalgsoppgaven %', v_task->>'key' USING ERRCODE = 'P0001';
      END IF;
      INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind)
      VALUES (v_attempt, uid, v_task->>'key', v_task->>'label', v_order, v_kind);
      v_order := v_order + 1;
    END LOOP;
  END IF;

  IF v_order = 0 THEN
    RAISE EXCEPTION 'Eksamenen har ingen oppgaver' USING ERRCODE = 'P0001';
  END IF;
  RETURN v_attempt;
END $$;
REVOKE ALL ON FUNCTION public.start_exam_attempt(text, integer, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_exam_attempt(text, integer, jsonb) TO authenticated;

-- 11. Save one task's answer state. The client sends the full state for the task.
CREATE OR REPLACE FUNCTION public.save_exam_answer(
  p_attempt_id uuid, p_task_key text, p_choice_key text, p_answer_text text, p_marked boolean
) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := auth.uid();
  a public.exam_attempts;
  v_kind text;
  v_status text;
  v_now timestamptz := now();
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO a FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;

  -- A late save is rejected without an error, so the expiry itself is kept.
  IF a.status <> 'in_progress' OR v_now >= a.deadline_at THEN
    PERFORM public.finish_exam_attempt(p_attempt_id, false);
    SELECT status INTO v_status FROM public.exam_attempts WHERE id = p_attempt_id;
    RETURN jsonb_build_object('ok', false, 'status', v_status);
  END IF;

  SELECT t.answer_kind INTO v_kind FROM public.exam_attempt_tasks t
   WHERE t.attempt_id = p_attempt_id AND t.task_key = p_task_key;
  IF v_kind IS NULL THEN
    RAISE EXCEPTION 'Ukjent oppgave' USING ERRCODE = '22023';
  END IF;

  IF v_kind = 'choice' THEN
    IF p_choice_key IS NOT NULL AND p_choice_key !~ '^[0-9]$' THEN
      RAISE EXCEPTION 'Ugyldig svar' USING ERRCODE = '22023';
    END IF;
    INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key, answer_text, marked, updated_at)
    VALUES (p_attempt_id, uid, p_task_key, p_choice_key, NULL, COALESCE(p_marked, false), v_now)
    ON CONFLICT (attempt_id, task_key) DO UPDATE
      SET choice_key = EXCLUDED.choice_key, answer_text = NULL,
          marked = EXCLUDED.marked, updated_at = EXCLUDED.updated_at;
  ELSE
    IF p_answer_text IS NOT NULL AND char_length(p_answer_text) > 20000 THEN
      RAISE EXCEPTION 'Svaret er for langt' USING ERRCODE = '22001';
    END IF;
    INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key, answer_text, marked, updated_at)
    VALUES (p_attempt_id, uid, p_task_key, NULL, p_answer_text, COALESCE(p_marked, false), v_now)
    ON CONFLICT (attempt_id, task_key) DO UPDATE
      SET choice_key = NULL, answer_text = EXCLUDED.answer_text,
          marked = EXCLUDED.marked, updated_at = EXCLUDED.updated_at;
  END IF;
  RETURN jsonb_build_object('ok', true, 'savedAt', v_now);
END $$;
REVOKE ALL ON FUNCTION public.save_exam_answer(uuid, text, text, text, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_exam_answer(uuid, text, text, text, boolean) TO authenticated;

-- 12. Submit manually. Late submissions are recorded as expired at the deadline.
CREATE OR REPLACE FUNCTION public.submit_exam_attempt(p_attempt_id uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := auth.uid();
  v_status text;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid) THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;
  PERFORM public.finish_exam_attempt(p_attempt_id, true);
  SELECT status INTO v_status FROM public.exam_attempts WHERE id = p_attempt_id;
  RETURN v_status;
END $$;
REVOKE ALL ON FUNCTION public.submit_exam_attempt(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_exam_attempt(uuid) TO authenticated;

-- 13. Self-assessment. Only after the attempt is finished.
CREATE OR REPLACE FUNCTION public.set_exam_self_assessment(
  p_attempt_id uuid, p_task_key text, p_value text
) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := auth.uid();
  v_status text;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF p_value NOT IN ('unrated', 'correct', 'partial', 'wrong') THEN
    RAISE EXCEPTION 'Ugyldig egenvurdering' USING ERRCODE = '22023';
  END IF;
  SELECT status INTO v_status FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;
  IF v_status = 'in_progress' THEN
    RAISE EXCEPTION 'Egenvurdering er først tilgjengelig etter innlevering' USING ERRCODE = 'P0001';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.exam_attempt_tasks
                  WHERE attempt_id = p_attempt_id AND task_key = p_task_key) THEN
    RAISE EXCEPTION 'Ukjent oppgave' USING ERRCODE = '22023';
  END IF;
  INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, self_assessment)
  VALUES (p_attempt_id, uid, p_task_key, p_value)
  ON CONFLICT (attempt_id, task_key) DO UPDATE
    SET self_assessment = EXCLUDED.self_assessment, updated_at = now();
END $$;
REVOKE ALL ON FUNCTION public.set_exam_self_assessment(uuid, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_exam_self_assessment(uuid, text, text) TO authenticated;

-- 14. Read one attempt. The correct choice is included only after the attempt is finished.
CREATE OR REPLACE FUNCTION public.get_exam_attempt(p_attempt_id uuid)
RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := auth.uid();
  a public.exam_attempts;
  v_result jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid) THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;
  -- An attempt whose time has run out is finished here, so the stored status is correct.
  PERFORM public.finish_exam_attempt(p_attempt_id, false);
  SELECT * INTO a FROM public.exam_attempts WHERE id = p_attempt_id;
  SELECT jsonb_build_object(
    'id', a.id,
    'examRef', a.exam_ref,
    'subjectId', a.subject_id,
    'examTitle', a.exam_title,
    'durationSeconds', a.duration_seconds,
    'extraSeconds', a.extra_seconds,
    'startedAt', a.started_at,
    'deadlineAt', a.deadline_at,
    'status', a.status,
    'finishedAt', a.finished_at,
    'serverNow', now(),
    'tasks', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'key', t.task_key,
        'label', t.label,
        'order', t.sort_order,
        'kind', t.answer_kind,
        'correctChoice', CASE WHEN a.status <> 'in_progress' THEN k.correct_choice END,
        'choiceKey', ans.choice_key,
        'answerText', ans.answer_text,
        'marked', COALESCE(ans.marked, false),
        'isCorrect', ans.is_correct,
        'selfAssessment', COALESCE(ans.self_assessment, 'unrated')
      ) ORDER BY t.sort_order)
      FROM public.exam_attempt_tasks t
      LEFT JOIN public.exam_attempt_answers ans
        ON ans.attempt_id = t.attempt_id AND ans.task_key = t.task_key
      LEFT JOIN public.exam_answer_keys k
        ON k.exam_ref = a.exam_ref AND k.task_key = t.task_key
      WHERE t.attempt_id = a.id
    ), '[]'::jsonb)
  ) INTO v_result;
  RETURN v_result;
END $$;
REVOKE ALL ON FUNCTION public.get_exam_attempt(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_exam_attempt(uuid) TO authenticated;

-- 15. List attempts for a subject, newest first. Finishes expired attempts first.
CREATE OR REPLACE FUNCTION public.list_exam_attempts(p_subject_id text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := auth.uid();
  r record;
  v_result jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  FOR r IN SELECT id FROM public.exam_attempts
            WHERE user_id = uid AND subject_id = p_subject_id AND status = 'in_progress' LOOP
    PERFORM public.finish_exam_attempt(r.id, false);
  END LOOP;

  SELECT COALESCE(jsonb_agg(row_to_json(x)::jsonb ORDER BY x."startedAt" DESC), '[]'::jsonb)
    INTO v_result
    FROM (
      SELECT a.id, a.exam_ref AS "examRef", a.exam_title AS "examTitle", a.status,
             a.started_at AS "startedAt", a.finished_at AS "finishedAt",
             a.duration_seconds AS "durationSeconds", a.extra_seconds AS "extraSeconds",
             (SELECT count(*) FROM public.exam_attempt_tasks t WHERE t.attempt_id = a.id) AS "taskCount",
             (SELECT count(*) FROM public.exam_attempt_tasks t
               WHERE t.attempt_id = a.id AND t.answer_kind = 'choice') AS "choiceCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id AND ans.is_correct) AS "correctCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id
                 AND (ans.choice_key IS NOT NULL OR ans.answer_text IS NOT NULL)) AS "answeredCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id AND ans.self_assessment <> 'unrated') AS "assessedCount"
        FROM public.exam_attempts a
       WHERE a.user_id = uid AND a.subject_id = p_subject_id
    ) x;
  RETURN v_result;
END $$;
REVOKE ALL ON FUNCTION public.list_exam_attempts(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_exam_attempts(text) TO authenticated;

-- 16. Deletion targets: attempts, tasks and answers are personal data.
CREATE OR REPLACE FUNCTION public.account_deletion_targets()
RETURNS TABLE(table_name text, owner_column text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 VALUES ('favorites','user_id'), ('progress','user_id'),
        ('book_progress','user_id'), ('book_task_progress','user_id'),
        ('exam_task_progress','user_id'), ('semester_subjects','user_id'),
        ('practice_sessions','user_id'), ('practice_active_sessions','user_id'),
        ('flashcard_progress','user_id'), ('exam_bank_progress','user_id'),
        ('exam_attempts','user_id'), ('exam_attempt_tasks','user_id'),
        ('exam_attempt_answers','user_id'),
        ('profiles','id')
 UNION ALL
 SELECT 'calendar_events','user_id' WHERE EXISTS (
   SELECT 1 FROM pg_catalog.pg_attribute
   WHERE attrelid = pg_catalog.to_regclass('public.calendar_events')
     AND attname = 'user_id' AND NOT attisdropped
 );
$$;
REVOKE ALL ON FUNCTION public.account_deletion_targets() FROM PUBLIC, anon, authenticated;

-- 17. Verified data. TDT4120 Kontinuasjonseksamen 2026 (oppgavesettet 3. august 2026, 09:00–13:00).
INSERT INTO public.exam_sets (ref, subject_id, title, duration_minutes) VALUES
  ('bank:2026-8', 'tdt4120', 'Kontinuasjonseksamen 2026', 240)
ON CONFLICT (ref) DO NOTHING;

-- Correct choice index (0-based, in data order) for each multiple-choice card of that set.
INSERT INTO public.exam_answer_keys (exam_ref, task_key, correct_choice) VALUES
  ('bank:2026-8', 'e26a-1', '0'),  ('bank:2026-8', 'e26a-2', '1'),
  ('bank:2026-8', 'e26a-3', '0'),  ('bank:2026-8', 'e26a-4', '1'),
  ('bank:2026-8', 'e26a-5', '0'),  ('bank:2026-8', 'e26a-6', '1'),
  ('bank:2026-8', 'e26a-7', '2'),  ('bank:2026-8', 'e26a-8', '0'),
  ('bank:2026-8', 'e26a-9', '0'),  ('bank:2026-8', 'e26a-10', '0'),
  ('bank:2026-8', 'e26a-11', '0'), ('bank:2026-8', 'e26a-12', '0'),
  ('bank:2026-8', 'e26a-13', '1'), ('bank:2026-8', 'e26a-14', '1'),
  ('bank:2026-8', 'e26a-15', '0'), ('bank:2026-8', 'e26a-16', '0'),
  ('bank:2026-8', 'e26a-17', '0'), ('bank:2026-8', 'e26a-18', '0'),
  ('bank:2026-8', 'e26a-19', '0'), ('bank:2026-8', 'e26a-20', '0')
ON CONFLICT (exam_ref, task_key) DO NOTHING;

COMMIT;
