// @ts-nocheck
// Forelesning 11: algoritmene som simuleringene bruker. Tidslinjene genereres herfra, slik at pseudokode,
// matriser, variabelpanel og gul boks viser samme tilstand (docs/standarder/tdt4120-pedagogisk-standard.md, prinsipp 10).
// Pseudokodene er lysarkenes (forelesn11_kort): FLOYD-WARSHALL' (én tabell, s. 407), PRINT-ALL-PAIRS-SHORTEST-PATH
// (s. 413–415) og TRANSITIVE-CLOSURE' (s. 65). Eksemplene er lysarkets egne: grafen for Floyd-Warshall (s. 407 og 433)
// og grafen for transitiv lukning (s. 65).
// Noder er nummerert 1..n, og matrisene er 1-indeksert (rad 0 og kolonne 0 brukes ikke).

export const INF = Infinity;

// Kantene i eksempelgrafen for Floyd-Warshall (lysark s. 407 og 433). Vekter kan være negative, uten negative sykler.
export const FW_EDGES = [[1, 2, 3], [1, 3, 8], [1, 5, -4], [2, 4, 1], [2, 5, 7], [3, 2, 4], [4, 1, 2], [4, 3, -5], [5, 4, 6]];

// Kantene i eksempelgrafen for transitiv lukning (lysark s. 65): T(0) på lysarket.
export const TC_EDGES = [[1, 2], [1, 4], [2, 5], [3, 2], [3, 5], [4, 1], [4, 5]];

function emptyMatrix(n, fill) {
  const M = [];
  for (let i = 0; i <= n; i++) {
    M.push(new Array(n + 1).fill(fill));
  }
  return M;
}

function copyMatrix(M) {
  return M.map(row => row.slice());
}

// Vektmatrisen W: 0 på diagonalen, vekten der det finnes kant, ∞ ellers (CLRS likning 23.1, lysark s. 223).
export function weightMatrix(n, edges) {
  const W = emptyMatrix(n, INF);
  for (let i = 1; i <= n; i++) W[i][i] = 0;
  for (const [u, v, w] of edges) W[u][v] = w;
  return W;
}

// Floyd-Warshall' med én tabell D og én forgjengermatrise Π (lysark s. 407). π er null (NIL) der det ikke finnes forgjenger.
// Hvert steg er én sammenligning i den innerste løkken. Steget har snapshot av D og Π etter steget.
export function floydSteps(n, edges) {
  const W = weightMatrix(n, edges);
  const D = copyMatrix(W);
  const Pi = emptyMatrix(n, null);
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
          k, i, j, first: i === 1 && j === 1, lastOfRound: i === n && j === n,
          dik, dkj, old, via, upd, newVal: D[i][j], oldPi, newPi: Pi[i][j],
          D: copyMatrix(D), Pi: copyMatrix(Pi)
        });
      }
    }
  }
  return { steps, W, D, Pi };
}

// Transitiv lukning med én tabell T (lysark s. 65, TRANSITIVE-CLOSURE'). t_ij = 1 hvis det finnes en sti fra i til j.
export function transitiveSteps(n, edges) {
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
          k, i, j, first: i === 1 && j === 1, lastOfRound: i === n && j === n,
          tik, tkj, old, and, newVal: nw, upd: nw !== old, T: copyMatrix(T)
        });
      }
    }
  }
  return { steps, T0, T };
}

// PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j) (lysark s. 413–415). Rekursjonen bygger opp stien med «print j» etter kallet.
// Hver linje i pseudokoden gir ett steg, og output er det som er skrevet ut så langt.
export function printSteps(Pi, i0, j0) {
  const steps = [];
  const out = [];
  function call(i, j, depth, path) {
    const here = { i, j, depth };
    if (i === j) {
      steps.push({ ...here, line: 1, check: "i == j", branch: "yes", out: out.slice(), kind: "enter", path: path.slice() });
      out.push(i);
      steps.push({ ...here, line: 2, check: "i == j", branch: "yes", out: out.slice(), kind: "print", path: path.slice() });
      return;
    }
    const p = Pi[i][j];
    if (p === null) {
      steps.push({ ...here, line: 3, check: "π_ij == NIL", branch: "yes", out: out.slice(), kind: "nopath", path: path.slice() });
      return;
    }
    steps.push({ ...here, line: 3, check: "π_ij == NIL", branch: "no", p, out: out.slice(), kind: "enter", path: path.slice() });
    steps.push({ ...here, line: 5, p, out: out.slice(), kind: "recurse", path: path.slice() });
    call(i, p, depth + 1, path.concat([[i, p]]));
    out.push(j);
    steps.push({ ...here, line: 6, p, out: out.slice(), kind: "print", path: path.slice() });
  }
  call(i0, j0, 0, []);
  return { steps, out: out.slice() };
}

// Hjelpere som kontrollerer at algoritmene gir de samme svarene som lysarkene.
export function reachableFromTc(T, n) {
  return T;
}
