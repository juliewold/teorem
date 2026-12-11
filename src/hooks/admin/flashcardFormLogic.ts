// Pure rules for the flashcard editor: form state, validation, the save payload and next-card
// selection. No React and no network here, so the rules can be tested in isolation.

import type { DatabaseFlashcard, FlashcardFields } from "../../services/study/flashcardsService";

export type FlashcardFormState = {
  subjectId: string;
  topicId: string;
  subtopicId: string;
  question: string;
  answer: string;
  examTask: string;
  explanation: string;
  /** Key of a built-in figure in FlashcardPlot, or null for no figure. */
  figureKey: string | null;
  questionImagePath: string | null;
  answerImagePath: string | null;
  questionImageFile: File | null;
  answerImageFile: File | null;
  isMultipleChoice: boolean;
  distractors: string[];
};

export const createSlug = (value: string) => {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const emptyForm = (): FlashcardFormState => ({
  subjectId: "",
  topicId: "",
  subtopicId: "",
  question: "",
  answer: "",
  examTask: "",
  explanation: "",
  figureKey: null,
  questionImagePath: null,
  answerImagePath: null,
  questionImageFile: null,
  answerImageFile: null,
  isMultipleChoice: false,
  distractors: ["", "", ""],
});

/** Form values for editing a saved card. Every editable field is copied. */
export function formFromFlashcard(card: DatabaseFlashcard): FlashcardFormState {
  return {
    subjectId: card.subjectId,
    topicId: card.topicId,
    subtopicId: card.subtopicId,
    question: card.question,
    answer: card.answer,
    examTask: card.examTask ?? "",
    explanation: card.explanation ?? "",
    figureKey: card.figureKey,
    questionImagePath: card.questionImagePath,
    answerImagePath: card.answerImagePath,
    questionImageFile: null,
    answerImageFile: null,
    isMultipleChoice: card.multipleChoice,
    distractors: card.multipleChoice
      ? [...card.distractors, "", ""].slice(0, 3)
      : ["", "", ""],
  };
}

/** Everything the author can change, so unsaved changes can be detected. Files compare by name. */
export function formSnapshot(form: FlashcardFormState): string {
  return JSON.stringify({
    ...form,
    questionImageFile: form.questionImageFile?.name ?? null,
    answerImageFile: form.answerImageFile?.name ?? null,
  });
}

/** The first problem with the form, in Norwegian, or null when it can be saved. */
export function getFormError(form: FlashcardFormState): string | null {
  const question = form.question.trim();
  const answer = form.answer.trim();

  if (!form.subjectId) return "Du må velge et fag.";
  if (!form.topicId) return "Du må velge et tema.";
  if (!form.subtopicId) return "Du må velge et undertema.";
  if (!question) return "Du må skrive inn et spørsmål.";
  if (!answer) return "Du må skrive inn et svar.";

  if (form.isMultipleChoice) {
    const distractors = form.distractors.map((d) => d.trim());
    if (distractors.some((d) => !d)) return "Et flervalgskort må ha tre feilsvar.";
    const allAnswers = [answer, ...distractors];
    if (new Set(allAnswers).size !== allAnswers.length) {
      return "Svaralternativene må være ulike hverandre.";
    }
  }

  return null;
}

type StoreImage = (file: File) => Promise<{ path: string }>;

/**
 * Fields written to the database for a card. A newly chosen image is uploaded first and its path
 * is stored; otherwise the existing path is kept, or cleared when the author removed the image.
 */
export async function buildFlashcardFields(form: FlashcardFormState, storeImage: StoreImage): Promise<FlashcardFields> {
  const distractors = form.distractors.map((d) => d.trim());

  return {
    subtopicId: form.subtopicId,
    question: form.question.trim(),
    answer: form.answer.trim(),
    examTask: form.examTask.trim() || null,
    explanation: form.explanation.trim() || null,
    figureKey: form.figureKey,
    questionImagePath: form.questionImageFile
      ? (await storeImage(form.questionImageFile)).path
      : form.questionImagePath,
    answerImagePath: form.answerImageFile
      ? (await storeImage(form.answerImageFile)).path
      : form.answerImagePath,
    multipleChoice: form.isMultipleChoice,
    distractors: form.isMultipleChoice ? distractors : [],
  };
}

export type FlashcardSaveDeps = {
  storeImage: StoreImage;
  createFlashcard: (input: { subjectId: string; slug: string } & FlashcardFields) => Promise<void>;
  updateFlashcard: (id: string, fields: FlashcardFields) => Promise<void>;
};

export type SaveResult = { ok: true } | { ok: false; message: string };

/**
 * Creates or updates a card from the form. Validation runs first, so no image is uploaded for an
 * invalid form. A new card needs a slug, which comes from the question.
 */
export async function saveFlashcard(
  form: FlashcardFormState,
  editingId: string | null,
  deps: FlashcardSaveDeps,
): Promise<SaveResult> {
  const error = getFormError(form);
  if (error) return { ok: false, message: error };

  if (!editingId) {
    const slug = createSlug(form.question);
    if (!slug) return { ok: false, message: "Flashcardet må ha et gyldig spørsmål." };

    const fields = await buildFlashcardFields(form, deps.storeImage);
    await deps.createFlashcard({ subjectId: form.subjectId, slug, ...fields });
    return { ok: true };
  }

  const fields = await buildFlashcardFields(form, deps.storeImage);
  await deps.updateFlashcard(editingId, fields);
  return { ok: true };
}

/**
 * The card after the current one in the same subtopic, in list order, for "Lagre og neste".
 * With no current card (a new one), it is the first card in the subtopic. Undefined at the end.
 */
export function nextCardInSubtopic(
  cards: DatabaseFlashcard[],
  subtopicId: string,
  currentId: string | null,
): DatabaseFlashcard | undefined {
  const inSubtopic = cards.filter((card) => card.subtopicId === subtopicId);
  if (currentId === null) return inSubtopic[0];

  const index = inSubtopic.findIndex((card) => card.id === currentId);
  return index === -1 ? undefined : inSubtopic[index + 1];
}
