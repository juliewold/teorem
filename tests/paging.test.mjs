// Lists must stay complete when they pass the 1000 rows that the database returns per request.
import assert from "node:assert/strict";
import { test } from "node:test";
import "./fixtures/react-harness.mjs";
import { db } from "./fixtures/memory-supabase.mjs";

const { allRows, PAGE_SIZE } = await import("../src/lib/allRows.ts");
const services = {
  progress: await import("../src/services/progress/progressService.ts"),
  cards: await import("../src/services/study/flashcardsService.ts"),
  ratings: await import("../src/services/study/flashcardProgressService.ts"),
  notes: await import("../src/services/notes/notesService.ts"),
  pdfs: await import("../src/services/media/pdfsService.ts"),
  videos: await import("../src/services/media/videosService.ts"),
  concepts: await import("../src/services/concepts/conceptService.ts"),
  favorites: await import("../src/services/favoritesService.ts"),
  calendar: await import("../src/services/calendarService.ts"),
  practice: await import("../src/services/practice/practiceStorage.ts"),
  exams: await import("../src/services/exams/examTaskProgressService.ts"),
  links: await import("../src/services/exams/examTaskNotesService.ts"),
};

const rows = (count, make) => Array.from({ length: count }, (_, index) => ({ id: String(index), user_id: "ann", subject_id: "s", ...make?.(index) }));

test("reads until a page is not full, and never returns part of a list after an error", async () => {
  for (const [count, requests] of [[0, 1], [PAGE_SIZE - 1, 1], [PAGE_SIZE, 2], [2 * PAGE_SIZE + 5, 3]]) {
    let calls = 0;
    const all = rows(count);
    const result = await allRows(async (from, to) => { calls += 1; return { data: all.slice(from, to + 1), error: null }; });
    assert.deepEqual([result.length, calls], [count, requests]);
  }
  const error = new Error("offline");
  await assert.rejects(allRows(async from => from ? { data: null, error } : { data: rows(PAGE_SIZE), error: null }), error);
});

const cases = [
  ["progress", { item_id: "x", item_type: "resource" }, () => services.progress.getAllProgress("ann")],
  ["favorites", {}, () => services.favorites.getFavorites("ann")],
  ["flashcards", {}, () => services.cards.getFlashcardsBySubject("s")],
  ["flashcards", {}, () => services.cards.getAllFlashcards()],
  ["notes", {}, () => services.notes.getNoteMetadataBySubject("s")],
  ["notes", {}, () => services.notes.getNotesBySubject("s")],
  ["notes", {}, () => services.notes.getAllSearchNotes()],
  ["pdfs", {}, () => services.pdfs.getPdfsBySubject("s")],
  ["pdfs", {}, () => services.pdfs.getAllPdfs()],
  ["concepts", {}, () => services.concepts.getConceptsFromDatabase()],
  ["calendar_events", {}, () => services.calendar.getCalendarEvents()],
  ["exam_task_notes", {}, () => services.links.getExamTaskNoteLinks()],
];
for (const [index, [table, extra, read]] of cases.entries()) {
  test(`${table} (${index + 1}): row 1001 and later are included once`, async () => {
    db.reset({ [table]: rows(2100, () => extra) });
    assert.equal((await read()).length, 2100);
    assert.equal(db.log.length, 3);
  });
}

test("ratings, folder counts, exam progress and practice history are complete too", async () => {
  db.reset({
    flashcard_progress: rows(1500, index => ({ flashcard_id: String(index), level: "green" })),
    notes: rows(1500, () => ({ folder_id: "f" })),
    exam_task_progress: rows(1500, index => ({ exam_id: "e", task_label: String(index), completed: true })),
    practice_sessions: rows(1500, () => ({ completed_at: "2026-01-01T10:00:00Z", answers: [] })),
  });
  db.user = { id: "ann" };
  assert.equal((await services.ratings.getFlashcardProgress()).size, 1500);
  assert.deepEqual(await services.notes.getNoteCountsByFolder("s"), { f: 1500 });
  assert.equal((await services.exams.getProgressForExams(["e"])).e.length, 1500);
  await services.practice.loadPracticeSessions("ann");
  assert.equal(services.practice.getPracticeSessionsForSubject("s").length, 1500);
});
