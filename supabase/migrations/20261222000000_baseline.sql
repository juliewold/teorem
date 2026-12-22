-- Baseline: the complete structure of the Teorem database on 2026-12-22.
--
-- Contains tables, functions, triggers, indexes, grants, row level security and storage rules. It contains no
-- rows from production, no accounts and no passwords. It replaces the 55 files in database/history/migrations,
-- which cannot build the database on their own.
--
-- Production already has this structure. There, the file must only be marked as applied, never run.
-- The check below stops it on any database that is not empty. BEGIN and COMMIT make the check stop the
-- whole file, also in tools that continue after an error.
-- Never edit this file. Later changes go in new migrations: docs/drift/database-migrations.md.

BEGIN;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relkind IN ('r', 'p', 'v', 'm'))
     OR EXISTS (SELECT 1 FROM pg_namespace WHERE nspname IN ('private', 'account_deletion_internal', 'security_backup', 'study_access'))
     OR EXISTS (SELECT 1 FROM auth.users)
     OR EXISTS (SELECT 1 FROM storage.objects) THEN
    RAISE EXCEPTION 'The baseline is only for an empty database. Nothing was changed.'
      USING HINT = 'On a database that already has this structure, mark the version as applied. See docs/drift/database-migrations.md.';
  END IF;
END $$;

-- A new Supabase project gives anon and authenticated full rights on every new object in public.
-- Remove that first, so only the rights listed further down apply.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated, service_role;

-- The role that may publish course content. The login role that is a member of it has a password and is
-- therefore created by hand in each environment: docs/drift/content-publishing.md.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'content_publisher') THEN
    CREATE ROLE content_publisher NOLOGIN;
  END IF;
END $$;

SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

CREATE SCHEMA IF NOT EXISTS "account_deletion_internal";

ALTER SCHEMA "account_deletion_internal" OWNER TO "postgres";

CREATE SCHEMA IF NOT EXISTS "private";

ALTER SCHEMA "private" OWNER TO "postgres";

COMMENT ON SCHEMA "public" IS 'standard public schema';

CREATE SCHEMA IF NOT EXISTS "security_backup";

ALTER SCHEMA "security_backup" OWNER TO "postgres";

CREATE SCHEMA IF NOT EXISTS "study_access";

ALTER SCHEMA "study_access" OWNER TO "postgres";

CREATE EXTENSION IF NOT EXISTS "pg_stat_statements" WITH SCHEMA "extensions";

CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";

CREATE EXTENSION IF NOT EXISTS "supabase_vault" WITH SCHEMA "vault";

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";

CREATE OR REPLACE FUNCTION "account_deletion_internal"."assert_account_deletion_complete"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $_$
   DECLARE target record; remaining boolean;
   BEGIN
    IF EXISTS (SELECT 1 FROM auth.users WHERE id = NEW.user_id) THEN
       RAISE EXCEPTION 'ACCOUNT_DELETION_INCOMPLETE';
        END IF;
         FOR target IN SELECT * FROM public.account_deletion_targets() LOOP
            EXECUTE format('SELECT EXISTS (SELECT 1 FROM public.%I WHERE %I = $1)', target.table_name, target.owner_column)
                 INTO remaining USING NEW.user_id;
                    IF remaining THEN RAISE EXCEPTION 'ACCOUNT_DELETION_INCOMPLETE'; END IF;
                     END LOOP;
                      DELETE FROM account_deletion_internal.pending_checks
                         WHERE user_id = NEW.user_id AND transaction_id = NEW.transaction_id;
                          INSERT INTO public.account_deletion_log(outcome) VALUES ('ACCOUNT_DELETED');
                           DELETE FROM public.account_deletion_log WHERE created_at < now() - interval '90 days';
                            RETURN NULL;
                            END $_$;

ALTER FUNCTION "account_deletion_internal"."assert_account_deletion_complete"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "private"."guard_identity_link"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$ DECLARE account_email text; BEGIN IF NEW.provider = 'email' THEN RETURN NEW; END IF; IF TG_OP = 'UPDATE' AND NEW.provider IS NOT DISTINCT FROM OLD.provider AND NEW.user_id IS NOT DISTINCT FROM OLD.user_id THEN RETURN NEW; END IF; IF EXISTS (SELECT 1 FROM private.guard_legacy_accounts l WHERE l.user_id = NEW.user_id) THEN RAISE EXCEPTION 'identity_link_blocked' USING ERRCODE = 'P0001'; END IF; SELECT lower(u.email) INTO account_email FROM auth.users u WHERE u.id = NEW.user_id; IF lower(coalesce(NEW.identity_data->>'email', '')) IS DISTINCT FROM account_email THEN RAISE EXCEPTION 'identity_email_mismatch' USING ERRCODE = 'P0001'; END IF; RETURN NEW; END; $$;

ALTER FUNCTION "private"."guard_identity_link"() OWNER TO "postgres";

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

 -- Never delete shared uploads or edit Storage metadata. Ownership in any
 -- bucket requires operator review/reassignment using a supported procedure.
 IF EXISTS (SELECT 1 FROM storage.objects o
   WHERE to_jsonb(o)->>'owner_id' = p_user_id::text OR to_jsonb(o)->>'owner' = p_user_id::text)
 OR EXISTS (SELECT 1 FROM storage.buckets b
   WHERE to_jsonb(b)->>'owner_id' = p_user_id::text OR to_jsonb(b)->>'owner' = p_user_id::text)
 THEN RAISE EXCEPTION 'ACCOUNT_STORAGE_OWNERSHIP'; END IF;
END $$;

