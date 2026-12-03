import { supabase } from "../../lib/supabase";

export async function getSubjectPublications(ids: string[], signal: AbortSignal) {
  const { data, error } = await supabase.from("subject_publications")
    .select("subject_id,is_published").in("subject_id", ids).abortSignal(signal);
  if (error?.code === "PGRST205" || error?.code === "42P01") return null;
  if (error) throw error;
  return new Map((data ?? []).map(row => [row.subject_id as string, row.is_published as boolean]));
}

export async function setSubjectPublication(subjectId: string, isPublished: boolean) {
  const { error } = await supabase.from("subject_publications").upsert({
    subject_id: subjectId,
    is_published: isPublished,
  }, { onConflict: "subject_id" });
  if (error) throw error;
}


export async function initializeSubjectPublications(publications: ReadonlyMap<string, boolean>, signal: AbortSignal) {
  if (signal.aborted || !publications.size) return;
  const rows = [...publications].map(([subject_id, is_published]) => ({ subject_id, is_published }));
  const { error } = await supabase.from("subject_publications")
    .upsert(rows, { onConflict: "subject_id", ignoreDuplicates: true }).abortSignal(signal);
  if (error) throw error;
}

export async function getFeaturePublications(subjectId: string, signal: AbortSignal) {
  const { data, error } = await supabase.from("subject_feature_publications")
    .select("feature_id,is_published").eq("subject_id", subjectId).abortSignal(signal);
  if (error) throw error;
  return new Map(data.map(row => [row.feature_id as string, row.is_published as boolean]));
}

export async function setFeaturePublication(subjectId: string, featureId: string, isPublished: boolean) {
  const { error } = await supabase.from("subject_feature_publications").upsert({
    subject_id: subjectId,
    feature_id: featureId,
    is_published: isPublished,
  }, { onConflict: "subject_id,feature_id" });
  if (error) throw error;
}
