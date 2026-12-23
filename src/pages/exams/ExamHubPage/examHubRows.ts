// Radene i eksamensoversikten. Ren logikk uten React, så den kan testes direkte.
// Strukturert eksamensbank, PDF-eksamener og løsningssider fra TDT4160 samles i én liste etter år.
import { formatDuration } from "../../../services/exams/examDuration.ts";
import type { BankCoverage, BankSetSummary, SolutionPageSet } from "../../../services/exams/examSources";
import type { SimulatableExam } from "../../../services/exams/examAttemptsService";
import type { DatabaseExam } from "../../../services/exams/examsService";

export type HubRowKind = "bank" | "set" | "pdf" | "solution";

export type Tag = { label: string; tone: "complete" | "custom" | "partial" | "original" };

const ORIGINAL_FORM: Tag = { label: "Original svarform", tone: "original" };
const TEOREM_FORM: Tag = { label: "Laget av Teorem", tone: "custom" };
const CUSTOM_FORM: Tag = { label: "Tilpasset svarform", tone: "custom" };

export type HubRow = {
  id: string;
  kind: HubRowKind;
  year: number;
  title: string;
  meta: string;
  /** Hvor mye av eksamenen som er med: komplett, utvalg etter pensum eller ufullstendig. */
  coverage: Tag;
  /** Hvilken svarform oppgavene har: original, eller tilpasset med egne alternativer. */
  form: Tag;
  /** Eksamensforsøkets referanse, når simulering er mulig. Null uten registrert varighet. */
  examRef: string | null;
  durationMinutes: number | null;
  taskCount: number | null;
  bankSetId?: string;
  pdfExamId?: string;
  pdfCompleted?: number;
  pdfTotal?: number;
  /** Which of the PDF exam's other views have a file. Each one is linked directly from the row. */
  pdfResources?: { solution: boolean; ipad: boolean };
  /** Bankraden kan også vise det originale PDF-oppgavesettet når det finnes. */
  pdfAlternative?: { id: string };
  solutionKey?: string;
};

const BANK_COVERAGE: Record<BankCoverage, Tag> = {
  complete: { label: "Komplett dekning", tone: "complete" },
  curriculum: { label: "Utvalg etter pensum", tone: "custom" },
  partial: { label: "Ufullstendig dekning", tone: "partial" },
  unknown: { label: "Dekning ikke bekreftet", tone: "partial" },
};
const COMPLETE_COVERAGE: Tag = { label: "Komplett dekning", tone: "complete" };

// Kontinuasjonseksamen er august i Teorem-banken. Andre ordinære eksamener er november eller desember.
function isContinuationSemester(semester: string): boolean {
  return /kont/i.test(semester);
}

// Samme eksamenssitting: samme år, og enten kontinuasjon mot august eller ordinær mot høst/desember.
export function isSameSitting(pdf: Pick<DatabaseExam, "semester" | "year">, bank: Pick<BankSetSummary, "year" | "month">): boolean {
  if (pdf.year !== bank.year) return false;
  const continuation = isContinuationSemester(pdf.semester);
  return continuation ? bank.month === 8 : bank.month !== 8 && /høst|des|nov|ordin/i.test(pdf.semester);
}

function metaParts(parts: (string | null | undefined | false)[]): string {
  return parts.filter(Boolean).join(" · ");
}

