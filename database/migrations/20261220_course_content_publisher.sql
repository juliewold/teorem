-- Publishing foundation for course content: the content_publisher role, lecture and theme keys on
-- notes, a publication log, and one publish function per kind of row.
--
-- This migration does not restrict anything for app accounts. The write restriction is a separate
-- migration (20261221_restrict_course_content_writes.sql) that is not part of this change. It is
-- applied only after the new app is live in production.
--
-- Covered structure, all keyed by id so that existing ids are kept:
--   topics, subtopics, note_folders (with parent and topic), note_subtopics (links),
--   notes (folder, sort order, lecture key and theme number).
--
-- Optional lecture and theme keys: a note can carry lecture_key (for example '13') and theme_no
-- (for example 1). They are stored as metadata only and are set together or not at all.
-- Nothing in this migration depends on them.
--
-- Rules in the publish functions:
--   * an existing id is updated, never replaced, so references from flashcards, exam notes and
--     progress keep working;
--   * a note whose subject and slug belong to a different id is refused;
--   * publish never deletes topics, subtopics, folders or notes. Only the links of a note are
--     set exactly as the store says (publish_course_note_subtopics).

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'content_publisher') THEN
    CREATE ROLE content_publisher NOLOGIN;
  END IF;
END
$$;

GRANT USAGE ON SCHEMA public TO content_publisher;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.topics, public.subtopics, public.note_folders,
  public.notes, public.note_subtopics TO content_publisher;

DROP POLICY IF EXISTS content_publisher_all ON public.topics;
CREATE POLICY content_publisher_all ON public.topics FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_all ON public.subtopics;
CREATE POLICY content_publisher_all ON public.subtopics FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_all ON public.note_folders;
CREATE POLICY content_publisher_all ON public.note_folders FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_all ON public.notes;
CREATE POLICY content_publisher_all ON public.notes FOR ALL TO content_publisher USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS content_publisher_all ON public.note_subtopics;
CREATE POLICY content_publisher_all ON public.note_subtopics FOR ALL TO content_publisher USING (true) WITH CHECK (true);

ALTER TABLE public.notes ADD COLUMN IF NOT EXISTS lecture_key text CHECK (lecture_key IS NULL OR lecture_key <> '');
ALTER TABLE public.notes ADD COLUMN IF NOT EXISTS theme_no integer CHECK (theme_no IS NULL OR theme_no > 0);
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_lecture_theme_pair;
ALTER TABLE public.notes ADD CONSTRAINT notes_lecture_theme_pair CHECK ((lecture_key IS NULL) = (theme_no IS NULL));
CREATE UNIQUE INDEX IF NOT EXISTS notes_lecture_theme_key ON public.notes (subject_id, lecture_key, theme_no)
  WHERE lecture_key IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.content_publications (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  published_at timestamptz NOT NULL DEFAULT now(),
  published_by text NOT NULL DEFAULT current_user,
  release_revision text NOT NULL,
  entity_type text NOT NULL CHECK (entity_type IN ('topic', 'subtopic', 'folder', 'note', 'note_subtopics')),
  entity_id uuid NOT NULL,
  subject_id text,
  action text NOT NULL CHECK (action IN ('created', 'updated', 'unchanged', 'links_set')),
  content_md5 text
);

ALTER TABLE public.content_publications ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.content_publications FROM anon, authenticated;
GRANT SELECT, INSERT ON public.content_publications TO content_publisher;
GRANT USAGE ON SEQUENCE public.content_publications_id_seq TO content_publisher;
DROP POLICY IF EXISTS content_publisher_all ON public.content_publications;
CREATE POLICY content_publisher_all ON public.content_publications
  FOR ALL TO content_publisher USING (true) WITH CHECK (true);

-- Topics: id, subject, name, order.
CREATE OR REPLACE FUNCTION public.publish_course_topic(
  p_id uuid, p_subject_id text, p_name text, p_sort_order integer, p_release_revision text
)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v public.topics%ROWTYPE;
  v_action text;
