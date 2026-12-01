import { supabase } from "../../lib/supabase";

export type PublicSubjectItem = {
  kind: "topic" | "subtopic" | "folder" | "note" | "pdf" | "video" | "exam" | "book" | "flashcard_topic";
  id: string;
  title: string;
  parent_id: string | null;
  slug: string | null;
};

export async function getPublicSubjectMetadata(subjectId: string, signal: AbortSignal) {
  const { data, error } = await supabase.rpc("public_subject_metadata", { p_subject_id: subjectId }).abortSignal(signal);
  return error ? null : (data ?? []) as PublicSubjectItem[];
}