ALTER FUNCTION "public"."account_deletion_preflight"("p_user_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."account_deletion_shared_attribution"() RETURNS TABLE("schema_name" "text", "table_name" "text", "column_name" "text")
    LANGUAGE "sql" IMMUTABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
                                        VALUES ('public', 'notes', 'created_by');
                                        $$;

ALTER FUNCTION "public"."account_deletion_shared_attribution"() OWNER TO "postgres";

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
        ('profiles','id')
 UNION ALL
 SELECT 'calendar_events','user_id' WHERE EXISTS (
   SELECT 1 FROM pg_catalog.pg_attribute
   WHERE attrelid = pg_catalog.to_regclass('public.calendar_events')
     AND attname = 'user_id' AND NOT attisdropped
 );
$$;

ALTER FUNCTION "public"."account_deletion_targets"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."append_note_order"() RETURNS "trigger"
    LANGUAGE "plpgsql"
    SET "search_path" TO 'public', 'pg_temp'
    AS $$
BEGIN
 IF TG_OP = 'INSERT' OR NEW.folder_id IS DISTINCT FROM OLD.folder_id OR NEW.subject_id IS DISTINCT FROM OLD.subject_id THEN
   SELECT coalesce(max(sort_order), -1) + 1 INTO NEW.sort_order FROM public.notes
   WHERE subject_id=NEW.subject_id AND folder_id IS NOT DISTINCT FROM NEW.folder_id AND id <> NEW.id;
 END IF;
 RETURN NEW;
END $$;

ALTER FUNCTION "public"."append_note_order"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."can_manage_note_folders"() RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
 SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin');
$$;

ALTER FUNCTION "public"."can_manage_note_folders"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."check_exam_bank_answer"("p_card_id" "text", "p_choices" integer[]) RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  v_key smallint[];
  v_count smallint;
  v_chosen smallint[];
  v_sorted smallint[];
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_bank_card(p_card_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  IF public.exam_bank_task_locked(uid, p_card_id) THEN
    RAISE EXCEPTION 'Svaret vises først etter innlevering' USING ERRCODE = '42501';
  END IF;
  SELECT k.correct_choices, k.option_count INTO v_key, v_count
    FROM public.exam_bank_keys k WHERE k.card_id = p_card_id;
  IF v_key IS NULL THEN
    RAISE EXCEPTION 'Fasit mangler for oppgaven' USING ERRCODE = 'P0001';
  END IF;
  IF p_choices IS NULL OR cardinality(p_choices) > 9
     OR EXISTS (SELECT 1 FROM unnest(p_choices) AS c WHERE c < 0 OR c >= v_count) THEN
    RAISE EXCEPTION 'Ugyldig svar' USING ERRCODE = '22023';
  END IF;
  v_chosen := ARRAY(SELECT DISTINCT c::smallint FROM unnest(p_choices) AS c ORDER BY 1);
  v_sorted := ARRAY(SELECT DISTINCT x FROM unnest(v_key) AS x ORDER BY x);
  RETURN jsonb_build_object(
    'correct', v_chosen = v_sorted,
    'correctChoices', to_jsonb(v_sorted)
  );
END $$;

ALTER FUNCTION "public"."check_exam_bank_answer"("p_card_id" "text", "p_choices" integer[]) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."complete_subject_structure"("p_subject_id" "text", "p_plan" "jsonb", "p_note_ids" "jsonb") RETURNS "jsonb"
    LANGUAGE "plpgsql"
    SET "search_path" TO 'public', 'pg_temp'
    AS $$
DECLARE
  t jsonb; s jsonb; n jsonb;
  topic_row public.topics%ROWTYPE;
  subtopic_row public.subtopics%ROWTYPE;
  note_row public.notes%ROWTYPE;
  topic_name text; subtopic_name text;
  topics_created integer := 0; subtopics_created integer := 0;
  notes_organized integer := 0; notes_skipped integer := 0;
  reused_topics text[] := '{}'; reused_subtopics text[] := '{}';
  created_topics text[] := '{}'; created_subtopics text[] := '{}';
  handled_notes text[] := '{}';
BEGIN
  IF jsonb_typeof(p_plan->'topics') IS DISTINCT FROM 'array'
     OR jsonb_typeof(p_note_ids) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'Invalid structure plan';
  END IF;
  -- Serializes concurrent AI completions for this subject. RLS still applies.
  PERFORM pg_advisory_xact_lock(hashtextextended('subject-structure:' || p_subject_id, 0));
  -- Lock notes before checking manual links. Normal editor updates acquire these
  -- same row locks; FK inserts into note_subtopics must also wait for them.
  PERFORM id FROM public.notes WHERE subject_id::text = p_subject_id
    AND p_note_ids ? id::text ORDER BY id FOR UPDATE;
  FOR n IN SELECT value FROM jsonb_array_elements(p_note_ids) LOOP
    IF jsonb_typeof(n) <> 'string' OR NOT EXISTS (
      SELECT 1 FROM public.notes WHERE id::text = n #>> '{}' AND subject_id::text = p_subject_id
    ) THEN RAISE EXCEPTION 'Unknown or inaccessible input note'; END IF;
  END LOOP;

  FOR t IN SELECT value FROM jsonb_array_elements(p_plan->'topics') LOOP
    IF jsonb_typeof(t->'name') IS DISTINCT FROM 'string' OR btrim(t->>'name') = ''
       OR jsonb_typeof(t->'subtopics') IS DISTINCT FROM 'array' THEN
      RAISE EXCEPTION 'Invalid topic';
    END IF;
    topic_name := lower(regexp_replace(normalize(btrim(t->>'name'), NFKC), '\s+', ' ', 'g'));
    IF t->>'id' IS NOT NULL THEN
      SELECT * INTO topic_row FROM public.topics WHERE id::text = t->>'id' AND subject_id::text = p_subject_id;
      IF NOT FOUND THEN RAISE EXCEPTION 'Unknown or inaccessible topic'; END IF;
    ELSE
      SELECT * INTO topic_row FROM public.topics WHERE subject_id::text = p_subject_id
        AND lower(regexp_replace(normalize(btrim(name), NFKC), '\s+', ' ', 'g')) = topic_name
        ORDER BY sort_order, id LIMIT 1;
      IF NOT FOUND THEN
        INSERT INTO public.topics(subject_id, name, sort_order)
          VALUES (p_subject_id, btrim(t->>'name'),
            (SELECT coalesce(max(sort_order), -1) + 1 FROM public.topics WHERE subject_id::text = p_subject_id))
          RETURNING * INTO topic_row;
        topics_created := topics_created + 1;
        created_topics := array_append(created_topics, topic_row.id::text);
      END IF;
    END IF;
    IF NOT topic_row.id::text = ANY(created_topics || reused_topics) THEN
      reused_topics := array_append(reused_topics, topic_row.id::text);
    END IF;

    FOR s IN SELECT value FROM jsonb_array_elements(t->'subtopics') LOOP
      IF jsonb_typeof(s->'name') IS DISTINCT FROM 'string' OR btrim(s->>'name') = ''
         OR jsonb_typeof(s->'noteIds') IS DISTINCT FROM 'array' THEN
        RAISE EXCEPTION 'Invalid subtopic';
      END IF;
      subtopic_name := lower(regexp_replace(normalize(btrim(s->>'name'), NFKC), '\s+', ' ', 'g'));
      IF s->>'id' IS NOT NULL THEN
        SELECT * INTO subtopic_row FROM public.subtopics WHERE id::text = s->>'id' AND topic_id = topic_row.id;
        IF NOT FOUND THEN RAISE EXCEPTION 'Unknown subtopic or wrong parent'; END IF;
      ELSE
        SELECT * INTO subtopic_row FROM public.subtopics WHERE topic_id = topic_row.id
          AND lower(regexp_replace(normalize(btrim(name), NFKC), '\s+', ' ', 'g')) = subtopic_name
          ORDER BY sort_order, id LIMIT 1;
        IF NOT FOUND THEN
          INSERT INTO public.subtopics(topic_id, name, sort_order)
            VALUES (topic_row.id, btrim(s->>'name'),
              (SELECT coalesce(max(sort_order), -1) + 1 FROM public.subtopics WHERE topic_id = topic_row.id))
            RETURNING * INTO subtopic_row;
          subtopics_created := subtopics_created + 1;
          created_subtopics := array_append(created_subtopics, subtopic_row.id::text);
        END IF;
      END IF;
      IF NOT subtopic_row.id::text = ANY(created_subtopics || reused_subtopics) THEN
        reused_subtopics := array_append(reused_subtopics, subtopic_row.id::text);
      END IF;

      FOR n IN SELECT value FROM jsonb_array_elements(s->'noteIds') LOOP
        IF jsonb_typeof(n) <> 'string' OR NOT p_note_ids ? (n #>> '{}') THEN
          RAISE EXCEPTION 'Plan includes a protected or unknown note';
        END IF;
        IF (n #>> '{}') = ANY(handled_notes) THEN RAISE EXCEPTION 'Duplicate note assignment'; END IF;
        handled_notes := array_append(handled_notes, n #>> '{}');
        SELECT * INTO STRICT note_row FROM public.notes WHERE id::text = n #>> '{}' AND subject_id::text = p_subject_id;
        IF note_row.subtopic_id IS NOT NULL OR EXISTS (
          SELECT 1 FROM public.note_subtopics WHERE note_id = note_row.id
        ) THEN
          notes_skipped := notes_skipped + 1;
          CONTINUE;
        END IF;
        UPDATE public.notes SET subtopic_id = subtopic_row.id
          WHERE id = note_row.id AND subtopic_id IS NULL;
        IF NOT FOUND THEN RAISE EXCEPTION 'Note placement not permitted'; END IF;
        INSERT INTO public.note_subtopics(note_id, subtopic_id) VALUES (note_row.id, subtopic_row.id);
        notes_organized := notes_organized + 1;
      END LOOP;
    END LOOP;
  END LOOP;
  IF cardinality(handled_notes) <> jsonb_array_length(p_note_ids) THEN
    RAISE EXCEPTION 'Plan omitted input notes';
  END IF;
  RETURN jsonb_build_object(
    'topicsCreated', topics_created, 'subtopicsCreated', subtopics_created,
    'topicsReused', cardinality(reused_topics), 'subtopicsReused', cardinality(reused_subtopics),
    'notesOrganized', notes_organized, 'notesSkipped', notes_skipped);
END;
$$;

ALTER FUNCTION "public"."complete_subject_structure"("p_subject_id" "text", "p_plan" "jsonb", "p_note_ids" "jsonb") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."delete_account_personal_data"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $_$
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           DECLARE target record; expected bigint; removed bigint; remaining boolean;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           BEGIN
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            -- Recheck inside the deletion transaction: preflight RPC is not a transaction
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             -- spanning the subsequent Auth API call. Any failure rolls back Auth + data.
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              PERFORM public.account_deletion_preflight(OLD.id);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               INSERT INTO account_deletion_internal.pending_checks(user_id) VALUES (OLD.id)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                ON CONFLICT DO NOTHING;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 FOR target IN SELECT * FROM public.account_deletion_targets()
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    ORDER BY (table_name = 'profiles'), table_name LOOP
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       EXECUTE format('SELECT count(*) FROM (SELECT 1 FROM public.%I WHERE %I = $1 FOR UPDATE) locked_rows', target.table_name, target.owner_column)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            INTO expected USING OLD.id;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               EXECUTE format('DELETE FROM public.%I WHERE %I = $1', target.table_name, target.owner_column) USING OLD.id;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  GET DIAGNOSTICS removed = ROW_COUNT;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     IF removed <> expected THEN RAISE EXCEPTION 'ACCOUNT_DELETION_INCOMPLETE'; END IF;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      END LOOP;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       -- A later cleanup trigger may recreate rows in a table already visited.
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        FOR target IN SELECT * FROM public.account_deletion_targets() LOOP
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           EXECUTE format('SELECT EXISTS (SELECT 1 FROM public.%I WHERE %I = $1)', target.table_name, target.owner_column)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                INTO remaining USING OLD.id;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   IF remaining THEN RAISE EXCEPTION 'ACCOUNT_DELETION_INCOMPLETE'; END IF;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    END LOOP;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     RETURN OLD;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     END $_$;

ALTER FUNCTION "public"."delete_account_personal_data"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."delete_note_folder"("p_folder_id" "uuid") RETURNS "void"
    LANGUAGE "plpgsql"
    SET "search_path" TO 'public', 'pg_temp'
    AS $$
DECLARE target public.note_folders%ROWTYPE; expected_folders integer; expected_notes integer; changed integer;
BEGIN
 IF NOT public.can_manage_note_folders() THEN
   RAISE EXCEPTION 'Only admins may delete shared folders' USING ERRCODE = '42501';
 END IF;
 SELECT * INTO target FROM public.note_folders WHERE id = p_folder_id FOR UPDATE;
 IF NOT FOUND THEN
   RAISE EXCEPTION 'Unknown or inaccessible folder' USING ERRCODE = 'P0002';
 END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('folder-tree:' || target.subject_id::text, 0));

 SELECT count(*) INTO expected_folders FROM public.note_folders WHERE parent_id = target.id;
 SELECT count(*) INTO expected_notes FROM public.notes WHERE folder_id = target.id;

 UPDATE public.note_folders SET parent_id = target.parent_id WHERE parent_id = target.id;
 GET DIAGNOSTICS changed = ROW_COUNT;
 IF changed <> expected_folders THEN
   RAISE EXCEPTION 'Could not move all subfolders; the folder was not deleted' USING ERRCODE = '42501';
 END IF;

 UPDATE public.notes SET folder_id = target.parent_id WHERE folder_id = target.id;
 GET DIAGNOSTICS changed = ROW_COUNT;
 IF changed <> expected_notes THEN
   RAISE EXCEPTION 'Could not move all notes; the folder was not deleted' USING ERRCODE = '42501';
 END IF;

 DELETE FROM public.note_folders WHERE id = target.id;
 GET DIAGNOSTICS changed = ROW_COUNT;
 IF changed <> 1 THEN
   RAISE EXCEPTION 'The folder could not be deleted' USING ERRCODE = '42501';
 END IF;
END $$;

ALTER FUNCTION "public"."delete_note_folder"("p_folder_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."exam_bank_task_locked"("p_user" "uuid", "p_card_id" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT EXISTS (
    SELECT 1
      FROM public.exam_attempt_tasks t
      JOIN public.exam_attempts a ON a.id = t.attempt_id
     WHERE t.user_id = p_user
       AND t.task_key = p_card_id
       AND a.status = 'in_progress'
       AND a.exam_ref LIKE 'bank:%'
  );
$$;

ALTER FUNCTION "public"."exam_bank_task_locked"("p_user" "uuid", "p_card_id" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."finish_exam_attempt"("p_attempt_id" "uuid", "p_force" boolean DEFAULT false) RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  a public.exam_attempts;
BEGIN
  SELECT * INTO a FROM public.exam_attempts WHERE id = p_attempt_id FOR UPDATE;
  IF NOT FOUND OR a.status <> 'in_progress' THEN
    RETURN;
  END IF;
  IF NOT p_force AND now() < a.deadline_at THEN
    RETURN;
  END IF;

  UPDATE public.exam_attempts
     SET status = CASE WHEN now() < a.deadline_at THEN 'submitted' ELSE 'expired' END,
         finished_at = LEAST(now(), a.deadline_at)
   WHERE id = p_attempt_id;

  UPDATE public.exam_attempt_answers ans
     SET is_correct = CASE WHEN ans.choice_key IS NULL THEN NULL
                           ELSE ans.choice_key = k.correct_choices[1]::text END
    FROM public.exam_attempt_tasks t
    JOIN public.exam_bank_keys k
      ON k.card_id = t.task_key AND cardinality(k.correct_choices) = 1
   WHERE ans.attempt_id = p_attempt_id
     AND t.attempt_id = p_attempt_id
     AND t.task_key = ans.task_key
     AND t.answer_kind = 'choice'
     AND a.exam_ref LIKE 'bank:%';
END $$;

ALTER FUNCTION "public"."finish_exam_attempt"("p_attempt_id" "uuid", "p_force" boolean) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_exam_attempt"("p_attempt_id" "uuid") RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  a public.exam_attempts;
  v_result jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_exam_attempt(p_attempt_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid) THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;
  -- An attempt whose time has run out is finished here, so the stored status is correct.
  PERFORM public.finish_exam_attempt(p_attempt_id, false);
  SELECT * INTO a FROM public.exam_attempts WHERE id = p_attempt_id;
  SELECT jsonb_build_object(
    'id', a.id,
    'examRef', a.exam_ref,
    'subjectId', a.subject_id,
    'examTitle', a.exam_title,
    'durationSeconds', a.duration_seconds,
    'extraSeconds', a.extra_seconds,
    'startedAt', a.started_at,
    'deadlineAt', a.deadline_at,
    'status', a.status,
    'finishedAt', a.finished_at,
    'serverNow', now(),
    'tasks', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'key', t.task_key,
        'label', t.label,
        'order', t.sort_order,
        'kind', t.answer_kind,
        'correctChoice', CASE WHEN a.status <> 'in_progress' AND cardinality(k.correct_choices) = 1
                              THEN k.correct_choices[1]::text END,
        'choiceKey', ans.choice_key,
        'answerText', ans.answer_text,
        'marked', COALESCE(ans.marked, false),
        'isCorrect', ans.is_correct,
        'selfAssessment', COALESCE(ans.self_assessment, 'unrated')
      ) ORDER BY t.sort_order)
      FROM public.exam_attempt_tasks t
      LEFT JOIN public.exam_attempt_answers ans
        ON ans.attempt_id = t.attempt_id AND ans.task_key = t.task_key
      LEFT JOIN public.exam_bank_keys k
        ON a.exam_ref LIKE 'bank:%' AND k.card_id = t.task_key
      WHERE t.attempt_id = a.id
    ), '[]'::jsonb)
  ) INTO v_result;
  RETURN v_result;
END $$;

ALTER FUNCTION "public"."get_exam_attempt"("p_attempt_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_exam_bank_solution"("p_card_id" "text") RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  v_solution jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_bank_card(p_card_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  IF public.exam_bank_task_locked(uid, p_card_id) THEN
    RAISE EXCEPTION 'Løsningsforslaget vises først etter innlevering' USING ERRCODE = '42501';
  END IF;
  SELECT s.solution INTO v_solution FROM public.exam_bank_solutions s WHERE s.card_id = p_card_id;
  IF v_solution IS NULL THEN
    RAISE EXCEPTION 'Fant ikke løsningsforslaget' USING ERRCODE = 'P0002';
  END IF;
  RETURN v_solution;
END $$;

ALTER FUNCTION "public"."get_exam_bank_solution"("p_card_id" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."guard_concept_review_delete"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $_$
DECLARE ref record; linked boolean;
BEGIN
 IF NOT public.can_manage_note_folders() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE = '42501'; END IF;
 LOCK TABLE public.notes IN SHARE ROW EXCLUSIVE MODE;
 IF EXISTS (SELECT 1 FROM public.notes n WHERE
   strpos(to_jsonb(n)::text, OLD.id::text) > 0 OR
   (nullif(OLD.slug, '') IS NOT NULL AND strpos(to_jsonb(n)::text, '/concepts/' || OLD.slug) > 0)) THEN
   RAISE EXCEPTION 'Begrepet refereres fra notatdata og kan ikke slettes uten å endre notatet.';
 END IF;
 FOR ref IN SELECT c.conrelid::regclass AS relation, a.attname AS column_name, cardinality(c.conkey) AS keys, target.attname AS target_column
   FROM pg_catalog.pg_constraint c
   JOIN pg_catalog.pg_attribute a ON a.attrelid = c.conrelid AND a.attnum = c.conkey[1]
   JOIN pg_catalog.pg_attribute target ON target.attrelid = c.confrelid AND target.attnum = c.confkey[1]
   WHERE c.contype = 'f' AND c.confrelid = 'public.concepts'::regclass
     AND NOT (c.conrelid = 'public.concept_subtopics'::regclass AND a.attname = 'concept_id')
 LOOP
   IF ref.keys <> 1 THEN RAISE EXCEPTION 'Ukjent sammensatt begrepsreferanse; sletting stoppet.'; END IF;
   EXECUTE format('SELECT EXISTS (SELECT 1 FROM %s WHERE %I::text = $1)', ref.relation, ref.column_name)
     INTO linked USING to_jsonb(OLD)->>ref.target_column;
   IF linked THEN RAISE EXCEPTION 'Begrepet har andre referanser; sletting stoppet.'; END IF;
 END LOOP;
 DELETE FROM public.concept_subtopics WHERE concept_id::text = OLD.id::text;
 RETURN OLD;
END $_$;

ALTER FUNCTION "public"."guard_concept_review_delete"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."guard_exam_attempt_child"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.exam_attempts a WHERE a.id = NEW.attempt_id AND a.user_id = NEW.user_id
  ) THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = '23503';
  END IF;
  IF TG_TABLE_NAME = 'exam_attempt_answers' AND NOT EXISTS (
    SELECT 1 FROM public.exam_attempt_tasks t WHERE t.attempt_id = NEW.attempt_id AND t.task_key = NEW.task_key
  ) THEN
    RAISE EXCEPTION 'Ukjent oppgave' USING ERRCODE = '23503';
  END IF;
  RETURN NEW;
END $$;

ALTER FUNCTION "public"."guard_exam_attempt_child"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."guard_exam_attempt_update"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
BEGIN
  IF NEW.id IS DISTINCT FROM OLD.id
     OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.exam_ref IS DISTINCT FROM OLD.exam_ref
     OR NEW.subject_id IS DISTINCT FROM OLD.subject_id
     OR NEW.exam_title IS DISTINCT FROM OLD.exam_title
     OR NEW.duration_seconds IS DISTINCT FROM OLD.duration_seconds
     OR NEW.extra_seconds IS DISTINCT FROM OLD.extra_seconds
     OR NEW.started_at IS DISTINCT FROM OLD.started_at
     OR NEW.deadline_at IS DISTINCT FROM OLD.deadline_at THEN
    RAISE EXCEPTION 'Exam attempt timing and identity cannot be changed' USING ERRCODE = '42501';
  END IF;
  IF OLD.status <> 'in_progress' AND NEW.status IS DISTINCT FROM OLD.status THEN
    RAISE EXCEPTION 'A finished exam attempt cannot change status' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;

ALTER FUNCTION "public"."guard_exam_attempt_update"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."handle_new_user"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
begin
  insert into public.profiles (
    id,
    username,
    full_name
  )
  values (
    new.id,
    lower(
      nullif(
        trim(new.raw_user_meta_data ->> 'username'),
        ''
      )
    ),
    nullif(
      trim(new.raw_user_meta_data ->> 'full_name'),
      ''
    )
  );

  return new;
end;
$$;

ALTER FUNCTION "public"."handle_new_user"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."list_exam_attempts"("p_subject_id" "text") RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  r record;
  v_result jsonb;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_subject(p_subject_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  FOR r IN SELECT id FROM public.exam_attempts
            WHERE user_id = uid AND subject_id = p_subject_id AND status = 'in_progress' LOOP
    PERFORM public.finish_exam_attempt(r.id, false);
  END LOOP;

  SELECT COALESCE(jsonb_agg(row_to_json(x)::jsonb ORDER BY x."startedAt" DESC), '[]'::jsonb)
    INTO v_result
    FROM (
      SELECT a.id, a.exam_ref AS "examRef", a.exam_title AS "examTitle", a.status,
             a.started_at AS "startedAt", a.finished_at AS "finishedAt",
             a.duration_seconds AS "durationSeconds", a.extra_seconds AS "extraSeconds",
             (SELECT count(*) FROM public.exam_attempt_tasks t WHERE t.attempt_id = a.id) AS "taskCount",
             (SELECT count(*) FROM public.exam_attempt_tasks t
               WHERE t.attempt_id = a.id AND t.answer_kind = 'choice') AS "choiceCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id AND ans.is_correct) AS "correctCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id
                 AND (ans.choice_key IS NOT NULL OR ans.answer_text IS NOT NULL)) AS "answeredCount",
             (SELECT count(*) FROM public.exam_attempt_answers ans
               WHERE ans.attempt_id = a.id AND ans.self_assessment <> 'unrated') AS "assessedCount"
        FROM public.exam_attempts a
       WHERE a.user_id = uid AND a.subject_id = p_subject_id
    ) x;
  RETURN v_result;
END $$;

ALTER FUNCTION "public"."list_exam_attempts"("p_subject_id" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."notes_keep_content_json_in_step"() RETURNS "trigger"
    LANGUAGE "plpgsql"
    SET "search_path" TO ''
    AS $$
BEGIN
  IF NEW.content IS DISTINCT FROM OLD.content AND NEW.content_json IS NOT DISTINCT FROM OLD.content_json THEN
    NEW.content_json := NULL;
  END IF;
  RETURN NEW;
END;
$$;

ALTER FUNCTION "public"."notes_keep_content_json_in_step"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."protect_profile_admin_role"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
BEGIN
 IF (TG_OP = 'INSERT' AND NEW.role::text = 'admin') OR
    (TG_OP = 'UPDATE' AND (NEW.role IS DISTINCT FROM OLD.role OR NEW.id IS DISTINCT FROM OLD.id)) THEN
   IF current_setting('role', true) IN ('anon', 'authenticated')
      AND NOT public.can_manage_note_folders() THEN
     RAISE EXCEPTION 'Only admins may change profile roles or identities' USING ERRCODE = '42501';
   END IF;
 END IF;
 RETURN NEW;
END $$;

ALTER FUNCTION "public"."protect_profile_admin_role"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."publish_course_folder"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_topic_id" "uuid", "p_parent_id" "uuid", "p_sort_order" integer, "p_color_index" integer, "p_release_revision" "text") RETURNS "text"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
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

ALTER FUNCTION "public"."publish_course_folder"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_topic_id" "uuid", "p_parent_id" "uuid", "p_sort_order" integer, "p_color_index" integer, "p_release_revision" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."publish_course_note"("p_id" "uuid", "p_subject_id" "text", "p_slug" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_expected_md5" "text", "p_content_json" "text", "p_expected_json_md5" "text", "p_folder_id" "uuid", "p_sort_order" integer, "p_lecture_key" "text", "p_theme_no" integer, "p_subtopic_id" "uuid", "p_release_revision" "text") RETURNS "text"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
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

ALTER FUNCTION "public"."publish_course_note"("p_id" "uuid", "p_subject_id" "text", "p_slug" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_expected_md5" "text", "p_content_json" "text", "p_expected_json_md5" "text", "p_folder_id" "uuid", "p_sort_order" integer, "p_lecture_key" "text", "p_theme_no" integer, "p_subtopic_id" "uuid", "p_release_revision" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."publish_course_note_subtopics"("p_note_id" "uuid", "p_subtopic_ids" "uuid"[], "p_release_revision" "text") RETURNS "text"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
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

ALTER FUNCTION "public"."publish_course_note_subtopics"("p_note_id" "uuid", "p_subtopic_ids" "uuid"[], "p_release_revision" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."publish_course_subtopic"("p_id" "uuid", "p_topic_id" "uuid", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") RETURNS "text"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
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

ALTER FUNCTION "public"."publish_course_subtopic"("p_id" "uuid", "p_topic_id" "uuid", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."publish_course_topic"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") RETURNS "text"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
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

ALTER FUNCTION "public"."publish_course_topic"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."publish_course_topic_introduction"("p_topic_id" "uuid", "p_introduction" "text", "p_release_revision" "text") RETURNS "text"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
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

ALTER FUNCTION "public"."publish_course_topic_introduction"("p_topic_id" "uuid", "p_introduction" "text", "p_release_revision" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."reorder_note_folders"("p_subject_id" "text", "p_folder_ids" "uuid"[]) RETURNS "void"
    LANGUAGE "plpgsql"
    SET "search_path" TO 'public', 'pg_temp'
    AS $$
DECLARE expected integer; changed integer;
BEGIN
 IF NOT public.can_manage_note_folders() THEN
   RAISE EXCEPTION 'Only admins may reorder shared folders' USING ERRCODE = '42501';
 END IF;
 IF p_folder_ids IS NULL OR array_position(p_folder_ids, NULL) IS NOT NULL
 OR cardinality(p_folder_ids) <> (SELECT count(DISTINCT id) FROM unnest(p_folder_ids) AS ids(id)) THEN
   RAISE EXCEPTION 'Invalid folder order';
 END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('folder-order:' || p_subject_id, 0));
 PERFORM id FROM public.note_folders WHERE subject_id::text = p_subject_id ORDER BY id FOR UPDATE;
 SELECT count(*) INTO expected FROM public.note_folders
 WHERE subject_id::text = p_subject_id AND parent_id IS NULL;
 IF expected <> cardinality(p_folder_ids) OR EXISTS (
   SELECT 1 FROM unnest(p_folder_ids) AS ids(id) WHERE NOT EXISTS (
     SELECT 1 FROM public.note_folders f
     WHERE f.id = ids.id AND f.subject_id::text = p_subject_id AND f.parent_id IS NULL
   )
 ) THEN RAISE EXCEPTION 'Folder list changed; reload before reordering'; END IF;
 UPDATE public.note_folders f SET sort_order = position.ordinality - 1
 FROM unnest(p_folder_ids) WITH ORDINALITY AS position(id, ordinality)
 WHERE f.id = position.id AND f.subject_id::text = p_subject_id AND f.parent_id IS NULL;
 GET DIAGNOSTICS changed = ROW_COUNT;
 IF changed <> expected THEN RAISE EXCEPTION 'Not all folders could be reordered'; END IF;
END $$;

ALTER FUNCTION "public"."reorder_note_folders"("p_subject_id" "text", "p_folder_ids" "uuid"[]) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."reorder_notes"("p_subject_id" "text", "p_folder_id" "uuid", "p_note_ids" "uuid"[]) RETURNS "void"
    LANGUAGE "plpgsql"
    SET "search_path" TO 'public', 'pg_temp'
    AS $$
DECLARE expected integer; changed integer;
BEGIN
 IF NOT public.can_manage_note_folders() THEN
   RAISE EXCEPTION 'Only admins may reorder shared notes' USING ERRCODE='42501';
 END IF;
 IF p_note_ids IS NULL OR array_position(p_note_ids,NULL) IS NOT NULL
 OR cardinality(p_note_ids) <> (SELECT count(DISTINCT id) FROM unnest(p_note_ids) ids(id)) THEN
   RAISE EXCEPTION 'Invalid note order';
 END IF;
 IF p_folder_id IS NOT NULL AND NOT EXISTS (
   SELECT 1 FROM public.note_folders WHERE id=p_folder_id AND subject_id::text=p_subject_id
 ) THEN RAISE EXCEPTION 'Unknown or inaccessible folder'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('note-order:' || p_subject_id,0));
 PERFORM id FROM public.notes WHERE subject_id::text=p_subject_id AND folder_id IS NOT DISTINCT FROM p_folder_id ORDER BY id FOR UPDATE;
 SELECT count(*) INTO expected FROM public.notes WHERE subject_id::text=p_subject_id AND folder_id IS NOT DISTINCT FROM p_folder_id;
 IF expected <> cardinality(p_note_ids) OR EXISTS (
   SELECT 1 FROM unnest(p_note_ids) ids(id) WHERE NOT EXISTS (
     SELECT 1 FROM public.notes n WHERE n.id=ids.id AND n.subject_id::text=p_subject_id AND n.folder_id IS NOT DISTINCT FROM p_folder_id
   )
 ) THEN RAISE EXCEPTION 'Note list changed; reload before reordering'; END IF;
 UPDATE public.notes n SET sort_order=position.ordinality-1
 FROM unnest(p_note_ids) WITH ORDINALITY position(id,ordinality)
 WHERE n.id=position.id AND n.subject_id::text=p_subject_id AND n.folder_id IS NOT DISTINCT FROM p_folder_id;
 GET DIAGNOSTICS changed=ROW_COUNT;
 IF changed <> expected THEN RAISE EXCEPTION 'Not all notes could be reordered'; END IF;
END $$;

ALTER FUNCTION "public"."reorder_notes"("p_subject_id" "text", "p_folder_id" "uuid", "p_note_ids" "uuid"[]) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."review_concept_action"("p_id" "text", "p_expected" "jsonb", "p_action" "text", "p_values" "jsonb" DEFAULT NULL::"jsonb") RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE current_row public.concepts%ROWTYPE;
BEGIN
 IF NOT public.can_manage_note_folders() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE = '42501'; END IF;
 IF p_action NOT IN ('edit','delete') OR p_action IS NULL THEN RAISE EXCEPTION 'Invalid action'; END IF;
 SELECT * INTO current_row FROM public.concepts WHERE id::text = p_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Begrepet finnes ikke lenger. Last gjennomgangen på nytt.'; END IF;
 IF p_expected IS DISTINCT FROM jsonb_build_object('name',current_row.name,'shortDefinition',current_row.short_definition,'explanation',current_row.explanation) THEN
  RAISE EXCEPTION 'Begrepet er endret siden gjennomgangen ble lastet. Last på nytt før du fortsetter.';
 END IF;
 IF p_action = 'delete' THEN
  DELETE FROM public.concepts WHERE id = current_row.id;
 ELSE
  IF jsonb_typeof(p_values->'name') IS DISTINCT FROM 'string'
    OR jsonb_typeof(p_values->'shortDefinition') IS DISTINCT FROM 'string'
    OR jsonb_typeof(p_values->'explanation') IS DISTINCT FROM 'string'
    OR length(btrim(p_values->>'name')) NOT BETWEEN 1 AND 300
    OR length(btrim(p_values->>'shortDefinition')) NOT BETWEEN 1 AND 10000
    OR length(p_values->>'explanation') > 50000 THEN RAISE EXCEPTION 'Ugyldige tekstfelt'; END IF;
  IF EXISTS (SELECT 1 FROM public.concepts WHERE id <> current_row.id AND lower(btrim(name)) = lower(btrim(p_values->>'name'))) THEN
   RAISE EXCEPTION 'Et annet begrep har allerede dette navnet. Ingen sammenslåing utføres.';
  END IF;
  UPDATE public.concepts SET name=btrim(p_values->>'name'), short_definition=btrim(p_values->>'shortDefinition'),
    explanation=p_values->>'explanation' WHERE id=current_row.id;
 END IF;
END $$;

ALTER FUNCTION "public"."review_concept_action"("p_id" "text", "p_expected" "jsonb", "p_action" "text", "p_values" "jsonb") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."save_exam_answer"("p_attempt_id" "uuid", "p_task_key" "text", "p_choice_key" "text", "p_answer_text" "text", "p_marked" boolean) RETURNS "jsonb"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $_$
DECLARE
  uid uuid := auth.uid();
  a public.exam_attempts;
  v_kind text;
  v_status text;
  v_now timestamptz := now();
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_exam_attempt(p_attempt_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO a FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;

  -- A late save is rejected without an error, so the expiry itself is kept.
  IF a.status <> 'in_progress' OR v_now >= a.deadline_at THEN
    PERFORM public.finish_exam_attempt(p_attempt_id, false);
    SELECT status INTO v_status FROM public.exam_attempts WHERE id = p_attempt_id;
    RETURN jsonb_build_object('ok', false, 'status', v_status);
  END IF;

  SELECT t.answer_kind INTO v_kind FROM public.exam_attempt_tasks t
   WHERE t.attempt_id = p_attempt_id AND t.task_key = p_task_key;
  IF v_kind IS NULL THEN
    RAISE EXCEPTION 'Ukjent oppgave' USING ERRCODE = '22023';
  END IF;

  IF v_kind = 'choice' THEN
    IF p_choice_key IS NOT NULL AND (
         p_choice_key !~ '^[0-9]$'
         OR NOT EXISTS (
              SELECT 1 FROM public.exam_bank_keys k
               WHERE k.card_id = p_task_key AND p_choice_key::integer < k.option_count)
       ) THEN
      RAISE EXCEPTION 'Ugyldig svar' USING ERRCODE = '22023';
    END IF;
    INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key, answer_text, marked, updated_at)
    VALUES (p_attempt_id, uid, p_task_key, p_choice_key, NULL, COALESCE(p_marked, false), v_now)
    ON CONFLICT (attempt_id, task_key) DO UPDATE
      SET choice_key = EXCLUDED.choice_key, answer_text = NULL,
          marked = EXCLUDED.marked, updated_at = EXCLUDED.updated_at;
  ELSE
    IF p_answer_text IS NOT NULL AND char_length(p_answer_text) > 20000 THEN
      RAISE EXCEPTION 'Svaret er for langt' USING ERRCODE = '22001';
    END IF;
    INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, choice_key, answer_text, marked, updated_at)
    VALUES (p_attempt_id, uid, p_task_key, NULL, p_answer_text, COALESCE(p_marked, false), v_now)
    ON CONFLICT (attempt_id, task_key) DO UPDATE
      SET choice_key = NULL, answer_text = EXCLUDED.answer_text,
          marked = EXCLUDED.marked, updated_at = EXCLUDED.updated_at;
  END IF;
  RETURN jsonb_build_object('ok', true, 'savedAt', v_now);
END $_$;

ALTER FUNCTION "public"."save_exam_answer"("p_attempt_id" "uuid", "p_task_key" "text", "p_choice_key" "text", "p_answer_text" "text", "p_marked" boolean) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."set_calendar_event_updated_at"() RETURNS "trigger"
    LANGUAGE "plpgsql"
    SET "search_path" TO ''
    AS $$
begin
  new.updated_at = now();
  return new;
end;
$$;

ALTER FUNCTION "public"."set_calendar_event_updated_at"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."set_exam_self_assessment"("p_attempt_id" "uuid", "p_task_key" "text", "p_value" "text") RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  v_status text;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT study_access.can_read_exam_attempt(p_attempt_id) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;
  IF p_value NOT IN ('unrated', 'correct', 'partial', 'wrong') THEN
    RAISE EXCEPTION 'Ugyldig egenvurdering' USING ERRCODE = '22023';
  END IF;
  SELECT status INTO v_status FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;
  IF v_status = 'in_progress' THEN
    RAISE EXCEPTION 'Egenvurdering er først tilgjengelig etter innlevering' USING ERRCODE = 'P0001';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.exam_attempt_tasks
                  WHERE attempt_id = p_attempt_id AND task_key = p_task_key) THEN
    RAISE EXCEPTION 'Ukjent oppgave' USING ERRCODE = '22023';
  END IF;
  INSERT INTO public.exam_attempt_answers (attempt_id, user_id, task_key, self_assessment)
  VALUES (p_attempt_id, uid, p_task_key, p_value)
  ON CONFLICT (attempt_id, task_key) DO UPDATE
    SET self_assessment = EXCLUDED.self_assessment, updated_at = now();
END $$;

ALTER FUNCTION "public"."set_exam_self_assessment"("p_attempt_id" "uuid", "p_task_key" "text", "p_value" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."start_exam_attempt"("p_exam_ref" "text", "p_extra_seconds" integer, "p_tasks" "jsonb") RETURNS "uuid"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $_$
DECLARE
  uid uuid := auth.uid();
  v_subject text;
  v_title text;
  v_minutes integer;
  v_active uuid;
  v_attempt uuid;
  v_now timestamptz := now();
  v_extra integer;
  v_card record;
  v_order integer := 0;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  v_extra := COALESCE(p_extra_seconds, 0);
  IF v_extra < 0 OR v_extra > 3600 THEN
    RAISE EXCEPTION 'Ugyldig tilleggstid' USING ERRCODE = '22023';
  END IF;

  IF p_exam_ref ~ '^db:[0-9a-f-]{36}$' THEN
    SELECT e.subject_id, e.title, e.duration_minutes
      INTO v_subject, v_title, v_minutes
      FROM public.exams e WHERE e.id = substring(p_exam_ref FROM 4)::uuid;
  ELSIF p_exam_ref ~ '^bank:[a-z0-9-]{1,60}$' THEN
    SELECT s.subject_id, s.title, s.duration_minutes
      INTO v_subject, v_title, v_minutes
      FROM public.exam_sets s WHERE s.ref = p_exam_ref;
  ELSE
    RAISE EXCEPTION 'Ukjent eksamen' USING ERRCODE = '22023';
  END IF;

  IF v_subject IS NULL THEN
    RAISE EXCEPTION 'Fant ikke eksamenen' USING ERRCODE = 'P0002';
  END IF;
  IF v_minutes IS NULL THEN
    RAISE EXCEPTION 'Varigheten for denne eksamenen er ikke registrert' USING ERRCODE = 'P0001';
  END IF;

  IF NOT study_access.can_read_exam_ref(v_subject, p_exam_ref) THEN
    RAISE EXCEPTION 'Eksamen er ikke tilgjengelig' USING ERRCODE = '42501';
  END IF;

  -- Resume the active attempt, or finish it first if its time has run out.
  SELECT id INTO v_active FROM public.exam_attempts
   WHERE user_id = uid AND exam_ref = p_exam_ref AND status = 'in_progress';
  IF v_active IS NOT NULL THEN
    PERFORM public.finish_exam_attempt(v_active, false);
    SELECT id INTO v_active FROM public.exam_attempts
     WHERE user_id = uid AND exam_ref = p_exam_ref AND status = 'in_progress';
    IF v_active IS NOT NULL THEN
      RETURN v_active;
    END IF;
  END IF;

  IF p_tasks IS NOT NULL AND jsonb_typeof(p_tasks) <> 'array' THEN
    RAISE EXCEPTION 'Ugyldig oppgaveliste' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.exam_attempts (
    user_id, exam_ref, subject_id, exam_title, duration_seconds, extra_seconds, started_at, deadline_at
  ) VALUES (
    uid, p_exam_ref, v_subject, v_title, v_minutes * 60, v_extra, v_now,
    v_now + make_interval(secs => v_minutes * 60 + v_extra)
  ) RETURNING id INTO v_attempt;

  IF p_exam_ref ~ '^db:' THEN
    -- PDF exams: the tasks are the labels stored on the exam row. A list from the client is refused.
    IF p_tasks IS NOT NULL AND jsonb_array_length(p_tasks) > 0 THEN
      RAISE EXCEPTION 'Oppgavelisten følger eksamenen' USING ERRCODE = '22023';
    END IF;
    FOR v_card IN
      SELECT lbl AS key, lbl AS label, idx
        FROM public.exams e, unnest(e.relevant_tasks) WITH ORDINALITY AS t(lbl, idx)
       WHERE e.id = substring(p_exam_ref FROM 4)::uuid
       ORDER BY idx
    LOOP
      INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind)
      VALUES (v_attempt, uid, v_card.key, v_card.label, v_order, 'text');
      v_order := v_order + 1;
    END LOOP;
  ELSE
    -- Bank sets: the registered list is the only list. Every card once, as a choice task, no others.
    IF p_tasks IS NULL THEN
      RAISE EXCEPTION 'Ugyldig oppgaveliste' USING ERRCODE = '22023';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.exam_bank_set_cards WHERE exam_ref = p_exam_ref) THEN
      RAISE EXCEPTION 'Eksamenssettet har ingen registrert oppgaveliste' USING ERRCODE = 'P0001';
    END IF;
    IF EXISTS (
      SELECT 1 FROM public.exam_bank_set_cards s JOIN public.exam_bank_keys k ON k.card_id = s.card_id
       WHERE s.exam_ref = p_exam_ref AND cardinality(k.correct_choices) <> 1
    ) THEN
      RAISE EXCEPTION 'Fasit mangler, eller flere riktige svar, for en oppgave i eksamenssettet' USING ERRCODE = 'P0001';
    END IF;
    IF jsonb_array_length(p_tasks) <> (SELECT count(*) FROM public.exam_bank_set_cards WHERE exam_ref = p_exam_ref) THEN
      RAISE EXCEPTION 'Oppgavelisten passer ikke til eksamenssettet' USING ERRCODE = '22023';
    END IF;
    IF EXISTS (
      SELECT 1 FROM jsonb_array_elements(p_tasks) AS j(value)
       WHERE jsonb_typeof(j.value) <> 'object'
          OR j.value->>'kind' IS DISTINCT FROM 'choice'
          OR j.value->>'key' IS NULL
    ) THEN
      RAISE EXCEPTION 'Ugyldig oppgavetype' USING ERRCODE = '22023';
    END IF;
    IF EXISTS (
      SELECT 1 FROM jsonb_array_elements(p_tasks) AS j(value)
       WHERE NOT EXISTS (
         SELECT 1 FROM public.exam_bank_set_cards s
          WHERE s.exam_ref = p_exam_ref AND s.card_id = j.value->>'key')
    ) THEN
      RAISE EXCEPTION 'Oppgaven hører ikke til eksamenssettet' USING ERRCODE = '22023';
    END IF;
    IF (SELECT count(DISTINCT j.value->>'key') FROM jsonb_array_elements(p_tasks) AS j(value))
       <> jsonb_array_length(p_tasks) THEN
      RAISE EXCEPTION 'Oppgaver finnes flere ganger i listen' USING ERRCODE = '22023';
    END IF;
    -- Label and order come from the server, not from the client's list.
    FOR v_card IN
      SELECT s.card_id, s.label, s.sort_order FROM public.exam_bank_set_cards s
       WHERE s.exam_ref = p_exam_ref ORDER BY s.sort_order
    LOOP
      INSERT INTO public.exam_attempt_tasks (attempt_id, user_id, task_key, label, sort_order, answer_kind)
      VALUES (v_attempt, uid, v_card.card_id, v_card.label, v_card.sort_order, 'choice');
      v_order := v_order + 1;
    END LOOP;
  END IF;

  IF v_order = 0 THEN
    RAISE EXCEPTION 'Eksamenen har ingen oppgaver' USING ERRCODE = 'P0001';
  END IF;
  RETURN v_attempt;
END $_$;

ALTER FUNCTION "public"."start_exam_attempt"("p_exam_ref" "text", "p_extra_seconds" integer, "p_tasks" "jsonb") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."submit_exam_attempt"("p_attempt_id" "uuid") RETURNS "text"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE
  uid uuid := auth.uid();
  v_status text;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Du må være innlogget' USING ERRCODE = '42501';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.exam_attempts WHERE id = p_attempt_id AND user_id = uid) THEN
    RAISE EXCEPTION 'Fant ikke forsøket' USING ERRCODE = 'P0002';
  END IF;
  PERFORM public.finish_exam_attempt(p_attempt_id, true);
  SELECT status INTO v_status FROM public.exam_attempts WHERE id = p_attempt_id;
  RETURN v_status;
END $$;

ALTER FUNCTION "public"."submit_exam_attempt"("p_attempt_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."update_note_if_current"("p_id" "uuid", "p_expected_content" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_content_json" "jsonb", "p_update_folder" boolean, "p_folder_id" "uuid", "p_update_subtopic" boolean, "p_subtopic_id" "uuid") RETURNS "uuid"
    LANGUAGE "plpgsql"
    SET "search_path" TO ''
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

ALTER FUNCTION "public"."update_note_if_current"("p_id" "uuid", "p_expected_content" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_content_json" "jsonb", "p_update_folder" boolean, "p_folder_id" "uuid", "p_update_subtopic" boolean, "p_subtopic_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."username_available"("p_username" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  select not exists (select 1 from public.profiles where username = lower(p_username));
  $$;

ALTER FUNCTION "public"."username_available"("p_username" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."validate_exam_task_note"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
DECLARE exam_subject text; note_subject text;
BEGIN
  SELECT e.subject_id::text INTO exam_subject FROM public.exams e WHERE e.id = NEW.exam_id;
  SELECT n.subject_id::text INTO note_subject FROM public.notes n WHERE n.id = NEW.note_id;
  IF exam_subject IS NULL THEN
    RAISE EXCEPTION 'Exam does not exist' USING ERRCODE = '23503';
  END IF;
  IF note_subject IS NULL THEN
    RAISE EXCEPTION 'Note does not exist' USING ERRCODE = '23503';
  END IF;
  IF exam_subject <> note_subject THEN
    RAISE EXCEPTION 'Note belongs to another subject than the exam' USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END $$;

ALTER FUNCTION "public"."validate_exam_task_note"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."validate_note_folder_parent"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO 'public', 'pg_temp'
    AS $$
DECLARE parent_subject text;
BEGIN
 -- A folder keeps its subject for life. Changing it would leave subfolders and notes
 -- behind in another subject, so the hierarchy invariant cannot be checked afterwards.
 IF TG_OP = 'UPDATE' AND NEW.subject_id IS DISTINCT FROM OLD.subject_id THEN
   RAISE EXCEPTION 'A folder cannot be moved to another subject' USING ERRCODE = '23514';
 END IF;
 IF NEW.parent_id IS NULL THEN
   RETURN NEW;
 END IF;
 IF TG_OP = 'UPDATE' AND NEW.parent_id IS NOT DISTINCT FROM OLD.parent_id THEN
   RETURN NEW;
 END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('folder-tree:' || NEW.subject_id::text, 0));
 IF NEW.parent_id = NEW.id THEN
   RAISE EXCEPTION 'A folder cannot be placed inside itself' USING ERRCODE = '23514';
 END IF;
 SELECT f.subject_id::text INTO parent_subject FROM public.note_folders f WHERE f.id = NEW.parent_id;
 IF parent_subject IS NULL THEN
   RAISE EXCEPTION 'Parent folder does not exist' USING ERRCODE = '23503';
 END IF;
 IF parent_subject <> NEW.subject_id::text THEN
   RAISE EXCEPTION 'Parent folder belongs to another subject' USING ERRCODE = '23514';
 END IF;
 IF EXISTS (
   WITH RECURSIVE ancestors(id, parent_id) AS (
     SELECT f.id, f.parent_id FROM public.note_folders f WHERE f.id = NEW.parent_id
     UNION
     SELECT f.id, f.parent_id FROM public.note_folders f JOIN ancestors a ON f.id = a.parent_id
   )
   SELECT 1 FROM ancestors WHERE id = NEW.id
 ) THEN
   RAISE EXCEPTION 'A folder cannot be moved into one of its own subfolders' USING ERRCODE = '23514';
 END IF;
 RETURN NEW;
END $$;

ALTER FUNCTION "public"."validate_note_folder_parent"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "study_access"."can_read_bank_card"("p_card_id" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT CASE
    WHEN NOT EXISTS (SELECT 1 FROM public.exam_bank_card_subjects AS c WHERE c.card_id = p_card_id)
      THEN public.can_manage_note_folders()
    ELSE study_access.can_read_feature(
      (SELECT c.subject_id FROM public.exam_bank_card_subjects AS c WHERE c.card_id = p_card_id),
      'exam_bank'
    )
  END
$$;

ALTER FUNCTION "study_access"."can_read_bank_card"("p_card_id" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "study_access"."can_read_exam_attempt"("p_attempt_id" "uuid") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.exam_attempts AS ea
    WHERE ea.id = p_attempt_id
      AND study_access.can_read_exam_ref(ea.subject_id, ea.exam_ref)
  )
$$;

ALTER FUNCTION "study_access"."can_read_exam_attempt"("p_attempt_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "study_access"."can_read_exam_ref"("p_subject_id" "text", "p_exam_ref" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT study_access.can_read_feature(
    p_subject_id,
    CASE WHEN p_exam_ref LIKE 'bank:%' THEN 'exam_bank' ELSE 'exams' END
  )
$$;

ALTER FUNCTION "study_access"."can_read_exam_ref"("p_subject_id" "text", "p_exam_ref" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "study_access"."can_read_feature"("p_subject_id" "text", "p_feature_id" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT study_access.can_read_subject(p_subject_id)
    AND (
      public.can_manage_note_folders()
      OR EXISTS (
        SELECT 1 FROM public.subject_feature_publications AS f
        WHERE f.subject_id = p_subject_id AND f.feature_id = p_feature_id AND f.is_published
      )
    )
$$;

ALTER FUNCTION "study_access"."can_read_feature"("p_subject_id" "text", "p_feature_id" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "study_access"."can_read_study_object"("p_bucket" "text", "p_name" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT
    p_name IS NOT NULL AND p_name <> ''
    AND auth.uid() IS NOT NULL
    AND NOT coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false)
    AND (
      public.can_manage_note_folders()
      OR EXISTS (
        SELECT 1
        FROM study_access.study_object_targets(p_bucket, p_name) AS t
        JOIN public.subject_publications AS s
          ON s.subject_id = t.subject_id AND s.is_published
        LEFT JOIN public.subject_feature_publications AS f
          ON f.subject_id = t.subject_id AND f.feature_id = t.feature_id AND f.is_published
        WHERE t.feature_id IS NULL OR f.subject_id IS NOT NULL
      )
    )
$$;

ALTER FUNCTION "study_access"."can_read_study_object"("p_bucket" "text", "p_name" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "study_access"."can_read_subject"("p_subject_id" "text") RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT auth.uid() IS NOT NULL
    AND NOT coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false)
    AND (
      public.can_manage_note_folders()
      OR EXISTS (
        SELECT 1 FROM public.subject_publications AS s
        WHERE s.subject_id = p_subject_id AND s.is_published
      )
    )
$$;

ALTER FUNCTION "study_access"."can_read_subject"("p_subject_id" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "study_access"."study_object_targets"("p_bucket" "text", "p_name" "text") RETURNS TABLE("subject_id" "text", "feature_id" "text")
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO ''
    AS $$
  SELECT p.subject_id, 'pdfs'::text
  FROM public.pdfs AS p
  WHERE p_bucket = 'pdfs' AND p.file_path = p_name
  UNION ALL
  SELECT e.subject_id, 'exams'::text
  FROM public.exams AS e
  WHERE p_bucket = 'pdfs'
    AND p_name IN (e.exam_file_path, e.solution_file_path, e.my_solution_file_path)
  UNION ALL
  SELECT f.subject_id, 'flashcards'::text
  FROM public.flashcards AS f
  WHERE p_bucket = 'note-images' AND p_name IN (f.question_image_path, f.answer_image_path)
  UNION ALL
  SELECT n.subject_id, NULL::text
  FROM public.notes AS n
  WHERE p_bucket = 'note-images'
    AND (strpos(n.content, 'note-images/' || p_name) > 0
      OR strpos(n.content_json::text, 'note-images/' || p_name) > 0)
$$;

ALTER FUNCTION "study_access"."study_object_targets"("p_bucket" "text", "p_name" "text") OWNER TO "postgres";

SET default_tablespace = '';

SET default_table_access_method = "heap";

CREATE TABLE IF NOT EXISTS "account_deletion_internal"."pending_checks" (
    "user_id" "uuid" NOT NULL,
    "transaction_id" bigint DEFAULT "txid_current"() NOT NULL
);

ALTER TABLE "account_deletion_internal"."pending_checks" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "private"."guard_legacy_accounts" (
    "user_id" "uuid" NOT NULL,
    "snapshot_at" timestamp with time zone DEFAULT "now"() NOT NULL
);

ALTER TABLE "private"."guard_legacy_accounts" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."account_deletion_log" (
    "id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "outcome" "text" NOT NULL,
    CONSTRAINT "account_deletion_log_outcome_check" CHECK (("outcome" = 'ACCOUNT_DELETED'::"text"))
);

ALTER TABLE "public"."account_deletion_log" OWNER TO "postgres";

ALTER TABLE "public"."account_deletion_log" ALTER COLUMN "id" ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME "public"."account_deletion_log_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."book_chapter_tasks" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "chapter_id" "uuid" NOT NULL,
    "title" "text" NOT NULL,
    "sort_order" integer DEFAULT 0 NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL
);

ALTER TABLE "public"."book_chapter_tasks" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."book_chapters" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "book_id" "uuid" NOT NULL,
    "title" "text" NOT NULL,
    "start_page" integer NOT NULL,
    "end_page" integer NOT NULL,
    "sort_order" integer DEFAULT 0 NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "book_chapters_valid_pages" CHECK ((("start_page" > 0) AND ("end_page" >= "start_page")))
);

ALTER TABLE "public"."book_chapters" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."book_progress" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "user_id" "uuid",
    "book_id" "text",
    "checked_pages" "jsonb" DEFAULT '[]'::"jsonb"
);

ALTER TABLE "public"."book_progress" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."book_task_progress" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "user_id" "uuid" NOT NULL,
    "task_id" "uuid" NOT NULL,
    "completed" boolean DEFAULT false NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL
);

ALTER TABLE "public"."book_task_progress" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."books" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "title" "text" NOT NULL,
    "short_title" "text",
    "sort_order" integer DEFAULT 0 NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "slug" "text" NOT NULL
);

ALTER TABLE "public"."books" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."calendar_events" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text",
    "title" "text" NOT NULL,
    "description" "text" DEFAULT ''::"text" NOT NULL,
    "event_type" "text" DEFAULT 'other'::"text" NOT NULL,
    "start_at" timestamp with time zone NOT NULL,
    "end_at" timestamp with time zone,
    "all_day" boolean DEFAULT false NOT NULL,
    "location" "text" DEFAULT ''::"text" NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "recurrence_type" "text" DEFAULT 'none'::"text" NOT NULL,
    "recurrence_until" "date",
    CONSTRAINT "calendar_events_event_type_check" CHECK (("event_type" = ANY (ARRAY['lecture'::"text", 'exercise'::"text", 'assignment'::"text", 'exam'::"text", 'deadline'::"text", 'other'::"text"]))),
    CONSTRAINT "calendar_events_recurrence_type_check" CHECK (("recurrence_type" = ANY (ARRAY['none'::"text", 'weekly'::"text"])))
);

ALTER TABLE "public"."calendar_events" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."concept_subtopics" (
    "concept_id" "text" NOT NULL,
    "subtopic_id" "uuid" NOT NULL
);

ALTER TABLE "public"."concept_subtopics" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."concept_suggestions" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "note_id" "uuid" NOT NULL,
    "name" "text" NOT NULL,
    "status" "text" DEFAULT 'pending'::"text" NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "type" "text",
    "short_definition" "text",
    "explanation" "text",
    CONSTRAINT "concept_suggestions_status_check" CHECK (("status" = ANY (ARRAY['pending'::"text", 'accepted'::"text", 'rejected'::"text"]))),
    CONSTRAINT "concept_suggestions_type_check" CHECK ((("type" IS NULL) OR ("type" = ANY (ARRAY['definition'::"text", 'theorem'::"text", 'formula'::"text", 'method'::"text"]))))
);

ALTER TABLE "public"."concept_suggestions" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."concepts" (
    "id" "text" NOT NULL,
    "name" "text" NOT NULL,
    "slug" "text" NOT NULL,
    "type" "text" NOT NULL,
    "short_definition" "text" NOT NULL,
    "explanation" "text",
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "concepts_type_check" CHECK (("type" = ANY (ARRAY['definition'::"text", 'theorem'::"text", 'formula'::"text", 'method'::"text"])))
);

ALTER TABLE "public"."concepts" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."content_publications" (
    "id" bigint NOT NULL,
    "published_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "published_by" "text" DEFAULT SESSION_USER NOT NULL,
    "release_revision" "text" NOT NULL,
    "entity_type" "text" NOT NULL,
    "entity_id" "uuid" NOT NULL,
    "subject_id" "text",
    "action" "text" NOT NULL,
    "content_md5" "text",
    CONSTRAINT "content_publications_action_check" CHECK (("action" = ANY (ARRAY['created'::"text", 'updated'::"text", 'unchanged'::"text", 'links_set'::"text"]))),
    CONSTRAINT "content_publications_entity_type_check" CHECK (("entity_type" = ANY (ARRAY['topic'::"text", 'subtopic'::"text", 'folder'::"text", 'note'::"text", 'note_subtopics'::"text", 'topic_introduction'::"text"])))
);

ALTER TABLE "public"."content_publications" OWNER TO "postgres";

ALTER TABLE "public"."content_publications" ALTER COLUMN "id" ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME "public"."content_publications_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."exam_attempt_answers" (
    "attempt_id" "uuid" NOT NULL,
    "user_id" "uuid" NOT NULL,
    "task_key" "text" NOT NULL,
    "choice_key" "text",
    "answer_text" "text",
    "marked" boolean DEFAULT false NOT NULL,
    "is_correct" boolean,
    "self_assessment" "text" DEFAULT 'unrated'::"text" NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "exam_attempt_answers_answer_text_check" CHECK ((("answer_text" IS NULL) OR ("char_length"("answer_text") <= 20000))),
    CONSTRAINT "exam_attempt_answers_choice_key_check" CHECK ((("choice_key" IS NULL) OR ("choice_key" ~ '^[0-9]$'::"text"))),
    CONSTRAINT "exam_attempt_answers_self_assessment_check" CHECK (("self_assessment" = ANY (ARRAY['unrated'::"text", 'correct'::"text", 'partial'::"text", 'wrong'::"text"])))
);

ALTER TABLE "public"."exam_attempt_answers" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_attempt_tasks" (
    "attempt_id" "uuid" NOT NULL,
    "user_id" "uuid" NOT NULL,
    "task_key" "text" NOT NULL,
    "label" "text" NOT NULL,
    "sort_order" integer NOT NULL,
    "answer_kind" "text" NOT NULL,
    CONSTRAINT "exam_attempt_tasks_answer_kind_check" CHECK (("answer_kind" = ANY (ARRAY['choice'::"text", 'text'::"text"]))),
    CONSTRAINT "exam_attempt_tasks_label_check" CHECK ((("char_length"("label") >= 1) AND ("char_length"("label") <= 60))),
    CONSTRAINT "exam_attempt_tasks_sort_order_check" CHECK (("sort_order" >= 0)),
    CONSTRAINT "exam_attempt_tasks_task_key_check" CHECK ((("char_length"("task_key") >= 1) AND ("char_length"("task_key") <= 120)))
);

ALTER TABLE "public"."exam_attempt_tasks" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_attempts" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "user_id" "uuid" NOT NULL,
    "exam_ref" "text" NOT NULL,
    "subject_id" "text" NOT NULL,
    "exam_title" "text" NOT NULL,
    "duration_seconds" integer NOT NULL,
    "extra_seconds" integer DEFAULT 0 NOT NULL,
    "started_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "deadline_at" timestamp with time zone NOT NULL,
    "status" "text" DEFAULT 'in_progress'::"text" NOT NULL,
    "finished_at" timestamp with time zone,
    CONSTRAINT "exam_attempts_check" CHECK (("deadline_at" > "started_at")),
    CONSTRAINT "exam_attempts_check1" CHECK ((("status" = 'in_progress'::"text") = ("finished_at" IS NULL))),
    CONSTRAINT "exam_attempts_duration_seconds_check" CHECK ((("duration_seconds" >= 60) AND ("duration_seconds" <= 86400))),
    CONSTRAINT "exam_attempts_exam_ref_check" CHECK (("exam_ref" ~ '^(bank:[a-z0-9-]{1,60}|db:[0-9a-f-]{36})$'::"text")),
    CONSTRAINT "exam_attempts_exam_title_check" CHECK ((("char_length"("exam_title") >= 1) AND ("char_length"("exam_title") <= 200))),
    CONSTRAINT "exam_attempts_extra_seconds_check" CHECK ((("extra_seconds" >= 0) AND ("extra_seconds" <= 3600))),
    CONSTRAINT "exam_attempts_status_check" CHECK (("status" = ANY (ARRAY['in_progress'::"text", 'submitted'::"text", 'expired'::"text"]))),
    CONSTRAINT "exam_attempts_subject_id_check" CHECK ((("char_length"("subject_id") >= 1) AND ("char_length"("subject_id") <= 40)))
);

