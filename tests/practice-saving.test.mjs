// Regression tests for saving practice: a failed save is kept, shown and can be tried again, and never crosses accounts.
import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { button, click, gate, h, page, render, unmount, wait } from "./fixtures/react-harness.mjs";
import { db } from "./fixtures/memory-supabase.mjs";

const storage = await import("../src/services/practice/practiceStorage.ts");
const active = await import("../src/services/practice/practiceActiveSession.ts");
const queue = await import("../src/services/practice/practiceWriteQueue.ts");
const { PracticeSaveStatus } = await import("../src/pages/study/PracticePage/PracticeSaveStatus.tsx");

const failure = { message: "Testfeil" };
const session = (id, subjectId = "tdt4120") => ({
  id, subjectId, startedAt: "2026-01-01T10:00:00Z", completedAt: `2026-01-01T1${id.length}:00:00Z`,
  totalQuestions: 1, correctAnswers: 1, answers: [],
});
const unfinished = (subjectId = "tdt4120", currentQuestionIndex = 0) => ({ subjectId, currentQuestionIndex, questionIds: ["q"], answers: [] });
const row = (user_id, id) => ({ user_id, id, subject_id: "tdt4120", started_at: "", completed_at: "", total_questions: 1, correct_answers: 0, answers: [] });
const ids = () => storage.getPracticeSessionsForSubject("tdt4120").map(item => item.id).sort();
const storedIds = (user = "ann") => db.tables.practice_sessions.filter(item => item.user_id === user).map(item => item.id).sort();
const load = async (user) => { await storage.loadPracticeSessions(user); await active.loadActivePracticeSessions(user); };

const originalError = console.error;
beforeEach(async () => {
  console.error = () => {};
  db.reset({ practice_sessions: [], practice_active_sessions: [] });
  await load(null);
});
afterEach(async () => {
  db.intercept = async () => undefined;
  for (const user of ["ann", "ben"]) { queue.setPracticeWriteUser(user); await queue.retryPracticeWrites(); }
  await unmount();
  console.error = originalError;
});

test("a finished session that fails to save is shown and saved by trying again", async () => {
  await load("ann");
  await render(h(PracticeSaveStatus), { id: "ann" });
  assert.equal(page().textContent, "");
  db.intercept = async ({ op }) => op === "select" ? undefined : failure;
  storage.savePracticeSession(session("one"));
  await wait(5);
  assert.match(page().querySelector("[role=alert]").textContent, /ikke lagret/);
  assert.deepEqual(storedIds(), []);
  db.intercept = async () => undefined;
  await click(button("Prøv igjen"));
  await wait(5);
  assert.deepEqual(storedIds(), ["one"]);
  assert.equal(page().textContent, "");
});

test("the unfinished session is not deleted before its result is stored", async () => {
  db.tables.practice_active_sessions = [{ user_id: "ann", subject_id: "tdt4120", data: unfinished() }];
  await load("ann");
  db.intercept = async ({ op, table }) => table === "practice_sessions" && op !== "select" ? failure : undefined;
  storage.savePracticeSession(session("one"));
  active.clearActivePracticeSession("tdt4120");
  await wait(5);
  assert.equal(db.tables.practice_active_sessions.length, 1);
  db.intercept = async () => undefined;
  await queue.retryPracticeWrites();
  assert.deepEqual(storedIds(), ["one"]);
  assert.equal(db.tables.practice_active_sessions.length, 0);
});

test("opening the page again keeps results that are not saved yet", async () => {
  db.tables.practice_sessions = [row("ann", "old")];
  await load("ann");
  db.intercept = async ({ op }) => op === "select" ? undefined : failure;
  storage.savePracticeSession(session("new"));
  await wait(5);
  await load("ann");
  assert.deepEqual(ids(), ["new", "old"]);
  assert.equal(queue.getPracticeSaveStatus(), "failed");
});

test("a failed load throws, so it is never taken for an empty history", async () => {
  db.tables.practice_sessions = [row("ann", "old")];
  db.intercept = async () => failure;
  await assert.rejects(storage.loadPracticeSessions("ann"), /Kunne ikke hente/);
  await assert.rejects(active.loadActivePracticeSessions("ann"), /Kunne ikke hente/);
  assert.deepEqual(storedIds(), ["old"]);
});

test("a slow load for the previous account never replaces the new account's history", async () => {
  db.tables.practice_sessions = [row("ann", "a"), row("ben", "b")];
  const slow = gate();
  db.intercept = async ({ filters }) => { if (filters.some(([, , value]) => value === "ann")) await slow.promise; };
  const first = load("ann");
  await load("ben");
  await slow.open();
  await first;
  assert.equal(storage.getPracticeUserId(), "ben");
  assert.deepEqual(ids(), ["b"]);
});

test("unsaved results wait for the account they belong to", async () => {
  await load("ann");
  db.intercept = async ({ op }) => op === "select" ? undefined : failure;
  storage.savePracticeSession(session("one"));
  await wait(5);
  db.intercept = async () => undefined;
  await load("ben");
  await queue.retryPracticeWrites();
  assert.deepEqual([storedIds("ann"), storedIds("ben"), queue.getPracticeSaveStatus()], [[], [], "saved"]);
  await load("ann");
  assert.deepEqual(storedIds("ann"), ["one"]);
});

test("the newest answer is saved when the page is hidden, and older unsent copies are dropped", async () => {
  await load("ann");
  const slow = gate();
  db.intercept = async ({ op }) => { if (op !== "select") await slow.promise; };
  for (const index of [1, 2, 3]) {
    active.saveActivePracticeSession(unfinished("tdt4120", index));
    active.flushActivePracticeSessions();
  }
  await slow.open();
  await wait(5);
  assert.equal(db.tables.practice_active_sessions[0].data.currentQuestionIndex, 3);
  assert.equal(db.log.filter(({ op }) => op === "upsert").length, 2);
});
