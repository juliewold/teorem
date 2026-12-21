import { countExamLevels, type ExamBankCard, type ExamCardEntry } from "../../../../components/exams/examBank/examBankData";
import { useExamBankProgress } from "../../../../components/exams/examBank/examBankContext";
import { BANK_IDS } from "./bankliste";
import type { EksamensSett } from "./kort";

// Mestring og fremdrift for et utvalg av deloppgaver. Fremdriften er den samme som i TDT4120: en vurdering per deloppgave,
// lagret per bruker i den delte eksamensbanken.
export function useIdMestring(ids: readonly string[]) {
  const { progress, ready, error } = useExamBankProgress();
  const kort = [...new Set(ids)].map(id => {
    const k: ExamBankCard = { id, lecture: "", theme: "", oppg: "", year: 0, term: "", title: "" };
    return { ...k, card: k } as ExamCardEntry;
  });
  return { counts: countExamLevels(kort, progress), ready, error, total: kort.length };
}

// Mestring for hele eksamenssettet.
export function useSettMestring(sett: EksamensSett) {
  return useIdMestring(BANK_IDS[sett]);
}
