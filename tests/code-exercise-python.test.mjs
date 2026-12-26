// Tester Python-delen av kjøremiljøet (src/components/code-exercise/kjoremiljo.py) med vanlig Python 3.
// Testen hoppes over hvis python3 ikke finnes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { LANGE_ORD } from "../src/subjects/tdt4109/lectures/forelesning-06/oppgaver.ts";

const SETUP = fileURLToPath(new URL("../src/components/code-exercise/kjoremiljo.py", import.meta.url));
// KODEOPPGAVE_PYTHON kan peke på en annen Python-tolk, for eksempel en med NumPy.
const PY = process.env.KODEOPPGAVE_PYTHON || "python3";
const python = spawnSync(PY, ["--version"]).status === 0 ? PY : null;

// Kjører et scenario i en ny Python-prosess, i en tom mappe. Scenarioet skriver ut JSON.
function kjorScenario(konfig, scenario) {
  const driver = `
import json, sys
g = {}
g["_konfig_json"] = sys.argv[2]
exec(compile(open(sys.argv[1], encoding="utf-8").read(), "setup", "exec"), g)
out = {}
${scenario}
print(json.dumps(out, ensure_ascii=False))
`;
  const cwd = mkdtempSync(join(tmpdir(), "kjoring-"));
  const r = spawnSync(PY, ["-c", driver, SETUP, JSON.stringify(konfig)], { cwd, encoding: "utf-8" });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout.trim().split("\n").pop());
}

const TOM = { filer: {}, inndata: [], nettsvar: {} };

test("testkall får et nytt navnerom, så mutert global tilstand ikke smitter over", { skip: !python }, () => {
  const kode = "liste = []\ndef legg_til(x):\n    liste.append(x)\n    return liste\n";
  const out = kjorScenario(TOM, `
kode = ${JSON.stringify(kode)}
out["a"] = g["_kjor_test"](kode, "legg_til(1)", "[1]")
out["b"] = g["_kjor_test"](kode, "legg_til(2)", "[2]")
`);
  assert.equal(out.a.ok, true);
  assert.equal(out.b.ok, true);
});

test("input() gir oppgavens verdier i rekkefølge, og nytt i hver test", { skip: !python }, () => {
  const kode = "def hent():\n    navn = input('Navn: ')\n    alder = input('Alder: ')\n    return navn + ' er ' + alder\n";
  const out = kjorScenario({ ...TOM, inndata: ["Ada", "21"] }, `
kode = ${JSON.stringify(kode)}
out["a"] = g["_kjor_test"](kode, "hent()", "'Ada er 21'")
out["b"] = g["_kjor_test"](kode, "hent()", "'Ada er 21'")
`);
  assert.equal(out.a.ok, true, JSON.stringify(out.a));
  assert.equal(out.b.ok, true, JSON.stringify(out.b));
});

test("input() uten flere verdier gir en feil som kan forklares", { skip: !python }, () => {
  const kode = "def hent():\n    return input('x')\n    \n";
  const out = kjorScenario({ ...TOM, inndata: [] }, `
kode = ${JSON.stringify(kode)}
out["a"] = g["_kjor_test"](kode, "hent()", "'a'")
`);
  assert.equal(out.a.feil.type, "EOFError");
});

test("requests bruker bare forhåndsdefinerte adresser", { skip: !python }, () => {
  const konfig = { ...TOM, nettsvar: { "https://api.test/bruker/1": { status: 200, tekst: '{"navn": "Ada"}' } } };
  const kode = "import requests\ndef hent_navn():\n    return requests.get('https://api.test/bruker/1').json()['navn']\ndef ukjent():\n    return requests.get('https://ukjent.test/').text\n";
  const out = kjorScenario(konfig, `
kode = ${JSON.stringify(kode)}
out["ok"] = g["_kjor_test"](kode, "hent_navn()", "'Ada'")
out["ukjent"] = g["_kjor_test"](kode, "ukjent()", "''")
`);
  assert.equal(out.ok.ok, true);
  assert.equal(out.ukjent.feil.type, "ConnectionError");
});

