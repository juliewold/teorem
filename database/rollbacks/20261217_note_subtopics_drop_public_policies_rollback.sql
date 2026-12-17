-- Emergency rollback for database/migrations/20261217_note_subtopics_drop_public_policies.sql.
--
-- Restores the three legacy PERMISSIVE write policies exactly as they were in
-- production on 2026-12-17. This re-creates the "RLS Policy Always True" findings
-- from the Security Advisor. The restrictive admin guards still prevent non-admin
-- writes. Use only if the migration breaks administrator functionality and cannot
-- be fixed forward.
--
-- Does not restore dropped data. The migration dropped policies only, not rows.
BEGIN;

DROP POLICY IF EXISTS "Allow public delete access to note_subtopics" ON public.note_subtopics;
CREATE POLICY "Allow public delete access to note_subtopics" ON public.note_subtopics
  AS PERMISSIVE FOR DELETE TO public USING (true);

DROP POLICY IF EXISTS "Allow public insert access to note_subtopics" ON public.note_subtopics;
CREATE POLICY "Allow public insert access to note_subtopics" ON public.note_subtopics
  AS PERMISSIVE FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update access to note_subtopics" ON public.note_subtopics;
CREATE POLICY "Allow public update access to note_subtopics" ON public.note_subtopics
  AS PERMISSIVE FOR UPDATE TO public USING (true) WITH CHECK (true);

COMMIT;
