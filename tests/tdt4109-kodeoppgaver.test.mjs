// Every TDT4109 code exercise must pass its own tests when its solution is run in real Python.
// A solution that fails its tests would teach the wrong thing, so this runs as part of npm test.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import * as f1 from "../src/subjects/tdt4109/lectures/forelesning-01/oppgaver.ts";
import * as f2 from "../src/subjects/tdt4109/lectures/forelesning-02/oppgaver.ts";
import * as f3 from "../src/subjects/tdt4109/lectures/forelesning-03/oppgaver.ts";
import * as f4 from "../src/subjects/tdt4109/lectures/forelesning-04/oppgaver.ts";
import * as f5 from "../src/subjects/tdt4109/lectures/forelesning-05/oppgaver.ts";
import * as f6 from "../src/subjects/tdt4109/lectures/forelesning-06/oppgaver.ts";
import * as f7 from "../src/subjects/tdt4109/lectures/forelesning-07/oppgaver.ts";
import * as f8 from "../src/subjects/tdt4109/lectures/forelesning-08/oppgaver.ts";
import * as f9 from "../src/subjects/tdt4109/lectures/forelesning-09/oppgaver.ts";
import * as f10 from "../src/subjects/tdt4109/lectures/forelesning-10/oppgaver.ts";
import * as f11 from "../src/subjects/tdt4109/lectures/forelesning-11/oppgaver.ts";
import * as f12 from "../src/subjects/tdt4109/lectures/forelesning-12/oppgaver.ts";

const PYTHON = process.env.TDT4109_PYTHON ?? "python3";

const oppgaver = [
  ...Object.values(f1), ...Object.values(f2), ...Object.values(f3),
  ...Object.values(f4), ...Object.values(f5), ...Object.values(f6), ...Object.values(f7),
  ...Object.values(f8), ...Object.values(f9), ...Object.values(f10), ...Object.values(f11), ...Object.values(f12),
];

/** Et lite stand-in for requests, som bare svarer med de forhåndsdefinerte svarene. Samme idé som kjøremiljøet i nettleseren. */
function requestsStub(nettsvar) {
  const svarer = Object.fromEntries(Object.entries(nettsvar).map(([url, svar]) => [
    url,
    { status: svar.status ?? 200, tekst: "tekst" in svar ? svar.tekst : JSON.stringify(svar.json) },
  ]));
  return `import json
from types import SimpleNamespace

class RequestException(Exception):
    pass

class ConnectionError(RequestException):
    pass

class HTTPError(RequestException):
    pass

exceptions = SimpleNamespace(RequestException=RequestException, ConnectionError=ConnectionError, HTTPError=HTTPError)

class Response:
    def __init__(self, status_code, text):
        self.status_code = status_code
        self.text = text

    def json(self):
        return json.loads(self.text)

SVARER = json.loads(${JSON.stringify(JSON.stringify(svarer))})

def get(url, params=None, timeout=None):
    if url not in SVARER:
        raise ConnectionError("ingen svar")
    svar = SVARER[url]
    return Response(svar["status"], svar["tekst"])
`;
}

test("interactive exercises in forelesning 1 to 12 pass their own tests in Python", () => {
  assert.ok(oppgaver.length >= 30, "forelesning 1 to 12 should have their exercises");
  // Lecture 8 uses NumPy. Those exercises are checked when the Python in use has it, as in tdt4109-python.test.mjs.
  const harNumpy = spawnSync(PYTHON, ["-I", "-c", "import numpy"], { encoding: "utf8" }).status === 0;
  for (const oppgave of oppgaver) {
    if (oppgave.losning.includes("numpy") && !harNumpy) continue;
    // Each solution runs in a folder of its own, with the exercise's files, and a stand-in for requests when it uses the network.
    const mappe = mkdtempSync(join(tmpdir(), "teorem-oppgave-"));
    try {
      if (oppgave.nettsvar) writeFileSync(join(mappe, "requests.py"), requestsStub(oppgave.nettsvar), "utf8");
      for (const { kall, forventet } of oppgave.tester) {
        // Every test starts from the exercise's own files, as the browser runner does.
        for (const [navn, innhold] of Object.entries(oppgave.filer ?? {})) writeFileSync(join(mappe, navn), innhold, "utf8");
        const kode = `import sys
sys.path.insert(0, ${JSON.stringify(mappe)})
${oppgave.losning}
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
