// A lecture defines its title and status in its own folder (index.ts). That file loads no components, because the subject
// page loads the lecture list through lectureIndex.ts. course.ts lists the lectures, and lectureIndex.ts reads them from there.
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

test("theme IDs in a lecture are unique", () => {
  for (const name of definedFolders) {
    const ids = [...read(join(name, "temaer.ts")).matchAll(/\{ id: (\d+)/g)].map(([, id]) => id);
    assert.ok(ids.length > 0, name);
    assert.equal(new Set(ids).size, ids.length, `${name} has repeated theme IDs`);
  }
});
