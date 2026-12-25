// Forelesning 6: stavkapping med én stav på 4 cm og priser p[1…4] = 1, 5, 8, 9.
// To simuleringer:
//  1. CUT-ROD: kalltreet, med valget «uten lagring» eller «med lagring» (cache). Samme kode og samme tall.
//  2. Bottom-up: tabellen r fylles ut, og til slutt hentes bitene ut med s (CLRS 14.1).
// Staven er tegnet som én bar med like cm. Et kutt deler baren i to, og regnestykket står under.
// Farger: én farge per stavlengde (LCOL). Oransje er alltid den aktive delen av simuleringen.
// Pseudokoden er lysarkenes: CUT-ROD (lysark 54–57), FUNC′ (344–347) brukt på CUT-ROD, BOTTOM-UP-CUT-ROD (298–302).
import { useState } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { Sim6, type Step6 } from "./lec6-felles";
import { VCOL6, paaTone } from "./lec6-farger";
import { ArrowDefs } from "./lec6-figurer";

const P = [0, 1, 5, 8, 9];
const N = 4;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

// Én farge per stavlengde. Lengde 0 er grunntilfellet og står i skiferblått.
export const LCOL: Record<number, string> = { 0: "var(--v-z)", 1: "var(--v-i)", 2: "var(--v-r)", 3: "var(--v-k)", 4: "var(--v-m)" };
const tint = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

