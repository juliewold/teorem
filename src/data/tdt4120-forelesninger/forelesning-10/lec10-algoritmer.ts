// @ts-nocheck
// Forelesning 10: grafene og rene algoritmeskritt for korteste vei fra én node.
// Hvert steg i tidslinjen genereres fra algoritmen selv (prinsipp 10 i pedagogisk standard), ikke skrives for hånd.
// Pseudokodene følger lysarkene for forelesning 10 (forelesn10_kort): Initialize-Single-Source, Relax,
// Dag-Shortest-Paths, Bellman-Ford og Dijkstra. Hvert steg har et felt line med de aktive linjene i pseudokoden.

export const INF = Infinity;

// Graf A: den felles grafen for Bellman-Ford, DAG-Shortest-Paths og Dijkstra med negative kanter.
// Den har to negative kanter, t → z (−4) og x → t (−2), og en sykel mellom t, x og y, men ingen negativ sykel.
// Kantene er i samme rekkefølge som i CLRS 22.4.
export const GRAPH_A = {
  V: ["s", "t", "x", "y", "z"],
  E: [["s", "t", 6], ["s", "y", 7], ["t", "x", 5], ["t", "y", 8], ["t", "z", -4], ["x", "t", -2], ["y", "x", -3], ["y", "z", 9], ["z", "x", 7], ["z", "s", 2]],
  pos: { s: [45, 145], t: [165, 52], x: [285, 52], y: [165, 235], z: [285, 235] }, W: 370, H: 290
};

// Bellman-Ford går gjennom kantene i denne rekkefølgen (samme som CLRS 22.4).
export const BF_ORDER_A = [["t", "x"], ["t", "y"], ["t", "z"], ["x", "t"], ["y", "x"], ["y", "z"], ["z", "x"], ["z", "s"], ["s", "t"], ["s", "y"]];

// DAG-eksemplet (lysark 170): seks noder, med nodene nummerert i topologisk rekkefølge. Nodenavnene er bokstaver:
// a = nummer 1, s = startnoden (nummer 2), og b, c, d, e følger. Kanten d → e (−2) og c → d (−1) er negative.
// a kan ikke nås fra s, og får d = ∞.
export const GRAPH_DAG = {
  V: ["a", "s", "b", "c", "d", "e"],
  E: [["a", "s", 5], ["a", "b", 3], ["s", "b", 2], ["s", "c", 6], ["b", "c", 7], ["b", "d", 4], ["b", "e", 2], ["c", "d", -1], ["c", "e", 1], ["d", "e", -2]],
  pos: { a: [40, 150], s: [120, 60], b: [120, 240], c: [210, 60], d: [210, 240], e: [290, 150] },
  W: 340, H: 300
};

// Dijkstra med negativ kant (lysark 142): fire noder. Kanten a → b (−2) kommer etter at b er ferdig.
// Riktig avstand til c er 2 (s → a → b → c = 3 − 2 + 1), men Dijkstra gir 3.
export const GRAPH_FAIL = {
  V: ["s", "a", "b", "c"],
  E: [["s", "a", 3], ["s", "b", 2], ["a", "b", -2], ["b", "c", 1]],
  pos: { s: [50, 135], a: [170, 50], b: [170, 220], c: [290, 135] },
  W: 340, H: 270
};

// Graf B: en nåbar negativ sykel mellom a og b (sum −1). Brukes til å vise at Bellman-Ford oppdager den.
export const GRAPH_NEG = {
  V: ["s", "a", "b"],
  E: [["s", "a", 2], ["a", "b", 3], ["b", "a", -4]],
  pos: { s: [50, 135], a: [175, 60], b: [300, 135] }
};
export const BF_ORDER_NEG = [["s", "a"], ["a", "b"], ["b", "a"]];

