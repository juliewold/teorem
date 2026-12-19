-- Restores EXECUTE for anon on the five functions changed by
-- database/migrations/20261219_revoke_anon_account_functions.sql. Use only if the migration
-- causes a regression that cannot be fixed forward. It reopens the exposure that migration
-- closes. Authenticated and service_role grants are not changed.
BEGIN;

GRANT EXECUTE ON FUNCTION public.account_deletion_preflight(uuid) TO anon;
GRANT EXECUTE ON FUNCTION public.account_deletion_shared_attribution() TO anon;
GRANT EXECUTE ON FUNCTION public.account_deletion_targets() TO anon;
GRANT EXECUTE ON FUNCTION public.delete_account_personal_data() TO anon;
GRANT EXECUTE ON FUNCTION public.review_concept_action(text, jsonb, text, jsonb) TO anon;

COMMIT;
