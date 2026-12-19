-- Tests database/migrations/20261221_restrict_course_content_writes.sql.
--
-- Run only after 20261221 is applied, and only against a database where that is intended (the isolated
-- test stack or production, after approval). It must not be run against the local workspace, where editing is on.
--   docker exec -i <container> psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 -f - < database/tests/20261221_restrict_course_content_writes_test.sql
-- The whole test runs in one transaction and ends with ROLLBACK, so it leaves no rows behind.
-- It uses the fixture subject 'publisher-test', which does not exist in the course content.

\set ON_ERROR_STOP on
BEGIN;

-- 1. Privileges. anon and authenticated may not write the five course tables. content_publisher may not either (20261223).
DO $$
DECLARE
  t text;
  r text;
  p text;
  fn text;
BEGIN
  FOREACH t IN ARRAY ARRAY['topics', 'subtopics', 'note_folders', 'notes', 'note_subtopics'] LOOP
    FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
      FOREACH p IN ARRAY ARRAY['INSERT', 'UPDATE', 'DELETE', 'TRUNCATE'] LOOP
        IF has_table_privilege(r, 'public.' || t, p) THEN
          RAISE EXCEPTION '% still has % on %', r, p, t;
        END IF;
      END LOOP;
    END LOOP;
    -- Since 20261223 the publisher writes only through the publish functions, never directly.
    FOREACH p IN ARRAY ARRAY['INSERT', 'UPDATE', 'DELETE'] LOOP
      IF has_table_privilege('content_publisher', 'public.' || t, p) THEN
        RAISE EXCEPTION 'content_publisher still has % on %', p, t;
      END IF;
    END LOOP;
    IF NOT has_table_privilege('authenticated', 'public.' || t, 'SELECT') THEN
      RAISE EXCEPTION 'authenticated lost SELECT on %', t;
    END IF;
  END LOOP;

  -- The publish functions run only for content_publisher. The publish functions are not for app accounts.
  FOREACH fn IN ARRAY ARRAY[
    'public.publish_course_topic(uuid, text, text, integer, text)',
    'public.publish_course_subtopic(uuid, uuid, text, integer, text)',
    'public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text)',
    'public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text)',
    'public.publish_course_note_subtopics(uuid, uuid[], text)'
  ] LOOP
    IF NOT has_function_privilege('content_publisher', fn, 'EXECUTE') THEN
      RAISE EXCEPTION 'content_publisher cannot execute %', fn;
    END IF;
    IF has_function_privilege('authenticated', fn, 'EXECUTE') OR has_function_privilege('anon', fn, 'EXECUTE') THEN
      RAISE EXCEPTION 'an app account can execute %', fn;
    END IF;
  END LOOP;
END
$$;

-- 2. Behaviour. anon and authenticated cannot write course content, even as an admin. The authenticated checks
-- run as a real admin profile, so the admin policies would allow the write if the privileges were granted again.
SELECT set_config('request.jwt.claim.sub', (SELECT id::text FROM public.profiles WHERE role = 'admin' LIMIT 1), true);
DO $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'No admin profile exists, so the admin check cannot run'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin') THEN
    RAISE EXCEPTION 'The test user is not an admin';
  END IF;
END
$$;

SET ROLE anon;
DO $$
BEGIN
  BEGIN
    INSERT INTO public.notes (id, subject_id, slug, title, description, content, sort_order)
    VALUES (gen_random_uuid(), 'publisher-test', 'anon-write', 'x', 'x', 'x', 0);
    RAISE EXCEPTION 'anon inserted a note';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;
RESET ROLE;

SET ROLE authenticated;
DO $$
DECLARE affected integer;
BEGIN
  BEGIN
    INSERT INTO public.notes (id, subject_id, slug, title, description, content, sort_order)
    VALUES (gen_random_uuid(), 'publisher-test', 'admin-write', 'x', 'x', 'x', 0);
    RAISE EXCEPTION 'authenticated inserted a note';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    UPDATE public.notes SET title = 'changed' WHERE subject_id = 'tdt4120';
    GET DIAGNOSTICS affected = ROW_COUNT;
    RAISE EXCEPTION 'authenticated updated notes (% rows)', affected;
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    DELETE FROM public.notes WHERE subject_id = 'tdt4120';
    RAISE EXCEPTION 'authenticated deleted notes';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.note_folders (id, subject_id, name, sort_order)
    VALUES (gen_random_uuid(), 'publisher-test', 'x', 0);
    RAISE EXCEPTION 'authenticated inserted a folder';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.note_subtopics (note_id, subtopic_id)
    VALUES (gen_random_uuid(), gen_random_uuid());
    RAISE EXCEPTION 'authenticated inserted a note link';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.topics (id, subject_id, name, sort_order)
    VALUES (gen_random_uuid(), 'publisher-test', 'x', 0);
    RAISE EXCEPTION 'authenticated inserted a topic';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.subtopics (id, topic_id, name, sort_order)
    VALUES (gen_random_uuid(), gen_random_uuid(), 'x', 0);
    RAISE EXCEPTION 'authenticated inserted a subtopic';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;
-- Reading is unchanged.
SELECT count(*) AS authenticated_can_read_notes FROM public.notes;
RESET ROLE;

ROLLBACK;
\echo 'course content write restriction tests passed (rolled back)'
