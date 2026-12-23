// Guards the publishing account without a database. The database itself is tested by
// supabase/tests/behaviour/topic-introduction-publisher.sql, and the publish script by content-publishing.test.mjs.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

test("the database test for the publishing account exists", () => {
  assert.ok(existsSync(join(root, "supabase/tests/behaviour/topic-introduction-publisher.sql")));
});

test("the publish script can publish introductions from structure/topic_introductions.tsv", () => {
  const script = read("scripts/notes/publish-content.sh");
  assert.match(script, /structure\/topic_introductions\.tsv/);
  assert.match(script, /public\.publish_course_topic_introduction\(/);
});
