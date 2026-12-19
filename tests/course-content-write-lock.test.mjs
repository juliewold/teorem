// Guards the course content write lock without a database. The database itself is tested by
// database/tests/20261221_restrict_course_content_writes_test.sql. This test checks that the production
// build hides the editing controls, that local editing stays on, and that the migration covers every table.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

const COURSE_TABLES = ["topics", "subtopics", "note_folders", "notes", "note_subtopics"];

test("production build sets VITE_COURSE_CONTENT_EDITABLE to false", () => {
  const workflow = read(".github/workflows/deploy.yml");
  assert.match(workflow, /VITE_COURSE_CONTENT_EDITABLE:\s*"false"/);
  assert.doesNotMatch(workflow, /VITE_COURSE_CONTENT_EDITABLE:\s*\$\{\{\s*vars\./);
});

test("editing stays on unless the flag is explicitly false", () => {
  const config = read("src/config/courseContentEditing.ts");
  assert.match(config, /COURSE_CONTENT_EDITABLE = import\.meta\.env\?\.VITE_COURSE_CONTENT_EDITABLE !== "false"/);
});

test("migration revokes writes from app accounts on every course table", () => {
  const migration = read("database/migrations/20261221_restrict_course_content_writes.sql");
  const revoke = migration.match(/REVOKE ([A-Z, ]+) ON ([^;]+) FROM anon, authenticated;/);
  assert.ok(revoke, "REVOKE statement for anon and authenticated not found");
  for (const privilege of ["INSERT", "UPDATE", "DELETE", "TRUNCATE"]) {
    assert.match(revoke[1], new RegExp(`\\b${privilege}\\b`));
  }
  for (const table of COURSE_TABLES) {
    assert.match(revoke[2], new RegExp(`public\\.${table}\\b`));
  }
});

test("rollback restores the write privileges of authenticated", () => {
  const rollback = read("database/rollbacks/20261221_restrict_course_content_writes_rollback.sql");
  const grant = rollback.match(/GRANT ([A-Z, ]+) ON ([^;]+) TO authenticated;/);
  assert.ok(grant, "GRANT statement for authenticated not found");
  for (const table of COURSE_TABLES) {
    assert.match(grant[2], new RegExp(`public\\.${table}\\b`));
  }
});

test("database test exists for the migration", () => {
  const sql = read("database/tests/20261221_restrict_course_content_writes_test.sql");
  assert.match(sql, /20261221_restrict_course_content_writes\.sql/);
  assert.match(sql, /ROLLBACK;/);
});
