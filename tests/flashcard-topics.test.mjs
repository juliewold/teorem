import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { activeTdt4120CardIds, tdt4120StudyInfo } from "../src/data/flashcards/tdt4120StudyPlan.ts";
import { COURSE_LECTURES } from "../src/data/tdt4120-forelesninger/lectureIndex.ts";
import { compareCurriculumOrder, withTopics } from "../src/services/study/flashcardTopics.ts";

const topics = COURSE_LECTURES.map(({ no, title }, sortOrder) => ({ id: `topic-${no}`, name: title, sortOrder }));
// A card as the flashcard service returns it: the study plan entry is attached by the subject's loader.
const card = (id, link = {}, study = undefined) => ({ id, topicId: "", topicName: "", createdAt: "2026-12-08", study, ...link });
const seeded = (id) => card(id, {}, tdt4120StudyInfo.get(id));
const link = (no) => {
  const topic = topics.find(({ id }) => id === `topic-${no}`);
  return { topicId: topic.id, topicName: topic.name, topicOrder: topic.sortOrder };
};

test("every seeded card without a database link still gets the tema of its lecture", () => {
  const resolved = withTopics(activeTdt4120CardIds.map(seeded), topics);
  for (const { id, topicId } of resolved) {
    assert.equal(topicId, `topic-${tdt4120StudyInfo.get(id).lecture}`);
  }
});

test("a database link wins over the lecture list, also for cards made in admin", () => {
  const moved = card(activeTdt4120CardIds[0], link("14"), tdt4120StudyInfo.get(activeTdt4120CardIds[0]));
  const created = card("made-in-admin", link("11"));
  assert.deepEqual(withTopics([moved, created], topics), [moved, created]);
});

test("a card without any link or study plan entry is left as it is", () => {
  const unknown = card("unknown");
  assert.deepEqual(withTopics([unknown], topics), [unknown]);
});

test("curriculum order places a new admin card at the end of its own tema", () => {
  const first = activeTdt4120CardIds.find((id) => tdt4120StudyInfo.get(id).lecture === "1");
  const last = activeTdt4120CardIds.find((id) => tdt4120StudyInfo.get(id).lecture === "14");
  const sorted = withTopics([seeded(last), card("made-in-admin", link("1")), seeded(first)], topics)
    .sort(compareCurriculumOrder);
  assert.deepEqual(sorted.map(({ id }) => id), [first, "made-in-admin", last]);
});

test("curriculum order of the seeded cards is unchanged", () => {
  const cards = withTopics(activeTdt4120CardIds.map(seeded), topics).reverse();
  assert.deepEqual(cards.sort(compareCurriculumOrder).map(({ id }) => id), activeTdt4120CardIds);
});

test("the shared flashcard topic code imports no course data; the subject's loader supplies the study plan", () => {
  const source = readFileSync("src/services/study/flashcardTopics.ts", "utf8");
  assert.doesNotMatch(source, /from "[./]*data\//, "no course data import");
  const config = readFileSync("src/services/subjects/subjectConfig.ts", "utf8");
  assert.match(config, /flashcardStudy: \(\) => import\("\.\.\/\.\.\/data\/flashcards\/tdt4120StudyPlan\.ts"\)\.then\(module => module\.tdt4120StudyInfo\)/);
});

test("the link migration only fills empty links and keeps every card in its lecture", () => {
  const sql = readFileSync("database/migrations/20261208_tdt4120_flashcard_subtopic_links.sql", "utf8");
  const rows = [...sql.matchAll(/\('([0-9a-f-]{36})'::uuid, '([^']+)', '([^']+)'\)/g)];
  assert.equal(rows.length, 210);
  assert.equal(new Set(rows.map((row) => row[1])).size, rows.length);
  for (const [, id, topic] of rows) {
    const lecture = tdt4120StudyInfo.get(id)?.lecture;
    assert.equal(COURSE_LECTURES.find(({ no }) => no === lecture)?.title, topic, id);
  }
  assert.deepEqual(sql.match(/^(UPDATE|DELETE|ALTER|DROP).*\n?SET [^\n]*/gm), ["UPDATE public.flashcards f\nSET subtopic_id = s.id"]);
  assert.match(sql, /f\.subtopic_id IS NULL/);
});
