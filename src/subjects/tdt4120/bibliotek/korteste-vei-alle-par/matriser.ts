// The nodes are numbered from 1 to n, and the matrices are 1-indexed: row 0 and column 0 are not used.
export type Matrix<T> = T[][];
export type Edge = readonly [from: number, to: number];
export type WeightedEdge = readonly [from: number, to: number, weight: number];
/** The cell being computed, and the node a shorter way can go through. */
export type Indices = { i: number; j: number; k: number };

export function newMatrix<T>(n: number, cell: (i: number, j: number) => T): Matrix<T> {
  return Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => cell(i, j)));
}

export const copyMatrix = <T>(M: Matrix<T>): Matrix<T> => M.map(row => [...row]);

/** W: 0 on the diagonal, the weight where there is an edge, and ∞ elsewhere (CLRS equation 23.1). */
export function weightMatrix(n: number, edges: readonly WeightedEdge[]): Matrix<number> {
  const W = newMatrix(n, (i, j) => (i === j ? 0 : Infinity));
  for (const [u, v, w] of edges) W[u][v] = w;
  return W;
}

/** Every (k, i, j) in the order the three loops visit them. */
export function* triples(n: number): Generator<Indices> {
  for (let k = 1; k <= n; k++) for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) yield { i, j, k };
}
export const startsRound = ({ i, j }: Indices) => i === 1 && j === 1;
