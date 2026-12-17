-- Asserts the function EXECUTE grants after database/migrations/20261217_revoke_anon_function_execute.sql.
-- Run against the local stack after tests/security/setup_local.sh. Fails with a list of violations.
--   psql <local url> -X -v ON_ERROR_STOP=1 -f tests/security/function-execute-grants.sql
DO $$
DECLARE
  sig text;
  violations text := '';
  public_exec boolean;
BEGIN
  -- Trigger-only functions: no caller needs EXECUTE, so nobody may hold it.
  FOREACH sig IN ARRAY ARRAY[
    'public.handle_new_user()',
    'public.protect_profile_admin_role()',
    'public.guard_concept_review_delete()',
    'public.validate_exam_task_note()',
    'public.validate_note_folder_parent()',
    'public.append_note_order()',
    'public.set_calendar_event_updated_at()'
  ] LOOP
    IF to_regprocedure(sig) IS NULL THEN violations := violations || ' missing:' || sig; CONTINUE; END IF;
    IF has_function_privilege('anon', sig, 'EXECUTE') THEN violations := violations || ' anon:' || sig; END IF;
    IF has_function_privilege('authenticated', sig, 'EXECUTE') THEN violations := violations || ' authenticated:' || sig; END IF;
    SELECT EXISTS (SELECT 1 FROM pg_proc p, LATERAL aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a
                   WHERE p.oid = to_regprocedure(sig) AND a.grantee = 0 AND a.privilege_type = 'EXECUTE')
      INTO public_exec;
    IF public_exec THEN violations := violations || ' PUBLIC:' || sig; END IF;
  END LOOP;

  -- Admin RPCs: signed-in users keep EXECUTE (the function checks the admin role); anon and PUBLIC lose it.
  FOREACH sig IN ARRAY ARRAY[
    'public.delete_note_folder(uuid)',
    'public.reorder_notes(text,uuid,uuid[])',
    'public.reorder_note_folders(text,uuid[])',
    'public.complete_subject_structure(text,jsonb,jsonb)'
  ] LOOP
    IF to_regprocedure(sig) IS NULL THEN violations := violations || ' missing:' || sig; CONTINUE; END IF;
    IF has_function_privilege('anon', sig, 'EXECUTE') THEN violations := violations || ' anon:' || sig; END IF;
    IF NOT has_function_privilege('authenticated', sig, 'EXECUTE') THEN violations := violations || ' authenticated-lost:' || sig; END IF;
    SELECT EXISTS (SELECT 1 FROM pg_proc p, LATERAL aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a
                   WHERE p.oid = to_regprocedure(sig) AND a.grantee = 0 AND a.privilege_type = 'EXECUTE')
      INTO public_exec;
    IF public_exec THEN violations := violations || ' PUBLIC:' || sig; END IF;
  END LOOP;

  -- Intentionally kept: the registration page calls username_available before sign-in.
  IF NOT has_function_privilege('anon', 'public.username_available(text)', 'EXECUTE') THEN
    violations := violations || ' anon-lost:public.username_available(text)';
  END IF;
  -- Intentionally kept: RLS guard policies evaluate can_manage_note_folders() for anon requests.
  IF NOT has_function_privilege('anon', 'public.can_manage_note_folders()', 'EXECUTE') THEN
    violations := violations || ' anon-lost:public.can_manage_note_folders()';
  END IF;

  -- set_calendar_event_updated_at must not resolve names through the caller's search_path.
  IF NOT coalesce((SELECT 'search_path=""' = ANY (proconfig) OR 'search_path=' = ANY (proconfig)
                   FROM pg_proc WHERE oid = to_regprocedure('public.set_calendar_event_updated_at()')), false) THEN
    violations := violations || ' search_path-not-empty:public.set_calendar_event_updated_at()';
  END IF;

  IF violations <> '' THEN
    RAISE EXCEPTION 'function EXECUTE grants do not match the target state:%', violations;
  END IF;
  RAISE NOTICE 'function EXECUTE grants: ok';
END $$;
