-- Private notes: an administrator's own subjects, folders and notes. They are separate from the course content
-- (public.notes), and each row and image can only be reached by the administrator who owns it.
--
-- Undo: drop the three functions, two tables and four storage policies made here, empty and delete the bucket
-- private-notes, and restore the two account_deletion functions from the baseline. This deletes the private notes.
BEGIN;

-- 1. Tables. A folder without a parent is a subject. A note without a folder is not sorted yet.
-- There is no foreign key between the tables: account deletion refuses unknown links between personal tables.
-- The triggers below check the links instead.
CREATE TABLE public.private_note_folders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  parent_id uuid,
  name text NOT NULL CHECK (btrim(name) <> '' AND char_length(name) <= 200),
  color_index smallint NOT NULL DEFAULT 0 CHECK (color_index BETWEEN 0 AND 4),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX private_note_folders_user_id_idx ON public.private_note_folders (user_id);

CREATE TABLE public.private_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  folder_id uuid,
  title text NOT NULL DEFAULT '' CHECK (char_length(title) <= 300),
  content text NOT NULL DEFAULT '',
  -- Goes up when the text changes. The editor only saves over the revision it started from.
  revision integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX private_notes_user_id_idx ON public.private_notes (user_id, folder_id);

-- 2. Access: the owner, and only while the owner is an administrator. Another administrator sees nothing.
ALTER TABLE public.private_note_folders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.private_notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY private_note_folders_owner ON public.private_note_folders FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()) AND (SELECT public.can_manage_note_folders()))
  WITH CHECK (user_id = (SELECT auth.uid()) AND (SELECT public.can_manage_note_folders()));
CREATE POLICY private_notes_owner ON public.private_notes FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()) AND (SELECT public.can_manage_note_folders()))
  WITH CHECK (user_id = (SELECT auth.uid()) AND (SELECT public.can_manage_note_folders()));

-- The app cannot set the owner, the revision or the timestamps. Folders are deleted with the function below.
REVOKE ALL ON public.private_note_folders, public.private_notes FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT (parent_id, name, color_index), UPDATE (parent_id, name) ON public.private_note_folders TO authenticated;
GRANT SELECT, INSERT (folder_id, title, content), UPDATE (folder_id, title, content), DELETE ON public.private_notes TO authenticated;

-- 3. Links between rows stay inside one account, and a folder can never end up inside itself.
CREATE FUNCTION public.check_private_note_folder() RETURNS trigger LANGUAGE plpgsql SET search_path TO '' AS $$
BEGIN
  IF NEW.parent_id IS NULL OR (TG_OP = 'UPDATE' AND NEW.parent_id IS NOT DISTINCT FROM OLD.parent_id) THEN RETURN NEW; END IF;
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('private-folders:' || NEW.user_id::text, 0));
  PERFORM 1 FROM public.private_note_folders WHERE id = NEW.parent_id AND user_id = NEW.user_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unknown parent folder' USING ERRCODE = '23503'; END IF;
  IF EXISTS (
    WITH RECURSIVE above(id, parent_id) AS (
      SELECT f.id, f.parent_id FROM public.private_note_folders f WHERE f.id = NEW.parent_id
      UNION
      SELECT f.id, f.parent_id FROM public.private_note_folders f JOIN above a ON f.id = a.parent_id
    ) SELECT 1 FROM above WHERE id = NEW.id
  ) THEN RAISE EXCEPTION 'A folder cannot be placed inside itself' USING ERRCODE = '23514'; END IF;
  RETURN NEW;
END $$;

CREATE FUNCTION public.check_private_note() RETURNS trigger LANGUAGE plpgsql SET search_path TO '' AS $$
BEGIN
  IF NEW.folder_id IS NOT NULL AND (TG_OP = 'INSERT' OR NEW.folder_id IS DISTINCT FROM OLD.folder_id) THEN
    PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('private-folders:' || NEW.user_id::text, 0));
    PERFORM 1 FROM public.private_note_folders WHERE id = NEW.folder_id AND user_id = NEW.user_id;
    IF NOT FOUND THEN RAISE EXCEPTION 'Unknown folder' USING ERRCODE = '23503'; END IF;
  END IF;
  -- Moving a note does not change its text, so an open editor can still save.
  IF TG_OP = 'UPDATE' AND (NEW.title, NEW.content) IS DISTINCT FROM (OLD.title, OLD.content) THEN
    NEW.revision := OLD.revision + 1;
    NEW.updated_at := now();
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER check_private_note_folder BEFORE INSERT OR UPDATE ON public.private_note_folders
  FOR EACH ROW EXECUTE FUNCTION public.check_private_note_folder();
