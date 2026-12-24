// Forelesning 9: simuleringene for disjunkte mengder, Generic-MST, MST-Kruskal og MST-Prim.
// Alle bruker den samme vektede grafen A–E (lec9-felles.tsx), slik at Kruskal og Prim kan sammenlignes direkte.
// Pseudokodene er lysarkenes (forelesn09_kort), linje for linje.
import { useId } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { Sim9, G9, EX_V, EX_POS, EX_E, EX_W, EX_ADJ, EX_SORTED, MST_VEKT, compColor, exEdge, type Edge9, type EdgeKind9, type Node9, type Step9 } from "./lec9-felles";
import { VT9, CHIP9, EDGE9, COMP9, Pill9, tint9, TabellBox9, Rekke9, lt9 } from "./lec9-farger";

type Pair = readonly [u: string, v: string];
const kd = (k: number) => (k === Infinity ? "∞" : k);
const sumW = (edges: readonly string[]) => edges.reduce((s, e) => s + EX_W(e[0], e[1]), 0);
const setStr = (arr: readonly string[]) => (arr.length ? "{" + arr.join(", ") + "}" : "∅");

// ---------- Disjunkte mengder: skog med foreldrepekere ----------
// Roten står øverst, og barna ligger under foreldrene. Hver node har fast kolonne (x), så den bare flytter seg
// vertikalt når forelderen endres. Stikomprimering flytter A opp fra nivå 2 til nivå 1 (pilen blir kortere).
const DS_COL: Record<string, number> = { A: 40, B: 105, C: 170, D: 235, E: 300 };
const DS_V = ["A", "B", "C", "D", "E"];
type Parents = Record<string, string>;
type Ranks = Record<string, number>;
/** Skogen i ett steg. changed er noder med ny forelder. */
type Forest = { p: Parents; rank: Ranks; changed?: string[] };
const DS_TOP = 62, DS_STEP = 70;
function dsPos(p: Parents) {
  const depth = (x: string) => { let d = 0, y = x; while (p[y] !== undefined && p[y] !== y) { y = p[y]; d++; } return d; };
  return Object.fromEntries(DS_V.map(x => [x, [DS_COL[x], DS_TOP + DS_STEP * depth(x)] as const]));
}

// p: forelder per node. rank: rang per node. act: noden vi jobber med. path: noder på Find-Set-stien.
// changed: pekere som nettopp ble endret (grønn). Roten får en grå stiplet ring.
type LabelBox = { l: number; r: number; t: number; b: number };
type RankLabel = { anchor: "start" | "middle" | "end"; x: number; y: number };
type DSFigProps = Forest & { act?: string; actCol?: string; path?: readonly string[] };
export function DSFig({ p, rank, act, actCol = VT9.u, path = [], changed = [] }: DSFigProps) {
  const W = 340, H = 262;
  const marker = useId().replace(/[^a-zA-Z0-9]/g, "");
  const POS = dsPos(p);
  const isRoot = (x: string) => p[x] === x;
  const segD = (px: number, py: number, a: readonly number[], b: readonly number[]) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / L2));
    return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
  };
  // Rangetallet legges der det ikke ligger oppå en peker, en node, en annen rangetikett eller utenfor figuren.
  const rl: Record<string, RankLabel | undefined> = {};
  const placed: LabelBox[] = [];
  const hit = (b: LabelBox, px: number, py: number, pad: number) => px > b.l - pad && px < b.r + pad && py > b.t - pad && py < b.b + pad;
  DS_V.forEach(x => {
    if (rank[x] === undefined) return;
    const [cx0, cy0] = POS[x];
    const wdt = 7.4 * (`rank ${rank[x]}`).length;
    const cands: (RankLabel & { mx: number; my: number; l: number; r: number })[] = [
      { anchor: "start", x: cx0 + 28, y: cy0 + 5, mx: cx0 + 28 + wdt / 2, my: cy0, l: cx0 + 28, r: cx0 + 28 + wdt },
      { anchor: "end", x: cx0 - 28, y: cy0 + 5, mx: cx0 - 28 - wdt / 2, my: cy0, l: cx0 - 28 - wdt, r: cx0 - 28 },
      { anchor: "middle", x: cx0, y: cy0 + 44, mx: cx0, my: cy0 + 40, l: cx0 - wdt / 2, r: cx0 + wdt / 2 },
      { anchor: "middle", x: cx0, y: cy0 - 32, mx: cx0, my: cy0 - 36, l: cx0 - wdt / 2, r: cx0 + wdt / 2 }
    ];
    let pick: RankLabel = cands[0], box: LabelBox | undefined, best = -1e9;
    for (const c of cands) {
      const b = { l: c.l, r: c.r, t: c.my - 8, b: c.my + 8 };
      if (b.l < 3 || b.r > W - 3 || b.t < 4 || b.b > H - 4) continue;
      if (DS_V.some(y => hit(b, POS[y][0], POS[y][1], 30))) continue;
      if (placed.some(q => !(b.r < q.l - 3 || b.l > q.r + 3 || b.b < q.t - 3 || b.t > q.b + 3))) continue;
      let score = 1e9;
      DS_V.forEach(y => {
        if (p[y] !== y && p[y] !== undefined) [[b.l, b.t], [b.r, b.t], [b.l, b.b], [b.r, b.b], [c.mx, c.my]].forEach(([qx, qy]) => { score = Math.min(score, segD(qx, qy, POS[y], POS[p[y]])); });
      });
      if (score > best) { best = score; pick = c; box = b; }
    }
    if (box) placed.push(box);
    rl[x] = pick;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "hidden" }} role="img" aria-label="Disjunkte mengder som skog">
      <defs>
        <marker id={`ds9-arr-${marker}`} markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: VT9.p }} />
        </marker>
        <marker id={`ds9-arr-ok-${marker}`} markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#16a34a" />
        </marker>
      </defs>
      {DS_V.map(x => {
        if (isRoot(x)) return null;
        const [ax, ay] = POS[x], [bx, by] = POS[p[x]];
        const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
        const ux = dx / L, uy = dy / L;
        const ok = changed.includes(x);
        return <line key={"p" + x} x1={ax + ux * 23} y1={ay + uy * 23} x2={bx - ux * 25} y2={by - uy * 25} stroke={ok ? "#16a34a" : VT9.p} strokeWidth={ok ? 4 : 2.5} markerEnd={`url(#ds9-arr-${ok ? "ok-" : ""}${marker})`} />;
      })}
      {DS_V.map(x => {
        const [cx, cy] = POS[x];
        const rootRing = isRoot(x);
        const onPath = path.includes(x);
        const label = rl[x];
        return (
          <g key={x}>
            {rootRing && <circle cx={cx} cy={cy} r={29} fill="none" strokeWidth="2.5" strokeDasharray="5 3" style={{ stroke: "var(--muted)" }} />}
            {act === x && <circle cx={cx} cy={cy} r={34} fill="none" strokeWidth="3" style={{ stroke: actCol }} />}
            {/* Nodene er nøytrale (uten fyll). Den aktive stien får rollen p sin tint. */}
            <circle cx={cx} cy={cy} r={22} strokeWidth={2.5} style={{ fill: onPath ? tint9(CHIP9.p) : "none", stroke: onPath ? CHIP9.p : "var(--fg)" }} />
            <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="600" style={{ fill: onPath ? CHIP9.p : "var(--fg)" }}>{x}</text>
            {label && <Pill9 x={label.x} y={label.y} anchor={label.anchor} text={`rank ${rank[x]}`} col={CHIP9.rank} fs={12} />}
          </g>
        );
      })}
    </svg>
  );
}

