import { chipStep, indexOf, valueOf, type ChipStep, type ChipVariable, type NewStep } from "../../visninger/brikkesteg";

/** The array from the slides. */
export const COUNTING_SORT_EXAMPLE = { values: [2, 0, 2, 3, 0, 1], k: 3 };

/** `jA` is the position we read in A, `cIdx` the cell in C, and `pos` the position we write to in B. `mark` tells equal values apart. */
export type CountingSortView = {
  A: readonly number[]; mark: string[]; C: number[]; B: ({ v: number; mark: string } | null)[];
  jA?: number; cIdx?: number; pos?: number; done?: boolean;
};
/** Runs Counting-Sort on whole numbers from 0 to k. */
export function countingSortSteps(A: readonly number[], k: number) {
  const n = A.length;
  const marks = A.map((value, index) => "′".repeat(A.slice(0, index).filter(earlier => earlier === value).length));
  const out: ChipStep<CountingSortView>[] = [];
  const C: number[] = new Array(k + 1).fill(0);
  const B: CountingSortView["B"] = new Array(n).fill(null);
  const push = (o: NewStep<CountingSortView>) => out.push(chipStep(o));
  const fig = (o: Partial<CountingSortView> = {}): CountingSortView => ({ A, mark: marks, C: C.slice(), B: B.slice(), ...o });
  const vars = (extra: ChipVariable[] = []): ChipVariable[] => [["n", n, "n"], ["k", k, "k"], ...extra];

  push({
    line: "1", heading: `C[${indexOf("C", 0)} : ${indexOf("C", k)}] = ${valueOf("C", 0)},   B[${indexOf("B", 1)} : ${indexOf("B", n)}] er tom`,
    text: `Vi lager en teller-tabell C med en plass for hver verdi ${valueOf("C", 0)} til ${indexOf("k", k)}, og en tom tabell B for resultatet.`,
    vars: vars(), counters: [],
    figure: fig()
  });

  push({
    line: "3", heading: `C[${indexOf("C", 0)} : ${indexOf("C", k)}] = ${valueOf("C", 0)}`, text: "Alle tellerne starter på null.",
    vars: vars(), counters: [], figure: fig()
  });

  // Counting
  for (let j = 1; j <= n; j++) {
    const v = A[j - 1];
    const before = C[v];
    C[v] = before + 1;
    push({
      line: "5", heading: `C[A[{{pj:${j}}}]] = C[{{pC:${v}}}] = {{C:${before}}} + 1 = {{C:${C[v]}}}`,
      text: `Verdien {{A:${v}}} har nå talt {{C:${C[v]}}} gang${C[v] === 1 ? "" : "er"} så langt.`,
      vars: vars([["j", j, "j"], ["A[j]", v, "A"]]), counters: [["Talt", j]],
      figure: fig({ jA: j, cIdx: v })
    });
  }

  // Running sums
  for (let i = 1; i <= k; i++) {
    const before = C[i];
    C[i] = C[i] + C[i - 1];
    push({
      line: "7", heading: `C[{{pi:${i}}}] = {{C:${before}}} + {{C:${C[i - 1]}}} = {{C:${C[i]}}}`,
      text: `C[{{pi:${i}}}] er nå antall elementer ≤ {{pi:${i}}}. Det er den siste plassen for verdi {{pi:${i}}} i B.`,
      vars: vars([["i", i, "i"]]), counters: [["Talt", n]],
      figure: fig({ cIdx: i })
    });
  }

  // Placing the elements, from the last one
  for (let j = n; j >= 1; j--) {
    const v = A[j - 1];
    const pos = C[v];
    B[pos - 1] = { v, mark: marks[j - 1] };
    push({
      line: "9", heading: `B[C[A[{{pj:${j}}}]]] = B[{{pC:${v}}}] = B[{{pB:${pos}}}] = {{A:${v}${marks[j - 1]}}}`,
      text: `Element {{pj:${j}}} har verdi {{A:${v}${marks[j - 1]}}}, og legges på plass {{pB:${pos}}} i B.`,
      vars: vars([["j", j, "j"], ["A[j]", v, "A"], ["C[A[j]]", pos, "C"]]), counters: [["Plassert", n - j + 1]],
      figure: fig({ jA: j, cIdx: v, pos })
    });
    C[v] = C[v] - 1;
    push({
      line: "10", heading: `C[A[{{pj:${j}}}]] = C[{{pC:${v}}}] = {{C:${C[v] + 1}}} − 1 = {{C:${C[v]}}}`,
      text: `Neste plass for verdi {{A:${v}}} er nå {{pB:${C[v]}}}. Den brukes av neste {{A:${v}}} som plasseres.`,
      vars: vars([["j", j, "j"], ["A[j]", v, "A"], ["C[A[j]]", C[v], "C"]]), counters: [["Plassert", n - j + 1]],
      figure: fig({ jA: j, cIdx: v })
    });
  }

  push({
    line: "11", final: true, heading: `B = ⟨${B.map(x => x && valueOf("g", x.v + x.mark)).join(", ")}⟩`,
    text: "Algoritmen har sortert A. Hver verdi ble plassert én gang, og like verdier står i samme rekkefølge som i A.",
    vars: vars(), counters: [["Plassert", n]],
    figure: fig({ done: true })
  });
  return out;
}
