import assert from "node:assert/strict";
import test from "node:test";

import {
  buildFlashcardFields,
  createSlug,
  emptyForm,
  formFromFlashcard,
  formSnapshot,
  getFormError,
  nextCardInSubtopic,
  saveFlashcard,
} from "../src/hooks/admin/flashcardFormLogic.ts";

const card = (overrides = {}) => ({
  id: "card-1",
  subjectId: "tdt4120",
  noteId: "note-1",
  topicId: "topic-1",
  topicName: "Sortering",
  topicOrder: 1,
  subtopicId: "sub-1",
  subtopicName: "Insertion sort",
  subtopicOrder: 1,
  slug: "hva-er-insertion-sort",
  question: "Hva er insertion sort?",
  answer: "En sorteringsalgoritme",
  examTask: "Oppgave 2",
  questionImagePath: null,
  answerImagePath: "user/a.png",
  explanation: "Steg 1\nSteg 2",
  figureKey: "fig-1",
  multipleChoice: true,
  distractors: ["Quicksort", "Mergesort", "Heapsort"],
  createdAt: "2026-01-01T00:00:00Z",
  ...overrides,
});

const validForm = (overrides = {}) => ({
  ...emptyForm(),
  subjectId: "tdt4120",
  topicId: "topic-1",
  subtopicId: "sub-1",
  question: "Hva er O(n)?",
  answer: "Lineær tid",
  ...overrides,
});

const recorder = () => {
  const storeCalls = [];
  const created = [];
  const updated = [];
  return {
    storeCalls,
    created,
    updated,
    deps: {
      storeImage: async (file) => {
        storeCalls.push(file.name);
        return { path: `user/${file.name}` };
      },
      createFlashcard: async (input) => {
        created.push(input);
      },
      updateFlashcard: async (id, fields) => {
        updated.push({ id, fields });
      },
    },
  };
};

const imageFile = (name) => new File(["x"], name, { type: "image/png" });

test("editing a saved card keeps every editable field", async () => {
  const { storeCalls } = recorder();
  const fields = await buildFlashcardFields(formFromFlashcard(card()), async () => ({ path: "unused" }));

  assert.deepEqual(fields, {
    subtopicId: "sub-1",
    question: "Hva er insertion sort?",
    answer: "En sorteringsalgoritme",
    examTask: "Oppgave 2",
    explanation: "Steg 1\nSteg 2",
    figureKey: "fig-1",
    questionImagePath: null,
    answerImagePath: "user/a.png",
    multipleChoice: true,
    distractors: ["Quicksort", "Mergesort", "Heapsort"],
  });
  assert.deepEqual(storeCalls, []);
});

test("the save payload never contains identity fields, but keeps the figure the admin chose", async () => {
  const fields = await buildFlashcardFields(formFromFlashcard(card()), async () => ({ path: "unused" }));

  assert.equal(fields.figureKey, "fig-1");
  for (const key of ["id", "slug", "subjectId", "noteId", "topicId"]) {
    assert.equal(Object.hasOwn(fields, key), false, `${key} must not be written on edit`);
  }
});

test("a single-choice card gets an empty distractor list, even if distractors were typed", async () => {
  const fromDb = formFromFlashcard(card({ multipleChoice: false, distractors: [] }));
  assert.deepEqual(fromDb.distractors, ["", "", ""]);

  const toggledOff = { ...formFromFlashcard(card()), isMultipleChoice: false };
  const fields = await buildFlashcardFields(toggledOff, async () => ({ path: "unused" }));
  assert.equal(fields.multipleChoice, false);
  assert.deepEqual(fields.distractors, []);
});

test("a newly chosen image is uploaded and its path replaces the old one", async () => {
  const { storeCalls } = recorder();
  const form = { ...formFromFlashcard(card()), questionImagePath: "user/old.png", questionImageFile: imageFile("ny.png") };
  const fields = await buildFlashcardFields(form, async (file) => {
    storeCalls.push(file.name);
    return { path: `user/${file.name}` };
  });

  assert.deepEqual(storeCalls, ["ny.png"]);
  assert.equal(fields.questionImagePath, "user/ny.png");
  assert.equal(fields.answerImagePath, "user/a.png");
});

test("an existing image is kept without an upload, and a removed image is cleared", async () => {
  const { storeCalls } = recorder();
  const kept = await buildFlashcardFields(formFromFlashcard(card()), async (file) => {
    storeCalls.push(file.name);
    return { path: "unused" };
  });
  assert.equal(kept.answerImagePath, "user/a.png");

  const removed = await buildFlashcardFields(
    { ...formFromFlashcard(card()), answerImagePath: null },
    async (file) => {
      storeCalls.push(file.name);
      return { path: "unused" };
    },
  );
  assert.equal(removed.answerImagePath, null);
  assert.deepEqual(storeCalls, []);
});