// Graf C: ikke-negative vekter (CLRS 22.6). Brukes til Dijkstra der algoritmen virker.
export const GRAPH_DJ = {
  V: ["s", "t", "x", "y", "z"],
  E: [["s", "t", 10], ["s", "y", 5], ["t", "x", 1], ["t", "y", 2], ["x", "z", 4], ["y", "t", 3], ["y", "x", 9], ["y", "z", 2], ["z", "s", 7], ["z", "x", 6]],
  pos: { s: [45, 145], t: [165, 52], x: [285, 52], y: [165, 235], z: [285, 235] }, W: 370, H: 290
};

// Graf R: den lille grafen for RELAX. Kantene relakseres i den rekkefølgen som står her.
export const GRAPH_R = {
  V: ["s", "a", "b", "c"],
  E: [["s", "a", 4], ["s", "b", 7], ["a", "b", 2], ["b", "c", 3], ["a", "c", 6]],
  pos: { s: [50, 135], a: [175, 55], b: [175, 215], c: [300, 135] }
};
export const RELAX_ORDER = [["s", "a"], ["s", "b"], ["a", "b"], ["s", "b"], ["b", "c"], ["a", "c"]];

export function wOf(G, u, v) {
  const e = G.E.find(([a, b]) => a === u && b === v);
  if (!e) throw new Error("Mangler kant " + u + "→" + v);
  return e[2];
}

function initState(G, s) {
  const d = {}, pi = {};
  G.V.forEach(v => { d[v] = INF; pi[v] = null; });
  d[s] = 0;
  return { d, pi };
}

// Ett steg: kopierer tilstanden, slik at hvert steg kan vises alene.
function frame(st, f) {
  return { ...f, d: { ...st.d }, pi: { ...st.pi } };
}

// RELAX(u, v, w): sammenligner v.d med u.d + w(u, v), og oppdaterer v.d og v.π hvis den nye veien er kortere.
function relax(st, u, v, w) {
  const du = st.d[u], dv = st.d[v], sum = du + w;
  const updated = dv > sum;
  if (updated) { st.d[v] = sum; st.pi[v] = u; }
  return { du, dv, sum, updated };
}

// ---------- Relax: én kant om gangen ----------
export function traceRelax(G, order, s) {
  const st = initState(G, s);
  const F = [frame(st, { line: [], banner: "Start", what: "", phase: "Start" })];
  order.forEach(([u, v]) => {
    const w = wOf(G, u, v);
    const r = relax(st, u, v, w);
    F.push(frame(st, { line: r.updated ? [1, 2, 3] : [1], u, v, w, ...r, phase: null }));
  });
  return F;
}

// ---------- Bellman-Ford ----------
// Linjer i lysarkene: 1 Initialize, 2 for i = 1 to |V| − 1, 3 for each edge, 4 Relax, 5 for each edge,
// 6 if v.d > u.d + w(u, v), 7 return false, 8 return true.
export function traceBF(G, order, s) {
  const st = initState(G, s);
  const n = G.V.length;
  const F = [frame(st, { line: [1], phase: "Initialisering", banner: "Initialize-Single-Source" })];
  let i = 1;
  for (; i <= n - 1; i++) {
    order.forEach(([u, v]) => {
      const w = wOf(G, u, v);
      const r = relax(st, u, v, w);
      F.push(frame(st, { line: [2, 3, 4], u, v, w, ...r, pass: i, phase: "Runde " + i + " av " + (n - 1) }));
    });
  }
  // Kontrollrunden: finnes det fortsatt en kant som kan relakseres?
  let neg = false;
  for (const [u, v] of G.E) {
    const w = wOf(G, u, v);
    const sum = st.d[u] + w;
    const fail = st.d[v] > sum;
    F.push(frame(st, { line: [5, 6], u, v, w, du: st.d[u], dv: st.d[v], sum, updated: fail, check: true, phase: "Kontrollrunde" }));
    if (fail) { neg = true; F.push(frame(st, { line: [7], phase: "Kontrollrunde", result: false, u, v, w, du: st.d[u], dv: st.d[v], sum, updated: true, check: true })); break; }
  }
  if (!neg) F.push(frame(st, { line: [8], phase: "Kontrollrunde", result: true }));
  return F;
}

