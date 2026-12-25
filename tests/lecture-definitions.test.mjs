// A lecture defines itself in its own folder: index.ts holds the metadata (no components), content.tsx the components,
// loaded when the page opens. lectureList.ts lists the lectures, and the subject module reads them from there.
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

test("every lecture defined in its own folder is listed in lectureList.ts", () => {
  assert.ok(definedFolders.length > 0);
  const list = read("lectureList.ts");
  for (const name of definedFolders) assert.match(list, new RegExp(`from "./${name}/index\\.ts"`), `${name} is not in lectureList.ts`);
});

test("a lecture's index.ts loads no components", () => {
  for (const name of definedFolders) {
    const source = read(join(name, "index.ts"));
    assert.doesNotMatch(source, /from "[^"]*(\.tsx|temaer|oversikt|components\/lesson|components\/lecture\/(?!LectureDefinition))/, name);
  }
});

test("the subject module registers the lectures from lectureList.ts, and nothing else", () => {
  const subject = readFileSync(join(root, "src/subjects/tdt4109/subject.ts"), "utf8");
  assert.match(subject, /import \{ LECTURES, PAGES \} from "\.\/lectures\/lectureList\.ts"/);
  assert.match(subject, /lectureCourse\(\{/);
  assert.match(subject, /subjectId: SUBJECT_ID,/);
  assert.match(subject, /lectures: LECTURES,/);
  assert.match(subject, /pages: PAGES,/);
  assert.match(subject, /styles: \(\) => import\("\.\/lectures\/tdt4109\.css"\),/);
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
