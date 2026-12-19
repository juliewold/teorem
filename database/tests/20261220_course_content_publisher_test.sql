-- Tests database/migrations/20261220_course_content_publisher.sql.
--
-- Run against a database where 20261220 is applied (the write restriction in 20261221 is not needed here):
--   docker exec -i <container> psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 -f - < database/tests/20261220_course_content_publisher_test.sql
-- The whole test runs in one transaction and ends with ROLLBACK, so it leaves no rows behind.
-- It uses the fixture subject 'publisher-test', which does not exist in the course content.
-- Do not run it in the workspace, which has the write privileges on purpose.

\set ON_ERROR_STOP on
BEGIN;

-- The publisher role is needed for the positive checks. Membership is rolled back with the transaction.
GRANT content_publisher TO CURRENT_USER;

-- 2. Only the publisher role may call the publish functions, and only it may read the log.
SET ROLE authenticated;
DO $$
BEGIN
  BEGIN
    PERFORM public.publish_course_topic(gen_random_uuid(), 'publisher-test', 'x', 0, 'test');
    RAISE EXCEPTION 'authenticated called publish_course_topic';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    PERFORM count(*) FROM public.content_publications;
    RAISE EXCEPTION 'authenticated read the publication log';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;
RESET ROLE;

-- 3. The publisher role. Ids are fixed, so the test can check that they are kept.
SET ROLE content_publisher;
DO $$
DECLARE
  action text;
  t_id constant uuid := '10000000-0000-4000-8000-000000000001';
  s_id constant uuid := '10000000-0000-4000-8000-000000000002';
  f_id constant uuid := '10000000-0000-4000-8000-000000000003';
  sf_id constant uuid := '10000000-0000-4000-8000-000000000004';
  n_id constant uuid := '10000000-0000-4000-8000-000000000005';
  nb_id constant uuid := '10000000-0000-4000-8000-000000000006';
  stored_id uuid;
  stored_sort integer;
