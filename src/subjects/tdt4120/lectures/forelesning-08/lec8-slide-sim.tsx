// Forelesning 8: simuleringene for BFS, DFS, H9, topologisk sortering og SCC.
// Alle bruker den samme grafen A–E der det går (BFS, DFS, H9), og den samme rammen som forelesning 7 (Sim8).
// Pseudokodene er lysarkenes (forelesn08_kort). H9 bruker en pedagogisk formulering av appendiks F.
// Markup i stegene: {{rolle:verdi}} er en firkant, [[rolle:tekst]] er farget tekst. Sanne sammenligninger er ok (grønt),
// falske er bad (rødt). Node-navn i teksten er nøytrale firkanter, med mindre de er verdien av en variabel (da har de variabelens farge).
import { useId, useState } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { Sim8, type Step8 } from "./lec8-felles";
import { CHIP8, WIN8, NodeVerdier, Rekke8, chip8, txt8, type Role8 } from "./lec8-farger";

// Kantfarger for klassifisering og aktiv kant. Samme roller som i gul boks og tabeller.
const EDGE = { tree: CHIP8.tree, back: CHIP8.back, fwd: CHIP8.fwd, cross: CHIP8.cross, cur: CHIP8.cur, plain: "#94a3b8" };
export type EdgeKind = keyof typeof EDGE;
const KIND_NAME = { tree: "tre-kant", back: "bakoverkant", fwd: "forover-kant", cross: "kryss-kant" };
const STATE = {
  w: { fill: "#ffffff", stroke: "#475569", text: "#0f172a" },
  g: { fill: "#9ca3af", stroke: "#374151", text: "#0f172a" },
  b: { fill: "#111827", stroke: "#111827", text: "#ffffff" }
};
/** Hvit, grå eller svart node. */
export type NodeState = keyof typeof STATE;
const COMP_COL = [CHIP8.k1, CHIP8.k2, CHIP8.k3, CHIP8.k4, CHIP8.k5, CHIP8.k6];
const STROKE = 2.5;
const R = 22;

// Markup-hjelpere. Verdi i firkant, nøytral node, og ok/bad for sanne og falske utsagn.
const B = (role: string, x: string | number) => `{{${role}:${x}}}`;
const N = (x: string) => `{{t:${x}}}`;
const OK = (x: string) => `[[ok:${x}]]`;
const BAD = (x: string) => `[[bad:${x}]]`;

