// @ts-nocheck
// Forelesning 8: simuleringene for BFS, DFS, H9, topologisk sortering og SCC.
// Alle bruker den samme grafen A–E der det går (BFS, DFS, H9), og den samme rammen som forelesning 7 (Sim8).
// Pseudokodene er lysarkenes (forelesn08_kort). H9 har ingen offisiell pseudokode, og får derfor en prioritetskø i stedet.
import * as React from "react";
import { Sim8 } from "./lec8-felles";
import { VCOL8, WIN8, TabellBoks, Rekke8 } from "./lec8-farger";

// Kantfarger for klassifisering. Variabelfargene er brukt til variablene, så kantene bruker egne farger.
export const EDGE = { tree: "var(--v-r)", back: "#dc2626", fwd: "var(--v-q)", cross: "var(--v-y)", cur: "#facc15", plain: "#94a3b8" };
export const KIND_NAME = { tree: "trekant", back: "bakoverkant", fwd: "forover-kant", cross: "kryss-kant" };
const STATE = {
  w: { fill: "#ffffff", stroke: "#475569", text: "#0f172a" },
  g: { fill: "#9ca3af", stroke: "#374151", text: "#0f172a" },
  b: { fill: "#111827", stroke: "#111827", text: "#ffffff" }
};
const COMP_COL = ["#2563eb", "#16a34a", "#ca8a04", "#0891b2", "#ea580c", "#4d7c0f"];
const VV = (name, val) => [name, val];
const R = 22;