export const SAME_COMPONENT_CODE: CodeLine[] = [
  { hdr: true, t: "Same-Component(u, v)" },
  { n: "S1", ln: 1, t: "if Find-Set(u) == Find-Set(v)" },
  { n: "S2", ln: 2, t: "  return true" },
  { n: "S3", ln: 3, t: "else return false" }
];

export const DS_CODE: CodeLine[] = [
  { hdr: true, t: "Make-Set(x)" },
  { n: "MS1", ln: 1, t: "x.p = x" },
  { n: "MS2", ln: 2, t: "x.rank = 0" },
  { hdr: true, t: "Union(x, y)" },
  { n: "U1", ln: 1, t: "Link(Find-Set(x), Find-Set(y))" },
  { hdr: true, t: "Link(x, y)" },
  { n: "L1", ln: 1, t: "if x.rank > y.rank" },
  { n: "L2", ln: 2, t: "  y.p = x" },
  { n: "L3", ln: 3, t: "else x.p = y" },
  { n: "L4", ln: 4, t: "  if x.rank == y.rank" },
  { n: "L5", ln: 5, t: "    y.rank = y.rank + 1" },
  { hdr: true, t: "Find-Set(x)" },
  { n: "F1", ln: 1, t: "if x ≠ x.p" },
  { n: "F2", ln: 2, t: "  x.p = Find-Set(x.p)" },
  { n: "F3", ln: 3, t: "return x.p" },
  ...SAME_COMPONENT_CODE
];