ALTER TABLE "public"."exam_attempts" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_bank_card_subjects" (
    "card_id" "text" NOT NULL,
    "subject_id" "text" NOT NULL,
    CONSTRAINT "exam_bank_card_subjects_subject_id_check" CHECK (("subject_id" <> ''::"text"))
);

ALTER TABLE "public"."exam_bank_card_subjects" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_bank_keys" (
    "card_id" "text" NOT NULL,
    "correct_choices" smallint[] NOT NULL,
    "option_count" smallint NOT NULL,
    CONSTRAINT "exam_bank_keys_card_id_check" CHECK ((("char_length"("card_id") >= 1) AND ("char_length"("card_id") <= 120))),
    CONSTRAINT "exam_bank_keys_correct_choices_check" CHECK ((("cardinality"("correct_choices") >= 1) AND ("cardinality"("correct_choices") <= 9))),
    CONSTRAINT "exam_bank_keys_option_count_check" CHECK ((("option_count" >= 2) AND ("option_count" <= 9)))
);

ALTER TABLE "public"."exam_bank_keys" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_bank_progress" (
    "user_id" "uuid" NOT NULL,
    "card_id" "text" NOT NULL,
    "level" "text" NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "exam_bank_progress_card_id_check" CHECK ((("char_length"("card_id") >= 1) AND ("char_length"("card_id") <= 120))),
    CONSTRAINT "exam_bank_progress_level_check" CHECK (("level" = ANY (ARRAY['red'::"text", 'yellow'::"text", 'green'::"text"])))
);

