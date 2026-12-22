// src/data holds only shared reference data. Course content lives in src/subjects/<id>, components in src/components
// and services in src/services. This keeps course content from drifting back into the shared folder.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";

const SHARED_DATA = new Set(["README.md", "concepts", "exampleGraphs.ts", "note-simulations", "programming"]);

test("src/data holds only the documented shared reference data", () => {
  const entries = readdirSync(new URL("../src/data/", import.meta.url));
  const unexpected = entries.filter((name) => !SHARED_DATA.has(name));
  assert.deepEqual(unexpected, [], "move course content to src/subjects/<id>/ and components to src/components/");
});

test("the documented shared data exists", () => {
  const entries = new Set(readdirSync(new URL("../src/data/", import.meta.url)));
  for (const name of SHARED_DATA) assert.ok(entries.has(name), `${name} is missing from src/data`);
});
