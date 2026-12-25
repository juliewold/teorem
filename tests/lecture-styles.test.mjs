// Stylesheets of the lecture pages. A lecture page that loses its stylesheet still renders its text, so the other
// lecture tests do not notice. These tests catch a stylesheet that nothing imports, and a course whose pages do not
// load their own stylesheet before they are shown.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import "./fixtures/react-harness.mjs";

const src = fileURLToPath(new URL("../src/", import.meta.url));

function files(dir, keep) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path, keep);
    return keep(path) ? [path] : [];
  });
}

// Every stylesheet that lies in a lecture folder: the subjects' lectures and the shared lecture components.
const lectureStyles = [
  ...files(join(src, "subjects"), path => path.endsWith(".css") && /\/lectures\//.test(path)),
  ...files(join(src, "components", "lecture"), path => path.endsWith(".css")),
];

const sourceFiles = files(src, path => /\.(ts|tsx|mjs|js)$/.test(path)).map(path => [path, readFileSync(path, "utf8")]);

test("every lecture stylesheet is imported by some source file", () => {
  const unused = lectureStyles.filter(css => {
    const name = basename(css).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const imported = new RegExp(`\\b(?:import|from)\\s*\\(?\\s*["'](?:[^"'\\n]*/)?${name}["']`);
    return !sourceFiles.some(([, text]) => imported.test(text));
  });
  assert.deepEqual(unused.map(css => css.replace(src, "src/")), [], "a lecture stylesheet that nothing loads is not shown on the page");
});

test("the ITGK course gives its lecture pages their stylesheet", () => {
  const subject = readFileSync(join(src, "subjects", "tdt4109", "subject.ts"), "utf8");
  assert.match(subject, /styles:\s*\(\)\s*=>\s*import\(\s*["']\.\/lectures\/tdt4109\.css["']\s*\)/);
});

test("the lecture pages wait for their stylesheet before they are shown", async () => {
  const { lectureCourse } = await import("../src/services/subjects/lectureCourse.ts");
  let loaded = false;
  const course = lectureCourse({
    subjectId: "tdt4109",
    lectures: [{ key: "f1", heading: "Forelesning 1", title: "Tittel", status: "planned" }],
    styles: async () => { loaded = true; },
  });
  const app = await course.app();
  assert.equal(loaded, true, "the stylesheet is loaded with the lecture app");
  assert.equal(typeof app.Page, "function");
});