// ---------- DAG-Shortest-Paths ----------
// Topologisk sortering med DFS (forelesning 8): reversert postorden.
export function topoSort(G) {
  const seen = new Set(), post = [];
  const adj = u => G.E.filter(([a]) => a === u).map(([, b]) => b);
  const dfs = u => {
    seen.add(u);
    adj(u).forEach(v => { if (!seen.has(v)) dfs(v); });
    post.push(u);
  };
  G.V.forEach(u => { if (!seen.has(u)) dfs(u); });
  return post.slice().reverse();
}

export function traceDAG(G, s) {
  const st = initState(G, s);
  const order = topoSort(G);
  const F = [frame(st, { line: [1], phase: "Topologisk sortering", topo: order, banner: "Topologisk sortering" })];
  F.push(frame(st, { line: [2], phase: "Initialisering", topo: order, banner: "Initialize-Single-Source", done: [] }));
  const done = [];
  order.forEach(u => {
    F.push(frame(st, { line: [3], u, phase: "Behandle " + u, topo: order, done: [...done] }));
    G.E.filter(([a]) => a === u).forEach(([, v]) => {
      const w = wOf(G, u, v);
      const r = relax(st, u, v, w);
      F.push(frame(st, { line: [4, 5], u, v, w, ...r, phase: "Behandle " + u, topo: order, done: [...done] }));
    });
    done.push(u);
  });
  F.push(frame(st, { line: [], phase: "Ferdig", topo: order, done: [...done], banner: "Ferdig" }));
  return F;
}

// ---------- Dijkstra ----------
// Linjer: 1 Initialize, 2 S = ∅, 3 Q = ∅, 4–5 Insert alle noder, 6 while Q ≠ ∅, 7 u = Extract-Min(Q),
// 8 S = S ∪ {u}, 9 for each v ∈ Adj[u], 10 Relax(u, v, w), 11 if Relax decreased v.d, 12 Decr-Key(Q, v, v.d).
export function traceDijkstra(G, s) {
  const st = initState(G, s);
  const Q = [];
  const S = [];
  const F = [frame(st, { line: [1], phase: "Initialisering", Q: [...Q], S: [], banner: "Initialize-Single-Source" })];
  F.push(frame(st, { line: [2, 3], phase: "Initialisering", Q: [...Q], S: [], banner: "S = ∅ og Q = ∅" }));
  Q.push(...G.V);
  F.push(frame(st, { line: [4, 5], phase: "Initialisering", Q: [...Q], S: [], banner: "Insert(Q, u) for alle noder" }));
  while (Q.length) {
    // Extract-Min: lavest d i Q. Ved lik d vinner noden som står først i listen.
    let best = 0;
    Q.forEach((x, k) => { if (st.d[x] < st.d[Q[best]]) best = k; });
    const u = Q.splice(best, 1)[0];
    S.push(u);
    F.push(frame(st, { line: [6, 7, 8], u, phase: "Ta ut " + u, Q: [...Q], S: [...S], extract: true }));
    G.E.filter(([a]) => a === u).forEach(([, v]) => {
      const w = wOf(G, u, v);
      const inQ = Q.includes(v);
      const r = relax(st, u, v, w);
      F.push(frame(st, { line: r.updated ? [9, 10, 11, 12] : [9, 10], u, v, w, ...r, inQ, phase: "Ta ut " + u, Q: [...Q], S: [...S] }));
    });
  }
  F.push(frame(st, { line: [], phase: "Ferdig", Q: [], S: [...S], banner: "Ferdig" }));
  return F;
}

// ---------- Hjelpere for figurer ----------
// Den endelige π-kanten fra forelderen til hver node. Brukes til korteste-vei-treet.
export function treeEdges(pi) {
  return Object.keys(pi).filter(v => pi[v] !== null).map(v => [pi[v], v]);
}

// Kjør algoritmen og returner sluttilstanden (for kontroll og figurer).
export function finalState(G, s, algo) {
  const F = algo(G, s);
  const last = F[F.length - 1];
  return { d: last.d, pi: last.pi };
}
