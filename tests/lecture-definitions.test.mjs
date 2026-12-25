// A lecture defines itself in its own folder: index.ts holds the metadata (no components), content.tsx the components,
// loaded when the page opens. course.ts lists the lectures, and lectureIndex.ts reads them from there.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = new URL("..", import.meta.url).pathname;
const lectures = "src/subjects/tdt4109/lectures";
const read = name => readFileSync(join(root, lectures, name), "utf8");

const definedFolders = readdirSync(join(root, lectures), { withFileTypes: true })
  .filter(entry => entry.isDirectory() && existsSync(join(root, lectures, entry.name, "index.ts")))
  .filter(entry => /defineLecture\(/.test(read(join(entry.name, "index.ts"))))
  .map(entry => entry.name);

const topicIds = name => [...read(join(name, "index.ts")).matchAll(/\{ id: (\d+)/g)].map(([, id]) => Number(id));

test("every lecture defined in its own folder is listed in course.ts", () => {
  assert.ok(definedFolders.length > 0);
  const course = read("course.ts");
  for (const name of definedFolders) assert.match(course, new RegExp(`from "./${name}/index\\.ts"`), `${name} is not in course.ts`);
});

test("a lecture's index.ts loads no components", () => {
  for (const name of definedFolders) {
    const source = read(join(name, "index.ts"));
    assert.doesNotMatch(source, /from "[^"]*(\.tsx|temaer|oversikt|components\/lesson|components\/lecture\/(?!LectureDefinition))/, name);
  }
});

test("the lecture index reads the defined lectures from course.ts", () => {
  assert.match(read("lectureIndex.ts"), /from "\.\/course\.ts"/);
});

test("topic IDs in a lecture are unique", () => {
  for (const name of definedFolders) {
    const ids = topicIds(name);
    assert.ok(ids.length > 0, name);
    assert.equal(new Set(ids).size, ids.length, `${name} has repeated topic IDs`);
  }
});

test("the content of a lecture has one component for each topic, and no others", () => {
  for (const name of definedFolders) {
    const content = read(join(name, "content.tsx"));
    const keys = [...content.matchAll(/^\s+(\d+): /gm)].map(([, key]) => Number(key));
    assert.deepEqual([...keys].sort((a, b) => a - b), [...topicIds(name)].sort((a, b) => a - b), name);
  }
});
