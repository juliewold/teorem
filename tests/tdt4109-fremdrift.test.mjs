// Every rebuilt TDT4109 lecture saves progress under its own key. The old course stored progress under f1 to f12 with other
// topics, so the new lectures must not share the lecture key that the progress hook uses.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";

const LEKTURER = new URL("../src/subjects/tdt4109/lectures/", import.meta.url);
const mapper = readdirSync(LEKTURER).filter(navn => /^forelesning-\d+$/.test(navn)).sort();

test("every TDT4109 lecture saves progress under its own key, not the key of the old course", async () => {
  assert.equal(mapper.length, 15, "the course has fifteen lectures");
  const lagringsnokler = [];
  for (const mappe of mapper) {
    const modul = await import(new URL(`${mappe}/index.ts`, LEKTURER));
    const forelesning = Object.values(modul).find(verdi => verdi && typeof verdi === "object" && "key" in verdi);
    assert.ok(forelesning, `${mappe} exports a lecture`);
    assert.equal(forelesning.progressLectureKey, `v2-${forelesning.key}`, `${mappe} has its own progress key`);
    lagringsnokler.push(forelesning.progressLectureKey);
  }
  assert.equal(new Set(lagringsnokler).size, lagringsnokler.length, "no two lectures share a progress key");
});