// ---------- Pseudokode (n-feltet er markeringen i simuleringen, ln-feltet er linjenummeret) ----------
export const REC_CODE: CodeLine[] = [
  { hdr: true, t: "CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "if n == 0" },
  { n: "2", ln: 2, t: "  return 0" },
  { n: "3", ln: 3, t: "q = −∞" },
  { n: "4", ln: 4, t: "for i = 1 to n" },
  { n: "5", ln: 5, t: "  t = p[i] + CUT-ROD(p, n − i)" },
  { n: "6", ln: 6, t: "  q = max{q, t}" },
  { n: "7", ln: 7, t: "return q" }
];
// FUNC′ (lysark 344–347): sjekk cache først, regn ut hvis den mangler, lagre, og returner.
// FUNC er CUT-ROD her. Grunntilfellet n = 0 returneres uten å lagres.
export const MEMO_CODE: CodeLine[] = [
  { hdr: true, t: "CUT-ROD′(p, n)" },
  { n: "1", ln: 1, t: "if n in cache" },
  { n: "2", ln: 2, t: "  return cache[n]" },
  { n: "3", ln: 3, t: "if n == 0" },
  { n: "4", ln: 4, t: "  return 0" },
  { n: "5", ln: 5, t: "q = −∞" },
  { n: "6", ln: 6, t: "for i = 1 to n" },
  { n: "7", ln: 7, t: "  t = p[i] + CUT-ROD′(p, n − i)" },
  { n: "8", ln: 8, t: "  q = max{q, t}" },
  { n: "9", ln: 9, t: "cache[n] = q" },
  { n: "10", ln: 10, t: "return q" }
];
export const BU_CODE: CodeLine[] = [
  { hdr: true, t: "BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "let r[0 : n] be a new array" },
  { n: "2", ln: 2, t: "r[0] = 0" },
  { n: "3", ln: 3, t: "for j = 1 to n" },
  { n: "4", ln: 4, t: "  q = −∞" },
  { n: "5", ln: 5, t: "  for i = 1 to j" },
  { n: "6", ln: 6, t: "    q = max(q, p[i] + r[j − i])" },
  { n: "7", ln: 7, t: "  r[j] = q" },
  { n: "8", ln: 8, t: "return r[n]" }
];
// EXTENDED-BOTTOM-UP-CUT-ROD: samme som BOTTOM-UP, men s[j] settes der q oppdateres. Vises under rekonstruksjon.
export const EXTENDED_CODE: CodeLine[] = [
  "EXTENDED-BOTTOM-UP-CUT-ROD(p, n)",
  "let r[0 : n] and s[1 : n] be new arrays",
  "r[0] = 0",
  "for j = 1 to n",
  "  q = −∞",
  "  for i = 1 to j",
  "    if q < p[i] + r[j − i]",
  "      q = p[i] + r[j − i]",
  "      s[j] = i",
  "  r[j] = q",
  "return r and s",
].map((t, k) => (k === 0 ? { hdr: true, t } : { n: k, t }));
export const PRINT_CODE: CodeLine[] = [
  { hdr: true, t: "PRINT-CUT-ROD-SOLUTION(p, n)" },
  { n: "p0", ln: 1, t: "(r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "p1", ln: 2, t: "while n > 0" },
  { n: "p2", ln: 3, t: "  print s[n]" },
  { n: "p3", ln: 4, t: "  n = n − s[n]" }
];

const DESC = {
  n: "staven vi har igjen (cm)",
  i: "lengden på den første biten vi kutter av",
  t: "pris for kuttet: p[i] + pris for resten",
  q: "beste pris så langt",
  r: "r[j]: beste pris for en stav på j cm",
  s: "s[j]: første bit i beste kutt",
  j: "lengden vi regner ut nå"
};

// ---------- Fasit ----------
const R = [0];
const S = [0];
for (let j = 1; j <= N; j++) {
  let q = -Infinity, arg = 0;
  for (let i = 1; i <= j; i++) {
    const t = P[i] + R[j - i];
    if (t > q) { q = t; arg = i; }
  }
  R[j] = q;
  S[j] = arg;
}

// Staven og kuttet i et steg. i er den første biten, t er prisen for kuttet, og rv er prisen for resten.
type Stavkutt = { n: number; i: number | null; t?: number; rv?: number };

// ---------- Kalltreet for CUT-ROD(4): barn i = 1…n gir CUT-ROD(n − i), i rekkefølge ----------
type Kall = { id: number; n: number; depth: number; parent: number | null; kids: number[]; x: number; y: number };
function byggTre() {
  const nodes: Kall[] = [];
  const build = (n: number, depth: number, parent: number | null) => {
    const id = nodes.length;
    nodes.push({ id, n, depth, parent, kids: [], x: 0, y: 0 });
    if (parent !== null) nodes[parent].kids.push(id);
    if (n > 0) for (let k = 1; k <= n; k++) build(n - k, depth + 1, id);
    return id;
  };
  build(N, 0, null);
  let leaf = 0;
  const place = (id: number) => {
    const nd = nodes[id];
    if (nd.kids.length === 0) { nd.x = 30 + leaf * 62; leaf++; }
    else { nd.kids.forEach(place); nd.x = nd.kids.reduce((a, k) => a + nodes[k].x, 0) / nd.kids.length; }
    nd.y = 40 + nd.depth * 50;
  };
  place(0);
  return nodes;
}
const TREE = byggTre();
const EDGES = TREE.flatMap(nd => (nd.parent === null ? [] : [[TREE[nd.parent], nd]]));

// Hendelser. Med cache gir en node som allerede er regnet ut et «hit», og den får ingen barn.
type Hendelse = { id: number; n: number } & (
  | { type: "call" }
  | { type: "hit"; v: number }
  | { type: "cand"; i: number; t: number; rv: number; q: number }
  | { type: "ret"; v: number; best: number }
);
function hendelser(memo: boolean) {
  const ev: Hendelse[] = [];
  const cache: Record<number, number> = {};
  const hitIds: number[] = [];
  const skipped: number[] = [];
  const visit = (id: number): number => {
    const nd = TREE[id];
    if (memo && nd.n > 0 && cache[nd.n] !== undefined) {
      ev.push({ type: "hit", id, n: nd.n, v: cache[nd.n] });
      hitIds.push(id);
      TREE.filter(x => x.parent === id).forEach(x => skipped.push(x.id));
      return cache[nd.n];
    }
    ev.push({ type: "call", id, n: nd.n });
    if (nd.n === 0) { ev.push({ type: "ret", id, n: 0, v: 0, best: 0 }); return 0; }
    let q = -Infinity, best = 0;
    for (const kid of nd.kids) {
      const rv = visit(kid);
      const i = nd.n - TREE[kid].n;
      const t = P[i] + rv;
      ev.push({ type: "cand", id, n: nd.n, i, t, rv, q: Math.max(q, t) });
      if (t > q) { q = t; best = i; }
    }
    if (memo) cache[nd.n] = q;
    ev.push({ type: "ret", id, n: nd.n, v: q, best });
    return q;
  };
  visit(0);
  return { ev, cache, hitIds, skipped };
}

// Steg for rekursjon eller cache. Hvert steg har en tilstand for hver node.
type TreSteg = Step6 & {
  mode: "rec" | "memo";
  tree: Record<number, "base" | "active" | "hit" | "done" | undefined>;
  vals: Record<number, number | undefined>;
  hitIds: number[];
  skipped: number[];
  cache: Record<number, number>;
  active: number;
  stav: Stavkutt;
};
function lagSteg(memo: boolean) {
  const { ev, cache, hitIds, skipped } = hendelser(memo);
  const out: TreSteg[] = [];
  const states: TreSteg["tree"] = {};
  const vals: TreSteg["vals"] = {};
  ev.forEach(e => {
    if (e.type === "call") {
      states[e.id] = e.n === 0 ? "base" : "active";
      if (e.n === 0) vals[e.id] = 0;
      out.push({ mode: memo ? "memo" : "rec", tree: { ...states }, vals: { ...vals }, hitIds: [], skipped: [], cache: { ...cache }, active: e.id,
        stav: { n: e.n, i: null },
        line: e.n === 0 ? (memo ? 3 : 1) : (memo ? 5 : 3), vars: [["n", e.n]],
        eq: e.n === 0 ? "n = 0: ingen stav igjen" : `CUT-ROD(p, {{n:${e.n}}}) kalles`,
        txt: e.n === 0 ? "Grunntilfelle: returnerer 0." : `Staven er {{n:${e.n}}} cm. Vi prøver kutt {{i:1}} til {{i:${e.n}}}.` });
    } else if (e.type === "hit") {
      states[e.id] = "hit";
      vals[e.id] = e.v;
      out.push({ mode: "memo", tree: { ...states }, vals: { ...vals }, hitIds: hitIds.filter(x => Object.keys(states).map(Number).includes(x)), skipped: [], cache: { ...cache }, active: e.id,
        stav: { n: e.n, i: null },
        line: 1, vars: [["n", e.n], ["q", e.v]],
        eq: `{{n:${e.n}}} er i cachen`, txt: `Det lagrede svaret er {{q:${e.v}}} kr. Ingen nye kall.` });
    } else if (e.type === "cand") {
      out.push({ mode: memo ? "memo" : "rec", tree: { ...states }, vals: { ...vals }, hitIds: [], skipped: [], cache: { ...cache }, active: e.id,
        stav: { n: e.n, i: e.i, t: e.t, rv: e.rv },
        // Linjen for kandidaten er «t = p[i] + …», som er linje 5 i CUT-ROD og linje 7 i CUT-ROD′.
        line: memo ? 7 : 5, vars: [["n", e.n], ["i", e.i], ["t", e.t], ["q", e.q]],
        eq: `{{i:${e.i}}}: {{t:${e.t}}} = {{p:${P[e.i]}}} + {{r:${e.rv}}}`,
        txt: `Kutt {{i:${e.i}}} cm gir {{p:${P[e.i]}}} kr. Resten er verdt {{r:${e.rv}}} kr. Beste til nå: {{q:${e.q}}} kr.` });
    } else if (e.type === "ret") {
      states[e.id] = "done";
      vals[e.id] = e.v;
      if (e.n === 0) {
        out.push({ mode: memo ? "memo" : "rec", tree: { ...states }, vals: { ...vals }, hitIds: [], skipped: [], cache: { ...cache }, active: e.id,
          stav: { n: 0, i: null }, line: memo ? 4 : 2, vars: [], eq: "returnerer 0", txt: "Ingen stav, ingen pris." });
      } else {
        out.push({ mode: memo ? "memo" : "rec", tree: { ...states }, vals: { ...vals }, hitIds: [], skipped: [], cache: { ...cache }, active: e.id,
          stav: { n: e.n, i: e.best, t: e.v },
          line: memo ? 10 : 7, vars: [["n", e.n], ["q", e.v]],
          eq: `{{q:${e.v}}}: beste kutt er {{i:${e.best}}} cm`,
          txt: `Returnerer {{q:${e.v}}} kr. Kutt {{i:${e.best}}} cm gir den beste prisen.` });
      }
    }
  });
  out.push({ mode: memo ? "memo" : "rec", tree: { ...states }, vals: { ...vals }, hitIds: memo ? hitIds : [], skipped: memo ? skipped : [], cache: { ...cache }, active: 0,
    stav: { n: N, i: 2, t: 10, rv: 5 }, line: memo ? 10 : 7, vars: [["n", N], ["q", 10]],
    eq: memo ? `${Object.keys(cache).length} utregninger, ${hitIds.length} oppslag` : `${TREE.length} kall`,
    txt: memo ? "Hvert delproblem regnes ut én gang. De stiplede nodene ble aldri besøkt." : "Svaret er {{q:10}} kr: kutt {{i:2}} cm og {{i:2}} cm, med {{p:5}} + {{p:5}} = {{q:10}}." });
  return out;
}
const REC_STEG = lagSteg(false);
const MEMO_STEG = lagSteg(true);

// ---------- Stavfiguren ----------
// Staven er én bar med n like cm. Et kutt etter i cm deler baren. Første bit får fargen til lengde i, resten fargen til lengde n − i.
type StavProps = Stavkutt & { y: number; unit?: number; x0?: number; labels?: boolean };
function Stav({ n, i, t, rv, y, unit = 58, x0 = 40, labels = true }: StavProps) {
  const cells = Array.from({ length: n }, (_, k) => k);
  const w = unit;
  const rest = n - (i ?? 0);
  const cutX = x0 + (i ?? 0) * w;
  const cA = i === null ? FG : LCOL[i];
  const cB = i === null ? FG : LCOL[rest];
  return (
    <g>
      <text x={x0} y={y - 40} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Staven: {n} cm</text>
      {cells.map(k => {
        const col = i !== null && k < i ? cA : cB;
        return (
          <rect key={k} x={x0 + k * w} y={y} width={w} height={44} style={{ fill: i === null ? SURF : tint(col, 24), stroke: col, strokeWidth: 2.4 }} />
        );
      })}
      {i !== null && i < n && <line x1={cutX} y1={y - 12} x2={cutX} y2={y + 56} style={{ stroke: FG, strokeWidth: 3, strokeDasharray: "6 4" }} />}
      {i !== null && <text x={x0 + (i * w) / 2} y={y - 12} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: cA }}>{i} cm</text>}
      {i !== null && rest > 0 && <text x={x0 + i * w + 8} y={y - 12} textAnchor="start" style={{ fontSize: 15, fontWeight: 600, fill: cB }}>{rest} cm igjen</text>}
      {labels && i !== null && <text x={x0 + i * w - 4} y={y + 72} textAnchor="end" style={{ fontSize: 15, fontWeight: 600, fill: cA }}>p[{i}] = {P[i]} kr</text>}
      {labels && i !== null && rv !== undefined && rest > 0 && <text x={x0 + i * w + 4} y={y + 72} textAnchor="start" style={{ fontSize: 15, fontWeight: 600, fill: cB }}>r[{rest}] = {rv} kr</text>}
      {t !== undefined && i !== null && <text x={x0 + n * w + 14} y={y + 26} style={{ fontSize: 16, fontWeight: 600, fill: VCOL6.t }}>t = {t}</text>}
    </g>
  );
}

// Kalltreet, og staven nederst. Aktiv node er oransje. Hver node har fargen til sin stavlengde.
function TreFig({ st }: { st: TreSteg }) {
  const RR = 17;
  const cache = st.mode === "memo" ? st.cache : null;
  const W = st.mode === "memo" ? 700 : 520;
  return (
    <svg viewBox={`0 0 ${W} 420`} width={W} height="420" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Kalltreet for CUT-ROD">
      <ArrowDefs />
      {EDGES.map(([a, b], k) => {
        const off = st.skipped.includes(b.id) || st.tree[b.id] === undefined;
        return <line key={k} x1={a.x} y1={a.y + RR} x2={b.x} y2={b.y - RR} style={{ stroke: off ? "#cbd5e1" : FG, strokeWidth: 1.7, strokeDasharray: off ? "4 4" : undefined }} />;
      })}
      {TREE.map(nd => {
        const s = st.tree[nd.id];
        const hit = st.hitIds.includes(nd.id);
        const off = s === undefined && !hit;
        const isAct = st.active === nd.id;
        const col = isAct ? VCOL6.j : LCOL[nd.n];
        const v = st.vals[nd.id];
        return (
          <g key={nd.id} style={{ opacity: off ? 0.35 : 1 }}>
            <circle cx={nd.x} cy={nd.y} r={RR} style={{ fill: isAct ? tint(VCOL6.j, 24) : hit ? "transparent" : SURF, stroke: col, strokeWidth: isAct || hit ? 3.2 : 2, strokeDasharray: hit || off ? "4 3" : undefined }} />
            <text x={nd.x} y={nd.y + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: isAct ? paaTone(col) : col }}>{nd.n}</text>
            {v !== undefined && <text x={nd.x + RR + 3} y={nd.y + 5} style={{ fontSize: 13, fontWeight: 600, fill: LCOL[nd.n] }}>{v}</text>}
            {hit && <text x={nd.x} y={nd.y + RR + 13} textAnchor="middle" style={{ fontSize: 12, fontWeight: 600, fill: VCOL6.b }}>slå opp</text>}
          </g>
        );
      })}
      {cache && (
        <g>
          <rect x={522} y={58} width={160} height={40 + Object.keys(cache).length * 30} rx={10} style={{ fill: SURF, stroke: VCOL6.key, strokeWidth: 2.4 }} />
          <text x={602} y={82} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: VCOL6.key }}>cache</text>
          {Object.keys(cache).map(Number).sort((a, b) => a - b).map((k, idx) => (
            <g key={k}>
              <text x={550} y={118 + idx * 30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: LCOL[k] }}>n={k}</text>
              <text x={590} y={118 + idx * 30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: FG }}>→</text>
              <text x={625} y={118 + idx * 30} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: LCOL[k] }}>{cache[k]} kr</text>
            </g>
          ))}
        </g>
      )}
      <Stav {...st.stav} y={334} />
    </svg>
  );
}

