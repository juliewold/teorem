-- Rollback for database/migrations/20261229_study_object_read_access.sql.
-- Restores the sign-in-only read policy study_files_registered_read exactly as defined in
-- 20261031_private_study_storage_policies.sql. It reopens the exposure that migration closes; use
-- only if the migration causes a regression that cannot be fixed forward. Changes no rows.
BEGIN;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects'
                 AND policyname = 'study_files_read_published') THEN
    RAISE EXCEPTION 'Rollback pre-check failed: study_files_read_published is not present';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects'
             AND policyname = 'study_files_registered_read') THEN
    RAISE EXCEPTION 'Rollback pre-check failed: study_files_registered_read already exists';
  END IF;
END $$;

DROP POLICY IF EXISTS study_files_read_published ON storage.objects;
CREATE POLICY study_files_registered_read ON storage.objects
FOR SELECT TO authenticated USING (
  bucket_id IN ('pdfs','note-images') AND auth.uid() IS NOT NULL
  AND NOT coalesce((auth.jwt()->>'is_anonymous')::boolean,false)
);

DROP FUNCTION IF EXISTS study_access.can_read_study_object(text, text);
DROP FUNCTION IF EXISTS study_access.study_object_targets(text, text);
DROP SCHEMA IF EXISTS study_access;

COMMIT;
