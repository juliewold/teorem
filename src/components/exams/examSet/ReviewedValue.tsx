import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import { useAnswers } from "./answers";

/** Et rettet felt: svaret ditt, og det riktige ved siden av når de er ulike. */
export function ReviewedValue({ field, show }: { field: string; show: (value: string) => ReactNode }) {
  const { value, review } = useAnswers();
  const answer = value(field).choiceKey ?? value(field).answerText?.trim() ?? "";
  const { isCorrect, accepted } = review!(field);
  if (isCorrect) {
    return <span className="exam-reviewed is-right"><Check size={14} aria-label="Riktig:" />{show(answer)}</span>;
  }
  return (
    <span className="exam-reviewed is-wrong">
      {answer !== "" ? <><X size={14} aria-label="Ditt svar, feil:" /><s>{show(answer)}</s></> : <em>Ikke besvart</em>}
      {accepted.length > 0 && <span className="exam-reviewed-right"><Check size={14} aria-label="Riktig svar:" />{show(accepted[0])}</span>}
    </span>
  );
}