// ---------- Bottom-up og utskrift ----------
// Hvert steg har cmp: kildeverdiene p[i] og r[j − i], kandidaten t, og sammenligningen med q før oppdateringen.
type BuSteg = Step6 & {
  phase: "bu" | "print";
  r: (number | undefined)[];
  s: (number | undefined)[];
  cur: number | null;
  src?: number;
  stav?: Stavkutt;
  bits?: number[];
  n?: number;
  cmp?:
    | { kind: "cand"; i: number; p: number; rest: number; rv: number; t: number; qFor: number; ja: boolean }
    | { kind: "store"; j: number; q: number; arg: number }
    | { kind: "ret"; n: number; q: number };
};
function buSteg() {
  const out: BuSteg[] = [];
  const r: BuSteg["r"] = [0, undefined, undefined, undefined, undefined];
  const sArr: BuSteg["s"] = [undefined, undefined, undefined, undefined, undefined];
  out.push({ phase: "bu", r: [undefined, undefined, undefined, undefined, undefined], s: [...sArr], cur: null, stav: { n: 0, i: null }, line: 1, vars: [], eq: `r[0 : ${N}]`, txt: `Vi lager tabellen r med plass til lengdene 0 til ${N}.` });
  out.push({ phase: "bu", r: [...r], s: [...sArr], cur: null, stav: { n: 0, i: null }, line: 2, vars: [], eq: "r[0] = 0", txt: "En stav på 0 cm er verdt 0 kr." });
  for (let j = 1; j <= N; j++) {
    let q = -Infinity, arg = 0;
    out.push({ phase: "bu", r: [...r], s: [...sArr], cur: j, stav: { n: j, i: null }, line: 4, vars: [["j", j], ["q", "−∞"]], eq: `[[j:j]] = {{j:${j}}}: vi regner ut r[{{j:${j}}}]`, txt: `Staven er {{j:${j}}} cm. Vi prøver alle kutt {{i:1}} til {{i:${j}}}.` });
    for (let i = 1; i <= j; i++) {
      const rv = R[j - i];
      const t = P[i] + rv;
      const qFor = q;
      const ja = t > qFor;
      if (ja) { q = t; arg = i; }
      out.push({ phase: "bu", r: [...r], s: [...sArr], cur: j, src: j - i, stav: { n: j, i, rv, t }, line: 6,
        cmp: { kind: "cand", i, p: P[i], rest: j - i, rv, t, qFor, ja },
        vars: [["j", j], ["i", i], ["t", t], ["q", q]],
        eq: `{{i:${i}}}: {{t:${t}}} = {{p:${P[i]}}} + {{r:${rv}}}`,
        txt: `Kutt {{i:${i}}} cm gir {{p:${P[i]}}} kr. Resten er verdt {{r:${rv}}} kr. Beste til nå: {{q:${q}}} kr.` });
    }
    r[j] = q; sArr[j] = arg;
    out.push({ phase: "bu", r: [...r], s: [...sArr], cur: j, stav: { n: j, i: arg, rv: R[j - arg], t: q }, cmp: { kind: "store", j, q, arg }, line: 7, vars: [["j", j], ["q", q], ["i", arg]],
      eq: `[[r:r]][{{j:${j}}}] = {{r:${q}}}`, txt: `Vi lagrer den beste prisen for {{j:${j}}} cm: {{r:${q}}} kr.` });
  }
  out.push({ phase: "bu", r: [...r], s: [...sArr], cur: N, stav: { n: N, i: S[N], rv: R[N - S[N]], t: R[N] }, cmp: { kind: "ret", n: N, q: R[N] }, line: 8, vars: [["n", N]], eq: `return r[${N}] = ${R[N]}`, txt: "Returner den beste prisen for hele staven." });
  const bits: number[] = [];
  let n = N;
  out.push({ phase: "print", r: [...r], s: [...sArr], cur: null, bits: [], n, line: "p0", vars: [["n", n]], eq: `Utskrift: {{n:${n}}}`, txt: "Tabellene r og s er beregnet. Vi bruker s til å hente ut bitene fra hele staven." });
  while (n > 0) {
    const b = S[n];
    bits.push(b);
    out.push({ phase: "print", r: [...r], s: [...sArr], cur: n, bits: [...bits], n, line: "p2", vars: [["n", n], ["s", b]], eq: `[[s:s]][{{n:${n}}}] = {{s:${b}}}`, txt: `Første bit er {{s:${b}}} cm. Den skrives ut.` });
    n = n - b;
    out.push({ phase: "print", r: [...r], s: [...sArr], cur: null, bits: [...bits], n, line: "p3", vars: [["n", n]], eq: `{{n:${n + b}}} − {{s:${b}}} = {{n:${n}}}`, txt: n > 0 ? `Igjen er ${n} cm.` : "Ingen rest. Ferdig." });
  }
  out.push({ phase: "print", r: [...r], s: [...sArr], cur: null, bits: [...bits], n: 0, line: null, vars: [], eq: `${bits.join(" + ")} cm: {{r:${R[N]}}} kr`, txt: `Prisene er ${bits.map(b => P[b]).join(" + ")} = ${R[N]} kr.` });
  return out;
}
const BU = buSteg();

