// @ts-nocheck
// Forelesning 6: 0-1 ryggsekk med tre gjenstander: vekt w = 2, 3, 4, verdi v = 3, 4, 5, og kapasitet W = 5.
// Beste verdi er 7 (gjenstand 1 og 2, vekt 5). Én simulering: tabellen K fylles ut, og så hentes gjenstandene ut.
// Pseudokoden er lysarkenes: KNAPSACK (lysark 233–239) og KNAPSACK′ (246–258). FIND-ITEMS er ikke på lysarkene.
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6 } from "./lec6-farger";

export const KW = [2, 3, 4];
export const KV = [3, 4, 5];
export const KCAP = 5;
const n = KW.length;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const NEI = "#dc2626";

// Pensumheftet, appendiks E.
export const KN_RECURSIVE_LINES = [
  "if n == 0",
  "  return 0",
  "x = Knapsack(n − 1, W)",
  "if w_n > W",
  "  return x",
  "else y = Knapsack(n − 1, W − w_n) + v_n",
  "return max(x, y)",
];

export const KN_CODE = [
  { hdr: true, t: "KNAPSACK′(n, W)" },
  { n: "1", ln: 1, t: "let K[0 : n, 0 : W] be a new array" },
  { n: "2", ln: 2, t: "for j = 0 to W" },
  { n: "3", ln: 3, t: "  K[0, j] = 0" },
  { n: "4", ln: 4, t: "for i = 1 to n" },
  { n: "5", ln: 5, t: "  for j = 0 to W" },
  { n: "6", ln: 6, t: "    x = K[i − 1, j]" },
  { n: "7", ln: 7, t: "    if j < w_i" },
  { n: "8", ln: 8, t: "      K[i, j] = x" },
  { n: "9", ln: 9, t: "    else y = K[i − 1, j − w_i] + v_i" },
  { n: "10", ln: 10, t: "      K[i, j] = max(x, y)" },
  { n: "11", ln: 11, t: "return K[n, W]" }
];

export const KN_TRACE_CODE = [
  { hdr: true, t: "FIND-ITEMS(K, w, n, W)" },
  { n: "t1", ln: 1, t: "i = n, j = W" },
  { n: "t2", ln: 2, t: "while i > 0" },
  { n: "t3", ln: 3, t: "  if K[i, j] ≠ K[i − 1, j]" },
  { n: "t4", ln: 4, t: "    gjenstand i er med" },
  { n: "t5", ln: 5, t: "    j = j − w_i" },
  { n: "t6", ln: 6, t: "  i = i − 1" }
];
export const KN_COMBINED_CODE = [...KN_CODE, ...KN_TRACE_CODE];

export const KN_DESC = {
  i: "gjenstanden vi vurderer",
  j: "kapasiteten vi har igjen",
  x: "verdi uten gjenstand i: K[i−1, j]",
  y: "verdi med gjenstand i: K[i−1, j−w] + v",
  K: "beste verdi med de i første gjenstandene og kapasitet j",
  w: "vekten w_i",
  v: "verdien v_i",
  W: "kapasiteten"
};

// Tabellen K.
const K = [];
for (let i = 0; i <= n; i++) K.push(new Array(KCAP + 1).fill(0));
for (let i = 1; i <= n; i++) for (let j = 0; j <= KCAP; j++) {
  const x = K[i - 1][j];
  if (j < KW[i - 1]) K[i][j] = x;
  else K[i][j] = Math.max(x, K[i - 1][j - KW[i - 1]] + KV[i - 1]);
}

function fyllSteg() {
  const out = [];
  const known = {};
  for (let j = 0; j <= KCAP; j++) known["0," + j] = true;
  out.push({ known: { ...known }, cur: null, xs: null, ys: null, taken: [], line: 3, vars: [["W", KCAP]], eq: "Ingen gjenstander gir verdi 0", txt: "K[0, j] = 0 for alle kapasiteter." });
  for (let i = 1; i <= n; i++) {
    const wi = KW[i - 1], vi = KV[i - 1];
    for (let j = 0; j <= KCAP; j++) {
      const x = K[i - 1][j];
      if (j < wi) {
        out.push({ known: { ...known }, cur: [i, j], xs: [i - 1, j], ys: null, taken: [], line: 8, vars: [["i", i], ["j", j], ["x", x], ["w", wi]], eq: `{{j:${j}}} < {{w:${wi}}}: [[K:K]]({{pi:${i}}},{{pj:${j}}}) = {{x:${x}}}`, txt: `Gjenstand ${i} får ikke plass, så verdien er den samme som uten den.` });
      } else {
        const y = K[i - 1][j - wi] + vi;
        out.push({ known: { ...known }, cur: [i, j], xs: [i - 1, j], ys: [i - 1, j - wi], taken: [], line: 10, vars: [["i", i], ["j", j], ["x", x], ["y", y], ["w", wi], ["v", vi]],
          eq: `{{y:${y}}} = {{K:${K[i - 1][j - wi]}}} + {{v:${vi}}}, og {{x:${x}}}: [[K:K]] = {{K:${Math.max(x, y)}}}`,
          txt: y > x ? `Med gjenstand ${i} blir verdien {{y:${y}}}. Det er større enn {{x:${x}}}, så vi tar den.` : `Uten gjenstand ${i} er verdien {{x:${x}}}. Det er minst like bra, så vi lar den ligge.` });
      }
      known[i + "," + j] = true;
    }
  }
  out.push({ known: { ...known }, cur: [n, KCAP], xs: null, ys: null, taken: [], line: 11, vars: [["W", KCAP]], eq: `K[${n}, ${KCAP}] = ${K[n][KCAP]}`, txt: "Nederste høyre celle gir den optimale totalverdien." });
  return out;
}

