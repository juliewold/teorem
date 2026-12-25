export type Variable = readonly [name: string, value: string | number];
export type Phase = { n: number; total: number; name: string };
/** One step in a simulation. `view` is what the figure and the panels show. */
export type TraversalStep<View> = {
  line: readonly string[]; heading: string; text: string; vars: readonly Variable[]; phase?: Phase; final?: boolean; view: View;
};

// Markup for stepText: a value in the chip of its role, a node without a role, and a test that is true or false.
export const value = (role: string, text: string | number) => `{{${role}:${text}}}`;
export const node = (name: string) => value("t", name);
export const isTrue = (text: string) => `[[ok:${text}]]`;
export const isFalse = (text: string) => `[[bad:${text}]]`;
