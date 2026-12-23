-- Stored exam sets with mixed answers: several answer fields per task, points per field, automatic grading of
-- choices and short answers, and code answers that the student assesses against criteria. Made for programming
-- courses, but no course is named here. References look like «set:<name>», next to «bank:» and «db:».
--
-- The task text, answer keys and solutions are stored in the database only. No row is added by this file, and no
-- existing row is changed. Bank sets and PDF exams behave as before.
--
-- Undo: delete attempts and sets with a «set:» reference, restore the five replaced functions, the policy and the four
-- constraints from the baseline, and drop the two tables, the three new functions and the added columns.
BEGIN;

-- ---------------------------------------------------------------- Sets, tasks and fields

ALTER TABLE public.exam_sets
  ADD COLUMN year integer CHECK (year BETWEEN 1990 AND 2100),
  ADD COLUMN session text CHECK (char_length(session) BETWEEN 1 AND 40),
  -- Who wrote the set: a university (an exam that was held) or Teorem.
  ADD COLUMN origin text CHECK (origin IN ('university', 'teorem')),
  -- Text that several tasks share, for example the data that all code tasks use: [{key, title, blocks}].
  ADD COLUMN sections jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(sections) = 'array'),
  DROP CONSTRAINT exam_sets_ref_check,
  ADD CONSTRAINT exam_sets_ref_check CHECK (ref ~ '^(bank|set):[a-z0-9-]{1,60}$'),
  ADD CONSTRAINT exam_sets_stored_details CHECK (ref NOT LIKE 'set:%' OR (year IS NOT NULL AND origin IS NOT NULL));

CREATE TABLE public.exam_set_tasks (
  exam_ref text NOT NULL REFERENCES public.exam_sets (ref) ON DELETE CASCADE,
  task_key text NOT NULL CHECK (task_key ~ '^[a-z0-9-]{1,60}$'),
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  label text NOT NULL CHECK (char_length(label) BETWEEN 1 AND 60),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  section text CHECK (char_length(section) BETWEEN 1 AND 60),
  content jsonb NOT NULL CHECK (jsonb_typeof(content) = 'object'),
  solution jsonb NOT NULL CHECK (jsonb_typeof(solution) = 'object'),
  PRIMARY KEY (exam_ref, task_key),
  UNIQUE (exam_ref, sort_order)
);

CREATE TABLE public.exam_set_fields (
  exam_ref text NOT NULL,
  field_key text NOT NULL CHECK (field_key ~ '^[a-z0-9-]{1,80}$'),
  task_key text NOT NULL,
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  -- choice: one of the options. short: a short text with accepted answers. code: assessed by the student.
  kind text NOT NULL CHECK (kind IN ('choice', 'short', 'code')),
  points numeric(6, 3) NOT NULL CHECK (points > 0),
  option_count smallint CHECK (option_count BETWEEN 2 AND 60),
  -- choice: the numbers of the right options. short: the accepted texts.
  accepted text[] NOT NULL DEFAULT '{}',
  -- code: [{text, points}]. The points add up to the points of the field.
  criteria jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(criteria) = 'array'),
  PRIMARY KEY (exam_ref, field_key),
  UNIQUE (exam_ref, task_key, sort_order),
  FOREIGN KEY (exam_ref, task_key) REFERENCES public.exam_set_tasks (exam_ref, task_key) ON DELETE CASCADE,
  CHECK ((kind = 'choice') = (option_count IS NOT NULL)),
  CHECK ((kind = 'code') = (cardinality(accepted) = 0)),
  CHECK ((kind = 'code') = (jsonb_array_length(criteria) > 0))
);

-- Content, keys and solutions are read through the functions below, never directly.
ALTER TABLE public.exam_set_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_set_fields ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exam_set_tasks, public.exam_set_fields FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.exam_set_tasks, public.exam_set_fields TO service_role;

-- A stored set follows the switch for exams, as PDF exams do. Bank sets still follow the exam bank.
DROP POLICY exam_sets_read ON public.exam_sets;
CREATE POLICY exam_sets_read ON public.exam_sets FOR SELECT TO authenticated
  USING (study_access.can_read_exam_ref(subject_id, ref));