// Operasjonene på skogen, i rekkefølge. Hvert steg er en tilstand, og den genereres fra samme tilstand som figuren.
type DSStep = Step9 & Forest & { act?: string; path?: string[] };
function dsSteps() {
  const out: DSStep[] = [];
  const p: Parents = {}, rank: Ranks = {};
  const push = (o: Omit<DSStep, "p" | "rank">) => out.push({ p: { ...p }, rank: { ...rank }, ...o });

  // 1. Make-Set på alle
  DS_V.forEach(x => { p[x] = x; rank[x] = 0; });
  push({ line: ["MS1", "MS2"], banner: "Make-Set(x) for A–E", what: "Hver node blir sin egen mengde: x.p = x, og rank = 0.", why: "Hver node er roten i sitt eget tre.", vars: [["x", "A–E"], ["rank", 0]], phase: "Make-Set" });

  // 2. Union(A, B): rang lik, så A blir barn av B
  push({ line: ["U1"], act: "A", banner: "Union(A, B)", what: "Finn representantene først: Find-Set(A) = A og Find-Set(B) = B.", why: "Union kobler rotene sammen, ikke nodene direkte.", vars: [["x", "A"], ["y", "B"], ["rank", 0]], phase: "Union" });
  p.A = "B";
  push({ line: ["L1", "L3"], act: "A", changed: ["A"], banner: "Link(A, B): rang lik, så A.p = B", what: "Rangen er lik (0 = 0), så den første blir barn av den andre: A.p = B.", why: "I denne pseudokoden blir den andre roten forelder når rangene er like.", vars: [["x", "A"], ["y", "B"], ["rank", "0 = 0"]], phase: "Union" });
  rank.B = 1;
  push({ line: ["L4", "L5"], act: "B", banner: "Rangen til B øker: 0 → 1", what: "Når rangene var like, øker rangen til roten med 1.", why: "Rang er en øvre grense for høyden. Den er ikke høyden selv.", vars: [["y", "B"], ["rank", 1]], phase: "Union" });

  // 3. Union(C, D): samme som over
  push({ line: ["U1"], act: "C", banner: "Union(C, D)", what: "Find-Set(C) = C og Find-Set(D) = D. Begge har rang 0.", why: "Like rang: den første blir barn av den andre.", vars: [["x", "C"], ["y", "D"], ["rank", 0]], phase: "Union" });
  p.C = "D"; rank.D = 1;
  push({ line: ["L1", "L3", "L4", "L5"], act: "D", changed: ["C"], banner: "Link(C, D): C.p = D, og D.rank = 1", what: "Rangen er lik, så C.p = D, og rangen til D øker fra 0 til 1.", why: "Treet med C og D har høyde 1.", vars: [["x", "C"], ["y", "D"], ["rank", 1]], phase: "Union" });

  // 4. Union(B, D): begge har rang 1, så B blir barn av D og D får rang 2
  push({ line: ["U1"], act: "B", banner: "Union(B, D)", what: "Find-Set(B) = B og Find-Set(D) = D. Begge har rang 1.", why: "Nå må vi sette sammen to trær med samme rang.", vars: [["x", "B"], ["y", "D"], ["rank", 1]], phase: "Union" });
  p.B = "D"; rank.D = 2;
  push({ line: ["L1", "L3", "L4", "L5"], act: "D", changed: ["B"], banner: "Link(B, D): B.p = D, og D.rank = 2", what: "Rangen er lik (1 = 1), så B.p = D. Rangen til D øker fra 1 til 2.", why: "Nå er A → B → D en sti med to kanter. Det trenger vi til neste steg.", vars: [["x", "B"], ["y", "D"], ["rank", 2]], phase: "Union" });

  // 5. Find-Set(A): stien A → B → D, og A får D som forelder
  push({ line: ["F1"], act: "A", path: ["A", "B", "D"], banner: "Find-Set(A): stien A → B → D", what: "A er ikke roten, så vi må gå videre oppover: A.p = B, og B.p = D.", why: "To kanter fra A til roten. Find-Set må gå hele veien.", vars: [["x", "A"], ["x.p", "B"], ["rank", 0]], phase: "Find-Set" });
  p.A = "D";
  push({ line: ["F2", "F3"], act: "A", changed: ["A"], path: ["A", "B", "D"], banner: "Stikomprimering: A.p = D", what: "Pekeren til A er nå direkte til roten D. Finn-operasjonen sparer tid neste gang.", why: "Rangene endres ikke. Rangen er bare en øvre grense for høyden.", vars: [["x", "A"], ["x.p", "D"], ["rank", 0]], phase: "Find-Set" });

  // 6. Union(D, E): rang 2 mot rang 0, så E blir barn av D
  push({ line: ["U1"], act: "E", banner: "Union(D, E)", what: "Find-Set(D) = D (rang 2) og Find-Set(E) = E (rang 0).", why: "Den med høyest rang blir rot, og den lave henger under.", vars: [["x", "D"], ["y", "E"], ["rank", "2 > 0"]], phase: "Union" });
  p.E = "D";
  push({ line: ["L1", "L2"], act: "E", changed: ["E"], banner: "Link(D, E): E.p = D", what: "Rangen til D (2) er større enn rangen til E (0), så E.p = D. Rangen til D endres ikke.", why: "Ved å henge det lavere rangtreet under roten med høyere rang, beholdes den høyere rangen som øvre grense for høyden.", vars: [["x", "D"], ["y", "E"], ["rank", "2 > 0"]], phase: "Union" });

  // 7. Same-Component(A, E): begge har roten D
  push({ line: ["S1"], act: "A", banner: "Same-Component(A, E): [[ok:D = D]]", what: "Find-Set(A) = D og Find-Set(E) = D. Samme rot.", why: "Like representanter betyr at A og E er i samme mengde.", vars: [["u", "A"], ["v", "E"], ["Find-Set", "D = D"]], phase: "Same-Component" });
  push({ line: ["S2"], act: "A", banner: "Same-Component(A, E) = [[ok:true]]", what: "A og E er i samme mengde, altså samme komponent.", why: "Kruskal legger til kanten bare når representantene er ulike.", vars: [["u", "A"], ["v", "E"], ["returnerer", "true"]], phase: "Same-Component", final: true });
  return out;
}

const DS_STEPS = dsSteps();
export function SimDisjoint() {
  return (
    <Sim9
      title="Disjunkte mengder som skog: Make-Set, Union, Find-Set"
      macTitle="Skog-implementasjonen"
      steps={DS_STEPS}
      code={DS_CODE}
      nodeValues={st => <ForestValues {...st} />}
      figure={st => <DSFig {...st} actCol={st.vars.some(([n]) => n === "u") ? VT9.u : VT9.x} />}
    />
  );
}

// ---------- Statisk: rang og stikomprimering ----------
export function DSKomprimering() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <DSFig p={{ A: "B", B: "D", C: "D", D: "D", E: "E" }} rank={{ A: 0, B: 1, C: 0, D: 2, E: 0 }} path={["A", "B", "D"]} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Før Find-Set(A): stien A → B → D")}</div>
      </div>
      <div>
        <DSFig p={{ A: "D", B: "D", C: "D", D: "D", E: "E" }} rank={{ A: 0, B: 1, C: 0, D: 2, E: 0 }} changed={["A"]} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Etter: A.p = D. Rangene er uendret")}</div>
      </div>
    </div>
  );
}

// ---------- Generic-MST: snitt og trygg kant ----------
export const GEN_CODE: CodeLine[] = [
  { n: "1", ln: 1, t: "A = ∅" },
  { n: "2", ln: 2, t: "while A does not form a spanning tree" },
  { n: "3", ln: 3, t: "  find an edge (u, v) that is safe for A" },
  { n: "4", ln: 4, t: "  A = A ∪ {(u, v)}" },
  { n: "5", ln: 5, t: "return A" }
];

