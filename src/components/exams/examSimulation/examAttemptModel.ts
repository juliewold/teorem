// Ren logikk for eksamensforsøk. Ingen React og ingen nettverkskall, så den kan testes direkte.

export type SelfAssessment = "unrated" | "correct" | "partial" | "wrong";

export const SELF_ASSESSMENT_OPTIONS: { value: SelfAssessment; label: string }[] = [
  { value: "unrated", label: "Ikke vurdert" },
  { value: "correct", label: "Riktig" },
  { value: "partial", label: "Delvis riktig" },
  { value: "wrong", label: "Feil" },
];

/** Flervalg og korte svar rettes automatisk. Langsvar og kode vurderer studenten selv. */
export type AnswerKind = "choice" | "text" | "short" | "code";

export type TaskAnswerView = {
  kind: AnswerKind;
  choiceKey: string | null;
  answerText: string | null;
  marked: boolean;
  isCorrect: boolean | null;
  selfAssessment: SelfAssessment;
};

export function isAnswered(task: Pick<TaskAnswerView, "kind" | "choiceKey" | "answerText">): boolean {
  if (task.kind === "choice") return task.choiceKey !== null;
  return task.answerText !== null && task.answerText.trim().length > 0;
}

export type TaskGroup<T> = { key: string; label: string; tasks: T[] };

/** En oppgave kan ha flere svarfelt. Uten gruppe er hvert felt en egen oppgave. */
export function groupAttemptTasks<T extends { key: string; label: string; group?: string | null }>(tasks: T[]): TaskGroup<T>[] {
  const groups: TaskGroup<T>[] = [];
  for (const task of tasks) {
    const last = groups.at(-1);
    if (task.group && last?.key === task.group) last.tasks.push(task);
    else groups.push({ key: task.group ?? task.key, label: task.label, tasks: [task] });
  }
  return groups;
}

// Sekundene som gjenstår, målt mot serverens klokke. Klientens klokke brukes bare til å telle ned
// mellom to svar, og endres den, påvirker det bare visningen. Fristen håndheves på serveren.
export function remainingSeconds(
  deadlineIso: string,
  serverNowIso: string,
  clientNowMs: number,
): number {
  const serverNowMs = Date.parse(serverNowIso);
  const deadlineMs = Date.parse(deadlineIso);
  const offsetMs = serverNowMs - clientNowMs;
  const left = Math.floor((deadlineMs - (clientNowMs + offsetMs)) / 1000);
  return Math.max(0, left);
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}

export type AttemptCounts = {
  total: number;
  answered: number;
  unanswered: number;
  marked: number;
};

export function countAttemptTasks(tasks: TaskAnswerView[]): AttemptCounts {
  const answered = tasks.filter(isAnswered).length;
  return {
    total: tasks.length,
    answered,
    unanswered: tasks.length - answered,
    marked: tasks.filter((task) => task.marked).length,
  };
}

// Automatisk retting gjelder bare flervalgsoppgaver med entydig fasit. Ubesvarte teller som ikke riktige.
export function autoScore(tasks: TaskAnswerView[]): { correct: number; graded: number } {
  const graded = tasks.filter((task) => task.kind === "choice");
  return {
    correct: graded.filter((task) => task.isCorrect === true).length,
    graded: graded.length,
  };
}

export function countSelfAssessments(tasks: TaskAnswerView[]): Record<SelfAssessment, number> {
  const counts: Record<SelfAssessment, number> = { unrated: 0, correct: 0, partial: 0, wrong: 0 };
  for (const task of tasks) {
    if (task.kind === "text") counts[task.selfAssessment] += 1;
  }
  return counts;
}

export function attemptStatusLabel(status: "in_progress" | "submitted" | "expired"): string {
  if (status === "in_progress") return "Pågår";
  if (status === "expired") return "Tiden utløp";
  return "Levert";
}

// Nummer for valgalternativ: 0 blir A, 1 blir B, osv. Lagres som tall, vises som bokstav.
export function choiceLetter(index: string): string {
  const value = Number.parseInt(index, 10);
  return Number.isFinite(value) && value >= 0 && value < 26 ? String.fromCharCode(65 + value) : index;
}

// Oppgavenes tilstand i navigasjonen. Markering vises i tillegg til besvart/ubesvart.
