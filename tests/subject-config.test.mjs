import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import { inactiveTdt4120Filter } from "../src/data/flashcards/tdt4120StudyPlan.ts";
import {
  DEFAULT_LECTURE_SUBJECT_ID,
  SUBJECT_CONFIG,
  subjectConfig,
} from "../src/services/subjects/subjectConfig.ts";

const root = fileURLToPath(new URL("..", import.meta.url));

test("TDT4120 keeps its lecture, drill, learning aid and filter settings", () => {
  const settings = subjectConfig("tdt4120");
  assert.equal(settings.staticLectures, true);
  assert.equal(settings.lectureModule, true);
  assert.equal(settings.lectureApp, "tdt4120");
  assert.equal(settings.drillFlashcards, true);
  assert.equal(settings.hideEmptyTopics, true);
  assert.deepEqual(settings.learningAids, { slugPrefix: "runtime-" });
  assert.equal(settings.algorithmBankSegment, "alg");
  assert.equal(settings.inactiveFlashcardFilter, inactiveTdt4120Filter);
});

test("TDT4160 has a lecture module of its own, but no static lectures or TDT4120 features", () => {
  const settings = subjectConfig("tdt4160");
  assert.equal(settings.lectureModule, true);
  assert.equal(settings.lectureApp, "tdt4160");
  assert.notEqual(settings.staticLectures, true);
  assert.equal(settings.inactiveFlashcardFilter, undefined);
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

test("the default lecture progress subject is TDT4120", () => {
  assert.equal(DEFAULT_LECTURE_SUBJECT_ID, "tdt4120");
  assert.equal(subjectConfig(DEFAULT_LECTURE_SUBJECT_ID).lectureModule, true);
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
