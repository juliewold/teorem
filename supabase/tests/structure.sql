-- One row per structural object: kind, name and full definition. Read-only.
-- run.py uses it to compare two databases object by object, and to check that tests leave no trace.
WITH app AS (
  SELECT oid, nspname FROM pg_namespace
  WHERE nspname IN ('public', 'private', 'account_deletion_internal', 'security_backup', 'study_access')
), rel AS (
  SELECT c.*, n.nspname FROM pg_class c JOIN app n ON n.oid = c.relnamespace
), acl AS (
  SELECT 'schema' AS object, n.nspname::text AS name, a.* FROM app n
    CROSS JOIN LATERAL aclexplode((SELECT coalesce(nspacl, acldefault('n', nspowner)) FROM pg_namespace WHERE oid = n.oid)) a
  UNION ALL
  SELECT CASE WHEN c.relkind = 'S' THEN 'sequence' ELSE 'table' END, c.nspname || '.' || c.relname, a.* FROM rel c
    CROSS JOIN LATERAL aclexplode(coalesce(c.relacl, acldefault(CASE WHEN c.relkind = 'S' THEN 's' ELSE 'r' END::"char", c.relowner))) a
    WHERE c.relkind IN ('r', 'p', 'v', 'm', 'S')
  UNION ALL
  SELECT 'column', c.nspname || '.' || c.relname || '.' || t.attname, a.* FROM rel c
    JOIN pg_attribute t ON t.attrelid = c.oid AND t.attacl IS NOT NULL AND NOT t.attisdropped
    CROSS JOIN LATERAL aclexplode(t.attacl) a
  UNION ALL
  SELECT 'function', p.oid::regprocedure::text, a.* FROM pg_proc p JOIN app n ON n.oid = p.pronamespace
    CROSS JOIN LATERAL aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a
), objects (kind, name, definition) AS (
  SELECT 'schema', nspname::text, pg_get_userbyid(nspowner)::text FROM pg_namespace WHERE oid IN (SELECT oid FROM app)
  UNION ALL
  SELECT 'extension', e.extname::text, n.nspname::text FROM pg_extension e JOIN pg_namespace n ON n.oid = e.extnamespace
  UNION ALL
  SELECT 'table', nspname || '.' || relname, concat_ws(' ', relkind::text, relpersistence::text, 'owner=' || pg_get_userbyid(relowner), array_to_string(reloptions, ','),
         CASE WHEN relkind IN ('v', 'm') THEN pg_get_viewdef(oid) END) FROM rel WHERE relkind IN ('r', 'p', 'v', 'm', 'S')
  UNION ALL
  SELECT 'row level security', nspname || '.' || relname, 'enabled=' || relrowsecurity || ' forced=' || relforcerowsecurity FROM rel WHERE relkind IN ('r', 'p')
  UNION ALL
  SELECT 'column', c.nspname || '.' || c.relname || '.' || a.attname,
         concat_ws(' ', format_type(a.atttypid, a.atttypmod), CASE WHEN a.attnotnull THEN 'not null' END,
                   'default ' || pg_get_expr(d.adbin, d.adrelid), 'identity=' || nullif(a.attidentity::text, ''), 'generated=' || nullif(a.attgenerated::text, ''))
    FROM rel c JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum > 0 AND NOT a.attisdropped
    LEFT JOIN pg_attrdef d ON d.adrelid = c.oid AND d.adnum = a.attnum WHERE c.relkind IN ('r', 'p', 'v', 'm')
  UNION ALL
  SELECT 'constraint', c.nspname || '.' || c.relname || '.' || k.conname, pg_get_constraintdef(k.oid) || ' validated=' || k.convalidated
    FROM pg_constraint k JOIN rel c ON c.oid = k.conrelid
  UNION ALL
  SELECT 'index', c.nspname || '.' || c.relname, pg_get_indexdef(c.oid) || ' valid=' || i.indisvalid FROM rel c JOIN pg_index i ON i.indexrelid = c.oid
  UNION ALL
  SELECT 'function', p.oid::regprocedure::text, 'owner=' || pg_get_userbyid(p.proowner) || ' ' || pg_get_functiondef(p.oid)
    FROM pg_proc p JOIN app n ON n.oid = p.pronamespace
  UNION ALL
  SELECT 'trigger', t.tgrelid::regclass::text || '.' || t.tgname, pg_get_triggerdef(t.oid) || ' enabled=' || t.tgenabled::text
    FROM pg_trigger t JOIN pg_class c ON c.oid = t.tgrelid JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE NOT t.tgisinternal AND (n.oid IN (SELECT oid FROM app) OR t.tgfoid IN (SELECT p.oid FROM pg_proc p WHERE p.pronamespace IN (SELECT oid FROM app)))
  UNION ALL
  SELECT CASE WHEN schemaname = 'storage' THEN 'storage policy' ELSE 'policy' END, schemaname || '.' || tablename || '.' || policyname,
         concat_ws(' ', permissive, cmd, array_to_string(roles, ','), 'using ' || qual, 'check ' || with_check)
    FROM pg_policies WHERE schemaname IN (SELECT nspname FROM app) OR schemaname IN ('storage', 'auth', 'realtime')
  UNION ALL
  SELECT 'storage bucket', id, concat_ws(' ', 'public=' || public, file_size_limit, array_to_string(allowed_mime_types, ',')) FROM storage.buckets
  UNION ALL
  SELECT 'grant on ' || object, name || ' to ' || CASE WHEN grantee = 0 THEN 'PUBLIC' ELSE pg_get_userbyid(grantee)::text END,
         string_agg(privilege_type || CASE WHEN is_grantable THEN '*' ELSE '' END, ',' ORDER BY privilege_type) FROM acl GROUP BY object, name, grantee
  UNION ALL
  SELECT 'default privileges', pg_get_userbyid(defaclrole) || ' in ' || defaclnamespace::regnamespace || ' ' || defaclobjtype::text,
         (SELECT string_agg(x::text, ',' ORDER BY x::text) FROM unnest(defaclacl) x)
    FROM pg_default_acl WHERE defaclnamespace IN (SELECT oid FROM app) AND defaclrole = 'postgres'::regrole
  UNION ALL
  SELECT 'type', n.nspname || '.' || t.typname, (SELECT string_agg(e.enumlabel, ',' ORDER BY e.enumsortorder) FROM pg_enum e WHERE e.enumtypid = t.oid)
    FROM pg_type t JOIN app n ON n.oid = t.typnamespace WHERE t.typtype IN ('e', 'd')
  UNION ALL
  SELECT 'role', rolname::text, concat_ws(' ', 'login=' || rolcanlogin, 'super=' || rolsuper, 'bypassrls=' || rolbypassrls, 'inherit=' || rolinherit,
         'createrole=' || rolcreaterole, 'createdb=' || rolcreatedb, array_to_string(rolconfig, ','))
    FROM pg_roles WHERE rolname IN ('anon', 'authenticated', 'service_role', 'content_publisher')
  UNION ALL
  SELECT 'published table', pubname || ' ' || schemaname || '.' || tablename, coalesce(rowfilter, '') FROM pg_publication_tables
)
SELECT kind, name, coalesce(definition, '') AS definition FROM objects ORDER BY kind, name