BEGIN
  SELECT * INTO v FROM public.topics WHERE id = p_id;
  IF NOT FOUND THEN
    INSERT INTO public.topics (id, subject_id, name, sort_order) VALUES (p_id, p_subject_id, p_name, p_sort_order);
    v_action := 'created';
  ELSIF v.subject_id IS DISTINCT FROM p_subject_id OR v.name IS DISTINCT FROM p_name
     OR v.sort_order IS DISTINCT FROM p_sort_order THEN
    UPDATE public.topics SET subject_id = p_subject_id, name = p_name, sort_order = p_sort_order WHERE id = p_id;
    v_action := 'updated';
  ELSE
    v_action := 'unchanged';
  END IF;

  INSERT INTO public.content_publications (release_revision, entity_type, entity_id, subject_id, action)
  VALUES (p_release_revision, 'topic', p_id, p_subject_id, v_action);
  RETURN v_action;
END;
$$;

-- Subtopics: id, topic, name, order.
CREATE OR REPLACE FUNCTION public.publish_course_subtopic(
  p_id uuid, p_topic_id uuid, p_name text, p_sort_order integer, p_release_revision text
)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v public.subtopics%ROWTYPE;
  v_action text;
BEGIN
  SELECT * INTO v FROM public.subtopics WHERE id = p_id;
  IF NOT FOUND THEN
    INSERT INTO public.subtopics (id, topic_id, name, sort_order) VALUES (p_id, p_topic_id, p_name, p_sort_order);
    v_action := 'created';
  ELSIF v.topic_id IS DISTINCT FROM p_topic_id OR v.name IS DISTINCT FROM p_name
     OR v.sort_order IS DISTINCT FROM p_sort_order THEN
    UPDATE public.subtopics SET topic_id = p_topic_id, name = p_name, sort_order = p_sort_order WHERE id = p_id;
    v_action := 'updated';
  ELSE
    v_action := 'unchanged';
  END IF;

  INSERT INTO public.content_publications (release_revision, entity_type, entity_id, action)
  VALUES (p_release_revision, 'subtopic', p_id, v_action);
  RETURN v_action;
END;
$$;

-- Folders: id, subject, name, topic, parent folder, order and colour.
CREATE OR REPLACE FUNCTION public.publish_course_folder(
  p_id uuid, p_subject_id text, p_name text, p_topic_id uuid, p_parent_id uuid,
  p_sort_order integer, p_color_index integer, p_release_revision text
)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v public.note_folders%ROWTYPE;
  v_action text;
BEGIN
  SELECT * INTO v FROM public.note_folders WHERE id = p_id;
  IF NOT FOUND THEN
    INSERT INTO public.note_folders (id, subject_id, name, topic_id, parent_id, sort_order, color_index)
    VALUES (p_id, p_subject_id, p_name, p_topic_id, p_parent_id, p_sort_order, p_color_index);
    v_action := 'created';
  ELSIF v.subject_id IS DISTINCT FROM p_subject_id OR v.name IS DISTINCT FROM p_name
     OR v.topic_id IS DISTINCT FROM p_topic_id OR v.parent_id IS DISTINCT FROM p_parent_id
     OR v.sort_order IS DISTINCT FROM p_sort_order OR v.color_index IS DISTINCT FROM p_color_index THEN
    UPDATE public.note_folders
    SET subject_id = p_subject_id, name = p_name, topic_id = p_topic_id, parent_id = p_parent_id,
        sort_order = p_sort_order, color_index = p_color_index
    WHERE id = p_id;
    v_action := 'updated';
  ELSE
    v_action := 'unchanged';
  END IF;

  INSERT INTO public.content_publications (release_revision, entity_type, entity_id, subject_id, action)
  VALUES (p_release_revision, 'folder', p_id, p_subject_id, v_action);
  RETURN v_action;
END;
$$;

-- Notes. The text is checked against the md5 of the source file, and so is the structured content
-- (content_json, jsonb). Existing content is never erased by a publish:
--   * a publish that would replace non-empty content with empty content is refused;
--   * a missing content_json keeps the stored content_json;
--   * a missing lecture_key/theme_no keeps the stored lecture assignment.
-- The slug and subject of an existing note cannot change, because progress keys for notes and
-- resources are built from the slug. Folder, subtopic and sort order are set exactly as given.
DROP FUNCTION IF EXISTS public.publish_course_note(uuid, text, text, text, text, text, text, uuid, integer, text, integer, text);
DROP FUNCTION IF EXISTS public.publish_course_note(uuid, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text);
CREATE OR REPLACE FUNCTION public.publish_course_note(
  p_id uuid, p_subject_id text, p_slug text, p_title text, p_description text, p_content text,
  p_expected_md5 text, p_content_json text, p_expected_json_md5 text, p_folder_id uuid,
  p_sort_order integer, p_lecture_key text, p_theme_no integer, p_subtopic_id uuid, p_release_revision text
)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v public.notes%ROWTYPE;
  v_json jsonb;
  v_action text;
