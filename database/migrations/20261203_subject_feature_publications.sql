-- Review the production schema and snapshot before running. Apply after
-- 20261202_subject_publications.sql and the existing feature tables.
BEGIN;

CREATE TABLE public.subject_feature_publications (
  subject_id text NOT NULL CHECK (subject_id ~ '^[a-z0-9]+$'),
  feature_id text NOT NULL CHECK (feature_id IN (
    'curriculum', 'notes', 'pdfs', 'videos', 'practice', 'flashcards', 'exams', 'study',
    'algorithm_bank', 'exam_bank'
  )),
  is_published boolean NOT NULL,
  PRIMARY KEY (subject_id, feature_id)
);

ALTER TABLE public.subject_feature_publications ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.subject_feature_publications FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.subject_feature_publications TO anon, authenticated;
GRANT INSERT, UPDATE ON public.subject_feature_publications TO authenticated;

CREATE POLICY read_feature_publications ON public.subject_feature_publications
  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY insert_feature_publications ON public.subject_feature_publications
  FOR INSERT TO authenticated WITH CHECK (public.can_manage_note_folders());
CREATE POLICY update_feature_publications ON public.subject_feature_publications
  FOR UPDATE TO authenticated USING (public.can_manage_note_folders())
  WITH CHECK (public.can_manage_note_folders());

-- One-time snapshot of positive legacy feature counts. Missing entries are
-- closed. Include hidden whole subjects so their feature choices are independent.
-- The static entries describe the code at the time of migration.
INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published)
SELECT subject_id, feature_id, true
FROM (
  SELECT DISTINCT subject_id, 'curriculum' AS feature_id FROM public.topics
  UNION SELECT 'tdt4120', 'curriculum'
  UNION SELECT 'tdt4120', 'algorithm_bank'
  UNION SELECT 'tdt4120', 'exam_bank'
  UNION SELECT DISTINCT subject_id, 'notes' FROM public.notes
  UNION SELECT DISTINCT subject_id, 'pdfs' FROM public.pdfs
  UNION SELECT DISTINCT subject_id, 'videos' FROM public.videos
  UNION SELECT 'tma4412', 'practice'
  UNION SELECT DISTINCT subject_id, 'flashcards' FROM public.flashcards
  UNION SELECT DISTINCT subject_id, 'exams' FROM public.exams
  UNION SELECT DISTINCT subject_id, 'study' FROM public.study_topics
  UNION SELECT DISTINCT subject_id, 'study' FROM public.books
) AS legacy
WHERE subject_id ~ '^[a-z0-9]+$';

COMMIT;
