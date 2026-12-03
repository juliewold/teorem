\set ON_ERROR_STOP on

DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'anon') THEN CREATE ROLE anon; END IF;
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'authenticated') THEN CREATE ROLE authenticated; END IF;
END
$$;
CREATE FUNCTION public.can_manage_note_folders() RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT current_user = 'authenticated' AND coalesce(current_setting('fixture.admin', true) = 'yes', false)
$$;

\ir ../database/migrations/20261202_subject_publications.sql

DO $$
DECLARE
  name text;
BEGIN
  FOREACH name IN ARRAY ARRAY['topics', 'notes', 'pdfs', 'videos', 'flashcards',
    'exams', 'study_topics', 'books', 'flashcard_progress', 'exam_bank_progress', 'progress',
    'semester_subjects', 'favorites', 'profiles', 'practice_sessions']
  LOOP
    EXECUTE format('CREATE TABLE public.%I (subject_id text NOT NULL, sample text NOT NULL)', name);
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', name);
    EXECUTE format('GRANT SELECT ON public.%I TO authenticated', name);
    EXECUTE format('CREATE POLICY legacy_read ON public.%I FOR SELECT TO authenticated USING (true)', name);
    IF name <> 'videos' THEN
      EXECUTE format('INSERT INTO public.%I VALUES (''tdt4120'', ''existing''), (''tma4412'', ''existing'')', name);
    END IF;
  END LOOP;
END
$$;

INSERT INTO subject_publications VALUES ('tdt4120', true), ('tma4412', false);

CREATE TEMP TABLE before_tables AS
SELECT table_name, to_regclass('public.' || table_name)::oid AS table_id
FROM information_schema.tables WHERE table_schema = 'public';
CREATE TEMP TABLE before_policies AS SELECT * FROM pg_policies WHERE schemaname = 'public';
CREATE TEMP TABLE before_grants AS SELECT * FROM information_schema.table_privileges WHERE table_schema = 'public';
CREATE TEMP TABLE before_content (table_name text, row_value jsonb);
DO $$
DECLARE
  name text;
BEGIN
  FOR name IN SELECT table_name FROM before_tables LOOP
    EXECUTE format('INSERT INTO before_content SELECT %L, to_jsonb(rows) FROM public.%I rows', name, name);
  END LOOP;
END
$$;

\ir ../database/migrations/20261203_subject_feature_publications.sql

CREATE FUNCTION assert_true(ok boolean, message text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  IF ok IS DISTINCT FROM true THEN RAISE EXCEPTION '%', message; END IF;
END
$$;

SELECT assert_true(NOT EXISTS (
  SELECT * FROM before_policies EXCEPT SELECT * FROM pg_policies
), 'migration changed an existing policy');
SELECT assert_true(NOT EXISTS (
  SELECT * FROM pg_policies WHERE schemaname = 'public' AND tablename IN (SELECT table_name FROM before_tables)
  EXCEPT SELECT * FROM before_policies
), 'migration added a policy to an existing table');
SELECT assert_true(NOT EXISTS (
  SELECT * FROM before_grants EXCEPT SELECT * FROM information_schema.table_privileges
), 'migration changed an existing grant');
SELECT assert_true(NOT EXISTS (
  SELECT * FROM information_schema.table_privileges
  WHERE table_schema = 'public' AND table_name IN (SELECT table_name FROM before_tables)
  EXCEPT SELECT * FROM before_grants
), 'migration granted additional rights to an existing table');
DO $$
DECLARE
  entry record;
  row_difference boolean;
BEGIN
  FOR entry IN SELECT * FROM before_tables LOOP
    PERFORM assert_true(to_regclass('public.' || entry.table_name)::oid = entry.table_id, 'table was replaced');
    EXECUTE format(
      'WITH current_rows AS (SELECT to_jsonb(rows) AS value FROM public.%I rows),
        original_rows AS (SELECT row_value AS value FROM before_content WHERE table_name = %L)
       SELECT EXISTS (
         (SELECT value FROM current_rows EXCEPT ALL SELECT value FROM original_rows)
         UNION ALL
         (SELECT value FROM original_rows EXCEPT ALL SELECT value FROM current_rows)
       )', entry.table_name, entry.table_name
    ) INTO row_difference;
    PERFORM assert_true(NOT row_difference, 'migration changed rows in ' || entry.table_name);
  END LOOP;
END
$$;

SET ROLE anon;
SELECT assert_true((SELECT is_published FROM subject_feature_publications WHERE subject_id = 'tdt4120' AND feature_id = 'notes'), 'anonymous cannot read status');
RESET ROLE;

SET ROLE authenticated;
SELECT assert_true(NOT EXISTS (SELECT FROM subject_feature_publications WHERE feature_id = 'videos'), 'empty feature seeded as published');
SELECT assert_true((SELECT is_published FROM subject_feature_publications WHERE subject_id = 'tdt4120' AND feature_id = 'exam_bank'), 'static exam bank was not seeded');
SELECT assert_true((SELECT is_published FROM subject_feature_publications WHERE subject_id = 'tma4412' AND feature_id = 'practice'), 'static practice was not seeded');
DO $$
BEGIN
  BEGIN
    INSERT INTO subject_feature_publications VALUES ('tdt4120', 'videos', true);
    RAISE EXCEPTION 'reader was able to publish';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  UPDATE subject_feature_publications SET is_published = false;
  IF FOUND THEN RAISE EXCEPTION 'reader was able to update'; END IF;
END
$$;

SET fixture.admin = 'yes';
UPDATE subject_feature_publications SET is_published = false WHERE subject_id = 'tdt4120' AND feature_id = 'notes';
INSERT INTO subject_feature_publications VALUES ('tdt4120', 'videos', true);
RESET ROLE;
INSERT INTO videos VALUES ('tma4412', 'new');
DELETE FROM notes WHERE subject_id = 'tma4412';

SET ROLE authenticated;
SET fixture.admin = 'no';
SELECT assert_true((SELECT count(*) FROM flashcards) = 2, 'flashcard visibility changed');
SELECT assert_true((SELECT count(*) FROM flashcard_progress) = 2, 'progress visibility changed');
SELECT assert_true((SELECT count(*) FROM notes) = 1, 'legacy reads changed after unpublishing');
SELECT assert_true((SELECT is_published FROM subject_feature_publications WHERE subject_id = 'tdt4120' AND feature_id = 'videos'), 'empty feature could not be published');
SELECT assert_true(NOT EXISTS (SELECT FROM subject_feature_publications WHERE subject_id = 'tma4412' AND feature_id = 'videos'), 'adding content changed status');
SELECT assert_true((SELECT is_published FROM subject_feature_publications WHERE subject_id = 'tma4412' AND feature_id = 'notes'), 'removing content changed status');
SELECT assert_true((SELECT is_published FROM subject_publications WHERE subject_id = 'tdt4120'), 'feature toggle changed subject status');

\echo 'Subject feature publication tests passed'
