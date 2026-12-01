import { supabase } from "../../lib/supabase";
import { getDatabaseSubjectAvailability, hasCurriculumContent, hasPracticeQuestions, hasStaticLectures } from "./subjectContent";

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

export async function getPublicSubjectMaterials(subjectId: string, signal: AbortSignal, signedIn = false) {
  const available = new Set<string>();
  if (hasCurriculumContent(subjectId)) available.add("topics");
  if (hasPracticeQuestions(subjectId)) available.add("practice");
  if (hasStaticLectures(subjectId)) {
    available.add("lectures");
    available.add("exams");
  }

  const { data, error } = await supabase.rpc("public_subject_materials", { p_subject_id: subjectId }).abortSignal(signal);
  let complete = !error;
  if (!error) {
    for (const row of data ?? []) available.add(row.kind);
  } else if (!signal.aborted) {
    // The existing backend may not have the public metadata function yet.
    // Positive anonymous counts verify presence, but zero may reflect RLS.
    const checked = await Promise.all(fallbackTables.map(async table => {
      const { count, error: countError } = await supabase.from(table)
        .select("subject_id", { head: true, count: "exact" })
        .eq("subject_id", subjectId)
        .abortSignal(signal);
      if (count) available.add(table === "study_topics" || table === "books" ? "study_plan" : table);
      return !countError;
    }));
    complete = signedIn && checked.every(Boolean);
  }

  return {
    types: Object.entries(labels).filter(([key]) => available.has(key)).map(([, label]) => label),
    complete,
  };
}


export async function getPublicCatalogAvailability(subjectIds: string[], signedIn: boolean, signal: AbortSignal) {
  const found = new Set<string>();
  const empty = new Set<string>();
  const { data, error } = await supabase.rpc("public_subject_status", { p_subject_ids: subjectIds }).abortSignal(signal);
  if (!error) {
    const requested = new Set(subjectIds);
    for (const row of data ?? []) {
      if (!requested.has(row.subject_id)) continue;
      if (row.has_content === true) found.add(row.subject_id);
      if (row.has_content === false) empty.add(row.subject_id);
    }
    return { found, empty };
  }

  if (signal.aborted) return { found, empty };
  if (signedIn) {
    const result = await getDatabaseSubjectAvailability(subjectIds);
    return {
      found: result.found,
      empty: new Set(result.complete ? subjectIds.filter(id => !result.found.has(id)) : []),
    };
  }

  // Published titles verify presence. Their absence never verifies emptiness.
  const listed = await supabase.rpc("public_listed_subjects", { p_subject_ids: subjectIds }).abortSignal(signal);
  for (const row of listed.data ?? []) found.add(row.subject_id);
  return { found, empty };
}
