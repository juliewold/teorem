// Forelesning 11: algoritmene som simuleringene bruker. Tidslinjene genereres herfra, slik at pseudokode,
// matriser, variabelpanel og gul boks viser samme tilstand (docs/standarder/tdt4120-pedagogisk-standard.md, prinsipp 10).
// Pseudokodene er lysarkenes (forelesn11_kort): FLOYD-WARSHALL' (én tabell, s. 407), PRINT-ALL-PAIRS-SHORTEST-PATH
// (s. 413–415) og TRANSITIVE-CLOSURE' (s. 65). Eksemplene er lysarkets egne: grafen for Floyd-Warshall (s. 407 og 433)
// og grafen for transitiv lukning (s. 65).
// Noder er nummerert 1..n, og matrisene er 1-indeksert (rad 0 og kolonne 0 brukes ikke).

export const INF = Infinity;

type Matrix<T> = T[][];
/** En kant fra, til og vekten. */
export type WeightedEdge = readonly [from: number, to: number, weight: number];
export type Edge = readonly [from: number, to: number];

// Kantene i eksempelgrafen for Floyd-Warshall (lysark s. 407 og 433). Vekter kan være negative, uten negative sykler.
export const FW_EDGES: WeightedEdge[] = [[1, 2, 3], [1, 3, 8], [1, 5, -4], [2, 4, 1], [2, 5, 7], [3, 2, 4], [4, 1, 2], [4, 3, -5], [5, 4, 6]];

// Kantene i eksempelgrafen for transitiv lukning (lysark s. 65): T(0) på lysarket.
export const TC_EDGES: Edge[] = [[1, 2], [1, 4], [2, 5], [3, 2], [3, 5], [4, 1], [4, 5]];

function emptyMatrix<T>(n: number, fill: T): Matrix<T> {
  const M: Matrix<T> = [];
  for (let i = 0; i <= n; i++) {
    M.push(new Array(n + 1).fill(fill));
  }
  return M;
}

function copyMatrix<T>(M: Matrix<T>): Matrix<T> {
  return M.map(row => row.slice());
}

// Vektmatrisen W: 0 på diagonalen, vekten der det finnes kant, ∞ ellers (CLRS likning 23.1, lysark s. 223).
export function weightMatrix(n: number, edges: readonly WeightedEdge[]) {
  const W = emptyMatrix(n, INF);
  for (let i = 1; i <= n; i++) W[i][i] = 0;
  for (const [u, v, w] of edges) W[u][v] = w;
  return W;
}

// Floyd-Warshall' med én tabell D og én forgjengermatrise Π (lysark s. 407). π er null (NIL) der det ikke finnes forgjenger.
// Hvert steg er én sammenligning i den innerste løkken. Steget har snapshot av D og Π etter steget.
export function floydSteps(n: number, edges: readonly WeightedEdge[]) {
  const W = weightMatrix(n, edges);
  const D = copyMatrix(W);
  const Pi = emptyMatrix<number | null>(n, null);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      Pi[i][j] = i !== j && W[i][j] < INF ? i : null;
    }
  }
  const steps = [];
  for (let k = 1; k <= n; k++) {
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const dik = D[i][k];
        const dkj = D[k][j];
        const via = dik === INF || dkj === INF ? INF : dik + dkj;
        const old = D[i][j];
        const oldPi = Pi[i][j];
        const upd = old > via;
        if (upd) {
          D[i][j] = via;
          Pi[i][j] = Pi[k][j];
        }
        steps.push({
          k, i, j,
          dik, dkj, old, via, upd, newVal: D[i][j], oldPi, newPi: Pi[i][j],
          D: copyMatrix(D), Pi: copyMatrix(Pi)
        });
      }
    }
  }
  return { steps, W, D, Pi };
}

// Transitiv lukning med én tabell T (lysark s. 65, TRANSITIVE-CLOSURE'). t_ij = 1 hvis det finnes en sti fra i til j.
export function transitiveSteps(n: number, edges: readonly Edge[]) {
  const T = emptyMatrix(n, 0);
  for (let i = 1; i <= n; i++) T[i][i] = 1;
  for (const [u, v] of edges) T[u][v] = 1;
  const T0 = copyMatrix(T);
  const steps = [];
  for (let k = 1; k <= n; k++) {
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const tik = T[i][k];
        const tkj = T[k][j];
        const old = T[i][j];
        const and = tik & tkj;
        const nw = old | and;
        T[i][j] = nw;
        steps.push({
          k, i, j,
          tik, tkj, old, and, newVal: nw, upd: nw !== old, T: copyMatrix(T)
        });
      }
    }
  }
  return { steps, T0, T };
}

// PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j) (lysark s. 413–415). Rekursjonen bygger opp stien med «print j» etter kallet.
// Hver linje i pseudokoden gir ett steg, og output er det som er skrevet ut så langt.
type PrintStep = {
  i: number; j: number; depth: number; line: number; kind: "enter" | "print" | "nopath" | "recurse"; out: number[];
  /** Forgjengeren til j, når den finnes. */
  p?: number;
};
export function printSteps(Pi: Matrix<number | null>, i0: number, j0: number) {
  const steps: PrintStep[] = [];
  const out: number[] = [];
  function call(i: number, j: number, depth: number) {
    const here = { i, j, depth };
    if (i === j) {
      steps.push({ ...here, line: 1, out: out.slice(), kind: "enter" });
      out.push(i);
      steps.push({ ...here, line: 2, out: out.slice(), kind: "print" });
      return;
    }
    const p = Pi[i][j];
    if (p === null) {
      steps.push({ ...here, line: 3, out: out.slice(), kind: "nopath" });
      return;
    }
    steps.push({ ...here, line: 3, p, out: out.slice(), kind: "enter" });
    steps.push({ ...here, line: 5, p, out: out.slice(), kind: "recurse" });
    call(i, p, depth + 1);
    out.push(j);
    steps.push({ ...here, line: 6, p, out: out.slice(), kind: "print" });
  }
  call(i0, j0, 0);
  return { steps, out: out.slice() };
}
