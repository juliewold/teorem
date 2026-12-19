-- Rollback for database/migrations/20261220_course_content_publisher.sql.
-- Removes the publishing objects. Published rows are kept, so lecture_key and theme_no are dropped
-- together with the content. Run database/rollbacks/20261221_restrict_course_content_writes_rollback.sql
-- first if the restriction is applied.

DROP FUNCTION IF EXISTS public.publish_course_note_subtopics(uuid, uuid[], text);
DROP FUNCTION IF EXISTS public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text);
DROP FUNCTION IF EXISTS public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text);
DROP FUNCTION IF EXISTS public.publish_course_subtopic(uuid, uuid, text, integer, text);
DROP FUNCTION IF EXISTS public.publish_course_topic(uuid, text, text, integer, text);

DROP TABLE IF EXISTS public.content_publications;

DROP INDEX IF EXISTS public.notes_lecture_theme_key;
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_lecture_theme_pair;
ALTER TABLE public.notes DROP COLUMN IF EXISTS theme_no;
ALTER TABLE public.notes DROP COLUMN IF EXISTS lecture_key;

DROP POLICY IF EXISTS content_publisher_all ON public.topics;
DROP POLICY IF EXISTS content_publisher_all ON public.subtopics;
DROP POLICY IF EXISTS content_publisher_all ON public.note_folders;
DROP POLICY IF EXISTS content_publisher_all ON public.notes;
DROP POLICY IF EXISTS content_publisher_all ON public.note_subtopics;

REVOKE SELECT, INSERT, UPDATE, DELETE ON public.topics, public.subtopics, public.note_folders,
  public.notes, public.note_subtopics FROM content_publisher;
REVOKE USAGE ON SCHEMA public FROM content_publisher;

-- Login roles that are members must lose membership first, or DROP ROLE fails.
DO $$
DECLARE
  member record;
BEGIN
  FOR member IN
    SELECT m.rolname
    FROM pg_auth_members am
    JOIN pg_roles m ON m.oid = am.member
    JOIN pg_roles g ON g.oid = am.roleid
    WHERE g.rolname = 'content_publisher'
  LOOP
    EXECUTE format('REVOKE content_publisher FROM %I', member.rolname);
  END LOOP;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'content_publisher') THEN
    BEGIN
      DROP ROLE content_publisher;
    EXCEPTION WHEN dependent_objects_still_exist THEN
      -- The role is cluster-wide. If another database on the same server still uses it, keep it there.
      RAISE NOTICE 'content_publisher still has privileges in another database; the role is kept. Revoke them there and drop it manually.';
    END;
  END IF;
END
$$;

DROP FUNCTION IF EXISTS public.update_note_if_current(uuid, text, text, text, text, jsonb, boolean, uuid, boolean, uuid);
DROP TRIGGER IF EXISTS notes_keep_content_json_in_step ON public.notes;
DROP FUNCTION IF EXISTS public.notes_keep_content_json_in_step();