CREATE TRIGGER check_private_note BEFORE INSERT OR UPDATE ON public.private_notes
  FOR EACH ROW EXECUTE FUNCTION public.check_private_note();

-- Deleting a folder never deletes notes: the contents move up one level, as for course folders.
CREATE FUNCTION public.delete_private_note_folder(p_folder_id uuid) RETURNS void
  LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE v_user uuid := auth.uid(); v_parent uuid;
BEGIN
  IF v_user IS NULL OR NOT public.can_manage_note_folders() THEN
    RAISE EXCEPTION 'Not allowed' USING ERRCODE = '42501';
  END IF;
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('private-folders:' || v_user::text, 0));
  SELECT parent_id INTO v_parent FROM public.private_note_folders WHERE id = p_folder_id AND user_id = v_user FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unknown folder' USING ERRCODE = 'P0002'; END IF;
  UPDATE public.private_note_folders SET parent_id = v_parent WHERE parent_id = p_folder_id AND user_id = v_user;
  UPDATE public.private_notes SET folder_id = v_parent WHERE folder_id = p_folder_id AND user_id = v_user;
  DELETE FROM public.private_note_folders WHERE id = p_folder_id AND user_id = v_user;
END $$;

REVOKE ALL ON FUNCTION public.check_private_note_folder(), public.check_private_note(), public.delete_private_note_folder(uuid)
  FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.delete_private_note_folder(uuid) TO authenticated;

-- 4. Images: a separate private bucket, where each file lies in the folder of its owner.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('private-notes', 'private-notes', false, 10485760, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

CREATE POLICY private_note_files_read ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'private-notes' AND split_part(name, '/', 1) = (SELECT auth.uid())::text AND (SELECT public.can_manage_note_folders()));
CREATE POLICY private_note_files_insert ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'private-notes' AND split_part(name, '/', 1) = (SELECT auth.uid())::text AND (SELECT public.can_manage_note_folders()));
CREATE POLICY private_note_files_delete ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'private-notes' AND split_part(name, '/', 1) = (SELECT auth.uid())::text AND (SELECT public.can_manage_note_folders()));
-- Holds even if a later, wider rule for storage is added by mistake.
CREATE POLICY private_note_files_guard ON storage.objects AS RESTRICTIVE FOR ALL TO anon, authenticated
  USING (bucket_id <> 'private-notes' OR (split_part(name, '/', 1) = (SELECT auth.uid())::text AND (SELECT public.can_manage_note_folders())));

-- 5. Account deletion: the private tables are deleted with the account. The check is unchanged apart from the end:
-- files in private-notes get their own answer, and an account can never be deleted while such files remain.
CREATE OR REPLACE FUNCTION "public"."account_deletion_targets"() RETURNS TABLE("table_name" "text", "owner_column" "text")
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
 VALUES ('favorites','user_id'), ('progress','user_id'),
        ('book_progress','user_id'), ('book_task_progress','user_id'),
        ('exam_task_progress','user_id'), ('semester_subjects','user_id'),
        ('practice_sessions','user_id'), ('practice_active_sessions','user_id'),
        ('flashcard_progress','user_id'), ('exam_bank_progress','user_id'),
        ('exam_attempts','user_id'), ('exam_attempt_tasks','user_id'),
        ('exam_attempt_answers','user_id'),
        ('private_note_folders','user_id'), ('private_notes','user_id'),
        ('profiles','id')
 UNION ALL
 SELECT 'calendar_events','user_id' WHERE EXISTS (
   SELECT 1 FROM pg_catalog.pg_attribute
   WHERE attrelid = pg_catalog.to_regclass('public.calendar_events')
     AND attname = 'user_id' AND NOT attisdropped
 );
$$;