// Pilespisser i samme farge som stavlengden. Id-en blir «<id>-1» … «<id>-4».
export function LenMarkers({ id }: { id: string }) {
  return (
    <defs>
      {[1, 2, 3, 4].map(k => (
        <marker key={k} id={id + "-" + k} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: LCOL[k] }} />
        </marker>
      ))}
    </defs>
  );
}

// Bottom-up viser tabellene p og r. Utskriften viser r og s. Hver r[j] har fargen til lengden j, og hver s[j] har fargen til første bit.
function BuFig({ st }: { st: BuSteg }) {
  const left = 92, pitch = 112, sz = 60, rTop = 44, sTop = 156;
  const xOf = (k: number) => left + k * pitch;
  const isPrint = st.phase === "print";
  const { cmp, stav, cur: aktiv, src: kilde, bits = [] } = st;
  return (
    <svg viewBox="0 0 700 390" width="700" height="390" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Tabellene r og s for bottom-up og utskrift">
      <LenMarkers id="bu-arr" />
      <text x={78} y={rTop + sz / 2 + 7} textAnchor="end" style={{ fontSize: 20, fontWeight: 600, fill: FG }}>r</text>
      <text x={78} y={sTop + sz / 2 + 7} textAnchor="end" style={{ fontSize: 20, fontWeight: 600, fill: FG }}>{isPrint ? "s" : "p"}</text>
      {[0, 1, 2, 3, 4].map(k => {
        const v = st.r[k];
        const cur = st.cur === k && !isPrint;
        const src = st.src === k;
        const c = LCOL[k];
        const known = v !== undefined;
        return (
          <g key={"r" + k}>
            <rect x={xOf(k)} y={rTop} width={sz} height={sz} rx={10} style={{ fill: cur ? tint(VCOL6.j, 24) : src ? tint(c, 24) : known ? SURF : "transparent", stroke: cur ? VCOL6.j : known || src ? c : "#94a3b8", strokeWidth: cur || src ? 3.4 : 2.2, strokeDasharray: known || cur || src ? undefined : "5 4" }} />
            <text x={xOf(k) + sz / 2} y={rTop + sz / 2 + 8} textAnchor="middle" style={{ fontSize: 24, fontWeight: 600, fill: cur ? paaTone(VCOL6.j) : src ? paaTone(c) : known ? c : MUTED }}>{known ? v : (cur ? "?" : "")}</text>
            <circle cx={xOf(k) + sz / 2} cy={rTop + sz + 20} r={12} style={{ fill: SURF, stroke: FG, strokeWidth: 2 }} />
            <text x={xOf(k) + sz / 2} y={rTop + sz + 25} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: FG }}>{k}</text>
          </g>
        );
      })}
      {isPrint && [0, 1, 2, 3, 4].map(k => {
        const sv = st.s[k];
        const known = sv !== undefined;
        const cur = isPrint && st.cur === k;
        const c = known ? LCOL[sv] : "#94a3b8";
        return (
          <g key={"s" + k}>
            <rect x={xOf(k)} y={sTop} width={sz} height={sz} rx={10} style={{ fill: cur ? tint(VCOL6.j, 24) : known ? tint(c, 22) : "transparent", stroke: cur ? VCOL6.j : c, strokeWidth: cur ? 3.4 : 2.2, strokeDasharray: known || cur ? undefined : "5 4" }} />
            <text x={xOf(k) + sz / 2} y={sTop + sz / 2 + 8} textAnchor="middle" style={{ fontSize: 24, fontWeight: 600, fill: cur ? paaTone(VCOL6.j) : known ? paaTone(c) : MUTED }}>{known ? sv : ""}</text>
          </g>
        );
      })}
      {!isPrint && [0, 1, 2, 3, 4].map(k => {
        // Prisene p[1…4]. Under bottom-up er p[i] kildeverdien i det aktive kandidatvalget, og den markeres.
        const known = k > 0;
        const kandidat = cmp?.kind === "cand" && cmp.i === k;
        const c = LCOL[k];
        return (
          <g key={"p" + k}>
            <rect x={xOf(k)} y={sTop} width={sz} height={sz} rx={10} style={{ fill: kandidat ? tint(c, 24) : known ? SURF : "transparent", stroke: known ? c : "#94a3b8", strokeWidth: kandidat ? 3.4 : 2.2, strokeDasharray: known ? undefined : "5 4" }} />
            <text x={xOf(k) + sz / 2} y={sTop + sz / 2 + 8} textAnchor="middle" style={{ fontSize: 24, fontWeight: 600, fill: kandidat ? paaTone(c) : known ? c : MUTED }}>{known ? P[k] : "–"}</text>
          </g>
        );
      })}
      {!isPrint && kilde !== undefined && aktiv !== null && (
        <path d={`M${xOf(kilde) + sz / 2},${rTop - 4} Q${(xOf(kilde) + xOf(aktiv)) / 2 + sz / 2},${rTop - 34} ${xOf(aktiv) + sz / 2},${rTop - 4}`} style={{ fill: "none", stroke: LCOL[aktiv - kilde], strokeWidth: 3 }} markerEnd={`url(#bu-arr-${aktiv - kilde})`} />
      )}
      {!isPrint && stav && stav.n > 0 && <Stav n={stav.n} i={stav.i} y={282} x0={left} labels={false} />}
      {isPrint && <text x={left} y={sTop + sz + 34} style={{ fontSize: 16, fontWeight: 600, fill: MUTED }}>n = {st.n}</text>}
      {cmp?.kind === "cand" && (
        <g>
          <text x={360} y={300} style={{ fontSize: 18, fontWeight: 600, fill: LCOL[cmp.i] }}>{`p[${cmp.i}] = ${cmp.p} kr`}</text>
          <text x={360} y={324} style={{ fontSize: 18, fontWeight: 600, fill: LCOL[cmp.rest] }}>{`r[${cmp.rest}] = ${cmp.rv} kr`}</text>
          <text x={360} y={348} style={{ fontSize: 18, fontWeight: 600, fill: VCOL6.t }}>{`t = ${cmp.p} + ${cmp.rv} = ${cmp.t} kr`}</text>
          <text x={360} y={372} style={{ fontSize: 18, fontWeight: 600, fill: FG }}>{`${cmp.t} > ${cmp.qFor === -Infinity ? "−∞" : cmp.qFor}? ${cmp.ja ? `ja, q blir ${cmp.t}` : `nei, q er fortsatt ${cmp.qFor}`}`}</text>
        </g>
      )}
      {cmp?.kind === "store" && (
        <g>
          <text x={360} y={300} style={{ fontSize: 18, fontWeight: 600, fill: LCOL[cmp.j] }}>{`r[${cmp.j}] = ${cmp.q} kr`}</text>
          <text x={360} y={324} style={{ fontSize: 16, fontWeight: 600, fill: MUTED }}>{`Første bit i beste løsning: ${cmp.arg} cm`}</text>
        </g>
      )}
      {cmp?.kind === "ret" && (
        <text x={360} y={300} style={{ fontSize: 18, fontWeight: 600, fill: LCOL[cmp.n] }}>{`Svar: r[${cmp.n}] = ${cmp.q} kr`}</text>
      )}
      {isPrint && (
        <g>
          <text x={360} y={300} style={{ fontSize: 18, fontWeight: 600, fill: FG }}>{bits.length ? `Utskrift: ${bits.map(b => `${b} cm`).join(" + ")}` : "Utskrift: –"}</text>
          <text x={360} y={324} style={{ fontSize: 16, fontWeight: 600, fill: MUTED }}>{bits.length ? `Til sammen ${bits.reduce((a, b) => a + P[b], 0)} kr` : ""}</text>
        </g>
      )}
    </svg>
  );
}