type GenStep = Step9 & { st: { S: string[]; A: string[]; cross?: Pair[]; cur?: Pair } };
export function genSteps() {
  const out: GenStep[] = [];
  const ITER: { S: string[]; cross: Pair[]; pick: Pair; last: boolean }[] = [
    { S: ["A"], cross: [["A", "B"], ["A", "C"]], pick: ["A", "B"], last: false },
    { S: ["A", "B"], cross: [["B", "C"], ["B", "D"], ["A", "C"]], pick: ["B", "C"], last: false },
    { S: ["A", "B", "C"], cross: [["C", "D"], ["B", "D"], ["C", "E"]], pick: ["C", "D"], last: false },
    { S: ["A", "B", "C", "D"], cross: [["D", "E"], ["C", "E"]], pick: ["D", "E"], last: true }
  ];
  let Aset: string[] = [];
  out.push({ line: ["1"], st: { S: [], A: [] }, banner: "[[A:A]] = ∅", what: "Vi har ingen kanter ennå. [[A:A]] skal bli en del av et minimalt spenntre.", why: "Generic-MST utvider [[A:A]] med én trygg kant om gangen.", vars: [["A", "∅"]] });
  ITER.forEach(it => {
    out.push({ line: ["2"], st: { S: [], A: [...Aset] }, banner: "Er [[A:A]] et spenntre ennå?", what: `[[A:A]] har ${Aset.length} kant${Aset.length === 1 ? "" : "er"}. Et spenntre på 5 noder har 4.`, why: "Vi fortsetter så lenge A ikke er et spenntre.", vars: [["A", setStr(Aset)], ["|A|", Aset.length]] });
    out.push({ line: ["3"], st: { S: it.S, A: [...Aset], cross: it.cross }, banner: `Snitt: [[S:S]] = ${setStr(it.S)}`, what: `Lilla noder er i [[S:S]]. Stiplede kanter krysser snittet: ${it.cross.map(([a, b]) => a + b).join(", ")}. Ingen kant i [[A:A]] krysser snittet, så snittet respekterer [[A:A]].`, why: "Den letteste av disse er trygg.", vars: [["S", setStr(it.S)], ["A", setStr(Aset)]] });
    const [a, b] = it.pick;
    const wpick = EX_W(a, b);
    out.push({ line: ["3"], st: { S: it.S, A: [...Aset], cross: it.cross, cur: it.pick }, banner: `Lett kant over snittet: ${a}${b} (w = [[w:${wpick}]])`, what: `Gul kant: ${a}${b} er den letteste over snittet, så den er trygg.`, why: "Trygg betyr at den kan legges til A uten at A slutter å være en del av et minimalt spenntre.", vars: [["u", a], ["v", b], ["w", wpick], ["S", setStr(it.S)]] });
    Aset = [...Aset, a + b];
    out.push({ line: ["4"], st: { S: it.S, A: [...Aset], cross: [] }, banner: `Legg (${a}, ${b}) til [[A:A]]`, what: `Nå har [[A:A]] ${Aset.length} kant${Aset.length === 1 ? "" : "er"}.`, why: it.last ? "Nå er det 4 kanter og 5 noder. A er et spenntre." : "Vi gjentar med et større snitt.", vars: [["A", setStr(Aset)], ["w(A)", sumW(Aset)]] });
  });
  const vekt = sumW(Aset);
  out.push({ line: ["5"], st: { S: EX_V, A: [...Aset] }, banner: `[[A:A]] er et minimalt spenntre med vekt [[ok:${vekt}]]`, what: `Alle 5 noder er med, og [[A:A]] har 4 kanter.`, why: "Generic-MST er ikke en konkret algoritme. Kruskal og Prim er to måter å velge den trygge kanten på.", vars: [["w(A)", vekt]], final: true });
  return out;
}

function genFig({ st }: GenStep) {
  const inS = new Set(st.S);
  const tree = new Set(st.A);
  const nodes = EX_V.map(id => ({ id, x: EX_POS[id][0], y: EX_POS[id][1], fill: inS.has(id) ? COMP9[0].c : undefined, stroke: inS.has(id) ? COMP9[0].c : undefined }));
  const edges = EX_E.map(([u, v, w]) => {
    const key = u + v;
    const inA = tree.has(key);
    const cross = st.cross?.some(([a, b]) => a + b === key);
    const isCur = st.cur?.join("") === key;
    const kind: EdgeKind9 = isCur ? "cur" : inA ? "tree" : cross ? "cand" : "plain";
    return { u, v, w, kind };
  });
  return <G9 nodes={nodes} edges={edges} W={340} H={280} />;
}

const GEN_STEPS = genSteps();
export function SimGeneric() {
  return (
    <Sim9
      title="Generic-MST: velg en trygg kant over et snitt, én om gangen"
      macTitle="Generic-MST(G, w)"
      steps={GEN_STEPS}
      code={GEN_CODE}
      figure={genFig}
    />
  );
}

// ---------- MST-Kruskal ----------
export const KR_CODE: CodeLine[] = [
  { n: "1", ln: 1, t: "A = ∅" },
  { n: "2", ln: 2, t: "for each vertex v ∈ G.V" },
  { n: "3", ln: 3, t: "  Make-Set(v)" },
  { n: "4", ln: 4, t: "create list of edges in G.E" },
  { n: "5", ln: 5, t: "sort list by w" },
  { n: "6", ln: 6, t: "for each edge (u, v) in list" },
  { n: "7", ln: 7, t: "  if Find-Set(u) ≠ Find-Set(v)" },
  { n: "8", ln: 8, t: "    A = A ∪ {(u, v)}" },
  { n: "9", ln: 9, t: "    Union(u, v)" },
  { n: "10", ln: 10, t: "return A" }
];

