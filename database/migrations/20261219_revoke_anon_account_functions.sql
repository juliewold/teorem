-- Removes EXECUTE from anon and PUBLIC on the account deletion functions and on review_concept_action.
--
-- Why: database/migrations/20261101_account_deletion.sql and 20261020_concept_review_actions.sql
-- already revoke these functions from anon, but the local test database still gives anon
-- EXECUTE on them. This migration sets that state explicitly, so the result does not depend on
-- how the database was restored.
--
-- Not changed: authenticated keeps EXECUTE on review_concept_action (the concept review screen
-- calls it), and service_role keeps EXECUTE on account_deletion_preflight (the delete-account
-- function calls it with the secret key). username_available and can_manage_note_folders stay
-- anon-executable on purpose (see 20261217_revoke_anon_function_execute.sql).
--
-- Rollback: database/rollbacks/20261219_revoke_anon_account_functions_rollback.sql
BEGIN;

REVOKE EXECUTE ON FUNCTION public.account_deletion_preflight(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.account_deletion_shared_attribution() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.account_deletion_targets() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.delete_account_personal_data() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.review_concept_action(text, jsonb, text, jsonb) FROM PUBLIC, anon;

-- Post-check: anon and PUBLIC have no EXECUTE on these functions, and the callers keep theirs.
DO $$
DECLARE
  bad text := '';
BEGIN
  IF has_function_privilege('anon', 'public.account_deletion_preflight(uuid)', 'EXECUTE')
     OR has_function_privilege('anon', 'public.account_deletion_shared_attribution()', 'EXECUTE')
     OR has_function_privilege('anon', 'public.account_deletion_targets()', 'EXECUTE')
     OR has_function_privilege('anon', 'public.delete_account_personal_data()', 'EXECUTE')
     OR has_function_privilege('anon', 'public.review_concept_action(text, jsonb, text, jsonb)', 'EXECUTE') THEN
    bad := bad || ' anon';
  END IF;
  IF NOT has_function_privilege('service_role', 'public.account_deletion_preflight(uuid)', 'EXECUTE') THEN
    bad := bad || ' service_role(preflight)';
  END IF;
  IF NOT has_function_privilege('authenticated', 'public.review_concept_action(text, jsonb, text, jsonb)', 'EXECUTE') THEN
    bad := bad || ' authenticated(review_concept_action)';
  END IF;
  IF bad <> '' THEN
    RAISE EXCEPTION 'Post-check failed:%', bad;
  END IF;
END $$;

COMMIT;
