-- Removes three legacy PERMISSIVE write policies on note_subtopics that the
-- Supabase Security Advisor reports as "RLS Policy Always True". They are not
-- defined in this repository; their names come from the production advisor.
--
-- Writes remain governed by the admin policies and RESTRICTIVE guards from
-- 20261013_shared_note_admin.sql. SELECT policies, table grants and all other
-- policies are not modified.
--
-- Requires 20261013_note_folder_admin.sql and 20261013_shared_note_admin.sql.
-- The migration aborts before changing anything if those policies are missing.
BEGIN;

DO $$
DECLARE
  missing text[];
BEGIN
  SELECT array_agg(required.policyname ORDER BY required.policyname) INTO missing
  FROM (VALUES
    ('note_subtopics_admin_insert', 'PERMISSIVE'),
    ('note_subtopics_admin_insert_guard', 'RESTRICTIVE'),
    ('note_subtopics_admin_update', 'PERMISSIVE'),
    ('note_subtopics_admin_update_guard', 'RESTRICTIVE'),
    ('note_subtopics_admin_delete', 'PERMISSIVE'),
    ('note_subtopics_admin_delete_guard', 'RESTRICTIVE')
  ) AS required(policyname, expected_type)
  WHERE NOT EXISTS (
    SELECT 1
    FROM pg_catalog.pg_policies p
    WHERE p.schemaname = 'public'
      AND p.tablename = 'note_subtopics'
      AND p.policyname = required.policyname
      AND p.permissive = required.expected_type
  );

  IF missing IS NOT NULL THEN
    RAISE EXCEPTION 'Cannot drop legacy note_subtopics policies: missing admin/guard policies %', missing
      USING ERRCODE = '42704';
  END IF;
END $$;

DROP POLICY IF EXISTS "Allow public delete access to note_subtopics" ON public.note_subtopics;
DROP POLICY IF EXISTS "Allow public insert access to note_subtopics" ON public.note_subtopics;
DROP POLICY IF EXISTS "Allow public update access to note_subtopics" ON public.note_subtopics;

COMMIT;
