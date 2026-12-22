// The structure of the pensumgjennomganger, as docs/standarder/pensumgjennomgang-standard.md describes it.
// Lesson files are checked as text, because the lesson modules import figure components that Node cannot load.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { LECTURE_OUTLINES } from "../src/data/lectureOutlines.ts";

const subjectsRoot = new URL("../src/subjects/", import.meta.url);
const dataRoot = new URL("../src/data/", import.meta.url);

// Each subject keeps its lessons in src/subjects/<id>/lessons/; subjects without lessons have no such folder.
const lessonFiles = () => readdirSync(subjectsRoot, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && existsSync(new URL(`${entry.name}/lessons/`, subjectsRoot)))
  .flatMap(folder => readdirSync(new URL(`${folder.name}/lessons/`, subjectsRoot))
    .filter(name => name.endsWith(".ts"))
    .map(name => ({ subject: folder.name, unit: name.slice(0, -3), text: readFileSync(new URL(`${folder.name}/lessons/${name}`, subjectsRoot), "utf8") })));

test("every lesson names its subject and unit after its folder and file", () => {
  const files = lessonFiles();
  assert.ok(files.length > 0, "no lesson files found");
  for (const { subject, unit, text } of files) {
    assert.equal(text.match(/subjectId: "([^"]+)"/)?.[1], subject, `subjectId in ${subject}/${unit}.ts`);
    assert.equal(text.match(/unitId: "([^"]+)"/)?.[1], unit, `unitId in ${subject}/${unit}.ts`);
  }
});

test("every lesson has a review date and exports the lesson the loader reads", () => {
  for (const { subject, unit, text } of lessonFiles()) {
    const reviewed = text.match(/reviewed: "([^"]+)"/)?.[1];
    assert.match(reviewed ?? "", /^\d{4}-\d{2}-\d{2}$/, `reviewed date in ${subject}/${unit}.ts`);
    assert.ok(!Number.isNaN(Date.parse(reviewed)), `valid reviewed date in ${subject}/${unit}.ts`);
    assert.match(text, /export const lesson: Lesson\b/, `export lesson in ${subject}/${unit}.ts`);
  }
});

test("every lecture module has lectures with unique, numbered themes", () => {
  for (const [subject, lectures] of Object.entries(LECTURE_OUTLINES)) {
    assert.ok(existsSync(new URL(`${subject}-forelesninger/`, dataRoot)), `lecture module folder for ${subject}`);
    const keys = Object.keys(lectures);
    assert.ok(keys.length > 0, `${subject} has lectures`);
    for (const [lecture, themes] of Object.entries(lectures)) {
      assert.match(lecture, /^[a-z0-9-]+$/i, `lecture key ${subject}/${lecture}`);
      assert.ok(themes.length > 0, `${subject} lecture ${lecture} has themes`);
      const ids = themes.map(theme => theme.id);
      assert.equal(new Set(ids).size, ids.length, `theme ids are unique in ${subject} lecture ${lecture}`);
      for (const theme of themes) {
        assert.match(theme.label, /^\d*$/, `label of theme ${theme.id} in ${subject} lecture ${lecture} is a number or empty`);
        assert.ok(theme.title.trim().length > 0, `title of theme ${theme.id} in ${subject} lecture ${lecture}`);
      }
    }
  }
});