function hentSteg() {
  const out = [];
  let i = n, j = KCAP;
  const taken = [];
  const path = [];
  out.push({ known: null, cur: [i, j], xs: null, ys: null, path: [], taken: [], line: "t1", vars: [["i", i], ["j", j]], eq: `Start: [[K:K]]({{pi:${i}}},{{pj:${j}}}) = {{K:${K[i][j]}}}`, txt: "Vi starter nederst til høyre, og går mot øverst til venstre." });
  while (i > 0) {
    path.push([i, j]);
    if (K[i][j] !== K[i - 1][j]) {
      taken.unshift(i);
      out.push({ known: null, cur: [i, j], xs: null, ys: null, path: [...path], taken: [...taken], line: "t4", vars: [["i", i], ["j", j], ["w", KW[i - 1]]], eq: `[[K:K]]({{pi:${i}}},{{pj:${j}}}) = {{K:${K[i][j]}}} ≠ {{K:${K[i - 1][j]}}}: gjenstand {{pi:${i}}} er med`, txt: `Vi går videre til kapasitet ${j - KW[i - 1]} = ${j} − ${KW[i - 1]}.` });
      j = j - KW[i - 1];
    } else {
      out.push({ known: null, cur: [i, j], xs: null, ys: null, path: [...path], taken: [...taken], line: "t3", vars: [["i", i], ["j", j]], eq: `[[K:K]]({{pi:${i}}},{{pj:${j}}}) = {{K:${K[i][j]}}} = {{K:${K[i - 1][j]}}}: gjenstand {{pi:${i}}} er ikke med`, txt: `Verdien er den samme uten gjenstand ${i}, så den lar vi ligge.` });
    }
    i = i - 1;
  }
  out.push({ known: null, cur: null, xs: null, ys: null, path: [...path], taken: [...taken], line: null, vars: [], eq: `Med: gjenstand ${taken.join(" og ")}`, txt: `Samlet vekt ${taken.reduce((a, t) => a + KW[t - 1], 0)} og samlet verdi ${taken.reduce((a, t) => a + KV[t - 1], 0)} = K(${n},${KCAP}).` });
  return out;
}

const FILL = fyllSteg();
const HENT = hentSteg();

