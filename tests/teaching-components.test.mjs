// The shared teaching components (docs/standarder/undervisningskomponenter.md) and the origin of the exam tasks that use them.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = new URL("..", import.meta.url).pathname;
const read = name => readFileSync(join(root, name), "utf8");
const shared = ["LessonNote", "LessonTable", "LessonFormula", "LessonCalculation", "LessonSteps", "LessonDefinition", "ExamTask"];
const topics = [
  "forelesning-01/lec1-temaer.tsx", "forelesning-01/lec1-insertion-sort.tsx", "forelesning-01/lec1-ov1-steg.tsx",
  "forelesning-02a/lec2a.tsx", "forelesning-02b/lec2b.tsx",
  "forelesning-03/lec3.tsx", "forelesning-03/lec3-rekurrenser.tsx", "forelesning-03/lec3-masterteoremet.tsx",
  "forelesning-04/lec4.tsx", "forelesning-05/lec5.tsx",
  "forelesning-06/lec6.tsx", "forelesning-06/lec6-intro.tsx", "forelesning-06/lec6-tema1.tsx", "forelesning-06/lec6-tema2.tsx",
  "forelesning-06/lec6-tema3.tsx", "forelesning-06/lec6-tema4.tsx", "forelesning-06/lec6-tema5.tsx",
  "forelesning-07/lec7.tsx", "forelesning-07/lec7-figurer.tsx",
  "forelesning-08/lec8.tsx", "forelesning-08/lec8-figurer.tsx", "forelesning-09/lec9.tsx", "forelesning-09/lec9-figurer.tsx",
  "forelesning-10/lec10.tsx", "forelesning-10/lec10-dijkstra.tsx",
  "forelesning-11/lec11.tsx", "forelesning-12/lec12.tsx",
  "forelesning-13/lec13.tsx", "forelesning-14/lec14.tsx",
].map(name => `src/subjects/tdt4120/lectures/${name}`);

test("the shared teaching components take their colours from tokens", () => {
  for (const name of shared) assert.doesNotMatch(read(`src/components/lesson/${name}/${name}.css`), /#[0-9a-f]{3,8}\b|!important/i, name);
});

test("their class names are not used by another stylesheet", () => {
  const css = readdirSync(join(root, "src"), { recursive: true }).filter(name => name.endsWith(".css")).map(name => join("src", name));
  for (const name of shared) {
    const own = `src/components/lesson/${name}/${name}.css`;
    const classes = new Set([...read(own).matchAll(/\.((?:teaching|exam-task)-[a-z-]+)/g)].map(match => match[1]));
    assert.ok(classes.size > 0, name);
    for (const other of css.filter(file => file !== own)) {
      const taken = [...classes].filter(part => new RegExp(`\\.${part}(?![\\w-])`).test(read(other)));
      assert.deepEqual(taken, [], `${other} also styles a class from ${name}`);
    }
  }
});

test("a converted topic is type checked and uses no older box, table or fold", () => {
  for (const file of topics) {
    const source = read(file);
    assert.doesNotMatch(source, /@ts-nocheck|<table|<details|className="(rule|warn|why|card|tab)"/, file);
    assert.doesNotMatch(source, /Huskeregel|Snubletråd/, file);
  }
});

test("every task in a converted topic has an origin", () => {
  const cards = readdirSync(join(root, "src/subjects/tdt4120/exams")).map(name => read(`src/subjects/tdt4120/exams/${name}`)).join("\n");
  // The cards for exercise 11, 12 and 13 are made by one function each, which sets the origin.
  assert.match(cards, /id: "ov13-" \+ oppg, origin: \{ kind: "exercise" \}/);
  for (const lecture of [11, 12]) assert.match(cards, new RegExp(`id, origin: \\{ kind: "exercise" \\}, lecture: ${lecture},`));
  const ids = topics.flatMap(file => [...read(file).matchAll(/<ExamSection ids=\{\[([^\]]+)\]/g)].flatMap(match => match[1].match(/"[^"]+"/g)));
  assert.equal(ids.length, 477);
  for (const id of ids) {
    const number = id.match(/^"ov13-(\d+)"$/)?.[1];
    if (number && cards.includes(`  ov(${number}, `)) continue;
    if (/^"o1[12]-/.test(id) && (cards.includes(`  ov(${id}, `) || cards.includes(`  ovFri(${id}, `))) continue;
    const origin = cards.match(new RegExp(`id: ${id}, origin: \\{ kind: "(original|adapted|exercise|own)"(, detail: ")?`));
    assert.ok(origin, `${id} has no origin`);
    if (origin[1] === "adapted") assert.ok(origin[2], `${id} does not say what is changed`);
  }
});
