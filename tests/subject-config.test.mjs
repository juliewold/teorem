import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import { inactiveTdt4120CardIds } from "../src/subjects/tdt4120/flashcards/tdt4120StudyPlan.ts";
import {
  loadInactiveFlashcardIds,
  subjectConfig,
} from "../src/services/subjects/subjectConfig.ts";
import { subjects } from "../src/subjects/registry.ts";
import { subjectModules } from "../src/subjects/modules.ts";

const root = fileURLToPath(new URL("..", import.meta.url));

test("TDT4120 keeps its lecture, drill, learning aid and filter settings", async () => {
  const settings = subjectConfig("tdt4120");
  assert.equal(settings.staticLectures, true);
  assert.equal(settings.drillFlashcards, true);
  assert.equal(settings.hideEmptyTopics, true);
  assert.deepEqual(settings.learningAids, { slugPrefix: "runtime-" });
  assert.equal(settings.algorithmBankSegment, "alg");
  assert.equal(typeof settings.inactiveFlashcards, "function");
  assert.equal(await loadInactiveFlashcardIds("tdt4120"), inactiveTdt4120CardIds);
});

test("TDT4160 has no static lectures or TDT4120 features in its configuration", () => {
  const settings = subjectConfig("tdt4160");
  assert.notEqual(settings.staticLectures, true);
  assert.equal(settings.inactiveFlashcards, undefined);
  assert.equal(settings.drillFlashcards, undefined);
  assert.equal(settings.algorithmBankSegment, undefined);
});

test("TMA4412 practice topic groups are kept in the configuration", () => {
  const groups = subjectConfig("tma4412").practiceTopicGroups;
  assert.equal(groups.length, 6);
  assert.equal(groups[0].title, "📘 Mengder og logikk");
  assert.equal(groups.reduce((count, group) => count + group.topics.length, 0), 22);
});

test("unknown courses get no settings, including inherited object names", () => {
  for (const id of ["tma4240", "it1901", "", "constructor", "__proto__", "toString"]) {
    assert.deepEqual(subjectConfig(id), {}, id);
  }
  assert.deepEqual(subjectConfig(undefined), {});
});

test("the configuration no longer names a default course for lecture progress", async () => {
  const exports = await import("../src/services/subjects/subjectConfig.ts");
  assert.equal("DEFAULT_LECTURE_SUBJECT_ID" in exports, false);
});

test("inactive flashcards are only loaded for courses that name them", async () => {
  for (const id of ["tdt4160", "tma4412", "it1901", "", "constructor"]) {
    assert.equal(await loadInactiveFlashcardIds(id), undefined, id);
  }
});

test("the practice flag matches the courses that have questions in src/subjects/<id>/practice", () => {
  const dir = join(root, "src/subjects");
  const found = new Set();
  for (const file of sourceFiles(dir).filter((path) => /\/practice\//.test(path))) {
    for (const match of readFileSync(file, "utf8").matchAll(/subjectId:\s*"([a-z0-9]+)"/g)) found.add(match[1]);
  }
  const flagged = new Set(Object.keys(subjectModules).filter((id) => subjectConfig(id).practiceQuestions === true));
  assert.deepEqual([...flagged].sort(), [...found].sort());
});

test("the registry and the subject settings do not import course content statically", () => {
  // Static imports of data modules would load course content for every page. Dynamic imports load on demand.
  const files = [
    join(root, "src/subjects/registry.ts"),
    join(root, "src/subjects/types.ts"),
    join(root, "src/services/subjects/subjectConfig.ts"),
    ...sourceFiles(join(root, "src/subjects")).filter((file) => file.endsWith("/subject.ts")),
  ];
  for (const file of files) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /^import\s(?!type\s)[^;]*from\s+["'][^"']*\/data\//m, relative(root, file));
  }
});

test("the registry lists every course that has a subject module, and the lecture flag matches the module", () => {
  const ids = new Set(subjects.map((subject) => subject.id));
  for (const id of Object.keys(subjectModules)) assert.ok(ids.has(id), `${id} is in the registry`);
  const withLectures = Object.keys(subjectModules).filter((id) => subjectModules[id].lectures !== undefined).sort();
  const configured = Object.keys(subjectModules).filter((id) => subjectConfig(id).lectureModule === true).sort();
  assert.deepEqual(configured, withLectures);
});

// Courses whose module is included only with a build flag (see src/subjects/modules.ts). They are left out of the registry
// in production builds, so their folder is not expected there.
const FLAG_GATED_COURSES = new Set(["tdt4100"]);

test("a course has lectureModule in its configuration exactly when it has a src/subjects/<id>/lectures folder", () => {
  const folders = readdirSync(join(root, "src/subjects"))
    .filter((name) => existsSync(join(root, "src/subjects", name, "lectures")) && !FLAG_GATED_COURSES.has(name))
    .sort();
  const configured = Object.keys(subjectModules)
    .filter((id) => subjectConfig(id).lectureModule === true)
    .sort();
  assert.deepEqual(configured, folders);
});

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

test("course-specific checks live in the subject configuration, not in components or services", () => {
  // Course data modules and the configuration itself may name courses. Everything else must read the configuration.
  const exempt = new Set([
    join(root, "src/services/subjects/subjectConfig.ts"),
  ]);
  const pattern = /(subjectId|subject_id)\s*(===|!==|=)\s*["'](tdt|tma|it)\d+["']/;
  const offenders = sourceFiles(join(root, "src"))
    .filter((file) => !file.startsWith(join(root, "src/data")) && !file.startsWith(join(root, "src/subjects")) && !exempt.has(file))
    .filter((file) => pattern.test(readFileSync(file, "utf8")))
    .map((file) => relative(root, file));
  assert.deepEqual(offenders, []);
});

test("every lesson file is listed in its subject module, and every listed lesson has a file", () => {
  const subjectsDir = join(root, "src/subjects");
  for (const id of Object.keys(subjectModules)) {
    const folder = join(subjectsDir, id, "lessons");
    const files = existsSync(folder)
      ? readdirSync(folder).filter((name) => name.endsWith(".ts")).map((name) => name.slice(0, -3)).sort()
      : [];
    const listed = Object.keys(subjectModules[id].lessons ?? {}).sort();
    assert.deepEqual(listed, files, `lessons of ${id}`);
  }
  for (const id of readdirSync(subjectsDir).filter((name) => existsSync(join(subjectsDir, name, "lessons")))) {
    assert.ok(subjectModules[id]?.lessons, `${id} has lesson files and lists them in its subject module`);
  }
});

test("the registry lists course metadata only; settings and loaders live in the subject modules", () => {
  const metadata = new Set(["id", "code", "name", "description", "seoTitle", "seoDescription", "year", "color", "icon"]);
  for (const subject of subjects) {
    for (const key of Object.keys(subject)) assert.ok(metadata.has(key), `${subject.id} lists ${key} in the registry`);
  }
});
