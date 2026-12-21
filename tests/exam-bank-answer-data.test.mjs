// Fasit og løsningsforslag for eksamensbanken ligger på serveren (database/migrations/20261225_*).
// Kortfilene i eksamensbanken skal bare ha oppgavetekst og alternativer, ikke fasit.
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";

const dir = "src/data/tdt4120-forelesninger/eksamen";
const files = (await readdir(dir)).filter((name) => /\.tsx?$/.test(name)).map((name) => join(dir, name));

test("exam bank card files carry no correct-option flags", async () => {
  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /\bok:\s*(true|false)\b/, `${file} has an ok flag`);
  }
});

test("exam bank card files carry no solution fields", async () => {
  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /^\s*(steps|thinking|traps|vis|fig):/m, `${file} has a solution field`);
    assert.doesNotMatch(source, /^\s*answer:\s*"/m, `${file} has a solution answer`);
  }
});

test("the client grades and loads solutions only through the server functions", async () => {
  const components = await readFile("src/data/tdt4120-forelesninger/shared/felles-komponenter.tsx", "utf8");
  assert.doesNotMatch(components, /\.ok\b/);
  assert.match(components, /checkBankAnswer/);
  assert.match(components, /BankSolution/);
});

test("solutions are not cached in the client, so the server lock applies to every view", async () => {
  const server = await readFile("src/data/tdt4120-forelesninger/eksamen/examBankServer.ts", "utf8");
  assert.doesNotMatch(server, /new Map\b/, "examBankServer keeps a client-side cache");
});

test("exam card state is keyed by card and signed-in user", async () => {
  const components = await readFile("src/data/tdt4120-forelesninger/shared/felles-komponenter.tsx", "utf8");
  assert.match(components, /useExamCardKey\(props\.card\)/);
  assert.match(components, /key=\{key\}/);
});

test("notes on exam bank cards do not state the answer, so the answer is only released by the server", async () => {
  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /note: "[^"\n]*(Fasit:|Løsningsforslaget:)/, `${file} has a note that states the answer`);
  }
});

test("data export includes every personal exam table", async () => {
  const source = await readFile("src/services/account/accountDataExportService.ts", "utf8");
  for (const table of ["exam_bank_progress", "exam_task_progress", "exam_attempts", "exam_attempt_tasks", "exam_attempt_answers"]) {
    assert.match(source, new RegExp(`["']${table}["']`), `export misses ${table}`);
  }
});
