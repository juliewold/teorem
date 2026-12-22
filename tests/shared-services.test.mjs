// Shared services: stored progress ids, profiles, file uploads and the curriculum configuration.
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import "./fixtures/react-harness.mjs";
import { db } from "./fixtures/memory-supabase.mjs";

const ids = await import("../src/services/progress/resourceProgressId.ts");
const profiles = await import("../src/services/account/profileService.ts");
const storage = await import("../src/services/media/fileStorage.ts");
const { createPdf } = await import("../src/services/media/pdfsService.ts");
const { replaceExamMySolutionPdf } = await import("../src/services/exams/examsService.ts");
const curriculum = await import("../src/services/curriculum/config.ts");

const failure = { message: "Testfeil" };
const file = name => new File(["%PDF"], name, { type: "application/pdf" });
beforeEach(() => db.reset());

test("progress ids are exactly the ones already stored", () => {
  assert.equal(ids.pdfProgressId("tma4240", "7d1f"), "pdf-tma4240-database-7d1f");
  assert.equal(ids.noteProgressId("tma4240", "forventning"), "note-tma4240-database-forventning");
  assert.equal(ids.videoProgressId("tma4240", "dQw4"), "video-tma4240-database-dQw4");
});

test("profile: reads and changes only the user's own row, and an unknown role is never admin", async () => {
  db.tables.profiles = [{ id: "ann", username: "ann", full_name: null, role: "owner" }, { id: "ben", username: "ben", full_name: "Ben", role: "admin" }];
  assert.equal(await profiles.getUserRole("ann"), "user");
  assert.equal(await profiles.getUserRole("ben"), "admin");
  assert.deepEqual(await profiles.getProfile("ann"), { username: "ann", fullName: "" });
  await profiles.updateProfile("ann", { username: "ann2", fullName: "Ann" });
  assert.equal(await profiles.getUsername("ann"), "ann2");
  assert.equal(db.tables.profiles[1].username, "ben");
  db.intercept = async () => failure;
  await assert.rejects(profiles.getUserRole("ben"));
});

test("file names are safe in a storage path", () => {
  assert.equal(storage.safeFileName("Løsning Vår é (1).PDF"), "lsning-var-e-1.pdf");
});

test("pdf: the file is removed again when it cannot be registered", async () => {
  const pdf = { subjectId: "s", topicId: "t", subtopicId: "", title: "T", category: "c", file: file("A b.pdf") };
  await createPdf(pdf);
  assert.equal(db.files.size, 1);
  assert.match([...db.files][0], /^pdfs\/s\/c\/\d+-a-b\.pdf$/);
  assert.equal(`pdfs/${db.tables.pdfs[0].file_path}`, [...db.files][0]);
  db.reset();
  db.intercept = async ({ op }) => op === "insert" ? failure : undefined;
  await assert.rejects(createPdf(pdf), error => error === failure);
  assert.equal(db.files.size, 0);
});

test("exam: a failed save removes only the new upload and reports the first error", async () => {
  const originalError = console.error;
  console.error = () => {};
  try {
    db.files.add("pdfs/old.pdf");
    db.intercept = async ({ op }) => op === "update" ? failure : undefined;
    const exam = { id: "e", subjectId: "s", year: 2025, semester: "Vår" };
    await assert.rejects(replaceExamMySolutionPdf(exam, file("x.pdf")), error => error === failure);
    assert.deepEqual([...db.files], ["pdfs/old.pdf"]);
    db.intercept = async ({ op }) => op === "update" ? failure : op === "remove" ? { message: "Annen feil" } : undefined;
    await assert.rejects(replaceExamMySolutionPdf(exam, file("x.pdf")), error => error === failure);
  } finally { console.error = originalError; }
});

test("curriculum: comes from the subject module, and other subjects have none", async () => {
  assert.equal(curriculum.hasCurriculumConfig("tdt4120"), true);
  assert.equal((await curriculum.loadCurriculumConfig("tdt4120")).subjectId, "tdt4120");
  for (const id of ["tma4240", "constructor", "unknown"]) {
    assert.equal(curriculum.hasCurriculumConfig(id), false);
    assert.equal(await curriculum.loadCurriculumConfig(id), undefined);
  }
});
