import type { NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import type { Role } from "./farger";

export type Variable = readonly [name: string, value: string | number | null, role: Role];
/** One step in a simulation. `answer` is the answer to a test, and `next` is the line the test jumps to. All steps have the same variables and counters. */
export type DataStructureStep = {
  line?: string; next?: readonly NextLine[]; heading: string; text: string; answer?: "Ja" | "Nei";
  vars: readonly Variable[]; counters: readonly (readonly [name: string, value: number])[];
};
/** What the run gives for each step. The variables and counters are added in one place. */
export type StepText = Omit<DataStructureStep, "vars" | "counters">;

/** The answer to a test, and the line it jumps to. */
export function branch(isTrue: boolean, whenTrue: readonly [line: string, tag: string], whenFalse?: readonly [line: string, tag: string]): Pick<StepText, "answer" | "next"> {
  const target = isTrue ? whenTrue : whenFalse;
  return { answer: isTrue ? "Ja" : "Nei", next: target && [{ n: target[0], c: isTrue ? "ja" : "nei", tag: `${isTrue ? "sant" : "usant"} → ${target[1]}` }] };
}

/** A key is purple, and a value that is moved or taken out is orange. An empty place is dashed. */
export type CellKind = "plain" | "key" | "out" | "empty";
export type Cell = { value: number | null; kind: CellKind };
/** The cells of a table. `marked` gives the kind of some of them, by index. */
export const cellsOf = (values: readonly (number | null)[], marked: Readonly<Record<number, CellKind | undefined>> = {}): Cell[] =>
  values.map((value, i) => ({ value, kind: value === null ? "empty" : marked[i] ?? "plain" }));
