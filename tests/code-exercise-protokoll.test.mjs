// Tester protokollen mellom Teorem og kjøremiljøet i iframen (src/components/code-exercise/kjoremiljoProtokoll.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  byggOppsett,
  finnPakker,
  MAKS_FIL_TEGN,
  MAKS_FILER,
  MAKS_KODE_TEGN,
  MAKS_NETTSVAR,
  UTSKRIFTSGRENSE_TEGN,
  validerUt,
} from "../src/components/code-exercise/kjoremiljoProtokoll.ts";

const OPPGAVE = { id: "t", tittel: "T", oppgave: "", startkode: "", tester: [], hint: [], losning: "" };

test("før oppsettet godtas bare klar og lastefeil, uten token", () => {
  assert.deepEqual(validerUt({ type: "klar", token: null }, null), { type: "klar" });
  assert.deepEqual(validerUt({ type: "lastefeil", melding: "nett" }, null), { type: "lastefeil", melding: "nett" });
  assert.equal(validerUt({ type: "resultat", utskrift: "", feil: null, tester: [] }, null), null);
  assert.equal(validerUt({ type: "oppsett-klar" }, null), null);
});

test("etter oppsettet må hver melding bære riktig token", () => {
  const token = "abc123";
  assert.equal(validerUt({ type: "oppsett-klar", token }, token)?.type, "oppsett-klar");
  assert.equal(validerUt({ type: "oppsett-klar" }, token), null, "uten token");
  assert.equal(validerUt({ type: "oppsett-klar", token: "feil" }, token), null, "feil token");
  assert.equal(validerUt({ type: "klar", token: null }, token), null, "klar kan ikke gjenbrukes");
});

test("ukjente typer og ugyldige verdier avvises", () => {
  assert.equal(validerUt(null, null), null);
  assert.equal(validerUt("resultat", null), null);
  assert.equal(validerUt({ type: "eval", token: "t" }, "t"), null);
});

test("resultat får feil- og testfelt med faste typer og lengder", () => {
  const token = "t";
  const u = validerUt({
    type: "resultat",
    token,
    utskrift: "x".repeat(10_000),
    feil: { type: "NameError", melding: "y".repeat(1000), linje: 3 },
    tester: [{ kall: "f()", forventet: "1", fikk: "2", ok: true, feil: null }, "søppel", null],
  }, token);
  assert.equal(u.type, "resultat");
  assert.equal(u.utskrift.length, UTSKRIFTSGRENSE_TEGN);
  assert.equal(u.feil.melding.length, 400);
  assert.equal(u.feil.linje, 3);
  assert.equal(u.tester.length, 1, "ugyldige testrader fjernes");
  assert.equal(u.tester[0].ok, true);
});

test("ok er bare sann når iframen sender true", () => {
  const u = validerUt({ type: "resultat", token: "t", utskrift: "", feil: null, tester: [{ kall: "f()", ok: "ja" }] }, "t");
  assert.equal(u.tester[0].ok, false);
});

test("byggOppsett avviser for lang kode, for mange filer og ugyldige filnavn", () => {
  assert.throws(() => byggOppsett(OPPGAVE, "x".repeat(MAKS_KODE_TEGN + 1)), /for lang/);
  const mangeFiler = Object.fromEntries(Array.from({ length: MAKS_FILER + 1 }, (_, i) => [`f${i}.txt`, ""]));
  assert.throws(() => byggOppsett({ ...OPPGAVE, filer: mangeFiler }, ""), /for mange filer/);
  assert.throws(() => byggOppsett({ ...OPPGAVE, filer: { "../hemmelig.txt": "" } }, ""), /Ugyldig filnavn/);
  assert.throws(() => byggOppsett({ ...OPPGAVE, filer: { "a/b.txt": "" } }, ""), /Ugyldig filnavn/);
  assert.throws(() => byggOppsett({ ...OPPGAVE, filer: { "stor.txt": "x".repeat(MAKS_FIL_TEGN + 1) } }, ""), /for stor/);
});

test("byggOppsett avviser for mange nettadresser og input-verdier", () => {
  const mange = Object.fromEntries(Array.from({ length: MAKS_NETTSVAR + 1 }, (_, i) => [`https://x/${i}`, { tekst: "" }]));
  assert.throws(() => byggOppsett({ ...OPPGAVE, nettsvar: mange }, ""), /nettadresser/);
  assert.throws(() => byggOppsett({ ...OPPGAVE, inndata: Array(101).fill("a") }, ""), /input-verdier/);
});

test("byggOppsett gjør json-svar om til tekst og lar nettsvar være frivillige", () => {
  const { konfig, pakker } = byggOppsett({ ...OPPGAVE, nettsvar: { "https://a/b": { json: { navn: "Ada" } } } }, "import numpy as np");
  const k = JSON.parse(konfig);
  assert.equal(k.nettsvar["https://a/b"].status, 200);
  assert.equal(k.nettsvar["https://a/b"].tekst, '{"navn":"Ada"}');
  assert.deepEqual(k.filer, {});
  assert.deepEqual(k.inndata, []);
  assert.deepEqual(pakker, ["numpy"]);
});

test("finnPakker laster numpy bare når koden importerer den", () => {
  assert.deepEqual(finnPakker("import numpy as np"), ["numpy"]);
  assert.deepEqual(finnPakker("from numpy import mean"), ["numpy"]);
  assert.deepEqual(finnPakker("x = 1\nprint(x)"), []);
  assert.deepEqual(finnPakker("import numpyish"), [], "ikke et treff på et annet navn");
});