ALTER TABLE "public"."exam_bank_progress" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_bank_set_cards" (
    "exam_ref" "text" NOT NULL,
    "card_id" "text" NOT NULL,
    "sort_order" integer NOT NULL,
    "label" "text" NOT NULL,
    CONSTRAINT "exam_bank_set_cards_label_check" CHECK ((("char_length"("label") >= 1) AND ("char_length"("label") <= 60)))
);

ALTER TABLE "public"."exam_bank_set_cards" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_bank_solutions" (
    "card_id" "text" NOT NULL,
    "solution" "jsonb" NOT NULL,
    CONSTRAINT "exam_bank_solutions_card_id_check" CHECK ((("char_length"("card_id") >= 1) AND ("char_length"("card_id") <= 120))),
    CONSTRAINT "exam_bank_solutions_solution_check" CHECK (("jsonb_typeof"("solution") = 'object'::"text"))
);

ALTER TABLE "public"."exam_bank_solutions" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_sets" (
    "ref" "text" NOT NULL,
    "subject_id" "text" NOT NULL,
    "title" "text" NOT NULL,
    "duration_minutes" integer NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "exam_sets_duration_minutes_check" CHECK ((("duration_minutes" >= 1) AND ("duration_minutes" <= 1440))),
    CONSTRAINT "exam_sets_ref_check" CHECK (("ref" ~ '^bank:[a-z0-9-]{1,60}$'::"text")),
    CONSTRAINT "exam_sets_subject_id_check" CHECK ((("char_length"("subject_id") >= 1) AND ("char_length"("subject_id") <= 40))),
    CONSTRAINT "exam_sets_title_check" CHECK ((("char_length"("title") >= 1) AND ("char_length"("title") <= 200)))
);

