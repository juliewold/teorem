// Both changes must work with the old and the new database rules, since the app is deployed first.
import assert from "node:assert/strict";
import { test } from "node:test";
import "./fixtures/react-harness.mjs";
import { db } from "./fixtures/memory-supabase.mjs";

const { addSemesterSubject } = await import("../src/services/subjects/semesterSubjectsService.ts");
const { withReadableNotes } = await import("../src/services/study/studyPlanNotesService.ts");
const choice = { id: "1", user_id: "ann", subject_id: "s", custom_code: null, custom_name: null };

test("a new subject choice is saved", async () => {
  db.reset({ semester_subjects: [] });
  assert.equal((await addSemesterSubject("ann", "s")).subjectId, "s");
  assert.equal(db.tables.semester_subjects.length, 1);
});

test("a subject that was added in another tab counts as added", async () => {
  db.reset({ semester_subjects: [choice] });
  db.intercept = async query => query.op === "insert" ? { code: "23505", message: "duplicate key" } : undefined;
  assert.equal((await addSemesterSubject("ann", "s")).id, "1");
  assert.equal(db.tables.semester_subjects.length, 1);
});

test("other errors are still reported", async () => {
  db.reset({ semester_subjects: [choice] });
  db.intercept = async query => query.op === "insert" ? { code: "42501", message: "denied" } : undefined;
  await assert.rejects(addSemesterSubject("ann", "s"), { code: "42501" });
});

test("the study plan shows only notes the reader can open, and keeps other resources", () => {
  const plan = [{ id: "t", resources: [
    { resourceType: "note", resourceId: "n1" }, { resourceType: "note", resourceId: "n2" }, { resourceType: "pdf", resourceId: "p" }] }];
  const ids = notes => withReadableNotes(plan, notes)[0].resources.map(resource => resource.resourceId);
  assert.deepEqual(ids([{ id: "n1" }, { id: "n2" }]), ["n1", "n2", "p"]);
  assert.deepEqual(ids([]), ["p"]);
});