BEGIN
  IF md5(p_content) IS DISTINCT FROM p_expected_md5 THEN
    RAISE EXCEPTION 'Content does not match the expected md5 for %/%', p_subject_id, p_slug
      USING ERRCODE = 'check_violation';
  END IF;

  IF p_content_json IS NOT NULL THEN
    IF md5(p_content_json) IS DISTINCT FROM p_expected_json_md5 THEN
      RAISE EXCEPTION 'content_json does not match the expected md5 for %/%', p_subject_id, p_slug
        USING ERRCODE = 'check_violation';
    END IF;
    v_json := p_content_json::jsonb;
  END IF;

  IF EXISTS (SELECT 1 FROM public.notes WHERE subject_id = p_subject_id AND slug = p_slug AND id <> p_id) THEN
    RAISE EXCEPTION 'Another note already uses %/%. Its id is not changed.', p_subject_id, p_slug
      USING ERRCODE = 'unique_violation';
  END IF;

  SELECT * INTO v FROM public.notes WHERE id = p_id;
  IF NOT FOUND THEN
    INSERT INTO public.notes (id, subject_id, slug, title, description, content, content_json, sort_order,
      folder_id, lecture_key, theme_no, subtopic_id)
    VALUES (p_id, p_subject_id, p_slug, p_title, p_description, p_content, v_json, p_sort_order,
      p_folder_id, p_lecture_key, p_theme_no, p_subtopic_id);
    v_action := 'created';
  ELSE
    IF v.subject_id IS DISTINCT FROM p_subject_id OR v.slug IS DISTINCT FROM p_slug THEN
      RAISE EXCEPTION 'Subject or slug of existing note % would change. Progress keys depend on the slug.', p_id
        USING ERRCODE = 'check_violation';
    END IF;
    IF p_content = '' AND v.content <> '' THEN
      RAISE EXCEPTION 'Refusing to erase the content of note %', p_id USING ERRCODE = 'check_violation';
    END IF;
    -- content_json belongs to one version of the HTML. The same json with changed HTML is a stale version.
    IF p_content IS DISTINCT FROM v.content AND p_content_json IS NOT NULL
       AND v_json IS NOT DISTINCT FROM v.content_json THEN
      RAISE EXCEPTION 'content_json for % is the stored version, but the HTML has changed. Update or remove the json file.', p_id
        USING ERRCODE = 'check_violation';
    END IF;
    v_json := COALESCE(v_json, v.content_json);
    IF v.title IS DISTINCT FROM p_title OR v.description IS DISTINCT FROM p_description
     OR v.content IS DISTINCT FROM p_content OR v.content_json IS DISTINCT FROM v_json
     OR v.folder_id IS DISTINCT FROM p_folder_id OR v.sort_order IS DISTINCT FROM p_sort_order
     OR v.lecture_key IS DISTINCT FROM COALESCE(p_lecture_key, v.lecture_key)
     OR v.theme_no IS DISTINCT FROM COALESCE(p_theme_no, v.theme_no)
     OR v.subtopic_id IS DISTINCT FROM p_subtopic_id THEN
      UPDATE public.notes
      SET title = p_title, description = p_description, content = p_content, content_json = v_json,
          folder_id = p_folder_id, sort_order = p_sort_order,
          lecture_key = COALESCE(p_lecture_key, v.lecture_key), theme_no = COALESCE(p_theme_no, v.theme_no),
          subtopic_id = p_subtopic_id
      WHERE id = p_id;
      v_action := 'updated';
    ELSE
      v_action := 'unchanged';
    END IF;
  END IF;

  -- The append_note_order trigger sets sort_order on insert, and again when folder_id or subject_id
  -- changes. Set the stored order last, so the order in the store is the order in the database.
  UPDATE public.notes SET sort_order = p_sort_order WHERE id = p_id AND sort_order IS DISTINCT FROM p_sort_order;

  INSERT INTO public.content_publications (release_revision, entity_type, entity_id, subject_id, action, content_md5)
  VALUES (p_release_revision, 'note', p_id, p_subject_id, v_action, p_expected_md5);
  RETURN v_action;
