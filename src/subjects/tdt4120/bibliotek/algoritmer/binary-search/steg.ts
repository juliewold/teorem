import type { NextLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import type { Variable } from "../../sortering/Variabelpanel";

/** A is searched from position p to r, and q is the middle. Positions count from 1. */
export type SearchStep = {
  p: number; r: number; q: number | null; found: number | null;
  line: string | null; next: NextLine[]; heading: string; text: string; answer: string;
  vars: Variable[]; comparisons: number;
};

/** The sorted array from the lecture. 38 is found last, and 12 at the first try. */
export const SEARCH_EXAMPLE = { values: [2, 5, 8, 12, 16, 23, 38], last: 38, first: 12 };

/** Runs BISECT in a sorted array. The last step has the position of v in `found`, or null. */
export function searchSteps(A: readonly number[], v: number): SearchStep[] {
  const steps: SearchStep[] = [];
  let p = 1, r = A.length, q: number | null = null, comparisons = 0;
  const push = (line: string | null, heading: string, text: string, more: Partial<SearchStep> = {}) => steps.push({
    p, r, q, found: null, line, next: [], heading, text, answer: "", comparisons,
    vars: [["p", p], ["r", r], ...(q === null ? [] : [["q", q], ["A[q]", A[q - 1]]] as Variable[]), ["v", v]], ...more,
  });

  push(null, `Vi leter etter [[v:v]] = [[vv:${v}]] i den sorterte tabellen.`, `Hele tabellen er søkeområdet til å begynne med: plass [[ip:1]] til [[ir:${r}]].`);
  while (p <= r) {
    push("1", `[[p:p]] ≤ [[r:r]]?   [[ip:${p}]] ≤ [[ir:${r}]]`, `Søkeområdet er plass [[ip:${p}]] til [[ir:${r}]]. Så lenge p ≤ r er det minst ett tall igjen.`,
      { answer: "Ja", next: [{ n: "2", c: "ja", tag: "sant → finn midten" }] });
    const middle = q = Math.floor((p + r) / 2), value = A[q - 1];
    push("2", `[[q:q]] = ⌊([[p:p]] + [[r:r]]) / 2⌋ = ⌊([[ip:${p}]] + [[ir:${r}]]) / 2⌋ = [[iq:${q}]]`, `Midten er plass [[iq:${q}]]. Tallet der er [[vq:${value}]].`);
    comparisons++;
    const isFound = v === value;
    push("3", `[[v:v]] == A[[[q:q]]]?   [[vv:${v}]] == [[vq:${value}]]?`,
      isFound ? `[[vq:${value}]] er [[vv:${v}]]. Vi har funnet v.` : `[[vq:${value}]] er ikke [[vv:${v}]]. Vi må lete videre.`,
      isFound ? { answer: "Ja", next: [{ n: "4", c: "ja", tag: "sant → return q" }] } : { answer: "Nei", next: [{ n: "5", c: "nei", tag: "usant → sjekk mindre eller større" }] });
    if (isFound) {
      push("4", `return [[q:q]] = ${q}`, `v står på plass [[iq:${q}]].`, { found: q });
      return steps;
    }
    const isLeft = v < value;
    push("5", `[[v:v]] < A[[[q:q]]]?   [[vv:${v}]] < [[vq:${value}]]?`, isLeft
      ? `[[vv:${v}]] er mindre enn [[vq:${value}]]. Hvis v finnes, må den ligge til venstre for plass [[iq:${q}]].`
      : `[[vv:${v}]] er større enn [[vq:${value}]]. Hvis v finnes, må den ligge til høyre for plass [[iq:${q}]].`,
    isLeft ? { answer: "Ja", next: [{ n: "6", c: "ja", tag: "sant → søk til venstre" }] } : { answer: "Nei", next: [{ n: "7", c: "nei", tag: "usant → søk til høyre" }] });
    q = null;
    if (isLeft) {
      const removed = `Plass [[iq:${middle}]] til [[ir:${r}]] er ikke lenger i søkeområdet. Det er ${r - middle + 1} plasser som fjernes.`;
      r = middle - 1;
      push("6", `BISECT(A, [[p:p]], [[q:${middle}]] − 1, v): [[r:r]] = ${middle} − 1 = ${r}`, removed);
    } else {
      const removed = `Plass [[ip:${p}]] til [[iq:${middle}]] er ikke lenger i søkeområdet. Det er ${middle - p + 1} plasser som fjernes.`;
      p = middle + 1;
      push("7", `BISECT(A, [[q:${middle}]] + 1, [[r:r]], v): [[p:p]] = ${middle} + 1 = ${p}`, removed);
    }
  }
  push("8", "return nil", "Søkeområdet er tomt. Vi har sjekket alle plasser, så v står ikke i A.");
  return steps;
}
