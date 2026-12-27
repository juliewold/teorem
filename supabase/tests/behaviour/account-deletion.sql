-- Deleting an account removes all personal rows, and nothing else. An incomplete deletion must fail as a whole.
-- Runs against the complete structure, in one transaction that is rolled back. All accounts are synthetic.
\set ON_ERROR_STOP on
BEGIN;

CREATE TEMP TABLE t_users (name text PRIMARY KEY, id uuid NOT NULL);
INSERT INTO t_users VALUES ('gone', '20000000-0000-4000-8000-0000000000d1'), ('kept', '20000000-0000-4000-8000-0000000000d2');
INSERT INTO auth.users (id, aud, role, email) SELECT id, 'authenticated', 'authenticated', name || '-deletion@example.invalid' FROM t_users;
INSERT INTO public.profiles (id, role) SELECT id, 'user' FROM t_users ON CONFLICT (id) DO NOTHING;

INSERT INTO public.books (id, subject_id, title, slug) VALUES ('20000000-0000-4000-8000-0000000000e1', 'tdt4120', 'Syntetisk bok', 'syntetisk-bok-d');
INSERT INTO public.book_chapters (id, book_id, title, start_page, end_page)
  VALUES ('20000000-0000-4000-8000-0000000000e2', '20000000-0000-4000-8000-0000000000e1', 'Kapittel', 1, 2);
INSERT INTO public.book_chapter_tasks (id, chapter_id, title)
  VALUES ('20000000-0000-4000-8000-0000000000e3', '20000000-0000-4000-8000-0000000000e2', 'Oppgave');
INSERT INTO public.flashcards (id, subject_id, question, answer) VALUES ('20000000-0000-4000-8000-0000000000e4', 'tdt4120', 'Q', 'A');

INSERT INTO public.favorites (user_id, item_id, item_type, title) SELECT id, 'x', 'note', 'x' FROM t_users;
INSERT INTO public.progress (user_id, item_id, item_type, completed) SELECT id, 'x', 'topic', true FROM t_users;
INSERT INTO public.book_progress (user_id, book_id) SELECT id, 'x' FROM t_users;
INSERT INTO public.book_task_progress (user_id, task_id, completed) SELECT id, '20000000-0000-4000-8000-0000000000e3', true FROM t_users;
INSERT INTO public.exam_task_progress (user_id, exam_id, task_label, completed) SELECT id, '00000000-0000-4000-8000-000000000042', '1a', true FROM t_users;
INSERT INTO public.semester_subjects (user_id, subject_id) SELECT id, 'tdt4120' FROM t_users;
INSERT INTO public.practice_sessions (user_id, id, subject_id, started_at, completed_at, total_questions, correct_answers) SELECT id, 'x', 'tdt4120', now(), now(), 1, 1 FROM t_users;
INSERT INTO public.practice_active_sessions (user_id, subject_id, data) SELECT id, 'tdt4120', '{}' FROM t_users;
INSERT INTO public.flashcard_progress (user_id, flashcard_id, level) SELECT id, '20000000-0000-4000-8000-0000000000e4', 'red' FROM t_users;
INSERT INTO public.exam_bank_progress (user_id, card_id, level) SELECT id, 'e26a-1', 'red' FROM t_users;
INSERT INTO public.exam_attempts (id, user_id, exam_ref, subject_id, exam_title, duration_seconds, deadline_at)
  SELECT gen_random_uuid(), id, 'bank:2026-8', 'tdt4120', 'Syntetisk', 60, now() + interval '1 minute' FROM t_users;
INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind)
  SELECT a.id, a.user_id, 'e26a-1', 'Oppgave 1', 0, 'choice' FROM public.exam_attempts a JOIN t_users u ON u.id = a.user_id;
INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key)
  SELECT a.id, a.user_id, 'e26a-1', '0' FROM public.exam_attempts a JOIN t_users u ON u.id = a.user_id;
INSERT INTO public.private_note_folders (user_id, name) SELECT id, 'Eget fag' FROM t_users;
INSERT INTO public.private_notes (user_id, folder_id, title) SELECT u.id, f.id, 'Privat' FROM t_users u JOIN public.private_note_folders f ON f.user_id = u.id;
INSERT INTO public.content_offers (id, title, description, price_ore, is_published) VALUES ('tilbud-kontosletting', 'Syntetisk kurs', '', 4900, true);
INSERT INTO public.purchases (user_id, offer_id, status, amount_ore, stripe_checkout_session_id)
  SELECT id, 'tilbud-kontosletting', 'paid', 4900, 'cs_test_kontosletting_' || name FROM t_users;
INSERT INTO public.content_access_grants (user_id, offer_id, source_type, source_id)
  SELECT id, 'tilbud-kontosletting', 'manual', 'admin' FROM t_users;

