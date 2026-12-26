// Every TDT4109 code exercise must pass its own tests when its solution is run in real Python.
// A solution that fails its tests would teach the wrong thing, so this runs as part of npm test.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import * as f4 from "../src/subjects/tdt4109/lectures/forelesning-04/oppgaver.ts";
import * as f5 from "../src/subjects/tdt4109/lectures/forelesning-05/oppgaver.ts";
import * as f6 from "../src/subjects/tdt4109/lectures/forelesning-06/oppgaver.ts";
import * as f7 from "../src/subjects/tdt4109/lectures/forelesning-07/oppgaver.ts";
import * as f8 from "../src/subjects/tdt4109/lectures/forelesning-08/oppgaver.ts";
import * as f9 from "../src/subjects/tdt4109/lectures/forelesning-09/oppgaver.ts";

const PYTHON = process.env.TDT4109_PYTHON ?? "python3";

const oppgaver = [...Object.values(f4), ...Object.values(f5), ...Object.values(f6), ...Object.values(f7), ...Object.values(f8), ...Object.values(f9)];

test("interactive exercises in forelesning 4 to 9 pass their own tests in Python", () => {
  assert.ok(oppgaver.length >= 17, "forelesning 4 to 9 should have their exercises");
  // Lecture 8 uses NumPy. Those exercises are checked when the Python in use has it, as in tdt4109-python.test.mjs.
  const harNumpy = spawnSync(PYTHON, ["-I", "-c", "import numpy"], { encoding: "utf8" }).status === 0;
  for (const oppgave of oppgaver) {
    if (oppgave.losning.includes("numpy") && !harNumpy) continue;
    // Some exercises read files. The files are written to a folder of their own, and the solution runs in that folder.
    const mappe = mkdtempSync(join(tmpdir(), "teorem-oppgave-"));
    try {
      for (const [navn, innhold] of Object.entries(oppgave.filer ?? {})) writeFileSync(join(mappe, navn), innhold, "utf8");
      for (const { kall, forventet } of oppgave.tester) {
        const kode = `${oppgave.losning}
res = (${kall})
exp = (${forventet})
assert res == exp, f"{res!r} er ikke {exp!r}"
`;
        const kjort = spawnSync(PYTHON, ["-I", "-c", kode], { encoding: "utf8", cwd: mappe });
        assert.equal(kjort.status, 0, `${oppgave.id}: ${kall} feilet\n${kjort.stderr}`);
      }
    } finally {
      rmSync(mappe, { recursive: true, force: true });
    }
  }
});