function Tabell({ known, cur, xs, ys, path = [], taken = [] }) {
  const s = 52, pitch = 74, left = 170, top = 96;
  const xOf = (c) => left + c * pitch;
  const yOf = (r) => top + r * pitch;
  const arrows = [];
  if (xs && cur) arrows.push({ from: xs, to: cur, c: VCOL6.x, mk: "x" });
  if (ys && cur) arrows.push({ from: ys, to: cur, c: VCOL6.y, mk: "y" });
  path.forEach(([i, j], k) => {
    if (i > 0 && k < path.length - 1) {
      const nxt = path[k + 1];
      arrows.push({ from: [nxt[0], nxt[1]], to: [i, j], c: VCOL6.j, mk: "j" });
    }
  });
  const gx = (r, c) => [xOf(c) + s / 2, yOf(r) + s / 2];
  return (
    <svg viewBox="0 0 600 420" width="600" height="420" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Ryggsekktabell">
      <defs>
        {[["x", VCOL6.x], ["y", VCOL6.y], ["j", VCOL6.j]].map(([k, c]) => (
          <marker key={k} id={"kn-" + k} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: c }} />
          </marker>
        ))}
      </defs>
      <text x={left} y={top - 50} style={{ fontSize: 15, fontWeight: 900, fill: MUTED }}>kapasitet j:</text>
      {[0, 1, 2, 3, 4, 5].map(c => (
        <text key={"jc" + c} x={xOf(c) + s / 2} y={top - 22} textAnchor="middle" style={{ fontSize: 17, fontWeight: 900, fill: VCOL6.W }}>{c}</text>
      ))}
      {[0, 1, 2, 3].map(r => (
        <g key={"rl" + r}>
          <text x={left - 16} y={yOf(r) + s / 2 + 6} textAnchor="end" style={{ fontSize: 15, fontWeight: 900, fill: VCOL6.i }}>{r === 0 ? "ingen" : `gj. ${r}`}</text>
          {r > 0 && <text x={left - 16} y={yOf(r) + s / 2 + 24} textAnchor="end" style={{ fontSize: 13, fontWeight: 800, fill: MUTED }}>w={KW[r - 1]}, v={KV[r - 1]}</text>}
          {taken.includes(r) && <text x={left - 16} y={yOf(r) + s / 2 - 10} textAnchor="end" style={{ fontSize: 13, fontWeight: 900, fill: VCOL6.j }}>med</text>}
        </g>
      ))}
      {arrows.map((a, k) => {
        const [x1, y1] = gx(a.from[0], a.from[1]), [x2, y2] = gx(a.to[0], a.to[1]);
        if (a.from[1] !== a.to[1]) {
          // Skrå pil: gå ned fra kilden, til den vannrette kanalen mellom radene, og inn i målcellen ovenfra.
          // Kanalen ligger i mellomrommet mellom radene, så pilen krysser ingen tall.
          const chY = yOf(a.from[0]) + s + (yOf(a.to[0]) - yOf(a.from[0]) - s) / 2;
          const tx = x2 - 10;
          return <path key={"a" + k} d={`M${x1},${y1 + s / 2 + 2} L${x1},${chY} L${tx},${chY} L${tx},${yOf(a.to[0]) - 3}`} style={{ fill: "none", stroke: a.c, strokeWidth: 3 }} markerEnd={`url(#kn-${a.mk})`} />;
        }
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
        return <line key={"a" + k} x1={x1 + (dx / L) * (s / 2 + 3)} y1={y1 + (dy / L) * (s / 2 + 3)} x2={x2 - (dx / L) * (s / 2 + 6)} y2={y2 - (dy / L) * (s / 2 + 6)} style={{ stroke: a.c, strokeWidth: 3 }} markerEnd={`url(#kn-${a.mk})`} />;
      })}
      {[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5].map(c => {
        const key = r + "," + c;
        const isKnown = known ? !!known[key] : true;
        const isCur = cur && cur[0] === r && cur[1] === c;
        const isX = xs && xs[0] === r && xs[1] === c;
        const isY = ys && ys[0] === r && ys[1] === c;
        const onPath = path.some(([a, b]) => a === r && b === c);
        const stroke = isCur ? VCOL6.j : isX ? VCOL6.x : isY ? VCOL6.y : onPath ? VCOL6.j : isKnown ? FG : "#94a3b8";
        const fill = isCur ? "color-mix(in srgb, var(--v-j) 22%, transparent)" : isX ? "color-mix(in srgb, var(--v-A) 18%, transparent)" : isY ? "color-mix(in srgb, var(--v-B) 18%, transparent)" : isKnown ? SURF : "transparent";
        return (
          <g key={"k" + key}>
            <rect x={xOf(c)} y={yOf(r)} width={s} height={s} rx={9} style={{ fill, stroke, strokeWidth: isCur || isX || isY ? 3.4 : 2.2, strokeDasharray: isKnown ? undefined : "5 4" }} />
            <text x={xOf(c) + s / 2} y={yOf(r) + s / 2 + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 900, fill: isCur ? VCOL6.j : isX ? VCOL6.x : isY ? VCOL6.y : FG }}>{isCur ? "?" : isKnown ? K[r][c] : ""}</text>
          </g>
        );
      }))}
    </svg>
  );
}

export function SimKnapsackFill() {
  return (
    <Sim6 steps={FILL} code={KN_CODE} title="KNAPSACK′(n, W)" renderFigure={(st) => <Tabell known={st.known || null} cur={st.cur} xs={st.xs} ys={st.ys} path={st.path || []} taken={st.taken || []} />}
      figW={600} figH={420} maxScale={1.15} minYellow={96} desc={KN_DESC} />
  );
}

export function SimKnapsackTrace() {
  return (
    <Sim6 steps={HENT} code={KN_TRACE_CODE} title="FIND-ITEMS(K, w, n, W)" renderFigure={(st) => <Tabell known={null} cur={st.cur} xs={null} ys={null} path={st.path || []} taken={st.taken || []} />}
      figW={600} figH={420} maxScale={1.15} minYellow={96} desc={KN_DESC} />
  );
}

export { K as KN_K, KW as KN_W, KV as KN_V, KCAP as KN_CAP };