-- Rows per personal table for one user. The table list comes from the database itself, so a new personal
-- table without a row above fails the setup check.
CREATE FUNCTION pg_temp.personal_rows(p_user uuid) RETURNS TABLE (table_name text, n bigint) LANGUAGE plpgsql AS $$
DECLARE t record;
BEGIN
  FOR t IN SELECT * FROM public.account_deletion_targets() LOOP
    table_name := t.table_name;
    EXECUTE format('SELECT count(*) FROM public.%I WHERE %I = $1', t.table_name, t.owner_column) INTO n USING p_user;
    RETURN NEXT;
  END LOOP;
END $$;
CREATE FUNCTION pg_temp.expect(p_name text, p_rows boolean) RETURNS void LANGUAGE plpgsql AS $$
DECLARE wrong text;
BEGIN
  SELECT string_agg(r.table_name, ', ') INTO wrong
    FROM t_users u CROSS JOIN LATERAL pg_temp.personal_rows(u.id) r WHERE u.name = p_name AND (r.n > 0) <> p_rows;
  IF wrong IS NOT NULL THEN RAISE EXCEPTION 'Account %: unexpected state in %', p_name, wrong; END IF;
END $$;
SELECT pg_temp.expect('gone', true), pg_temp.expect('kept', true) \g /dev/null

-- 1. Client roles cannot run the check or delete accounts.
DO $$
DECLARE r text;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    PERFORM set_config('role', r, true);
    BEGIN
      PERFORM public.account_deletion_preflight('20000000-0000-4000-8000-0000000000d1');
      RAISE EXCEPTION '% ran the account check', r;
    EXCEPTION WHEN insufficient_privilege THEN NULL;
    END;
    BEGIN
      DELETE FROM auth.users;
      RAISE EXCEPTION '% deleted accounts', r;
    EXCEPTION WHEN insufficient_privilege THEN NULL;
    END;
    PERFORM set_config('role', 'none', true);
  END LOOP;
END $$;

-- 2. A new table with a user id that nobody has reviewed stops the deletion.
CREATE TABLE public.unreviewed (id integer, user_id uuid REFERENCES auth.users ON DELETE CASCADE);
DO $$
BEGIN
  DELETE FROM auth.users WHERE id = '20000000-0000-4000-8000-0000000000d1';
  RAISE EXCEPTION 'Deleted despite an unreviewed table';
EXCEPTION WHEN raise_exception THEN
  IF SQLERRM <> 'ACCOUNT_SCHEMA_REVIEW' THEN RAISE; END IF;
END $$;
DROP TABLE public.unreviewed;
SELECT pg_temp.expect('gone', true) \g /dev/null

-- 3. An error halfway leaves the account and all its rows in place.
CREATE FUNCTION pg_temp.fail_delete() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'injected failure'; END $$;
CREATE TRIGGER fail_delete BEFORE DELETE ON public.progress FOR EACH ROW EXECUTE FUNCTION pg_temp.fail_delete();
DO $$
BEGIN
  DELETE FROM auth.users WHERE id = '20000000-0000-4000-8000-0000000000d1';
  RAISE EXCEPTION 'The injected failure was ignored';
EXCEPTION WHEN raise_exception THEN
  IF SQLERRM <> 'injected failure' THEN RAISE; END IF;
END $$;
DROP TRIGGER fail_delete ON public.progress;
SELECT pg_temp.expect('gone', true), pg_temp.expect('kept', true) \g /dev/null

-- 3b. Private images block the deletion until they are removed through the Storage API. Shared uploads are reported first.
INSERT INTO storage.objects (bucket_id, name, owner_id) VALUES
  ('private-notes', '20000000-0000-4000-8000-0000000000d1/a.png', '20000000-0000-4000-8000-0000000000d1'),
  ('pdfs', 'synthetic-owned.pdf', '20000000-0000-4000-8000-0000000000d1');
SET LOCAL storage.allow_delete_query = 'true';
CREATE FUNCTION pg_temp.expect_refusal(p_code text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  DELETE FROM auth.users WHERE id = '20000000-0000-4000-8000-0000000000d1';
  RAISE EXCEPTION 'The account was deleted while files remained';
EXCEPTION WHEN raise_exception THEN
  IF SQLERRM <> p_code THEN RAISE; END IF;
END $$;
SELECT pg_temp.expect_refusal('ACCOUNT_STORAGE_OWNERSHIP') \g /dev/null
DELETE FROM storage.objects WHERE name = 'synthetic-owned.pdf';
SELECT pg_temp.expect_refusal('ACCOUNT_PRIVATE_FILES') \g /dev/null
DELETE FROM storage.objects WHERE bucket_id = 'private-notes';
SELECT pg_temp.expect('gone', true) \g /dev/null

-- 4. A normal deletion removes every personal row for that account only.
DELETE FROM auth.users WHERE id = '20000000-0000-4000-8000-0000000000d1';
SET CONSTRAINTS ALL IMMEDIATE;
SELECT pg_temp.expect('gone', false), pg_temp.expect('kept', true) \g /dev/null
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.books WHERE slug = 'syntetisk-bok-d') THEN RAISE EXCEPTION 'Shared content was deleted'; END IF;
END $$;

ROLLBACK;
