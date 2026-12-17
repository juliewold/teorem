-- ONLY in an empty disposable local database. Synthetic fixtures; never run against Supabase.
-- Reproduces production after 20261013_shared_note_admin.sql, including the three legacy
-- PERMISSIVE write policies reported by the Security Advisor, then applies
-- 20261217_note_subtopics_drop_public_policies.sql and checks that:
--   * anonymous users and readers cannot write course content or escalate roles, before and after;
--   * administrators can still create, change and delete notes and note_subtopics links;
--   * read access and all other policies are unchanged.
\set ON_ERROR_STOP on
-- Supabase provides these roles; a plain PostgreSQL cluster must create them once.
DO $$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='anon') THEN CREATE ROLE anon NOLOGIN; END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='authenticated') THEN CREATE ROLE authenticated NOLOGIN; END IF;
END $$;
\ir folder-admin.sql
CREATE TABLE notes(id uuid PRIMARY KEY, subject_id text, folder_id uuid REFERENCES note_folders(id), title text, content text, subtopic_id uuid);
CREATE TABLE note_subtopics(note_id uuid REFERENCES notes(id), subtopic_id uuid, PRIMARY KEY(note_id,subtopic_id));
INSERT INTO notes VALUES ('00000000-0000-0000-0000-000000000021','subject','00000000-0000-0000-0000-000000000011','Shared','Original',NULL);
INSERT INTO note_subtopics VALUES ('00000000-0000-0000-0000-000000000021','00000000-0000-0000-0000-000000000031');
GRANT SELECT,INSERT,UPDATE,DELETE ON notes,note_subtopics TO anon,authenticated;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE note_subtopics ENABLE ROW LEVEL SECURITY;
-- Legacy notes policy kept as in the existing shared-note test fixture.
CREATE POLICY legacy_notes ON notes TO anon,authenticated USING(true) WITH CHECK(true);
-- Production read policy (pg_policies, 2026-12-17). It must survive the migration.
CREATE POLICY "Allow public read access to note_subtopics" ON note_subtopics FOR SELECT TO public USING(true);
-- The three policies reported by Security Advisor as "RLS Policy Always True".
CREATE POLICY "Allow public insert access to note_subtopics" ON note_subtopics FOR INSERT TO public WITH CHECK(true);
CREATE POLICY "Allow public update access to note_subtopics" ON note_subtopics FOR UPDATE TO public USING(true) WITH CHECK(true);
CREATE POLICY "Allow public delete access to note_subtopics" ON note_subtopics FOR DELETE TO public USING(true);
\ir ../database/migrations/20261013_shared_note_admin.sql

-- Shared attack script. Runs under the caller's role (anon or authenticated reader).
CREATE FUNCTION public.test_non_admin_attempts() RETURNS void LANGUAGE plpgsql AS $$
DECLARE affected integer;
BEGIN
 IF (SELECT count(*) FROM notes) <> 1 OR (SELECT count(*) FROM note_subtopics) <> 1 THEN RAISE EXCEPTION 'Read access changed'; END IF;

 BEGIN
  INSERT INTO notes(id,subject_id,title) VALUES ('00000000-0000-0000-0000-000000000022','subject','Forbidden');
  RAISE EXCEPTION 'Non-admin created note';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 UPDATE notes SET content='Forbidden',title='Forbidden',folder_id=NULL,subject_id='other',subtopic_id='00000000-0000-0000-0000-000000000032';
 GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected<>0 THEN RAISE EXCEPTION 'Non-admin edited or moved note'; END IF;
 DELETE FROM notes; GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected<>0 THEN RAISE EXCEPTION 'Non-admin deleted note'; END IF;

 BEGIN
  INSERT INTO note_subtopics VALUES ('00000000-0000-0000-0000-000000000021','00000000-0000-0000-0000-000000000032');
  RAISE EXCEPTION 'Non-admin linked note';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 UPDATE note_subtopics SET subtopic_id='00000000-0000-0000-0000-000000000032'; GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected<>0 THEN RAISE EXCEPTION 'Non-admin changed placement'; END IF;
 DELETE FROM note_subtopics; GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected<>0 THEN RAISE EXCEPTION 'Non-admin removed placement'; END IF;

 -- Role escalation must be rejected by protect_profile_admin_role, for the reader and for anon.
 BEGIN
  UPDATE profiles SET role='admin' WHERE id='00000000-0000-0000-0000-000000000002';
  RAISE EXCEPTION 'Self-promotion allowed';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN
  INSERT INTO profiles(id,role,username) VALUES ('00000000-0000-0000-0000-000000000003','admin','Injected');
  RAISE EXCEPTION 'Admin profile inserted by non-admin';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
GRANT EXECUTE ON FUNCTION public.test_non_admin_attempts() TO anon, authenticated;

