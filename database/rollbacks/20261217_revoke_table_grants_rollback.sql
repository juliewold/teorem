-- Restores the anon and authenticated table privileges recorded in
-- security_backup.grant_snapshot_20261217 by database/migrations/20261217_revoke_table_grants.sql,
-- and resets the default privileges for tables created by postgres to the Supabase defaults.
-- Use only if the migration causes a regression that cannot be fixed forward. It reopens the
-- exposure that migration closes. The snapshot table is kept for audit.
BEGIN;

-- Pre-check: the snapshot must exist and must not be empty.
DO $$
BEGIN
  IF to_regclass('security_backup.grant_snapshot_20261217') IS NULL THEN
    RAISE EXCEPTION 'Rollback pre-check failed: snapshot table is missing';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM security_backup.grant_snapshot_20261217) THEN
    RAISE EXCEPTION 'Rollback pre-check failed: snapshot table is empty';
  END IF;
END $$;

-- Clear anon and authenticated on every public table, then grant back exactly the snapshot.
DO $$
DECLARE
  t record;
  g record;
BEGIN
  FOR t IN SELECT c.relname AS name FROM pg_catalog.pg_class c
           JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
           WHERE n.nspname = 'public' AND c.relkind = 'r' LOOP
    EXECUTE format('REVOKE ALL ON public.%I FROM anon, authenticated', t.name);
  END LOOP;

  FOR g IN SELECT table_name, grantee, privilege_type FROM security_backup.grant_snapshot_20261217 LOOP
    EXECUTE format('GRANT %s ON public.%I TO %I', g.privilege_type, g.table_name, g.grantee);
  END LOOP;
END $$;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLES TO anon, authenticated;

COMMIT;