ALTER TABLE "public"."exam_sets" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_task_notes" (
    "exam_id" "uuid" NOT NULL,
    "task_label" "text" NOT NULL,
    "note_id" "uuid" NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "exam_task_notes_task_label_check" CHECK ((("char_length"("btrim"("task_label")) >= 1) AND ("char_length"("btrim"("task_label")) <= 20)))
);

ALTER TABLE "public"."exam_task_notes" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exam_task_progress" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "user_id" "uuid" NOT NULL,
    "exam_id" "uuid" NOT NULL,
    "task_label" "text" NOT NULL,
    "completed" boolean DEFAULT false NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL
);

ALTER TABLE "public"."exam_task_progress" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."exams" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "title" "text",
    "semester" "text",
    "year" bigint,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "exam_file_path" "text",
    "solution_file_path" "text",
    "relevant_tasks" "text"[] DEFAULT '{}'::"text"[] NOT NULL,
    "my_solution_file_path" "text",
    "duration_minutes" integer,
    CONSTRAINT "exams_duration_minutes_check" CHECK ((("duration_minutes" IS NULL) OR (("duration_minutes" >= 1) AND ("duration_minutes" <= 1440))))
);

ALTER TABLE "public"."exams" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."favorites" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "user_id" "uuid",
    "item_id" "text",
    "item_type" "text",
    "title" "text",
    "subject" "text",
    "url" "text"
);

ALTER TABLE "public"."favorites" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."flashcard_progress" (
    "user_id" "uuid" NOT NULL,
    "flashcard_id" "uuid" NOT NULL,
    "level" "text" NOT NULL,
    "previous_level" "text",
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "flashcard_progress_level_check" CHECK (("level" = ANY (ARRAY['red'::"text", 'yellow'::"text", 'green'::"text"]))),
    CONSTRAINT "flashcard_progress_previous_level_check" CHECK ((("previous_level" IS NULL) OR ("previous_level" = ANY (ARRAY['red'::"text", 'yellow'::"text", 'green'::"text", 'none'::"text"]))))
);

ALTER TABLE "public"."flashcard_progress" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."flashcards" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "slug" "text",
    "question" "text",
    "answer" "text",
    "created_at" timestamp with time zone DEFAULT "now"(),
    "subtopic_id" "uuid",
    "note_id" "uuid",
    "exam_task" "text",
    "question_image_path" "text",
    "answer_image_path" "text",
    "multiple_choice" boolean DEFAULT false NOT NULL,
    "distractors" "text"[],
    "explanation" "text",
    "figure_key" "text",
    CONSTRAINT "flashcards_exam_task_check" CHECK ((("exam_task" IS NULL) OR (("char_length"("btrim"("exam_task")) >= 1) AND ("char_length"("btrim"("exam_task")) <= 80)))),
    CONSTRAINT "flashcards_explanation_check" CHECK ((("explanation" IS NULL) OR ("char_length"("explanation") <= 4000))),
    CONSTRAINT "flashcards_multiple_choice_distractors" CHECK ((("multiple_choice" = false) OR (("distractors" IS NOT NULL) AND ("cardinality"("distractors") = 3))))
);

ALTER TABLE "public"."flashcards" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."note_folders" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "subject_id" "text",
    "name" "text",
    "topic_id" "uuid",
    "sort_order" integer,
    "color_index" integer DEFAULT ("floor"(("random"() * (5)::double precision)))::integer NOT NULL,
    "parent_id" "uuid"
);

ALTER TABLE "public"."note_folders" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."note_subtopics" (
    "note_id" "uuid" NOT NULL,
    "subtopic_id" "uuid" NOT NULL
);

ALTER TABLE "public"."note_subtopics" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."notes" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "slug" "text",
    "title" "text",
    "description" "text",
    "content" "text",
    "created_at" timestamp with time zone DEFAULT "now"(),
    "content_json" "jsonb",
    "folder_id" "uuid",
    "subtopic_id" "uuid",
    "sort_order" integer NOT NULL,
    "lecture_key" "text",
    "theme_no" integer,
    CONSTRAINT "notes_lecture_key_check" CHECK ((("lecture_key" IS NULL) OR ("lecture_key" <> ''::"text"))),
    CONSTRAINT "notes_lecture_theme_pair" CHECK ((("lecture_key" IS NULL) = ("theme_no" IS NULL))),
    CONSTRAINT "notes_theme_no_check" CHECK ((("theme_no" IS NULL) OR ("theme_no" > 0)))
);

ALTER TABLE "public"."notes" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."pdfs" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "title" "text",
    "category" "text",
    "file_path" "text",
    "created_at" timestamp with time zone DEFAULT "now"(),
    "subtopic_id" "uuid",
    "summary_note_id" "uuid",
    "topic_id" "uuid",
    CONSTRAINT "pdfs_one_folder_link" CHECK ((("topic_id" IS NULL) OR ("subtopic_id" IS NULL)))
);

ALTER TABLE "public"."pdfs" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."practice_active_sessions" (
    "user_id" "uuid" NOT NULL,
    "subject_id" "text" NOT NULL,
    "data" "jsonb" NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "practice_active_sessions_data_check" CHECK (("jsonb_typeof"("data") = 'object'::"text"))
);

ALTER TABLE "public"."practice_active_sessions" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."practice_sessions" (
    "user_id" "uuid" NOT NULL,
    "id" "text" NOT NULL,
    "subject_id" "text" NOT NULL,
    "started_at" timestamp with time zone NOT NULL,
    "completed_at" timestamp with time zone NOT NULL,
    "total_questions" integer NOT NULL,
    "correct_answers" integer NOT NULL,
    "answers" "jsonb" DEFAULT '[]'::"jsonb" NOT NULL,
    CONSTRAINT "practice_sessions_answers_check" CHECK (("jsonb_typeof"("answers") = 'array'::"text")),
    CONSTRAINT "practice_sessions_correct_answers_check" CHECK (("correct_answers" >= 0)),
    CONSTRAINT "practice_sessions_total_questions_check" CHECK (("total_questions" >= 0))
);

ALTER TABLE "public"."practice_sessions" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."profiles" (
    "id" "uuid" NOT NULL,
    "full_name" "text",
    "role" "text" DEFAULT 'user'::"text",
    "avatar_url" "text",
    "username" "text"
);

ALTER TABLE "public"."profiles" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."progress" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "user_id" "uuid",
    "item_id" "text",
    "item_type" "text",
    "completed" boolean DEFAULT false,
    "rating" smallint DEFAULT '0'::smallint
);

ALTER TABLE "public"."progress" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."semester_subjects" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "user_id" "uuid",
    "subject_id" "text",
    "custom_code" "text",
    "custom_name" "text"
);

ALTER TABLE "public"."semester_subjects" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."study_topic_items" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "topic_id" "uuid",
    "type" "text",
    "value" "text",
    "sort_order" integer DEFAULT 0
);

ALTER TABLE "public"."study_topic_items" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."study_topic_items_backup_20260910" (
    "id" "uuid",
    "created_at" timestamp with time zone,
    "topic_id" "uuid",
    "type" "text",
    "value" "text",
    "sort_order" integer
);

ALTER TABLE "public"."study_topic_items_backup_20260910" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."study_topic_resources" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "topic_id" "uuid",
    "resource_type" "text",
    "resource_id" "text",
    "sort_order" integer DEFAULT 0
);

ALTER TABLE "public"."study_topic_resources" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."study_topic_resources_backup_20260910" (
    "id" "uuid",
    "created_at" timestamp with time zone,
    "topic_id" "uuid",
    "resource_type" "text",
    "resource_id" "text",
    "sort_order" integer
);

ALTER TABLE "public"."study_topic_resources_backup_20260910" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."study_topics" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "subject_id" "text",
    "slug" "text",
    "title" "text",
    "sort_order" integer DEFAULT 0,
    "structure_topic_id" "uuid",
    "structure_subtopic_id" "uuid"
);

ALTER TABLE "public"."study_topics" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."study_topics_backup_20260910" (
    "id" "uuid",
    "created_at" timestamp with time zone,
    "subject_id" "text",
    "slug" "text",
    "title" "text",
    "sort_order" integer,
    "structure_topic_id" "uuid"
);

ALTER TABLE "public"."study_topics_backup_20260910" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."subject_feature_publications" (
    "subject_id" "text" NOT NULL,
    "feature_id" "text" NOT NULL,
    "is_published" boolean NOT NULL,
    CONSTRAINT "subject_feature_publications_feature_id_check" CHECK (("feature_id" = ANY (ARRAY['curriculum'::"text", 'notes'::"text", 'pdfs'::"text", 'videos'::"text", 'practice'::"text", 'flashcards'::"text", 'exams'::"text", 'study'::"text", 'algorithm_bank'::"text", 'exam_bank'::"text"]))),
    CONSTRAINT "subject_feature_publications_subject_id_check" CHECK (("subject_id" ~ '^[a-z0-9]+$'::"text"))
);

ALTER TABLE "public"."subject_feature_publications" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."subject_publications" (
    "subject_id" "text" NOT NULL,
    "is_published" boolean NOT NULL,
    CONSTRAINT "subject_publications_subject_id_check" CHECK (("subject_id" ~ '^[a-z0-9]+$'::"text"))
);

ALTER TABLE "public"."subject_publications" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."subtopics" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "topic_id" "uuid" NOT NULL,
    "name" "text" NOT NULL,
    "sort_order" integer DEFAULT 1 NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL
);

ALTER TABLE "public"."subtopics" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."topic_introductions" (
    "topic_id" "uuid" NOT NULL,
    "introduction" "text" DEFAULT ''::"text" NOT NULL,
    CONSTRAINT "topic_introductions_introduction_check" CHECK (("char_length"("introduction") <= 3000))
);

ALTER TABLE "public"."topic_introductions" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."topics" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "name" "text" NOT NULL,
    "sort_order" integer DEFAULT 1 NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL
);

ALTER TABLE "public"."topics" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."upcoming_exams" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "exam_date" "date",
    "start_time" time without time zone,
    "location" "text",
    "note" "text",
    "created_at" timestamp with time zone DEFAULT "now"()
);

ALTER TABLE "public"."upcoming_exams" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."videos" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "subject_id" "text" NOT NULL,
    "topic" "text",
    "title" "text",
    "youtube_id" "text",
    "created_at" timestamp with time zone DEFAULT "now"(),
    "subtopic" "text" DEFAULT ''::"text" NOT NULL,
    "sort_order" integer DEFAULT 0 NOT NULL,
    "topic_order" integer DEFAULT 0 NOT NULL,
    "subtopic_order" integer DEFAULT 0 NOT NULL,
    "subtopic_id" "uuid"
);

ALTER TABLE "public"."videos" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "security_backup"."anon_personal_select_snapshot_20261217" (
    "table_name" "text" NOT NULL
);

ALTER TABLE "security_backup"."anon_personal_select_snapshot_20261217" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "security_backup"."function_acl_snapshot_20261217" (
    "function_signature" "text" NOT NULL,
    "grantee" "text" NOT NULL,
    "privilege_type" "text" NOT NULL
);

ALTER TABLE "security_backup"."function_acl_snapshot_20261217" OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "security_backup"."grant_snapshot_20261217" (
    "table_name" "text" NOT NULL,
    "grantee" "text" NOT NULL,
    "privilege_type" "text" NOT NULL
);

ALTER TABLE "security_backup"."grant_snapshot_20261217" OWNER TO "postgres";

ALTER TABLE ONLY "account_deletion_internal"."pending_checks"
    ADD CONSTRAINT "pending_checks_pkey" PRIMARY KEY ("user_id", "transaction_id");

ALTER TABLE ONLY "private"."guard_legacy_accounts"
    ADD CONSTRAINT "guard_legacy_accounts_pkey" PRIMARY KEY ("user_id");

ALTER TABLE ONLY "public"."account_deletion_log"
    ADD CONSTRAINT "account_deletion_log_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."book_chapter_tasks"
    ADD CONSTRAINT "book_chapter_tasks_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."book_chapters"
    ADD CONSTRAINT "book_chapters_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."book_progress"
    ADD CONSTRAINT "book_progress_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."book_progress"
    ADD CONSTRAINT "book_progress_user_book_unique" UNIQUE ("user_id", "book_id");

ALTER TABLE ONLY "public"."book_task_progress"
    ADD CONSTRAINT "book_task_progress_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."book_task_progress"
    ADD CONSTRAINT "book_task_progress_user_id_task_id_key" UNIQUE ("user_id", "task_id");

ALTER TABLE ONLY "public"."books"
    ADD CONSTRAINT "books_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."books"
    ADD CONSTRAINT "books_slug_key" UNIQUE ("slug");

ALTER TABLE ONLY "public"."calendar_events"
    ADD CONSTRAINT "calendar_events_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."concept_subtopics"
    ADD CONSTRAINT "concept_subtopics_pkey" PRIMARY KEY ("concept_id", "subtopic_id");

ALTER TABLE ONLY "public"."concept_suggestions"
    ADD CONSTRAINT "concept_suggestions_note_id_name_key" UNIQUE ("note_id", "name");

ALTER TABLE ONLY "public"."concept_suggestions"
    ADD CONSTRAINT "concept_suggestions_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."concepts"
    ADD CONSTRAINT "concepts_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."concepts"
    ADD CONSTRAINT "concepts_slug_key" UNIQUE ("slug");

ALTER TABLE ONLY "public"."content_publications"
    ADD CONSTRAINT "content_publications_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."exam_attempt_answers"
    ADD CONSTRAINT "exam_attempt_answers_pkey" PRIMARY KEY ("attempt_id", "task_key");

ALTER TABLE ONLY "public"."exam_attempt_tasks"
    ADD CONSTRAINT "exam_attempt_tasks_attempt_id_sort_order_key" UNIQUE ("attempt_id", "sort_order");

ALTER TABLE ONLY "public"."exam_attempt_tasks"
    ADD CONSTRAINT "exam_attempt_tasks_pkey" PRIMARY KEY ("attempt_id", "task_key");

ALTER TABLE ONLY "public"."exam_attempts"
    ADD CONSTRAINT "exam_attempts_id_user_id_key" UNIQUE ("id", "user_id");

ALTER TABLE ONLY "public"."exam_attempts"
    ADD CONSTRAINT "exam_attempts_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."exam_bank_card_subjects"
    ADD CONSTRAINT "exam_bank_card_subjects_pkey" PRIMARY KEY ("card_id");

ALTER TABLE ONLY "public"."exam_bank_keys"
    ADD CONSTRAINT "exam_bank_keys_pkey" PRIMARY KEY ("card_id");

ALTER TABLE ONLY "public"."exam_bank_progress"
    ADD CONSTRAINT "exam_bank_progress_pkey" PRIMARY KEY ("user_id", "card_id");

ALTER TABLE ONLY "public"."exam_bank_set_cards"
    ADD CONSTRAINT "exam_bank_set_cards_pkey" PRIMARY KEY ("exam_ref", "card_id");

ALTER TABLE ONLY "public"."exam_bank_set_cards"
    ADD CONSTRAINT "exam_bank_set_cards_sort_order_key" UNIQUE ("exam_ref", "sort_order");

ALTER TABLE ONLY "public"."exam_bank_solutions"
    ADD CONSTRAINT "exam_bank_solutions_pkey" PRIMARY KEY ("card_id");

ALTER TABLE ONLY "public"."exam_sets"
    ADD CONSTRAINT "exam_sets_pkey" PRIMARY KEY ("ref");

ALTER TABLE ONLY "public"."exam_task_notes"
    ADD CONSTRAINT "exam_task_notes_note_id_key" UNIQUE ("note_id");

ALTER TABLE ONLY "public"."exam_task_notes"
    ADD CONSTRAINT "exam_task_notes_pkey" PRIMARY KEY ("exam_id", "task_label");

ALTER TABLE ONLY "public"."exam_task_progress"
    ADD CONSTRAINT "exam_task_progress_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."exam_task_progress"
    ADD CONSTRAINT "exam_task_progress_user_id_exam_id_task_label_key" UNIQUE ("user_id", "exam_id", "task_label");

ALTER TABLE ONLY "public"."exams"
    ADD CONSTRAINT "exams_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."favorites"
    ADD CONSTRAINT "favorites_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."flashcard_progress"
    ADD CONSTRAINT "flashcard_progress_pkey" PRIMARY KEY ("user_id", "flashcard_id");

ALTER TABLE ONLY "public"."flashcards"
    ADD CONSTRAINT "flashcards_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."note_folders"
    ADD CONSTRAINT "note_folders_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."note_subtopics"
    ADD CONSTRAINT "note_subtopics_pkey" PRIMARY KEY ("note_id", "subtopic_id");

ALTER TABLE ONLY "public"."notes"
    ADD CONSTRAINT "notes_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."notes"
    ADD CONSTRAINT "notes_subject_id_slug_key" UNIQUE ("subject_id", "slug");

ALTER TABLE ONLY "public"."pdfs"
    ADD CONSTRAINT "pdfs_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."practice_active_sessions"
    ADD CONSTRAINT "practice_active_sessions_pkey" PRIMARY KEY ("user_id", "subject_id");

ALTER TABLE ONLY "public"."practice_sessions"
    ADD CONSTRAINT "practice_sessions_pkey" PRIMARY KEY ("user_id", "id");

ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_username_unique" UNIQUE ("username");

ALTER TABLE ONLY "public"."progress"
    ADD CONSTRAINT "progress_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."progress"
    ADD CONSTRAINT "progress_user_item_unique" UNIQUE ("user_id", "item_id", "item_type");

