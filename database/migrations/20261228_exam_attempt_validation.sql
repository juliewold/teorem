-- Server-side checks for exam attempts and bank answers.
--
-- Choice answers are checked against the number of options on the bank card, so an index outside
-- the card is refused instead of being stored. The registered simulation list carries each card's
-- order and label, so a client cannot change them. A simulation must consist of exactly the
-- registered choice cards, each once: extra, duplicated, foreign or text tasks are refused.
-- PDF exams take their task list from the exam row; a list sent by the client is refused.
--
-- Existing rows are not changed. Old clients keep working: they send the same parameters, and the
-- label and order they send are ignored in favour of the server's values.
BEGIN;

-- 1. Number of answer options for every bank card that has a key. Taken from the bank data.
ALTER TABLE public.exam_bank_keys ADD COLUMN IF NOT EXISTS option_count smallint;

UPDATE public.exam_bank_keys k
   SET option_count = v.n
  FROM (VALUES
  ('e16d-14', 4),
  ('e16d-15', 4),
  ('e16d-16', 4),
  ('e16d-2', 4),
  ('e16d-20', 4),
  ('e16d-4', 4),
  ('e16d-5', 4),
  ('e16d-8', 4),
  ('e17a-10', 4),
  ('e17a-4', 4),
  ('e17a-5', 4),
  ('e17a-6', 4),
  ('e17a-7', 4),
  ('e17a-8', 4),
  ('e17a-9', 4),
  ('e17d-1a', 4),
  ('e17d-1b', 4),
  ('e17d-1e', 4),
  ('e17d-1f', 4),
  ('e17d-4', 4),
  ('e17d-5b', 4),
  ('e17d-5c', 4),
  ('e17d-c', 4),
  ('e18a-12', 4),
  ('e18a-18', 4),
  ('e18a-4', 4),
  ('e18a-5', 4),
  ('e18a-6', 4),
  ('e18d-10', 4),
  ('e18d-11', 4),
  ('e18d-2', 4),
  ('e18d-5', 4),
  ('e18d-8', 4),
  ('e19a-11', 4),
  ('e19a-3', 4),
  ('e19a-5', 4),
  ('e19a-6', 4),
  ('e19a-9', 4),
  ('e19a-gl', 4),
  ('e19n-1', 4),
  ('e19n-13', 4),
  ('e19n-14', 4),
  ('e19n-17', 4),
  ('e19n-4', 4),
  ('e19n-5', 4),
  ('e19n-6', 5),
  ('e20a-1', 4),
  ('e20a-4', 4),
  ('e20n-1', 5),
  ('e20n-8', 4),
  ('e21a-2', 5),
  ('e21a-4', 4),
  ('e21a-6', 4),
  ('e21a-7', 4),
  ('e21a-9', 4),
  ('e21d-2', 4),
  ('e21d-3', 4),
  ('e21d-7', 4),
  ('e21d-8', 4),
  ('e22a-4', 4),
  ('e22a-5', 4),
  ('e22a-8', 4),
  ('e22a-9', 5),
  ('e22d-1', 4),
  ('e22d-10', 4),
  ('e22d-11', 4),
  ('e22d-12', 4),
  ('e22d-13', 4),
  ('e22d-14', 4),
  ('e22d-15', 4),
  ('e22d-17', 4),
  ('e22d-19', 4),
  ('e22d-2', 4),
  ('e22d-20', 4),
  ('e22d-3', 4),
  ('e22d-4', 4),
  ('e22d-5', 4),
  ('e22d-6', 4),
  ('e22d-7', 4),
  ('e22d-8', 4),
  ('e23a-1', 4),
  ('e23a-12', 4),
  ('e23a-13', 4),
  ('e23a-14', 4),
  ('e23a-15', 4),
  ('e23a-16', 4),
  ('e23a-17', 4),
  ('e23a-18', 4),
  ('e23a-19', 4),
  ('e23a-20', 4),
  ('e23a-3', 4),
  ('e23a-4', 4),
  ('e23a-6', 4),
  ('e23a-8', 4),
  ('e23a-9', 4),
  ('e23d-10', 4),
  ('e23d-11', 4),
  ('e23d-12', 4),
  ('e23d-1a', 4),
  ('e23d-1b', 4),
  ('e23d-1e', 4),
  ('e23d-3a', 4),
  ('e23d-3b', 4),
  ('e23d-4', 4),
  ('e23d-5', 4),
  ('e23d-6', 4),
  ('e23d-8', 4),
  ('e23d-9', 4),
  ('e23d-9a', 4),
  ('e24a-1', 4),
  ('e24a-10', 4),
  ('e24a-11', 4),
  ('e24a-12', 4),
  ('e24a-14', 4),
  ('e24a-15', 4),
  ('e24a-18', 4),
  ('e24a-2', 4),
  ('e24a-3', 4),
  ('e24a-4', 3),
  ('e24a-5', 4),
  ('e24a-6', 4),
  ('e24a-7', 4),
  ('e24a-8', 4),
  ('e24a-9', 4),
  ('e24a-ab', 4),
  ('e24d-1', 4),
  ('e24d-10', 4),
  ('e24d-11', 4),
  ('e24d-12', 4),
  ('e24d-13', 4),
  ('e24d-16', 4),
  ('e24d-18', 4),
  ('e24d-19', 4),
  ('e24d-2', 4),
  ('e24d-20', 4),
  ('e24d-3', 4),
  ('e24d-4', 4),
  ('e24d-5', 4),
  ('e24d-6', 4),
  ('e24d-7', 4),
  ('e24d-8', 4),
  ('e24d-9', 4),
  ('e25a-1', 4),
  ('e25a-12', 4),
  ('e25a-4', 4),
  ('e25a-5', 4),
  ('e25a-7', 4),
  ('e25d-1', 4),
  ('e25d-10', 4),
  ('e25d-11', 4),
  ('e25d-12', 4),
  ('e25d-13', 4),
  ('e25d-14', 4),
  ('e25d-15', 4),
  ('e25d-16', 4),
  ('e25d-17', 4),
  ('e25d-19', 4),
  ('e25d-2', 3),
  ('e25d-20', 4),
  ('e25d-3', 4),
  ('e25d-4', 4),
  ('e25d-5', 4),
  ('e25d-6', 4),
  ('e25d-7', 4),
  ('e25d-8', 4),
  ('e25d-9', 4),
  ('e26a-1', 4),
  ('e26a-10', 4),
  ('e26a-11', 4),
  ('e26a-12', 4),
  ('e26a-13', 4),
  ('e26a-14', 4),
  ('e26a-15', 4),
  ('e26a-16', 4),
  ('e26a-17', 4),
  ('e26a-18', 4),
  ('e26a-19', 4),
  ('e26a-2', 4),
  ('e26a-20', 4),
  ('e26a-3', 4),
  ('e26a-4', 4),
  ('e26a-5', 2),
  ('e26a-6', 2),
  ('e26a-7', 4),
  ('e26a-8', 4),
  ('e26a-9', 4),
  ('o10-10', 4),
  ('o10-11', 4),
  ('o10-12', 3),
  ('o10-13', 4),
  ('o10-2', 4),
  ('o10-3', 5),
  ('o10-4', 4),
  ('o10-5', 3),
  ('o10-6', 5),
  ('o10-7', 4),
  ('o10-8', 4),
  ('o10-9', 6),
  ('o11-10', 4),
  ('o11-11', 4),
  ('o11-12', 4),
  ('o11-2', 4),
  ('o11-3', 4),
  ('o11-4', 4),
  ('o11-5', 4),
  ('o11-6', 4),
  ('o11-7', 4),
  ('o11-8', 4),
  ('o12-10', 4),
  ('o12-11', 4),
  ('o12-12', 4),
  ('o12-13', 4),
  ('o12-14', 4),
  ('o12-15', 4),
  ('o12-16', 4),
  ('o12-18', 4),
  ('o12-19', 4),
  ('o12-2', 4),
  ('o12-20', 4),
  ('o12-3', 4),
  ('o12-4', 4),
  ('o12-5', 4),
  ('o12-6', 4),
  ('o12-7', 4),
  ('o12-8', 4),
  ('o12-9', 4),
  ('o2a-13', 4),
  ('o2a-14', 4),
  ('o2a-16', 3),
  ('o2a-21', 4),
  ('o2a-5', 4),
  ('o2a-6', 4),
  ('o2a-7', 4),
  ('o2a-9', 4),
  ('o2b-2', 4),
  ('o2b-3', 4),
  ('o2b-4', 4),
  ('o2b-6', 4),
  ('o2b-7', 4),
  ('o2b-9', 4),
  ('o3-10', 4),
  ('o3-12', 4),
  ('o3-13', 4),
  ('o3-14', 6),
  ('o3-15', 5),
  ('o3-16', 5),
  ('o3-17', 8),
  ('o3-18', 5),
  ('o3-19', 6),
  ('o3-2', 4),
  ('o3-20', 4),
  ('o3-21', 6),
  ('o3-22', 6),
  ('o3-3', 4),
  ('o3-4', 4),
  ('o3-5', 4),
  ('o3-6', 4),
  ('o3-7', 4),
  ('o3-8', 4),
  ('o4-10', 4),
  ('o4-12', 4),
  ('o4-13', 5),
  ('o4-14', 4),
  ('o4-15', 4),
  ('o4-16', 4),
  ('o4-18', 4),
  ('o4-2', 4),
  ('o4-20', 4),
  ('o4-21', 4),
  ('o4-22', 3),
  ('o4-3', 5),
  ('o4-4', 8),
  ('o4-5', 4),
  ('o4-6', 6),
  ('o4-7', 4),
  ('o4-8', 4),
  ('o4-9', 4),
  ('o5-10', 3),
  ('o5-11', 8),
  ('o5-12', 6),
  ('o5-13', 4),
  ('o5-14', 5),
  ('o5-15', 3),
  ('o5-19', 6),
  ('o5-2', 5),
  ('o5-21', 7),
  ('o5-22', 3),
  ('o5-3', 4),
  ('o5-6', 5),
  ('o5-7', 3),
  ('o5-8', 3),
  ('o5-9', 4),
  ('o6-10', 4),
  ('o6-11', 4),
  ('o6-12', 5),
  ('o6-13', 7),
  ('o6-14', 7),
  ('o6-17', 4),
  ('o6-18', 4),
  ('o6-19', 4),
  ('o6-2', 5),
  ('o6-3', 7),
  ('o6-4', 6),
  ('o6-5', 6),
  ('o6-6', 6),
  ('o6-8', 7),
  ('o6-9', 4),
  ('o7-10', 4),
  ('o7-11', 4),
  ('o7-12', 4),
  ('o7-13', 4),
  ('o7-14', 4),
  ('o7-15', 5),
  ('o7-16', 4),
  ('o7-17', 2),
  ('o7-18', 2),
  ('o7-2', 4),
  ('o7-20', 4),
  ('o7-21', 4),
  ('o7-3', 5),
  ('o7-4', 5),
  ('o7-5', 4),
  ('o7-6', 4),
  ('o7-7', 2),
  ('o7-8', 4),
  ('o7-9', 3),
  ('o8-10', 4),
  ('o8-11', 4),
  ('o8-12', 3),
  ('o8-13', 3),
  ('o8-14', 3),
  ('o8-15', 3),
  ('o8-16', 4),
  ('o8-17', 8),
  ('o8-18', 4),
  ('o8-19', 4),
  ('o8-20', 4),
  ('o8-23', 4),
  ('o8-24', 4),
  ('o8-4', 7),
  ('o8-5', 7),
  ('o8-7', 4),
  ('o8-8', 5),
  ('o9-11', 3),
  ('o9-12', 3),
  ('o9-16', 2),
  ('o9-18', 2),
  ('o9-2', 4),
  ('o9-3', 3),
  ('o9-4', 3),
  ('o9-5', 3),
  ('o9-6', 3),
  ('o9-7', 5),
  ('o9-8', 4),
  ('ov1-12', 5),
  ('ov1-13', 5),
  ('ov1-14', 5),
  ('ov1-15', 7),
  ('ov1-16', 7),
  ('ov1-17', 8),
  ('ov1-18', 7),
  ('ov1-19', 7),
  ('ov1-2', 6),
  ('ov1-20', 7),
  ('ov1-21', 6),
  ('ov1-3', 3),
  ('ov1-4', 4),
  ('ov1-5', 5),
  ('ov1-6', 6),
  ('ov1-7', 4),
  ('ov1-9', 6),
  ('ov13-12', 4),
  ('ov13-14', 5),
  ('ov13-15', 6),
  ('ov13-16', 6),
  ('ov13-17', 6),
  ('ov13-18', 9),
  ('ov13-19', 9),
  ('ov13-2', 4),
  ('ov13-20', 9),
  ('ov13-21', 7),
  ('ov13-3', 5),
  ('ov13-4', 6),
  ('ov13-5', 7),
  ('ov13-6', 7),
  ('ov13-7', 4),
  ('ov13-9', 4)
       ) AS v(card_id, n)
 WHERE k.card_id = v.card_id;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.exam_bank_keys WHERE option_count IS NULL) THEN
    RAISE EXCEPTION 'Antall svaralternativer mangler for en eller flere fasit-rader';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.exam_bank_keys k, unnest(k.correct_choices) AS c
     WHERE c < 0 OR c >= k.option_count
  ) THEN
    RAISE EXCEPTION 'Riktig svar ligger utenfor antall svaralternativer';
  END IF;
