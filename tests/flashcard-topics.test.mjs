import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { activeTdt4120CardIds, runtimeStudyMetadata } from "../src/data/flashcards/tdt4120StudyPlan.ts";
import { COURSE_LECTURES } from "../src/data/tdt4120-forelesninger/lectureIndex.ts";
import { compareCurriculumOrder, withTopics } from "../src/services/study/flashcardTopics.ts";

const topics = COURSE_LECTURES.map(({ no, title }, sortOrder) => ({ id: `topic-${no}`, name: title, sortOrder }));
const card = (id, link = {}) => ({ id, topicId: "", topicName: "", createdAt: "2026-12-08", ...link });
const link = (no) => {
  const topic = topics.find(({ id }) => id === `topic-${no}`);
  return { topicId: topic.id, topicName: topic.name, topicOrder: topic.sortOrder };
};

test("every seeded card without a database link still gets the tema of its lecture", () => {
  const resolved = withTopics(activeTdt4120CardIds.map((id) => card(id)), topics);
  for (const { id, topicId } of resolved) {
    assert.equal(topicId, `topic-${runtimeStudyMetadata.get(id).lecture}`);
  }
});

test("a database link wins over the lecture list, also for cards made in admin", () => {
  const moved = card(activeTdt4120CardIds[0], link("14"));
  const created = card("made-in-admin", link("11"));
  assert.deepEqual(withTopics([moved, created], topics), [moved, created]);
});

test("a card without any link or lecture is left as it is", () => {
  const unknown = card("unknown");
  assert.deepEqual(withTopics([unknown], topics), [unknown]);
});

test("curriculum order places a new admin card at the end of its own tema", () => {
  const first = activeTdt4120CardIds.find((id) => runtimeStudyMetadata.get(id).lecture === "1");
  const last = activeTdt4120CardIds.find((id) => runtimeStudyMetadata.get(id).lecture === "14");
  const sorted = withTopics([card(last), card("made-in-admin", link("1")), card(first)], topics)
    .sort(compareCurriculumOrder);
  assert.deepEqual(sorted.map(({ id }) => id), [first, "made-in-admin", last]);
});

test("curriculum order of the seeded cards is unchanged", () => {
  const cards = withTopics(activeTdt4120CardIds.map((id) => card(id)), topics).reverse();
  assert.deepEqual(cards.sort(compareCurriculumOrder).map(({ id }) => id), activeTdt4120CardIds);
});

test("the link migration only fills empty links and keeps every card in its lecture", () => {
  const sql = readFileSync("database/migrations/20261208_tdt4120_flashcard_subtopic_links.sql", "utf8");
  const rows = [...sql.matchAll(/\('([0-9a-f-]{36})'::uuid, '([^']+)', '([^']+)'\)/g)];
  assert.equal(rows.length, 210);
  assert.equal(new Set(rows.map((row) => row[1])).size, rows.length);
  for (const [, id, topic] of rows) {
    const lecture = runtimeStudyMetadata.get(id)?.lecture;
    assert.equal(COURSE_LECTURES.find(({ no }) => no === lecture)?.title, topic, id);
  }
  assert.deepEqual(sql.match(/^(UPDATE|DELETE|ALTER|DROP).*\n?SET [^\n]*/gm), ["UPDATE public.flashcards f\nSET subtopic_id = s.id"]);
  assert.match(sql, /f\.subtopic_id IS NULL/);
});
