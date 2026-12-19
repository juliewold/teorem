-- Publishing account, phase 1: publish through functions only, and publish topic introductions.
--
-- Before this migration, the publish functions in 20261220 ran with the caller's rights, so content_publisher
-- also had direct INSERT, UPDATE and DELETE on the course tables. A direct write skips the checks in the
-- functions and the entries in content_publications. This migration closes that path:
--   * the publish functions run with the owner's rights (SECURITY DEFINER, search_path fixed);
--   * content_publisher loses every direct write on the course tables and on content_publications, and
--     keeps SELECT only;
--   * content_publications.published_by records the login role (session_user), not the function owner.
--
-- It also adds publish_course_topic_introduction, which follows the same rules as the other publish functions:
-- an existing row is updated, never replaced; a missing topic is refused; a non-empty introduction is never
-- erased by an empty one; every call writes one row to content_publications.
--
-- This migration is not applied to production. It needs a separate approval, after a backup.
-- Rollback: database/rollbacks/20261223_topic_introduction_publisher_rollback.sql.

-- 1. Direct writes are removed from the publisher. SELECT stays on the course content, the introductions and the log,
--    so the publisher can compare stored state. Nothing else is granted.
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.topics, public.subtopics, public.note_folders,
  public.notes, public.note_subtopics FROM content_publisher;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.content_publications FROM content_publisher;
REVOKE USAGE ON SEQUENCE public.content_publications_id_seq FROM content_publisher;

DROP POLICY IF EXISTS content_publisher_all ON public.topics;
CREATE POLICY content_publisher_read ON public.topics FOR SELECT TO content_publisher USING (true);
DROP POLICY IF EXISTS content_publisher_all ON public.subtopics;
CREATE POLICY content_publisher_read ON public.subtopics FOR SELECT TO content_publisher USING (true);
DROP POLICY IF EXISTS content_publisher_all ON public.note_folders;
CREATE POLICY content_publisher_read ON public.note_folders FOR SELECT TO content_publisher USING (true);
DROP POLICY IF EXISTS content_publisher_all ON public.notes;
CREATE POLICY content_publisher_read ON public.notes FOR SELECT TO content_publisher USING (true);
DROP POLICY IF EXISTS content_publisher_all ON public.note_subtopics;
CREATE POLICY content_publisher_read ON public.note_subtopics FOR SELECT TO content_publisher USING (true);
DROP POLICY IF EXISTS content_publisher_all ON public.content_publications;
CREATE POLICY content_publisher_read ON public.content_publications FOR SELECT TO content_publisher USING (true);
GRANT SELECT ON public.topic_introductions TO content_publisher;
DROP POLICY IF EXISTS content_publisher_read ON public.topic_introductions;
CREATE POLICY content_publisher_read ON public.topic_introductions FOR SELECT TO content_publisher USING (true);

-- 2. The functions run with the owner's rights, so they keep working without direct write privileges.
--    The owner of the tables is not subject to row level security unless FORCE is set, and it is not set.
ALTER FUNCTION public.publish_course_topic(uuid, text, text, integer, text) SECURITY DEFINER;
ALTER FUNCTION public.publish_course_subtopic(uuid, uuid, text, integer, text) SECURITY DEFINER;
ALTER FUNCTION public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text) SECURITY DEFINER;
ALTER FUNCTION public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text) SECURITY DEFINER;
ALTER FUNCTION public.publish_course_note_subtopics(uuid, uuid[], text) SECURITY DEFINER;

-- 3. The log records who published: the login role, not the owner that runs the function.
ALTER TABLE public.content_publications ALTER COLUMN published_by SET DEFAULT session_user;

-- 4. The log accepts the new kind of entry.
ALTER TABLE public.content_publications DROP CONSTRAINT IF EXISTS content_publications_entity_type_check;
ALTER TABLE public.content_publications ADD CONSTRAINT content_publications_entity_type_check
  CHECK (entity_type IN ('topic', 'subtopic', 'folder', 'note', 'note_subtopics', 'topic_introduction'));

-- 5. Topic introductions. Keyed by topic id, as the table is.
CREATE OR REPLACE FUNCTION public.publish_course_topic_introduction(
  p_topic_id uuid, p_introduction text, p_release_revision text
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_subject text;
  v_current text;
  v_exists boolean;
  v_action text;
BEGIN
  SELECT subject_id INTO v_subject FROM public.topics WHERE id = p_topic_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Topic % does not exist', p_topic_id USING ERRCODE = 'foreign_key_violation';
  END IF;

  IF p_introduction IS NULL OR char_length(p_introduction) > 3000 THEN
    RAISE EXCEPTION 'Introduction for topic % must be 0 to 3000 characters', p_topic_id
      USING ERRCODE = 'check_violation';
  END IF;

  SELECT introduction INTO v_current FROM public.topic_introductions WHERE topic_id = p_topic_id;
  v_exists := FOUND;

  IF NOT v_exists THEN
    IF p_introduction = '' THEN
      v_action := 'unchanged';
    ELSE
      INSERT INTO public.topic_introductions (topic_id, introduction) VALUES (p_topic_id, p_introduction);
      v_action := 'created';
    END IF;
  ELSIF v_current IS DISTINCT FROM p_introduction THEN
    IF p_introduction = '' AND v_current <> '' THEN
      RAISE EXCEPTION 'Refusing to erase the introduction of topic %', p_topic_id USING ERRCODE = 'check_violation';
    END IF;
    UPDATE public.topic_introductions SET introduction = p_introduction WHERE topic_id = p_topic_id;
    v_action := 'updated';
  ELSE
    v_action := 'unchanged';
  END IF;

  INSERT INTO public.content_publications (release_revision, entity_type, entity_id, subject_id, action, content_md5)
  VALUES (p_release_revision, 'topic_introduction', p_topic_id, v_subject, v_action, md5(p_introduction));
  RETURN v_action;
END;
$$;

REVOKE ALL ON FUNCTION public.publish_course_topic_introduction(uuid, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.publish_course_topic_introduction(uuid, text, text) TO content_publisher;

-- 6. Supabase grants EXECUTE on new functions to service_role by default. The publish functions are for the
--    publisher only, so service_role loses it too. The owner keeps EXECUTE.
REVOKE ALL ON FUNCTION public.publish_course_topic(uuid, text, text, integer, text) FROM service_role;
REVOKE ALL ON FUNCTION public.publish_course_subtopic(uuid, uuid, text, integer, text) FROM service_role;
REVOKE ALL ON FUNCTION public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text) FROM service_role;
REVOKE ALL ON FUNCTION public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text) FROM service_role;
REVOKE ALL ON FUNCTION public.publish_course_note_subtopics(uuid, uuid[], text) FROM service_role;
REVOKE ALL ON FUNCTION public.publish_course_topic_introduction(uuid, text, text) FROM service_role;