-- ---------------------------------------------------------------- Attempts

ALTER TABLE public.exam_attempts
  DROP CONSTRAINT exam_attempts_exam_ref_check,
  ADD CONSTRAINT exam_attempts_exam_ref_check CHECK (exam_ref ~ '^((bank|set):[a-z0-9-]{1,60}|db:[0-9a-f-]{36})$');

-- One row per answer field. group_key is the task the field belongs to. The points are kept as they were at the start.
ALTER TABLE public.exam_attempt_tasks
  ADD COLUMN group_key text CHECK (char_length(group_key) BETWEEN 1 AND 60),
  ADD COLUMN points numeric(6, 3) CHECK (points > 0),
  DROP CONSTRAINT exam_attempt_tasks_answer_kind_check,
  ADD CONSTRAINT exam_attempt_tasks_answer_kind_check CHECK (answer_kind IN ('choice', 'text', 'short', 'code'));

ALTER TABLE public.exam_attempt_answers
  ADD COLUMN awarded numeric(6, 3) CHECK (awarded >= 0),
  ADD COLUMN criteria_met smallint[],
  DROP CONSTRAINT exam_attempt_answers_choice_key_check,
  ADD CONSTRAINT exam_attempt_answers_choice_key_check CHECK (choice_key ~ '^[0-9]{1,2}$');

-- ---------------------------------------------------------------- Reading a set

-- The tasks without keys, criteria and solutions.
CREATE FUNCTION public.get_exam_set(p_exam_ref text) RETURNS jsonb
  LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE
  s public.exam_sets;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO s FROM public.exam_sets WHERE ref = p_exam_ref AND ref LIKE 'set:%';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Fant ikke eksamenen' USING ERRCODE = 'P0002';
  END IF;
  IF NOT study_access.can_read_exam_ref(s.subject_id, s.ref) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  RETURN jsonb_build_object(
    'ref', s.ref, 'subjectId', s.subject_id, 'title', s.title, 'durationMinutes', s.duration_minutes,
    'origin', s.origin, 'sections', s.sections,
    'tasks', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'key', t.task_key, 'label', t.label, 'title', t.title, 'section', t.section, 'content', t.content,
        'fields', (SELECT jsonb_agg(jsonb_build_object('key', f.field_key, 'kind', f.kind, 'points', f.points) ORDER BY f.sort_order)
                     FROM public.exam_set_fields f WHERE f.exam_ref = t.exam_ref AND f.task_key = t.task_key)
      ) ORDER BY t.sort_order)
      FROM public.exam_set_tasks t WHERE t.exam_ref = s.ref
    ), '[]'::jsonb));
END $$;

-- Keys, criteria and solution for one task. The caller must have a finished attempt at the set and none in progress,
-- so a direct call gives nothing before the exam is handed in. An attempt whose time has run out counts as finished.
CREATE FUNCTION public.get_exam_set_solution(p_exam_ref text, p_task_key text) RETURNS jsonb
  LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE
  uid uuid := auth.uid();
  v_subject text;
  v_result jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  SELECT subject_id INTO v_subject FROM public.exam_sets WHERE ref = p_exam_ref AND ref LIKE 'set:%';
  IF v_subject IS NULL THEN
    RAISE EXCEPTION 'Fant ikke eksamenen' USING ERRCODE = 'P0002';
  END IF;
  IF NOT study_access.can_read_exam_ref(v_subject, p_exam_ref) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  IF NOT COALESCE((SELECT bool_and(status <> 'in_progress' OR now() >= deadline_at) FROM public.exam_attempts
                    WHERE user_id = uid AND exam_ref = p_exam_ref), false) THEN
    RAISE EXCEPTION 'Løsningsforslaget vises først etter innlevering' USING ERRCODE = '42501';
  END IF;
  SELECT jsonb_build_object(
    'solution', t.solution,
    'fields', (SELECT jsonb_object_agg(f.field_key, jsonb_build_object('accepted', to_jsonb(f.accepted), 'criteria', f.criteria))
                 FROM public.exam_set_fields f WHERE f.exam_ref = t.exam_ref AND f.task_key = t.task_key)
  ) INTO v_result
    FROM public.exam_set_tasks t WHERE t.exam_ref = p_exam_ref AND t.task_key = p_task_key;
  IF v_result IS NULL THEN
    RAISE EXCEPTION 'Fant ikke løsningsforslaget' USING ERRCODE = 'P0002';
  END IF;
  RETURN v_result;
