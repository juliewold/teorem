import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import { inactiveTdt4120CardIds } from "../src/data/flashcards/tdt4120StudyPlan.ts";
import {
  loadInactiveFlashcardIds,
  SUBJECT_CONFIG,
  subjectConfig,
} from "../src/services/subjects/subjectConfig.ts";

const root = fileURLToPath(new URL("..", import.meta.url));

test("TDT4120 keeps its lecture, drill, learning aid and filter settings", async () => {
  const settings = subjectConfig("tdt4120");
  assert.equal(settings.staticLectures, true);
  assert.equal(settings.lectureModule, true);
  assert.equal(settings.lectureApp, "tdt4120");
  assert.equal(settings.drillFlashcards, true);
  assert.equal(settings.hideEmptyTopics, true);
  assert.deepEqual(settings.learningAids, { slugPrefix: "runtime-" });
  assert.equal(settings.algorithmBankSegment, "alg");
  assert.equal(typeof settings.inactiveFlashcards, "function");
  assert.equal(await loadInactiveFlashcardIds("tdt4120"), inactiveTdt4120CardIds);
});

test("TDT4160 has a lecture module of its own, but no static lectures or TDT4120 features", () => {
  const settings = subjectConfig("tdt4160");
  assert.equal(settings.lectureModule, true);
  assert.equal(settings.lectureApp, "tdt4160");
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

test("the practice flag matches the courses that have questions in src/data/practiceQuestions", () => {
  const dir = join(root, "src/data/practiceQuestions");
  const found = new Set();
  for (const file of sourceFiles(dir)) {
    for (const match of readFileSync(file, "utf8").matchAll(/subjectId:\s*"([a-z0-9]+)"/g)) found.add(match[1]);
  }
  const flagged = new Set(Object.entries(SUBJECT_CONFIG).filter(([, settings]) => settings.practiceQuestions === true).map(([id]) => id));
  assert.deepEqual([...flagged].sort(), [...found].sort());
});

test("the subject configuration does not import course content", () => {
  const source = readFileSync(join(root, "src/services/subjects/subjectConfig.ts"), "utf8");
  // Static imports of data modules would load course content for every page. Dynamic imports load on demand.
  assert.doesNotMatch(source, /^import\s[^;]*from\s+["'][^"']*\/data\//m);
});

test("every configured course has an explicit lecture app only when it has a lecture module", () => {
  for (const [id, settings] of Object.entries(SUBJECT_CONFIG)) {
    if (settings.lectureApp !== undefined) {
      assert.equal(settings.lectureModule, true, `${id} names a lecture app without a lecture module`);
    }
  }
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
    .filter((file) => !file.startsWith(join(root, "src/data")) && !exempt.has(file))
    .filter((file) => pattern.test(readFileSync(file, "utf8")))
    .map((file) => relative(root, file));
  assert.deepEqual(offenders, []);
});
