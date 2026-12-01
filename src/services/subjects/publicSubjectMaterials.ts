import { supabase } from "../../lib/supabase";
import { hasCurriculumContent, hasPracticeQuestions, hasStaticLectures } from "./subjectContent";

const labels = {
  lectures: "Interaktive forelesninger og algoritmesimuleringer",
  topics: "Temaer og begreper",
  notes: "Notater",
  pdfs: "Forelesningsnotater",
  videos: "Videoer",
  flashcards: "Flashcards",
  practice: "Øvingsoppgaver",
  exams: "Tidligere eksamensoppgaver",
  study_plan: "Studieplan og bøker",
};

const fallbackTables = ["topics", "notes", "pdfs", "videos", "flashcards", "exams", "study_topics", "books"] as const;

export async function getPublicSubjectMaterials(subjectId: string, signal: AbortSignal) {
  const available = new Set<string>();
  if (hasCurriculumContent(subjectId)) available.add("topics");
  if (hasPracticeQuestions(subjectId)) available.add("practice");
  if (hasStaticLectures(subjectId)) {
    available.add("lectures");
    available.add("exams");
  }

  const { data, error } = await supabase.rpc("public_subject_materials", { p_subject_id: subjectId }).abortSignal(signal);
  if (!error) {
    for (const row of data ?? []) available.add(row.kind);
  } else if (!signal.aborted) {
    // The existing backend may not have the public metadata function yet.
    // Positive anonymous counts verify presence, but zero may reflect RLS.
    await Promise.all(fallbackTables.map(async table => {
      const { count } = await supabase.from(table)
        .select("subject_id", { head: true, count: "exact" })
        .eq("subject_id", subjectId)
        .abortSignal(signal);
      if (count) available.add(table === "study_topics" || table === "books" ? "study_plan" : table);
    }));
  }

  return {
    types: Object.entries(labels).filter(([key]) => available.has(key)).map(([, label]) => label),
    complete: !error,
  };
}
