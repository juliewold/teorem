import type { NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

/** The third one is the role that gives the colour. */
export type ChipVariable = readonly [name: string, value: string | number, role: string];
/**
 * One step in Randomized-Select, Counting-Sort, Radix-Sort and Bucket-Sort. The heading and the text can hold {{K:value}},
 * a value in the colour of role K, and {{pK:value}}, an index in the same colour. `figure` is what the figure shows.
 */
export type ChipStep<F> = {
  line: string | null;
  next: NextLine[];
  heading: string;
  text: string;
  answer: string;
  vars: ChipVariable[];
  counters: (readonly [name: string, value: number])[];
  final?: boolean;
  figure: F;
};
export type NewStep<F> = Pick<ChipStep<F>, "figure"> & Partial<ChipStep<F>>;
/** What is not given, is empty. */
export const chipStep = <F>(step: NewStep<F>): ChipStep<F> => ({ line: null, next: [], heading: "", text: "", answer: "", vars: [], counters: [], ...step });

/** An index and a value in the colour of a role. */
export const indexOf = (role: string, value: string | number) => `{{p${role}:${value}}}`;
export const valueOf = (role: string, value: string | number) => `{{${role}:${value}}}`;
