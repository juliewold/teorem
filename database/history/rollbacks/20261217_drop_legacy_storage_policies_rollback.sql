-- Recreates the four legacy storage.objects policies exactly as they were on production before
-- database/migrations/20261217_drop_legacy_storage_policies.sql. They reopen the exposure that
-- migration closes; use only if the migration causes a regression that cannot be fixed forward.
-- Restores policy definitions only; the migration changes no rows.
BEGIN;

-- Pre-check: none of the four may exist already.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects'
             AND policyname IN ('Enable read access for all users', 'Public can view images 6bl3n7_0',
                                'Enable insert for authenticated users only', 'Authenticated users can upload images 6bl3n7_0')) THEN
    RAISE EXCEPTION 'Rollback pre-check failed: a legacy storage policy already exists';
  END IF;
END $$;

CREATE POLICY "Enable read access for all users" ON storage.objects AS PERMISSIVE FOR SELECT TO public USING ((bucket_id = 'pdfs'::text));
CREATE POLICY "Public can view images 6bl3n7_0" ON storage.objects AS PERMISSIVE FOR SELECT TO public USING ((bucket_id = 'note-images'::text));
CREATE POLICY "Enable insert for authenticated users only" ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((bucket_id = 'pdfs'::text));
CREATE POLICY "Authenticated users can upload images 6bl3n7_0" ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'note-images'::text) AND (auth.role() = 'authenticated'::text)));

COMMIT;
