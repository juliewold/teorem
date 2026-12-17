-- Removes four legacy PERMISSIVE policies on storage.objects that are not defined in this repository.
--
--   "Enable read access for all users"               SELECT to public, bucket pdfs
--   "Public can view images 6bl3n7_0"                SELECT to public, bucket note-images
--   "Enable insert for authenticated users only"     INSERT to authenticated, bucket pdfs
--   "Authenticated users can upload images 6bl3n7_0" INSERT to authenticated, bucket note-images
--
-- Why: the buckets are private and the restrictive study_files_*_guard policies already
-- block anonymous reads and any write by a non-admin. These four policies are redundant
-- while the guards hold, but they would open both buckets if a guard were ever dropped
-- or rewritten. The app reads files through signed URLs created by the signed-in caller
-- (src/services/media/privateStorage.ts), which keep working through
-- study_files_registered_read. Admin uploads keep working through study_files_admin_insert.
--
-- Kept: the four study_files_*_guard policies, study_files_registered_read, the
-- study_files_admin_* write policies and "Admins can delete pdf files".
--
-- Pre-check: the 13 current policies must match the state verified on production on
-- 2026-12-17 (count and md5 over name, type, command, roles, USING and WITH CHECK).
-- Rollback: database/rollbacks/20261217_drop_legacy_storage_policies_rollback.sql
BEGIN;

DO $$
DECLARE
  current_count integer;
  current_fp text;
BEGIN
  SELECT count(*), md5(string_agg(policyname || permissive || cmd || coalesce(array_to_string(roles, ','), '')
         || coalesce(qual, '') || coalesce(with_check, ''), '|' ORDER BY policyname))
    INTO current_count, current_fp
    FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects';
  IF current_count <> 13 OR current_fp <> '89e05e21b116b81476d0262dc651afdb' THEN
    RAISE EXCEPTION 'Pre-check failed: storage.objects policies differ from the verified state (count %, fingerprint %)',
      current_count, current_fp USING ERRCODE = '42501';
  END IF;
END $$;

DROP POLICY "Enable read access for all users" ON storage.objects;
DROP POLICY "Public can view images 6bl3n7_0" ON storage.objects;
DROP POLICY "Enable insert for authenticated users only" ON storage.objects;
DROP POLICY "Authenticated users can upload images 6bl3n7_0" ON storage.objects;

DO $$
DECLARE
  remaining integer;
  leftover integer;
BEGIN
  SELECT count(*) INTO remaining FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects';
  SELECT count(*) INTO leftover FROM pg_policies
   WHERE schemaname = 'storage' AND tablename = 'objects'
     AND policyname IN ('Enable read access for all users', 'Public can view images 6bl3n7_0',
                        'Enable insert for authenticated users only', 'Authenticated users can upload images 6bl3n7_0');
  IF remaining <> 9 OR leftover <> 0 THEN
    RAISE EXCEPTION 'Post-check failed: expected 9 storage.objects policies and no legacy ones, found % and %',
      remaining, leftover;
  END IF;
END $$;

COMMIT;