ALTER TABLE ONLY "public"."semester_subjects"
    ADD CONSTRAINT "semester_subjects_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."study_topic_items"
    ADD CONSTRAINT "study_topic_items_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."study_topic_resources"
    ADD CONSTRAINT "study_topic_resources_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."study_topics"
    ADD CONSTRAINT "study_topics_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."study_topics"
    ADD CONSTRAINT "study_topics_subject_slug_unique" UNIQUE ("subject_id", "slug");

ALTER TABLE ONLY "public"."subject_feature_publications"
    ADD CONSTRAINT "subject_feature_publications_pkey" PRIMARY KEY ("subject_id", "feature_id");

ALTER TABLE ONLY "public"."subject_publications"
    ADD CONSTRAINT "subject_publications_pkey" PRIMARY KEY ("subject_id");

ALTER TABLE ONLY "public"."topic_introductions"
    ADD CONSTRAINT "topic_introductions_pkey" PRIMARY KEY ("topic_id");

ALTER TABLE ONLY "public"."topics"
    ADD CONSTRAINT "topics_id_subject_id_key" UNIQUE ("id", "subject_id");

ALTER TABLE ONLY "public"."upcoming_exams"
    ADD CONSTRAINT "upcoming_exams_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."subtopics"
    ADD CONSTRAINT "video_subtopics_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."subtopics"
    ADD CONSTRAINT "video_subtopics_topic_id_name_key" UNIQUE ("topic_id", "name");

ALTER TABLE ONLY "public"."topics"
    ADD CONSTRAINT "video_topics_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."topics"
    ADD CONSTRAINT "video_topics_subject_id_name_key" UNIQUE ("subject_id", "name");

ALTER TABLE ONLY "public"."videos"
    ADD CONSTRAINT "videos_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "security_backup"."anon_personal_select_snapshot_20261217"
    ADD CONSTRAINT "anon_personal_select_snapshot_20261217_pkey" PRIMARY KEY ("table_name");

ALTER TABLE ONLY "security_backup"."function_acl_snapshot_20261217"
    ADD CONSTRAINT "function_acl_snapshot_20261217_pkey" PRIMARY KEY ("function_signature", "grantee", "privilege_type");

ALTER TABLE ONLY "security_backup"."grant_snapshot_20261217"
    ADD CONSTRAINT "grant_snapshot_20261217_pkey" PRIMARY KEY ("table_name", "grantee", "privilege_type");

CREATE INDEX "calendar_events_start_at_idx" ON "public"."calendar_events" USING "btree" ("start_at");

CREATE INDEX "calendar_events_subject_id_idx" ON "public"."calendar_events" USING "btree" ("subject_id");

CREATE UNIQUE INDEX "exam_attempts_one_active" ON "public"."exam_attempts" USING "btree" ("user_id", "exam_ref") WHERE ("status" = 'in_progress'::"text");

CREATE INDEX "exam_attempts_user_started" ON "public"."exam_attempts" USING "btree" ("user_id", "started_at" DESC);

CREATE INDEX "flashcards_note_id_idx" ON "public"."flashcards" USING "btree" ("note_id");

CREATE INDEX "note_folders_parent_id_idx" ON "public"."note_folders" USING "btree" ("parent_id");

CREATE UNIQUE INDEX "notes_lecture_theme_key" ON "public"."notes" USING "btree" ("subject_id", "lecture_key", "theme_no") WHERE ("lecture_key" IS NOT NULL);

CREATE INDEX "pdfs_direct_topic_idx" ON "public"."pdfs" USING "btree" ("topic_id") WHERE ("topic_id" IS NOT NULL);

CREATE UNIQUE INDEX "study_topics_unique_subtopic" ON "public"."study_topics" USING "btree" ("structure_subtopic_id") WHERE ("structure_subtopic_id" IS NOT NULL);

CREATE UNIQUE INDEX "study_topics_unique_topic_without_subtopic" ON "public"."study_topics" USING "btree" ("structure_topic_id") WHERE (("structure_topic_id" IS NOT NULL) AND ("structure_subtopic_id" IS NULL));

CREATE CONSTRAINT TRIGGER "assert_account_deletion_complete" AFTER INSERT ON "account_deletion_internal"."pending_checks" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION "account_deletion_internal"."assert_account_deletion_complete"();

CREATE OR REPLACE TRIGGER "append_note_order" BEFORE INSERT OR UPDATE OF "folder_id", "subject_id" ON "public"."notes" FOR EACH ROW EXECUTE FUNCTION "public"."append_note_order"();

CREATE OR REPLACE TRIGGER "concept_review_delete_guard" BEFORE DELETE ON "public"."concepts" FOR EACH ROW EXECUTE FUNCTION "public"."guard_concept_review_delete"();

CREATE OR REPLACE TRIGGER "guard_exam_attempt_answer" BEFORE INSERT OR UPDATE OF "attempt_id", "user_id", "task_key" ON "public"."exam_attempt_answers" FOR EACH ROW EXECUTE FUNCTION "public"."guard_exam_attempt_child"();

CREATE OR REPLACE TRIGGER "guard_exam_attempt_task" BEFORE INSERT OR UPDATE OF "attempt_id", "user_id" ON "public"."exam_attempt_tasks" FOR EACH ROW EXECUTE FUNCTION "public"."guard_exam_attempt_child"();

CREATE OR REPLACE TRIGGER "guard_exam_attempt_update" BEFORE UPDATE ON "public"."exam_attempts" FOR EACH ROW EXECUTE FUNCTION "public"."guard_exam_attempt_update"();

CREATE OR REPLACE TRIGGER "notes_keep_content_json_in_step" BEFORE UPDATE OF "content", "content_json" ON "public"."notes" FOR EACH ROW EXECUTE FUNCTION "public"."notes_keep_content_json_in_step"();

CREATE OR REPLACE TRIGGER "protect_profile_admin_role" BEFORE INSERT OR UPDATE ON "public"."profiles" FOR EACH ROW EXECUTE FUNCTION "public"."protect_profile_admin_role"();

CREATE OR REPLACE TRIGGER "set_calendar_event_updated_at" BEFORE UPDATE ON "public"."calendar_events" FOR EACH ROW EXECUTE FUNCTION "public"."set_calendar_event_updated_at"();

CREATE OR REPLACE TRIGGER "validate_exam_task_note" BEFORE INSERT OR UPDATE OF "exam_id", "note_id" ON "public"."exam_task_notes" FOR EACH ROW EXECUTE FUNCTION "public"."validate_exam_task_note"();

CREATE OR REPLACE TRIGGER "validate_note_folder_parent" BEFORE INSERT OR UPDATE OF "parent_id", "subject_id" ON "public"."note_folders" FOR EACH ROW EXECUTE FUNCTION "public"."validate_note_folder_parent"();

ALTER TABLE ONLY "private"."guard_legacy_accounts"
    ADD CONSTRAINT "guard_legacy_accounts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."book_chapter_tasks"
    ADD CONSTRAINT "book_chapter_tasks_chapter_id_fkey" FOREIGN KEY ("chapter_id") REFERENCES "public"."book_chapters"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."book_chapters"
    ADD CONSTRAINT "book_chapters_book_id_fkey" FOREIGN KEY ("book_id") REFERENCES "public"."books"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."book_progress"
    ADD CONSTRAINT "book_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."book_task_progress"
    ADD CONSTRAINT "book_task_progress_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "public"."book_chapter_tasks"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."book_task_progress"
    ADD CONSTRAINT "book_task_progress_user_id_auth_users_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."concept_subtopics"
    ADD CONSTRAINT "concept_subtopics_subtopic_id_fkey" FOREIGN KEY ("subtopic_id") REFERENCES "public"."subtopics"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."concept_suggestions"
    ADD CONSTRAINT "concept_suggestions_note_id_fkey" FOREIGN KEY ("note_id") REFERENCES "public"."notes"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_attempt_answers"
    ADD CONSTRAINT "exam_attempt_answers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_attempt_tasks"
    ADD CONSTRAINT "exam_attempt_tasks_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_attempts"
    ADD CONSTRAINT "exam_attempts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_bank_card_subjects"
    ADD CONSTRAINT "exam_bank_card_subjects_card_id_fkey" FOREIGN KEY ("card_id") REFERENCES "public"."exam_bank_keys"("card_id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_bank_progress"
    ADD CONSTRAINT "exam_bank_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_bank_set_cards"
    ADD CONSTRAINT "exam_bank_set_cards_card_id_fkey" FOREIGN KEY ("card_id") REFERENCES "public"."exam_bank_keys"("card_id");

ALTER TABLE ONLY "public"."exam_bank_set_cards"
    ADD CONSTRAINT "exam_bank_set_cards_exam_ref_fkey" FOREIGN KEY ("exam_ref") REFERENCES "public"."exam_sets"("ref") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_task_notes"
    ADD CONSTRAINT "exam_task_notes_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "public"."exams"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_task_notes"
    ADD CONSTRAINT "exam_task_notes_note_id_fkey" FOREIGN KEY ("note_id") REFERENCES "public"."notes"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_task_progress"
    ADD CONSTRAINT "exam_task_progress_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "public"."exams"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."exam_task_progress"
    ADD CONSTRAINT "exam_task_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."favorites"
    ADD CONSTRAINT "favorites_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."flashcard_progress"
    ADD CONSTRAINT "flashcard_progress_flashcard_id_fkey" FOREIGN KEY ("flashcard_id") REFERENCES "public"."flashcards"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."flashcard_progress"
    ADD CONSTRAINT "flashcard_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."flashcards"
    ADD CONSTRAINT "flashcards_note_id_fkey" FOREIGN KEY ("note_id") REFERENCES "public"."notes"("id") ON DELETE SET NULL;

ALTER TABLE ONLY "public"."flashcards"
    ADD CONSTRAINT "flashcards_subtopic_id_fkey" FOREIGN KEY ("subtopic_id") REFERENCES "public"."subtopics"("id") ON DELETE SET NULL;

ALTER TABLE ONLY "public"."note_folders"
    ADD CONSTRAINT "note_folders_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "public"."note_folders"("id") ON DELETE RESTRICT;

ALTER TABLE ONLY "public"."note_folders"
    ADD CONSTRAINT "note_folders_topic_id_fkey" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE SET NULL;

ALTER TABLE ONLY "public"."note_subtopics"
    ADD CONSTRAINT "note_subtopics_note_id_fkey" FOREIGN KEY ("note_id") REFERENCES "public"."notes"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."note_subtopics"
    ADD CONSTRAINT "note_subtopics_subtopic_id_fkey" FOREIGN KEY ("subtopic_id") REFERENCES "public"."subtopics"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."notes"
    ADD CONSTRAINT "notes_folder_id_fkey" FOREIGN KEY ("folder_id") REFERENCES "public"."note_folders"("id") ON UPDATE CASCADE ON DELETE SET NULL;

ALTER TABLE ONLY "public"."notes"
    ADD CONSTRAINT "notes_subtopic_id_fkey" FOREIGN KEY ("subtopic_id") REFERENCES "public"."subtopics"("id") ON DELETE SET NULL;

ALTER TABLE ONLY "public"."pdfs"
    ADD CONSTRAINT "pdfs_subtopic_id_fkey" FOREIGN KEY ("subtopic_id") REFERENCES "public"."subtopics"("id") ON DELETE SET NULL;

ALTER TABLE ONLY "public"."pdfs"
    ADD CONSTRAINT "pdfs_summary_note_id_fkey" FOREIGN KEY ("summary_note_id") REFERENCES "public"."notes"("id") ON DELETE SET NULL;

ALTER TABLE ONLY "public"."pdfs"
    ADD CONSTRAINT "pdfs_topic_subject_fkey" FOREIGN KEY ("topic_id", "subject_id") REFERENCES "public"."topics"("id", "subject_id") ON DELETE SET NULL ("topic_id");

ALTER TABLE ONLY "public"."practice_active_sessions"
    ADD CONSTRAINT "practice_active_sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."practice_sessions"
    ADD CONSTRAINT "practice_sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY ("id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."progress"
    ADD CONSTRAINT "progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."semester_subjects"
    ADD CONSTRAINT "semester_subjects_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."study_topic_items"
    ADD CONSTRAINT "study_topic_items_topic_id_fkey" FOREIGN KEY ("topic_id") REFERENCES "public"."study_topics"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."study_topics"
    ADD CONSTRAINT "study_topics_structure_subtopic_id_fkey" FOREIGN KEY ("structure_subtopic_id") REFERENCES "public"."subtopics"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."study_topics"
    ADD CONSTRAINT "study_topics_structure_topic_id_fkey" FOREIGN KEY ("structure_topic_id") REFERENCES "public"."topics"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."topic_introductions"
    ADD CONSTRAINT "topic_introductions_topic_id_fkey" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."subtopics"
    ADD CONSTRAINT "video_subtopics_topic_id_fkey" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE CASCADE;

ALTER TABLE ONLY "public"."videos"
    ADD CONSTRAINT "videos_subtopic_id_fkey" FOREIGN KEY ("subtopic_id") REFERENCES "public"."subtopics"("id") ON DELETE CASCADE;

ALTER TABLE "private"."guard_legacy_accounts" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can create calendar events" ON "public"."calendar_events" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can create note folders" ON "public"."note_folders" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete book chapter tasks" ON "public"."book_chapter_tasks" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete book chapters" ON "public"."book_chapters" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete books" ON "public"."books" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete calendar events" ON "public"."calendar_events" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete concept subtopics" ON "public"."concept_subtopics" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete concept suggestions" ON "public"."concept_suggestions" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete concepts" ON "public"."concepts" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete exams" ON "public"."exams" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete flashcards" ON "public"."flashcards" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete note folders" ON "public"."note_folders" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete notes" ON "public"."notes" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete pdfs" ON "public"."pdfs" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete study topic items" ON "public"."study_topic_items" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete study topic resources" ON "public"."study_topic_resources" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete study topics" ON "public"."study_topics" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete upcoming exams" ON "public"."upcoming_exams" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete video subtopics" ON "public"."subtopics" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete video topics" ON "public"."topics" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can delete videos" ON "public"."videos" FOR DELETE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert book chapter tasks" ON "public"."book_chapter_tasks" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert book chapters" ON "public"."book_chapters" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert books" ON "public"."books" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert concept subtopics" ON "public"."concept_subtopics" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert concept suggestions" ON "public"."concept_suggestions" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert concepts" ON "public"."concepts" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert exams" ON "public"."exams" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert flashcards" ON "public"."flashcards" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert notes" ON "public"."notes" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert pdfs" ON "public"."pdfs" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert study topic items" ON "public"."study_topic_items" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert study topic resources" ON "public"."study_topic_resources" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert study topics" ON "public"."study_topics" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert upcoming exams" ON "public"."upcoming_exams" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert video subtopics" ON "public"."subtopics" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert video topics" ON "public"."topics" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can insert videos" ON "public"."videos" FOR INSERT TO "authenticated" WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update book chapter tasks" ON "public"."book_chapter_tasks" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update book chapters" ON "public"."book_chapters" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update books" ON "public"."books" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update calendar events" ON "public"."calendar_events" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update concept suggestions" ON "public"."concept_suggestions" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update concepts" ON "public"."concepts" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update exams" ON "public"."exams" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update flashcards" ON "public"."flashcards" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update note folders" ON "public"."note_folders" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update notes" ON "public"."notes" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update pdfs" ON "public"."pdfs" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update study topic items" ON "public"."study_topic_items" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update study topic resources" ON "public"."study_topic_resources" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update study topics" ON "public"."study_topics" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update upcoming exams" ON "public"."upcoming_exams" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update video subtopics" ON "public"."subtopics" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update video topics" ON "public"."topics" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Admins can update videos" ON "public"."videos" FOR UPDATE TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text"))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role" = 'admin'::"text")))));

CREATE POLICY "Alle kan lese videotemaer" ON "public"."topics" FOR SELECT TO "authenticated", "anon" USING (true);

CREATE POLICY "Alle kan lese videoundertemaer" ON "public"."subtopics" FOR SELECT TO "authenticated", "anon" USING (true);

CREATE POLICY "Allow public read access to note_subtopics" ON "public"."note_subtopics" FOR SELECT USING (true);

CREATE POLICY "Anyone can read calendar events" ON "public"."calendar_events" FOR SELECT USING (true);

CREATE POLICY "Authenticated users can read book chapter tasks" ON "public"."book_chapter_tasks" FOR SELECT TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."book_chapters" "c"
  WHERE ("c"."id" = "book_chapter_tasks"."chapter_id"))));

CREATE POLICY "Authenticated users can read book chapters" ON "public"."book_chapters" FOR SELECT TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."books" "b"
  WHERE ("b"."id" = "book_chapters"."book_id"))));

CREATE POLICY "Authenticated users can read books" ON "public"."books" FOR SELECT TO "authenticated" USING ("study_access"."can_read_feature"("subject_id", 'study'::"text"));

CREATE POLICY "Authenticated users can read concept subtopics" ON "public"."concept_subtopics" FOR SELECT TO "authenticated" USING (true);

CREATE POLICY "Authenticated users can read concept suggestions" ON "public"."concept_suggestions" FOR SELECT TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."notes" "n"
  WHERE ("n"."id" = "concept_suggestions"."note_id"))));

CREATE POLICY "Authenticated users can read concepts" ON "public"."concepts" FOR SELECT TO "authenticated" USING (true);

CREATE POLICY "Authenticated users can read note folders" ON "public"."note_folders" FOR SELECT TO "authenticated" USING ("study_access"."can_read_subject"("subject_id"));

CREATE POLICY "Users can add own favorites" ON "public"."favorites" FOR INSERT TO "authenticated" WITH CHECK ((( SELECT "auth"."uid"() AS "uid") = "user_id"));

CREATE POLICY "Users can add their own progress" ON "public"."progress" FOR INSERT TO "authenticated" WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can delete own book progress" ON "public"."book_progress" FOR DELETE TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can delete own book task progress" ON "public"."book_task_progress" FOR DELETE TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can delete own exam task progress" ON "public"."exam_task_progress" FOR DELETE TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can delete own favorites" ON "public"."favorites" FOR DELETE TO "authenticated" USING ((( SELECT "auth"."uid"() AS "uid") = "user_id"));