END $$;

-- The student ticks the criteria that the code meets. The server adds up the points. NULL removes the assessment.
CREATE FUNCTION public.set_exam_criteria(p_attempt_id uuid, p_task_key text, p_met integer[]) RETURNS numeric
  LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE
  uid uuid := auth.uid();
  a public.exam_attempts;
  v_criteria jsonb;
  v_met smallint[];
  v_points numeric;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_exam_attempt(p_attempt_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO a FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;
  IF a.status = 'in_progress' THEN
    RAISE EXCEPTION 'Egenvurdering er først tilgjengelig etter innlevering' USING ERRCODE = 'P0001';
  END IF;
  SELECT f.criteria INTO v_criteria
    FROM public.exam_attempt_tasks t
    JOIN public.exam_set_fields f ON f.exam_ref = a.exam_ref AND f.field_key = t.task_key
   WHERE t.attempt_id = p_attempt_id AND t.task_key = p_task_key AND t.answer_kind = 'code';
  IF v_criteria IS NULL THEN
    RAISE EXCEPTION 'Ukjent oppgave' USING ERRCODE = '22023';
  END IF;
  IF EXISTS (SELECT 1 FROM unnest(p_met) AS i WHERE i IS NULL OR i < 0 OR i >= jsonb_array_length(v_criteria)) THEN
    RAISE EXCEPTION 'Ugyldig egenvurdering' USING ERRCODE = '22023';
  END IF;
  IF p_met IS NOT NULL THEN
    v_met := ARRAY(SELECT DISTINCT i::smallint FROM unnest(p_met) AS i ORDER BY 1);
    SELECT COALESCE(sum((v_criteria->(i::integer)->>'points')::numeric), 0) INTO v_points FROM unnest(v_met) AS i;
  END IF;
  INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, self_assessment, criteria_met, awarded)
  VALUES (p_attempt_id, uid, p_task_key,
          CASE WHEN p_met IS NULL THEN 'unrated' WHEN cardinality(v_met) = 0 THEN 'wrong'
               WHEN cardinality(v_met) = jsonb_array_length(v_criteria) THEN 'correct' ELSE 'partial' END,
          v_met, v_points)
  ON CONFLICT (attempt_id, task_key) DO UPDATE
    SET self_assessment = EXCLUDED.self_assessment, criteria_met = EXCLUDED.criteria_met,
        awarded = EXCLUDED.awarded, updated_at = now();
  RETURN v_points;
END $$;

