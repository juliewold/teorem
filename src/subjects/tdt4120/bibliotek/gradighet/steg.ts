import type { NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

/** `role` gives the colour when it is not the name of the variable. */
export type Variable = readonly [name: string, value: string | number, role?: string];
/** One step in a simulation. `answer` is the answer to a test, and `next` is the line the test jumps to. */
export type GreedyStep = {
  line?: string | readonly string[]; vars: readonly Variable[]; heading: string; text: string; answer?: string; final?: boolean;
  next?: readonly NextLine[]; counters?: readonly (readonly [name: string, value: number])[];
};

const WORDS = ["Ingen", "Én", "To", "Tre", "Fire", "Fem", "Seks", "Sju", "Åtte", "Ni", "Ti", "Elleve", "Tolv"];
/** A number at the start of a sentence. */
export const countWord = (n: number) => WORDS[n] ?? String(n);
