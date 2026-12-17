-- Asserts table privileges after database/migrations/20261217_revoke_table_grants.sql.
-- Run against the local stack after tests/security/setup_local.sh. Fails with a list of violations.
--   psql <local url> -X -v ON_ERROR_STOP=1 -f tests/security/table-grants.sql
-- RLS still decides which rows anon and authenticated see or change. These grants only remove
-- privileges that PostgREST does not use, plus anonymous writes, which no policy allows.
DO $$
DECLARE
  t record;
  violations text := '';
  backup text;
BEGIN
  FOR t IN SELECT c.relname AS name FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
           WHERE n.nspname = 'public' AND c.relkind = 'r' LOOP
    -- Never used through PostgREST; never needed by the app.
    IF has_table_privilege('anon', 'public.' || quote_ident(t.name), 'TRUNCATE')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'REFERENCES')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'TRIGGER')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'MAINTAIN') THEN
      violations := violations || ' anon-extra:' || t.name;
    END IF;
    IF has_table_privilege('authenticated', 'public.' || quote_ident(t.name), 'TRUNCATE')
       OR has_table_privilege('authenticated', 'public.' || quote_ident(t.name), 'REFERENCES')
       OR has_table_privilege('authenticated', 'public.' || quote_ident(t.name), 'TRIGGER')
       OR has_table_privilege('authenticated', 'public.' || quote_ident(t.name), 'MAINTAIN') THEN
      violations := violations || ' authenticated-extra:' || t.name;
    END IF;
    -- anon may never write. Every write policy in this database is TO authenticated, and the
    -- restrictive guards also name anon, so anonymous writes are denied by policy as well.
    IF has_table_privilege('anon', 'public.' || quote_ident(t.name), 'INSERT')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'UPDATE')
       OR has_table_privilege('anon', 'public.' || quote_ident(t.name), 'DELETE') THEN
      violations := violations || ' anon-write:' || t.name;
    END IF;
  END LOOP;

  -- Backup tables hold no policies and must not be reachable through the API at all.
  FOREACH backup IN ARRAY ARRAY['study_topics_backup_20260910', 'study_topic_items_backup_20260910',
                                'study_topic_resources_backup_20260910'] LOOP
    IF to_regclass('public.' || backup) IS NULL THEN
      violations := violations || ' missing:' || backup;
    ELSIF has_table_privilege('anon', 'public.' || backup, 'SELECT')
       OR has_table_privilege('authenticated', 'public.' || backup, 'SELECT') THEN
      violations := violations || ' reachable:' || backup;
    END IF;
  END LOOP;

  -- Future tables created by postgres (the migration role) must not grant anon writes or the unused privileges.
  IF EXISTS (
    SELECT 1 FROM pg_default_acl d
    JOIN pg_namespace n ON n.oid = d.defaclnamespace
    CROSS JOIN LATERAL aclexplode(d.defaclacl) a
    WHERE d.defaclrole = 'postgres'::regrole AND d.defaclobjtype = 'r' AND n.nspname = 'public'
      AND a.grantee = 'anon'::regrole
      AND a.privilege_type IN ('INSERT', 'UPDATE', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER', 'MAINTAIN')
  ) THEN
    violations := violations || ' default-acl-anon-write';
  END IF;

  IF violations <> '' THEN
    RAISE EXCEPTION 'table grants do not match the target state:%', violations;
  END IF;
  RAISE NOTICE 'table grants: ok';
END $$;
