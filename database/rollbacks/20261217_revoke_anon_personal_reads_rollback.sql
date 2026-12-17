-- Restores anon SELECT on exactly the tables recorded in
-- security_backup.anon_personal_select_snapshot_20261217 by
-- database/migrations/20261217_revoke_anon_personal_reads.sql.
-- Use only if the migration causes a regression that cannot be fixed forward. It reopens the
-- anonymous read path that the migration closes. The snapshot table is kept for audit.
BEGIN;

-- Pre-check: the snapshot must exist. An empty snapshot means nothing was recorded, so stop.
DO $$
BEGIN
  IF to_regclass('security_backup.anon_personal_select_snapshot_20261217') IS NULL THEN
    RAISE EXCEPTION 'Rollback pre-check failed: snapshot table is missing';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM security_backup.anon_personal_select_snapshot_20261217) THEN
    RAISE EXCEPTION 'Rollback pre-check failed: snapshot table is empty';
  END IF;
END $$;

DO $$
DECLARE
  r record;
BEGIN
  FOR r IN SELECT table_name FROM security_backup.anon_personal_select_snapshot_20261217 LOOP
    EXECUTE format('GRANT SELECT ON public.%I TO anon', r.table_name);
  END LOOP;
END $$;

COMMIT;
