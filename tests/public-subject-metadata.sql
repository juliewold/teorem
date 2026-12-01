\set ON_ERROR_STOP on
-- Run from the repository root in a disposable PostgreSQL database.
CREATE ROLE anon;
CREATE ROLE authenticated;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$
  SELECT nullif(current_setting('test.uid', true), '')::uuid
$$;
CREATE FUNCTION auth.jwt() RETURNS jsonb LANGUAGE sql AS $$
  SELECT coalesce(nullif(current_setting('test.jwt', true), ''), '{}')::jsonb
$$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated;

CREATE TABLE topics (id int, subject_id text, name text);
CREATE TABLE subtopics (id int, topic_id int, name text);
CREATE TABLE note_folders (id int, subject_id text, parent_id int, name text);
CREATE TABLE notes (id int, subject_id text, folder_id int, slug text, title text, content text);
CREATE TABLE videos (id int, subject_id text, subtopic_id int, title text, youtube_id text);
CREATE TABLE pdfs (id int, subject_id text, title text, file_path text);
CREATE TABLE flashcards (subject_id text, subtopic_id int, answer text);
CREATE TABLE exams (id int, subject_id text, title text, solution_file_path text);
CREATE TABLE study_topics (subject_id text);
CREATE TABLE books (id int, subject_id text, title text, slug text);
CREATE TABLE profiles (id int, private_setting text);

-- Model a deployment with existing RLS and permissive legacy read policies.
DO $$
DECLARE study_table text;
BEGIN
  FOREACH study_table IN ARRAY ARRAY['topics','subtopics','note_folders','notes','videos','pdfs','flashcards','exams','study_topics','books']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', study_table);
    EXECUTE format('GRANT SELECT ON %I TO anon, authenticated', study_table);
    EXECUTE format('CREATE POLICY legacy_read ON %I FOR SELECT USING (true)', study_table);
  END LOOP;
END $$;

INSERT INTO topics VALUES (1,'tma4412','Tallteori');
INSERT INTO subtopics VALUES (2,1,'Kongruens');
INSERT INTO note_folders VALUES (11,'tma4412',NULL,'Tallteori'),(12,'tma4412',11,'Private planer');
INSERT INTO notes VALUES
  (21,'tma4412',11,'kongruens','Kongruens og modulo','private-body'),
  (22,'tma4412',11,'draft','Utkast','draft-body'),
  (23,'tdt4120',11,'foreign','Annet fag','foreign-body'),
  (24,'tma4412',12,'shared','Delt notat','other-body'),
  (25,'tma4412',11,'changed','Ny kladdetittel','changed-body');
INSERT INTO pdfs VALUES (31,'tma4412','Forelesningsnotat','protected/file.pdf');
INSERT INTO videos VALUES (41,'tma4412',2,'Video om kongruens','private-url-key');
INSERT INTO flashcards VALUES ('tma4412',2,'private-answer');
INSERT INTO exams VALUES (51,'tma4412','Eksamen 2025','protected/solution.pdf');
INSERT INTO profiles VALUES (1,'user-data-secret');

\i database/migrations/20261201_public_subject_materials.sql
\i database/migrations/20261201_public_subject_materials_catalog.sql
\i database/migrations/20261201_public_subject_metadata.sql
\i database/migrations/20261201_public_subject_status.sql

SET ROLE anon;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM public_subject_metadata('tma4412')) THEN
    RAISE EXCEPTION 'Migration unexpectedly listed existing rows';
  END IF;
END $$;
RESET ROLE;

INSERT INTO published_subject_metadata VALUES
  ('tma4412','topic','1','Tallteori',NULL), ('tma4412','subtopic','2','Kongruens',NULL),
  ('tma4412','folder','11','Tallteori',NULL), ('tma4412','flashcard_topic','1','Tallteori',NULL),
  ('tma4412','note','21','Kongruens og modulo','kongruens'),
  ('tma4412','note','23','Annet fag','foreign'), ('tma4412','note','24','Delt notat','shared'),
  ('tma4412','note','25','Godkjent tittel','changed'),
  ('tma4412','pdf','31','Forelesningsnotat',NULL),
  ('tma4412','video','41','Video om kongruens',NULL),
  ('tma4412','exam','51','Eksamen 2025',NULL);

