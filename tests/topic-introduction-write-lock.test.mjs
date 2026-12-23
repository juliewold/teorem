// Guards the topic introduction write lock without a database. The database itself is tested by
// supabase/tests/rules/topic-introduction-writes.sql.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

test("the database test for the write lock exists", () => {
  assert.ok(existsSync(join(root, "supabase/tests/rules/topic-introduction-writes.sql")));
});

test("the topic page only offers introduction editing when course content editing is on", () => {
  const source = read("src/pages/subjects/TopicPage/TopicPage.tsx");
  assert.match(source, /canEditCourseContent/);
  assert.doesNotMatch(source, /\bisAdmin\b/);
});