test("validation messages come in a fixed order and match the form", () => {
  assert.equal(getFormError(emptyForm()), "Du må velge et fag.");
  assert.equal(getFormError({ ...emptyForm(), subjectId: "x" }), "Du må velge et tema.");
  assert.equal(getFormError({ ...emptyForm(), subjectId: "x", topicId: "t" }), "Du må velge et undertema.");
  assert.equal(getFormError(validForm({ question: "   " })), "Du må skrive inn et spørsmål.");
  assert.equal(getFormError(validForm({ answer: "" })), "Du må skrive inn et svar.");
  assert.equal(getFormError(validForm()), null);
});

test("a multiple-choice card needs three distinct, non-empty wrong answers", () => {
  const mc = (distractors, answer = "A") => validForm({ isMultipleChoice: true, answer, distractors });

  assert.equal(getFormError(mc(["B", "", "C"])), "Et flervalgskort må ha tre feilsvar.");
  assert.equal(getFormError(mc(["B", "C", " A "])), "Svaralternativene må være ulike hverandre.");
  assert.equal(getFormError(mc(["B", "C", "D"])), null);
});

test("an invalid form is rejected before any upload or write", async () => {
  const { storeCalls, created, updated, deps } = recorder();
  const form = validForm({ question: "", questionImageFile: imageFile("bilde.png") });

  const result = await saveFlashcard(form, null, deps);
  assert.deepEqual(result, { ok: false, message: "Du må skrive inn et spørsmål." });
  assert.deepEqual(storeCalls, []);
  assert.deepEqual(created, []);

  const editResult = await saveFlashcard(form, "card-1", deps);
  assert.equal(editResult.ok, false);
  assert.deepEqual(storeCalls, []);
  assert.deepEqual(updated, []);
});

test("creating a card uses the slug from the question and the chosen subject", async () => {
  const { created, updated, deps } = recorder();

  const result = await saveFlashcard(validForm(), null, deps);
  assert.deepEqual(result, { ok: true });
  assert.equal(created.length, 1);
  assert.equal(created[0].slug, "hva-er-o-n");
  assert.equal(created[0].subjectId, "tdt4120");
  assert.equal(created[0].subtopicId, "sub-1");
  assert.equal(updated.length, 0);
});

test("a question without any letters or digits is refused as a new card", async () => {
  const { created, deps } = recorder();

  const result = await saveFlashcard(validForm({ question: "???" }), null, deps);
  assert.deepEqual(result, { ok: false, message: "Flashcardet må ha et gyldig spørsmål." });
  assert.deepEqual(created, []);
});

test("updating a card writes only editable fields to the same id", async () => {
  const { created, updated, deps } = recorder();
  const form = { ...formFromFlashcard(card()), answer: "Ny svar" };

  const result = await saveFlashcard(form, "card-1", deps);
  assert.deepEqual(result, { ok: true });
  assert.deepEqual(created, []);
  assert.equal(updated.length, 1);
  assert.equal(updated[0].id, "card-1");
  assert.equal(updated[0].fields.answer, "Ny svar");
  assert.equal(Object.hasOwn(updated[0].fields, "slug"), false);
});

test("unsaved-change detection notices text and newly chosen file names only", () => {
  const base = formFromFlashcard(card());
  const same = formFromFlashcard(card());
  assert.equal(formSnapshot(base), formSnapshot(same));

  assert.notEqual(formSnapshot(base), formSnapshot({ ...base, question: "Annen tekst" }));
  assert.notEqual(
    formSnapshot(base),
    formSnapshot({ ...base, answerImageFile: imageFile("a.png") }),
  );

  const withFile = { ...base, answerImageFile: imageFile("a.png") };
  assert.equal(formSnapshot(withFile), formSnapshot({ ...base, answerImageFile: imageFile("a.png") }));
  assert.notEqual(formSnapshot(withFile), formSnapshot({ ...base, answerImageFile: imageFile("b.png") }));
});

test("Lagre og neste moves to the next card in the same subtopic", () => {
  const cards = [
    card({ id: "a", subtopicId: "sub-1" }),
    card({ id: "x", subtopicId: "sub-2" }),
    card({ id: "b", subtopicId: "sub-1" }),
    card({ id: "c", subtopicId: "sub-1" }),
  ];

  assert.equal(nextCardInSubtopic(cards, "sub-1", "a")?.id, "b");
  assert.equal(nextCardInSubtopic(cards, "sub-1", "b")?.id, "c");
  assert.equal(nextCardInSubtopic(cards, "sub-1", "c"), undefined, "the last card has no next card");
  assert.equal(nextCardInSubtopic(cards, "sub-1", null)?.id, "a", "no current card gives the first card");
  assert.equal(nextCardInSubtopic(cards, "sub-1", "x"), undefined, "a card from another subtopic is not in the list");
  assert.equal(nextCardInSubtopic(cards, "sub-1", "missing"), undefined);
});

test("createSlug turns a question into a lowercase, hyphenated address", () => {
  assert.equal(createSlug("Hva er O(n)?"), "hva-er-o-n");
  assert.equal(createSlug("  Hva er Å?  "), "hva-er-a");
  assert.equal(createSlug("???"), "");
});