type EdgeStates = Record<string, EdgeKind9 | undefined>;
/** kant er kanten som vurderes. comp er komponenten til hver node. vis sier hva steget viser. */
type KruskalStep = Step9 & { kant?: string; st: EdgeStates; comp: Record<string, number>; forest: Forest; vis: "init" | "check" | "add" | "skip" | "end" };
export function kruskalSteps() {
  const out: KruskalStep[] = [];
  // Den disjunkte mengde-skogen som Kruskal bruker. Pekerne og rangene er de samme som i SimDisjoint.
  const p: Parents = {}, rank: Ranks = {};
  EX_V.forEach(v => { p[v] = v; rank[v] = 0; });
  const root = (x: string): string => p[x] === x ? x : root(p[x]);
  const find = (x: string) => {
    if (p[x] !== x) p[x] = find(p[x]);
    return p[x];
  };
  const compFrom = () => Object.fromEntries(EX_V.map(v => [v, EX_V.indexOf(root(v))]));
  const forest = (changed: string[] = []): Forest => ({ p: { ...p }, rank: { ...rank }, changed });
  const link = (u: string, v: string) => {
    const rx = find(u), ry = find(v);
    if (rank[rx] > rank[ry]) { p[ry] = rx; return ry; }
    p[rx] = ry;
    if (rank[rx] === rank[ry]) rank[ry] += 1;
    return rx;
  };
  let Aset: string[] = [];
  let wsum = 0;
  out.push({ line: ["1", "2", "3"], phase: "Fase 1: forberedelse", banner: "Start: hver node er sin egen mengde", what: "[[A:A]] er tom. Hver node er sin egen mengde, og skogen har fem trær med én node hver.", why: "Make-Set på hver node. Skogen er det vi bruker til å sjekke sykler.", vars: [["A", "∅"]], comp: compFrom(), forest: forest(), st: {}, vis: "init" });
  out.push({ line: ["4", "5"], phase: "Fase 1: forberedelse", banner: "Sorter kantene etter vekt", what: "Kantene står nå i stigende rekkefølge. Kruskal går gjennom listen fra den letteste.", why: "Den letteste kanten som ikke lager en sykel, er alltid trygg.", vars: [["A", "∅"]], comp: compFrom(), forest: forest(), st: {}, vis: "init" });
  // Kantene går i sortert rekkefølge. Tilstanden (valgt, hoppet over, vurderes nå) følger med i hvert steg.
  const kanter = EX_SORTED.map(([u, v, w]) => ({ u, v, w, key: u + v }));
  const result: EdgeStates = {};
  const states = (): EdgeStates => Object.fromEntries(kanter.map(x => [x.key, result[x.key] ?? "plain"]));
  kanter.forEach(e => {
    const previous = { ...p };
    const ru = find(e.u), rv = find(e.v);
    const compressed = EX_V.filter(v => previous[v] !== p[v]);
    const same = ru === rv;
    // Kanten som vurderes er gul i sjekk-steget. Etter at den er lagt til, er den grønn.
    const st = (vurderes = true) => { const m = states(); if (vurderes) m[e.key] = "cur"; return m; };
    out.push({
      line: ["6", "7"], phase: "Fase 2: kantene i rekkefølge", kant: e.key, st: st(),
      banner: `Kant ${e.key} (vekt [[w:${e.w}]]): ${same ? `[[bad:Find-Set(${e.u}) ≠ Find-Set(${e.v}) er usann]]` : `[[ok:Find-Set(${e.u}) ≠ Find-Set(${e.v}) er sann]]`}`,
      what: same
        ? `Find-Set(${e.u}) = ${ru} og Find-Set(${e.v}) = ${rv}. ${e.u} og ${e.v} er allerede i samme tre, så kanten ville lage en sykel. Kanten hoppes over.`
        : `Find-Set(${e.u}) = ${ru} og Find-Set(${e.v}) = ${rv}. Ulike trær, så kanten lager ingen sykel. Den er gul til den legges til.`,
      why: same ? "Hoppet over: ingen ny kobling." : "Den letteste kanten som ikke lager en sykel, legges til.",
      vars: [["u", e.u], ["v", e.v], ["Find-Set(u)", ru], ["Find-Set(v)", rv], ["w", e.w], ["w(A)", wsum]],
      comp: compFrom(), forest: forest(compressed), vis: "check"
    });
    if (!same) {
      result[e.key] = "tree";
      Aset = [...Aset, e.key];
      wsum += e.w;
      const child = link(e.u, e.v);
      out.push({
        line: ["8", "9"], phase: "Fase 2: kantene i rekkefølge", kant: e.key, st: st(false),
        banner: `Legg (${e.u}, ${e.v}) til [[A:A]]`,
        what: `Kanten blir grønn. Union(${e.u}, ${e.v}) binder trærne sammen: roten ${child} peker på den andre roten.`,
        why: `Nå har [[A:A]] ${Aset.length} kant${Aset.length === 1 ? "" : "er"}. Vekten er [[w:${wsum}]].`,
        vars: [["u", e.u], ["v", e.v], ["w", e.w], ["A", setStr(Aset)], ["w(A)", wsum]],
        comp: compFrom(), forest: forest([child]), vis: "add"
      });
    } else {
      result[e.key] = "rej";
      out.push({ line: ["7"], phase: "Fase 2: kantene i rekkefølge", kant: e.key, st: st(false),
        banner: `Hopp over ${e.key}`, what: "Endepunktene har samme representant. Kantsettet A endres ikke.",
        vars: [["u", e.u], ["v", e.v], ["A", setStr(Aset)], ["w(A)", wsum]],
        comp: compFrom(), forest: forest(), vis: "skip" });
    }
  });
  out.push({ line: ["10"], phase: "Fase 2: kantene i rekkefølge", st: states(), banner: `[[A:A]] er et minimalt spenntre med vekt [[ok:${wsum}]]`, what: `[[A:A]] har ${Aset.length} kanter, én mindre enn antall noder. Skogen er ett tre.`, why: `Kruskal har valgt AB, BC, CD og DE: 2 + 3 + 4 + 7 = ${wsum}.`, vars: [["A", setStr(Aset)], ["w(A)", wsum]], comp: compFrom(), forest: forest(), vis: "end", final: true });
  return out;
}

