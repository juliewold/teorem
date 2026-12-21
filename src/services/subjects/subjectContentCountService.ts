import { loadInactiveFlashcardIds, notInList } from "./subjectConfig";
import { supabase } from "../../lib/supabase";

export type SubjectContentCounts = {
  topics: number;
  flashcards: number;
  exams: number;
  studyTopics: number;
  books: number;
};

type CountedTable = "topics" | "flashcards" | "exams" | "study_topics" | "books" | "notes" | "pdfs" | "videos";

// Head-only counts: the same subject filter as the destination pages, without loading rows.
async function countBySubject(table: CountedTable, subjectId: string) {
  const query = supabase
    .from(table)
    .select("*", { count: "exact", head: true })
    .eq("subject_id", subjectId);
  const inactiveIds = await loadInactiveFlashcardIds(subjectId);
  if (table === "flashcards" && inactiveIds) query.not("id", "in", notInList(inactiveIds));
  const { count, error } = await query;

  if (error) {
    throw error;
  }

  return count ?? 0;
}

export async function getSubjectContentCounts(
  subjectId: string,
): Promise<SubjectContentCounts> {
  const [topics, flashcards, exams, studyTopics, books] = await Promise.all([
    countBySubject("topics", subjectId),
    countBySubject("flashcards", subjectId),
    countBySubject("exams", subjectId),
    countBySubject("study_topics", subjectId),
    countBySubject("books", subjectId),
  ]);

  return { topics, flashcards, exams, studyTopics, books };
}


export async function getSubjectFeatureCounts(subjectId: string) {
  const tables = ["topics", "notes", "pdfs", "videos", "flashcards", "exams"] as const;
  const results = await Promise.allSettled(tables.map(table => countBySubject(table, subjectId)));
  return Object.fromEntries(tables.map((table, index) => {
    const result = results[index];
    return [table, result.status === "fulfilled" ? result.value : undefined];
  })) as Partial<Record<(typeof tables)[number], number>>;
}
