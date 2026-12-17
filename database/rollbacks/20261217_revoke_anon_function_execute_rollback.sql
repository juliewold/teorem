-- Restores the EXECUTE grants recorded in security_backup.function_acl_snapshot_20261217 by
-- database/migrations/20261217_revoke_anon_function_execute.sql, and resets the search_path of
-- set_calendar_event_updated_at. Use only if the migration causes a regression that cannot be
-- fixed forward. It reopens the exposure that migration closes. The snapshot table is kept for audit.
BEGIN;

-- Pre-check: the snapshot must exist and must not be empty.
DO $$
BEGIN
  IF to_regclass('security_backup.function_acl_snapshot_20261217') IS NULL THEN
    RAISE EXCEPTION 'Rollback pre-check failed: snapshot table is missing';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM security_backup.function_acl_snapshot_20261217) THEN
    RAISE EXCEPTION 'Rollback pre-check failed: snapshot table is empty';
  END IF;
END $$;

-- Clear PUBLIC, anon and authenticated on each affected function, then grant back exactly the snapshot.
DO $$
DECLARE
  f record;
  g record;
BEGIN
  FOR f IN SELECT DISTINCT function_signature FROM security_backup.function_acl_snapshot_20261217 LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated', f.function_signature);
  END LOOP;

  FOR g IN SELECT function_signature, grantee, privilege_type FROM security_backup.function_acl_snapshot_20261217 LOOP
    IF g.grantee = 'PUBLIC' THEN
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO PUBLIC', g.function_signature);
    ELSE
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO %I', g.function_signature, g.grantee);
    END IF;
  END LOOP;
END $$;

ALTER FUNCTION public.set_calendar_event_updated_at() RESET search_path;

COMMIT;