CREATE POLICY "Users can delete own semester subjects" ON "public"."semester_subjects" FOR DELETE TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can delete their own progress" ON "public"."progress" FOR DELETE TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can insert own book progress" ON "public"."book_progress" FOR INSERT TO "authenticated" WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can insert own book task progress" ON "public"."book_task_progress" FOR INSERT TO "authenticated" WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can insert own exam task progress" ON "public"."exam_task_progress" FOR INSERT TO "authenticated" WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can insert own semester subjects" ON "public"."semester_subjects" FOR INSERT TO "authenticated" WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can read own book task progress" ON "public"."book_task_progress" FOR SELECT TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can read own exam task progress" ON "public"."exam_task_progress" FOR SELECT TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can update own book progress" ON "public"."book_progress" FOR UPDATE TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can update own book task progress" ON "public"."book_task_progress" FOR UPDATE TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can update own exam task progress" ON "public"."exam_task_progress" FOR UPDATE TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can update own profile" ON "public"."profiles" FOR UPDATE TO "authenticated" USING (("auth"."uid"() = "id")) WITH CHECK (("auth"."uid"() = "id"));

CREATE POLICY "Users can update own semester subjects" ON "public"."semester_subjects" FOR UPDATE TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can update their own progress" ON "public"."progress" FOR UPDATE TO "authenticated" USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can view exams" ON "public"."exams" FOR SELECT TO "authenticated" USING ("study_access"."can_read_feature"("subject_id", 'exams'::"text"));

CREATE POLICY "Users can view flashcards" ON "public"."flashcards" FOR SELECT TO "authenticated" USING ("study_access"."can_read_feature"("subject_id", 'flashcards'::"text"));

CREATE POLICY "Users can view notes" ON "public"."notes" FOR SELECT TO "authenticated" USING ("study_access"."can_read_subject"("subject_id"));

CREATE POLICY "Users can view own book progress" ON "public"."book_progress" FOR SELECT TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can view own favorites" ON "public"."favorites" FOR SELECT TO "authenticated" USING ((( SELECT "auth"."uid"() AS "uid") = "user_id"));

CREATE POLICY "Users can view own profile" ON "public"."profiles" FOR SELECT TO "authenticated" USING (("auth"."uid"() = "id"));

CREATE POLICY "Users can view own semester subjects" ON "public"."semester_subjects" FOR SELECT TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can view pdfs" ON "public"."pdfs" FOR SELECT TO "authenticated" USING ("study_access"."can_read_feature"("subject_id", 'pdfs'::"text"));

CREATE POLICY "Users can view study resources" ON "public"."study_topic_resources" FOR SELECT TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."study_topics" "t"
  WHERE ("t"."id" = "study_topic_resources"."topic_id"))));

CREATE POLICY "Users can view study topic items" ON "public"."study_topic_items" FOR SELECT TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."study_topics" "t"
  WHERE ("t"."id" = "study_topic_items"."topic_id"))));

CREATE POLICY "Users can view study topics" ON "public"."study_topics" FOR SELECT TO "authenticated" USING ("study_access"."can_read_feature"("subject_id", 'study'::"text"));

CREATE POLICY "Users can view their own progress" ON "public"."progress" FOR SELECT TO "authenticated" USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Users can view upcoming exams" ON "public"."upcoming_exams" FOR SELECT TO "authenticated" USING ("study_access"."can_read_subject"("subject_id"));

CREATE POLICY "Users can view videos" ON "public"."videos" FOR SELECT TO "authenticated" USING ("study_access"."can_read_feature"("subject_id", 'videos'::"text"));

ALTER TABLE "public"."account_deletion_log" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."book_chapter_tasks" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."book_chapters" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."book_progress" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."book_task_progress" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."books" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."calendar_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."concept_subtopics" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "concept_subtopics_review_delete" ON "public"."concept_subtopics" AS RESTRICTIVE FOR DELETE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"());

CREATE POLICY "concept_subtopics_review_insert" ON "public"."concept_subtopics" AS RESTRICTIVE FOR INSERT TO "authenticated", "anon" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "concept_subtopics_review_update" ON "public"."concept_subtopics" AS RESTRICTIVE FOR UPDATE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."concept_suggestions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."concepts" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "concepts_review_delete" ON "public"."concepts" AS RESTRICTIVE FOR DELETE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"());

CREATE POLICY "concepts_review_insert" ON "public"."concepts" AS RESTRICTIVE FOR INSERT TO "authenticated", "anon" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "concepts_review_update" ON "public"."concepts" AS RESTRICTIVE FOR UPDATE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."content_publications" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "content_publisher_read" ON "public"."content_publications" FOR SELECT TO "content_publisher" USING (true);

CREATE POLICY "content_publisher_read" ON "public"."note_folders" FOR SELECT TO "content_publisher" USING (true);

CREATE POLICY "content_publisher_read" ON "public"."note_subtopics" FOR SELECT TO "content_publisher" USING (true);

CREATE POLICY "content_publisher_read" ON "public"."notes" FOR SELECT TO "content_publisher" USING (true);

CREATE POLICY "content_publisher_read" ON "public"."subtopics" FOR SELECT TO "content_publisher" USING (true);

CREATE POLICY "content_publisher_read" ON "public"."topic_introductions" FOR SELECT TO "content_publisher" USING (true);

CREATE POLICY "content_publisher_read" ON "public"."topics" FOR SELECT TO "content_publisher" USING (true);

ALTER TABLE "public"."exam_attempt_answers" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "exam_attempt_answers_owner_read" ON "public"."exam_attempt_answers" FOR SELECT TO "authenticated" USING (("user_id" = ( SELECT "auth"."uid"() AS "uid")));

ALTER TABLE "public"."exam_attempt_tasks" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "exam_attempt_tasks_owner_read" ON "public"."exam_attempt_tasks" FOR SELECT TO "authenticated" USING (("user_id" = ( SELECT "auth"."uid"() AS "uid")));

ALTER TABLE "public"."exam_attempts" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "exam_attempts_owner_read" ON "public"."exam_attempts" FOR SELECT TO "authenticated" USING (("user_id" = ( SELECT "auth"."uid"() AS "uid")));

ALTER TABLE "public"."exam_bank_card_subjects" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."exam_bank_keys" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."exam_bank_progress" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "exam_bank_progress_owner" ON "public"."exam_bank_progress" TO "authenticated" USING (("user_id" = ( SELECT "auth"."uid"() AS "uid"))) WITH CHECK (("user_id" = ( SELECT "auth"."uid"() AS "uid")));

ALTER TABLE "public"."exam_bank_set_cards" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."exam_bank_solutions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."exam_sets" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "exam_sets_read" ON "public"."exam_sets" FOR SELECT TO "authenticated" USING ("study_access"."can_read_feature"("subject_id", 'exam_bank'::"text"));

ALTER TABLE "public"."exam_task_notes" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "exam_task_notes_admin_delete" ON "public"."exam_task_notes" FOR DELETE TO "authenticated" USING ("public"."can_manage_note_folders"());

CREATE POLICY "exam_task_notes_admin_delete_guard" ON "public"."exam_task_notes" AS RESTRICTIVE FOR DELETE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"());

CREATE POLICY "exam_task_notes_admin_insert" ON "public"."exam_task_notes" FOR INSERT TO "authenticated" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "exam_task_notes_admin_insert_guard" ON "public"."exam_task_notes" AS RESTRICTIVE FOR INSERT TO "authenticated", "anon" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "exam_task_notes_admin_update" ON "public"."exam_task_notes" FOR UPDATE TO "authenticated" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "exam_task_notes_admin_update_guard" ON "public"."exam_task_notes" AS RESTRICTIVE FOR UPDATE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "exam_task_notes_read" ON "public"."exam_task_notes" FOR SELECT TO "authenticated" USING ((EXISTS ( SELECT 1
   FROM "public"."exams" "e"
  WHERE ("e"."id" = "exam_task_notes"."exam_id"))));

ALTER TABLE "public"."exam_task_progress" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."exams" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."favorites" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."flashcard_progress" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "flashcard_progress_owner" ON "public"."flashcard_progress" TO "authenticated" USING (("user_id" = ( SELECT "auth"."uid"() AS "uid"))) WITH CHECK (("user_id" = ( SELECT "auth"."uid"() AS "uid")));

ALTER TABLE "public"."flashcards" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "insert_feature_publications" ON "public"."subject_feature_publications" FOR INSERT TO "authenticated" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "insert_subject_publications" ON "public"."subject_publications" FOR INSERT TO "authenticated" WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."note_folders" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "note_folders_admin_delete" ON "public"."note_folders" FOR DELETE TO "authenticated" USING ("public"."can_manage_note_folders"());

CREATE POLICY "note_folders_admin_delete_guard" ON "public"."note_folders" AS RESTRICTIVE FOR DELETE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"());

CREATE POLICY "note_folders_admin_insert" ON "public"."note_folders" FOR INSERT TO "authenticated" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "note_folders_admin_insert_guard" ON "public"."note_folders" AS RESTRICTIVE FOR INSERT TO "authenticated", "anon" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "note_folders_admin_update" ON "public"."note_folders" FOR UPDATE TO "authenticated" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "note_folders_admin_update_guard" ON "public"."note_folders" AS RESTRICTIVE FOR UPDATE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."note_subtopics" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "note_subtopics_admin_delete" ON "public"."note_subtopics" FOR DELETE TO "authenticated" USING ("public"."can_manage_note_folders"());

CREATE POLICY "note_subtopics_admin_delete_guard" ON "public"."note_subtopics" AS RESTRICTIVE FOR DELETE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"());

CREATE POLICY "note_subtopics_admin_insert" ON "public"."note_subtopics" FOR INSERT TO "authenticated" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "note_subtopics_admin_insert_guard" ON "public"."note_subtopics" AS RESTRICTIVE FOR INSERT TO "authenticated", "anon" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "note_subtopics_admin_update" ON "public"."note_subtopics" FOR UPDATE TO "authenticated" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "note_subtopics_admin_update_guard" ON "public"."note_subtopics" AS RESTRICTIVE FOR UPDATE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."notes" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notes_admin_delete" ON "public"."notes" FOR DELETE TO "authenticated" USING ("public"."can_manage_note_folders"());

CREATE POLICY "notes_admin_delete_guard" ON "public"."notes" AS RESTRICTIVE FOR DELETE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"());

CREATE POLICY "notes_admin_insert" ON "public"."notes" FOR INSERT TO "authenticated" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "notes_admin_insert_guard" ON "public"."notes" AS RESTRICTIVE FOR INSERT TO "authenticated", "anon" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "notes_admin_update" ON "public"."notes" FOR UPDATE TO "authenticated" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "notes_admin_update_guard" ON "public"."notes" AS RESTRICTIVE FOR UPDATE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."pdfs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."practice_active_sessions" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "practice_active_sessions_owner" ON "public"."practice_active_sessions" TO "authenticated" USING (("user_id" = ( SELECT "auth"."uid"() AS "uid"))) WITH CHECK (("user_id" = ( SELECT "auth"."uid"() AS "uid")));

ALTER TABLE "public"."practice_sessions" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "practice_sessions_owner" ON "public"."practice_sessions" TO "authenticated" USING (("user_id" = ( SELECT "auth"."uid"() AS "uid"))) WITH CHECK (("user_id" = ( SELECT "auth"."uid"() AS "uid")));

ALTER TABLE "public"."profiles" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."progress" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "read_feature_publications" ON "public"."subject_feature_publications" FOR SELECT TO "authenticated", "anon" USING (true);

CREATE POLICY "read_subject_publications" ON "public"."subject_publications" FOR SELECT TO "authenticated", "anon" USING (true);

ALTER TABLE "public"."semester_subjects" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."study_topic_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."study_topic_items_backup_20260910" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."study_topic_resources" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."study_topic_resources_backup_20260910" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."study_topics" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."study_topics_backup_20260910" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."subject_feature_publications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."subject_publications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."subtopics" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."topic_introductions" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "topic_introductions_admin" ON "public"."topic_introductions" TO "authenticated" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "topic_introductions_delete_guard" ON "public"."topic_introductions" AS RESTRICTIVE FOR DELETE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"());

CREATE POLICY "topic_introductions_insert_guard" ON "public"."topic_introductions" AS RESTRICTIVE FOR INSERT TO "authenticated", "anon" WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "topic_introductions_read" ON "public"."topic_introductions" FOR SELECT TO "authenticated", "anon" USING ((EXISTS ( SELECT 1
   FROM "public"."topics"
  WHERE ("topics"."id" = "topic_introductions"."topic_id"))));

CREATE POLICY "topic_introductions_update_guard" ON "public"."topic_introductions" AS RESTRICTIVE FOR UPDATE TO "authenticated", "anon" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."topics" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."upcoming_exams" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "update_feature_publications" ON "public"."subject_feature_publications" FOR UPDATE TO "authenticated" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

CREATE POLICY "update_subject_publications" ON "public"."subject_publications" FOR UPDATE TO "authenticated" USING ("public"."can_manage_note_folders"()) WITH CHECK ("public"."can_manage_note_folders"());

ALTER TABLE "public"."videos" ENABLE ROW LEVEL SECURITY;

ALTER PUBLICATION "supabase_realtime" OWNER TO "postgres";

GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";
GRANT USAGE ON SCHEMA "public" TO "content_publisher";

GRANT USAGE ON SCHEMA "study_access" TO "authenticated";

REVOKE ALL ON FUNCTION "account_deletion_internal"."assert_account_deletion_complete"() FROM PUBLIC;

REVOKE ALL ON FUNCTION "private"."guard_identity_link"() FROM PUBLIC;

REVOKE ALL ON FUNCTION "public"."account_deletion_preflight"("p_user_id" "uuid") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."account_deletion_preflight"("p_user_id" "uuid") TO "service_role";

REVOKE ALL ON FUNCTION "public"."account_deletion_shared_attribution"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."account_deletion_shared_attribution"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."account_deletion_targets"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."account_deletion_targets"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."append_note_order"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."append_note_order"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."can_manage_note_folders"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."can_manage_note_folders"() TO "anon";
GRANT ALL ON FUNCTION "public"."can_manage_note_folders"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."can_manage_note_folders"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."check_exam_bank_answer"("p_card_id" "text", "p_choices" integer[]) FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."check_exam_bank_answer"("p_card_id" "text", "p_choices" integer[]) TO "authenticated";
GRANT ALL ON FUNCTION "public"."check_exam_bank_answer"("p_card_id" "text", "p_choices" integer[]) TO "service_role";

REVOKE ALL ON FUNCTION "public"."complete_subject_structure"("p_subject_id" "text", "p_plan" "jsonb", "p_note_ids" "jsonb") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."complete_subject_structure"("p_subject_id" "text", "p_plan" "jsonb", "p_note_ids" "jsonb") TO "authenticated";
GRANT ALL ON FUNCTION "public"."complete_subject_structure"("p_subject_id" "text", "p_plan" "jsonb", "p_note_ids" "jsonb") TO "service_role";

