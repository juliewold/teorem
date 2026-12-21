-- Course content reads follow the publication model, not sign-in alone.
--
-- Before: every signed-in user could SELECT notes, note folders, flashcards, exams, exam sets,
-- PDFs, videos, books, study plans and upcoming exams of any subject, including unpublished ones.
-- After: rows follow the same rules as Storage (20261229):
--   subject-level: notes, note_folders, upcoming_exams, concept_suggestions (through notes)
--     notes are shown on curriculum and concept pages, so they follow the subject, not the feature;
--   feature-level 'exams': exams, exam_task_notes (through exams);  'exam_bank': exam_sets
--   feature-level 'pdfs', 'flashcards', 'videos', 'study': the matching table rows
--     (books, book chapters and tasks and study plans use 'study')
-- Admins read everything. Writes are unchanged.
--
-- Exam attempts: start, get, save answer and self-assessment require the feature of the exam reference ('exams' for PDF exams, 'exam_bank' for bank sets). Listing attempts requires the subject. Submitting and
-- finishing an attempt stay open so a student can always close their own attempt. The exam bank RPCs (get_exam_bank_solution, check_exam_bank_answer) are
-- Exam bank cards: each card has an explicit subject row (exam_bank_card_subjects, from the subject registry).
-- check_exam_bank_answer and get_exam_bank_solution require the card's exam_bank feature.

BEGIN;

-- Shared publication model for course content. A subject is readable when it is published; a feature
-- is readable when the subject is published and the feature row is published. Admins read everything.
-- SECURITY DEFINER: the caller's RLS on subject_publications is not needed for the check.
CREATE OR REPLACE FUNCTION study_access.can_read_subject(p_subject_id text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT auth.uid() IS NOT NULL
    AND NOT coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false)
    AND (
      public.can_manage_note_folders()
      OR EXISTS (
        SELECT 1 FROM public.subject_publications AS s
        WHERE s.subject_id = p_subject_id AND s.is_published
      )
    )
$$;

CREATE OR REPLACE FUNCTION study_access.can_read_feature(p_subject_id text, p_feature_id text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT study_access.can_read_subject(p_subject_id)
    AND (
      public.can_manage_note_folders()
      OR EXISTS (
        SELECT 1 FROM public.subject_feature_publications AS f
        WHERE f.subject_id = p_subject_id AND f.feature_id = p_feature_id AND f.is_published
      )
    )
$$;

-- Exam references: 'bank:<slug>' belongs to the exam bank feature, 'db:<uuid>' to the exams feature.
CREATE OR REPLACE FUNCTION study_access.can_read_exam_ref(p_subject_id text, p_exam_ref text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT study_access.can_read_feature(
    p_subject_id,
    CASE WHEN p_exam_ref LIKE 'bank:%' THEN 'exam_bank' ELSE 'exams' END
  )
$$;

-- Exam attempts: read the attempt row as the definer, then apply the exam reference rule.
CREATE OR REPLACE FUNCTION study_access.can_read_exam_attempt(p_attempt_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.exam_attempts AS ea
    WHERE ea.id = p_attempt_id
      AND study_access.can_read_exam_ref(ea.subject_id, ea.exam_ref)
  )
$$;

REVOKE ALL ON FUNCTION study_access.can_read_subject(text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION study_access.can_read_feature(text, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION study_access.can_read_exam_ref(text, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION study_access.can_read_exam_attempt(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION study_access.can_read_subject(text) TO authenticated;
GRANT EXECUTE ON FUNCTION study_access.can_read_feature(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION study_access.can_read_exam_ref(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION study_access.can_read_exam_attempt(uuid) TO authenticated;

DROP POLICY IF EXISTS "Authenticated users can read book chapter tasks" ON public.book_chapter_tasks;
CREATE POLICY "Authenticated users can read book chapter tasks" ON public.book_chapter_tasks
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.book_chapters AS c WHERE c.id = book_chapter_tasks.chapter_id));

DROP POLICY IF EXISTS "Authenticated users can read book chapters" ON public.book_chapters;
CREATE POLICY "Authenticated users can read book chapters" ON public.book_chapters
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.books AS b WHERE b.id = book_chapters.book_id));

DROP POLICY IF EXISTS "Authenticated users can read books" ON public.books;
CREATE POLICY "Authenticated users can read books" ON public.books
  FOR SELECT TO authenticated
  USING (study_access.can_read_feature(books.subject_id, 'study'));

DROP POLICY IF EXISTS "Authenticated users can read concept suggestions" ON public.concept_suggestions;
CREATE POLICY "Authenticated users can read concept suggestions" ON public.concept_suggestions
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.notes AS n WHERE n.id = concept_suggestions.note_id));

DROP POLICY IF EXISTS "exam_sets_read" ON public.exam_sets;
CREATE POLICY "exam_sets_read" ON public.exam_sets
  FOR SELECT TO authenticated
  USING (study_access.can_read_feature(exam_sets.subject_id, 'exam_bank'));

DROP POLICY IF EXISTS "exam_task_notes_read" ON public.exam_task_notes;
CREATE POLICY "exam_task_notes_read" ON public.exam_task_notes
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.exams AS e WHERE e.id = exam_task_notes.exam_id));

