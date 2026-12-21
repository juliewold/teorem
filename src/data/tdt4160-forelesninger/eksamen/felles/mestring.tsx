import { ExamBankRating } from "../../../../components/exams/examBank/examBankProgress";
import type { ExamBankCard } from "../../../../components/exams/examBank/examBankData";

// Mestringsvurderingen for ett deloppgavekort (rød, gul eller grønn). Lagres i den delte eksamensbanken.
// Id-en må være unik for deloppgaven, for eksempel «k24-3.3». Progresjonen lagres per bruker.
export function EksamenMestring({ id }: { id: string }) {
  const kort: ExamBankCard = { id, lecture: "", theme: "", oppg: "", year: 0, term: "", title: "" };
  return <ExamBankRating card={kort} />;
}