export function buildHubRows(input: {
  subjectId: string;
  bankSets: BankSetSummary[];
  pdfExams: DatabaseExam[];
  pdfCompleted: Record<string, number>;
  simulatable: SimulatableExam[];
  solutions: SolutionPageSet[];
}): HubRow[] {
  const simulatable = new Map(input.simulatable.map((exam) => [exam.examRef, exam.durationMinutes]));
  // Varighet vises bare når den er kjent. Uten den finnes ingen simulering, og det står ingen ting om det i raden.
  const durationLabel = (minutes: number | null) => (minutes === null ? null : `Varighet ${formatDuration(minutes)}`);

  const rows: HubRow[] = [];
  const usedPdf = new Set<string>();

  for (const set of input.bankSets) {
    const examRef = `bank:${set.id}`;
    const duration = simulatable.get(examRef) ?? null;
    const pdf = input.pdfExams.find((exam) => isSameSitting(exam, set));
    if (pdf) usedPdf.add(pdf.id);
    rows.push({
      id: examRef,
      kind: "bank",
      year: set.year,
      title: `${set.type} ${set.year}`,
      meta: metaParts([set.type === "Kontinuasjonseksamen" ? "August" : "Ordinær", `${set.taskCount} oppgaver`, durationLabel(duration)]),
      coverage: BANK_COVERAGE[set.coverage],
      form: set.customOptions ? CUSTOM_FORM : ORIGINAL_FORM,
      examRef: duration !== null ? examRef : null,
      durationMinutes: duration,
      taskCount: set.taskCount,
      bankSetId: set.id,
      pdfAlternative: pdf ? { id: pdf.id } : undefined,
    });
  }

  // Lagrede sett. En PDF fra samme eksamen vises fortsatt på sin egen rad.
  for (const exam of input.simulatable) {
    if (!exam.stored) continue;
    const { year, session, origin } = exam.stored;
    rows.push({
      id: exam.examRef,
      kind: "set",
      year,
      title: exam.title,
      meta: metaParts([session, durationLabel(exam.durationMinutes)]),
      coverage: COMPLETE_COVERAGE,
      form: origin === "teorem" ? TEOREM_FORM : ORIGINAL_FORM,
      examRef: exam.examRef,
      durationMinutes: exam.durationMinutes,
      taskCount: null,
    });
  }

  for (const exam of input.pdfExams) {
    if (usedPdf.has(exam.id)) continue;
    const examRef = `db:${exam.id}`;
    const duration = exam.durationMinutes ?? simulatable.get(examRef) ?? null;
    const total = exam.relevantTasks.length;
    rows.push({
      id: examRef,
      kind: "pdf",
      year: exam.year,
      title: exam.title,
      meta: metaParts([exam.semester, `${total} oppgaver`, durationLabel(duration)]),
      coverage: COMPLETE_COVERAGE,
      form: ORIGINAL_FORM,
      examRef: duration !== null ? examRef : null,
      durationMinutes: duration,
      taskCount: total,
      pdfExamId: exam.id,
      pdfCompleted: input.pdfCompleted[exam.id] ?? 0,
      pdfTotal: total,
      pdfResources: { solution: Boolean(exam.solutionFilePath), ipad: Boolean(exam.mySolutionFilePath) },
    });
  }

  for (const solution of input.solutions) {
    rows.push({
      id: `solution:${solution.key}`,
      kind: "solution",
      year: solution.year,
      title: solution.title,
      meta: metaParts([solution.dateLabel, `${solution.taskCount} oppgaver`]),
      coverage: COMPLETE_COVERAGE,
      form: ORIGINAL_FORM,
      examRef: null,
      durationMinutes: null,
      taskCount: solution.taskCount,
      solutionKey: solution.key,
    });
  }

  const kindOrder: Record<HubRowKind, number> = { bank: 0, set: 1, pdf: 2, solution: 3 };
  return rows.sort((a, b) => b.year - a.year || kindOrder[a.kind] - kindOrder[b.kind] || a.title.localeCompare(b.title, "nb", { numeric: true }));
}

// Gruppering etter år, nyeste først. Radene beholder rekkefølgen fra buildHubRows.
export function groupRowsByYear(rows: HubRow[]): { year: number; rows: HubRow[] }[] {
  const groups: { year: number; rows: HubRow[] }[] = [];
  for (const row of rows) {
    const last = groups.at(-1);
    if (last && last.year === row.year) last.rows.push(row);
    else groups.push({ year: row.year, rows: [row] });
  }
  return groups;
}