// ---------- Simuleringene ----------
function RecMemoSim({ example }: { example?: "rec" | "memo" } = {}) {
  const [selected, setMode] = useState<"rec" | "memo">("rec");
  const mode = example ?? selected;
  const steps = mode === "rec" ? REC_STEG : MEMO_STEG;
  const code = mode === "rec" ? REC_CODE : MEMO_CODE;
  const btn = (on: boolean) => ({ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: on ? 600 : 400, borderColor: on ? "var(--fg)" : undefined });
  return (
    <div>
      {!example && (
        <div style={{ display: "flex", gap: 6, margin: "8px 0 0", flexWrap: "wrap" }}>
          <button onClick={() => setMode("rec")} style={btn(mode === "rec")}>Uten lagring</button>
          <button onClick={() => setMode("memo")} style={btn(mode === "memo")}>Med lagring (cache)</button>
        </div>
      )}
      <Sim6 key={mode} steps={steps} code={code} title={mode === "rec" ? "Cut-Rod: rekursjon uten lagring" : "Cut-Rod: rekursjon med lagring"} codeTitle={mode === "rec" ? "CUT-ROD(p, n)" : "CUT-ROD(p, n) med cache"} renderFigure={(st) => <TreFig st={st} />}
        figW={mode === "memo" ? 700 : 520} figH={420} desc={DESC} />
    </div>
  );
}

