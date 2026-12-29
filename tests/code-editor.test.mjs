// Tester den flytende kodeeditoren (src/components/code-editor): Python-oppsettet med vanlig Python 3, meldingene
// fra iframen, styringen av tolken med en liksom-iframe, lagringen og vindusgeometrien.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { readWork, workKey, writeWork } from "../src/components/code-editor/codeStorage.ts";
import { lesMelding, UTSKRIFTSGRENSE_TEGN } from "../src/components/code-editor/python/editorProtokoll.ts";
import { createPythonSession, TIDSGRENSE_KJORING_MS } from "../src/components/code-editor/python/pythonSession.ts";
import { clampRect, defaultRect, MIN_HEIGHT, MIN_WIDTH, readRect, resizeRect } from "../src/components/code-editor/windowGeometry.ts";
import { subjects } from "../src/subjects/registry.ts";
import { subjectConfig } from "../src/services/subjects/subjectConfig.ts";

const SRC = new URL("../src/components/", import.meta.url);
const read = path => readFileSync(new URL(path, SRC), "utf8");

// ---------- Python-oppsettet ----------

const SETUP = fileURLToPath(new URL("code-editor/python/miljo.py", SRC));
const PY = process.env.KODEOPPGAVE_PYTHON || "python3";
const python = spawnSync(PY, ["--version"]).status === 0 ? PY : null;

// Kjører programmer etter hverandre i samme tolk, slik editoren gjør. `svar` er det brukeren skriver i terminalen;
// null betyr at nettleseren ikke kan vente på svar.
function kjor(programmer, { svar = null, inndata = [] } = {}) {
  const driver = `
import json, sys
g = {"_skriv_js": None, "_spor_js": None}
exec(compile(open(sys.argv[1], encoding="utf-8").read(), "setup", "exec"), g)
programmer, svar, inndata = json.loads(sys.argv[2])
g["_vent_paa_svar"] = lambda: svar.pop(0) if svar else None
ut = []
for kode in programmer:
    tekst = []
    g["_skriv_js"] = tekst.append
    feil = g["_kjor"](kode, json.dumps(inndata))
    ut.append({"tekst": "".join(tekst), "feil": json.loads(feil) if feil else None})
sys.__stdout__.write(json.dumps(ut))
`;
  const cwd = mkdtempSync(join(tmpdir(), "editor-"));
  const r = spawnSync(PY, ["-c", driver, SETUP, JSON.stringify([programmer, svar, inndata])], { cwd, encoding: "utf-8" });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
}

test("input() venter på svar, og terminalen viser ledetekst og svar", { skip: !python }, () => {
  const [a] = kjor(['navn = input("Navn? ")\nprint("Hei,", navn)'], { svar: ["Ada"] });
  assert.equal(a.tekst, "Navn? Ada\nHei, Ada\n");
  assert.equal(a.feil, null);
});

test("uten venting brukes de forhåndsdefinerte svarene, og deretter gis en feil", { skip: !python }, () => {
  const [a] = kjor(["print(int(input()) + int(input()))\ninput()"], { inndata: ["2", "3"] });
  assert.equal(a.tekst, "2\n3\n5\n\n");
  assert.equal(a.feil.type, "EOFError");
  assert.equal(a.feil.linje, 2);
});

test("hver kjøring er et nytt program", { skip: !python }, () => {
  const [, b, c] = kjor(["x = 1\nprint = None\nimport builtins\nbuiltins.len = None", "print(len([1, 2]))", "x"]);
  assert.equal(b.tekst, "2\n");
  assert.equal(c.feil.type, "NameError");
});

test("en egen modul lastes på nytt i neste kjøring", { skip: !python }, () => {
  const skriv = tall => `open("mine.py", "w").write("TALL = ${tall}\\n")\nimport sys\nsys.path.insert(0, ".")\nsys.dont_write_bytecode = True\nimport mine\nprint(mine.TALL)`;
  const [a, b] = kjor([skriv(1), skriv(22)]);
  assert.equal(a.tekst, "1\n");
  assert.equal(b.tekst, "22\n");
});

test("sporingen viser brukerens linjer, ikke oppsettet", { skip: !python }, () => {
  const [a] = kjor(["def del_paa(n):\n    return 1 / n\n\ndel_paa(0)"]);
  assert.equal(a.feil.type, "ZeroDivisionError");
  assert.equal(a.feil.linje, 2);
  assert.match(a.feil.sporing, /File "main\.py", line 4/);
  assert.match(a.feil.sporing, /return 1 \/ n/);
  assert.doesNotMatch(a.feil.sporing, /setup/);
});

