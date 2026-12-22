// Gir eksamenssidene tilgang til settene i Eksamensbanken. Bruker samme bank som øvingssidene,
// så oppgaveinnholdet og nøklene (id-ene) er like i begge.
import "../lectures/registry";
import { getExamCards, getLectures } from "../lectures/shared/registry-hook";
import { buildExamBank, type ExamBankCard, type ExamBankLecture } from "../../../services/exams/examBank/examBankModel";
import type { BankCoverage, ExamBankSource } from "../../../services/exams/examSources";

let bank: ReturnType<typeof buildExamBank> | undefined;
const getBank = () =>
  (bank ??= buildExamBank(
    getExamCards() as ExamBankCard[],
    getLectures() as Record<string, ExamBankLecture>,
  ));

// «bank:2026-8» gir settet «2026-8».
function setIdFromRef(examRef: string): string | null {
  return /^bank:([0-9]{4}-[0-9]{1,2})$/.exec(examRef)?.[1] ?? null;
}

export const examBank: ExamBankSource = {
  sets: () => getBank().exams.map((exam) => ({
    id: exam.id,
    year: exam.year,
    month: exam.month,
    type: exam.type,
    coverage: exam.coverage as BankCoverage,
    taskCount: exam.cards.length,
    customOptions: exam.cards.some((card) => Boolean((card as { ownOptions?: boolean }).ownOptions)),
  })),
  cards: (examRef) => {
    const setId = setIdFromRef(examRef);
    return getBank().exams.find((exam) => exam.id === setId)?.cards ?? null;
  },
};