DROP POLICY IF EXISTS "Users can view exams" ON public.exams;
CREATE POLICY "Users can view exams" ON public.exams
  FOR SELECT TO authenticated
  USING (study_access.can_read_feature(exams.subject_id, 'exams'));

DROP POLICY IF EXISTS "Users can view flashcards" ON public.flashcards;
CREATE POLICY "Users can view flashcards" ON public.flashcards
  FOR SELECT TO authenticated
  USING (study_access.can_read_feature(flashcards.subject_id, 'flashcards'));

DROP POLICY IF EXISTS "Authenticated users can read note folders" ON public.note_folders;
CREATE POLICY "Authenticated users can read note folders" ON public.note_folders
  FOR SELECT TO authenticated
  USING (study_access.can_read_subject(note_folders.subject_id));

DROP POLICY IF EXISTS "Users can view notes" ON public.notes;
CREATE POLICY "Users can view notes" ON public.notes
  FOR SELECT TO authenticated
  USING (study_access.can_read_subject(notes.subject_id));

DROP POLICY IF EXISTS "Users can view pdfs" ON public.pdfs;
CREATE POLICY "Users can view pdfs" ON public.pdfs
  FOR SELECT TO authenticated
  USING (study_access.can_read_feature(pdfs.subject_id, 'pdfs'));

DROP POLICY IF EXISTS "Users can view study topic items" ON public.study_topic_items;
CREATE POLICY "Users can view study topic items" ON public.study_topic_items
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.study_topics AS t WHERE t.id = study_topic_items.topic_id));

DROP POLICY IF EXISTS "Users can view study resources" ON public.study_topic_resources;
CREATE POLICY "Users can view study resources" ON public.study_topic_resources
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.study_topics AS t WHERE t.id = study_topic_resources.topic_id));

DROP POLICY IF EXISTS "Users can view study topics" ON public.study_topics;
CREATE POLICY "Users can view study topics" ON public.study_topics
  FOR SELECT TO authenticated
  USING (study_access.can_read_feature(study_topics.subject_id, 'study'));

DROP POLICY IF EXISTS "Users can view upcoming exams" ON public.upcoming_exams;
CREATE POLICY "Users can view upcoming exams" ON public.upcoming_exams
  FOR SELECT TO authenticated
  USING (study_access.can_read_subject(upcoming_exams.subject_id));

DROP POLICY IF EXISTS "Users can view videos" ON public.videos;
CREATE POLICY "Users can view videos" ON public.videos
  FOR SELECT TO authenticated
  USING (study_access.can_read_feature(videos.subject_id, 'videos'));