const KRUSKAL_STEPS = kruskalSteps();
export function SimKruskal() {
  return (
    <Sim9
      title="MST-Kruskal på den vektede grafen A–E"
      macTitle="MST-Kruskal(G, w)"
      steps={KRUSKAL_STEPS}
      code={KR_CODE}
      figure={kruskalFig}
      nodeValues={st => <ForestValues {...st.forest} />}
      extra={st => <>{!st.line.includes("1") && <KruskalListe st={st.st} />}<div style={{ marginTop: 8 }}><div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>Skogen: hvilke noder som er i samme tre</div><DSFig {...st.forest} /></div></>}
    />
  );
}

function kruskalFig(st: KruskalStep) {
  const { comp } = st;
  // Ensomme noder er nøytrale. Noder i samme mengde (minst to) får samme komponentfarge.
  const size = (idx: number) => EX_V.filter(id => comp[id] === idx).length;
  const nodes = EX_V.map(id => {
    const idx = comp[id];
    const col = size(idx) > 1 ? compColor(idx) : undefined;
    return { id, x: EX_POS[id][0], y: EX_POS[id][1], fill: col, stroke: col, ring: st.vis === "check" && st.kant?.includes(id) ? VT9.u : undefined };
  });
  const edges = EX_SORTED.map(([u, v, w]) => ({ u, v, w, kind: st.st[u + v] }));
  return <G9 nodes={nodes} edges={edges} W={340} H={280} />;
}

