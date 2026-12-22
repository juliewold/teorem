// The subject page lists the themes of each lecture from src/subjects/generated/lectureOutlines.ts.
// The file is generated from the lecture modules, so it must match them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

test("lecture outlines match the lecture modules", { timeout: 180_000 }, async () => {
  const { stdout } = await run(process.execPath, ["scripts/generate-lecture-outlines.mjs", "--check"]);
  assert.match(stdout, /current/);
});
