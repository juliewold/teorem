// Guards the publishing account (migration 20261223) without a database. The database itself is tested by
// supabase/tests/behaviour/topic-introduction-publisher.sql, and the publish script by content-publishing.test.mjs.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

const MIGRATION = "database/history/migrations/20261223_topic_introduction_publisher.sql";
const ROLLBACK = "database/history/rollbacks/20261223_topic_introduction_publisher_rollback.sql";
const PUBLISH_FUNCTIONS = [
  "publish_course_topic(uuid, text, text, integer, text)",
  "publish_course_subtopic(uuid, uuid, text, integer, text)",
  "publish_course_folder(uuid, text, text, uuid, uuid, integer, integer, text)",
  "publish_course_note(uuid, text, text, text, text, text, text, text, text, uuid, integer, text, integer, uuid, text)",
  "publish_course_note_subtopics(uuid, uuid[], text)",
];

test("migration 20261223 removes direct writes from the publisher on the course tables, introductions and the log", () => {
  const migration = read(MIGRATION);
  assert.match(migration, /REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public\.topics, public\.subtopics, public\.note_folders,\s*public\.notes, public\.note_subtopics FROM content_publisher;/);
  assert.match(migration, /REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public\.content_publications FROM content_publisher;/);
});

test("migration 20261223 runs the publish functions with definer rights and a fixed search_path", () => {
  const migration = read(MIGRATION);
  for (const fn of PUBLISH_FUNCTIONS) {
    assert.ok(migration.includes(`ALTER FUNCTION public.${fn} SECURITY DEFINER;`), `missing definer switch for ${fn}`);
  }
  assert.match(migration, /CREATE OR REPLACE FUNCTION public\.publish_course_topic_introduction[\s\S]*?SECURITY DEFINER\s+SET search_path = ''/);
});

test("migration 20261223 removes EXECUTE from service_role on every publish function", () => {
  const migration = read(MIGRATION);
  for (const fn of [...PUBLISH_FUNCTIONS, "publish_course_topic_introduction(uuid, text, text)"]) {
    assert.ok(migration.includes(`REVOKE ALL ON FUNCTION public.${fn} FROM service_role;`), `service_role keeps ${fn}`);
  }
});

test("migration 20261223 lets the publisher read, but never write, the introductions", () => {
  const migration = read(MIGRATION);
  assert.match(migration, /GRANT SELECT ON public\.topic_introductions TO content_publisher;/);
  assert.doesNotMatch(migration, /GRANT (INSERT|UPDATE|DELETE)[^;]*TO content_publisher/);
});

test("migration 20261223 defines the introduction publish function for content_publisher only", () => {
  const migration = read(MIGRATION);
  assert.match(migration, /CREATE OR REPLACE FUNCTION public\.publish_course_topic_introduction\(/);
  assert.match(migration, /REVOKE ALL ON FUNCTION public\.publish_course_topic_introduction\(uuid, text, text\) FROM PUBLIC, anon, authenticated;/);
  assert.match(migration, /GRANT EXECUTE ON FUNCTION public\.publish_course_topic_introduction\(uuid, text, text\) TO content_publisher;/);
});

test("the log records the login role and accepts the introduction entry type", () => {
  const migration = read(MIGRATION);
  assert.match(migration, /ALTER COLUMN published_by SET DEFAULT session_user;/);
  assert.match(migration, /CHECK \(entity_type IN \('topic', 'subtopic', 'folder', 'note', 'note_subtopics', 'topic_introduction'\)\)/);
});

test("the rollback for 20261223 refuses to run after introductions were published", () => {
  const rollback = read(ROLLBACK);
  assert.match(rollback, /entity_type = 'topic_introduction'/);
  assert.match(rollback, /RAISE EXCEPTION 'Topic introductions have been published/);
});

test("the rollback for 20261223 restores the direct writes and the default for published_by", () => {
  const rollback = read(ROLLBACK);
  assert.match(rollback, /GRANT INSERT, UPDATE, DELETE ON public\.topics, public\.subtopics, public\.note_folders,\s*public\.notes, public\.note_subtopics TO content_publisher;/);
  assert.match(rollback, /SET DEFAULT current_user;/);
  for (const fn of PUBLISH_FUNCTIONS) {
    assert.ok(rollback.includes(`ALTER FUNCTION public.${fn} SECURITY INVOKER;`), `missing invoker restore for ${fn}`);
  }
});

test("the database test for 20261223 exists", () => {
  assert.ok(existsSync(join(root, "supabase/tests/behaviour/topic-introduction-publisher.sql")));
});

test("the publish script can publish introductions from structure/topic_introductions.tsv", () => {
  const script = read("scripts/notes/publish-content.sh");
  assert.match(script, /structure\/topic_introductions\.tsv/);
  assert.match(script, /public\.publish_course_topic_introduction\(/);
});