REVOKE ALL ON FUNCTION public.get_exam_set(text), public.get_exam_set_solution(text, text),
  public.set_exam_criteria(uuid, text, integer[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_exam_set(text), public.get_exam_set_solution(text, text),
  public.set_exam_criteria(uuid, text, integer[]) TO authenticated, service_role;

-- ---------------------------------------------------------------- The existing functions, extended

-- Unchanged for bank sets and PDF exams. New: the «set:» parts, and points in the answers.
CREATE OR REPLACE FUNCTION "public"."start_exam_attempt"("p_exam_ref" "text", "p_extra_seconds" integer, "p_tasks" "jsonb") RETURNS "uuid"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $_$
DECLARE
  uid uuid := auth.uid();
  v_subject text;
  v_title text;
  v_minutes integer;
  v_active uuid;
  v_attempt uuid;
  v_now timestamptz := now();
  v_extra integer;
  v_card record;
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
  ELSIF p_exam_ref ~ '^(bank|set):[a-z0-9-]{1,60}$' THEN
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

  IF NOT study_access.can_read_exam_ref(v_subject, p_exam_ref) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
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

  IF p_tasks IS NOT NULL AND jsonb_typeof(p_tasks) <> 'array' THEN
    RAISE EXCEPTION 'Ugyldig oppgaveliste' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.exam_attempts (
    user_id, exam_ref, subject_id, exam_title, duration_seconds, extra_seconds, started_at, deadline_at
  ) VALUES (
    uid, p_exam_ref, v_subject, v_title, v_minutes * 60, v_extra, v_now,
    v_now + make_interval(secs => v_minutes * 60 + v_extra)
  ) RETURNING id INTO v_attempt;

  IF p_exam_ref ~ '^db:' THEN
    -- PDF exams: the tasks are the labels stored on the exam row. A list from the client is refused.
    IF p_tasks IS NOT NULL AND jsonb_array_length(p_tasks) > 0 THEN
      RAISE EXCEPTION 'Oppgavelisten følger eksamenen' USING ERRCODE = '22023';
    END IF;
    FOR v_card IN
      SELECT lbl AS key, lbl AS label, idx
        FROM public.exams e, unnest(e.relevant_tasks) WITH ORDINALITY AS t(lbl, idx)
       WHERE e.id = substring(p_exam_ref FROM 4)::uuid
       ORDER BY idx
    LOOP
      INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind)
      VALUES (v_attempt, uid, v_card.key, v_card.label, v_order, 'text');
      v_order := v_order + 1;
    END LOOP;
  ELSIF p_exam_ref ~ '^set:' THEN
    -- Stored sets: tasks, fields and points are in the database. A list from the client is refused.
    IF p_tasks IS NOT NULL AND jsonb_array_length(p_tasks) > 0 THEN
      RAISE EXCEPTION 'Oppgavelisten følger eksamenen' USING ERRCODE = '22023';
    END IF;
    FOR v_card IN
      SELECT f.field_key, f.task_key, t.label, f.kind, f.points
        FROM public.exam_set_fields f
        JOIN public.exam_set_tasks t ON t.exam_ref = f.exam_ref AND t.task_key = f.task_key
       WHERE f.exam_ref = p_exam_ref
       ORDER BY t.sort_order, f.sort_order
    LOOP
      INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind, group_key, points)
      VALUES (v_attempt, uid, v_card.field_key, v_card.label, v_order, v_card.kind, v_card.task_key, v_card.points);
      v_order := v_order + 1;
    END LOOP;
  ELSE
    -- Bank sets: the registered list is the only list. Every card once, as a choice task, no others.
    IF p_tasks IS NULL THEN
      RAISE EXCEPTION 'Ugyldig oppgaveliste' USING ERRCODE = '22023';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.exam_bank_set_cards WHERE exam_ref = p_exam_ref) THEN
      RAISE EXCEPTION 'Eksamenssettet har ingen registrert oppgaveliste' USING ERRCODE = 'P0001';
    END IF;
    IF EXISTS (
      SELECT 1 FROM public.exam_bank_set_cards s JOIN public.exam_bank_keys k ON k.card_id = s.card_id
       WHERE s.exam_ref = p_exam_ref AND cardinality(k.correct_choices) <> 1
    ) THEN
      RAISE EXCEPTION 'Fasit mangler, eller flere riktige svar, for en oppgave i eksamenssettet' USING ERRCODE = 'P0001';
    END IF;
    IF jsonb_array_length(p_tasks) <> (SELECT count(*) FROM public.exam_bank_set_cards WHERE exam_ref = p_exam_ref) THEN
      RAISE EXCEPTION 'Oppgavelisten passer ikke til eksamenssettet' USING ERRCODE = '22023';
    END IF;
    IF EXISTS (
      SELECT 1 FROM jsonb_array_elements(p_tasks) AS j(value)
       WHERE jsonb_typeof(j.value) <> 'object'
          OR j.value->>'kind' IS DISTINCT FROM 'choice'
          OR j.value->>'key' IS NULL
    ) THEN
      RAISE EXCEPTION 'Ugyldig oppgavetype' USING ERRCODE = '22023';
    END IF;
    IF EXISTS (
      SELECT 1 FROM jsonb_array_elements(p_tasks) AS j(value)
       WHERE NOT EXISTS (
         SELECT 1 FROM public.exam_bank_set_cards s
          WHERE s.exam_ref = p_exam_ref AND s.card_id = j.value->>'key')
    ) THEN
      RAISE EXCEPTION 'Oppgaven hører ikke til eksamenssettet' USING ERRCODE = '22023';
    END IF;
    IF (SELECT count(DISTINCT j.value->>'key') FROM jsonb_array_elements(p_tasks) AS j(value))
       <> jsonb_array_length(p_tasks) THEN
      RAISE EXCEPTION 'Oppgaver finnes flere ganger i listen' USING ERRCODE = '22023';
    END IF;
    -- Label and order come from the server, not from the client's list.
    FOR v_card IN
      SELECT s.card_id, s.label, s.sort_order FROM public.exam_bank_set_cards s
       WHERE s.exam_ref = p_exam_ref ORDER BY s.sort_order
    LOOP
      INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind)
      VALUES (v_attempt, uid, v_card.card_id, v_card.label, v_card.sort_order, 'choice');
      v_order := v_order + 1;
    END LOOP;
  END IF;

  IF v_order = 0 THEN
    RAISE EXCEPTION 'Eksamenen har ingen oppgaver' USING ERRCODE = 'P0001';
  END IF;
  RETURN v_attempt;
