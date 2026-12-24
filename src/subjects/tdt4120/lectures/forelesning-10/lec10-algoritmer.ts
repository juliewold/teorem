// @ts-nocheck
// Forelesning 10: grafene og rene algoritmeskritt for korteste vei fra én node.
// Hvert steg i tidslinjen genereres fra algoritmen selv (prinsipp 10 i pedagogisk standard), ikke skrives for hånd.
// Pseudokodene følger lysarkene for forelesning 10 (forelesn10_kort): Initialize-Single-Source, Relax,
// Dag-Shortest-Paths og Bellman-Ford. Dijkstra ligger i fagbiblioteket. Hvert steg har et felt line med de aktive linjene i pseudokoden.

import { initializeSingleSource, relax } from "../../bibliotek/korteste-vei/relax";

// Graf A: Bellman-Ford-eksemplet i CLRS, figur 22.4.
// Den har tre negative kanter: t → z (−4), x → t (−2) og y → x (−3), og en sykel mellom t, x og y, men ingen negativ sykel.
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

// Graf B: en nåbar negativ sykel mellom a og b (sum −1). Brukes til å vise at Bellman-Ford oppdager den.
export const GRAPH_NEG = {
  V: ["s", "a", "b"],
  E: [["s", "a", 2], ["a", "b", 3], ["b", "a", -4]],
  pos: { s: [50, 135], a: [175, 60], b: [300, 135] }
};
export const BF_ORDER_NEG = [["s", "a"], ["a", "b"], ["b", "a"]];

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

// Ett steg: kopierer tilstanden, slik at hvert steg kan vises alene.
function frame(st, f) {
  return { ...f, d: { ...st.d }, pi: { ...st.pi } };
}

// ---------- Relax: én kant om gangen ----------
export function traceRelax(G, order, s) {
  const st = initializeSingleSource(G.V, s);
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
  const st = initializeSingleSource(G.V, s);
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
  const order = topoSort(G);
  const F = [frame({ d: {}, pi: {} }, { line: [1], phase: "Topologisk sortering", topo: order, banner: "Topologisk sortering" })];
  const st = initializeSingleSource(G.V, s);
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
