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
-- NOT gated here: exam_bank cards carry no subject column and most are not in exam_sets (see README).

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


COMMIT;
