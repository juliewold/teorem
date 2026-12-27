-- Synthetic test data for a local, isolated database. Everything here is made up.
-- No real accounts, no real course content and no real answer keys: every single-choice key is the first option.
-- The Supabase CLI runs this file after the migrations in a local database only.

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM auth.users) OR EXISTS (SELECT 1 FROM public.notes) OR EXISTS (SELECT 1 FROM public.exam_bank_keys) THEN
    RAISE EXCEPTION 'The synthetic seed is only for a new, empty test database. Nothing was changed.';
  END IF;
END $$;

INSERT INTO public.subject_publications (subject_id, is_published) VALUES ('tdt4120', true);
INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published)
SELECT 'tdt4120', feature, true
  FROM unnest(ARRAY['curriculum', 'notes', 'pdfs', 'videos', 'practice', 'flashcards', 'exams', 'study', 'algorithm_bank', 'exam_bank']) AS feature;

-- A PDF exam with three text tasks.
INSERT INTO public.exams (id, subject_id, title, year, relevant_tasks, duration_minutes)
VALUES ('00000000-0000-4000-8000-000000000042', 'tdt4120', 'Syntetisk eksamen', 2000, ARRAY['1a', '1b', '2'], NULL);

-- Exam bank cards: one full set of 20, 20 cards outside the set, one card from a third exam and one with two answers.
INSERT INTO public.exam_bank_keys (card_id, correct_choices, option_count)
SELECT exam || '-' || n, ARRAY[0]::smallint[], 4 FROM unnest(ARRAY['e26a', 'e23a']) AS exam, generate_series(1, 20) AS n
UNION ALL SELECT 'e18d-1', ARRAY[0]::smallint[], 4
UNION ALL SELECT 'synthetic-multi', ARRAY[0, 2]::smallint[], 4;
INSERT INTO public.exam_bank_card_subjects (card_id, subject_id) SELECT card_id, 'tdt4120' FROM public.exam_bank_keys;
INSERT INTO public.exam_bank_solutions (card_id, solution)
SELECT card_id, '{"answer": "Syntetisk svar", "steps": ["Syntetisk steg"]}'::jsonb FROM public.exam_bank_keys;
INSERT INTO public.exam_sets (ref, subject_id, title, duration_minutes) VALUES ('bank:2026-8', 'tdt4120', 'Syntetisk eksamenssett', 240);
INSERT INTO public.exam_bank_set_cards (exam_ref, card_id, sort_order, label)
SELECT 'bank:2026-8', 'e26a-' || n, n, 'Oppgave ' || n FROM generate_series(1, 20) AS n;

-- Synthetic offers and protected modules for automated tests. The text is made up and exists only in this local seed.
INSERT INTO public.content_offers (id, title, description, price_ore, is_published, sort_order) VALUES
  ('testtilbud-betaling', 'Testtilbud for betaling', 'Syntetisk tilbud for å teste kjøp og tilgang.', 4900, true, 1),
  ('testtilbud-gratis', 'Testtilbud gratis', 'Syntetisk gratistilbud for å teste tilgang for innloggede brukere.', 0, true, 2);

INSERT INTO public.content_offer_items (offer_id, subject_id, feature_id, item_id) VALUES
  ('testtilbud-betaling', 'testfag', 'curriculum', 'leksjon-1'),
  ('testtilbud-betaling', 'testfag', 'curriculum', 'leksjon-2'),
  ('testtilbud-gratis', 'testfag', 'curriculum', 'gratis-leksjon');

INSERT INTO public.subject_publications (subject_id, is_published) VALUES ('testfag', true);
INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published) VALUES ('testfag', 'curriculum', true);

INSERT INTO public.protected_modules (subject_id, feature_id, item_id, source, source_sha256) VALUES
  ('testfag', 'curriculum', 'leksjon-1', E'Dette er oppdiktet testtekst for leksjon 1.', repeat('d', 64)),
  ('testfag', 'curriculum', 'leksjon-2', E'Dette er oppdiktet testtekst for leksjon 2.', repeat('e', 64)),
  ('testfag', 'curriculum', 'gratis-leksjon', E'Oppdiktet tekst for en gratis testleksjon.', repeat('f', 64));