END $_$;

CREATE OR REPLACE FUNCTION "public"."save_exam_answer"("p_attempt_id" "uuid", "p_task_key" "text", "p_choice_key" "text", "p_answer_text" "text", "p_marked" boolean) RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $_$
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
  IF NOT study_access.can_read_exam_attempt(p_attempt_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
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
    IF p_choice_key IS NOT NULL AND (
         p_choice_key !~ '^[0-9]{1,2}$'
         OR NOT CASE WHEN a.exam_ref LIKE 'set:%' THEN EXISTS (
              SELECT 1 FROM public.exam_set_fields f
               WHERE f.exam_ref = a.exam_ref AND f.field_key = p_task_key
                 AND p_choice_key = (p_choice_key::integer)::text AND p_choice_key::integer < f.option_count)
            ELSE EXISTS (
              SELECT 1 FROM public.exam_bank_keys k
               WHERE k.card_id = p_task_key AND p_choice_key = (p_choice_key::integer)::text
                 AND p_choice_key::integer < k.option_count) END
       ) THEN
      RAISE EXCEPTION 'Ugyldig svar' USING ERRCODE = '22023';
    END IF;
    INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key, answer_text, marked, updated_at)
    VALUES (p_attempt_id, uid, p_task_key, p_choice_key, NULL, COALESCE(p_marked, false), v_now)
    ON CONFLICT (attempt_id, task_key) DO UPDATE
      SET choice_key = EXCLUDED.choice_key, answer_text = NULL,
          marked = EXCLUDED.marked, updated_at = EXCLUDED.updated_at;
  ELSE
    IF char_length(p_answer_text) > 20000 OR (v_kind = 'short' AND char_length(p_answer_text) > 500) THEN
      RAISE EXCEPTION 'Svaret er for langt' USING ERRCODE = '22001';
    END IF;
    INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key, answer_text, marked, updated_at)
    VALUES (p_attempt_id, uid, p_task_key, NULL, p_answer_text, COALESCE(p_marked, false), v_now)
    ON CONFLICT (attempt_id, task_key) DO UPDATE
      SET choice_key = NULL, answer_text = EXCLUDED.answer_text,
          marked = EXCLUDED.marked, updated_at = EXCLUDED.updated_at;
  END IF;
  RETURN jsonb_build_object('ok', true, 'savedAt', v_now);
END $_$;

