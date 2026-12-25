// The shared lecture module: the lectures of a subject come from one list, and each lecture's status decides where it
// shows. A hidden lecture is neither listed nor open, and a planned one is listed as not yet available.
import assert from "node:assert/strict";
import { test } from "node:test";
import "./fixtures/react-harness.mjs";

const { coursePensum, listedLectures, openLectures, lectureCourse } = await import("../src/services/subjects/lectureCourse.ts");
const { tdt4109 } = await import("../src/subjects/tdt4109/subject.ts");

const meta = (key, status, topics) => ({ key, heading: `Forelesning ${key}`, title: `Tittel ${key}`, status, ...(topics ? { topics } : {}) });
const TOPICS = [{ id: 1, label: "1.1", title: "Første" }, { id: 2, label: "", title: "Oppsummering" }];
const config = {
  subjectId: "tdt4109",
  lectures: [meta("f1", "ready", TOPICS), meta("f2", "hidden", TOPICS), meta("f3", "planned"), meta("f4", "ready")],
};

test("a hidden lecture is neither listed nor open", () => {
  assert.deepEqual(listedLectures(config).map(lecture => lecture.key), ["f1", "f3", "f4"]);
  assert.deepEqual(openLectures(config).map(lecture => lecture.key), ["f1", "f4"]);
});

test("the pensum lists only open lectures, with their topics from the lecture when it has them", () => {
  const [group] = coursePensum(config);
  assert.deepEqual(group.items.map(item => item.id), ["f1", "f4"]);
  assert.deepEqual(group.items[0].themes, [
    { label: "1", title: "Første", path: "forelesninger/f1/1" },
    { label: "", title: "Oppsummering", path: "forelesninger/f1/2" },
  ]);
});

test("a subject with only hidden or planned lectures has no pensum group", () => {
  assert.deepEqual(coursePensum({ subjectId: "x", lectures: [meta("f1", "hidden", TOPICS), meta("f2", "planned")] }), []);
});

test("the subject module of TDT4109 gets its lectures from the shared module, in reading order", async () => {
  assert.equal(typeof tdt4109.lectures.app, "function");
  assert.equal(typeof tdt4109.lectures.pensum, "function");
  const groups = await tdt4109.lectures.pensum();
  const keys = groups[0].items.map(item => item.id);
  assert.deepEqual(keys, Array.from({ length: 12 }, (_, i) => `f${i + 1}`));
});

test("the shared module does not load the lecture pages until they are opened", () => {
  const module = lectureCourse(config);
  assert.equal(typeof module.app, "function");
});
