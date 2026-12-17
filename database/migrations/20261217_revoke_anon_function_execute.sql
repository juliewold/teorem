-- Removes EXECUTE from anon and PUBLIC on functions that only triggers or signed-in
-- admin screens use, and fixes the search_path of one trigger function.
--
-- Why: Supabase grants EXECUTE on public functions to anon by default. The earlier
-- REVOKE ... FROM PUBLIC statements did not remove those direct grants, so the
-- Security Advisor still lists them and anon can call admin-only functions. Each
-- function body still checks the caller, so this is defence in depth, not a data
-- exposure found in testing.
--
-- Kept on purpose:
--   username_available(text)    anon: the registration page checks names before sign-in.
--   can_manage_note_folders()   anon: RLS guard policies evaluate it for anon requests.
--   review_concept_action(...)  already anon-free; authenticated keeps it.
--
-- Rollback: database/rollbacks/20261217_revoke_anon_function_execute_rollback.sql
BEGIN;

-- Pre-check: fail before changing anything if a target function is missing.
DO $$
DECLARE
  sig text;
  missing text := '';
BEGIN
  FOREACH sig IN ARRAY ARRAY[
    'public.handle_new_user()',
    'public.protect_profile_admin_role()',
    'public.guard_concept_review_delete()',
    'public.validate_exam_task_note()',
    'public.validate_note_folder_parent()',
    'public.append_note_order()',
    'public.delete_note_folder(uuid)',
    'public.reorder_notes(text,uuid,uuid[])',
    'public.reorder_note_folders(text,uuid[])',
    'public.complete_subject_structure(text,jsonb,jsonb)',
    'public.set_calendar_event_updated_at()'
  ] LOOP
    IF to_regprocedure(sig) IS NULL THEN
      missing := missing || ' ' || sig;
    END IF;
  END LOOP;
  IF missing <> '' THEN
    RAISE EXCEPTION 'Pre-check failed, functions not found:%', missing USING ERRCODE = '42883';
  END IF;
END $$;

-- Trigger-only functions: nobody needs to call these over the API.
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.protect_profile_admin_role() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.guard_concept_review_delete() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.validate_exam_task_note() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.validate_note_folder_parent() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.append_note_order() FROM PUBLIC, anon, authenticated;

-- Admin RPCs: signed-in users keep EXECUTE; the function body enforces the admin role.
REVOKE ALL ON FUNCTION public.delete_note_folder(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.reorder_notes(text,uuid,uuid[]) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.reorder_note_folders(text,uuid[]) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.complete_subject_structure(text,jsonb,jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_note_folder(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.reorder_notes(text,uuid,uuid[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.reorder_note_folders(text,uuid[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.complete_subject_structure(text,jsonb,jsonb) TO authenticated;

-- Trigger function that resolved names through the caller's search_path.
ALTER FUNCTION public.set_calendar_event_updated_at() SET search_path = '';

-- Post-check: the target state holds before the transaction commits.
DO $$
DECLARE
  sig text;
  bad text := '';
BEGIN
  FOREACH sig IN ARRAY ARRAY[
    'public.handle_new_user()', 'public.protect_profile_admin_role()',
    'public.guard_concept_review_delete()', 'public.validate_exam_task_note()',
    'public.validate_note_folder_parent()', 'public.append_note_order()',
    'public.delete_note_folder(uuid)', 'public.reorder_notes(text,uuid,uuid[])',
    'public.reorder_note_folders(text,uuid[])', 'public.complete_subject_structure(text,jsonb,jsonb)'
  ] LOOP
    IF has_function_privilege('anon', sig, 'EXECUTE') THEN bad := bad || ' anon:' || sig; END IF;
  END LOOP;
  IF bad <> '' THEN
    RAISE EXCEPTION 'Post-check failed, anon still has EXECUTE:%', bad;
  END IF;
  IF NOT has_function_privilege('anon', 'public.username_available(text)', 'EXECUTE') THEN
    RAISE EXCEPTION 'Post-check failed: anon lost username_available';
  END IF;
END $$;

COMMIT;