// ---------- Tegning ----------
// nodes: {id, x, y, label, state: "w"|"g"|"b", ringU, ringV, sub: [[tekst, nøkkel]], subAt, tag}
// edges: {u, v, kind: "tree"|"back"|"fwd"|"cross"|"cur"|"plain"}
export function Graph({ nodes, edges, W = 380, H = 280, directed = false, groups = [], radius }) {
  const Rr = radius || R;
  const P = {};
  nodes.forEach(n => { P[n.id] = n; });
  const has = new Set(edges.map(e => e.u + ">" + e.v));
  const kinds = Object.keys(EDGE);
  const ends = (a, b, off) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off;
    return { x1: a.x + ux * (Rr + 2) + nx, y1: a.y + uy * (Rr + 2) + ny, x2: b.x - ux * (Rr + 3) + nx, y2: b.y - uy * (Rr + 3) + ny };
  };
  const subPos = n => {
    const at = n.subAt || "right";
    if (at === "left") return { x: n.x - Rr - 6, y: n.y - 7, anchor: "end" };
    if (at === "below") return { x: n.x, y: n.y + Rr + 16, anchor: "middle" };
    if (at === "above") return { x: n.x, y: n.y - Rr - 8, anchor: "middle" };
    return { x: n.x + Rr + 6, y: n.y - 7, anchor: "start" };
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Graf">
      <defs>
        {kinds.map(k => (
          <marker key={k} id={"a8-" + k} markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" refX="10" refY="5.5" orient="auto">
            <path d="M0,0 L11,5.5 L0,11 z" style={{ fill: EDGE[k] }} />
          </marker>
        ))}
      </defs>
      {groups.map((g, i) => {
        const xs = g.pts.map(p => p.x), ys = g.pts.map(p => p.y);
        const pad = Rr + 9, padB = Rr + 26;
        return <rect key={"g" + i} x={Math.min(...xs) - pad} y={Math.min(...ys) - pad} width={Math.max(...xs) - Math.min(...xs) + 2 * pad} height={Math.max(...ys) - Math.min(...ys) + pad + padB} rx="14" fill={g.color} fillOpacity="0.10" stroke={g.color} strokeWidth="2" strokeDasharray="6 4" />;
      })}
      {edges.map((e, i) => {
        const a = P[e.u], b = P[e.v];
        if (!a || !b) return null;
        const k = e.kind || "plain";
        const w = k === "cur" ? 4.5 : k === "plain" ? 2 : 3;
        const mk = directed ? "url(#a8-" + k + ")" : undefined;
        if (e.u === e.v) {
          return <path key={i} d={`M${a.x + 10},${a.y - Rr + 1} C${a.x + 56},${a.y - 40} ${a.x + 56},${a.y + 28} ${a.x + 10},${a.y + Rr - 1}`} fill="none" style={{ stroke: EDGE[k] }} strokeWidth={w} markerEnd={mk} />;
        }
        const off = directed && has.has(e.v + ">" + e.u) ? 7 : 0;
        const s = ends(a, b, off);
        return <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} style={{ stroke: EDGE[k] }} strokeWidth={w} markerEnd={mk} strokeLinecap="round" />;
      })}
      {nodes.map(n => {
        const st = STATE[n.state || "w"];
        const fs = String(n.label).length > 2 ? 12 : 16;
        const sp = subPos(n);
        return (
          <g key={n.id}>
            {n.ringV && <circle cx={n.x} cy={n.y} r={Rr + 11} fill="none" strokeWidth="2.5" strokeDasharray="4 3" style={{ stroke: VCOL8.v }} />}
            {n.ringU && <circle cx={n.x} cy={n.y} r={Rr + 6} fill="none" strokeWidth="3" strokeDasharray="5 3" style={{ stroke: VCOL8.u }} />}
            <circle cx={n.x} cy={n.y} r={Rr} strokeWidth={2} style={{ fill: st.fill, stroke: st.stroke }} />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight="800" style={{ fill: st.text }}>{n.label}</text>
            {n.tag && <text x={n.x} y={n.y - Rr - 9} textAnchor="middle" fontSize="12" fontWeight="800" style={{ fill: VCOL8.s }}>{n.tag}</text>}
            {n.sub && (
              <text x={sp.x} y={sp.y} textAnchor={sp.anchor} fontSize="13" fontWeight="800" strokeWidth="4" paintOrder="stroke" style={{ stroke: "var(--surface)" }}>
                {n.sub.map((p, k) => <tspan key={k} style={{ fill: VCOL8[p[1]] }}>{p[0]}</tspan>)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Felles graf for BFS, DFS og H9 ----------
// Én liten rettet graf: 5 noder og 7 kanter. Startnoden er A, som er s i pseudokoden.
// Kantene viser alle fire kanttyper i DFS: trekant (A→B→C→D), bakoverkant (D→A), forover-kant (A→C) og kryss-kant (E→D).
export const EX_V = ["A", "B", "C", "D", "E"];
export const EX_ADJ = { A: ["B", "C", "E"], B: ["C"], C: ["D"], D: ["A"], E: ["D"] };
export const EX_POS = { A: [70, 140], B: [230, 40], C: [400, 140], D: [230, 240], E: [70, 240] };
export const EX_EDGES = [["A", "B"], ["A", "C"], ["A", "E"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "D"]];
const EX_H = 300;
const EX_W = 490;
const EX_SUB = { A: "left", B: "right", C: "right", D: "below", E: "below" };

// ---------- Ramme som er felles for alle simuleringene ----------
function descOf(notes) { return notes; }
function Lec8Sim({ title, steps, codeLines, figure, extra, extraH, aside, figW, figH, minYellow, maxScale }) {
  return (
    <Sim8
      title={title}
      steps={steps}
      code={codeLines}
      macTitle={codeLines && codeLines[0] ? codeLines[0].t : "Pseudokode"}
      noCode={!codeLines}
      renderFigure={st => figure(st)}
      extra={extra || null}
      extraH={extraH || 0}
      aside={aside}
      figW={figW || 520}
      figH={figH || 300}
      maxScale={maxScale || 1.2}
      minYellow={minYellow || 96}
    />
  );
}

// ---------- BFS (pensum, appendiks F og lysark 189–212) ----------
export const BFS_CODE = [
  { hdr: true, t: "BFS(G, s)" },
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V − {s}" },
  { n: "2", ln: 2, t: "  u.color = white" },
  { n: "3", ln: 3, t: "  u.d = ∞" },
  { n: "4", ln: 4, t: "  u.π = NIL" },
  { n: "5", ln: 5, t: "s.color = gray" },
  { n: "6", ln: 6, t: "s.d = 0" },
  { n: "7", ln: 7, t: "s.π = NIL" },
  { n: "8", ln: 8, t: "Q = ∅" },
  { n: "9", ln: 9, t: "Enqueue(Q, s)" },
  { n: "10", ln: 10, t: "while Q ≠ ∅" },
  { n: "11", ln: 11, t: "  u = Dequeue(Q)" },
  { n: "12", ln: 12, t: "  for each v ∈ G.Adj[u]" },
  { n: "13", ln: 13, t: "    if v.color == white" },
  { n: "14", ln: 14, t: "      v.color = gray" },
  { n: "15", ln: 15, t: "      v.d = u.d + 1" },
  { n: "16", ln: 16, t: "      v.π = u" },
  { n: "17", ln: 17, t: "      Enqueue(Q, v)" },
  { n: "18", ln: 18, t: "  u.color = black" }
];

function bfsSteps() {
  const out = [];
  const color = {}, d = {}, pi = {};
  const tree = new Set();
  let Q = [], u = null, v = null, cur = null;
  const snap = (line, banner, what, why) => {
    out.push({
      line, banner, what: what || "", why: why || "", phase: null,
      vars: [VV("u", u || "–"), VV("v", v || "–"), VV("Q", Q.length ? Q.join(" ") : "∅")],
      view: { color: { ...color }, d: { ...d }, pi: { ...pi }, Q: [...Q], u, v, cur, tree: new Set(tree) }
    });
  };
  for (const x of EX_V) if (x !== "A") { color[x] = "w"; d[x] = "∞"; pi[x] = "NIL"; }
  snap(["1", "2", "3", "4"], "Alle noder unntatt A er hvite", "Hvit betyr at noden ikke er oppdaget. d = ∞ betyr at vi ikke har nådd den.");
  color.A = "g"; d.A = 0; pi.A = "NIL";
  snap(["5", "6", "7"], "A blir grå: d[A] = 0", "Grå betyr oppdaget, men ikke ferdig. A er startnoden s.");
  Q = ["A"];
  snap(["8", "9"], "Q = A", "Køen er først inn, først ut. Bare A er i køen.");
  while (Q.length) {
    u = Q.shift(); v = null; cur = null;
    snap(["10", "11"], `u = ${u} tas ut først`, `${u} er først i køen, så den ble oppdaget først. Vi sjekker naboene.`);
    for (const w of EX_ADJ[u]) {
      v = w; cur = u + ">" + w;
      if (color[w] === "w") {
        color[w] = "g"; d[w] = d[u] + 1; pi[w] = u; Q.push(w); tree.add(u + ">" + w);
        snap(["12", "13", "14", "15", "16", "17"], `v = ${w} er hvit`, `d[${w}] = ${d[w]} og π[${w}] = ${u}. ${w} legges bakerst i køen.`);
      } else {
        snap(["12", "13"], `v = ${w} er ${color[w] === "g" ? "grå" : "svart"}`, `Den er allerede oppdaget, så vi gjør ingenting.`);
      }
    }
    color[u] = "b"; v = null; cur = null;
    snap(["18"], `u = ${u} er svart`, `Alle naboene til ${u} er sjekket. Svart betyr ferdig.`);
  }
  u = null; v = null; cur = null;
  snap([], "Køen er tom", "d er antall kanter fra A. Til D: A → C → D, altså d[D] = 2.");
  return out;
}
export const BFS_STEPS = bfsSteps();

function bfsFig(view) {
  const nodes = EX_V.map(x => ({
    id: x, x: EX_POS[x][0], y: EX_POS[x][1], label: x,
    state: view.color[x] === "g" ? "g" : view.color[x] === "b" ? "b" : "w",
    ringU: view.u === x, ringV: view.v === x,
    tag: x === "A" ? "start" : undefined,
    subAt: EX_SUB[x],
    sub: view.d[x] !== undefined ? [["d=" + view.d[x], "d"]] : undefined
  }));
  const edges = EX_EDGES.map(([a, b]) => {
    const k = a + ">" + b;
    const kind = view.cur === k ? "cur" : view.tree.has(k) ? "tree" : "plain";
    return { u: a, v: b, kind };
  });
  return <Graph nodes={nodes} edges={edges} W={EX_W} H={EX_H} directed />;
}

function BfsExtra(st) {
  const view = st.view;
  return (
    <>
      <Rekke8 tittel="Kø Q" items={view.Q} color={VCOL8.Q} tom="Q er tom" venstre="front →" hoyre="← bak" />
      <TabellBoks ids={EX_V} rows={[
        { label: "d", key: "d", get: x => (view.d[x] !== undefined ? view.d[x] : "∞") },
        { label: "π", key: "pi", get: x => (view.pi[x] !== undefined ? view.pi[x] : "–") }
      ]} />
    </>
  );
}

export function SimBFS() {
  return (
    <Lec8Sim
      title="BFS fra A: kø, d og π"
      steps={BFS_STEPS}
      codeLines={BFS_CODE}
      figure={st => bfsFig(st.view)}
      extra={BfsExtra}
      extraH={150}
    />
  );
}

// ---------- DFS (pensum, lysark 80–106) ----------
export const DFS_CODE = [
  { hdr: true, t: "DFS(G)" },
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V" },
  { n: "2", ln: 2, t: "  u.color = white" },
  { n: "3", ln: 3, t: "  u.π = nil" },
  { n: "4", ln: 4, t: "time = 0" },
  { n: "5", ln: 5, t: "for each vertex u ∈ G.V" },
  { n: "6", ln: 6, t: "  if u.color == white" },
  { n: "7", ln: 7, t: "    DFS-Visit(G, u)" },
  { hdr: true, t: "DFS-Visit(G, u)" },
  { n: "V1", ln: 1, t: "time = time + 1" },
  { n: "V2", ln: 2, t: "u.d = time" },
  { n: "V3", ln: 3, t: "u.color = gray" },
  { n: "V4", ln: 4, t: "for each v ∈ G.Adj[u]" },
  { n: "V5", ln: 5, t: "  if v.color == white" },
  { n: "V6", ln: 6, t: "    v.π = u" },
  { n: "V7", ln: 7, t: "    DFS-Visit(G, v)" },
  { n: "V8", ln: 8, t: "time = time + 1" },
  { n: "V9", ln: 9, t: "u.f = time" },
  { n: "V10", ln: 10, t: "u.color = black" }
];

// Felles motor for DFS. countComp: tell komponenter (SCC fase 4). topo: sett inn i listen når noden er ferdig.
function dfsEngine(o) {
  const X = {
    out: o.out, V: o.V, ADJ: o.ADJ, color: {}, d: {}, f: {}, pi: {}, ek: {}, time: 0, stack: [], list: o.topo ? [] : null,
    comp: {}, compNo: -1, countComp: !!o.countComp, u: null, v: null, edge: null, topo: !!o.topo, gt: !!o.gt, phase: o.phase || null,
    lastSkip: false, skipNames: []
  };
  const snap = (line, banner, what, why) => {
    const groups = [];
    if (X.countComp) {
      for (let k = 0; k <= X.compNo; k++) {
        const members = X.V.filter(x => X.comp[x] === k);
        if (members.length && members.every(x => X.color[x] === "b")) groups.push({ k, members });
      }
    }
    X.out.push({
      line, banner, what: what || "", why: why || "", phase: X.phase,
      vars: [VV("time", X.time), VV("u", X.u || "–"), VV("v", X.v || "–")],
      view: {
        color: { ...X.color }, d: { ...X.d }, f: { ...X.f }, pi: { ...X.pi }, ek: { ...X.ek }, stack: [...X.stack],
        list: X.list ? [...X.list] : null, comp: { ...X.comp }, groups, u: X.u, v: X.v, edge: X.edge, gt: X.gt, topo: X.topo, V: X.V, order: o.order || null
      }
    });
    X.lastSkip = false;
  };
  const visit = u => {
    X.time++; X.d[u] = X.time; X.color[u] = "g"; X.stack.push(u); X.u = u; X.v = null; X.edge = null;
    if (X.countComp) X.comp[u] = X.compNo;
    snap(["V1", "V2", "V3"], `DFS-Visit(${u}): time = ${X.time}, d[${u}] = ${X.time}`, `${u} blir grå: oppdaget, men ikke ferdig.`);
    for (const v of X.ADJ[u]) {
      X.v = v; X.edge = u + ">" + v;
      if (X.color[v] === "w") {
        X.pi[v] = u; X.ek[X.edge] = "tree";
        snap(["V4", "V5", "V6", "V7"], `v = ${v} er hvit: π[${v}] = ${u}`, `Vi går til ${v} med DFS-Visit(${v}). ${u} venter til den er ferdig.`);
        visit(v);
        X.u = u; X.v = v; X.edge = u + ">" + v;
      } else {
        const kind = X.color[v] === "g" ? "back" : X.d[v] > X.d[u] ? "fwd" : "cross";
        X.ek[X.edge] = kind;
        const hva = kind === "back" ? `${v} er grå, så den ligger på kallstakken` : kind === "fwd" ? `d[${v}] > d[${u}]: ${v} er besøkt via en annen gren` : `d[${v}] < d[${u}]: ${v} ble ferdig i en annen gren`;
        snap(["V4", "V5"], `v = ${v} er ${X.color[v] === "g" ? "grå" : "svart"}: ${KIND_NAME[kind]}`, hva);
      }
    }
    X.time++; X.f[u] = X.time; X.color[u] = "b"; X.stack.pop(); X.u = u; X.v = null; X.edge = null;
    if (X.topo) {
      X.list.unshift(u);
      snap(["V8", "V9", "V10", "T2"], `${u} er ferdig: f[${u}] = ${X.time}`, `${u} settes først i listen. Svart betyr ferdig.`);
    } else {
      snap(["V8", "V9", "V10"], `${u} er ferdig: f[${u}] = ${X.time}`, `Svart betyr ferdig. Alle naboene til ${u} er sjekket.`);
    }
    X.u = X.stack[X.stack.length - 1] || null;
  };
  // Den ytre løkken. Flere svarte noder etter hverandre slås sammen til ett steg.
  const outer = (list, startLines, skipLines) => {
    for (const u of list) {
      if (X.color[u] === "w") {
        if (X.countComp) X.compNo++;
        snap(startLines, `${u} er hvit: DFS-Visit(${u})`, X.countComp ? "Hver DFS-Visit fra toppnivå i denne fasen blir én komponent." : `Ny DFS-Visit fra en hvit node.`);
        visit(u);
      } else if (X.lastSkip) {
        X.skipNames.push(u);
        X.out[X.out.length - 1].banner = `${X.skipNames.join(", ")}: svarte, hopp over`;
      } else {
        X.skipNames = [u];
        snap(skipLines, `${u} er svart: hopp over`, "Den er allerede besøkt.");
        X.lastSkip = true;
      }
    }
  };
  const init = startLines => {
    for (const u of X.V) { X.color[u] = "w"; X.pi[u] = "NIL"; }
    snap(startLines, "Alle noder er hvite, og time = 0", "Hvit betyr ikke oppdaget. Klokken går opp ved hver start (d) og hver slutt (f).");
  };
  return { X, snap, init, outer, visit };
}

export const DFS_STEPS = (() => {
  const out = [];
  const e = dfsEngine({ out, V: EX_V, ADJ: EX_ADJ });
  e.init(["1", "2", "3", "4"]);
  e.outer(EX_V, ["5", "6", "7"], ["5", "6"]);
  e.snap([], "DFS er ferdig", "Alle noder er svarte. Tidspunktene står i tabellen under figuren.");
  return out;
})();

// Figur for DFS-varianter. POS og EDGES bestemmer plasseringen.
function dfsFig(view, V, POS, EDGES, H, o = {}) {
  const edges = view.gt ? EDGES.map(([a, b]) => [b, a]) : EDGES;
  const nodes = V.map(x => {
    const sub = [];
    if (view.d[x] !== undefined) sub.push(["d=" + view.d[x], "d"]);
    if (view.f[x] !== undefined) sub.push([(view.d[x] !== undefined ? " " : "") + "f=" + view.f[x], "f"]);
    return {
      id: x, x: POS[x][0], y: POS[x][1], label: x,
      state: view.color[x] === "g" ? "g" : view.color[x] === "b" ? "b" : "w",
      ringU: view.u === x, ringV: view.v === x,
      sub: sub.length && !o.noSub ? sub : undefined,
      subAt: o.sub ? o.sub[x] : undefined
    };
  });
  const es = edges.map(([a, b]) => {
    const k = a + ">" + b;
    const kind = view.edge === k ? "cur" : view.ek[k] || "plain";
    return { u: a, v: b, kind };
  });
  const groups = (view.groups || []).map(g => ({ pts: g.members.map(x => ({ x: POS[x][0], y: POS[x][1] })), color: COMP_COL[g.k % COMP_COL.length] }));
  return <Graph nodes={nodes} edges={es} W={o.W || 380} H={H} directed groups={groups} radius={o.radius} />;
}

function DfsExtra(st) {
  const view = st.view;
  return (
    <>
      <Rekke8 tittel="Kallstakk S" items={view.stack} color={VCOL8.S} tom="ingen kall i gang" venstre="bunn →" hoyre="← topp" />
      <TabellBoks ids={EX_V} rows={[
        { label: "d", key: "d", get: x => (view.d[x] !== undefined ? view.d[x] : "–") },
        { label: "f", key: "f", get: x => (view.f[x] !== undefined ? view.f[x] : "–") },
        { label: "π", key: "pi", get: x => (view.pi[x] !== undefined ? view.pi[x] : "–") }
      ]} />
    </>
  );
}

export function SimDFS() {
  return (
    <Lec8Sim
      title="DFS fra A: d, f og kantklassifisering"
      steps={DFS_STEPS}
      codeLines={DFS_CODE}
      figure={st => dfsFig(st.view, EX_V, EX_POS, EX_EDGES, EX_H, { W: EX_W, sub: EX_SUB })}
      extra={DfsExtra}
      extraH={150}
    />
  );
}

// ---------- H9: traversering med vilkårlig prioritetskø (appendiks F) ----------
// Samme graf og startnode som BFS. Køen tar ut lavest prioritet i stedet for den eldste noden.
// Prioriteten er valgt her, og den er ikke en del av BFS. Hele grafen blir besøkt, uansett prioritet.
const H9_PRI = { A: 0, B: 3, C: 1, D: 4, E: 2 };
function h9Steps() {
  const out = [];
  const color = {}, pq = [], order = {};
  let k = 0, u = null;
  const snap = (banner, what, why) => {
    out.push({
      line: null, banner, what: what || "", why: why || "", phase: null,
      vars: [VV("u", u || "–"), VV("Q", pq.length ? pq.map(x => x + ":" + H9_PRI[x]).join(" ") : "∅")],
      view: { color: { ...color }, pq: [...pq], order: { ...order }, u }
    });
  };
  for (const x of EX_V) color[x] = "w";
  snap("Startnoden A legges i prioritetskøen", "Lavest tall tas ut først. Tallene er valgt her, og de er ikke en del av BFS.", "Med en kø (FIFO) ville B tatt ut før C.");
  color.A = "g"; pq.push("A");
  snap("A er grå og i køen", `Køen har bare A, med p = ${H9_PRI.A}.`);
  while (pq.length) {
    pq.sort((a, b) => H9_PRI[a] - H9_PRI[b]);
    u = pq.shift(); k++; order[u] = k;
    snap(`u = ${u} tas ut: lavest prioritet (${H9_PRI[u]})`, `Det er ${k}. node vi besøker. Den som ble oppdaget først, er ikke nødvendigvis den som tas ut.`);
    const newNodes = EX_ADJ[u].filter(w => color[w] === "w");
    for (const w of newNodes) { color[w] = "g"; pq.push(w); }
    color[u] = "b";
    snap(newNodes.length ? `Hvite naboer legges i køen: ${newNodes.join(", ")}` : `${u} har ingen nye naboer`, newNodes.length ? `${u} er svart. Hver nabo får sin prioritet, og tas ut etter den.` : `${u} er svart. Ingen nye noder å legge i køen.`);
  }
  u = null;
  snap("Køen er tom", `Rekkefølgen ble ${EX_V.filter(x => order[x]).sort((a, b) => order[a] - order[b]).join(" → ")}. Med FIFO ville den vært A → B → C → E → D.`, "Hver node settes inn og tas ut én gang. Med binærhaug koster hver operasjon O(lg V).");
  return out;
}
export const H9_STEPS = h9Steps();

function h9Fig(view) {
  const nodes = EX_V.map(x => ({
    id: x, x: EX_POS[x][0], y: EX_POS[x][1], label: x,
    state: view.color[x] === "g" ? "g" : view.color[x] === "b" ? "b" : "w",
    ringU: view.u === x,
    subAt: EX_SUB[x],
    sub: view.color[x] === "g" ? [["p=" + H9_PRI[x], "p"]] : view.color[x] === "b" ? [["#" + view.order[x], "p"]] : undefined,
    tag: x === "A" ? "start" : undefined
  }));
  const edges = EX_EDGES.map(([a, b]) => ({ u: a, v: b, kind: "plain" }));
  return <Graph nodes={nodes} edges={edges} W={EX_W} H={EX_H} directed />;
}

// Prioritetskøen vises som en liste i kodevinduets stil. Det første elementet er det som tas ut neste.
function PQWindow({ items }) {
  return (
    <div style={{ ...WIN8, borderRadius: 14, overflow: "hidden", background: "#1b1f2c", border: "1px solid #2c3245", color: "#e5e7eb" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#2a3044", borderBottom: "1px solid #343b52" }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
        <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 700, color: "#c9cfdd", marginRight: 44 }}>Prioritetskø Q</span>
      </div>
      <div style={{ padding: "6px 0", minHeight: 150 }}>
        {items.length ? items.map((it, k) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "5px 12px", background: k === 0 ? "rgba(250, 204, 21, 0.22)" : "transparent", borderLeft: "4px solid " + (k === 0 ? "#facc15" : "transparent"), fontWeight: k === 0 ? 800 : 500 }}>
            <span style={{ fontSize: 18, fontWeight: 900, minWidth: 28 }}>{it.x}</span>
            <span style={{ color: VCOL8.p, fontWeight: 800 }}>p = {it.p}</span>
            {k === 0 && <span style={{ marginLeft: "auto", color: "#facc15", fontSize: 13 }}>tas ut neste</span>}
          </div>
        )) : <div style={{ padding: "8px 12px", color: "#9ca3af" }}>Køen er tom</div>}
      </div>
    </div>
  );
}

export function SimH9() {
  return (
    <Lec8Sim
      title="H9: prioritetskø i stedet for kø"
      steps={H9_STEPS}
      codeLines={null}
      figure={st => h9Fig(st.view)}
      aside={st => <PQWindow items={st.view.pq.slice().sort((a, b) => H9_PRI[a] - H9_PRI[b]).map(x => ({ x, p: H9_PRI[x] }))} />}
    />
  );
}

// ---------- Topologisk sortering (lysark 130) ----------
export const TOPO_V = ["skjorte", "slips", "jakke", "belte", "klokke", "truse", "bukse", "sko", "sokker"];
export const TOPO_ADJ = { skjorte: ["slips", "belte"], slips: ["jakke"], jakke: [], belte: ["jakke"], klokke: [], truse: ["bukse", "sko"], bukse: ["sko", "belte"], sko: [], sokker: ["sko"] };
export const TOPO_POS = { skjorte: [50, 60], slips: [160, 60], jakke: [270, 60], belte: [160, 130], klokke: [270, 130], truse: [50, 200], bukse: [270, 200], sokker: [50, 270], sko: [160, 270] };
// Hvor d- og f-tallene står, slik at de ikke ligger på en pil.
const TOPO_SUB = { skjorte: "above", slips: "above", jakke: "above", belte: "below", klokke: "right", truse: "above", bukse: "right", sokker: "above", sko: "below" };
export const TOPO_EDGES = [["skjorte", "slips"], ["skjorte", "belte"], ["slips", "jakke"], ["belte", "jakke"], ["truse", "bukse"], ["truse", "sko"], ["bukse", "sko"], ["bukse", "belte"], ["sokker", "sko"]];
export const TOPO_CODE = [
  { hdr: true, t: "Topological-Sort(G)" },
  { n: "T1", ln: 1, t: "call DFS(G) to compute v.f for each v" },
  { n: "T2", ln: 2, t: "as each is finished, insert in front of a list" },
  { n: "T3", ln: 3, t: "return the list of vertices" },
  { hdr: true, t: "DFS-Visit(G, u)  (kalt av DFS(G))" },
  ...DFS_CODE.slice(9)
];

export const TOPO_STEPS = (() => {
  const out = [];
  const e = dfsEngine({ out, V: TOPO_V, ADJ: TOPO_ADJ, topo: true });
  e.snap(["T1"], "Vi kjører DFS over alle noder", "Vi trenger bare sluttidene f. Listen bygges mens DFS fullfører nodene.");
  e.init(["T1"]);
  e.outer(TOPO_V, ["T1"], ["T1"]);
  e.snap(["T3"], "Listen er ferdig", "Alle piler peker mot høyre i listen, for eksempel skjorte → belte.", "Den som ble ferdig sist, står først.");
  return out;
})();

function topoFig(view) {
  return dfsFig(view, TOPO_V, TOPO_POS, TOPO_EDGES, 320, { radius: 25, sub: TOPO_SUB, W: 380 });
}

function TopoExtra(st) {
  return <Rekke8 tittel="Resultatlisten: den sist ferdige først" items={st.view.list} color={VCOL8.list} tom="tom ennå" venstre="først →" />;
}

export function SimTopo() {
  return (
    <Lec8Sim
      title="Topologisk sortering: listen bygges fra venstre"
      steps={TOPO_STEPS}
      codeLines={TOPO_CODE}
      figure={st => topoFig(st.view)}
      extra={TopoExtra}
      extraH={80}
      figW={520}
      figH={300}
      maxScale={1.5}
    />
  );
}

// ---------- Sterke komponenter (lysark 161) ----------
export const SCC_V = ["1", "2", "3", "4", "5", "6", "7", "8"];
export const SCC_ADJ = { "1": ["2"], "2": ["3", "5", "6"], "3": ["4", "7"], "4": ["3", "8"], "5": ["1", "6"], "6": ["7"], "7": ["6", "8"], "8": [] };
export const SCC_POS = { "1": [50, 40], "5": [210, 40], "2": [50, 110], "6": [210, 110], "3": [50, 180], "7": [210, 180], "4": [50, 250], "8": [210, 250] };
export const SCC_EDGES = [["1", "2"], ["2", "3"], ["2", "5"], ["2", "6"], ["3", "4"], ["3", "7"], ["4", "3"], ["4", "8"], ["5", "1"], ["5", "6"], ["6", "7"], ["7", "6"], ["7", "8"]];
export const SCC_ADJ_T = (() => {
  const t = {}; SCC_V.forEach(v => { t[v] = []; });
  SCC_EDGES.forEach(([a, b]) => t[b].push(a));
  return t;
})();
export const SCC_CODE = [
  { hdr: true, t: "Strongly-Conn-Comp(G)" },
  { n: "S1", ln: 1, t: "DFS(G) to get u.f for each u" },
  { n: "S2", ln: 2, t: "create G^T" },
  { n: "S3", ln: 3, t: "DFS(G^T) by decreasing u.f" },
  { n: "S4", ln: 4, t: "output DFS-trees as SCCs" },
  { hdr: true, t: "DFS-Visit(G, u)  (kalt av DFS)" },
  ...DFS_CODE.slice(9)
];

const SCC_PHASES = ["DFS(G): finn sluttidene f", "Sorter nodene etter synkende f", "Snu alle kantene: G^T", "DFS(G^T) i synkende f-rekkefølge", "Hvert DFS-tre er en sterk komponent"];
const phaseOf = n => ({ n, total: 5, name: SCC_PHASES[n - 1] });

export const SCC_STEPS = (() => {
  const out = [];
  const a = dfsEngine({ out, V: SCC_V, ADJ: SCC_ADJ, phase: phaseOf(1) });
  a.snap(["S1"], "Kjør DFS(G) først", "Vi trenger sluttidene f. Kantretningen i G brukes ikke ennå.");
  a.init(["S1"]);
  a.outer(SCC_V, ["S1"], ["S1"]);
  const fAll = { ...a.X.f };
  const order = [...SCC_V].sort((p, q) => fAll[q] - fAll[p]);
  out.push({ line: null, banner: "Sorter etter synkende f", what: `Størst f først: ${order.map(x => `${x} (${fAll[x]})`).join(", ")}.`, why: "", phase: phaseOf(2), vars: [VV("u", "–"), VV("v", "–")], view: { color: {}, d: { ...a.X.d }, f: { ...fAll }, pi: {}, ek: {}, stack: [], list: null, groups: [], order, u: null, v: null, edge: null, gt: false, topo: false, V: SCC_V, comp: {} } });
  const mapping = SCC_EDGES.map(([x, y]) => `${y}→${x}`);
  out.push({ line: "S2", banner: "Snu alle kantene: G^T", what: "Hver kant u → v blir v → u. Nodene er de samme.", why: "", phase: phaseOf(3), vars: [VV("u", "–"), VV("v", "–")], view: { color: {}, d: { ...a.X.d }, f: { ...fAll }, pi: {}, ek: {}, stack: [], list: null, groups: [], order, u: null, v: null, edge: null, gt: true, topo: false, V: SCC_V, comp: {}, mapping } });
  const b = dfsEngine({ out, V: order, ADJ: SCC_ADJ_T, gt: true, countComp: true, phase: phaseOf(4), order });
  b.snap(["S3"], `DFS(G^T) starter i ${order[0]}`, `${order[0]} har størst f. Herfra kommer vi ikke til andre komponenter i G^T.`);
  b.init(["S3"]);
  b.outer(order, ["S3"], ["S3"]);
  const comps = [];
  for (let k = 0; k <= b.X.compNo; k++) comps.push(SCC_V.filter(x => b.X.comp[x] === k));
  out.push({ line: "S4", banner: "Hvert DFS-tre er én komponent", what: `Komponentene er ${comps.map(c => "{" + c.join(", ") + "}").join(", ")}.`, why: "", phase: phaseOf(5), vars: [VV("time", "–"), VV("u", "–"), VV("v", "–")], view: { color: { ...b.X.color }, d: { ...b.X.d }, f: { ...b.X.f }, pi: { ...b.X.pi }, ek: { ...b.X.ek }, stack: [], list: null, groups: comps.map((c, k) => ({ k, members: c })), order, u: null, v: null, edge: null, gt: true, topo: false, V: SCC_V, comp: { ...b.X.comp } } });
  return out;
})();

function sccFig(view) {
  return dfsFig(view, SCC_V, SCC_POS, SCC_EDGES, 290, { noSub: true, W: 380 });
}

function SccExtra(st) {
  const view = st.view;
  if (st.phase && st.phase.n === 2) {
    return <Rekke8 tittel="Nodene i synkende f-rekkefølge" items={view.order.map(x => `${x} (${view.f[x]})`)} color={VCOL8.f} tom="" />;
  }
  if (st.phase && st.phase.n === 3) {
    return <Rekke8 tittel="Kantene i G^T" items={view.mapping} color={VCOL8.s} tom="" />;
  }
  return (
    <TabellBoks ids={SCC_V} rows={[
      { label: "d", key: "d", get: x => (view.d[x] !== undefined ? view.d[x] : "–") },
      { label: "f", key: "f", get: x => (view.f[x] !== undefined ? view.f[x] : "–") }
    ]} />
  );
}

export function SimSCC() {
  return (
    <Lec8Sim
      title="Sterke komponenter: fem faser"
      steps={SCC_STEPS}
      codeLines={SCC_CODE}
      figure={st => sccFig(st.view)}
      extra={SccExtra}
      extraH={110}
    />
  );
}

// ---------- Tre køer med de samme elementene: FIFO, LIFO og prioritetskø ----------
// Statisk figur: elementene A, B, C settes inn i samme rekkefølge. Den som tas ut først, er bestemt av datastrukturen.
const KO_PRI = { A: 3, B: 1, C: 2 };
function KoBoks({ x, c, hl }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 40, height: 40, borderRadius: 8, border: "2px solid " + c, background: hl ? "#fef3c7" : "var(--surface)", fontWeight: 900, fontSize: 18, color: hl ? "#1c1917" : "var(--fg)" }}>{x}</span>
  );
}
function KoRad({ tittel, inn, ut, forklaring, c }) {
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "8px 10px", display: "grid", gridTemplateColumns: "minmax(120px, 1fr) auto auto", gap: "6px 12px", alignItems: "center" }}>
      <div>
        <div style={{ fontWeight: 900, fontSize: 15, color: c }}>{tittel}</div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>{forklaring}</div>
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700, marginRight: 2 }}>inn</span>
        {inn.map(x => <KoBoks key={"i" + x} x={x} c={c} />)}
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700, marginRight: 2 }}>ut</span>
        {ut.map((x, k) => <KoBoks key={"u" + k} x={x} c={c} hl={k === 0} />)}
      </div>
    </div>
  );
}
export function TreKoer() {
  const sorteringPri = Object.keys(KO_PRI).sort((a, b) => KO_PRI[a] - KO_PRI[b]);
  return (
    <div style={{ display: "grid", gap: 8, margin: "10px 0" }}>
      <KoRad tittel="FIFO-kø (BFS)" c={VCOL8.Q} inn={["A", "B", "C"]} ut={["A", "B", "C"]} forklaring="først inn, først ut" />
      <KoRad tittel="LIFO-stakk (DFS)" c={VCOL8.S} inn={["A", "B", "C"]} ut={["C", "B", "A"]} forklaring="sist inn, først ut" />
      <KoRad tittel="Prioritetskø (H9)" c={VCOL8.p} inn={["A", "B", "C"]} ut={sorteringPri} forklaring="lavest prioritet ut: A = 3, B = 1, C = 2" />
    </div>
  );
}

// Eldre hjelpekomponenter som forelesning 10 bruker. Ikke brukt i forelesning 8.
export function Chips({ title, items, color, empty, front, back }) {
  return (
    <div style={{ margin: "6px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 4 }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", minHeight: 40 }}>
        {front && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700 }}>{front}</span>}
        {items && items.length ? items.map((x, i) => (
          <span key={i} style={{ border: "2px solid " + (color || C8.muted), borderRadius: 8, padding: "4px 10px", fontWeight: 900, fontSize: 16, color: color || "var(--fg)", background: "var(--surface)", minWidth: 34, textAlign: "center" }}>{x}</span>
        )) : <span style={{ color: "var(--muted)", fontSize: 14 }}>{empty || "tom"}</span>}
        {back && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700 }}>{back}</span>}
      </div>
    </div>
  );
}

export function DataTable({ ids, rows }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ fontSize: 13, marginTop: 2 }}>
        <thead><tr><th></th>{ids.map(v => <th key={v}>{v}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              <th style={{ color: r.colour }}>{r.label}</th>
              {ids.map(v => <td key={v} style={{ textAlign: "center", color: r.colour, fontWeight: 800 }}>{r.get(v)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
