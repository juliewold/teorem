import { copyMatrix, newMatrix, startsRound, triples, type Edge, type Indices, type Matrix } from "../../korteste-vei-alle-par/matriser";

/** The cell T[i, j] combined with the way through k. */
export type ClosureComparison = Indices & { tik: number; tkj: number; via: number; old: number; now: number; updated: boolean };
/** The state after one cell. The last step compares nothing: T is finished. */
export type ClosureStep = { lines: string[]; compared: ClosureComparison | null; T: Matrix<number> };

/** Runs Transitive-Closure with one table T, where 1 means that there is a path, and records every cell. */
export function runTransitiveClosure(n: number, edges: readonly Edge[]): ClosureStep[] {
  const T = newMatrix<number>(n, (i, j) => (i > 0 && (i === j || edges.some(([u, v]) => u === i && v === j)) ? 1 : 0));
  const steps: ClosureStep[] = [];
  for (const { i, j, k } of triples(n)) {
    const tik = T[i][k], tkj = T[k][j], via = tik & tkj, old = T[i][j];
    T[i][j] = old | via;
    steps.push({
      lines: [...(startsRound({ i, j, k }) ? ["2", "3", "4"] : []), "5"],
      compared: { i, j, k, tik, tkj, via, old, now: T[i][j], updated: T[i][j] !== old },
      T: copyMatrix(T),
    });
  }
  steps.push({ lines: [], compared: null, T });
  return steps;
}
