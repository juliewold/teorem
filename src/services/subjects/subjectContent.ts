import { supabase } from "../../lib/supabase";
import { getCurriculumConfig } from "../../data/curriculum";
import { practiceQuestions } from "../../data/practiceQuestions";

// Subjects whose lecture content is bundled in the app, not stored in the database.
const STATIC_LECTURE_SUBJECT_IDS: readonly string[] = ["tdt4120"];

export const hasStaticLectures = (subjectId: string) =>
  STATIC_LECTURE_SUBJECT_IDS.includes(subjectId);

// Subjects with a lecture module (its own page under /forelesninger). Unlike hasStaticLectures, this does not
// redirect old tema pages, so the database topics of a subject stay reachable while its module is built.
const LECTURE_MODULE_SUBJECT_IDS: readonly string[] = ["tdt4120", "tdt4160"];

export const hasLectureModule = (subjectId: string) =>
  LECTURE_MODULE_SUBJECT_IDS.includes(subjectId);

export const hasCurriculumContent = (subjectId: string) =>
  getCurriculumConfig(subjectId) !== undefined;

export const hasPracticeQuestions = (subjectId: string) =>
  practiceQuestions.some((question) => question.subjectId === subjectId);

export const hasStaticSubjectContent = (subjectId: string) =>
  hasStaticLectures(subjectId) ||
  hasLectureModule(subjectId) ||
  hasCurriculumContent(subjectId) ||
  hasPracticeQuestions(subjectId);

// The tables behind the subject page categories: Tema, Notater, Forelesningsnotater,
// Videoer, Flashcards, Tidligere eksamener and Pensum.
const CONTENT_TABLES = [
  "topics",
  "notes",
  "pdfs",
  "videos",
  "flashcards",
  "exams",
  "study_topics",
  "books",
] as const;

/**
 * Returns the subject ids that have database content, using one request per table
 * for all subjects together. Returns null if any request fails, so a failed check
 * is never read as "empty".
 */
export async function getDatabaseSubjectAvailability(subjectIds: string[]) {
  const results = await Promise.allSettled(
    CONTENT_TABLES.map(table =>
      supabase.from(table).select("subject_id", { count: "exact" }).in("subject_id", subjectIds),
    ),
  );
  const found = new Set<string>();
  let complete = true;
  for (const result of results) {
    if (result.status === "rejected" || result.value.error) {
      complete = false;
      continue;
    }

    const rows = result.value.data ?? [];
    if (typeof result.value.count === "number" && result.value.count > rows.length) complete = false;
    for (const row of rows) found.add(row.subject_id);
  }
  return { found, complete };
}

export async function getSubjectIdsWithDatabaseContent(subjectIds: string[]): Promise<Set<string> | null> {
  if (!subjectIds.length) return new Set();
  const { found, complete } = await getDatabaseSubjectAvailability(subjectIds);
  return complete ? found : null;
}

/**
 * A subject is available unless the database check finished and found nothing,
 * and the subject has no static content. Unfinished or failed checks keep it available.
 */
export const isSubjectAvailable = (
  subjectId: string,
  databaseSubjectIds: Set<string> | null,
) =>
  databaseSubjectIds === null ||
  databaseSubjectIds.has(subjectId) ||
  hasStaticSubjectContent(subjectId);

/** Stable sort that moves empty items after available ones, keeping their order within each group. */
export const sortEmptyLast = <T extends { isEmpty: boolean }>(items: T[]) =>
  [...items].sort((first, second) => Number(first.isEmpty) - Number(second.isEmpty));
