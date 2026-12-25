// The subject page replaces the lecture overview. These tests check that the pages it links to in the lecture
// modules exist under the addresses it uses, and that the old overview address and back links lead to it.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const read = path => readFile(new URL(`../src/${path}`, import.meta.url), "utf8");

test("the TDT4160 pages linked from the subject page keep their keys", async () => {
  const [forstaFaget, pensum, exams, lectureList, page] = await Promise.all([
    read("subjects/tdt4160/lectures/forsta-faget/forsta-faget.tsx"),
    read("subjects/tdt4160/lectures/pensum/pensumoppsummering.tsx"),
    read("subjects/tdt4160/exams/felles/eksamenssett.ts"),
    read("subjects/tdt4160/lectures/pensum.ts"),
    read("pages/subjects/SubjectPage/SubjectPage.tsx"),
  ]);
  assert.match(forstaFaget, /export const FORSTA_FAGET_KEY = "forsta-faget";/);
  assert.match(lectureList, /path: "forelesninger\/forsta-faget"/);
  assert.match(pensum, /export const PENSUM_KEY = "pensum";/);
  assert.match(exams, /export const EKSAMENSBANK_KEY = "eksamen";/);
  // The exam resource is one feature for every subject, so the lecture module no longer links a separate bank.
  assert.doesNotMatch(page, /path: "forelesninger\/eksamen"/);
  assert.match(page, /path: "forelesninger\/pensum"/);
});

test("every lecture module has the summary page the subject page links to", async () => {
  const forside = await Promise.all(["tdt4120", "tdt4160"].map(id => read(`subjects/${id}/lectures/forside-oppstart.tsx`)));
  for (const source of forside) assert.match(source, /=== (?:"pensum"|PENSUM_KEY)\) (?:page = |return ).*<PensumOppsummering \/>/);
  // TDT4109 gets its summary page from the shared module, through the pages of its lecture list.
  assert.match(await read("subjects/tdt4109/lectures/lectureList.ts"), /pensum: \(\) => import\("\.\/pensum\/pensumoppsummering\.tsx"\)/);
  assert.match(await read("subjects/tdt4109/lectures/pensum/pensumoppsummering.tsx"), /export const PENSUM_KEY = "pensum";/);
});

test("the old lecture overview address leads to the subject page", async () => {
  const source = await read("pages/subjects/ForelesningerPage/ForelesningerPage.tsx");
  assert.match(source, /if \(!segment\) return <Navigate to=\{`\/fag\/\$\{subjectId\}\$\{search\}`\} replace \/>;/);
  assert.match(source, /if \(!available \|\| !subjectId\) return <Navigate to=\{`\/fag\/\$\{subjectId\}`\} replace \/>;/);
});

test("lecture pages and pages in the lecture module go back to the subject page", async () => {
  const [tdt4120, tdt4160, parent] = await Promise.all([
    read("subjects/tdt4120/lectures/forside-oppstart.tsx"),
    read("subjects/tdt4160/lectures/forside-oppstart.tsx"),
    read("services/subjects/subjectParent.ts"),
  ]);
  for (const source of [tdt4120, tdt4160]) {
    assert.match(source, /subjectHref=\{SUBJECT_HREF\}/);
    assert.doesNotMatch(source, /backLabel="Alle forelesninger"/);
  }
  assert.doesNotMatch(parent, /Forelesningsoversikt/);
});