function KruskalListe({ st }: { st: EdgeStates }) {
  return (
    <div style={{ marginTop: 4 }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Kantene sortert etter vekt</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {EX_SORTED.map(([u, v, w]) => {
          const k = st[u + v] ?? "plain";
          // Samme kantfarge som i figuren. Gul kant (vurderes) har mørk tekst, slik at den er lesbar i begge moduser.
          const col = EDGE9[k];
          const txt = k === "cur" ? "#78350f" : k === "plain" ? "var(--muted)" : col;
          return (
            <span key={u + v} style={{ border: "2px solid " + col, borderRadius: 999, padding: "3px 10px", fontWeight: 600, fontSize: 14, color: txt, background: k === "cur" ? "#fef3c7" : "var(--surface)", textDecoration: k === "rej" ? "line-through" : "none", whiteSpace: "nowrap" }}>{u}{v} = {w}</span>
          );
        })}
      </div>
    </div>
  );
}

// ---------- MST-Prim ----------
export const PR_CODE: CodeLine[] = [
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V" },
  { n: "2", ln: 2, t: "  u.key = ∞" },
  { n: "3", ln: 3, t: "  u.π = NIL" },
  { n: "4", ln: 4, t: "r.key = 0" },
  { n: "5", ln: 5, t: "Q = ∅" },
  { n: "6", ln: 6, t: "for each vertex u ∈ G.V" },
  { n: "7", ln: 7, t: "  Insert(Q, u)" },
  { n: "8", ln: 8, t: "while Q ≠ ∅" },
  { n: "9", ln: 9, t: "  u = Extract-Min(Q)" },
  { n: "10", ln: 10, t: "  for each v ∈ G.Adj[u]" },
  { n: "11", ln: 11, t: "    if v ∈ Q and w(u, v) < v.key" },
  { n: "12", ln: 12, t: "      v.π = u" },
  { n: "13", ln: 13, t: "      v.key = w(u, v)" },
  { n: "14", ln: 14, t: "      Decr-Key(Q, v, w(u, v))" }
];

const ek = (u: string, v: string) => exEdge(u, v).slice(0, 2).join("");
/** q er køen i uttaksrekkefølge. tree er kantene i treet, og cur er kanten som vurderes. changed er noden med ny key. */
type PrimStep = Step9 & {
  key: Record<string, number>; pi: Record<string, string>; inQ: Record<string, boolean>; tree: string[]; treeNodes: string[];
  u: string | null; q: string[]; cur?: Pair; changed?: string;
};
export function primSteps() {
  const out: PrimStep[] = [];
  const R = "A";
  const key: PrimStep["key"] = {}, pi: PrimStep["pi"] = {}, inQ: PrimStep["inQ"] = {}, tree: string[] = [], treeNodes: string[] = [];
  let u: string | null = null;
  EX_V.forEach(v => { key[v] = v === R ? 0 : Infinity; pi[v] = "NIL"; inQ[v] = false; });
  const snap = () => ({ key: { ...key }, pi: { ...pi }, inQ: { ...inQ }, tree: [...tree], treeNodes: [...treeNodes], u });
  const qStr = () => EX_V.filter(v => inQ[v]).sort((a, b) => (key[a] - key[b]) || a.localeCompare(b)).map(v => v + kd(key[v]));
  out.push({ line: ["1", "2", "3", "4"], phase: "Initialisering", banner: "key = ∞ for alle, og key(A) = 0", what: "Startnoden r = A får key 0, så den tas ut først. Alle andre har ∞: vi vet ingen kant til dem ennå.", why: "key er vekten på den letteste kanten fra treet til noden. Ikke en avstand til startnoden.", vars: [["r", R], ["key(A)", 0], ["π", "NIL"]], ...snap(), q: qStr() });
  EX_V.forEach(v => { inQ[v] = true; });
  out.push({ line: ["5", "6", "7"], phase: "Initialisering", banner: "Q = {A, B, C, D, E}", what: "Alle nodene legges i køen. Figuren viser køen i uttaksrekkefølge etter key.", why: "Extract-Min tar alltid ut noden med lavest key.", vars: [["Q", "alle"]], ...snap(), q: qStr() });
  for (let it = 0; it < EX_V.length; it++) {
    const cand = EX_V.filter(v => inQ[v]).sort((a, b) => (key[a] - key[b]) || a.localeCompare(b));
    const pick = cand[0];
    // Ta ut noden med lavest key.
    inQ[pick] = false;
    u = pick;
    if (pi[pick] !== "NIL") tree.push(pi[pick] + pick);
    treeNodes.push(pick);
    out.push({ line: ["8", "9"], phase: "Løkken", banner: `Extract-Min: u = ${pick} (key ${kd(key[pick])})`, what: pick === R ? `${pick} er startnoden, så den tas først. Den legges i treet uten kant.` : `${pick} har lavest key i Q, så kanten ${ek(pi[pick], pick)} (vekt ${key[pick]}) legges til treet.`, why: "Etter rotuttaket er forgjengerkanten en lett kant over snittet mellom treet og Q. Derfor er den trygg.", vars: [["u", pick], ["key", kd(key[pick])], ["π", pi[pick]]], ...snap(), q: qStr() });
    for (const v of EX_ADJ[pick]) {
      const w = EX_W(pick, v);
      if (!inQ[v]) {
        out.push({ line: ["10", "11"], phase: "Løkken", banner: `${v} er allerede i treet`, what: `${v} er ferdig. Kanten ${ek(pick, v)} krysser ikke snittet mellom treet og Q.`, why: "Vi ser bare på noder som fortsatt er i Q.", vars: [["u", pick], ["v", v], ["w(u, v)", w]], ...snap(), cur: [pick, v], q: qStr() });
        continue;
      }
      if (w < key[v]) {
        out.push({ line: ["10", "11"], phase: "Løkken", banner: `Sjekk: ${w} < key(${v}) = ${kd(key[v])} er [[ok:sann]]`, what: `Gul kant: ${ek(pick, v)} er kanten vi vurderer. Den er bedre enn den vi har, så vi oppdaterer ${v}.`, why: "Vi oppdaterer key og π for v.", vars: [["u", pick], ["v", v], ["w(u, v)", w], ["key", kd(key[v])]], ...snap(), cur: [pick, v], q: qStr() });
        pi[v] = pick; key[v] = w;
        out.push({ line: ["12", "13", "14"], phase: "Løkken", banner: `${v}.π = ${pick}, ${v}.key = ${w}`, what: `Decr-Key flytter ${v} opp i køen, fordi key er mindre nå.`, why: "Når en node får lavere key, kan den bli den neste som tas ut.", vars: [["u", pick], ["v", v], ["key", w], ["π", pick]], ...snap(), cur: [pick, v], q: qStr(), changed: v });
      } else {
        out.push({ line: ["10", "11"], phase: "Løkken", banner: `Sjekk: ${w} < key(${v}) = ${kd(key[v])} er [[bad:usann]]`, what: `Vi har allerede en kant til ${v} som er like lett eller lettere. Ingen endring.`, why: "Prim beholder alltid den letteste kanten fra treet til hver node i Q.", vars: [["u", pick], ["v", v], ["w(u, v)", w], ["key", key[v]]], ...snap(), cur: [pick, v], q: qStr() });
      }
    }
  }
  u = null;
  out.push({ line: ["8"], phase: "Løkken", banner: `Treet er ferdig: vekt [[ok:${MST_VEKT}]]`, what: "Alle 5 nodene er tatt ut, og treet har 4 kanter. Q er tom.", why: "Kantene er AB, BC, CD og DE, med vekt 2 + 3 + 4 + 7 = 16.", vars: [["Q", "∅"], ["w(T)", MST_VEKT]], ...snap(), q: [], final: true });
  return out;
}

const PRIM_STEPS = primSteps();
export function SimPrim() {
  return (
    <Sim9
      title="MST-Prim fra startnoden A: key, π og køen Q"
      macTitle="MST-Prim(G, w, r)"
      steps={PRIM_STEPS}
      code={PR_CODE}
      figure={primFig}
      nodeValues={PrimValues}
      extra={st => <Rekke9 tittel="Q i uttaksrekkefølge" items={st.q} color={CHIP9.Q} tom="tom" />}
    />
  );
}

function primFig(st: PrimStep) {
  const treeSet = new Set(st.treeNodes);
  const nodes = EX_V.map((id): Node9 => {
    const inT = treeSet.has(id);
    const subTxt = inT ? "i treet" : `key ${kd(st.key[id])}`;
    return {
      id, x: EX_POS[id][0], y: EX_POS[id][1],
      fill: inT ? "#166534" : undefined, stroke: st.u === id ? VT9.u : inT ? "#166534" : "var(--fg)",
      ring: st.u === id ? VT9.u : undefined,
      sub: subTxt, subCol: inT ? "#166534" : (st.changed === id ? "#166534" : CHIP9.key)
    };
  });
  const edges = EX_E.map(([a, b, w]): Edge9 => {
    const key = a + b;
    const isTree = st.tree.includes(key) || st.tree.includes(b + a);
    const isPiCand = !isTree && ((st.pi[a] === b && st.inQ[a]) || (st.pi[b] === a && st.inQ[b]));
    const isCur = st.cur?.includes(a) && st.cur.includes(b);
    return { u: a, v: b, w, kind: isCur ? "cur" : isTree ? "tree" : isPiCand ? "cand" : "plain" };
  });
  return <G9 nodes={nodes} edges={edges} W={340} H={280} />;
}

function PrimValues(st: PrimStep) {
  return <TabellBox9 ids={EX_V} rows={[
    { label: "key", key: "key", get: v => kd(st.key[v]), hot: v => st.changed === v },
    { label: "π", key: "pi", get: v => st.pi[v], hot: v => st.changed === v }
  ]} />;
}

export function ForestValues({ p, rank, changed = [] }: Forest) {
  return <TabellBox9 ids={EX_V} rows={[
    { label: "p", key: "p", get: v => rank[v] === undefined ? "–" : p[v], hot: v => changed.includes(v) },
    { label: "rank", key: "rank", get: v => rank[v] ?? "–" }
  ]} />;
}

// ---------- Statisk: spenntrær og minimale spenntrær ----------
const EX_NODES = EX_V.map(id => ({ id, x: EX_POS[id][0], y: EX_POS[id][1] }));
// Grafen A–E med kantene i treet markert.
const withTree = (tree: readonly Pair[]) => EX_E.map(([u, v, w]): Edge9 => ({ u, v, w, kind: tree.some(([a, b]) => (a === u && b === v) || (a === v && b === u)) ? "tree" : "plain" }));
export function SpenntreFig() {
  const T1: Pair[] = [["A", "B"], ["B", "D"], ["A", "C"], ["D", "E"]];
  const T2: Pair[] = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"]];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <G9 nodes={EX_NODES} edges={withTree([])} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Grafen: 5 noder og 7 kanter")}</div>
      </div>
      <div>
        <G9 nodes={EX_NODES} edges={withTree(T1)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Et spenntre: 4 kanter, vekt 2 + 5 + 6 + 7 = 20")}</div>
      </div>
      <div>
        <G9 nodes={EX_NODES} edges={withTree(T2)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Minimalt spenntre: vekt 2 + 3 + 4 + 7 = 16")}</div>
      </div>
    </div>
  );
}

