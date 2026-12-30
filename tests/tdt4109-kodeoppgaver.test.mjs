// Every TDT4109 code exercise must pass its own tests when its solution is run in real Python.
// A solution that fails its tests would teach the wrong thing, so this runs as part of npm test.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const PYTHON = process.env.TDT4109_PYTHON ?? "python3";

// Every forelesning folder that has exercises, so a new lecture is tested without changing this file.
const LEKTURER = new URL("../src/subjects/tdt4109/lectures/", import.meta.url);
const oppgaveFiler = readdirSync(LEKTURER)
  .filter(navn => /^forelesning-\d+$/.test(navn))
  .sort()
  .map(navn => new URL(`${navn}/oppgaver.ts`, LEKTURER))
  .filter(url => existsSync(url));
const oppgaver = (await Promise.all(oppgaveFiler.map(url => import(url.href)))).flatMap(modul => Object.values(modul));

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

test("interactive exercises in every TDT4109 lecture pass their own tests in Python", () => {
  assert.ok(oppgaver.length >= 30, "the lectures should have their exercises");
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