CREATE OR REPLACE FUNCTION "public"."account_deletion_preflight"("p_user_id" "uuid") RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE target record; rel oid; owner_att smallint; trigger_ready boolean;
BEGIN
 IF p_user_id IS NULL THEN RAISE EXCEPTION 'ACCOUNT_SCHEMA_REVIEW'; END IF;
 SELECT EXISTS (SELECT 1 FROM pg_catalog.pg_trigger
   WHERE tgrelid = 'auth.users'::regclass AND tgname = 'delete_account_personal_data'
     AND tgfoid = 'public.delete_account_personal_data()'::regprocedure
     AND tgtype = 11 AND tgenabled = 'O' AND NOT tgisinternal) INTO trigger_ready;
 IF NOT trigger_ready THEN RAISE EXCEPTION 'ACCOUNT_SCHEMA_REVIEW'; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_trigger
   WHERE tgrelid = 'account_deletion_internal.pending_checks'::regclass
     AND tgname = 'assert_account_deletion_complete' AND tgtype = 5
     AND tgfoid = 'account_deletion_internal.assert_account_deletion_complete()'::regprocedure
     AND tgdeferrable AND tginitdeferred AND tgenabled = 'O')
 THEN RAISE EXCEPTION 'ACCOUNT_SCHEMA_REVIEW'; END IF;

 FOR target IN SELECT * FROM public.account_deletion_targets() LOOP
   rel := pg_catalog.to_regclass('public.' || target.table_name);
   SELECT attnum INTO owner_att FROM pg_catalog.pg_attribute
     WHERE attrelid = rel AND attname = target.owner_column
       AND atttypid = 'uuid'::regtype AND NOT attisdropped;
   IF rel IS NULL OR owner_att IS NULL OR NOT EXISTS (
     SELECT 1 FROM pg_catalog.pg_constraint c
     JOIN pg_catalog.pg_attribute dest ON dest.attrelid = c.confrelid AND dest.attnum = c.confkey[1]
     WHERE c.contype = 'f' AND c.conrelid = rel AND c.conkey = ARRAY[owner_att]
       AND cardinality(c.confkey) = 1 AND dest.attname = 'id' AND c.convalidated
       AND (c.confrelid = 'auth.users'::regclass
         OR (target.table_name <> 'profiles' AND c.confrelid = 'public.profiles'::regclass))
   ) THEN RAISE EXCEPTION 'ACCOUNT_SCHEMA_REVIEW'; END IF;
 END LOOP;

 -- Fail closed for unreviewed cascading dependencies. Shared attribution may
 -- only be detached for explicitly classified fields through a validated,
 -- nullable single-column ON DELETE SET NULL FK to the parent's id.
 IF EXISTS (
   SELECT 1 FROM pg_catalog.pg_constraint c
   JOIN pg_catalog.pg_class child ON child.oid = c.conrelid
   JOIN pg_catalog.pg_namespace ns ON ns.oid = child.relnamespace
   WHERE c.contype = 'f' AND ns.nspname NOT IN ('auth','storage')
     AND (c.confrelid = 'auth.users'::regclass OR c.confrelid IN (
       SELECT pg_catalog.to_regclass('public.' || t.table_name) FROM public.account_deletion_targets() t))
     AND NOT (
       ns.nspname = 'public' AND EXISTS (
         SELECT 1 FROM public.account_deletion_targets() t
         JOIN pg_catalog.pg_attribute a ON a.attrelid = c.conrelid AND a.attname = t.owner_column
         WHERE t.table_name = child.relname AND c.conkey = ARRAY[a.attnum]
           AND c.confrelid IN ('auth.users'::regclass,'public.profiles'::regclass)
           AND cardinality(c.confkey) = 1 AND c.convalidated
           AND EXISTS (SELECT 1 FROM pg_catalog.pg_attribute dest
             WHERE dest.attrelid = c.confrelid AND dest.attnum = c.confkey[1] AND dest.attname = 'id')
       )
     )
     AND NOT (c.confdeltype = 'n' AND c.convalidated AND cardinality(c.conkey) = 1 AND cardinality(c.confkey) = 1
       AND c.confrelid IN ('auth.users'::regclass,'public.profiles'::regclass)
       AND EXISTS (SELECT 1 FROM public.account_deletion_shared_attribution() shared
         JOIN pg_catalog.pg_attribute a ON a.attrelid = c.conrelid AND a.attname = shared.column_name
         WHERE shared.schema_name = ns.nspname AND shared.table_name = child.relname AND c.conkey = ARRAY[a.attnum])
       AND EXISTS (SELECT 1 FROM pg_catalog.pg_attribute dest
         WHERE dest.attrelid = c.confrelid AND dest.attnum = c.confkey[1] AND dest.attname = 'id')
       AND NOT EXISTS (SELECT 1 FROM pg_catalog.pg_attribute a
         WHERE a.attrelid = c.conrelid AND a.attnum = ANY(c.conkey) AND a.attnotnull))
     AND NOT (ns.nspname = 'private' AND child.relname = 'guard_legacy_accounts'
       AND c.confrelid = 'auth.users'::regclass AND c.confdeltype = 'c' AND c.convalidated
       AND cardinality(c.conkey) = 1 AND cardinality(c.confkey) = 1
       AND EXISTS (SELECT 1 FROM pg_catalog.pg_attribute a
         WHERE a.attrelid = c.conrelid AND a.attnum = c.conkey[1] AND a.attname = 'user_id'))
 ) THEN RAISE EXCEPTION 'ACCOUNT_SCHEMA_REVIEW'; END IF;

 -- Detect owner-like fields not covered by the manifest or a reviewed SET NULL
 -- attribution FK. The manual inventory must also inspect email/free-text data.
 IF EXISTS (
   SELECT 1 FROM pg_catalog.pg_attribute a
   JOIN pg_catalog.pg_class r ON r.oid = a.attrelid
   JOIN pg_catalog.pg_namespace n ON n.oid = r.relnamespace
   WHERE n.nspname = 'public' AND r.relkind IN ('r','p') AND NOT a.attisdropped
     AND a.attname IN ('user_id','owner_id','created_by','updated_by','uploaded_by')
     AND NOT EXISTS (SELECT 1 FROM public.account_deletion_targets() t
       WHERE t.table_name = r.relname AND t.owner_column = a.attname)
     AND NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint c
       WHERE c.conrelid = r.oid AND c.contype = 'f' AND c.conkey = ARRAY[a.attnum]
         AND c.confrelid IN ('auth.users'::regclass,'public.profiles'::regclass)
         AND c.confdeltype = 'n' AND c.convalidated AND cardinality(c.confkey) = 1 AND NOT a.attnotnull
         AND EXISTS (SELECT 1 FROM public.account_deletion_shared_attribution() shared
           WHERE shared.schema_name = n.nspname AND shared.table_name = r.relname AND shared.column_name = a.attname)
         AND EXISTS (SELECT 1 FROM pg_catalog.pg_attribute dest
           WHERE dest.attrelid = c.confrelid AND dest.attnum = c.confkey[1] AND dest.attname = 'id'))
 ) THEN RAISE EXCEPTION 'ACCOUNT_SCHEMA_REVIEW'; END IF;

 -- Never delete shared uploads or edit Storage metadata. Ownership in any other
 -- bucket requires operator review/reassignment using a supported procedure.
 IF EXISTS (SELECT 1 FROM storage.objects o
   WHERE o.bucket_id <> 'private-notes'
     AND (to_jsonb(o)->>'owner_id' = p_user_id::text OR to_jsonb(o)->>'owner' = p_user_id::text))
 OR EXISTS (SELECT 1 FROM storage.buckets b
   WHERE to_jsonb(b)->>'owner_id' = p_user_id::text OR to_jsonb(b)->>'owner' = p_user_id::text)
 THEN RAISE EXCEPTION 'ACCOUNT_STORAGE_OWNERSHIP'; END IF;

 -- Last on purpose: when this is the only problem, delete-account removes the
 -- user's private images through the Storage API and runs the check again.
 IF EXISTS (SELECT 1 FROM storage.objects o WHERE o.bucket_id = 'private-notes'
   AND (split_part(o.name, '/', 1) = p_user_id::text
     OR to_jsonb(o)->>'owner_id' = p_user_id::text OR to_jsonb(o)->>'owner' = p_user_id::text))
 THEN RAISE EXCEPTION 'ACCOUNT_PRIVATE_FILES'; END IF;
END $$;

COMMIT;
