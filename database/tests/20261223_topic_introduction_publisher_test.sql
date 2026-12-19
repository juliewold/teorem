-- Tests database/migrations/20261223_topic_introduction_publisher.sql.
--
-- Run against a database where 20261223 is applied, and only where that is intended (the isolated test stack,
-- or production after approval). Not in the workspace, which has the write privileges on purpose.
--   docker exec -i <container> psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 -f - < database/tests/20261223_topic_introduction_publisher_test.sql
-- The whole test runs in one transaction and ends with ROLLBACK, so it leaves no rows behind.
-- It uses the fixture subject 'publisher-test', which does not exist in the course content.

\set ON_ERROR_STOP on
BEGIN;

GRANT content_publisher TO CURRENT_USER;

-- 1. Privileges, checked as the owner of the session.
DO $$
DECLARE
  t text;
  p text;
  fn text;
BEGIN
  -- The publisher role has no direct write on the course tables, the introductions or the log.
  FOREACH t IN ARRAY ARRAY['topics', 'subtopics', 'note_folders', 'notes', 'note_subtopics',
                           'topic_introductions', 'content_publications'] LOOP
    FOREACH p IN ARRAY ARRAY['INSERT', 'UPDATE', 'DELETE', 'TRUNCATE'] LOOP
      IF has_table_privilege('content_publisher', 'public.' || t, p) THEN
        RAISE EXCEPTION 'content_publisher still has % on %', p, t;
      END IF;
    END LOOP;
  END LOOP;

  -- App accounts have no privileges on the introduction function or the publish functions.
  FOREACH fn IN ARRAY ARRAY[
    'public.publish_course_topic_introduction(uuid, text, text)',
    'public.publish_course_topic(uuid, text, text, integer, text)',
    'public.publish_course_subtopic(uuid, uuid, text, integer, text)',
    'public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text)',
    'public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text)',
    'public.publish_course_note_subtopics(uuid, uuid[], text)'
  ] LOOP
    IF has_function_privilege('anon', fn, 'EXECUTE') OR has_function_privilege('authenticated', fn, 'EXECUTE')
       OR has_function_privilege('service_role', fn, 'EXECUTE') THEN
      RAISE EXCEPTION 'an app or service account may execute %', fn;
    END IF;
    IF NOT has_function_privilege('content_publisher', fn, 'EXECUTE') THEN
      RAISE EXCEPTION 'content_publisher cannot execute %', fn;
    END IF;
    IF (SELECT proowner FROM pg_proc WHERE oid = fn::regprocedure)
       IS DISTINCT FROM (SELECT relowner FROM pg_class WHERE oid = 'public.topics'::regclass) THEN
      RAISE EXCEPTION '% is not owned by the owner of the course tables', fn;
    END IF;
    IF NOT (SELECT prosecdef FROM pg_proc WHERE oid = fn::regprocedure) THEN
      RAISE EXCEPTION '% does not run with definer rights', fn;
    END IF;
    IF NOT (SELECT coalesce(proconfig, '{}') @> ARRAY['search_path=""'] FROM pg_proc WHERE oid = fn::regprocedure) THEN
      RAISE EXCEPTION '% does not fix search_path', fn;
    END IF;
  END LOOP;

  -- The log accepts the new kind of entry, and nothing else.
  BEGIN
    INSERT INTO public.content_publications (release_revision, entity_type, entity_id, action)
    VALUES ('test-rev', 'unknown', gen_random_uuid(), 'created');
    RAISE EXCEPTION 'the log accepted an unknown entity type';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
END
$$;

-- 2. Publishing introductions, as the publisher role.
SET ROLE content_publisher;
DO $$
DECLARE
  action text;
  t_id constant uuid := '20000000-0000-4000-8000-000000000001';
  t2_id constant uuid := '20000000-0000-4000-8000-000000000002';
  missing_id constant uuid := '20000000-0000-4000-8000-0000000000ff';
  stored text;
  n integer;
