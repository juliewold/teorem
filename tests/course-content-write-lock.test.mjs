// Guards the course content write lock without a database. The database itself is tested by
// supabase/tests/rules/course-content-writes.sql. This test checks that the production
// build hides the editing controls and that local editing stays on.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

test("production build sets VITE_COURSE_CONTENT_EDITABLE to false", () => {
  const workflow = read(".github/workflows/deploy.yml");
  assert.match(workflow, /VITE_COURSE_CONTENT_EDITABLE:\s*"false"/);
  assert.doesNotMatch(workflow, /VITE_COURSE_CONTENT_EDITABLE:\s*\$\{\{\s*vars\./);
});

test("editing stays on unless the flag is explicitly false", () => {
  const config = read("src/config/courseContentEditing.ts");
  assert.match(config, /COURSE_CONTENT_EDITABLE = import\.meta\.env\?\.VITE_COURSE_CONTENT_EDITABLE !== "false"/);
});

test("the database test for the write lock exists", () => {
  const sql = read("supabase/tests/rules/course-content-writes.sql");
  assert.match(sql, /may not write the five course tables/);
  assert.match(sql, /ROLLBACK;/);
});
