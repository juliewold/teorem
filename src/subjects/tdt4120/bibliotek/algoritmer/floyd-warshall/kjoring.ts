import { copyMatrix, newMatrix, startsRound, triples, weightMatrix, type Indices, type Matrix, type WeightedEdge } from "../../korteste-vei-alle-par/matriser";

/** The cell D[i, j] compared with the way through k, and π_ij before and after. */
export type FloydComparison = Indices & { dik: number; dkj: number; via: number; old: number; now: number; updated: boolean; oldPi: number | null; nowPi: number | null };
/** The state after one comparison. The last step compares nothing: D and Π are finished. */
export type FloydStep = { lines: string[]; compared: FloydComparison | null; D: Matrix<number>; Pi: Matrix<number | null> };

/** Runs Floyd-Warshall with one table D and one table Π (null is NIL), and records every comparison. */
export function runFloydWarshall(n: number, edges: readonly WeightedEdge[]): FloydStep[] {
  const D = weightMatrix(n, edges);
  const Pi = newMatrix<number | null>(n, (i, j) => (i > 0 && j > 0 && i !== j && D[i][j] < Infinity ? i : null));
  const steps: FloydStep[] = [];
  const record = (lines: string[], compared: FloydComparison | null) => steps.push({ lines, compared, D: copyMatrix(D), Pi: copyMatrix(Pi) });

  for (const { i, j, k } of triples(n)) {
    const dik = D[i][k], dkj = D[k][j], via = dik + dkj;
    const old = D[i][j], oldPi = Pi[i][j];
    const updated = old > via;
    if (updated) {
      D[i][j] = via;
      Pi[i][j] = Pi[k][j];
    }
    record([...(startsRound({ i, j, k }) ? ["2", "3", "4"] : []), "5", ...(updated ? ["6", "7"] : [])],
      { i, j, k, dik, dkj, via, old, now: D[i][j], updated, oldPi, nowPi: Pi[i][j] });
  }
  record([], null);
  return steps;
}