BEGIN
  action := public.publish_course_topic(t_id, 'publisher-test', 'Tema', 0, 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'topic publish returned %', action; END IF;
  action := public.publish_course_topic(t2_id, 'publisher-test', 'Tema 2', 1, 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'second topic publish returned %', action; END IF;

  -- Created, then unchanged on a second publish, then updated when the text changes.
  action := public.publish_course_topic_introduction(t_id, 'Hei', 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'first introduction publish returned %', action; END IF;
  action := public.publish_course_topic_introduction(t_id, 'Hei', 'test-rev');
  IF action <> 'unchanged' THEN RAISE EXCEPTION 'second introduction publish returned %', action; END IF;
  action := public.publish_course_topic_introduction(t_id, 'Hei igjen', 'test-rev');
  IF action <> 'updated' THEN RAISE EXCEPTION 'introduction change returned %', action; END IF;
  SELECT introduction INTO stored FROM public.topic_introductions WHERE topic_id = t_id;
  IF stored IS DISTINCT FROM 'Hei igjen' THEN RAISE EXCEPTION 'stored introduction is %', stored; END IF;

  -- An empty text for a topic without an introduction creates nothing.
  action := public.publish_course_topic_introduction(t2_id, '', 'test-rev');
  IF action <> 'unchanged' THEN RAISE EXCEPTION 'empty first publish returned %', action; END IF;
  IF EXISTS (SELECT 1 FROM public.topic_introductions WHERE topic_id = t2_id) THEN
    RAISE EXCEPTION 'an empty publish created a row';
  END IF;

  -- A non-empty introduction is never erased by an empty text.
  BEGIN
    PERFORM public.publish_course_topic_introduction(t_id, '', 'test-rev');
    RAISE EXCEPTION 'publish erased an introduction';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  SELECT introduction INTO stored FROM public.topic_introductions WHERE topic_id = t_id;
  IF stored IS DISTINCT FROM 'Hei igjen' THEN RAISE EXCEPTION 'refused erase changed the introduction'; END IF;

  -- A missing topic and a text over 3000 characters are refused and change nothing.
  BEGIN
    PERFORM public.publish_course_topic_introduction(missing_id, 'Hei', 'test-rev');
    RAISE EXCEPTION 'publish accepted a missing topic';
  EXCEPTION WHEN foreign_key_violation THEN NULL;
  END;
  BEGIN
    PERFORM public.publish_course_topic_introduction(t_id, repeat('x', 3001), 'test-rev');
    RAISE EXCEPTION 'publish accepted 3001 characters';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  SELECT introduction INTO stored FROM public.topic_introductions WHERE topic_id = t_id;
  IF stored IS DISTINCT FROM 'Hei igjen' THEN RAISE EXCEPTION 'refused publish changed the introduction'; END IF;

  -- Every accepted call writes one log row, with the checksum and the login role.
  SELECT count(*) INTO n FROM public.content_publications
  WHERE entity_type = 'topic_introduction' AND entity_id = t_id;
  IF n <> 3 THEN RAISE EXCEPTION 'expected 3 log rows for the first topic, found %', n; END IF;
  IF (SELECT count(*) FROM public.content_publications
      WHERE entity_type = 'topic_introduction' AND entity_id = t2_id) <> 1 THEN
    RAISE EXCEPTION 'expected 1 log row for the second topic';
  END IF;
  IF EXISTS (SELECT 1 FROM public.content_publications
             WHERE entity_type = 'topic_introduction' AND entity_id = t_id
               AND published_by IS DISTINCT FROM session_user) THEN
    RAISE EXCEPTION 'published_by is not the login role';
  END IF;
  IF (SELECT content_md5 FROM public.content_publications
      WHERE entity_type = 'topic_introduction' AND entity_id = t_id ORDER BY id DESC LIMIT 1)
     IS DISTINCT FROM md5('Hei igjen') THEN
    RAISE EXCEPTION 'log checksum does not match the stored introduction';
  END IF;
END
$$;

-- 3. Direct writes cannot bypass the functions or the log. Each attempt must fail with insufficient_privilege.
DO $$
BEGIN
  BEGIN EXECUTE 'INSERT INTO public.topic_introductions (topic_id, introduction) VALUES (''20000000-0000-4000-8000-000000000001'', ''direct'')';
    RAISE EXCEPTION 'direct insert into topic_introductions was allowed';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN EXECUTE 'UPDATE public.topic_introductions SET introduction = ''direct'' WHERE false';
    RAISE EXCEPTION 'direct update of topic_introductions was allowed';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN EXECUTE 'DELETE FROM public.topic_introductions WHERE false';
    RAISE EXCEPTION 'direct delete from topic_introductions was allowed';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN EXECUTE 'TRUNCATE public.topic_introductions';
    RAISE EXCEPTION 'truncate of topic_introductions was allowed';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN EXECUTE 'UPDATE public.topics SET name = ''direct'' WHERE false';
    RAISE EXCEPTION 'direct update of topics was allowed';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN EXECUTE 'DELETE FROM public.notes WHERE false';
    RAISE EXCEPTION 'direct delete from notes was allowed';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN EXECUTE 'INSERT INTO public.content_publications (release_revision, entity_type, entity_id, action) VALUES (''forged'', ''topic_introduction'', gen_random_uuid(), ''created'')';
    RAISE EXCEPTION 'a forged log row was accepted';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN EXECUTE 'DELETE FROM public.content_publications WHERE false';
    RAISE EXCEPTION 'direct delete from the log was allowed';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END
$$;

-- App and service accounts cannot call a publish function at runtime, not just by privilege lookup.
DO $$
DECLARE
  r text;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated', 'service_role'] LOOP
    EXECUTE format('SET ROLE %I', r);
    BEGIN
      PERFORM public.publish_course_topic_introduction('20000000-0000-4000-8000-000000000001'::uuid, 'direct', 'test-rev');
      RAISE EXCEPTION '% ran publish_course_topic_introduction', r;
    EXCEPTION WHEN insufficient_privilege THEN NULL;
    END;
    RESET ROLE;
  END LOOP;
END
$$;

-- Reads still work for the publisher role.
DO $$
BEGIN
  PERFORM count(*) FROM public.topics WHERE subject_id = 'publisher-test';
  PERFORM count(*) FROM public.content_publications;
END
$$;

RESET ROLE;

-- 4. The introductions read path is unchanged for app accounts. Reads of an introduction work as before.
SET ROLE authenticated;
DO $$
BEGIN
  PERFORM count(*) FROM public.topic_introductions;
END
$$;
RESET ROLE;

-- 5. Roll back the fixture, the publisher membership and the log rows.
ROLLBACK;
\echo 'topic introduction publisher tests passed (rolled back)'
