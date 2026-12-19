// Guards the topic introduction write lock without a database. The database itself is tested by
// database/tests/20261222_restrict_topic_introduction_writes_test.sql.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

test("migration 20261222 revokes writes on topic_introductions from anon and authenticated", () => {
  const migration = read("database/migrations/20261222_restrict_topic_introduction_writes.sql");
  assert.match(migration, /REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public\.topic_introductions FROM anon, authenticated;/);
});

test("the rollback for 20261222 restores the authenticated write grants", () => {
  const rollback = read("database/rollbacks/20261222_restrict_topic_introduction_writes_rollback.sql");
  assert.match(rollback, /GRANT INSERT, UPDATE, DELETE ON public\.topic_introductions TO authenticated;/);
});

test("the database test for 20261222 exists", () => {
  assert.ok(existsSync(join(root, "database/tests/20261222_restrict_topic_introduction_writes_test.sql")));
});

test("the topic page only offers introduction editing when course content editing is on", () => {
  const source = read("src/pages/subjects/TopicPage/TopicPage.tsx");
  assert.match(source, /canEditCourseContent/);
  assert.doesNotMatch(source, /\bisAdmin\b/);
});