SET ROLE anon;
DO $$
DECLARE payload text;
BEGIN
  SELECT json_agg(m)::text INTO payload FROM public_subject_metadata('tma4412') m;
  IF payload IS NULL OR payload NOT LIKE '%Kongruens og modulo%' OR payload NOT LIKE '%flashcard_topic%'
     OR payload NOT LIKE '%Forelesningsnotat%' OR payload NOT LIKE '%Video om kongruens%' THEN
    RAISE EXCEPTION 'Reviewed metadata missing';
  END IF;
  IF payload ~ 'Utkast|kladdetittel|Annet fag|Private planer|protected/|private-|body|user-data' THEN
    RAISE EXCEPTION 'Unreviewed metadata or content leaked';
  END IF;
  IF (SELECT parent_id FROM public_subject_metadata('tma4412') WHERE id = '24') IS NOT NULL THEN
    RAISE EXCEPTION 'Unreviewed parent leaked';
  END IF;
  IF (SELECT array_agg(subject_id) FROM public_listed_subjects(ARRAY['tma4412','tdt4120']))
     IS DISTINCT FROM ARRAY['tma4412'] THEN RAISE EXCEPTION 'Invalid catalogue metadata'; END IF;
  IF (SELECT jsonb_object_agg(subject_id, has_content)
      FROM public_subject_status(ARRAY['tma4412','ttm4100','ttm4100','tdt4120']))
     IS DISTINCT FROM '{"tma4412":true,"ttm4100":false,"tdt4120":true}'::jsonb THEN
    RAISE EXCEPTION 'Public catalogue status did not match the underlying material';
  END IF;
  IF EXISTS (SELECT content FROM public.notes) OR EXISTS (SELECT file_path FROM public.pdfs)
     OR EXISTS (SELECT answer FROM public.flashcards) THEN RAISE EXCEPTION 'Anonymous received protected content'; END IF;
  IF has_table_privilege('public.published_subject_metadata','INSERT')
     OR has_table_privilege('public.profiles','SELECT')
     OR has_function_privilege('public.public_subject_materials(text)','EXECUTE') THEN
    RAISE EXCEPTION 'Anonymous received unexpected privileges';
  END IF;
END $$;
RESET ROLE;

SET ROLE authenticated;
SET test.uid='11111111-1111-4111-8111-111111111111';
SET test.jwt='{"is_anonymous":true}';
DO $$ BEGIN
  IF (SELECT jsonb_object_agg(subject_id, has_content)
      FROM public_subject_status(ARRAY['tma4412','ttm4100','ttm4100','tdt4120']))
     IS DISTINCT FROM '{"tma4412":true,"ttm4100":false,"tdt4120":true}'::jsonb THEN
    RAISE EXCEPTION 'Public catalogue status did not match the underlying material';
  END IF;
  IF EXISTS (SELECT content FROM public.notes) OR EXISTS (SELECT 1 FROM public_subject_materials('tma4412')) THEN
    RAISE EXCEPTION 'Anonymous auth account read study rows';
  END IF;
END $$;
SET test.jwt='{"is_anonymous":false}';
DO $$ BEGIN
  IF (SELECT content FROM public.notes WHERE id=21) IS DISTINCT FROM 'private-body'
     OR (SELECT file_path FROM public.pdfs WHERE id=31) IS DISTINCT FROM 'protected/file.pdf' THEN
    RAISE EXCEPTION 'Existing authenticated reader lost access';
  END IF;
END $$;
RESET ROLE;

DELETE FROM public.published_subject_metadata WHERE kind='note' AND source_id='21';
SET ROLE anon;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM public_subject_metadata('tma4412') WHERE slug='kongruens') THEN
    RAISE EXCEPTION 'Unlisted note remained visible';
  END IF;
END $$;
