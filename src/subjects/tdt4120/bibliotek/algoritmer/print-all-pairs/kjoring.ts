import type { Edge, Matrix } from "../../korteste-vei-alle-par/matriser";

export type PrintAllPairsStep = {
  action: "arrive" | "print-source" | "missing" | "look-up" | "call" | "print" | "done";
  lines: string[];
  /** The arguments of the current call. */
  i: number;
  j: number;
  /** The calls that have not returned, with the current one last. */
  calls: Edge[];
  /** The edges into the nodes that are looked up so far. */
  path: Edge[];
  output: number[];
};

/** Prints the shortest path from i to j by following row i of Π. The recursion goes back to i first. */
export function runPrintAllPairs(Pi: Matrix<number | null>, i: number, j: number): PrintAllPairsStep[] {
  const steps: PrintAllPairsStep[] = [];
  const calls: Edge[] = [], path: Edge[] = [], output: number[] = [];
  const record = (action: PrintAllPairsStep["action"], lines: string[], node: number) =>
    steps.push({ action, lines, i, j: node, calls: [...calls], path: [...path], output: [...output] });

  const print = (node: number): boolean => {
    calls.push([i, node]);
    const before = Pi[i][node];
    let found = true;
    if (node === i) {
      record("arrive", ["1"], node);
      output.push(node);
      record("print-source", ["1", "2"], node);
    } else if (before === null) {
      record("missing", ["1", "3", "4"], node);
      found = false;
    } else {
      path.push([before, node]);
      record("look-up", ["1", "3"], node);
      record("call", ["5"], node);
      found = print(before);
      output.push(node);
      record("print", ["6"], node);
    }
    calls.pop();
    return found;
  };
  if (print(j)) record("done", [], j);
  return steps;
}
