-- The storage rules are exactly the expected ones, and the old open rules are gone. Fails with a list of violations.
-- Run with python3 supabase/tests/run.py.
DO $$
DECLARE
  legacy text;
  missing text := '';
  leftover text := '';
  remaining integer;
BEGIN
  -- Older, more open policies that must stay removed.
  FOREACH legacy IN ARRAY ARRAY[
    'Enable read access for all users',
    'Public can view images 6bl3n7_0',
    'Enable insert for authenticated users only',
    'Authenticated users can upload images 6bl3n7_0',
    'study_files_registered_read'
  ] LOOP
    IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = legacy) THEN
      leftover := leftover || ' ' || legacy || ';';
    END IF;
  END LOOP;

  -- Policies that must remain: the four restrictive guards, the admin write policies, the policy that
  -- lets students read files in published subjects, the admin delete policy for pdfs, and the owner's rules for
  -- images in private notes.
  FOREACH legacy IN ARRAY ARRAY[
    'study_files_read_guard', 'study_files_insert_guard', 'study_files_update_guard', 'study_files_delete_guard',
    'study_files_read_published', 'study_files_admin_insert', 'study_files_admin_update', 'study_files_admin_delete',
    'Admins can delete pdf files',
    'private_note_files_read', 'private_note_files_insert', 'private_note_files_delete', 'private_note_files_guard'
  ] LOOP
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = legacy) THEN
      missing := missing || ' ' || legacy || ';';
    END IF;
  END LOOP;

  SELECT count(*) INTO remaining FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects';
  IF remaining <> 13 THEN
    leftover := leftover || format(' expected 13 storage.objects policies, found %s;', remaining);
  END IF;

  IF leftover <> '' OR missing <> '' THEN
    RAISE EXCEPTION 'storage.objects policies do not match the target state. Leftover:%. Missing:%', leftover, missing;
  END IF;
  RAISE NOTICE 'storage.objects policies: ok';
END $$;