BEGIN
  -- Topic and subtopic: created, unchanged, updated.
  action := public.publish_course_topic(t_id, 'publisher-test', 'Tema', 0, 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'topic first publish returned %', action; END IF;
  action := public.publish_course_topic(t_id, 'publisher-test', 'Tema', 0, 'test-rev');
  IF action <> 'unchanged' THEN RAISE EXCEPTION 'topic second publish returned %', action; END IF;
  action := public.publish_course_topic(t_id, 'publisher-test', 'Nytt tema', 0, 'test-rev');
  IF action <> 'updated' THEN RAISE EXCEPTION 'topic rename returned %', action; END IF;
  action := public.publish_course_subtopic(s_id, t_id, 'Undertema', 1, 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'subtopic publish returned %', action; END IF;

  -- Folders: the parent is published before the child, as the publish script orders them.
  action := public.publish_course_folder(f_id, 'publisher-test', 'Mappe', t_id, NULL, 2, 3, 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'folder publish returned %', action; END IF;
  action := public.publish_course_folder(sf_id, 'publisher-test', 'Undermappe', t_id, f_id, 0, 1, 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'subfolder publish returned %', action; END IF;
  IF (SELECT parent_id FROM public.note_folders WHERE id = sf_id) <> f_id THEN
    RAISE EXCEPTION 'subfolder lost its parent';
  END IF;

  -- Note: created with the stored order. The append_note_order trigger would otherwise set the order.
  action := public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', 'Hei', md5('Hei'), NULL, NULL,
    f_id, 7, '13', 2, s_id, 'test-rev');
  IF action <> 'created' THEN RAISE EXCEPTION 'first note publish returned %', action; END IF;
  SELECT sort_order INTO stored_sort FROM public.notes WHERE id = n_id;
  IF stored_sort <> 7 THEN RAISE EXCEPTION 'stored order is % after insert, expected 7', stored_sort; END IF;

  action := public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', 'Hei', md5('Hei'), NULL, NULL,
    f_id, 7, '13', 2, s_id, 'test-rev');
  IF action <> 'unchanged' THEN RAISE EXCEPTION 'second note publish returned %', action; END IF;

  -- Moving the note to another folder: the trigger sets the order, and the publish sets it back.
  action := public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', 'Hei', md5('Hei'), NULL, NULL,
    sf_id, 4, '13', 2, s_id, 'test-rev');
  IF action <> 'updated' THEN RAISE EXCEPTION 'folder move returned %', action; END IF;
  SELECT sort_order INTO stored_sort FROM public.notes WHERE id = n_id;
  IF stored_sort <> 4 THEN RAISE EXCEPTION 'stored order is % after folder move, expected 4', stored_sort; END IF;

  -- The id stays the same on update. The row is updated, not replaced.
  SELECT id INTO stored_id FROM public.notes WHERE subject_id = 'publisher-test' AND slug = 'note';
  IF stored_id <> n_id THEN RAISE EXCEPTION 'note id changed on update'; END IF;

  -- A refused checksum changes nothing.
  BEGIN
    PERFORM public.publish_course_note(n_id, 'publisher-test', 'note', 'Ny', 'Beskrivelse', 'Hallo', md5('Hei'), NULL, NULL,
      sf_id, 4, '13', 2, s_id, 'test-rev');
    RAISE EXCEPTION 'publish accepted content that does not match its md5';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  IF (SELECT content FROM public.notes WHERE id = n_id) <> 'Hei' THEN
    RAISE EXCEPTION 'refused publish changed the stored content';
  END IF;

  -- A second note in the same lecture and theme is refused by the unique index.
  BEGIN
    PERFORM public.publish_course_note(nb_id, 'publisher-test', 'note-b', 'B', 'B', 'B', md5('B'), NULL, NULL,
      NULL, 9, '13', 2, NULL, 'test-rev');
    RAISE EXCEPTION 'two notes were accepted for the same lecture and theme';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;

  -- A slug that belongs to another id is refused. The existing note keeps its id.
  BEGIN
    PERFORM public.publish_course_note(nb_id, 'publisher-test', 'note', 'B', 'B', 'B', md5('B'), NULL, NULL,
      NULL, 9, NULL, NULL, NULL, 'test-rev');
    RAISE EXCEPTION 'a second id was accepted for an existing slug';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;

  -- content_json: a publish without content_json keeps the stored value. A new value is stored.
  action := public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', 'Hei', md5('Hei'),
    '{"a": 1}', md5('{"a": 1}'), sf_id, 4, '13', 2, s_id, 'test-rev');
  IF action <> 'updated' THEN RAISE EXCEPTION 'json publish returned %', action; END IF;
  action := public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', 'Hei', md5('Hei'),
    NULL, NULL, sf_id, 4, '13', 2, s_id, 'test-rev');
  IF action <> 'unchanged' THEN RAISE EXCEPTION 'publish without json changed the note: %', action; END IF;
  IF (SELECT content_json FROM public.notes WHERE id = n_id) IS DISTINCT FROM '{"a": 1}'::jsonb THEN
    RAISE EXCEPTION 'content_json was lost by a publish without json';
  END IF;

  -- HTML and content_json move together. A content change without a new content_json clears the json.
  -- Direct writes are not granted to the publisher (20261223). These trigger checks run as the owner.
  RESET ROLE;
  UPDATE public.notes SET content = 'Hei igjen' WHERE id = n_id;
  IF (SELECT content_json FROM public.notes WHERE id = n_id) IS NOT NULL THEN
    RAISE EXCEPTION 'a content change left a stale content_json';
  END IF;
  -- A change to both keeps the new json.
  UPDATE public.notes SET content = 'Tredje', content_json = '{"b": 1}'::jsonb WHERE id = n_id;
  SET ROLE content_publisher;
  IF (SELECT content_json FROM public.notes WHERE id = n_id) IS DISTINCT FROM '{"b": 1}'::jsonb THEN
    RAISE EXCEPTION 'content and content_json changed together were not both kept';
  END IF;
  -- Publish refuses the stored json when the HTML has changed, because that json is an old version.
  BEGIN
    PERFORM public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', 'Fjerde', md5('Fjerde'),
      '{"b": 1}', md5('{"b": 1}'), sf_id, 4, '13', 2, s_id, 'test-rev');
    RAISE EXCEPTION 'publish accepted a stale content_json';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  RESET ROLE;
  -- Only authenticated users may run the save function; anon and the publisher role may not.
  IF has_function_privilege('anon', 'public.update_note_if_current(uuid, text, text, text, text, jsonb, boolean, uuid, boolean, uuid)', 'EXECUTE') THEN
    RAISE EXCEPTION 'anon may run the save function';
  END IF;
  IF NOT has_function_privilege('authenticated', 'public.update_note_if_current(uuid, text, text, text, text, jsonb, boolean, uuid, boolean, uuid)', 'EXECUTE') THEN
    RAISE EXCEPTION 'authenticated may not run the save function';
  END IF;
  IF has_function_privilege('content_publisher', 'public.update_note_if_current(uuid, text, text, text, text, jsonb, boolean, uuid, boolean, uuid)', 'EXECUTE') THEN
    RAISE EXCEPTION 'the publisher role may run the save function';
  END IF;
  -- The save function changes the note only when its stored HTML is still the expected version.
  IF public.update_note_if_current(n_id, 'stale html', 'T', 'D', 'Ferdig', '{"c": 1}'::jsonb, false, NULL, false, NULL) IS NOT NULL THEN
    RAISE EXCEPTION 'save function accepted an outdated base version';
  END IF;
  IF (SELECT content FROM public.notes WHERE id = n_id) <> 'Tredje' THEN
    RAISE EXCEPTION 'a refused save changed the note';
  END IF;
  IF public.update_note_if_current(n_id, 'Tredje', 'T', 'D', 'Ferdig', '{"c": 1}'::jsonb, false, NULL, false, NULL) IS NULL THEN
    RAISE EXCEPTION 'save function refused the current base version';
  END IF;
  IF (SELECT content_json FROM public.notes WHERE id = n_id) IS DISTINCT FROM '{"c": 1}'::jsonb THEN
    RAISE EXCEPTION 'save function did not keep HTML and content_json together';
  END IF;
  -- Restore the state the rest of the test expects. Direct writes run as the owner, see 20261223.
  RESET ROLE;
  UPDATE public.notes SET content = 'Hei', content_json = '{"a": 1}'::jsonb WHERE id = n_id;
  SET ROLE content_publisher;

  -- A refused json checksum changes nothing.
  BEGIN
    PERFORM public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', 'Hei', md5('Hei'),
      '{"a": 2}', md5('{"a": 3}'), sf_id, 4, '13', 2, s_id, 'test-rev');
    RAISE EXCEPTION 'publish accepted json that does not match its md5';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  -- Content is never erased by a publish. Stored content_json is not erased either.
  BEGIN
    PERFORM public.publish_course_note(n_id, 'publisher-test', 'note', 'Tittel', 'Beskrivelse', '', md5(''),
      NULL, NULL, sf_id, 4, '13', 2, s_id, 'test-rev');
    RAISE EXCEPTION 'publish erased the content of a note';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  IF (SELECT content FROM public.notes WHERE id = n_id) <> 'Hei' THEN
    RAISE EXCEPTION 'content was erased';
  END IF;

  -- The slug and subject of an existing id cannot change, because progress keys depend on them.
  BEGIN
    PERFORM public.publish_course_note(n_id, 'publisher-test', 'note-omdopt', 'Tittel', 'Beskrivelse', 'Hei', md5('Hei'),
      NULL, NULL, sf_id, 4, '13', 2, s_id, 'test-rev');
    RAISE EXCEPTION 'slug of an existing note was changed';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  -- A lecture assignment is kept when the store has none.
  IF (SELECT lecture_key FROM public.notes WHERE id = n_id) IS DISTINCT FROM '13' THEN
    RAISE EXCEPTION 'lecture assignment was lost';
  END IF;

  -- The primary subtopic is stored on the note, separately from the links in note_subtopics.
  IF (SELECT subtopic_id FROM public.notes WHERE id = n_id) IS DISTINCT FROM s_id THEN
    RAISE EXCEPTION 'primary subtopic was not stored';
  END IF;

  -- Links: set exactly as given, and removed only for this note.
  action := public.publish_course_note_subtopics(n_id, ARRAY[s_id]::uuid[], 'test-rev');
  IF action <> 'links_set' THEN RAISE EXCEPTION 'first link set returned %', action; END IF;
  action := public.publish_course_note_subtopics(n_id, ARRAY[s_id]::uuid[], 'test-rev');
  IF action <> 'unchanged' THEN RAISE EXCEPTION 'same link set returned %', action; END IF;
  action := public.publish_course_note_subtopics(n_id, '{}'::uuid[], 'test-rev');
  IF action <> 'links_set' THEN RAISE EXCEPTION 'removing the link returned %', action; END IF;
  IF EXISTS (SELECT 1 FROM public.note_subtopics WHERE n_id = note_id) THEN
    RAISE EXCEPTION 'link was not removed';
  END IF;

  -- Publish never deletes. A folder that is missing from a later publish stays in the database.
  IF NOT EXISTS (SELECT 1 FROM public.note_folders WHERE id = sf_id) THEN
    RAISE EXCEPTION 'folder was deleted by publishing';
  END IF;
END
$$;
RESET ROLE;

-- 4. The publication log has one row per change for the fixture.
SELECT entity_type, action, count(*) AS rows_logged
FROM public.content_publications
WHERE subject_id = 'publisher-test'
GROUP BY entity_type, action
ORDER BY entity_type, action;

-- 5. Roll back the fixture, the publisher membership and the log rows.
ROLLBACK;
\echo 'course content publishing migration tests passed (rolled back)'

