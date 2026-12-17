-- Removes table privileges from anon and authenticated that PostgREST never uses, removes
-- anonymous writes, and closes the three *_backup_20260910 tables to the API.
--
-- Why: Supabase grants anon and authenticated every table privilege by default (SELECT,
-- INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN). PostgREST exposes
-- only SELECT, INSERT, UPDATE and DELETE, and RLS decides which rows each role may use.
-- This migration removes privileges no caller can use through the API, and anonymous
-- writes, which no policy allows. Row access is unchanged, so authenticated users keep
-- their existing SELECT, INSERT, UPDATE and DELETE privileges.
--
-- Not changed: anon SELECT on public tables (catalog pages are read anonymously and RLS
-- still limits private tables); authenticated DML; service_role.
--
-- Snapshot: the exact anon and authenticated privileges on public tables are stored in
-- security_backup.grant_snapshot_20261217 before anything changes. The schema is not
-- exposed by PostgREST, and anon and authenticated get no privileges on it.
-- Rollback: database/rollbacks/20261217_revoke_table_grants_rollback.sql
BEGIN;

-- Pre-check: the snapshot must not exist yet, so a second run cannot overwrite it.
DO $$
BEGIN
  IF to_regclass('security_backup.grant_snapshot_20261217') IS NOT NULL THEN
    RAISE EXCEPTION 'Pre-check failed: security_backup.grant_snapshot_20261217 already exists';
  END IF;
END $$;

CREATE SCHEMA IF NOT EXISTS security_backup;
REVOKE ALL ON SCHEMA security_backup FROM PUBLIC, anon, authenticated;

CREATE TABLE security_backup.grant_snapshot_20261217 (
  table_name text NOT NULL,
  grantee text NOT NULL,
  privilege_type text NOT NULL,
  PRIMARY KEY (table_name, grantee, privilege_type)
);
REVOKE ALL ON security_backup.grant_snapshot_20261217 FROM PUBLIC, anon, authenticated;

INSERT INTO security_backup.grant_snapshot_20261217 (table_name, grantee, privilege_type)
SELECT c.relname, r.rolname, a.privilege_type
FROM pg_catalog.pg_class c
JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
CROSS JOIN LATERAL aclexplode(coalesce(c.relacl, acldefault('r', c.relowner))) a
JOIN pg_catalog.pg_roles r ON r.oid = a.grantee
WHERE n.nspname = 'public' AND c.relkind = 'r' AND r.rolname IN ('anon', 'authenticated');

-- Unused privileges on every public table.
DO $$
DECLARE
  t record;
BEGIN
  FOR t IN SELECT c.relname AS name FROM pg_catalog.pg_class c
           JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
           WHERE n.nspname = 'public' AND c.relkind = 'r' LOOP
    EXECUTE format('REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public.%I FROM anon, authenticated', t.name);
    EXECUTE format('REVOKE INSERT, UPDATE, DELETE ON public.%I FROM anon', t.name);
  END LOOP;
END $$;

-- Backup tables: no policies, no API use. Remove every privilege from the API roles.
REVOKE ALL ON public.study_topics_backup_20260910 FROM anon, authenticated;
REVOKE ALL ON public.study_topic_items_backup_20260910 FROM anon, authenticated;
REVOKE ALL ON public.study_topic_resources_backup_20260910 FROM anon, authenticated;

-- Future tables created by postgres (the migration role) must not grant these to anon or authenticated.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLES FROM anon;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLES FROM authenticated;

-- Post-check: no anonymous write, and no unused privilege for either role, on any public table.
DO $$
DECLARE
  t record;
  bad text := '';
BEGIN
  FOR t IN SELECT c.relname AS name FROM pg_catalog.pg_class c
           JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
           WHERE n.nspname = 'public' AND c.relkind = 'r' LOOP
    IF has_table_privilege('anon', 'public.' || quote_ident(t.name), 'INSERT')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'UPDATE')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'DELETE')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'TRUNCATE')
       OR has_table_privilege('authenticated', 'public.' || quote_ident(t.name), 'TRUNCATE')
       OR has_table_privilege('authenticated', 'public.' || quote_ident(t.name), 'MAINTAIN') THEN
      bad := bad || ' ' || t.name;
    END IF;
  END LOOP;
  IF bad <> '' THEN
    RAISE EXCEPTION 'Post-check failed, privileges remain on:%', bad;
  END IF;
END $$;

COMMIT;