export function SimRodRecursion({ fixed = false }: { fixed?: boolean } = {}) {
  return <RecMemoSim example={fixed ? "rec" : undefined} />;
}
export function SimRodMemo({ fixed = false }: { fixed?: boolean } = {}) {
  return <RecMemoSim example={fixed ? "memo" : undefined} />;
}
const BU_STEG = BU.filter(s => s.phase === "bu");
const PRINT_STEG = BU.filter(s => s.phase === "print");
export function SimRodBottomUp() {
  return (
    <Sim6 steps={BU_STEG} code={BU_CODE} title="Bottom-Up-Cut-Rod: fra korte til lange staver" codeTitle="BOTTOM-UP-CUT-ROD(p, n)" renderFigure={(st) => <BuFig st={st} />}
      figW={700} figH={390} desc={DESC} />
  );
}
export function SimRodPrint() {
  return (
    <Sim6 steps={PRINT_STEG} code={PRINT_CODE} title="Print-Cut-Rod-Solution: skriv ut bitene" codeTitle="PRINT-CUT-ROD-SOLUTION(p, n)" renderFigure={(st) => <BuFig st={st} />}
      figW={700} figH={390} desc={DESC} />
  );
}

// ---------- Statisk sammenligning: samme kalltre, med og uten memoisering ----------
// Posisjonene settes av dybden og av rekkefølgen på bladene. Bare kall som faktisk gjøres, tegnes.
function plasserTre(inkl: ReadonlySet<number>, w: number, h: number) {
  const bladene = [...inkl].filter(id => !TREE[id].kids.some(k => inkl.has(k))).sort((a, b) => a - b);
  const pos: Record<number, { x: number; y: number }> = {};
  const place = (id: number) => {
    const y = 24 + TREE[id].depth * ((h - 48) / N);
    const barn = TREE[id].kids.filter(k => inkl.has(k));
    if (barn.length === 0) pos[id] = { x: 22 + bladene.indexOf(id) * ((w - 44) / Math.max(1, bladene.length - 1)), y };
    else { barn.forEach(place); pos[id] = { x: barn.reduce((a, k) => a + pos[k].x, 0) / barn.length, y }; }
  };
  place(0);
  return pos;
}

