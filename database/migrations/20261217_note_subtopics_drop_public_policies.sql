-- Removes three legacy PERMISSIVE write policies on public.note_subtopics that the
-- Supabase Security Advisor reports as "RLS Policy Always True".
--
-- Production state was verified with pg_policies on 2026-12-17. The complete
-- expected policy set is checked before anything is changed. Any extra policy,
-- missing policy or definition mismatch aborts the transaction.
--
-- Kept unchanged:
--   * "Allow public read access to note_subtopics" (SELECT);
--   * note_subtopics_admin_{insert,update,delete} (PERMISSIVE, authenticated);
--   * note_subtopics_admin_{insert,update,delete}_guard (RESTRICTIVE, anon,authenticated).
--
-- Requires 20261013_note_folder_admin.sql and 20261013_shared_note_admin.sql.
-- Running this file again is safe: the three legacy policies may already be absent.
BEGIN;

DO $$
DECLARE
  unexpected text[];
  missing text[];
  mismatched text[];
BEGIN
  WITH expected(policyname, permissive, cmd, roles, qual, with_check, legacy) AS (VALUES
    ('Allow public read access to note_subtopics',   'PERMISSIVE',  'SELECT', '{public}'::text[],             'true',                     NULL,                        false),
    ('Allow public delete access to note_subtopics', 'PERMISSIVE',  'DELETE', '{public}'::text[],             'true',                     NULL,                        true),
    ('Allow public insert access to note_subtopics', 'PERMISSIVE',  'INSERT', '{public}'::text[],             NULL,                       'true',                      true),
    ('Allow public update access to note_subtopics', 'PERMISSIVE',  'UPDATE', '{public}'::text[],             'true',                     'true',                      true),
    ('note_subtopics_admin_delete',                  'PERMISSIVE',  'DELETE', '{authenticated}'::text[],      'can_manage_note_folders()', NULL,                        false),
    ('note_subtopics_admin_delete_guard',            'RESTRICTIVE', 'DELETE', '{anon,authenticated}'::text[], 'can_manage_note_folders()', NULL,                        false),
    ('note_subtopics_admin_insert',                  'PERMISSIVE',  'INSERT', '{authenticated}'::text[],      NULL,                       'can_manage_note_folders()', false),
    ('note_subtopics_admin_insert_guard',            'RESTRICTIVE', 'INSERT', '{anon,authenticated}'::text[], NULL,                       'can_manage_note_folders()', false),
    ('note_subtopics_admin_update',                  'PERMISSIVE',  'UPDATE', '{authenticated}'::text[],      'can_manage_note_folders()', 'can_manage_note_folders()', false),
    ('note_subtopics_admin_update_guard',            'RESTRICTIVE', 'UPDATE', '{anon,authenticated}'::text[], 'can_manage_note_folders()', 'can_manage_note_folders()', false)
  ),
  actual AS (
    SELECT p.policyname::text AS policyname,
           p.permissive::text AS permissive,
           p.cmd::text AS cmd,
           ARRAY(SELECT r::text FROM unnest(p.roles) AS r ORDER BY r::text) AS roles,
           p.qual AS qual,
           p.with_check AS with_check
    FROM pg_catalog.pg_policies p
    WHERE p.schemaname = 'public' AND p.tablename = 'note_subtopics'
  )
  SELECT
    array_agg(a.policyname ORDER BY a.policyname) FILTER (WHERE e.policyname IS NULL),
    array_agg(e.policyname ORDER BY e.policyname) FILTER (WHERE a.policyname IS NULL AND NOT e.legacy),
    array_agg(e.policyname ORDER BY e.policyname) FILTER (
      WHERE a.policyname IS NOT NULL
        AND (a.permissive <> e.permissive OR a.cmd <> e.cmd OR a.roles <> e.roles
             OR a.qual IS DISTINCT FROM e.qual OR a.with_check IS DISTINCT FROM e.with_check))
  INTO unexpected, missing, mismatched
  FROM actual a
  FULL JOIN expected e ON e.policyname = a.policyname;

  IF unexpected IS NOT NULL OR missing IS NOT NULL OR mismatched IS NOT NULL THEN
    RAISE EXCEPTION 'note_subtopics policies differ from the verified production state: unexpected=%, missing=%, mismatched=%',
      unexpected, missing, mismatched;
  END IF;
END $$;

DROP POLICY IF EXISTS "Allow public delete access to note_subtopics" ON public.note_subtopics;
DROP POLICY IF EXISTS "Allow public insert access to note_subtopics" ON public.note_subtopics;
DROP POLICY IF EXISTS "Allow public update access to note_subtopics" ON public.note_subtopics;

DO $$
DECLARE
  remaining integer;
  legacy_left integer;
BEGIN
  SELECT count(*), count(*) FILTER (WHERE p.policyname LIKE 'Allow public % access to note_subtopics'
                                      AND p.policyname <> 'Allow public read access to note_subtopics')
  INTO remaining, legacy_left
  FROM pg_catalog.pg_policies p
  WHERE p.schemaname = 'public' AND p.tablename = 'note_subtopics';

  IF remaining <> 7 OR legacy_left <> 0 THEN
    RAISE EXCEPTION 'Unexpected note_subtopics policy state after cleanup: % policies, % legacy write policies left',
      remaining, legacy_left;
  END IF;
END $$;

COMMIT;