END $$;

ALTER TABLE public.exam_bank_keys
  ALTER COLUMN option_count SET NOT NULL,
  DROP CONSTRAINT IF EXISTS exam_bank_keys_option_count_check,
  ADD CONSTRAINT exam_bank_keys_option_count_check CHECK (option_count BETWEEN 2 AND 9);

-- 2. Order and label of each card in a registered simulation, set by the server.
ALTER TABLE public.exam_bank_set_cards
  ADD COLUMN IF NOT EXISTS sort_order integer,
  ADD COLUMN IF NOT EXISTS label text;

UPDATE public.exam_bank_set_cards s
   SET sort_order = v.o, label = v.l
  FROM (VALUES
  ('bank:2026-8', 'e26a-1', 0, 'Oppgave 1'),
  ('bank:2026-8', 'e26a-2', 1, 'Oppgave 2'),
  ('bank:2026-8', 'e26a-3', 2, 'Oppgave 3'),
  ('bank:2026-8', 'e26a-4', 3, 'Oppgave 4'),
  ('bank:2026-8', 'e26a-5', 4, 'Oppgave 5'),
  ('bank:2026-8', 'e26a-6', 5, 'Oppgave 6'),
  ('bank:2026-8', 'e26a-7', 6, 'Oppgave 7'),
  ('bank:2026-8', 'e26a-8', 7, 'Oppgave 8'),
  ('bank:2026-8', 'e26a-9', 8, 'Oppgave 9'),
  ('bank:2026-8', 'e26a-10', 9, 'Oppgave 10'),
  ('bank:2026-8', 'e26a-11', 10, 'Oppgave 11'),
  ('bank:2026-8', 'e26a-12', 11, 'Oppgave 12'),
  ('bank:2026-8', 'e26a-13', 12, 'Oppgave 13'),
  ('bank:2026-8', 'e26a-14', 13, 'Oppgave 14'),
  ('bank:2026-8', 'e26a-15', 14, 'Oppgave 15'),
  ('bank:2026-8', 'e26a-16', 15, 'Oppgave 16'),
  ('bank:2026-8', 'e26a-17', 16, 'Oppgave 17'),
  ('bank:2026-8', 'e26a-18', 17, 'Oppgave 18'),
  ('bank:2026-8', 'e26a-19', 18, 'Oppgave 19'),
  ('bank:2026-8', 'e26a-20', 19, 'Oppgave 20')
       ) AS v(exam_ref, card_id, o, l)
 WHERE s.exam_ref = v.exam_ref AND s.card_id = v.card_id;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.exam_bank_set_cards WHERE sort_order IS NULL OR label IS NULL) THEN
    RAISE EXCEPTION 'Rekkefølge eller tekst mangler for en registrert oppgave';
  END IF;
