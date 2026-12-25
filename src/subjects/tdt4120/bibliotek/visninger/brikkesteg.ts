import type { NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

/** The role gives the colour, and is the name when it is left out. isIndex tells a position from a value when the name does not. */
export type ChipVariable = readonly [name: string, value: string | number, role?: string, isIndex?: boolean];
/**
 * One step in a simulation where the figure, the variables and the text share the same chips. The heading and the text can hold {{K:value}},
 * a value in the colour of role K, {{pK:value}}, an index in the same colour, and [[K:text]], a variable name. `figure` is what the figure shows.
 */
export type ChipStep<F> = {
  line: string | readonly string[] | null;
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
