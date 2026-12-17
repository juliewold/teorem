-- Restores the EXECUTE grants that database/migrations/20261217_revoke_anon_function_execute.sql removed,
-- as the Security Advisor listed them on production before the migration:
--   PUBLIC and signed-in users on trigger functions, anon on the admin RPCs and on append_note_order.
-- Also restores the default search_path of set_calendar_event_updated_at.
-- Use only if the migration breaks something. It reopens the exposure the migration closes.
BEGIN;

GRANT EXECUTE ON FUNCTION public.handle_new_user() TO PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.protect_profile_admin_role() TO PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.guard_concept_review_delete() TO PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.validate_exam_task_note() TO PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.validate_note_folder_parent() TO PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.append_note_order() TO anon, authenticated;

GRANT EXECUTE ON FUNCTION public.delete_note_folder(uuid) TO anon;
GRANT EXECUTE ON FUNCTION public.reorder_notes(text,uuid,uuid[]) TO anon;
GRANT EXECUTE ON FUNCTION public.reorder_note_folders(text,uuid[]) TO anon;
GRANT EXECUTE ON FUNCTION public.complete_subject_structure(text,jsonb,jsonb) TO anon;

ALTER FUNCTION public.set_calendar_event_updated_at() RESET search_path;

COMMIT;