END $$;

ALTER TABLE public.exam_bank_set_cards
  ALTER COLUMN sort_order SET NOT NULL,
  ALTER COLUMN label SET NOT NULL,
  DROP CONSTRAINT IF EXISTS exam_bank_set_cards_sort_order_key,
  ADD CONSTRAINT exam_bank_set_cards_sort_order_key UNIQUE (exam_ref, sort_order),
  DROP CONSTRAINT IF EXISTS exam_bank_set_cards_label_check,
  ADD CONSTRAINT exam_bank_set_cards_label_check CHECK (char_length(label) BETWEEN 1 AND 60);

-- 3. A choice answer must be an option the card has.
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
END $$;
REVOKE ALL ON FUNCTION public.save_exam_answer(uuid, text, text, text, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_exam_answer(uuid, text, text, text, boolean) TO authenticated;

-- 4. Practice check: the chosen options must exist on the card.
CREATE OR REPLACE FUNCTION public.check_exam_bank_answer(p_card_id text, p_choices integer[])
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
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
END $$;
REVOKE ALL ON FUNCTION public.check_exam_bank_answer(text, integer[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_exam_bank_answer(text, integer[]) TO authenticated;

-- 5. Start a simulation. The server decides the task list; the client's list must match it.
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
END $$;
REVOKE ALL ON FUNCTION public.start_exam_attempt(text, integer, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_exam_attempt(text, integer, jsonb) TO authenticated;

COMMIT;
