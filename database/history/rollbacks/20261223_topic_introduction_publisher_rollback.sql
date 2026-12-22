-- Rollback for database/migrations/20261223_topic_introduction_publisher.sql.
-- Restores the state after 20261220: the publish functions run with the caller's rights, and content_publisher
-- has direct write privileges on the course tables again. Run this before the rollback of 20261220.
-- Use it in a local stack. In production, run it only after a separate approval.
--
-- It stops if topic introductions have been published. Those log rows must not be deleted by a rollback.

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.content_publications WHERE entity_type = 'topic_introduction') THEN
    RAISE EXCEPTION 'Topic introductions have been published. Rollback stopped; no rows were changed.';
  END IF;
END
$$;

DROP FUNCTION IF EXISTS public.publish_course_topic_introduction(uuid, text, text);

ALTER TABLE public.content_publications DROP CONSTRAINT IF EXISTS content_publications_entity_type_check;
ALTER TABLE public.content_publications ADD CONSTRAINT content_publications_entity_type_check
  CHECK (entity_type IN ('topic', 'subtopic', 'folder', 'note', 'note_subtopics'));

ALTER TABLE public.content_publications ALTER COLUMN published_by SET DEFAULT current_user;

ALTER FUNCTION public.publish_course_topic(uuid, text, text, integer, text) SECURITY INVOKER;
ALTER FUNCTION public.publish_course_subtopic(uuid, uuid, text, integer, text) SECURITY INVOKER;
ALTER FUNCTION public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text) SECURITY INVOKER;
ALTER FUNCTION public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text) SECURITY INVOKER;
ALTER FUNCTION public.publish_course_note_subtopics(uuid, uuid[], text) SECURITY INVOKER;

GRANT INSERT, UPDATE, DELETE ON public.topics, public.subtopics, public.note_folders,
  public.notes, public.note_subtopics TO content_publisher;
GRANT INSERT ON public.content_publications TO content_publisher;
GRANT USAGE ON SEQUENCE public.content_publications_id_seq TO content_publisher;

DROP POLICY IF EXISTS content_publisher_read ON public.topics;
CREATE POLICY content_publisher_all ON public.topics FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_read ON public.subtopics;
CREATE POLICY content_publisher_all ON public.subtopics FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_read ON public.note_folders;
CREATE POLICY content_publisher_all ON public.note_folders FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_read ON public.notes;
CREATE POLICY content_publisher_all ON public.notes FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_read ON public.note_subtopics;
CREATE POLICY content_publisher_all ON public.note_subtopics FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_read ON public.content_publications;
CREATE POLICY content_publisher_all ON public.content_publications FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_read ON public.topic_introductions;
REVOKE SELECT ON public.topic_introductions FROM content_publisher;

-- Restores the default grant to service_role that 20261220 left in place.
GRANT EXECUTE ON FUNCTION public.publish_course_topic(uuid, text, text, integer, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.publish_course_subtopic(uuid, uuid, text, integer, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.publish_course_note_subtopics(uuid, uuid[], text) TO service_role;
