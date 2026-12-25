import type { Estimates } from "../../korteste-vei/relax";

export type PrintPathStep = {
  action: "print-source" | "missing" | "call" | "print" | "done";
  lines: string[];
  /** The node the current call was given. */
  v: string;
  /** The nodes that are printed so far. */
  output: string[];
};

/** Prints the shortest path from the source to the target by following π. The recursion goes back to the source first. */
export function runPrintPath(pi: Estimates["pi"], source: string, target: string): PrintPathStep[] {
  const steps: PrintPathStep[] = [];
  const output: string[] = [];
  const record = (action: PrintPathStep["action"], lines: string[], v: string) => steps.push({ action, lines, v, output: [...output] });

  const print = (v: string): boolean => {
    if (v === source) {
      output.push(v);
      record("print-source", ["1", "2"], v);
      return true;
    }
    const parent = pi[v];
    if (parent === null) {
      record("missing", ["3", "4"], v);
      return false;
    }
    record("call", ["5"], v);
    const found = print(parent);
    output.push(v);
    record("print", ["6"], v);
    return found;
  };
  if (print(target)) record("done", [], target);
  return steps;
}
