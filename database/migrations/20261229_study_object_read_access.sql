-- Study file reads follow the subject publication model, not sign-in alone.
--
-- Before: every registered (non-anonymous) user could read every object in the `pdfs` and
-- `note-images` buckets, including material for unpublished subjects and features.
-- After: a file is readable by an authenticated, non-anonymous user only when the subject that
-- owns it is published (subject_publications) and, for PDFs, exams and flashcard images, the
-- feature that owns it is published (subject_feature_publications). Admins can read everything,
-- so unpublished material stays manageable. Writes are unchanged (admin-only, see
-- 20261031_private_study_storage_policies.sql).
--
-- Note images are gated at subject level only. Note text is shown on several feature pages
-- (notes, curriculum topics, concept popovers), so a feature-level rule would hide images that
-- the published pages still display.
--
-- Object ownership (mapped in study_access.study_object_targets):
--   pdfs.file_path                                  -> pdfs bucket, feature 'pdfs'
--   exams.exam_file_path / solution_file_path /
--   exams.my_solution_file_path                     -> pdfs bucket, feature 'exams'
--   flashcards.question_image_path / answer_image_path -> note-images bucket, feature 'flashcards'
--   notes.content and notes.content_json (reference note-images/<path>) -> note-images bucket,
--                                                   subject level only
-- An object that no row references is readable by admins only.
--
-- Preflight (read-only, run on production before applying): tests/security/study-object-access-preflight.sql
-- Rollback: database/rollbacks/20261229_study_object_read_access_rollback.sql
-- Verification: tests/security/study_storage_access.py (isolated local stack only).

BEGIN;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects'
                 AND policyname = 'study_files_registered_read') THEN
    RAISE EXCEPTION 'Pre-check failed: study_files_registered_read is missing';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                 WHERE n.nspname = 'public' AND p.proname = 'can_manage_note_folders') THEN
    RAISE EXCEPTION 'Pre-check failed: public.can_manage_note_folders() is missing';
  END IF;
END $$;

-- study_access is not in the Data API's exposed schemas, so these helpers cannot be called as RPCs.
CREATE SCHEMA IF NOT EXISTS study_access;
REVOKE ALL ON SCHEMA study_access FROM PUBLIC, anon;
GRANT USAGE ON SCHEMA study_access TO authenticated;

-- Subject and feature that own a file. Feature NULL means subject-level gating only.
-- Reads reference columns only; it returns no content.
CREATE OR REPLACE FUNCTION study_access.study_object_targets(p_bucket text, p_name text)
RETURNS TABLE (subject_id text, feature_id text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT p.subject_id, 'pdfs'::text
  FROM public.pdfs AS p
  WHERE p_bucket = 'pdfs' AND p.file_path = p_name
  UNION ALL
  SELECT e.subject_id, 'exams'::text
  FROM public.exams AS e
  WHERE p_bucket = 'pdfs'
    AND p_name IN (e.exam_file_path, e.solution_file_path, e.my_solution_file_path)
  UNION ALL
  SELECT f.subject_id, 'flashcards'::text
  FROM public.flashcards AS f
  WHERE p_bucket = 'note-images' AND p_name IN (f.question_image_path, f.answer_image_path)
  UNION ALL
  SELECT n.subject_id, NULL::text
  FROM public.notes AS n
  WHERE p_bucket = 'note-images'
    AND (strpos(n.content, 'note-images/' || p_name) > 0
      OR strpos(n.content_json::text, 'note-images/' || p_name) > 0)
$$;

CREATE OR REPLACE FUNCTION study_access.can_read_study_object(p_bucket text, p_name text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT
    p_name IS NOT NULL AND p_name <> ''
    AND auth.uid() IS NOT NULL
    AND NOT coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false)
    AND (
      public.can_manage_note_folders()
      OR EXISTS (
        SELECT 1
        FROM study_access.study_object_targets(p_bucket, p_name) AS t
        JOIN public.subject_publications AS s
          ON s.subject_id = t.subject_id AND s.is_published
        LEFT JOIN public.subject_feature_publications AS f
          ON f.subject_id = t.subject_id AND f.feature_id = t.feature_id AND f.is_published
        WHERE t.feature_id IS NULL OR f.subject_id IS NOT NULL
      )
    )
$$;

REVOKE ALL ON FUNCTION study_access.study_object_targets(text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION study_access.can_read_study_object(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION study_access.can_read_study_object(text, text) TO authenticated;

-- Replaces the sign-in-only read policy. The restrictive guard study_files_read_guard still applies.
DROP POLICY IF EXISTS study_files_registered_read ON storage.objects;
DROP POLICY IF EXISTS study_files_read_published ON storage.objects;
CREATE POLICY study_files_read_published ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id IN ('pdfs', 'note-images')
    AND study_access.can_read_study_object(bucket_id, name)
  );

COMMIT;
