import { supabase } from "../../lib/supabase";

export type SemesterSubject = {
  id: string;
  subjectId: string;
  customCode: string | null;
  customName: string | null;
};

type SemesterSubjectRow = {
  id: string;
  subject_id: string;
  custom_code: string | null;
  custom_name: string | null;
};

const mapSemesterSubject = (item: SemesterSubjectRow): SemesterSubject => ({
  id: item.id,
  subjectId: item.subject_id,
  customCode: item.custom_code,
  customName: item.custom_name,
});

export async function getSemesterSubjects(userId: string) {
  const { data, error } = await supabase
    .from("semester_subjects")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  return (data ?? []).map(mapSemesterSubject);
}

export async function addSemesterSubject(
  userId: string,
  subjectId: string,
) {
  const { data, error } = await supabase
    .from("semester_subjects")
    .insert({ user_id: userId, subject_id: subjectId })
    .select()
    .single();

  // 23505: the subject was already added, for example in another tab. The student has what they asked for.
  if (error?.code === "23505") {
    const existing = (await getSemesterSubjects(userId)).find(subject => subject.subjectId === subjectId);
    if (existing) return existing;
  }
  if (error) throw error;

  return mapSemesterSubject(data);
}

export async function removeSemesterSubject(
  userId: string,
  subjectId: string,
) {
  const { error } = await supabase
    .from("semester_subjects")
    .delete()
    .eq("user_id", userId)
    .eq("subject_id", subjectId);

  if (error) {
    throw error;
  }
}