// ---------- Tegning ----------
type Point = { x: number; y: number };
type SubAt = "left" | "right" | "above" | "below";
/** En node. sub er verdier ved siden av noden, i rollens farge. tag er et ord over noden. */
export type GraphNode = Point & {
  id: string; state?: NodeState; ringU?: boolean; ringV?: boolean; sub?: (readonly [text: string, role: Role8])[]; subAt?: SubAt; tag?: string;
};
export type GraphEdge = { u: string; v: string; kind?: EdgeKind };
type Group = { pts: readonly Point[]; color: string; halo?: boolean; opacity?: string };
type GraphProps = { nodes: readonly GraphNode[]; edges: readonly GraphEdge[]; W: number; H: number; directed?: boolean; groups?: readonly Group[]; radius?: number };
export function Graph({ nodes, edges, W, H, directed = false, groups = [], radius }: GraphProps) {
  const Rr = radius || R;
  // Hver graf har egne pilhoder. Like id-er på flere figurer på samme side gjør at pilene forsvinner i skjulte kort.
  const uid = useId().replace(/[^A-Za-z0-9]/g, "");
  const P: Record<string, GraphNode | undefined> = Object.fromEntries(nodes.map(n => [n.id, n]));
  const has = new Set(edges.map(e => e.u + ">" + e.v));
  const kinds = Object.keys(EDGE) as EdgeKind[];
  // Kanten går fra kant til kant, og aldri inn i en node. Ved to kanter mellom samme par forskyves de.
  const ends = (a: Point, b: Point, off: number) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off;
    return { x1: a.x + ux * (Rr + 2) + nx, y1: a.y + uy * (Rr + 2) + ny, x2: b.x - ux * (Rr + 3) + nx, y2: b.y - uy * (Rr + 3) + ny };
  };
  const subPos = (n: GraphNode) => {
    const at = n.subAt || "right";
    if (at === "left") return { x: n.x - Rr - 14, y: n.y - 7, anchor: "end" } as const;
    if (at === "below") return { x: n.x, y: n.y + Rr + 16, anchor: "middle" } as const;
    if (at === "above") return { x: n.x, y: n.y - Rr - 8, anchor: "middle" } as const;
    return { x: n.x + Rr + 14, y: n.y - 7, anchor: "start" } as const;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Graf">
      <defs>
        {kinds.map(k => (
          <marker key={k} id={"a8-" + uid + "-" + k} markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: EDGE[k] }} />
          </marker>
        ))}
      </defs>
      {groups.map((g, i) => {
        // Halo rundt hver node i gruppen. Brukes når gruppene ikke er konvekse, slik at to grupper ikke overlapper.
        if (g.halo) return g.pts.map((p, j) => <circle key={"h" + i + "-" + j} cx={p.x} cy={p.y} r={Rr + 9} fill={g.color} fillOpacity={g.opacity || "0.22"} stroke="none" />);
        const xs = g.pts.map(p => p.x), ys = g.pts.map(p => p.y);
        const pad = Rr + 9, padB = Rr + 26;
        return <rect key={"g" + i} x={Math.min(...xs) - pad} y={Math.min(...ys) - pad} width={Math.max(...xs) - Math.min(...xs) + 2 * pad} height={Math.max(...ys) - Math.min(...ys) + pad + padB} rx="14" fill={g.color} fillOpacity="0.10" stroke={g.color} strokeWidth="2" strokeDasharray="6 4" />;
      })}
      {edges.map((e, i) => {
        const a = P[e.u], b = P[e.v];
        if (!a || !b) return null;
        const k = e.kind || "plain";
        // Alle kanter har samme strek. Aktiv kant endrer bare farge (avsnitt 20). Bakoverkanter er stiplet.
        const dash = k === "back" ? "6 4" : undefined;
        const mk = directed ? "url(#a8-" + uid + "-" + k + ")" : undefined;
        if (e.u === e.v) {
          return <path key={i} d={`M${a.x + 10},${a.y - Rr + 1} C${a.x + 56},${a.y - 40} ${a.x + 56},${a.y + 28} ${a.x + 10},${a.y + Rr - 1}`} fill="none" style={{ stroke: EDGE[k] }} strokeWidth={STROKE} strokeDasharray={dash} markerEnd={mk} />;
        }
        const off = directed && has.has(e.v + ">" + e.u) ? 7 : 0;
        const s = ends(a, b, off);
        return <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} style={{ stroke: EDGE[k] }} strokeWidth={STROKE} strokeDasharray={dash} markerEnd={mk} strokeLinecap="round" />;
      })}
      {nodes.map(n => {
        const st = STATE[n.state || "w"];
        const fs = n.id.length > 2 ? 12 : 16;
        const sp = subPos(n);
        return (
          <g key={n.id}>
            {n.ringV && <circle cx={n.x} cy={n.y} r={Rr + 11} fill="none" strokeWidth="2.5" strokeDasharray="4 3" style={{ stroke: CHIP8.v }} />}
            {n.ringU && <circle cx={n.x} cy={n.y} r={Rr + 6} fill="none" strokeWidth="3" strokeDasharray="5 3" style={{ stroke: CHIP8.u }} />}
            <circle cx={n.x} cy={n.y} r={Rr} strokeWidth={2} style={{ fill: st.fill, stroke: st.stroke }} />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight="600" style={{ fill: st.text }}>{n.id}</text>
            {n.tag && <text x={n.x} y={n.y - Rr - 9} textAnchor="middle" fontSize="12" fontWeight="600" style={{ fill: txt8("s") }}>{n.tag}</text>}
            {n.sub && (
              <text x={sp.x} y={sp.y} textAnchor={sp.anchor} fontSize="13" fontWeight="600" strokeWidth="4" paintOrder="stroke" style={{ stroke: "var(--surface)" }}>
                {n.sub.map((p, k) => <tspan key={k} style={{ fill: txt8(p[1]) }}>{p[0]}</tspan>)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Felles graf for BFS, DFS og H9 ----------
// Én liten rettet graf: 6 noder og 7 kanter. Startnoden er A, som er s i pseudokoden.
// Kantene viser alle fire kanttyper i DFS: tre-kant (A→B→C→D), bakoverkant (D→A), forover-kant (A→C) og kryss-kant (E→D).
type Positions = Record<string, readonly [x: number, y: number]>;
export const EX_V = ["A", "B", "C", "D", "E", "F"];
export const EX_ADJ: Record<string, string[]> = { A: ["B", "C", "E"], B: ["C"], C: ["D"], D: ["A"], E: ["D"], F: [] };
export const EX_POS: Positions = { A: [70, 140], B: [230, 40], C: [400, 140], D: [230, 240], E: [70, 240], F: [400, 240] };
export const EX_EDGES: (readonly [string, string])[] = [["A", "B"], ["A", "C"], ["A", "E"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "D"]];
const EX_H = 300;
const EX_W = 490;
const EX_SUB: Record<string, SubAt> = { A: "left", B: "right", C: "right", D: "below", E: "below", F: "below" };

// ---------- BFS (pensum, appendiks F og lysark 189–212) ----------
export const BFS_CODE: CodeLine[] = [
  { hdr: true, t: "BFS(G, s)" },
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V − {s}" },
  { n: "2", ln: 2, t: "  u.color = white" },
  { n: "3", ln: 3, t: "  u.d = ∞" },
  { n: "4", ln: 4, t: "  u.π = nil" },
  { n: "5", ln: 5, t: "s.color = gray" },
  { n: "6", ln: 6, t: "s.d = 0" },
  { n: "7", ln: 7, t: "s.π = nil" },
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

type Colors = Record<string, NodeState>;
type BfsView = { color: Colors; d: Record<string, number | string>; u: string | null; v: string | null; cur: string | null; tree: ReadonlySet<string> };
function bfsSteps() {
  const out: (Step8 & { view: BfsView & { pi: Record<string, string>; Q: string[] } })[] = [];
  const color: Colors = {}, d: Record<string, number> = {}, pi: Record<string, string> = {};
  const tree = new Set<string>();
  let Q: string[] = [], u: string | null = null, v: string | null = null, cur: string | null = null;
  const snap = (line: string[], banner: string, what: string, final = false) => {
    out.push({
      line, banner, what, final,
      vars: [["u", u || "–"], ["v", v || "–"], ["Q", Q.length ? Q.join(" ") : "∅"]],
      view: { color: { ...color }, d: Object.fromEntries(Object.entries(d).map(([x, n]) => [x, n === Infinity ? "∞" : n])), pi: { ...pi }, Q: [...Q], u, v, cur, tree: new Set(tree) }
    });
  };
  for (const x of EX_V) if (x !== "A") { color[x] = "w"; d[x] = Infinity; pi[x] = "nil"; }
  snap(["1", "2", "3", "4"], `Alle noder unntatt ${B("s", "A")} er hvite`, `Hvit betyr at noden ikke er oppdaget. ${B("d", "∞")} betyr at vi ikke har nådd den ennå.`);
  color.A = "g"; d.A = 0; pi.A = "nil";
  snap(["5", "6", "7"], `${B("s", "A")} blir grå: d[A] = ${B("d", 0)}`, `Grå betyr oppdaget, men ikke ferdig. ${B("s", "A")} er startnoden.`);
  Q = ["A"];
  snap(["8", "9"], `Køen starter med Q = ${B("Q", "A")}`, `Køen er først inn, først ut. Bare ${B("Q", "A")} er i køen.`);
  for (let next = Q.shift(); next !== undefined; next = Q.shift()) {
    u = next; v = null; cur = null;
    snap(["10", "11"], `u = ${B("u", u)} tas ut først i køen`, `${B("u", u)} ble oppdaget først. Nå sjekker vi naboene til ${B("u", u)}.`);
    for (const w of EX_ADJ[u]) {
      v = w; cur = u + ">" + w;
      if (color[w] === "w") {
        color[w] = "g"; d[w] = d[u] + 1; pi[w] = u; Q.push(w); tree.add(u + ">" + w);
        snap(["12", "13", "14", "15", "16", "17"], `v = ${B("v", w)} er hvit: ${OK("sant")}`, `d[${w}] = ${B("d", d[w])} og π[${w}] = ${B("pi", u)}. ${B("v", w)} legges bakerst i køen.`);
      } else {
        snap(["12", "13"], `v = ${B("v", w)} er hvit: ${BAD("usant")}`, `${B("v", w)} er ${color[w] === "g" ? "grå" : "svart"}, så den er allerede oppdaget. Vi gjør ingenting.`);
      }
    }
    color[u] = "b"; v = null; cur = null;
    snap(["18"], `u = ${B("u", u)} er svart`, `Alle naboene til ${B("u", u)} er sjekket. Svart betyr ferdig.`);
  }
  u = null; v = null; cur = null;
  snap(["10"], `Køen er tom, og d[D] = ${B("d", d.D)}`, `[[d:d]] er antall kanter fra ${B("s", "A")}. Følg [[pi:π]] bakover: ${N("D")} ← ${B("pi", pi.D)} ← ${B("s", "A")}. Korteste vei er ${N("A")} → ${N("C")} → ${N("D")}. F er fortsatt hvit med avstand ∞.`, true);
  return out;
}
export const BFS_STEPS = bfsSteps();

function bfsFig(view: BfsView) {
  const nodes = EX_V.map((x): GraphNode => ({
    id: x, x: EX_POS[x][0], y: EX_POS[x][1],
    state: view.color[x],
    ringU: view.u === x, ringV: view.v === x,
    tag: x === "A" ? "start" : undefined,
    subAt: EX_SUB[x],
    sub: view.d[x] !== undefined ? [["d=" + view.d[x], "d"]] : undefined
  }));
  const edges = EX_EDGES.map(([a, b]) => {
    const k = a + ">" + b;
    return { u: a, v: b, kind: view.cur === k ? "cur" as const : view.tree.has(k) ? "tree" as const : undefined };
  });
  return <Graph nodes={nodes} edges={edges} W={EX_W} H={EX_H} directed />;
}

function BfsValues({ view }: { view: { d: Record<string, number | string>; pi: Record<string, string> } }) {
  return <NodeVerdier ids={EX_V} columns={[
    { label: "d", role: "d", get: x => view.d[x] ?? "–" },
    { label: "π", role: "pi", get: x => view.pi[x] ?? "–" }
  ]} />;
}

export function SimBFS() {
  return (
    <Sim8
      title="BFS fra A: kø, d og π"
      steps={BFS_STEPS}
      code={BFS_CODE}
      figure={st => bfsFig(st.view)}
      nodeValues={BfsValues}
      extra={st => <Rekke8 tittel="Kø Q" items={st.view.Q} role="Q" tom="Q er tom" venstre="front →" hoyre="← bak" />}
    />
  );
}

// ---------- Print-Path (lysark 215–223) ----------
export const PRINT_BFS_LINES = [
  "if v == s",
  "  print s",
  "elseif v.π == nil",
  "  print “no path from” s “to” v",
  "else Print-Path(G, s, v.π)",
  "     print v"
];

const PRINT_PATH_CODE: CodeLine[] = [
  { hdr: true, t: "Print-Path(G, s, v)" },
  ...PRINT_BFS_LINES.map((t, i) => ({ n: String(i + 1), ln: i + 1, t }))
];

const BFS_PI = BFS_STEPS[BFS_STEPS.length - 1].view.pi;
function printPathSteps(target: string) {
  const steps: (Step8 & { view: { v: string; output: string[]; tree: ReadonlySet<string> } })[] = [];
  const output: string[] = [];
  const tree = new Set<string>();
  const snap = (line: string[], v: string, banner: string, what: string) => {
    steps.push({
      line, banner, what, vars: [["s", "A"], ["v", v]],
      view: { v, output: [...output], tree: new Set(tree) }
    });
  };
  const printPath = (v: string) => {
    if (v === "A") {
      output.push(v);
      snap(["1", "2"], v, "Skriv ut A", "Nå er v lik s. Startnoden skrives ut først.");
      return;
    }
    const parent = BFS_PI[v];
    if (parent === "nil") {
      output.push(`no path from A to ${v}`);
      snap(["1", "3", "4"], v, "Ingen sti fra A", `${v} er ikke startnoden og har ingen forgjenger.`);
      return;
    }
    snap(["1", "3", "5"], v, `Følg π fra ${v} til ${parent}`, `Vent med å skrive ut ${v} til kallet for ${parent} er ferdig.`);
    printPath(parent);
    output.push(v);
    tree.add(parent + ">" + v);
    snap(["6"], v, `Skriv ut ${v}`, `Kallet for ${parent} er ferdig, så ${v} skrives ut på vei tilbake.`);
  };
  printPath(target);
  steps[steps.length - 1].final = true;
  return steps;
}

export const PRINT_PATH_STEPS = printPathSteps("D");
export const PRINT_PATH_UNREACHABLE_STEPS = printPathSteps("F");

export function SimPrintPath() {
  const [target, setTarget] = useState("D");
  return <>
    <label>Målnode <select value={target} onChange={event => setTarget(event.target.value)}>
      <option value="D">D (nåbar)</option>
      <option value="F">F (unåbar)</option>
    </select></label>
    <Sim8
    key={target}
    title={`Print-Path fra A til ${target}`}
    steps={target === "D" ? PRINT_PATH_STEPS : PRINT_PATH_UNREACHABLE_STEPS}
    code={PRINT_PATH_CODE}
    figure={st => bfsFig({ ...st.view, color: {}, d: {}, u: null, cur: null })}
    nodeValues={() => <NodeVerdier ids={EX_V} columns={[{ label: "π", role: "pi", get: x => BFS_PI[x] }]} />}
    extra={st => <Rekke8 tittel="Utskrift" items={st.view.output} role="list" tom="Ingen noder skrevet ut ennå" />}
    />
  </>;
}

// ---------- DFS (pensum, lysark 80–106) ----------
export const DFS_CODE: CodeLine[] = [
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

type DfsView = {
  color: Colors; d: Record<string, number>; f: Record<string, number>; pi: Record<string, string>; ek: Record<string, EdgeKind>;
  stack: string[]; list: string[]; groups: { k: number; members: string[] }[];
  /** Treet som pågår i andre DFS. */
  tree: { k: number; members: string[] } | null;
  /** Plassen til aktiv rot i rekkefølgen. */
  at: number | null; u: string | null; v: string | null; edge: string | null;
  /** Nummeret på komponenten som ble ferdig i dette steget. */
  treeDone?: number;
  /** Kantene er snudd. */
  gt: boolean;
  order?: readonly string[]; finishOrder?: string[]; mapping?: string[]; firstFinish?: Record<string, number>;
};
type DfsStep = Step8 & { view: DfsView };
type DfsOptions = {
  out: DfsStep[]; V: readonly string[]; ADJ: Record<string, string[]>; all?: readonly string[];
  topo?: boolean; gt?: boolean; countComp?: boolean; phase?: Step8["phase"]; order?: readonly string[]; finishOrder?: string[];
  pick?: (u: string) => string; startWhat?: (u: string) => string; skipWhat?: string;
  doneBanner?: (u: string) => string; doneWhat?: (members: string[]) => string;
};
// Felles motor for DFS. countComp: tell komponenter (SCC fase 4). topo: sett inn i listen når noden er ferdig.
function dfsEngine(o: DfsOptions) {
  const all = o.all ?? o.V;
  const X = {
    color: {} as Colors, d: {} as Record<string, number>, f: {} as Record<string, number>, pi: {} as Record<string, string>, ek: {} as Record<string, EdgeKind>,
    time: 0, stack: [] as string[], list: [] as string[], comp: {} as Record<string, number>, compNo: -1,
    u: null as string | null, v: null as string | null, edge: null as string | null, at: null as number | null, skipNames: [] as string[]
  };
  const snap = (line: string[], banner: string, what: string, final = false) => {
    const groups: DfsView["groups"] = [];
    if (o.countComp) {
      for (let k = 0; k <= X.compNo; k++) {
        const members = all.filter(x => X.comp[x] === k);
        if (members.length && members.every(x => X.color[x] === "b")) groups.push({ k, members });
      }
    }
    // Treet som pågår: noder med samme komponentnummer som er startet, men ikke alle svarte ennå.
    const cur = o.countComp && X.compNo >= 0 ? all.filter(x => X.comp[x] === X.compNo) : [];
    const open = cur.length > 0 && !cur.every(x => X.color[x] === "b");
    o.out.push({
      line, banner, what, final, phase: o.phase,
      vars: [["time", X.time], ["u", X.u || "–"], ["v", X.v || "–"]],
      view: {
        color: { ...X.color }, d: { ...X.d }, f: { ...X.f }, pi: { ...X.pi }, ek: { ...X.ek }, stack: [...X.stack],
        list: [...X.list], groups, tree: open ? { k: X.compNo, members: cur } : null, at: X.at, u: X.u, v: X.v, edge: X.edge, gt: !!o.gt, order: o.order
      }
    });
    X.skipNames = [];
  };
  const visit = (u: string) => {
    X.time++; X.d[u] = X.time; X.color[u] = "g"; X.stack.push(u); X.u = u; X.v = null; X.edge = null;
    if (o.countComp) X.comp[u] = X.compNo;
    snap(["V1", "V2", "V3"], `time = ${B("time", X.time)}, d[${u}] = ${B("d", X.time)}`, `${B("u", u)} blir grå: oppdaget, men ikke ferdig.`);
    for (const v of o.ADJ[u]) {
      X.v = v; X.edge = u + ">" + v;
      if (X.color[v] === "w") {
        X.pi[v] = u; X.ek[X.edge] = "tree";
        snap(["V4", "V5", "V6", "V7"], `v = ${B("v", v)} er hvit: ${OK("sant")}, så π[${v}] = ${B("pi", u)}`, `Vi går til ${B("v", v)} med DFS-Visit(${B("v", v)}). ${B("u", u)} venter til ${B("v", v)} er ferdig.`);
        visit(v);
        X.u = u; X.v = v; X.edge = u + ">" + v;
      } else {
        const kind = X.color[v] === "g" ? "back" : X.d[v] > X.d[u] ? "fwd" : "cross";
        X.ek[X.edge] = kind;
        const hva = kind === "back"
          ? `${B("v", v)} ligger fortsatt på kallstakken, så kanten lager en sykel.`
          : kind === "fwd"
            ? `d[${v}] = ${B("d", X.d[v])} > d[${u}] = ${B("d", X.d[u])}: ${B("v", v)} er en ferdig etterkommer.`
            : `d[${v}] = ${B("d", X.d[v])} < d[${u}] = ${B("d", X.d[u])}: ${B("v", v)} ble ferdig i en annen gren.`;
        const tilstand = X.color[v] === "g" ? "grå" : "svart";
        snap(["V4", "V5"], `v = ${B("v", v)} er ${BAD("ikke hvit")}: [[${kind}:${KIND_NAME[kind]}]]`, `${B("v", v)} er ${tilstand}. ${hva}`);
      }
    }
    X.time++; X.f[u] = X.time; X.color[u] = "b"; X.stack.pop(); X.u = u; X.v = null; X.edge = null;
    o.finishOrder?.push(u);
    if (o.topo) {
      X.list.unshift(u);
      snap(["V8", "V9", "V10", "T2"], `${B("u", u)} er ferdig: f[${u}] = ${B("f", X.time)}`, `${B("list", u)} settes først i listen. Svart betyr ferdig.`);
    } else {
      snap(["V8", "V9", "V10"], `${B("u", u)} er ferdig: f[${u}] = ${B("f", X.time)}`, `Svart betyr ferdig. Alle naboene til ${B("u", u)} er sjekket.`);
    }
    X.u = X.stack[X.stack.length - 1] || null;
  };
  // Når et DFS-tre i SCC er ferdig, er hele treet én komponent. Det får et eget steg, og treet blir med i listen over funnet.
  const treeDone = (u: string) => {
    const k = X.compNo + 1;
    const members = all.filter(x => X.comp[x] === X.compNo);
    X.u = null; X.v = null; X.edge = null;
    const banner = o.doneBanner ? o.doneBanner(u) : `Treet med rot ${B("u", u)} er ferdig: ${B("k" + k, "K" + k)} er én sterk komponent`;
    const what = o.doneWhat ? o.doneWhat(members) : `Nodene i treet er alle svarte: ${members.map(x => N(x)).join(" ")}. Hver av dem kan nå ${N("roten")} i ${N("G")}, og roten kan nå dem i ${N("G")}, fordi den hadde størst [[f:f]] igjen. Derfor er de én komponent.`;
    snap(["S4"], banner, what);
    o.out[o.out.length - 1].view.treeDone = k;
  };
  // Den ytre løkken. Flere svarte noder etter hverandre slås sammen til ett steg.
  // Variabelen u i den ytre løkken settes før hvert steg, slik at variabelpanelet viser samme node som teksten.
  // Flere svarte noder etter hverandre står i én liste med nøytrale brikker, siden de ikke er variabelen u.
  const outer = (list: readonly string[], startLines: string[], skipLines: string[]) => {
    for (const [i, u] of list.entries()) {
      X.at = i;
      if (X.color[u] === "w") {
        if (o.countComp) X.compNo++;
        X.u = u; X.v = null; X.edge = null;
        if (o.countComp) {
          const k = X.compNo + 1;
          
          const hva = o.startWhat ? o.startWhat(u) : `Treet blir komponent ${B("k" + k, "K" + k)}. Det går bare til hvite noder, så svarte noder fra tidligere tre hoppes over.`;
          snap(startLines, `Nytt DFS-tre: ${B("u", u)} er hvit`, `${o.pick ? o.pick(u) + " " : ""}${hva}`);
          visit(u);
          treeDone(u);
        } else {
          snap(startLines, `${B("u", u)} er hvit: DFS-Visit(${B("u", u)})`, "Ny DFS-Visit fra en hvit node.");
          visit(u);
        }
      } else if (X.skipNames.length) {
        X.skipNames.push(u);
        X.u = u; X.v = null;
        const last = o.out[o.out.length - 1];
        last.banner = `${X.skipNames.map(x => B("t", x)).join(" ")}: svarte, hopp over`;
        last.vars = [["time", X.time], ["u", u], ["v", "–"]];
        last.view.u = u;
      } else {
        X.u = u; X.v = null; X.edge = null;
        snap(skipLines, `${B("u", u)} er svart: hopp over`, o.countComp ? (o.skipWhat ?? "Den er svart, altså i et tidligere tre, og derfor i en komponent vi allerede har funnet. Den telles ikke på nytt.") : "Den er allerede besøkt.");
        X.skipNames = [u];
      }
    }
  };
  const init = (startLines: string[]) => {
    for (const u of o.V) { X.color[u] = "w"; X.pi[u] = "nil"; }
    snap(startLines, `Alle noder er hvite, og ${B("time", "time")} = ${B("time", 0)}`, `Hvit betyr ikke oppdaget. Klokken går opp ved hver start ([[d:d]]) og hver slutt ([[f:f]]).`);
  };
  return { X, snap, init, outer };
}

export const DFS_STEPS = (() => {
  const out: DfsStep[] = [];
  const e = dfsEngine({ out, V: EX_V, ADJ: EX_ADJ });
  e.init(["1", "2", "3", "4"]);
  e.outer(EX_V, ["5", "6", "7"], ["5", "6"]);
  e.X.u = null;
  e.snap(["5"], "DFS-skogen har to trær", "Grønne piler danner treet med rot A. F er en egen rot uten kanter.", true);
  return out;
})();

// Figur for DFS-varianter. POS og EDGES bestemmer plasseringen.
type FigOptions = { W: number; H: number; sub?: Record<string, SubAt>; radius?: number; noSub?: boolean; halo?: boolean };
function dfsFig(view: DfsView, V: readonly string[], POS: Positions, EDGES: typeof EX_EDGES, o: FigOptions) {
  const edges = view.gt ? EDGES.map(([a, b]) => [b, a] as const) : EDGES;
  const nodes = V.map((x): GraphNode => {
    const sub: [string, Role8][] = [];
    if (view.d[x] !== undefined) sub.push(["d=" + view.d[x], "d"]);
    if (view.f[x] !== undefined) sub.push([(view.d[x] !== undefined ? " " : "") + "f=" + view.f[x], "f"]);
    return {
      id: x, x: POS[x][0], y: POS[x][1],
      state: view.color[x],
      ringU: view.u === x, ringV: view.v === x,
      sub: sub.length && !o.noSub ? sub : undefined,
      subAt: o.sub ? o.sub[x] : undefined
    };
  });
  const es = edges.map(([a, b]) => {
    const k = a + ">" + b;
    return { u: a, v: b, kind: view.edge === k ? "cur" as const : view.ek[k] };
  });
  const groups: Group[] = view.groups.map(g => ({ pts: g.members.map(x => ({ x: POS[x][0], y: POS[x][1] })), color: COMP_COL[g.k % COMP_COL.length], halo: o.halo }));
  // Treet som pågår, vises svakere, så det er tydelig at det ikke er ferdig ennå.
  if (view.tree && o.halo) groups.push({ pts: view.tree.members.map(x => ({ x: POS[x][0], y: POS[x][1] })), color: COMP_COL[view.tree.k % COMP_COL.length], halo: true, opacity: "0.10" });
  return <Graph nodes={nodes} edges={es} W={o.W} H={o.H} directed groups={groups} radius={o.radius} />;
}

function DfsValues({ view }: { view: DfsView }) {
  return <NodeVerdier ids={EX_V} columns={[
    { label: "d", role: "d", get: x => view.d[x] ?? "–" },
    { label: "f", role: "f", get: x => view.f[x] ?? "–" },
    { label: "π", role: "pi", get: x => view.pi[x] ?? "–" }
  ]} />;
}

export function SimDFS() {
  return (
    <Sim8
      title="DFS fra A: d, f og kantklassifisering"
      steps={DFS_STEPS}
      code={DFS_CODE}
      figure={st => dfsFig(st.view, EX_V, EX_POS, EX_EDGES, { W: EX_W, H: EX_H, sub: EX_SUB })}
      nodeValues={DfsValues}
      extra={st => <Rekke8 tittel="Kallstakk S" items={st.view.stack} role="S" tom="ingen kall i gang" venstre="bunn →" hoyre="← topp" />}
    />
  );
}

// ---------- H9: traversering med vilkårlig prioritetskø (appendiks F) ----------
// Samme graf og startnode som BFS. Køen tar ut lavest prioritet i stedet for den eldste noden.
// Prioriteten er valgt her, og den er ikke en del av BFS. Alle nåbare noder blir besøkt, uansett prioritet.
export const H9_CODE: CodeLine[] = [
  { hdr: true, t: "Generell traversering (appendiks F)" },
  ...[
    "merk s oppdaget og legg s i Q",
    "while Q ≠ ∅",
    "  u = ta ut noden med lavest prioritetstall",
    "  for each v ∈ G.Adj[u]",
    "    if v ikke er oppdaget",
    "      merk v oppdaget og legg v i Q",
    "  merk u ferdig"
  ].map((t, i) => ({ n: String(i + 1), ln: i + 1, t }))
];
const H9_PRI: Record<string, number> = { A: 0, B: 3, C: 1, D: 4, E: 2 };
type H9View = { color: Colors; pq: string[]; order: Record<string, number>; u: string | null; v: string | null; cur: string | null; tree: ReadonlySet<string> };
function h9Steps() {
  const out: (Step8 & { view: H9View })[] = [];
  const color: Colors = {}, pq: string[] = [], order: Record<string, number> = {}, tree = new Set<string>();
  let k = 0, u: string | null = null, v: string | null = null, cur: string | null = null;
  const snap = (line: string[], banner: string, what: string, final = false) => {
    out.push({
      line, banner, what, final,
      vars: [["u", u || "–"], ["v", v || "–"], ["Q", pq.length ? pq.slice().sort((a, b) => H9_PRI[a] - H9_PRI[b]).join(" ") : "∅"]],
      view: { color: { ...color }, pq: [...pq], order: { ...order }, u, v, cur, tree: new Set(tree) }
    });
  };
  for (const x of EX_V) color[x] = "w";
  snap([], `Før startnoden legges i køen`, `Lavest tall tas ut først. Tallene er valgt her, og de er ikke en del av BFS. Med en vanlig kø ville ${B("v", "B")} blitt tatt ut før ${B("v", "C")}.`);
  color.A = "g"; pq.push("A");
  snap(["1"], `${B("s", "A")} er grå og i køen`, `Køen har bare ${B("s", "A")}, med [[p:p]] = ${B("p", H9_PRI.A)}.`);
  const takeLowest = () => pq.sort((a, b) => H9_PRI[a] - H9_PRI[b]).shift();
  for (let next = takeLowest(); next !== undefined; next = takeLowest()) {
    u = next; k++; order[u] = k; cur = null;
    snap(["2", "3"], `u = ${B("u", u)} tas ut: lavest prioritetstall (${B("p", H9_PRI[u])})`, `Dette er besøk nummer ${B("list", k)}. Den som ble oppdaget først, er ikke nødvendigvis den som tas ut.`);
    for (const neighbor of EX_ADJ[u]) {
      v = neighbor;
      cur = u + ">" + v;
      if (color[v] === "w") {
        color[v] = "g";
        pq.push(v);
        tree.add(cur);
        snap(["4", "5", "6"], `${B("v", v)} oppdages`, `${B("v", v)} blir grå og legges i køen med prioritetstall ${B("p", H9_PRI[v])}.`);
      } else {
        snap(["4", "5"], `${B("v", v)} er allerede oppdaget`, "Køen og traverseringstreet endres ikke.");
      }
    }
    color[u] = "b";
    v = null;
    cur = null;
    snap(["7"], `${B("u", u)} er ferdig`, "Alle utgående naboer er undersøkt.");
  }
  u = null;
  const rekkefolge = EX_V.filter(x => order[x]).sort((a, b) => order[a] - order[b]);
  snap(["2"], `Rekkefølgen er ${rekkefolge.map(x => B("list", x)).join(" ")}`, `Med vanlig kø (BFS) ville den vært ${["A", "B", "C", "E", "D"].map(x => N(x)).join(" → ")}. Hver nådd node settes inn og tas ut én gang. F forblir hvit.`, true);
  return out;
}
export const H9_STEPS = h9Steps();

function h9Fig(view: H9View) {
  const nodes = EX_V.map((x): GraphNode => ({
    id: x, x: EX_POS[x][0], y: EX_POS[x][1],
    state: view.color[x],
    ringU: view.u === x, ringV: view.v === x,
    subAt: EX_SUB[x],
    sub: view.color[x] === "g" ? [["p=" + H9_PRI[x], "p"]] : view.color[x] === "b" ? [["#" + view.order[x], "list"]] : undefined,
    tag: x === "A" ? "start" : undefined
  }));
  const edges = EX_EDGES.map(([a, b]) => ({ u: a, v: b, kind: view.cur === a + ">" + b ? "cur" as const : view.tree.has(a + ">" + b) ? "tree" as const : undefined }));
  return <Graph nodes={nodes} edges={edges} W={EX_W} H={EX_H} directed />;
}

// Prioritetskøen vises som en liste i kodevinduets stil. Det første elementet er det som tas ut neste.
function PQWindow({ items }: { items: { x: string; p: number }[] }) {
  return (
    <div style={{ ...WIN8, borderRadius: 14, overflow: "hidden", background: "#1b1f2c", border: "1px solid #2c3245", color: "#e5e7eb" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#2a3044", borderBottom: "1px solid #343b52" }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
        <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 600, color: "#c9cfdd", marginRight: 44 }}>Prioritetskø Q</span>
      </div>
      <div style={{ padding: "6px 0", minHeight: 150 }}>
        {items.length ? items.map((it, k) => {
          const ch = chip8("p");
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "5px 12px", background: k === 0 ? "rgba(255, 255, 255, 0.10)" : "transparent", borderLeft: "4px solid " + (k === 0 ? "#e5e7eb" : "transparent"), fontWeight: k === 0 ? 600 : 400 }}>
              <span style={{ fontSize: 18, fontWeight: 600, minWidth: 28 }}>{it.x}</span>
              <span data-chip="p" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", minWidth: 40, height: 26, padding: "0 8px", borderRadius: 999, border: "2px solid " + ch.border, background: ch.background, color: ch.color, fontWeight: 600, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>p = {it.p}</span>
              {k === 0 && <span style={{ marginLeft: "auto", color: "#e5e7eb", fontSize: 13 }}>tas ut neste</span>}
            </div>
          );
        }) : <div style={{ padding: "8px 12px", color: "#9ca3af" }}>Køen er tom</div>}
      </div>
    </div>
  );
}

export function SimH9() {
  return (
    <Sim8
      title="H9: prioritetskø i stedet for kø"
      steps={H9_STEPS}
      code={H9_CODE}
      figure={st => h9Fig(st.view)}
      extra={st => <PQWindow items={st.view.pq.slice().sort((a, b) => H9_PRI[a] - H9_PRI[b]).map(x => ({ x, p: H9_PRI[x] }))} />}
      nodeValues={st => <NodeVerdier ids={EX_V} columns={[
        { label: "p", role: "p", get: x => H9_PRI[x] ?? "–" },
        { label: "Besøk", role: "list", get: x => st.view.order[x] ?? "–" }
      ]} />}
    />
  );
}

// ---------- Topologisk sortering (lysark 130) ----------
const TOPO_V = ["skjorte", "slips", "jakke", "belte", "klokke", "truse", "bukse", "sko", "sokker"];
const TOPO_ADJ: Record<string, string[]> = { skjorte: ["slips", "belte"], slips: ["jakke"], jakke: [], belte: ["jakke"], klokke: [], truse: ["bukse", "sko"], bukse: ["sko", "belte"], sko: [], sokker: ["sko"] };
const TOPO_POS: Positions = { skjorte: [50, 60], slips: [160, 60], jakke: [270, 60], belte: [160, 130], klokke: [270, 130], truse: [50, 200], bukse: [270, 200], sokker: [50, 270], sko: [160, 270] };
// Hvor d- og f-tallene står, slik at de ikke ligger på en pil.
const TOPO_SUB: Record<string, SubAt> = { skjorte: "above", slips: "above", jakke: "above", belte: "below", klokke: "right", truse: "above", bukse: "right", sokker: "above", sko: "below" };
export const TOPO_EDGES: (readonly [string, string])[] = [["skjorte", "slips"], ["skjorte", "belte"], ["slips", "jakke"], ["belte", "jakke"], ["truse", "bukse"], ["truse", "sko"], ["bukse", "sko"], ["bukse", "belte"], ["sokker", "sko"]];
export const TOPO_CODE: CodeLine[] = [
  { hdr: true, t: "Topological-Sort(G)" },
  { n: "T1", ln: 1, t: "call DFS(G) to compute v.f for each v" },
  { n: "T2", ln: 2, t: "as each is finished, insert in front of a list" },
  { n: "T3", ln: 3, t: "return the list of vertices" },
  { hdr: true, t: "DFS-Visit(G, u)  (kalt av DFS(G))" },
  ...DFS_CODE.slice(9)
];

export const TOPO_STEPS = (() => {
  const out: DfsStep[] = [];
  const e = dfsEngine({ out, V: TOPO_V, ADJ: TOPO_ADJ, topo: true });
  e.snap(["T1"], "Vi kjører DFS over alle noder", "Vi trenger bare sluttidene [[f:f]]. Listen bygges mens DFS fullfører nodene.");
  e.init(["T1"]);
  e.outer(TOPO_V, ["T1"], ["T1"]);
  e.snap(["T3"], `Listen er klar, med ${B("list", e.X.list[0])} først`, `Alle piler peker mot høyre i listen, for eksempel ${B("list", "skjorte")} → ${B("list", "belte")}. Den som ble ferdig sist, står først.`, true);
  return out;
})();

function topoFig(view: DfsView) {
  return dfsFig(view, TOPO_V, TOPO_POS, TOPO_EDGES, { radius: 25, sub: TOPO_SUB, W: 380, H: 320 });
}

function TopoExtra(st: DfsStep) {
  return <Rekke8 tittel="Resultatlisten: den sist ferdige først" items={st.view.list} role="list" tom="tom ennå" venstre="først →" />;
}

export function SimTopo() {
  return (
    <Sim8
      title="Topologisk sortering: listen bygges fra venstre"
      steps={TOPO_STEPS}
      code={TOPO_CODE}
      figure={st => topoFig(st.view)}
      extra={TopoExtra}
      nodeValues={st => <NodeVerdier ids={TOPO_V} columns={[
        { label: "d", role: "d", get: x => st.view.d[x] ?? "–" },
        { label: "f", role: "f", get: x => st.view.f[x] ?? "–" }
      ]} />}
      maxScale={1.5}
    />
  );
}

// ---------- Sterke komponenter (lysark 161) ----------
export const SCC_V = ["1", "2", "3", "4", "5", "6", "7", "8"];
export const SCC_ADJ: Record<string, string[]> = { "1": ["2"], "2": ["3", "5", "6"], "3": ["4", "7"], "4": ["3", "8"], "5": ["1", "6"], "6": ["7"], "7": ["6", "8"], "8": [] };
const SCC_POS: Positions = { "1": [50, 40], "5": [210, 40], "2": [50, 110], "6": [210, 110], "3": [50, 180], "7": [210, 180], "4": [50, 250], "8": [210, 250] };
export const SCC_EDGES: (readonly [string, string])[] = [["1", "2"], ["2", "3"], ["2", "5"], ["2", "6"], ["3", "4"], ["3", "7"], ["4", "3"], ["4", "8"], ["5", "1"], ["5", "6"], ["6", "7"], ["7", "6"], ["7", "8"]];
export const SCC_ADJ_T = (() => {
  const t: Record<string, string[]> = Object.fromEntries(SCC_V.map(v => [v, []]));
  SCC_EDGES.forEach(([a, b]) => t[b].push(a));
  return t;
})();
export const SCC_CODE: CodeLine[] = [
  { hdr: true, t: "Strongly-Conn-Comp(G)" },
  { n: "S1", ln: 1, t: "DFS(G) to get u.f for each u" },
  { n: "S2", ln: 2, t: "create Gᵀ" },
  { n: "S3", ln: 3, t: "DFS(Gᵀ) by decreasing u.f" },
  { n: "S4", ln: 4, t: "output DFS-trees as SCCs" },
  { hdr: true, t: "DFS-Visit(G, u)  (kalt av DFS)" },
  ...DFS_CODE.slice(9)
];

const SCC_PHASES = ["DFS(G): finn sluttidene f", "Les sluttidene baklengs", "Snu alle kantene: Gᵀ", "DFS(Gᵀ) i synkende f-rekkefølge", "Hvert DFS-tre er en sterk komponent"];
const phaseOf = (n: number) => ({ n, total: 5, name: SCC_PHASES[n - 1] });

// Første DFS gir sluttidene f. Det er disse tallene andre DFS bruker. Stegene legges i out.
function firstPass(out: DfsStep[], finishOrder: string[]) {
  const a = dfsEngine({ out, V: SCC_V, ADJ: SCC_ADJ, phase: phaseOf(1), finishOrder });
  a.snap(["S1"], "Kjør DFS({{t:G}}) først", "Noter hver node når den får sluttid [[f:f]]. I første DFS følger vi pilene i {{t:G}}. Tallene fra denne DFS-en tar vi med oss videre.");
  a.init(["S1"]);
  a.outer(SCC_V, ["S1"], ["S1"]);
  return { ...a.X.f };
}

export const SCC_STEPS = (() => {
  const out: DfsStep[] = [];
  const finishOrder: string[] = [];
  const fAll = firstPass(out, finishOrder);
  // Synkende f: den siste noden som ble svart, står først. Denne rekkefølgen styrer andre DFS.
  const order = [...finishOrder].reverse();
  const sorted: DfsView = { color: Object.fromEntries(SCC_V.map(x => [x, "b"])), d: {}, f: { ...fAll }, pi: {}, ek: {}, stack: [], list: [], groups: [], tree: null, at: null, order, finishOrder: [...finishOrder], u: null, v: null, edge: null, gt: false };
  out.push({ line: [], banner: "Ferdigtidene fra første DFS er det vi tar med oss", what: `Vi sorterer nodene etter synkende [[f:f]]. Den som ble svart sist, får størst [[f:f]] og står først: ${order.map(x => `${B("t", x)} (${B("f", fAll[x])})`).join(" ")}.`, final: false, phase: phaseOf(2), vars: [["u", "–"], ["v", "–"]], view: sorted });
  const mapping = SCC_EDGES.map(([x, y]) => `${y}→${x}`);
  out.push({ line: ["S2"], banner: "Snu alle kantene: {{t:Gᵀ}}", what: "Hver kant [[u:u]] → [[v:v]] blir [[v:v]] → [[u:u]]. Nodene er de samme.", final: false, phase: phaseOf(3), vars: [["u", "–"], ["v", "–"]], view: { ...sorted, gt: true, mapping } });
  const secondPassStart = out.length;
  const pick = (u: string) => `Neste i listen som ikke er besøkt er ${B("u", u)} med [[f:f]] = ${B("f", fAll[u])}. Derfor starter treet her.`;
  const b = dfsEngine({ out, V: order, all: SCC_V, ADJ: SCC_ADJ_T, gt: true, countComp: true, phase: phaseOf(4), order, pick });
  b.snap(["S3"], `DFS({{t:Gᵀ}}) følger listen fra første DFS`, `Vi går nedover listen. Ringen viser aktiv rot, og gjennomstreket betyr at noden allerede er besøkt.`);
  b.init(["S3"]);
  b.outer(order, ["S3"], ["S3"]);
  const comps: string[][] = [];
  for (let k = 0; k <= b.X.compNo; k++) comps.push(SCC_V.filter(x => b.X.comp[x] === k));
  const kompTekst = comps.map((c, k) => "{" + c.map(x => B("k" + (k + 1), x)).join(" ") + "}").join(", ");
  const doneView: DfsView = { color: { ...b.X.color }, d: { ...b.X.d }, f: { ...b.X.f }, pi: { ...b.X.pi }, ek: { ...b.X.ek }, stack: [], list: [], groups: comps.map((c, k) => ({ k, members: c })), tree: null, at: null, order, u: null, v: null, edge: null, gt: true };
  out.push({ line: ["S4"], banner: `Det er ${B("list", comps.length)} sterke komponenter`, what: `Komponentene er ${kompTekst}. Hver farge er én komponent.`, final: false, phase: phaseOf(5), vars: [["time", "–"], ["u", "–"], ["v", "–"]], view: { ...doneView } });
  out.push({ line: ["S4"], banner: "DFS-skogen: ett tre per komponent", what: `Bare tre-kantene fra DFS(${N("Gᵀ")}) er tegnet. Hver rot står øverst i sitt tre, og hvert tre er én komponent.`, final: true, phase: phaseOf(5), vars: [["time", "–"], ["u", "–"], ["v", "–"]], view: { ...doneView } });
  for (const step of out.slice(secondPassStart)) step.view.firstFinish = fAll;
  return out;
})();

// Feil start: andre DFS starter på node 8, som har minst f, i stedet for den med størst f.
// Node 8 har ingen utgående kanter i G, så den kan ikke nå de andre. Men i Gᵀ når den alt.
export const SCC_WRONG_STEPS = (() => {
  const out: DfsStep[] = [];
  const finishOrder: string[] = [];
  const fAll = firstPass([], finishOrder);
  const order = [...finishOrder].reverse();
  const wrongOrder = ["8", ...order.filter(x => x !== "8")];
  const e = dfsEngine({
    out, V: wrongOrder, all: SCC_V, ADJ: SCC_ADJ_T, gt: true, countComp: true, phase: { n: 4, total: 5, name: "Feil start: 8 først" }, order: wrongOrder,
    pick: u => `${B("u", u)} velges først, selv om den har minst [[f:f]] (${B("f", fAll[u])}).`,
    startWhat: () => `Treet går til alle hvite noder det kan nå i ${N("Gᵀ")}. Vi vet ikke ennå om det er én komponent.`,
    skipWhat: "Den er svart, altså med i treet fra 8. Den startes ikke på nytt.",
    doneBanner: u => `Treet med rot ${B("u", u)} er ferdig, men det er ikke én komponent`,
    doneWhat: members => `Nodene i treet er alle svarte: ${members.map(x => N(x)).join(" ")}. Hver av dem kan nå ${N("8")} i ${N("G")}. Men ${N("8")} har ingen utgående kanter i ${N("G")}, så den kan ikke nå de andre. Treet er ikke én komponent.`
  });
  e.snap(["S3"], `Feil start: DFS({{t:Gᵀ}}) begynner i ${B("u", "8")}`, `Vi bytter ut den første noden i listen. ${B("u", "8")} har minst [[f:f]], så den skulle vært sist.`);
  e.init(["S3"]);
  e.outer(wrongOrder, ["S3"], ["S3"]);
  e.X.u = null; e.X.v = null; e.X.edge = null; e.X.at = null;
  e.snap(["S4"], `Feil svar: ${B("list", 1)} tre i stedet for fire`, `Vi fikk én komponent med alle nodene. Men ${N("8")} kan ikke nå de andre i ${N("G")}, så svaret er feil.`, true);
  for (const step of out) step.view.firstFinish = fAll;
  return out;
})();

function sccFig(view: DfsView) {
  return dfsFig(view, SCC_V, SCC_POS, SCC_EDGES, { noSub: true, W: 380, H: 290, halo: true });
}

// DFS-skogen: bare tre-kantene fra DFS(Gᵀ), ett tre per kolonne. Hver komponent er en gruppe.
const FOREST_POS: Positions = { "1": [55, 50], "5": [55, 130], "2": [55, 210], "3": [150, 50], "4": [150, 130], "7": [250, 50], "6": [250, 130], "8": [340, 50] };
function forestFig(view: DfsView) {
  const nodes = SCC_V.map((x): GraphNode => ({ id: x, x: FOREST_POS[x][0], y: FOREST_POS[x][1], state: "b" }));
  const edges = Object.keys(view.ek).filter(k => view.ek[k] === "tree").map(k => { const [u, v] = k.split(">"); return { u, v, kind: "tree" as const }; });
  const groups = view.groups.map(g => ({ pts: g.members.map(x => ({ x: FOREST_POS[x][0], y: FOREST_POS[x][1] })), color: COMP_COL[g.k % COMP_COL.length] }));
  return <Graph nodes={nodes} edges={edges} W={390} H={290} directed groups={groups} />;
}

// Rekkefølgen fra første DFS, synlig i alle steg. Aktiv rot er ringet, og besøkte noder er gjennomstreket.
function OrdenRad({ view, order }: { view: DfsView; order: readonly string[] }) {
  const live = view.at !== null;
  const ch = chip8("u");
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "8px 10px", display: "grid", gap: 6 }}>
      <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>Rekkefølge etter synkende ferdigtid (fra første DFS)</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
        {order.map((x, i) => {
          const aktiv = live && view.at === i;
          // Aktiv rot er grå mens treet pågår, men den er ikke krysset ut før vi går videre.
          const besokt = live && !aktiv && view.color[x] !== "w";
          return (
            <span key={x} data-aktiv={aktiv ? "ja" : undefined} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", minWidth: 48, padding: "4px 6px", borderRadius: 8, border: "2px solid " + (aktiv ? ch.border : "var(--line)"), background: aktiv ? ch.background : "var(--surface)", opacity: besokt ? 0.4 : 1, textDecoration: besokt ? "line-through" : "none", fontWeight: 600 }}>
              <span style={{ fontSize: 16 }}>{x}</span>
              <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, textDecoration: "none" }}>f={view.firstFinish ? view.firstFinish[x] : view.f[x]}</span>
            </span>
          );
        })}
      </div>
      {live ? <div style={{ fontSize: 12, color: "var(--muted)" }}>Den aktive roten er ringet. Gjennomstreket betyr allerede besøkt, så den starter ikke et nytt tre.</div> : null}
    </div>
  );
}

function SccExtra(st: DfsStep) {
  const { view } = st;
  if (!view.order) return null;
  if (view.finishOrder && !view.mapping) {
    return <>
      <Rekke8 tittel="Svart i denne rekkefølgen (stigende f)" items={view.finishOrder.map(x => `${x} (${view.f[x]})`)} role="f" tom="" />
      <OrdenRad view={view} order={view.order} />
    </>;
  }
  if (view.mapping) {
    return <>
      <OrdenRad view={view} order={view.order} />
      <Rekke8 tittel="Kantene i Gᵀ" items={view.mapping} role="cross" tom="" />
    </>;
  }
  return <>
    <OrdenRad view={view} order={view.order} />
    {view.tree ? <Rekke8 tittel={`Pågående tre: K${view.tree.k + 1}`} items={view.tree.members} role="list" tom="" /> : null}
    <Rekke8 tittel="Funnet så langt" items={view.groups.map(g => `K${g.k + 1}: ${g.members.join(", ")}`)} role="list" tom="Ingen komponenter ennå" />
  </>;
}

function SccValues({ view }: { view: DfsView }) {
  const ff = view.firstFinish;
  return <NodeVerdier ids={SCC_V} columns={ff ? [
    { label: "f fra 1. DFS", role: "f", get: x => ff[x] },
    { label: "d i Gᵀ", role: "d", get: x => view.d[x] ?? "–" },
    { label: "f i Gᵀ", role: "f", get: x => view.f[x] ?? "–" },
    { label: "π", role: "pi", get: x => view.pi[x] ?? "–" }
  ] : [
    { label: "d i G", role: "d", get: x => view.d[x] ?? "–" },
    { label: "f i G", role: "f", get: x => view.f[x] ?? "–" },
    { label: "π", role: "pi", get: x => view.pi[x] ?? "–" }
  ]} />;
}

export function SimSCC() {
  return (
    <Sim8
      title="Sterke komponenter: fem faser"
      steps={SCC_STEPS}
      code={SCC_CODE}
      figure={st => (st.final ? forestFig(st.view) : sccFig(st.view))}
      extra={SccExtra}
      nodeValues={SccValues}
    />
  );
}

export function SimSCCFeil() {
  return (
    <Sim8
      title="Hva går galt om vi starter på 8?"
      steps={SCC_WRONG_STEPS}
      code={SCC_CODE}
      figure={st => sccFig(st.view)}
      extra={SccExtra}
      nodeValues={SccValues}
    />
  );
}
