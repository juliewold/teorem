/** Line numbers are strings when several procedures share one listing, for example "M3". */
export type LineNo = string | number;
/** One line of pseudocode. `n` identifies the line for the steps, `ln` is the number shown when it differs from `n`. */
export type CodeLine = { hdr?: boolean; n?: LineNo; ln?: number; t: string; m?: string };
/** The code as plain text, without headings. Lesson pages indent by four characters where the code window uses two. */
export const lessonLines = (code: readonly CodeLine[]) => code.filter(line => !line.hdr).map(({ t }) => t.replace(/^ +/, "$&$&"));
/** The line a test jumps to: "ja" when the test is true, "nei" when it is false. */
export type NextLine = { n: LineNo; c: "ja" | "nei"; tag?: string };

type StepWithLine = { line?: LineNo | readonly LineNo[] | null; final?: boolean };
const linesOf = ({ line }: StepWithLine) => [line ?? []].flat();
/** The lines to mark in a step. The last step often runs no line of its own, so the last line that ran stays marked. */
export function activeLines(steps: readonly StepWithLine[], step: StepWithLine): LineNo[] {
  if (!step.final) return linesOf(step);
  const ran = steps.slice(0, steps.indexOf(step) + 1).map(linesOf).findLast(lines => lines.length);
  return ran?.slice(-1) ?? [];
}