test("rekursjonsgrensen i oppsettet gjelder for hver kjøring", { skip: !python }, () => {
  const [a, b] = kjor(["import sys\nprint(sys.getrecursionlimit())\nsys.setrecursionlimit(5000)", "import sys\nprint(sys.getrecursionlimit())"]);
  assert.equal(a.tekst, "1000\n");
  assert.equal(b.tekst, "1000\n");
});

test("syntaksfeil får linje, og exit() avslutter uten feil", { skip: !python }, () => {
  const [a, b] = kjor(["x = 1\nif x\n    pass", "print(1)\nimport sys\nsys.exit()\nprint(2)"]);
  assert.equal(a.feil.type, "SyntaxError");
  assert.equal(a.feil.linje, 2);
  assert.equal(b.feil, null);
  assert.equal(b.tekst, "1\n");
});

// ---------- Meldinger og grenser ----------

test("grensene og Pyodide-versjonen er like i alle filene", () => {
  const arbeider = read("code-editor/python/arbeider.js");
  assert.equal(Number(/const UTSKRIFTSGRENSE = (\d+);/.exec(arbeider)[1]), UTSKRIFTSGRENSE_TEGN);
  const url = kilde => /const PYODIDE_JS_URL = "([^"]+)";/.exec(kilde)[1];
  assert.equal(url(arbeider), url(read("code-exercise/kjoremiljo.js")));
});

test("bare kjente meldinger slipper gjennom", () => {
  for (const data of [null, "ut", {}, { type: "ukjent" }]) assert.equal(lesMelding(data), null);
  assert.deepEqual(lesMelding({ type: "ut", tekst: 5 }), { type: "ut", tekst: "" });
  assert.equal(lesMelding({ type: "ut", tekst: "a".repeat(UTSKRIFTSGRENSE_TEGN + 1) }).tekst.length, UTSKRIFTSGRENSE_TEGN);
  assert.deepEqual(lesMelding({ type: "ferdig", feil: { type: "X", ekstra: 1 } }),
    { type: "ferdig", feil: { type: "X", melding: "", linje: null, sporing: "" } });
});

// ---------- Styring av tolken ----------

function liksomTolk() {
  const sandkasser = [];
  const session = createPythonSession(motta => {
    const sandkasse = { motta, sendt: [], lukket: false, send: m => sandkasse.sendt.push(m), lukk: () => { sandkasse.lukket = true; } };
    sandkasser.push(sandkasse);
    return sandkasse;
  }, "# python");
  const faser = [];
  let tekst = "";
  const events = { phase: f => faser.push(f), output: t => { tekst += t; } };
  return { session, sandkasser, faser, events, tekst: () => tekst };
}

test("Python lastes ved første kjøring og gjenbrukes", async () => {
  const t = liksomTolk();
  assert.equal(t.sandkasser.length, 0, "ingenting lastes før noe kjøres");
  const forste = t.session.run("print(1)", [], t.events);
  const [s] = t.sandkasser;
  assert.deepEqual(s.sendt, [{ type: "start", python: "# python" }]);
  s.motta({ type: "klar" });
  assert.equal(s.sendt[1].type, "kjor");
  s.motta({ type: "ut", tekst: "1\n" });
  s.motta({ type: "ferdig", feil: null });
  assert.deepEqual(await forste, { status: "ferdig", feil: null });
  assert.equal(t.tekst(), "1\n");

  const andre = t.session.run("import numpy", [], t.events);
  assert.equal(t.sandkasser.length, 1);
  assert.deepEqual(s.sendt[2].pakker, ["numpy"]);
  s.motta({ type: "ferdig", feil: null });
  await andre;
  assert.deepEqual(t.faser, ["laster", "kjorer", "kjorer"]);
  assert.equal(s.lukket, false);
});

test("stopp fjerner tolken, og neste kjøring laster en ny", async () => {
  const t = liksomTolk();
  const kjoring = t.session.run("while True: pass", [], t.events);
  t.sandkasser[0].motta({ type: "klar" });
  t.session.stop();
  assert.deepEqual(await kjoring, { status: "stoppet" });
  assert.equal(t.sandkasser[0].lukket, true);
  t.session.run("print(1)", [], t.events);
  assert.equal(t.sandkasser.length, 2);
  t.session.dispose();
});