CREATE OR REPLACE FUNCTION "public"."finish_exam_attempt"("p_attempt_id" "uuid", "p_force" boolean DEFAULT false) RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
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
                           ELSE ans.choice_key = k.correct_choices[1]::text END
    FROM public.exam_attempt_tasks t
    JOIN public.exam_bank_keys k
      ON k.card_id = t.task_key AND cardinality(k.correct_choices) = 1
   WHERE ans.attempt_id = p_attempt_id
     AND t.attempt_id = p_attempt_id
     AND t.task_key = ans.task_key
     AND t.answer_kind = 'choice'
     AND a.exam_ref LIKE 'bank:%';

  -- Stored sets: every automatically graded field gives its points on its own. Spaces do not count in short answers.
  UPDATE public.exam_attempt_answers ans
     SET is_correct = r.correct,
         awarded = CASE WHEN r.correct THEN r.points ELSE 0 END
    FROM (
      SELECT f.field_key, t.points,
             CASE f.kind
               WHEN 'choice' THEN x.choice_key = ANY (f.accepted)
               ELSE regexp_replace(x.answer_text, '\s', '', 'g') IN (SELECT regexp_replace(v, '\s', '', 'g') FROM unnest(f.accepted) AS v)
             END AS correct
        FROM public.exam_attempt_answers x
        JOIN public.exam_attempt_tasks t ON t.attempt_id = x.attempt_id AND t.task_key = x.task_key
        JOIN public.exam_set_fields f ON f.exam_ref = a.exam_ref AND f.field_key = x.task_key
       WHERE x.attempt_id = p_attempt_id AND f.kind IN ('choice', 'short')
         AND (x.choice_key IS NOT NULL OR btrim(x.answer_text) <> '')
    ) AS r
   WHERE ans.attempt_id = p_attempt_id AND ans.task_key = r.field_key AND a.exam_ref LIKE 'set:%';
END $$;

CREATE OR REPLACE FUNCTION "public"."get_exam_attempt"("p_attempt_id" "uuid") RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  a public.exam_attempts;
  v_result jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_exam_attempt(p_attempt_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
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
        'correctChoice', CASE WHEN a.status <> 'in_progress' AND cardinality(k.correct_choices) = 1
                              THEN k.correct_choices[1]::text END,
        'choiceKey', ans.choice_key,
        'answerText', ans.answer_text,
        'marked', COALESCE(ans.marked, false),
        'isCorrect', ans.is_correct,
        'selfAssessment', COALESCE(ans.self_assessment, 'unrated'),
        'group', t.group_key,
        'points', t.points,
        'awarded', ans.awarded,
        'criteriaMet', ans.criteria_met
      ) ORDER BY t.sort_order)
      FROM public.exam_attempt_tasks t
      LEFT JOIN public.exam_attempt_answers ans
        ON ans.attempt_id = t.attempt_id AND ans.task_key = t.task_key
      LEFT JOIN public.exam_bank_keys k
        ON a.exam_ref LIKE 'bank:%' AND k.card_id = t.task_key
      WHERE t.attempt_id = a.id
    ), '[]'::jsonb)
  ) INTO v_result;
  RETURN v_result;
END $$;

CREATE OR REPLACE FUNCTION "public"."list_exam_attempts"("p_subject_id" "text") RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  r record;
  v_result jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_subject(p_subject_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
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
             (SELECT count(DISTINCT COALESCE(t.group_key, t.task_key)) FROM public.exam_attempt_tasks t
               WHERE t.attempt_id = a.id) AS "taskCount",
             (SELECT sum(t.points) FROM public.exam_attempt_tasks t WHERE t.attempt_id = a.id) AS "maxPoints",
             (SELECT COALESCE(sum(ans.awarded), 0) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id) AS "awardedPoints",
             (SELECT count(*) FROM public.exam_attempt_tasks t
               WHERE t.attempt_id = a.id AND t.answer_kind = 'code') AS "codeCount",
             (SELECT count(*) FROM public.exam_attempt_tasks t
               WHERE t.attempt_id = a.id AND t.answer_kind = 'choice') AS "choiceCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id AND ans.is_correct) AS "correctCount",
             -- A task with several fields counts as answered when every field has an answer.
             (SELECT count(*) FROM (
                SELECT 1 FROM public.exam_attempt_tasks t
                  LEFT JOIN public.exam_attempt_answers ans ON ans.attempt_id = t.attempt_id AND ans.task_key = t.task_key
                 WHERE t.attempt_id = a.id
                 GROUP BY COALESCE(t.group_key, t.task_key)
                HAVING bool_and(ans.choice_key IS NOT NULL OR ans.answer_text IS NOT NULL)) AS answered) AS "answeredCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id AND ans.self_assessment <> 'unrated') AS "assessedCount"
        FROM public.exam_attempts a
       WHERE a.user_id = uid AND a.subject_id = p_subject_id
    ) x;
  RETURN v_result;
END $$;

COMMIT;