REVOKE ALL ON FUNCTION "public"."delete_account_personal_data"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."delete_account_personal_data"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."delete_note_folder"("p_folder_id" "uuid") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."delete_note_folder"("p_folder_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."delete_note_folder"("p_folder_id" "uuid") TO "service_role";

REVOKE ALL ON FUNCTION "public"."exam_bank_task_locked"("p_user" "uuid", "p_card_id" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."exam_bank_task_locked"("p_user" "uuid", "p_card_id" "text") TO "service_role";

REVOKE ALL ON FUNCTION "public"."finish_exam_attempt"("p_attempt_id" "uuid", "p_force" boolean) FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."finish_exam_attempt"("p_attempt_id" "uuid", "p_force" boolean) TO "service_role";

REVOKE ALL ON FUNCTION "public"."get_exam_attempt"("p_attempt_id" "uuid") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."get_exam_attempt"("p_attempt_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_exam_attempt"("p_attempt_id" "uuid") TO "service_role";

REVOKE ALL ON FUNCTION "public"."get_exam_bank_solution"("p_card_id" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."get_exam_bank_solution"("p_card_id" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_exam_bank_solution"("p_card_id" "text") TO "service_role";

REVOKE ALL ON FUNCTION "public"."guard_concept_review_delete"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."guard_concept_review_delete"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."guard_exam_attempt_child"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."guard_exam_attempt_child"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."guard_exam_attempt_update"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."guard_exam_attempt_update"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."handle_new_user"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."list_exam_attempts"("p_subject_id" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."list_exam_attempts"("p_subject_id" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."list_exam_attempts"("p_subject_id" "text") TO "service_role";

GRANT ALL ON FUNCTION "public"."notes_keep_content_json_in_step"() TO "anon";
GRANT ALL ON FUNCTION "public"."notes_keep_content_json_in_step"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."notes_keep_content_json_in_step"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."protect_profile_admin_role"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."protect_profile_admin_role"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."publish_course_folder"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_topic_id" "uuid", "p_parent_id" "uuid", "p_sort_order" integer, "p_color_index" integer, "p_release_revision" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."publish_course_folder"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_topic_id" "uuid", "p_parent_id" "uuid", "p_sort_order" integer, "p_color_index" integer, "p_release_revision" "text") TO "content_publisher";

REVOKE ALL ON FUNCTION "public"."publish_course_note"("p_id" "uuid", "p_subject_id" "text", "p_slug" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_expected_md5" "text", "p_content_json" "text", "p_expected_json_md5" "text", "p_folder_id" "uuid", "p_sort_order" integer, "p_lecture_key" "text", "p_theme_no" integer, "p_subtopic_id" "uuid", "p_release_revision" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."publish_course_note"("p_id" "uuid", "p_subject_id" "text", "p_slug" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_expected_md5" "text", "p_content_json" "text", "p_expected_json_md5" "text", "p_folder_id" "uuid", "p_sort_order" integer, "p_lecture_key" "text", "p_theme_no" integer, "p_subtopic_id" "uuid", "p_release_revision" "text") TO "content_publisher";

REVOKE ALL ON FUNCTION "public"."publish_course_note_subtopics"("p_note_id" "uuid", "p_subtopic_ids" "uuid"[], "p_release_revision" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."publish_course_note_subtopics"("p_note_id" "uuid", "p_subtopic_ids" "uuid"[], "p_release_revision" "text") TO "content_publisher";

REVOKE ALL ON FUNCTION "public"."publish_course_subtopic"("p_id" "uuid", "p_topic_id" "uuid", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."publish_course_subtopic"("p_id" "uuid", "p_topic_id" "uuid", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") TO "content_publisher";

REVOKE ALL ON FUNCTION "public"."publish_course_topic"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."publish_course_topic"("p_id" "uuid", "p_subject_id" "text", "p_name" "text", "p_sort_order" integer, "p_release_revision" "text") TO "content_publisher";

REVOKE ALL ON FUNCTION "public"."publish_course_topic_introduction"("p_topic_id" "uuid", "p_introduction" "text", "p_release_revision" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."publish_course_topic_introduction"("p_topic_id" "uuid", "p_introduction" "text", "p_release_revision" "text") TO "content_publisher";

REVOKE ALL ON FUNCTION "public"."reorder_note_folders"("p_subject_id" "text", "p_folder_ids" "uuid"[]) FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."reorder_note_folders"("p_subject_id" "text", "p_folder_ids" "uuid"[]) TO "authenticated";
GRANT ALL ON FUNCTION "public"."reorder_note_folders"("p_subject_id" "text", "p_folder_ids" "uuid"[]) TO "service_role";

REVOKE ALL ON FUNCTION "public"."reorder_notes"("p_subject_id" "text", "p_folder_id" "uuid", "p_note_ids" "uuid"[]) FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."reorder_notes"("p_subject_id" "text", "p_folder_id" "uuid", "p_note_ids" "uuid"[]) TO "authenticated";
GRANT ALL ON FUNCTION "public"."reorder_notes"("p_subject_id" "text", "p_folder_id" "uuid", "p_note_ids" "uuid"[]) TO "service_role";

REVOKE ALL ON FUNCTION "public"."review_concept_action"("p_id" "text", "p_expected" "jsonb", "p_action" "text", "p_values" "jsonb") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."review_concept_action"("p_id" "text", "p_expected" "jsonb", "p_action" "text", "p_values" "jsonb") TO "authenticated";
GRANT ALL ON FUNCTION "public"."review_concept_action"("p_id" "text", "p_expected" "jsonb", "p_action" "text", "p_values" "jsonb") TO "service_role";

REVOKE ALL ON FUNCTION "public"."save_exam_answer"("p_attempt_id" "uuid", "p_task_key" "text", "p_choice_key" "text", "p_answer_text" "text", "p_marked" boolean) FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."save_exam_answer"("p_attempt_id" "uuid", "p_task_key" "text", "p_choice_key" "text", "p_answer_text" "text", "p_marked" boolean) TO "authenticated";
GRANT ALL ON FUNCTION "public"."save_exam_answer"("p_attempt_id" "uuid", "p_task_key" "text", "p_choice_key" "text", "p_answer_text" "text", "p_marked" boolean) TO "service_role";

REVOKE ALL ON FUNCTION "public"."set_calendar_event_updated_at"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."set_calendar_event_updated_at"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."set_exam_self_assessment"("p_attempt_id" "uuid", "p_task_key" "text", "p_value" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."set_exam_self_assessment"("p_attempt_id" "uuid", "p_task_key" "text", "p_value" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."set_exam_self_assessment"("p_attempt_id" "uuid", "p_task_key" "text", "p_value" "text") TO "service_role";

REVOKE ALL ON FUNCTION "public"."start_exam_attempt"("p_exam_ref" "text", "p_extra_seconds" integer, "p_tasks" "jsonb") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."start_exam_attempt"("p_exam_ref" "text", "p_extra_seconds" integer, "p_tasks" "jsonb") TO "authenticated";
GRANT ALL ON FUNCTION "public"."start_exam_attempt"("p_exam_ref" "text", "p_extra_seconds" integer, "p_tasks" "jsonb") TO "service_role";

REVOKE ALL ON FUNCTION "public"."submit_exam_attempt"("p_attempt_id" "uuid") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."submit_exam_attempt"("p_attempt_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."submit_exam_attempt"("p_attempt_id" "uuid") TO "service_role";

REVOKE ALL ON FUNCTION "public"."update_note_if_current"("p_id" "uuid", "p_expected_content" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_content_json" "jsonb", "p_update_folder" boolean, "p_folder_id" "uuid", "p_update_subtopic" boolean, "p_subtopic_id" "uuid") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."update_note_if_current"("p_id" "uuid", "p_expected_content" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_content_json" "jsonb", "p_update_folder" boolean, "p_folder_id" "uuid", "p_update_subtopic" boolean, "p_subtopic_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."update_note_if_current"("p_id" "uuid", "p_expected_content" "text", "p_title" "text", "p_description" "text", "p_content" "text", "p_content_json" "jsonb", "p_update_folder" boolean, "p_folder_id" "uuid", "p_update_subtopic" boolean, "p_subtopic_id" "uuid") TO "service_role";

REVOKE ALL ON FUNCTION "public"."username_available"("p_username" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."username_available"("p_username" "text") TO "anon";
GRANT ALL ON FUNCTION "public"."username_available"("p_username" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."username_available"("p_username" "text") TO "service_role";

REVOKE ALL ON FUNCTION "public"."validate_exam_task_note"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."validate_exam_task_note"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."validate_note_folder_parent"() FROM PUBLIC;
GRANT ALL ON FUNCTION "public"."validate_note_folder_parent"() TO "service_role";

REVOKE ALL ON FUNCTION "study_access"."can_read_bank_card"("p_card_id" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "study_access"."can_read_bank_card"("p_card_id" "text") TO "authenticated";

REVOKE ALL ON FUNCTION "study_access"."can_read_exam_attempt"("p_attempt_id" "uuid") FROM PUBLIC;
GRANT ALL ON FUNCTION "study_access"."can_read_exam_attempt"("p_attempt_id" "uuid") TO "authenticated";

REVOKE ALL ON FUNCTION "study_access"."can_read_exam_ref"("p_subject_id" "text", "p_exam_ref" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "study_access"."can_read_exam_ref"("p_subject_id" "text", "p_exam_ref" "text") TO "authenticated";

REVOKE ALL ON FUNCTION "study_access"."can_read_feature"("p_subject_id" "text", "p_feature_id" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "study_access"."can_read_feature"("p_subject_id" "text", "p_feature_id" "text") TO "authenticated";

REVOKE ALL ON FUNCTION "study_access"."can_read_study_object"("p_bucket" "text", "p_name" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "study_access"."can_read_study_object"("p_bucket" "text", "p_name" "text") TO "authenticated";

REVOKE ALL ON FUNCTION "study_access"."can_read_subject"("p_subject_id" "text") FROM PUBLIC;
GRANT ALL ON FUNCTION "study_access"."can_read_subject"("p_subject_id" "text") TO "authenticated";

REVOKE ALL ON FUNCTION "study_access"."study_object_targets"("p_bucket" "text", "p_name" "text") FROM PUBLIC;

GRANT ALL ON TABLE "public"."account_deletion_log" TO "service_role";

GRANT ALL ON SEQUENCE "public"."account_deletion_log_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."account_deletion_log_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."account_deletion_log_id_seq" TO "service_role";

GRANT SELECT ON TABLE "public"."book_chapter_tasks" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."book_chapter_tasks" TO "authenticated";
GRANT ALL ON TABLE "public"."book_chapter_tasks" TO "service_role";

GRANT SELECT ON TABLE "public"."book_chapters" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."book_chapters" TO "authenticated";
GRANT ALL ON TABLE "public"."book_chapters" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."book_progress" TO "authenticated";
GRANT ALL ON TABLE "public"."book_progress" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."book_task_progress" TO "authenticated";
GRANT ALL ON TABLE "public"."book_task_progress" TO "service_role";

GRANT SELECT ON TABLE "public"."books" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."books" TO "authenticated";
GRANT ALL ON TABLE "public"."books" TO "service_role";

GRANT SELECT ON TABLE "public"."calendar_events" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."calendar_events" TO "authenticated";
GRANT ALL ON TABLE "public"."calendar_events" TO "service_role";

GRANT SELECT ON TABLE "public"."concept_subtopics" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."concept_subtopics" TO "authenticated";
GRANT ALL ON TABLE "public"."concept_subtopics" TO "service_role";

GRANT SELECT ON TABLE "public"."concept_suggestions" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."concept_suggestions" TO "authenticated";
GRANT ALL ON TABLE "public"."concept_suggestions" TO "service_role";

GRANT SELECT ON TABLE "public"."concepts" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."concepts" TO "authenticated";
GRANT ALL ON TABLE "public"."concepts" TO "service_role";

GRANT ALL ON TABLE "public"."content_publications" TO "service_role";
GRANT SELECT ON TABLE "public"."content_publications" TO "content_publisher";

GRANT ALL ON SEQUENCE "public"."content_publications_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."content_publications_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."content_publications_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."exam_attempt_answers" TO "service_role";
GRANT SELECT ON TABLE "public"."exam_attempt_answers" TO "authenticated";

GRANT ALL ON TABLE "public"."exam_attempt_tasks" TO "service_role";
GRANT SELECT ON TABLE "public"."exam_attempt_tasks" TO "authenticated";

GRANT ALL ON TABLE "public"."exam_attempts" TO "service_role";
GRANT SELECT ON TABLE "public"."exam_attempts" TO "authenticated";

GRANT ALL ON TABLE "public"."exam_bank_card_subjects" TO "service_role";

GRANT ALL ON TABLE "public"."exam_bank_keys" TO "service_role";

GRANT ALL ON TABLE "public"."exam_bank_progress" TO "service_role";
GRANT SELECT,INSERT,UPDATE ON TABLE "public"."exam_bank_progress" TO "authenticated";

GRANT ALL ON TABLE "public"."exam_bank_set_cards" TO "service_role";

GRANT ALL ON TABLE "public"."exam_bank_solutions" TO "service_role";

GRANT ALL ON TABLE "public"."exam_sets" TO "service_role";
GRANT SELECT ON TABLE "public"."exam_sets" TO "authenticated";

GRANT SELECT ON TABLE "public"."exam_task_notes" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."exam_task_notes" TO "authenticated";
GRANT ALL ON TABLE "public"."exam_task_notes" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."exam_task_progress" TO "authenticated";
GRANT ALL ON TABLE "public"."exam_task_progress" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."exams" TO "authenticated";
GRANT REFERENCES,TRIGGER,TRUNCATE,MAINTAIN ON TABLE "public"."exams" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."favorites" TO "authenticated";
GRANT ALL ON TABLE "public"."favorites" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."flashcard_progress" TO "authenticated";
GRANT ALL ON TABLE "public"."flashcard_progress" TO "service_role";

GRANT SELECT ON TABLE "public"."flashcards" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."flashcards" TO "authenticated";
GRANT ALL ON TABLE "public"."flashcards" TO "service_role";

GRANT SELECT ON TABLE "public"."note_folders" TO "anon";
GRANT SELECT ON TABLE "public"."note_folders" TO "authenticated";
GRANT ALL ON TABLE "public"."note_folders" TO "service_role";
GRANT SELECT ON TABLE "public"."note_folders" TO "content_publisher";

GRANT SELECT ON TABLE "public"."note_subtopics" TO "anon";
GRANT SELECT ON TABLE "public"."note_subtopics" TO "authenticated";
GRANT ALL ON TABLE "public"."note_subtopics" TO "service_role";
GRANT SELECT ON TABLE "public"."note_subtopics" TO "content_publisher";

GRANT SELECT ON TABLE "public"."notes" TO "anon";
GRANT SELECT ON TABLE "public"."notes" TO "authenticated";
GRANT ALL ON TABLE "public"."notes" TO "service_role";
GRANT SELECT ON TABLE "public"."notes" TO "content_publisher";

GRANT SELECT ON TABLE "public"."pdfs" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."pdfs" TO "authenticated";
GRANT ALL ON TABLE "public"."pdfs" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."practice_active_sessions" TO "authenticated";
GRANT ALL ON TABLE "public"."practice_active_sessions" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."practice_sessions" TO "authenticated";
GRANT ALL ON TABLE "public"."practice_sessions" TO "service_role";

GRANT SELECT,INSERT,DELETE ON TABLE "public"."profiles" TO "authenticated";
GRANT ALL ON TABLE "public"."profiles" TO "service_role";

GRANT UPDATE("full_name") ON TABLE "public"."profiles" TO "authenticated";

GRANT UPDATE("avatar_url") ON TABLE "public"."profiles" TO "authenticated";

GRANT UPDATE("username") ON TABLE "public"."profiles" TO "authenticated";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."progress" TO "authenticated";
GRANT ALL ON TABLE "public"."progress" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."semester_subjects" TO "authenticated";
GRANT ALL ON TABLE "public"."semester_subjects" TO "service_role";

GRANT SELECT ON TABLE "public"."study_topic_items" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."study_topic_items" TO "authenticated";
GRANT ALL ON TABLE "public"."study_topic_items" TO "service_role";

GRANT ALL ON TABLE "public"."study_topic_items_backup_20260910" TO "service_role";

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."study_topic_resources" TO "authenticated";
GRANT REFERENCES,TRIGGER,TRUNCATE,MAINTAIN ON TABLE "public"."study_topic_resources" TO "service_role";

GRANT ALL ON TABLE "public"."study_topic_resources_backup_20260910" TO "service_role";

GRANT SELECT ON TABLE "public"."study_topics" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."study_topics" TO "authenticated";
GRANT ALL ON TABLE "public"."study_topics" TO "service_role";

GRANT ALL ON TABLE "public"."study_topics_backup_20260910" TO "service_role";

GRANT ALL ON TABLE "public"."subject_feature_publications" TO "service_role";
GRANT SELECT ON TABLE "public"."subject_feature_publications" TO "anon";
GRANT SELECT,INSERT,UPDATE ON TABLE "public"."subject_feature_publications" TO "authenticated";

GRANT ALL ON TABLE "public"."subject_publications" TO "service_role";
GRANT SELECT ON TABLE "public"."subject_publications" TO "anon";
GRANT SELECT,INSERT,UPDATE ON TABLE "public"."subject_publications" TO "authenticated";

GRANT SELECT ON TABLE "public"."subtopics" TO "anon";
GRANT SELECT ON TABLE "public"."subtopics" TO "authenticated";
GRANT ALL ON TABLE "public"."subtopics" TO "service_role";
GRANT SELECT ON TABLE "public"."subtopics" TO "content_publisher";

GRANT SELECT ON TABLE "public"."topic_introductions" TO "anon";
GRANT SELECT ON TABLE "public"."topic_introductions" TO "authenticated";
GRANT ALL ON TABLE "public"."topic_introductions" TO "service_role";
GRANT SELECT ON TABLE "public"."topic_introductions" TO "content_publisher";

GRANT SELECT ON TABLE "public"."topics" TO "anon";
GRANT SELECT ON TABLE "public"."topics" TO "authenticated";
GRANT ALL ON TABLE "public"."topics" TO "service_role";
GRANT SELECT ON TABLE "public"."topics" TO "content_publisher";

GRANT SELECT ON TABLE "public"."upcoming_exams" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."upcoming_exams" TO "authenticated";
GRANT ALL ON TABLE "public"."upcoming_exams" TO "service_role";

GRANT SELECT ON TABLE "public"."videos" TO "anon";
GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE "public"."videos" TO "authenticated";
GRANT ALL ON TABLE "public"."videos" TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT,INSERT,DELETE,UPDATE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "service_role";

-- Triggers on auth tables, storage rules and buckets.
SET search_path = public, extensions;

CREATE POLICY "Admins can delete pdf files" ON storage.objects AS PERMISSIVE FOR DELETE TO authenticated USING (((bucket_id = 'pdfs'::text) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))));
CREATE POLICY study_files_admin_delete ON storage.objects AS PERMISSIVE FOR DELETE TO authenticated USING (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders()));
CREATE POLICY study_files_admin_insert ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders()));
CREATE POLICY study_files_admin_update ON storage.objects AS PERMISSIVE FOR UPDATE TO authenticated USING (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders())) WITH CHECK (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND can_manage_note_folders()));
CREATE POLICY study_files_delete_guard ON storage.objects AS RESTRICTIVE FOR DELETE TO anon, authenticated USING (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders())));
CREATE POLICY study_files_insert_guard ON storage.objects AS RESTRICTIVE FOR INSERT TO anon, authenticated WITH CHECK (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders())));
CREATE POLICY study_files_read_guard ON storage.objects AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)))));
CREATE POLICY study_files_read_published ON storage.objects AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = ANY (ARRAY['pdfs'::text, 'note-images'::text])) AND study_access.can_read_study_object(bucket_id, name)));
CREATE POLICY study_files_update_guard ON storage.objects AS RESTRICTIVE FOR UPDATE TO anon, authenticated USING (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders()))) WITH CHECK (((bucket_id <> ALL (ARRAY['pdfs'::text, 'note-images'::text])) OR ((auth.uid() IS NOT NULL) AND (NOT COALESCE(((auth.jwt() ->> 'is_anonymous'::text))::boolean, false)) AND can_manage_note_folders())));
CREATE TRIGGER delete_account_personal_data BEFORE DELETE ON auth.users FOR EACH ROW EXECUTE FUNCTION delete_account_personal_data();
CREATE TRIGGER guard_identity_link BEFORE INSERT OR UPDATE OF user_id, provider ON auth.identities FOR EACH ROW EXECUTE FUNCTION private.guard_identity_link();
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

INSERT INTO storage.buckets (id, name, public)
VALUES ('pdfs', 'pdfs', false), ('note-images', 'note-images', false)
ON CONFLICT (id) DO NOTHING;

RESET ALL;

COMMIT;
