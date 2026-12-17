-- Asserts the storage.objects policy state after database/migrations/20261217_drop_legacy_storage_policies.sql.
-- Run against the local stack after tests/security/setup_local.sh. Fails with a list of violations.
--   psql <local url> -X -v ON_ERROR_STOP=1 -f tests/security/storage-legacy-policies.sql
DO $$
DECLARE
  legacy text;
  missing text := '';
  leftover text := '';
  remaining integer;
BEGIN
  -- Legacy PERMISSIVE policies that the migration removes.
  FOREACH legacy IN ARRAY ARRAY[
    'Enable read access for all users',
    'Public can view images 6bl3n7_0',
    'Enable insert for authenticated users only',
    'Authenticated users can upload images 6bl3n7_0'
  ] LOOP
    IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = legacy) THEN
      leftover := leftover || ' ' || legacy || ';';
    END IF;
  END LOOP;

  -- Policies that must remain: the four restrictive guards, the admin write policies, the registered read
  -- policy the app relies on for signed URLs, and the admin delete policy for pdfs.
  FOREACH legacy IN ARRAY ARRAY[
    'study_files_read_guard', 'study_files_insert_guard', 'study_files_update_guard', 'study_files_delete_guard',
    'study_files_registered_read', 'study_files_admin_insert', 'study_files_admin_update', 'study_files_admin_delete',
    'Admins can delete pdf files'
  ] LOOP
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = legacy) THEN
      missing := missing || ' ' || legacy || ';';
    END IF;
  END LOOP;

  SELECT count(*) INTO remaining FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects';
  IF remaining <> 9 THEN
    leftover := leftover || format(' expected 9 storage.objects policies, found %s;', remaining);
  END IF;

  IF leftover <> '' OR missing <> '' THEN
    RAISE EXCEPTION 'storage.objects policies do not match the target state. Leftover:%. Missing:%', leftover, missing;
  END IF;
  RAISE NOTICE 'storage.objects policies: ok';
END $$;
