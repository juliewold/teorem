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