-- BEFORE the migration: the legacy policies exist, and the restrictive guards must already block them.
DO $$ BEGIN
 IF (SELECT count(*) FROM pg_policies WHERE schemaname='public' AND tablename='note_subtopics'
     AND policyname IN ('Allow public delete access to note_subtopics','Allow public insert access to note_subtopics','Allow public update access to note_subtopics')) <> 3
 THEN RAISE EXCEPTION 'Fixture does not reproduce the three legacy policies'; END IF;
END $$;
SET ROLE anon;
SELECT public.test_non_admin_attempts();
RESET ROLE;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
SELECT public.test_non_admin_attempts();
RESET ROLE;
DO $$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM notes WHERE title='Shared' AND content='Original') THEN RAISE EXCEPTION 'Pre-migration attack changed note'; END IF;
END $$;

-- Apply the migration under test, twice to prove it is idempotent.
\ir ../database/migrations/20261217_note_subtopics_drop_public_policies.sql
\ir ../database/migrations/20261217_note_subtopics_drop_public_policies.sql

-- AFTER the migration: exactly the three legacy policies are gone and everything else is kept.
DO $$ BEGIN
 IF EXISTS(SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='note_subtopics'
           AND policyname IN ('Allow public delete access to note_subtopics','Allow public insert access to note_subtopics','Allow public update access to note_subtopics'))
 THEN RAISE EXCEPTION 'Legacy note_subtopics write policy still present'; END IF;
 IF (SELECT array_agg(policyname::text ORDER BY policyname::text) FROM pg_policies WHERE schemaname='public' AND tablename='note_subtopics')
    IS DISTINCT FROM ARRAY[
      'Allow public read access to note_subtopics',
      'note_subtopics_admin_delete', 'note_subtopics_admin_delete_guard',
      'note_subtopics_admin_insert', 'note_subtopics_admin_insert_guard',
      'note_subtopics_admin_update', 'note_subtopics_admin_update_guard']::text[]
 THEN RAISE EXCEPTION 'Unexpected policy set on note_subtopics after migration'; END IF;
 IF NOT (SELECT relrowsecurity FROM pg_class WHERE oid='public.note_subtopics'::regclass)
 THEN RAISE EXCEPTION 'RLS disabled on note_subtopics'; END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_policies WHERE tablename='note_subtopics' AND policyname='Allow public read access to note_subtopics')
 THEN RAISE EXCEPTION 'Read policy was removed'; END IF;
END $$;

SET ROLE anon;
SELECT public.test_non_admin_attempts();
RESET ROLE;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
SELECT public.test_non_admin_attempts();
RESET ROLE;

-- Administrators keep full write access to notes and placements.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
DO $$ DECLARE affected integer; BEGIN
 INSERT INTO notes(id,subject_id,title) VALUES ('00000000-0000-0000-0000-000000000022','subject','New');
 UPDATE notes SET content='Admin edit',folder_id='00000000-0000-0000-0000-000000000012' WHERE id='00000000-0000-0000-0000-000000000021';
 GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected<>1 THEN RAISE EXCEPTION 'Admin could not edit note'; END IF;
 INSERT INTO note_subtopics VALUES ('00000000-0000-0000-0000-000000000022','00000000-0000-0000-0000-000000000031');
 UPDATE note_subtopics SET subtopic_id='00000000-0000-0000-0000-000000000032' WHERE note_id='00000000-0000-0000-0000-000000000022';
 GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected<>1 THEN RAISE EXCEPTION 'Admin could not change placement'; END IF;
 -- Replace-placements pattern used by the client: delete, then insert.
 DELETE FROM note_subtopics WHERE note_id='00000000-0000-0000-0000-000000000022';
 INSERT INTO note_subtopics VALUES ('00000000-0000-0000-0000-000000000022','00000000-0000-0000-0000-000000000031');
 DELETE FROM note_subtopics WHERE note_id='00000000-0000-0000-0000-000000000022';
 DELETE FROM notes WHERE id='00000000-0000-0000-0000-000000000022';
 GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected<>1 THEN RAISE EXCEPTION 'Admin could not delete note'; END IF;
 IF NOT EXISTS(SELECT 1 FROM notes WHERE content='Admin edit' AND folder_id='00000000-0000-0000-0000-000000000012') THEN RAISE EXCEPTION 'Admin edit was lost'; END IF;
END $$;
RESET ROLE;

-- Final state: the fixture is unchanged by the attack attempts and the role protection held.
DO $$ BEGIN
 IF (SELECT count(*) FROM notes) <> 1 OR (SELECT count(*) FROM note_subtopics) <> 1 THEN RAISE EXCEPTION 'Final row counts changed'; END IF;
 IF EXISTS(SELECT 1 FROM profiles WHERE id IN ('00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000003') AND role='admin')
 THEN RAISE EXCEPTION 'Role escalation persisted'; END IF;
END $$;

DROP FUNCTION public.test_non_admin_attempts();
SELECT 'PASS: legacy public write policies removed; anon/reader writes and escalation blocked; admin writes and reads preserved';
