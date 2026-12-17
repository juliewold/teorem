-- One line per security-relevant state, for before/after comparisons around a migration and its rollback.
-- Covers function and table ACLs in public, default privileges, function settings and the policies of
-- public and storage. Run as postgres against the local stack.
SELECT
  'fn_acl=' || coalesce((
    SELECT md5(string_agg(x, ',' ORDER BY x)) FROM (
      SELECT n.nspname || '.' || p.proname || '(' || pg_catalog.pg_get_function_identity_arguments(p.oid) || '):'
             || coalesce(r.rolname, 'PUBLIC') || ':' || a.privilege_type AS x
      FROM pg_catalog.pg_proc p
      JOIN pg_catalog.pg_namespace n ON n.oid = p.pronamespace
      CROSS JOIN LATERAL aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a
      LEFT JOIN pg_catalog.pg_roles r ON r.oid = a.grantee
      WHERE n.nspname = 'public') s), 'none')
  || ' tbl_acl=' || coalesce((
    SELECT md5(string_agg(x, ',' ORDER BY x)) FROM (
      SELECT c.relname || ':' || coalesce(r.rolname, 'PUBLIC') || ':' || a.privilege_type AS x
      FROM pg_catalog.pg_class c
      JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
      CROSS JOIN LATERAL aclexplode(coalesce(c.relacl, acldefault('r', c.relowner))) a
      LEFT JOIN pg_catalog.pg_roles r ON r.oid = a.grantee
      WHERE n.nspname = 'public' AND c.relkind = 'r') s), 'none')
  || ' default_acl=' || coalesce((
    SELECT md5(string_agg(x, ',' ORDER BY x)) FROM (
      SELECT d.defaclobjtype::text || ':' || d.defaclacl::text AS x
      FROM pg_catalog.pg_default_acl d
      WHERE d.defaclrole = 'postgres'::regrole AND d.defaclnamespace = 'public'::regnamespace) s), 'none')
  || ' fn_config=' || coalesce((
    SELECT md5(string_agg(x, ',' ORDER BY x)) FROM (
      SELECT p.proname || ':' || coalesce(array_to_string(p.proconfig, ','), '-') AS x
      FROM pg_catalog.pg_proc p
      JOIN pg_catalog.pg_namespace n ON n.oid = p.pronamespace
      WHERE n.nspname = 'public') s), 'none')
  || ' public_policies=' || coalesce((
    SELECT md5(string_agg(x, ',' ORDER BY x)) FROM (
      SELECT tablename || ':' || policyname || ':' || permissive || ':' || cmd || ':' || coalesce(qual, '') || ':' || coalesce(with_check, '') AS x
      FROM pg_policies WHERE schemaname = 'public') s), 'none')
  || ' storage_policies=' || coalesce((
    SELECT md5(string_agg(x, ',' ORDER BY x)) FROM (
      SELECT policyname || ':' || permissive || ':' || cmd || ':' || coalesce(qual, '') || ':' || coalesce(with_check, '') AS x
      FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects') s), 'none')
  AS fingerprint;
