-- Only when the backup is restored into a NEW Supabase project (new project reference).
-- Older notes store the full address of the old project for their images. This changes them to the
-- address form that is independent of the project (supabase-storage://note-images/...), which the app
-- and the access rules already support. Do not run it when restoring into the same project.
--   psql ... -v ON_ERROR_STOP=1 -v old_ref=<old project reference> -f new_project_address.sql
BEGIN;
SET LOCAL session_replication_role = replica;
SELECT 'https://' || :'old_ref' || '\.supabase\.co/storage/v1/object/(public|sign|authenticated)/note-images/' AS old_address \gset
UPDATE public.notes SET
  content = regexp_replace(content, :'old_address', 'supabase-storage://note-images/', 'g'),
  content_json = regexp_replace(content_json::text, :'old_address', 'supabase-storage://note-images/', 'g')::jsonb
WHERE content ~ :'old_address' OR content_json::text ~ :'old_address';
SELECT count(*) AS notes_with_old_address FROM public.notes
WHERE content LIKE '%' || :'old_ref' || '%' OR content_json::text LIKE '%' || :'old_ref' || '%';
COMMIT;