END;
$$;

-- content and content_json must move together. A write that changes content without a new content_json
-- clears content_json, so a stale structured version can never be shown or used with newer HTML.
CREATE OR REPLACE FUNCTION public.notes_keep_content_json_in_step()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NEW.content IS DISTINCT FROM OLD.content AND NEW.content_json IS NOT DISTINCT FROM OLD.content_json THEN
    NEW.content_json := NULL;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS notes_keep_content_json_in_step ON public.notes;
CREATE TRIGGER notes_keep_content_json_in_step
  BEFORE UPDATE OF content, content_json ON public.notes
  FOR EACH ROW EXECUTE FUNCTION public.notes_keep_content_json_in_step();

-- Saves a note only when its stored HTML is still the version the editor started from. The expected HTML is
-- sent in the request body, not in the URL. Returns NULL when the note is missing or has changed.
-- SECURITY INVOKER keeps row level security: a caller who cannot update the note updates nothing.
CREATE OR REPLACE FUNCTION public.update_note_if_current(
  p_id uuid,
  p_expected_content text,
  p_title text,
  p_description text,
  p_content text,
  p_content_json jsonb,
  p_update_folder boolean,
  p_folder_id uuid,
  p_update_subtopic boolean,
  p_subtopic_id uuid
)
RETURNS uuid
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  v_id uuid;
BEGIN
  UPDATE public.notes
  SET title = p_title,
      description = p_description,
      content = p_content,
      content_json = p_content_json,
      folder_id = CASE WHEN p_update_folder THEN p_folder_id ELSE folder_id END,
      subtopic_id = CASE WHEN p_update_subtopic THEN p_subtopic_id ELSE subtopic_id END
  WHERE id = p_id
    AND COALESCE(content, '') = COALESCE(p_expected_content, '')
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.update_note_if_current(uuid, text, text, text, text, jsonb, boolean, uuid, boolean, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.update_note_if_current(uuid, text, text, text, text, jsonb, boolean, uuid, boolean, uuid) TO authenticated;

-- The links between a note and its subtopics are set exactly as the store says. Links are the only
-- rows that publish removes, and only for the note being published.
CREATE OR REPLACE FUNCTION public.publish_course_note_subtopics(
  p_note_id uuid, p_subtopic_ids uuid[], p_release_revision text
)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_removed integer;
  v_added integer;
  v_subject text;
  v_action text;
BEGIN
  SELECT subject_id INTO v_subject FROM public.notes WHERE id = p_note_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Note % does not exist', p_note_id USING ERRCODE = 'foreign_key_violation';
  END IF;

  DELETE FROM public.note_subtopics
  WHERE note_id = p_note_id AND NOT (subtopic_id = ANY (coalesce(p_subtopic_ids, '{}'::uuid[])));
  GET DIAGNOSTICS v_removed = ROW_COUNT;

  INSERT INTO public.note_subtopics (note_id, subtopic_id)
  SELECT p_note_id, s FROM unnest(coalesce(p_subtopic_ids, '{}'::uuid[])) AS s
  ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS v_added = ROW_COUNT;

  v_action := CASE WHEN v_removed + v_added > 0 THEN 'links_set' ELSE 'unchanged' END;
  INSERT INTO public.content_publications (release_revision, entity_type, entity_id, subject_id, action)
  VALUES (p_release_revision, 'note_subtopics', p_note_id, v_subject, v_action);
  RETURN v_action;
END;
$$;

REVOKE ALL ON FUNCTION public.publish_course_topic(uuid, text, text, integer, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.publish_course_subtopic(uuid, uuid, text, integer, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.publish_course_note_subtopics(uuid, uuid[], text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.publish_course_topic(uuid, text, text, integer, text) TO content_publisher;
GRANT EXECUTE ON FUNCTION public.publish_course_subtopic(uuid, uuid, text, integer, text) TO content_publisher;
GRANT EXECUTE ON FUNCTION public.publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text) TO content_publisher;
GRANT EXECUTE ON FUNCTION public.publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text) TO content_publisher;
GRANT EXECUTE ON FUNCTION public.publish_course_note_subtopics(uuid, uuid[], text) TO content_publisher;
