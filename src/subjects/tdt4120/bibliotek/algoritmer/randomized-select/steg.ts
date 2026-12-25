import { exchange, partition } from "../../sortering/partition";
import { chipStep, indexOf, valueOf, type ChipStep, type ChipVariable } from "../../visninger/brikkesteg";

/** `picks` are the positions RANDOM gives, in order. In the worst case, it always picks the smallest. */
export const RANDOMIZED_SELECT_EXAMPLES = {
  expected: { values: [5, 2, 4, 1, 3], rank: 4, picks: [2, 4, 3] },
  worst: { values: [1, 2, 3, 4, 5], rank: 5, picks: [1, 2, 3, 4] },
};

/** `le` (≤ pivot), `gt` (> pivot), `drop` and `dropSide` (discarded) are positions in A, as are the pointers. `done` is in its final place. */
export type SelectView = {
  arr: number[]; p?: number; r?: number; i: number;
  pivot?: number; j?: number; le: number[]; gt: number[]; done?: number;
  swap?: readonly [from: number, to: number]; drop: number[]; dropSide: number[];
};

/** The positions from and to, and all between them. Empty when from > to. */
const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index);

/** Runs RANDOMIZED-SELECT, which finds the number with the given rank. The values must be different. */
export function randomizedSelectSteps(values: readonly number[], rank: number, picks: readonly number[]): ChipStep<SelectView>[] {
  const steps: ChipStep<SelectView>[] = [], A = [...values], n = A.length;
  let p = 1, r = n, i = rank, calls = 1;

  type Extra = Partial<Pick<ChipStep<SelectView>, "next" | "answer">> & { vars?: ChipVariable[]; view?: Partial<SelectView> };
  const push = (line: string | null, heading: string, text: string, { vars = [], view, ...extra }: Extra = {}) => steps.push(chipStep({
    line, heading, text, ...extra, counters: [["Kall", calls]],
    vars: [["p", p, "p"], ["r", r, "r"], ["i", i, "i"], ...vars],
    figure: { arr: [...A], p, r, i, le: [], gt: [], drop: [...range(1, p - 1), ...range(r + 1, n)], dropSide: [], ...view },
  }));

  /** Line 3: RANDOMIZED-PARTITION. Gives the position of the pivot. */
  function randomizedPartition(pick: number) {
    const x = A[pick - 1], pivot: ChipVariable = ["x", x, "x"];
    push("3", `Random(${indexOf("p", p)}, ${indexOf("r", r)}) = ${indexOf("x", pick)}   ⇒   pivot = A[${indexOf("x", pick)}] = ${valueOf("x", x)}`,
      `Det tilfeldige valget er indeks ${indexOf("x", pick)}. Pivot skal stå på plass ${indexOf("r", r)} før partisjonen.`, { vars: [pivot], view: { pivot: pick } });
    if (pick !== r) {
      exchange(A, pick, r);
      push("3", `bytt A[${indexOf("r", r)}] med A[${indexOf("x", pick)}]`,
        `Pivot ${valueOf("x", x)} står nå på plass ${indexOf("r", r)}. Partisjonen er den samme som i Quicksort.`, { vars: [pivot], view: { pivot: r, swap: [pick, r] } });
    }
    let q = r;
    for (const event of partition(A, p, r)) {
      if (event.kind === "compare") {
        const { i: end, j, isSmall } = event, value = valueOf("j", A[j - 1]);
        push("3", `A[${indexOf("j", j)}] = ${value} ≤ ${valueOf("x", x)}?`,
          isSmall ? `Ja. ${value} hører til den lave delen.` : `Nei. ${value} er større enn pivot, og blir værende til høyre.`,
          { answer: isSmall ? "Ja" : "Nei", vars: [pivot, ["j", j, "j"]], view: { pivot: r, j, le: range(p, end), gt: range(end + 1, j - 1) } });
      } else if (event.kind === "swapped") {
        const { i: end, j } = event;
        push("3", `bytt A[${indexOf("b", end)}] med A[${indexOf("j", j)}]`, `Den lave delen vokser. ${valueOf("i", A[end - 1])} flyttes til venstre.`,
          { vars: [pivot, ["j", j, "j"]], view: { pivot: r, j, swap: [end, j], le: range(p, end), gt: range(end + 1, j) } });
      } else if (event.kind === "placed") {
        q = event.q;
        if (q !== r) push("3", `bytt A[${indexOf("q", q)}] med A[${indexOf("r", r)}]`,
          `Pivot ${valueOf("g", x)} står på sin endelige plass ${indexOf("q", q)}. Alle til venstre er mindre, og alle til høyre er større.`,
          { vars: [["q", q, "q"], pivot], view: { done: q, swap: [q, r], le: range(p, q - 1), gt: range(q + 1, r) } });
      }
    }
    return q;
  }

  /** Every turn is one call. The recursive call is the last thing that happens, so nothing is left to do after it. */
  function select(): number {
    for (let turn = 0; ; turn++, calls++) {
      const isAlone = p === r;
      push("1", `${indexOf("p", p)} == ${indexOf("r", r)}?`, isAlone ? "Bare ett element igjen. Det må være det vi leter etter." : "Mer enn ett element. Vi fortsetter.", {
        answer: isAlone ? "Ja" : "Nei",
        next: [isAlone ? { n: "2", c: "ja", tag: "sant → return" } : { n: "3", c: "nei", tag: "usant → partisjonér" }],
      });
      if (isAlone) {
        push("2", `return A[${indexOf("p", p)}] = ${valueOf("g", A[p - 1])}`, `Det ${indexOf("i", i)}. minste elementet er ${valueOf("g", A[p - 1])}.`, { view: { done: p } });
        return A[p - 1];
      }
      const q = randomizedPartition(picks[turn]), k = q - p + 1;
      const vars: ChipVariable[] = [["q", q, "q"], ["k", k, "k"]];
      const parts = { done: q, le: range(p, q - 1), gt: range(q + 1, r) };
      push("4", `${indexOf("k", k)} = ${indexOf("q", q)} − ${indexOf("p", p)} + 1`, `Pivot er det ${indexOf("k", k)}. minste i A[${indexOf("p", p)} : ${indexOf("r", r)}].`, { vars, view: parts });
      if (i === k) {
        push("5", `${indexOf("i", i)} == ${indexOf("k", k)}?`, "Pivot er det vi leter etter.", { answer: "Ja", next: [{ n: "6", c: "ja", tag: "ja → return" }], vars, view: { done: q } });
        push("6", `return A[${indexOf("q", q)}] = ${valueOf("g", A[q - 1])}`, `Svaret er ${valueOf("g", A[q - 1])}.`, { vars, view: { done: q } });
        return A[q - 1];
      }
      push("5", `${indexOf("i", i)} == ${indexOf("k", k)}?`, `Nei. ${indexOf("i", i)} er ikke ${indexOf("k", k)}.`,
        { answer: "Nei", next: [{ n: "7", c: "nei", tag: "nei → sjekk venstre" }], vars, view: parts });
      if (i < k) {
        push("7", `${indexOf("i", i)} < ${indexOf("k", k)}?`,
          `Det vi leter etter er mindre enn pivot. Vi fortsetter i venstre del A[${indexOf("p", p)} : ${indexOf("r", q - 1)}], og høyre del forkastes.`,
          { answer: "Ja", next: [{ n: "8", c: "ja", tag: "ja → venstre" }], vars, view: { ...parts, dropSide: parts.gt } });
        r = q - 1;
      } else {
        push("7", `${indexOf("i", i)} < ${indexOf("k", k)}?`, `Nei. ${indexOf("i", i)} er større enn ${indexOf("k", k)}, så svaret ligger i høyre del.`,
          { answer: "Nei", next: [{ n: "9", c: "nei", tag: "nei → else" }], vars, view: parts });
        const before = i;
        i -= k;
        p = q + 1;
        push("9", `${indexOf("i", before)} − ${indexOf("k", k)} = ${indexOf("i", i)}`,
          `Pivot og de ${indexOf("k", k)} minste forkastes. Rangen går fra ${indexOf("i", before)} til ${indexOf("i", i)} i høyre del A[${indexOf("p", p)} : ${indexOf("r", r)}].`,
          { vars, view: { ...parts, dropSide: parts.le } });
      }
    }
  }

  push(null, `RS(A, ${indexOf("p", p)}, ${indexOf("r", r)}, ${indexOf("i", i)}):   finn det ${indexOf("i", i)}. minste tallet`, "Vi søker i hele arrayet. Svaret blir det tallet vi returnerer.");
  const result = select();
  // The last step answers the question for the whole array. The rank in the last subarray can be another one, and p and r belong to that subarray.
  Object.assign(steps[steps.length - 1], {
    final: true,
    heading: `Det ${indexOf("i", rank)}. minste tallet er ${valueOf("g", result)}`,
    text: i === rank ? `Svaret er ${valueOf("g", result)}.` : `I siste delarray var den lokale rangen ${indexOf("i", i)}. Svaret gjelder hele A, så det er ${valueOf("g", result)} som returneres.`,
    vars: [["i", rank, "i"]],
    figure: { arr: [...A], i: rank, le: [], gt: [], drop: [], dropSide: [], done: A.indexOf(result) + 1 },
  });
  return steps;
}