test("virtuelle filer er like i hver test, selv om en test skriver til dem", { skip: !python }, () => {
  const konfig = { ...TOM, filer: { "data.txt": "Ada\nBo\n" } };
  const kode = "def skriv():\n    open('data.txt', 'w').write('endret')\n    return open('data.txt').read()\ndef les():\n    return open('data.txt').read()\n";
  const out = kjorScenario(konfig, `
kode = ${JSON.stringify(kode)}
out["skriv"] = g["_kjor_test"](kode, "skriv()", "'endret'")
out["les"] = g["_kjor_test"](kode, "les()", "'Ada\\\\nBo\\\\n'")
`);
  assert.equal(out.skriv.ok, true);
  assert.equal(out.les.ok, true, JSON.stringify(out.les));
});

test("import av js og pyodide er blokkert i koden til eleven", { skip: !python }, () => {
  const kode = "import js\ndef f():\n    return 1\n";
  const out = kjorScenario(TOM, `
kode = ${JSON.stringify(kode)}
out["a"] = g["_kjor_visning"](kode)
`);
  assert.equal(out.a.type, "ImportError");
  assert.equal(out.a.linje, 1);
});

test("feil i visningen gir type, melding og linje", { skip: !python }, () => {
  const kode = "x = 1\nprint(tall)\n";
  const out = kjorScenario(TOM, `
kode = ${JSON.stringify(kode)}
out["a"] = g["_kjor_visning"](kode)
`);
  assert.equal(out.a.type, "NameError");
  assert.equal(out.a.linje, 2);
});

test("syntaksfeil peker på riktig linje", { skip: !python }, () => {
  const kode = "def f()\n    return 1\n";
  const out = kjorScenario(TOM, `
kode = ${JSON.stringify(kode)}
out["a"] = g["_kjor_visning"](kode)
`);
  assert.equal(out.a.type, "SyntaxError");
  assert.equal(out.a.linje, 1);
});

const harNumpy = python && spawnSync(PY, ["-c", "import numpy"]).status === 0;

test("NumPy fungerer i testene når pakken er installert", { skip: !harNumpy }, () => {
  const kode = "import numpy as np\ndef snitt(tall):\n    return float(np.mean(tall))\n";
  const out = kjorScenario(TOM, `
kode = ${JSON.stringify(kode)}
out["a"] = g["_kjor_test"](kode, "snitt([1, 2, 3])", "2.0")
`);
  assert.equal(out.a.ok, true, JSON.stringify(out.a));
});

test("utskriftsgrensen stopper koden med en gang og gir 'grense'", { skip: !python }, () => {
  // Kjøres med en egen driver: _skriv_js godtar bare de to første linjene, og svarer False etter det.
  const driver = `
import json, sys
teller = {"n": 0}
def skriv(linje):
    teller["n"] += 1
    return teller["n"] <= 2
g = {"_konfig_json": sys.argv[2], "_skriv_js": skriv}
exec(compile(open(sys.argv[1], encoding="utf-8").read(), "setup", "exec"), g)
resultat = g["_kjor_visning"]("for i in range(100):\\n    print('hei')\\nprint('etter')\\n")
sys.stdout = sys.__stdout__
print(json.dumps({"resultat": resultat, "linjer": teller["n"]}))
`;
  const cwd = mkdtempSync(join(tmpdir(), "kjoring-"));
  const r = spawnSync(PY, ["-c", driver, SETUP, JSON.stringify(TOM)], { cwd, encoding: "utf-8" });
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout.trim().split("\n").pop());
  assert.equal(out.resultat, "grense");
  assert.equal(out.linjer, 3, "linjene etter grensen sendes ikke videre");
});

test("lange_ord-oppgaven: riktig løsning består, og en løsning som endrer listen feiler", { skip: !python }, () => {
  const riktig = LANGE_ORD.losning;
  const endrer = `def lange_ord(ordliste, minst):
    resultat = [o for o in ordliste if len(o) >= minst]
    ordliste.clear()
    return resultat
`;
  const kjorAlle = (kode) => kjorScenario(TOM, `
kode = ${JSON.stringify(kode)}
tester = ${JSON.stringify(LANGE_ORD.tester)}
out["t"] = [g["_kjor_test"](kode, t["kall"], t["forventet"])["ok"] for t in tester]
`).t;
  assert.deepEqual(kjorAlle(riktig), [true, true, true, true, true]);
  const mutert = kjorAlle(endrer);
  assert.equal(mutert[4], false, "testen med lag må feile når listen endres");
  assert.equal(mutert.slice(0, 4).every(Boolean), true, "de andre testene gjelder bare returverdien");
});
