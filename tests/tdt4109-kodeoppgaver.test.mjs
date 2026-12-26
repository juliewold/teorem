// Every TDT4109 code exercise must pass its own tests when its solution is run in real Python.
// A solution that fails its tests would teach the wrong thing, so this runs as part of npm test.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

import * as f4 from "../src/subjects/tdt4109/lectures/forelesning-04/oppgaver.ts";

const PYTHON = process.env.TDT4109_PYTHON ?? "python3";

const oppgaver = Object.values(f4);

test("forelesning 4: every exercise has a solution that passes its tests in Python", () => {
  assert.ok(oppgaver.length >= 7, "forelesning 4 should have its exercises");
  for (const oppgave of oppgaver) {
    for (const { kall, forventet } of oppgave.tester) {
      const kode = `${oppgave.losning}
res = (${kall})
exp = (${forventet})
assert res == exp, f"{res!r} er ikke {exp!r}"
`;
      const kjort = spawnSync(PYTHON, ["-I", "-c", kode], { encoding: "utf8" });
      assert.equal(kjort.status, 0, `${oppgave.id}: ${kall} feilet\n${kjort.stderr}`);
    }
  }
});

