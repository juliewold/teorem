import { supabase } from "../../lib/supabase";
import type { AnswerKind, SelfAssessment } from "../../components/exams/examSimulation/examAttemptModel";

// Eksamensforsøk. Alle endringer går gjennom databasefunksjoner som bruker serverens klokke.
// Klienten sender bare svar og oppgavenøkler, aldri tidsfrister eller resultater.

export type AttemptStatus = "in_progress" | "submitted" | "expired";

export type AttemptTask = {
  key: string;
  label: string;
  order: number;
  kind: AnswerKind;
  // Riktig svar vises først når forsøket er avsluttet.
  correctChoice: string | null;
  choiceKey: string | null;
  answerText: string | null;
  marked: boolean;
  isCorrect: boolean | null;
  selfAssessment: SelfAssessment;
  /** Oppgaven feltet hører til, og poeng. Bare i lagrede eksamenssett. */
  group: string | null;
  points: number | null;
  awarded: number | null;
  criteriaMet: number[] | null;
};

export type ExamAttempt = {
  id: string;
  examRef: string;
  subjectId: string;
  examTitle: string;
  durationSeconds: number;
  extraSeconds: number;
  startedAt: string;
  deadlineAt: string;
  status: AttemptStatus;
  finishedAt: string | null;
  serverNow: string;
  tasks: AttemptTask[];
};

export type AttemptSummary = {
  id: string;
  examRef: string;
  examTitle: string;
  status: AttemptStatus;
  startedAt: string;
  finishedAt: string | null;
  durationSeconds: number;
  extraSeconds: number;
  taskCount: number;
  choiceCount: number;
  correctCount: number;
  answeredCount: number;
  assessedCount: number;
  /** Poeng finnes bare i lagrede eksamenssett. */
  maxPoints: number | null;
  awardedPoints: number;
  codeCount: number;
};

export type AnswerState = {
  choiceKey: string | null;
  answerText: string | null;
  marked: boolean;
};

export type SaveResult = { ok: true; savedAt: string } | { ok: false; status: AttemptStatus };

export type StartTask = { key: string; label: string; kind: "choice" | "text" };

function requireData<T>(data: T | null, error: { message: string } | null, fallback: string): T {
  if (error) throw new Error(error.message || fallback);
  if (data === null || data === undefined) throw new Error(fallback);
  return data;
}

export async function startExamAttempt(
  examRef: string,
  extraSeconds: number,
  tasks: StartTask[],
): Promise<string> {
  const { data, error } = await supabase.rpc("start_exam_attempt", {
    p_exam_ref: examRef,
    p_extra_seconds: extraSeconds,
    p_tasks: tasks,
  });

  return requireData(data as string | null, error, "Kunne ikke starte eksamensforsøket.");
}

export async function getExamAttempt(attemptId: string): Promise<ExamAttempt> {
  const { data, error } = await supabase.rpc("get_exam_attempt", { p_attempt_id: attemptId });
  return requireData(data as ExamAttempt | null, error, "Kunne ikke hente eksamensforsøket.");
}

export async function saveExamAnswer(
  attemptId: string,
  taskKey: string,
  answer: AnswerState,
): Promise<SaveResult> {
  const { data, error } = await supabase.rpc("save_exam_answer", {
    p_attempt_id: attemptId,
    p_task_key: taskKey,
    p_choice_key: answer.choiceKey,
    p_answer_text: answer.answerText,
    p_marked: answer.marked,
  });

  const result = requireData(
    data as { ok: boolean; savedAt?: string; status?: AttemptStatus } | null,
    error,
    "Kunne ikke lagre svaret.",
  );

  if (result.ok) return { ok: true, savedAt: result.savedAt ?? new Date().toISOString() };
  return { ok: false, status: result.status ?? "expired" };
}

export async function submitExamAttempt(attemptId: string): Promise<AttemptStatus> {
  const { data, error } = await supabase.rpc("submit_exam_attempt", { p_attempt_id: attemptId });
  return requireData(data as AttemptStatus | null, error, "Kunne ikke levere eksamensforsøket.");
}

export async function setSelfAssessment(
  attemptId: string,
  taskKey: string,
  value: SelfAssessment,
): Promise<void> {
  const { error } = await supabase.rpc("set_exam_self_assessment", {
    p_attempt_id: attemptId,
    p_task_key: taskKey,
    p_value: value,
  });

  if (error) throw new Error(error.message || "Kunne ikke lagre egenvurderingen.");
}

export async function listExamAttempts(subjectId: string): Promise<AttemptSummary[]> {
  const { data, error } = await supabase.rpc("list_exam_attempts", { p_subject_id: subjectId });
  return requireData(data as AttemptSummary[] | null, error, "Kunne ikke hente forsøkene.");
}

export type SimulatableExam = {
  examRef: string;
  title: string;
  durationMinutes: number;
  /** Bare for lagrede eksamenssett: opplysningene til raden i oversikten. */
  stored?: { year: number; session: string | null; origin: "university" | "teorem" };
};

// Eksamener som kan simuleres: PDF-eksamener med registrert varighet, og Eksamensbanken-sett med verifisert varighet.
export async function listSimulatableExams(subjectId: string): Promise<SimulatableExam[]> {
  const [examsResult, setsResult] = await Promise.all([
    supabase
      .from("exams")
      .select("id, title, semester, year, duration_minutes")
      .eq("subject_id", subjectId)
      .not("duration_minutes", "is", null)
      .order("year", { ascending: false }),
    supabase
      .from("exam_sets")
      .select("ref, title, duration_minutes, year, session, origin")
      .eq("subject_id", subjectId)
      .order("ref", { ascending: false }),
  ]);

  if (examsResult.error) throw new Error(examsResult.error.message);
  if (setsResult.error) throw new Error(setsResult.error.message);

  type ExamRow = { id: string; title: string | null; semester: string | null; year: number | null; duration_minutes: number };
  type SetRow = {
    ref: string; title: string; duration_minutes: number;
    year: number | null; session: string | null; origin: "university" | "teorem" | null;
  };

  const pdfExams: SimulatableExam[] = ((examsResult.data ?? []) as ExamRow[]).map((exam) => ({
    examRef: `db:${exam.id}`,
    title: [exam.title, exam.semester, exam.year].filter(Boolean).join(" · "),
    durationMinutes: exam.duration_minutes,
  }));

  const bankSets: SimulatableExam[] = ((setsResult.data ?? []) as SetRow[]).map((set) => ({
    examRef: set.ref,
    title: set.title,
    durationMinutes: set.duration_minutes,
    ...(set.year !== null && set.origin !== null && { stored: { year: set.year, session: set.session, origin: set.origin } }),
  }));

  return [...bankSets, ...pdfExams];
}
