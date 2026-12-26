// Every TDT4109 code exercise must pass its own tests when its solution is run in real Python.
// A solution that fails its tests would teach the wrong thing, so this runs as part of npm test.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

import * as f4 from "../src/subjects/tdt4109/lectures/forelesning-04/oppgaver.ts";
import * as f5 from "../src/subjects/tdt4109/lectures/forelesning-05/oppgaver.ts";
import * as f6 from "../src/subjects/tdt4109/lectures/forelesning-06/oppgaver.ts";
import * as f7 from "../src/subjects/tdt4109/lectures/forelesning-07/oppgaver.ts";

const PYTHON = process.env.TDT4109_PYTHON ?? "python3";

const oppgaver = [...Object.values(f4), ...Object.values(f5), ...Object.values(f6), ...Object.values(f7)];

test("interactive exercises in forelesning 4, 5, 6 and 7 pass their own tests in Python", () => {
  assert.ok(oppgaver.length >= 13, "forelesning 4, 5, 6 and 7 should have their exercises");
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