CREATE OR REPLACE FUNCTION public.get_exam_attempt(p_attempt_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
        'selfAssessment', COALESCE(ans.self_assessment, 'unrated')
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
END $function$;


CREATE OR REPLACE FUNCTION public.list_exam_attempts(p_subject_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
END $function$;


CREATE OR REPLACE FUNCTION public.save_exam_answer(p_attempt_id uuid, p_task_key text, p_choice_key text, p_answer_text text, p_marked boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
         p_choice_key !~ '^[0-9]$'
         OR NOT EXISTS (
              SELECT 1 FROM public.exam_bank_keys k
               WHERE k.card_id = p_task_key AND p_choice_key::integer < k.option_count)
       ) THEN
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
END $function$;


CREATE OR REPLACE FUNCTION public.set_exam_self_assessment(p_attempt_id uuid, p_task_key text, p_value text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  uid uuid := auth.uid();
  v_status text;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_exam_attempt(p_attempt_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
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
END $function$;


CREATE OR REPLACE FUNCTION public.start_exam_attempt(p_exam_ref text, p_extra_seconds integer, p_tasks jsonb)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
END $function$;


-- 5. Exam bank card subjects. The subject of each bank card is stored explicitly, one row per card.
-- Source: getExamCards() in src/data/tdt4120-forelesninger/registry.ts. The 387 ids below equal the
-- card ids in the registry and in exam_bank_keys. A card without a row is readable by administrators only,
-- so a new card must be added here (and to the registry) before students can practise it.
CREATE TABLE IF NOT EXISTS public.exam_bank_card_subjects (
  card_id text PRIMARY KEY REFERENCES public.exam_bank_keys(card_id) ON DELETE CASCADE,
  subject_id text NOT NULL CHECK (subject_id <> '')
);
ALTER TABLE public.exam_bank_card_subjects ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exam_bank_card_subjects FROM PUBLIC, anon, authenticated;

INSERT INTO public.exam_bank_card_subjects (card_id, subject_id) VALUES
  ('e16d-14', 'tdt4120'),
  ('e16d-15', 'tdt4120'),
  ('e16d-16', 'tdt4120'),
  ('e16d-2', 'tdt4120'),
  ('e16d-20', 'tdt4120'),
  ('e16d-4', 'tdt4120'),
  ('e16d-5', 'tdt4120'),
  ('e16d-8', 'tdt4120'),
  ('e17a-10', 'tdt4120'),
  ('e17a-4', 'tdt4120'),
  ('e17a-5', 'tdt4120'),
  ('e17a-6', 'tdt4120'),
  ('e17a-7', 'tdt4120'),
  ('e17a-8', 'tdt4120'),
  ('e17a-9', 'tdt4120'),
  ('e17d-1a', 'tdt4120'),
  ('e17d-1b', 'tdt4120'),
  ('e17d-1e', 'tdt4120'),
  ('e17d-1f', 'tdt4120'),
  ('e17d-4', 'tdt4120'),
  ('e17d-5b', 'tdt4120'),
  ('e17d-5c', 'tdt4120'),
  ('e17d-c', 'tdt4120'),
  ('e18a-12', 'tdt4120'),
  ('e18a-18', 'tdt4120'),
  ('e18a-4', 'tdt4120'),
  ('e18a-5', 'tdt4120'),
  ('e18a-6', 'tdt4120'),
  ('e18d-10', 'tdt4120'),
  ('e18d-11', 'tdt4120'),
  ('e18d-2', 'tdt4120'),
  ('e18d-5', 'tdt4120'),
  ('e18d-8', 'tdt4120'),
  ('e19a-11', 'tdt4120'),
  ('e19a-3', 'tdt4120'),
  ('e19a-5', 'tdt4120'),
  ('e19a-6', 'tdt4120'),
  ('e19a-9', 'tdt4120'),
  ('e19a-gl', 'tdt4120'),
  ('e19n-1', 'tdt4120'),
  ('e19n-13', 'tdt4120'),
  ('e19n-14', 'tdt4120'),
  ('e19n-17', 'tdt4120'),
  ('e19n-4', 'tdt4120'),
  ('e19n-5', 'tdt4120'),
  ('e19n-6', 'tdt4120'),
  ('e20a-1', 'tdt4120'),
  ('e20a-4', 'tdt4120'),
  ('e20n-1', 'tdt4120'),
  ('e20n-8', 'tdt4120'),
  ('e21a-2', 'tdt4120'),
  ('e21a-4', 'tdt4120'),
  ('e21a-6', 'tdt4120'),
  ('e21a-7', 'tdt4120'),
  ('e21a-9', 'tdt4120'),
  ('e21d-2', 'tdt4120'),
  ('e21d-3', 'tdt4120'),
  ('e21d-7', 'tdt4120'),
  ('e21d-8', 'tdt4120'),
  ('e22a-4', 'tdt4120'),
  ('e22a-5', 'tdt4120'),
  ('e22a-8', 'tdt4120'),
  ('e22a-9', 'tdt4120'),
  ('e22d-1', 'tdt4120'),
  ('e22d-10', 'tdt4120'),
  ('e22d-11', 'tdt4120'),
  ('e22d-12', 'tdt4120'),
  ('e22d-13', 'tdt4120'),
  ('e22d-14', 'tdt4120'),
  ('e22d-15', 'tdt4120'),
  ('e22d-17', 'tdt4120'),
  ('e22d-19', 'tdt4120'),
  ('e22d-2', 'tdt4120'),
  ('e22d-20', 'tdt4120'),
  ('e22d-3', 'tdt4120'),
  ('e22d-4', 'tdt4120'),
  ('e22d-5', 'tdt4120'),
  ('e22d-6', 'tdt4120'),
  ('e22d-7', 'tdt4120'),
  ('e22d-8', 'tdt4120'),
  ('e23a-1', 'tdt4120'),
  ('e23a-12', 'tdt4120'),
  ('e23a-13', 'tdt4120'),
  ('e23a-14', 'tdt4120'),
  ('e23a-15', 'tdt4120'),
  ('e23a-16', 'tdt4120'),
  ('e23a-17', 'tdt4120'),
  ('e23a-18', 'tdt4120'),
  ('e23a-19', 'tdt4120'),
  ('e23a-20', 'tdt4120'),
  ('e23a-3', 'tdt4120'),
  ('e23a-4', 'tdt4120'),
  ('e23a-6', 'tdt4120'),
  ('e23a-8', 'tdt4120'),
  ('e23a-9', 'tdt4120'),
  ('e23d-10', 'tdt4120'),
  ('e23d-11', 'tdt4120'),
  ('e23d-12', 'tdt4120'),
  ('e23d-1a', 'tdt4120'),
  ('e23d-1b', 'tdt4120'),
  ('e23d-1e', 'tdt4120'),
  ('e23d-3a', 'tdt4120'),
  ('e23d-3b', 'tdt4120'),
  ('e23d-4', 'tdt4120'),
  ('e23d-5', 'tdt4120'),
  ('e23d-6', 'tdt4120'),
  ('e23d-8', 'tdt4120'),
  ('e23d-9', 'tdt4120'),
  ('e23d-9a', 'tdt4120'),
  ('e24a-1', 'tdt4120'),
  ('e24a-10', 'tdt4120'),
  ('e24a-11', 'tdt4120'),
  ('e24a-12', 'tdt4120'),
  ('e24a-14', 'tdt4120'),
  ('e24a-15', 'tdt4120'),
  ('e24a-18', 'tdt4120'),
  ('e24a-2', 'tdt4120'),
  ('e24a-3', 'tdt4120'),
  ('e24a-4', 'tdt4120'),
  ('e24a-5', 'tdt4120'),
  ('e24a-6', 'tdt4120'),
  ('e24a-7', 'tdt4120'),
  ('e24a-8', 'tdt4120'),
  ('e24a-9', 'tdt4120'),
  ('e24a-ab', 'tdt4120'),
  ('e24d-1', 'tdt4120'),
  ('e24d-10', 'tdt4120'),
  ('e24d-11', 'tdt4120'),
  ('e24d-12', 'tdt4120'),
  ('e24d-13', 'tdt4120'),
  ('e24d-16', 'tdt4120'),
  ('e24d-18', 'tdt4120'),
  ('e24d-19', 'tdt4120'),
  ('e24d-2', 'tdt4120'),
  ('e24d-20', 'tdt4120'),
  ('e24d-3', 'tdt4120'),
  ('e24d-4', 'tdt4120'),
  ('e24d-5', 'tdt4120'),
  ('e24d-6', 'tdt4120'),
  ('e24d-7', 'tdt4120'),
  ('e24d-8', 'tdt4120'),
  ('e24d-9', 'tdt4120'),
  ('e25a-1', 'tdt4120'),
  ('e25a-12', 'tdt4120'),
  ('e25a-4', 'tdt4120'),
  ('e25a-5', 'tdt4120'),
  ('e25a-7', 'tdt4120'),
  ('e25d-1', 'tdt4120'),
  ('e25d-10', 'tdt4120'),
  ('e25d-11', 'tdt4120'),
  ('e25d-12', 'tdt4120'),
  ('e25d-13', 'tdt4120'),
  ('e25d-14', 'tdt4120'),
  ('e25d-15', 'tdt4120'),
  ('e25d-16', 'tdt4120'),
  ('e25d-17', 'tdt4120'),
  ('e25d-19', 'tdt4120'),
  ('e25d-2', 'tdt4120'),
  ('e25d-20', 'tdt4120'),
  ('e25d-3', 'tdt4120'),
  ('e25d-4', 'tdt4120'),
  ('e25d-5', 'tdt4120'),
  ('e25d-6', 'tdt4120'),
  ('e25d-7', 'tdt4120'),
  ('e25d-8', 'tdt4120'),
  ('e25d-9', 'tdt4120'),
  ('e26a-1', 'tdt4120'),
  ('e26a-10', 'tdt4120'),
  ('e26a-11', 'tdt4120'),
  ('e26a-12', 'tdt4120'),
  ('e26a-13', 'tdt4120'),
  ('e26a-14', 'tdt4120'),
  ('e26a-15', 'tdt4120'),
  ('e26a-16', 'tdt4120'),
  ('e26a-17', 'tdt4120'),
  ('e26a-18', 'tdt4120'),
  ('e26a-19', 'tdt4120'),
  ('e26a-2', 'tdt4120'),
  ('e26a-20', 'tdt4120'),
  ('e26a-3', 'tdt4120'),
  ('e26a-4', 'tdt4120'),
  ('e26a-5', 'tdt4120'),
  ('e26a-6', 'tdt4120'),
  ('e26a-7', 'tdt4120'),
  ('e26a-8', 'tdt4120'),
  ('e26a-9', 'tdt4120'),
  ('o10-10', 'tdt4120'),
  ('o10-11', 'tdt4120'),
  ('o10-12', 'tdt4120'),
  ('o10-13', 'tdt4120'),
  ('o10-2', 'tdt4120'),
  ('o10-3', 'tdt4120'),
  ('o10-4', 'tdt4120'),
  ('o10-5', 'tdt4120'),
  ('o10-6', 'tdt4120'),
  ('o10-7', 'tdt4120'),
  ('o10-8', 'tdt4120'),
  ('o10-9', 'tdt4120'),
  ('o11-10', 'tdt4120'),
  ('o11-11', 'tdt4120'),
  ('o11-12', 'tdt4120'),
  ('o11-2', 'tdt4120'),
  ('o11-3', 'tdt4120'),
  ('o11-4', 'tdt4120'),
  ('o11-5', 'tdt4120'),
  ('o11-6', 'tdt4120'),
  ('o11-7', 'tdt4120'),
  ('o11-8', 'tdt4120'),
  ('o12-10', 'tdt4120'),
  ('o12-11', 'tdt4120'),
  ('o12-12', 'tdt4120'),
  ('o12-13', 'tdt4120'),
  ('o12-14', 'tdt4120'),
  ('o12-15', 'tdt4120'),
  ('o12-16', 'tdt4120'),
  ('o12-18', 'tdt4120'),
  ('o12-19', 'tdt4120'),
  ('o12-2', 'tdt4120'),
  ('o12-20', 'tdt4120'),
  ('o12-3', 'tdt4120'),
  ('o12-4', 'tdt4120'),
  ('o12-5', 'tdt4120'),
  ('o12-6', 'tdt4120'),
  ('o12-7', 'tdt4120'),
  ('o12-8', 'tdt4120'),
  ('o12-9', 'tdt4120'),
  ('o2a-13', 'tdt4120'),
  ('o2a-14', 'tdt4120'),
  ('o2a-16', 'tdt4120'),
  ('o2a-21', 'tdt4120'),
  ('o2a-5', 'tdt4120'),
  ('o2a-6', 'tdt4120'),
  ('o2a-7', 'tdt4120'),
  ('o2a-9', 'tdt4120'),
  ('o2b-2', 'tdt4120'),
  ('o2b-3', 'tdt4120'),
  ('o2b-4', 'tdt4120'),
  ('o2b-6', 'tdt4120'),
  ('o2b-7', 'tdt4120'),
  ('o2b-9', 'tdt4120'),
  ('o3-10', 'tdt4120'),
  ('o3-12', 'tdt4120'),
  ('o3-13', 'tdt4120'),
  ('o3-14', 'tdt4120'),
  ('o3-15', 'tdt4120'),
  ('o3-16', 'tdt4120'),
  ('o3-17', 'tdt4120'),
  ('o3-18', 'tdt4120'),
  ('o3-19', 'tdt4120'),
  ('o3-2', 'tdt4120'),
  ('o3-20', 'tdt4120'),
  ('o3-21', 'tdt4120'),
  ('o3-22', 'tdt4120'),
  ('o3-3', 'tdt4120'),
  ('o3-4', 'tdt4120'),
  ('o3-5', 'tdt4120'),
  ('o3-6', 'tdt4120'),
  ('o3-7', 'tdt4120'),
  ('o3-8', 'tdt4120'),
  ('o4-10', 'tdt4120'),
  ('o4-12', 'tdt4120'),
  ('o4-13', 'tdt4120'),
  ('o4-14', 'tdt4120'),
  ('o4-15', 'tdt4120'),
  ('o4-16', 'tdt4120'),
  ('o4-18', 'tdt4120'),
  ('o4-2', 'tdt4120'),
  ('o4-20', 'tdt4120'),
  ('o4-21', 'tdt4120'),
  ('o4-22', 'tdt4120'),
  ('o4-3', 'tdt4120'),
  ('o4-4', 'tdt4120'),
  ('o4-5', 'tdt4120'),
  ('o4-6', 'tdt4120'),
  ('o4-7', 'tdt4120'),
  ('o4-8', 'tdt4120'),
  ('o4-9', 'tdt4120'),
  ('o5-10', 'tdt4120'),
  ('o5-11', 'tdt4120'),
  ('o5-12', 'tdt4120'),
  ('o5-13', 'tdt4120'),
  ('o5-14', 'tdt4120'),
  ('o5-15', 'tdt4120'),
  ('o5-19', 'tdt4120'),
  ('o5-2', 'tdt4120'),
  ('o5-21', 'tdt4120'),
  ('o5-22', 'tdt4120'),
  ('o5-3', 'tdt4120'),
  ('o5-6', 'tdt4120'),
  ('o5-7', 'tdt4120'),
  ('o5-8', 'tdt4120'),
  ('o5-9', 'tdt4120'),
  ('o6-10', 'tdt4120'),
  ('o6-11', 'tdt4120'),
  ('o6-12', 'tdt4120'),
  ('o6-13', 'tdt4120'),
  ('o6-14', 'tdt4120'),
  ('o6-17', 'tdt4120'),
  ('o6-18', 'tdt4120'),
  ('o6-19', 'tdt4120'),
  ('o6-2', 'tdt4120'),
  ('o6-3', 'tdt4120'),
  ('o6-4', 'tdt4120'),
  ('o6-5', 'tdt4120'),
  ('o6-6', 'tdt4120'),
  ('o6-8', 'tdt4120'),
  ('o6-9', 'tdt4120'),
  ('o7-10', 'tdt4120'),
  ('o7-11', 'tdt4120'),
  ('o7-12', 'tdt4120'),
  ('o7-13', 'tdt4120'),
  ('o7-14', 'tdt4120'),
  ('o7-15', 'tdt4120'),
  ('o7-16', 'tdt4120'),
  ('o7-17', 'tdt4120'),
  ('o7-18', 'tdt4120'),
  ('o7-2', 'tdt4120'),
  ('o7-20', 'tdt4120'),
  ('o7-21', 'tdt4120'),
  ('o7-3', 'tdt4120'),
  ('o7-4', 'tdt4120'),
  ('o7-5', 'tdt4120'),
  ('o7-6', 'tdt4120'),
  ('o7-7', 'tdt4120'),
  ('o7-8', 'tdt4120'),
  ('o7-9', 'tdt4120'),
  ('o8-10', 'tdt4120'),
  ('o8-11', 'tdt4120'),
  ('o8-12', 'tdt4120'),
  ('o8-13', 'tdt4120'),
  ('o8-14', 'tdt4120'),
  ('o8-15', 'tdt4120'),
  ('o8-16', 'tdt4120'),
  ('o8-17', 'tdt4120'),
  ('o8-18', 'tdt4120'),
  ('o8-19', 'tdt4120'),
  ('o8-20', 'tdt4120'),
  ('o8-23', 'tdt4120'),
  ('o8-24', 'tdt4120'),
  ('o8-4', 'tdt4120'),
  ('o8-5', 'tdt4120'),
  ('o8-7', 'tdt4120'),
  ('o8-8', 'tdt4120'),
  ('o9-11', 'tdt4120'),
  ('o9-12', 'tdt4120'),
  ('o9-16', 'tdt4120'),
  ('o9-18', 'tdt4120'),
  ('o9-2', 'tdt4120'),
  ('o9-3', 'tdt4120'),
  ('o9-4', 'tdt4120'),
  ('o9-5', 'tdt4120'),
  ('o9-6', 'tdt4120'),
  ('o9-7', 'tdt4120'),
  ('o9-8', 'tdt4120'),
  ('ov1-12', 'tdt4120'),
  ('ov1-13', 'tdt4120'),
  ('ov1-14', 'tdt4120'),
  ('ov1-15', 'tdt4120'),
  ('ov1-16', 'tdt4120'),
  ('ov1-17', 'tdt4120'),
  ('ov1-18', 'tdt4120'),
  ('ov1-19', 'tdt4120'),
  ('ov1-2', 'tdt4120'),
  ('ov1-20', 'tdt4120'),
  ('ov1-21', 'tdt4120'),
  ('ov1-3', 'tdt4120'),
  ('ov1-4', 'tdt4120'),
  ('ov1-5', 'tdt4120'),
  ('ov1-6', 'tdt4120'),
  ('ov1-7', 'tdt4120'),
  ('ov1-9', 'tdt4120'),
  ('ov13-12', 'tdt4120'),
  ('ov13-14', 'tdt4120'),
  ('ov13-15', 'tdt4120'),
  ('ov13-16', 'tdt4120'),
  ('ov13-17', 'tdt4120'),
  ('ov13-18', 'tdt4120'),
  ('ov13-19', 'tdt4120'),
  ('ov13-2', 'tdt4120'),
  ('ov13-20', 'tdt4120'),
  ('ov13-21', 'tdt4120'),
  ('ov13-3', 'tdt4120'),
  ('ov13-4', 'tdt4120'),
  ('ov13-5', 'tdt4120'),
  ('ov13-6', 'tdt4120'),
  ('ov13-7', 'tdt4120'),
  ('ov13-9', 'tdt4120')
ON CONFLICT (card_id) DO UPDATE SET subject_id = EXCLUDED.subject_id;

-- The migration fails if a bank card has no subject, or if a set card belongs to another subject than its set.
DO $check$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.exam_bank_keys AS k
    WHERE NOT EXISTS (SELECT 1 FROM public.exam_bank_card_subjects AS m WHERE m.card_id = k.card_id)
  ) THEN
    RAISE EXCEPTION 'Exam bank cards without a subject mapping';
  END IF;
  IF EXISTS (
    SELECT 1
    FROM public.exam_bank_set_cards AS sc
    JOIN public.exam_sets AS s ON s.ref = sc.exam_ref
    JOIN public.exam_bank_card_subjects AS m ON m.card_id = sc.card_id
    WHERE m.subject_id <> s.subject_id
  ) THEN
    RAISE EXCEPTION 'Exam bank set card belongs to another subject than its set';
  END IF;
END
$check$;

-- A card is readable when its subject's exam bank feature is published (admins: always).
CREATE OR REPLACE FUNCTION study_access.can_read_bank_card(p_card_id text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT CASE
    WHEN NOT EXISTS (SELECT 1 FROM public.exam_bank_card_subjects AS c WHERE c.card_id = p_card_id)
      THEN public.can_manage_note_folders()
    ELSE study_access.can_read_feature(
      (SELECT c.subject_id FROM public.exam_bank_card_subjects AS c WHERE c.card_id = p_card_id),
      'exam_bank'
    )
  END
$$;
REVOKE ALL ON FUNCTION study_access.can_read_bank_card(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION study_access.can_read_bank_card(text) TO authenticated;

-- 6. Answer check and solution: the key and the solution are only returned for cards the caller may read.
CREATE OR REPLACE FUNCTION public.check_exam_bank_answer(p_card_id text, p_choices integer[])
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  uid uuid := auth.uid();
  v_key smallint[];
  v_count smallint;
  v_chosen smallint[];
  v_sorted smallint[];
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_bank_card(p_card_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  IF public.exam_bank_task_locked(uid, p_card_id) THEN
    RAISE EXCEPTION 'Svaret vises først etter innlevering' USING ERRCODE = '42501';
  END IF;
  SELECT k.correct_choices, k.option_count INTO v_key, v_count
    FROM public.exam_bank_keys k WHERE k.card_id = p_card_id;
  IF v_key IS NULL THEN
    RAISE EXCEPTION 'Fasit mangler for oppgaven' USING ERRCODE = 'P0001';
  END IF;
  IF p_choices IS NULL OR cardinality(p_choices) > 9
     OR EXISTS (SELECT 1 FROM unnest(p_choices) AS c WHERE c < 0 OR c >= v_count) THEN
    RAISE EXCEPTION 'Ugyldig svar' USING ERRCODE = '22023';
  END IF;
  v_chosen := ARRAY(SELECT DISTINCT c::smallint FROM unnest(p_choices) AS c ORDER BY 1);
  v_sorted := ARRAY(SELECT DISTINCT x FROM unnest(v_key) AS x ORDER BY x);
  RETURN jsonb_build_object(
    'correct', v_chosen = v_sorted,
    'correctChoices', to_jsonb(v_sorted)
  );
END $function$;

CREATE OR REPLACE FUNCTION public.get_exam_bank_solution(p_card_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  uid uuid := auth.uid();
  v_solution jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_bank_card(p_card_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  IF public.exam_bank_task_locked(uid, p_card_id) THEN
    RAISE EXCEPTION 'Løsningsforslaget vises først etter innlevering' USING ERRCODE = '42501';
  END IF;
  SELECT s.solution INTO v_solution FROM public.exam_bank_solutions s WHERE s.card_id = p_card_id;
  IF v_solution IS NULL THEN
    RAISE EXCEPTION 'Fant ikke løsningsforslaget' USING ERRCODE = 'P0002';
  END IF;
  RETURN v_solution;
END $function$;


COMMIT;