function MiniTre({ inkl, stiplet, aria }: { inkl: ReadonlySet<number>; stiplet?: ReadonlySet<number>; aria: string }) {
  const w = 360, h = 230;
  const pos = plasserTre(inkl, w, h);
  const ids = [...inkl];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label={aria}>
      {EDGES.filter(([a, b]) => inkl.has(a.id) && inkl.has(b.id)).map(([a, b]) => (
        <line key={"e" + b.id} x1={pos[a.id].x} y1={pos[a.id].y + 13} x2={pos[b.id].x} y2={pos[b.id].y - 13} style={{ stroke: "#94a3b8", strokeWidth: 1.6 }} />
      ))}
      {ids.map(id => {
        const c = LCOL[TREE[id].n];
        return (
          <g key={"n" + id}>
            <circle cx={pos[id].x} cy={pos[id].y} r={13} style={{ fill: stiplet?.has(id) ? "transparent" : SURF, stroke: c, strokeWidth: 2.2, strokeDasharray: stiplet?.has(id) ? "4 3" : undefined }} />
            <text x={pos[id].x} y={pos[id].y + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: c }}>{TREE[id].n}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Vanlig rekursjon: alle kall. Memoisering: kallene som regner ut svaret er faste, og gjenbruk er stiplet.
export function RekMemoFig() {
  const sist = MEMO_STEG[MEMO_STEG.length - 1];
  const gjort = new Set(Object.keys(sist.tree).map(Number));
  const treff = new Set(sist.hitIds);
  const nyeBeregninger = [...gjort].filter(id => !treff.has(id)).length;
  const alle = new Set(TREE.map(nd => nd.id));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, margin: "8px 0" }}>
      <figure style={{ margin: 0 }}>
        <MiniTre inkl={alle} aria="Vanlig rekursjon: kalltreet for stav på 4 cm" />
        <figcaption style={{ fontSize: 17, lineHeight: 1.5, marginTop: 4 }}><b>Vanlig rekursjon:</b> {TREE.length} kall. Samme lengde kommer igjen og regnes ut på nytt.</figcaption>
      </figure>
      <figure style={{ margin: 0 }}>
        <MiniTre inkl={gjort} stiplet={treff} aria="Memoisering: kalltreet for stav på 4 cm med lagrede svar" />
        <figcaption style={{ fontSize: 17, lineHeight: 1.5, marginTop: 4 }}><b>Memoisering:</b> {nyeBeregninger} nye beregninger. De stiplete kallene slår opp et lagret svar.</figcaption>
      </figure>
    </div>
  );
}
