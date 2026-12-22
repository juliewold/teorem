// Gir simuleringen tilgang til oppgavene i et Eksamensbanken-sett. Bruker samme bank som øvingssidene,
// så oppgaveinnholdet og nøklene (id-ene) er like i begge.
import "../../../data/tdt4120-forelesninger/registry";
import { getExamCards, getLectures } from "../../../data/tdt4120-forelesninger/shared/registry-hook";
import {
  buildExamBank,
  type ExamBankCard,
  type ExamBankLecture,
  type ExamCardEntry,
} from "../../../services/exams/examBank/examBankModel";

let bank: ReturnType<typeof buildExamBank> | undefined;
const getBank = () =>
  (bank ??= buildExamBank(
    getExamCards() as ExamBankCard[],
    getLectures() as Record<string, ExamBankLecture>,
  ));

// «bank:2026-8» gir settet «2026-8».
export function bankSetIdFromRef(examRef: string): string | null {
  const match = /^bank:([0-9]{4}-[0-9]{1,2})$/.exec(examRef);
  return match ? match[1] : null;
}

// Oppgavene i et sett, i samme rekkefølge som i øvingsmodusen.
export function getBankSetCards(examRef: string): ExamCardEntry[] | null {
  const setId = bankSetIdFromRef(examRef);
  if (!setId) return null;
  const set = getBank().exams.find((exam) => exam.id === setId);
  return set ? set.cards : null;
}

export function getBankCard(examRef: string, cardId: string): ExamCardEntry | null {
  return getBankSetCards(examRef)?.find((card) => card.id === cardId) ?? null;
}

// Hvordan en oppgave rettes i simuleringen. Flervalgsoppgaver med én riktig løsning rettes automatisk.
// Oppgaver med flere riktige svar, eller uten alternativer, rettes ikke automatisk.
// Fasiten ligger på serveren. Serveren avviser en valgoppgave som ikke har nøyaktig ett riktig svar.
export type BankTaskGrading =
  | { kind: "choice" }
  | { kind: "text" }
  | { kind: "not-auto-gradable"; reason: string };

export function bankTaskGrading(card: ExamCardEntry): BankTaskGrading {
  const { options, multi } = card as unknown as { options?: unknown[]; multi?: boolean };
  if (!options || options.length === 0) return { kind: "text" };
  if (multi === true) return { kind: "not-auto-gradable", reason: "flere riktige svar" };
  return { kind: "choice" };
}

// Eksamenssettene i banken, for eksamensoversikten. Samme sett og id-er som øvingssidene bruker.
export type BankSetSummary = {
  id: string;
  year: number;
  month: number;
  type: string;
  coverage: "complete" | "curriculum" | "partial" | "unknown";
  taskCount: number;
  customOptions: boolean;
};

export function listBankSets(): BankSetSummary[] {
  return getBank().exams.map((exam) => ({
    id: exam.id,
    year: exam.year,
    month: exam.month,
    type: exam.type,
    coverage: exam.coverage as BankSetSummary["coverage"],
    taskCount: exam.cards.length,
    customOptions: exam.cards.some((card) => Boolean((card as { ownOptions?: boolean }).ownOptions)),
  }));
}