test("tidsgrensen stopper koden, men teller ikke tiden som ventes på input()", async context => {
  context.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  const t = liksomTolk();
  let resultat = null;
  const kjoring = t.session.run("input()", [], t.events).then(r => { resultat = r; });
  const [s] = t.sandkasser;
  s.motta({ type: "klar" });
  context.mock.timers.tick(TIDSGRENSE_KJORING_MS - 1000);
  s.motta({ type: "inndata" });
  context.mock.timers.tick(10 * TIDSGRENSE_KJORING_MS);
  t.session.answer("hei");
  assert.deepEqual(s.sendt.at(-1), { type: "svar", tekst: "hei" });
  context.mock.timers.tick(999);
  await Promise.resolve();
  assert.equal(resultat, null);
  context.mock.timers.tick(1);
  await kjoring;
  assert.deepEqual(resultat, { status: "tidsgrense" });
  assert.equal(s.lukket, true);
});

test("for mye utskrift og ødelagt tolk fjerner tolken", async () => {
  for (const [melding, status] of [[{ type: "grense" }, "utskriftsgrense"], [{ type: "krasj" }, "krasj"], [{ type: "lastefeil" }, "lastefeil"]]) {
    const t = liksomTolk();
    const kjoring = t.session.run("x", [], t.events);
    t.sandkasser[0].motta({ type: "klar" });
    t.sandkasser[0].motta(melding);
    assert.equal((await kjoring).status, status);
    assert.equal(t.sandkasser[0].lukket, true);
  }
});

// ---------- Lagring og vindu ----------

const lager = () => {
  const data = new Map();
  return { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};

test("koden lagres per bruker, fag og språk", () => {
  const storage = lager();
  writeWork(storage, workKey("a", "tdt4109", "python"), { code: "print(1)", inputs: "" });
  assert.equal(readWork(storage, workKey("a", "tdt4109", "python")).code, "print(1)");
  assert.equal(readWork(storage, workKey("b", "tdt4109", "python")), null);
  storage.setItem("ødelagt", "{");
  assert.equal(readWork(storage, "ødelagt"), null);
  const full = { getItem: () => null, setItem: () => { throw new Error("full"); } };
  assert.equal(writeWork(full, "k", { code: "", inputs: "" }), false);
});

const view = { width: 1200, height: 800, top: 60 };

test("vinduet holdes på skjermen og under topplinjen", () => {
  assert.deepEqual(clampRect({ x: -50, y: 0, width: 500, height: 500 }, view), { x: 0, y: 60, width: 500, height: 500 });
  assert.deepEqual(clampRect({ x: 5000, y: 5000, width: 100, height: 100 }, view),
    { x: 1200 - MIN_WIDTH, y: 800 - MIN_HEIGHT, width: MIN_WIDTH, height: MIN_HEIGHT });
  const start = defaultRect(view);
  assert.deepEqual(start, clampRect(start, view));
  const liten = defaultRect({ width: 360, height: 420, top: 60 });
  assert.ok(liten.width <= 360 && liten.y >= 60 && liten.y + liten.height <= 420);
});

test("når en kant dras, står den motsatte stille", () => {
  const start = { x: 300, y: 200, width: 500, height: 400 };
  const vest = resizeRect(start, "w", 1000, 0, view);
  assert.equal(vest.x + vest.width, 800);
  assert.equal(vest.width, MIN_WIDTH);
  const nord = resizeRect(start, "n", 0, -1000, view);
  assert.equal(nord.y, 60);
  assert.equal(nord.y + nord.height, 600);
  assert.deepEqual(resizeRect(start, "se", 50, 20, view), { x: 300, y: 200, width: 550, height: 420 });
});

test("ugyldig lagret plassering ignoreres", () => {
  const storage = lager();
  for (const verdi of ["{", "{}", '{"x":1,"y":2,"width":"3","height":4}']) {
    storage.setItem("r", verdi);
    assert.equal(readRect(storage, "r"), null, verdi);
  }
});

// ---------- Fagkonfigurasjon ----------

test("kodeeditoren styres av fagmodulen, og bare TDT4109 har den", () => {
  const medEditor = subjects.filter(s => subjectConfig(s.id).codeEditor).map(s => s.id);
  assert.deepEqual(medEditor, ["tdt4109"]);
  assert.equal(subjectConfig("tdt4109").codeEditor.language, "python");
  assert.equal(subjectConfig("tdt4109").lectureModule, true, "knappen ligger på forelesningssidene");
});

test("felles komponenter nevner ikke fagkoder", () => {
  for (const path of ["code-editor/CodeEditorHost.tsx", "code-editor/CodeWindow.tsx", "code-editor/CodeWorkspace.tsx",
    "code-editor/languages.ts", "lecture/LectureTopicPage/LectureTopicPage.tsx", "lecture/LectureSidebar/LectureSidebar.tsx"]) {
    assert.doesNotMatch(read(path), /tdt4109/i, path);
  }
});