// ---------- Statisk: Kruskal og Prim på samme graf, med rekkefølgen av valgte kanter ----------
// Kruskal og Prim velger samme fire kanter i ulik rekkefølge. Tallet ved kanten er valgrekkefølgen.
export function SammenlignFig() {
  // Etiketten er valgrekkefølge · vekt. ✗ betyr at kanten ble hoppet over. Kanter uten rekkefølge viser bare vekten.
  const KR: [u: string, v: string, text: string][] = [["A", "B", "1 · 2"], ["B", "C", "2 · 3"], ["C", "D", "3 · 4"], ["B", "D", "✗ · 5"], ["A", "C", "✗ · 6"], ["D", "E", "4 · 7"], ["C", "E", "✗ · 8"]];
  const PR: typeof KR = [["A", "B", "1 · 2"], ["B", "C", "2 · 3"], ["C", "D", "3 · 4"], ["D", "E", "4 · 7"], ["A", "C", "6"], ["B", "D", "5"], ["C", "E", "8"]];
  const kant = (list: typeof KR) => list.map(([u, v, t]): Edge9 => ({ u, v, w: t, kind: t.includes("✗") ? "rej" : t.includes("·") ? "tree" : "plain" }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <G9 nodes={EX_NODES} edges={kant(KR)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("MST-Kruskal: tallet er rekkefølge · vekt. ✗ betyr hoppet over, fordi den lager en sykel.")}</div>
      </div>
      <div>
        <G9 nodes={EX_NODES.map(n => (n.id === "A" ? { ...n, ring: VT9.r } : n))} edges={kant(PR)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("MST-Prim fra A: tallet er rekkefølge · vekt. Kanter uten tall er ikke valgt. A er startnoden.")}</div>
      </div>
    </div>
  );
}

// ---------- Statisk: korteste-vei-tre og minimalt spenntre på samme graf ----------
// Korteste-vei-treet fra A har kantene AB, BC, BD og CE (avstand til E er 13). Det minimale spenntreet har AB, BC, CD og DE (vekt 16).
export function KortVsMinFig() {
  const SPT: Pair[] = [["A", "B"], ["B", "C"], ["B", "D"], ["C", "E"]];
  const MST: Pair[] = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"]];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <G9 nodes={EX_NODES} edges={withTree(SPT)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Korteste-vei-tre fra A. Total vekt 18, men avstanden fra A til E er 13.")}</div>
      </div>
      <div>
        <G9 nodes={EX_NODES} edges={withTree(MST)} W={340} H={280} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Minimalt spenntre. Total vekt 16. Avstanden fra A til E langs treet er også 16.")}</div>
      </div>
    </div>
  );
}

// ---------- Statisk: bytteargumentet på et lite eksempel ----------
// A = {AB}, og snittet er {A, B} mot {C, D}. Lettest over snittet er BC (3), som ikke er i treet.
// Sykelen A–B–C–D–A har AD (6) som tyngste kant utenfor A som krysser snittet. Bytter vi AD mot BC, blir treet lettere.
export function BytteFig() {
  const nodes = [{ id: "A", x: 45, y: 40 }, { id: "B", x: 235, y: 40 }, { id: "C", x: 235, y: 190 }, { id: "D", x: 45, y: 190 }];
  const for1: [u: string, v: string, w: number, kind: EdgeKind9][] = [["A", "B", 2, "tree"], ["B", "C", 3, "cur"], ["C", "D", 4, "tree"], ["A", "D", 6, "rej"]];
  const for2: typeof for1 = [["A", "B", 2, "tree"], ["B", "C", 3, "tree"], ["C", "D", 4, "tree"], ["A", "D", 6, "plain"]];
  const mk = (list: typeof for1) => list.map(([u, v, w, kind]) => ({ u, v, w, kind }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <G9 nodes={nodes} edges={mk(for1)} W={340} H={250} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Før: BC (gul) legges til og lager sykelen A–B–C–D–A. AD (rød) er den tyngste kanten på sykelen utenfor A, og den skal fjernes. Treet har vekt 12.")}</div>
      </div>
      <div>
        <G9 nodes={nodes} edges={mk(for2)} W={340} H={250} />
        <div className="small muted" style={{ textAlign: "center" }}>{lt9("Etter: AD er fjernet, og BC er med. Treet har vekt 2 + 3 + 4 = 9, som er lettere.")}</div>
      </div>
    </div>
  );
}

// Navn brukt av Algoritmebanken (samme simuleringer).
export const SimForestDS = SimDisjoint;
export const SimCutLight = SimGeneric;
