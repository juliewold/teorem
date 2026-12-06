// @ts-nocheck
// Forelesning 6: 0-1 ryggsekk med tre gjenstander: vekt w = 2, 3, 4, verdi v = 3, 4, 5, og kapasitet W = 5.
// Beste verdi er 7 (gjenstand 1 og 2, vekt 5). Pseudokoden er lysarkenes KNAPSACK′ (246–258) og FIND-ITEMS.
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6 } from "./lec6-farger";
import { DpGrid, ArrowDefs, mk } from "./lec6-figurer";

export const KW = [2, 3, 4];
export const KV = [3, 4, 5];
export const KCAP = 5;
const n = KW.length;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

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
};

// Tabellen K: rader er i = 0…3 (de i første gjenstandene), kolonner er j = 0…5 (kapasitet).
const K = [];
for (let i = 0; i <= n; i++) K.push(new Array(KCAP + 1).fill(0));
for (let i = 1; i <= n; i++) for (let j = 0; j <= KCAP; j++) {
  const x = K[i - 1][j];
  K[i][j] = j < KW[i - 1] ? x : Math.max(x, K[i - 1][j - KW[i - 1]] + KV[i - 1]);
}
export const KN_K = K;
export const KN_W = KW;
export const KN_V = KV;
export const KN_CAP = KCAP;

function tomTabell() {
  return Array.from({ length: n + 1 }, () => Array.from({ length: KCAP + 1 }, () => ({ val: "", state: "todo", color: VCOL6.K })));
}
function kopi(t) { return t.map(rad => rad.map(c => ({ ...c }))); }
function merk(t, cur) {
  if (cur) t[cur.i][cur.j] = { ...t[cur.i][cur.j], state: "cur", color: VCOL6.j };
  return t;
}
// Radetiketter: i, og hva gjenstanden er. Kolonnetiketter: kapasiteten j.
function etiketter(cur) {
  const rowLabels = [""].concat(KW.map((w, k) => ({ label: `i=${k + 1}: w${w} v${KV[k]}`, color: cur && cur.i === k + 1 ? VCOL6.j : VCOL6.w, w: 120 })));
  const colLabels = Array.from({ length: KCAP + 1 }, (_, j) => (j === 0 ? "" : { label: String(j), color: cur && cur.j === j ? VCOL6.j : FG }));
  return { rowLabels, colLabels };
}
function Tabell({ st }) {
  const { rowLabels, colLabels } = etiketter(st.cur);
  return (
    <DpGrid cells={st.tab} rowLabels={rowLabels} colLabels={colLabels} arrows={st.pil || []} s={54} gap={8} left={190} top={78} width={700} height={330} corner="j →" />
  );
}

// Fyll tabellen K, celle for celle. For hver celle står sammenligningen, og cellene som brukes er merket.
function byggFyll() {
  const steg = [];
  const tab = tomTabell();
  const add = (line, eq, txt, opts = {}) => steg.push({ line: String(line), eq, txt, tab: merk(kopi(tab), opts.cur), cur: opts.cur || null, pil: opts.pil || [], vars: opts.vars || [] });
  add(1, "K er tom: rader for de i første gjenstandene, kolonner for kapasitet 0 til 5.", "Rad i sier hvilke gjenstander vi har lov til å bruke. Kolonne j sier hvor mye plass som er igjen.", { vars: [] });
  add(2, "for j = 0 til 5", "Rad 0 har ingen gjenstander, så ingen verdi kan fås.", { vars: [] });
  for (let j = 0; j <= KCAP; j++) {
    tab[0][j] = { val: 0, state: "done", color: VCOL6.K };
    add(3, `K[0, ${j}] = 0`, `Uten gjenstander er verdien 0 for kapasitet ${j}.`, { cur: { i: 0, j }, vars: [["j", j]] });
  }
  add(4, "for i = 1 til 3", "Så fyller vi rad for rad. Hver rad vurderer én gjenstand.", { vars: [] });
  for (let i = 1; i <= n; i++) {
    const w = KW[i - 1], v = KV[i - 1];
    add(5, `i = ${i}: w = ${w}, v = ${v}`, `Gjenstand ${i} har vekt ${w} og verdi ${v}. Vi går gjennom alle kapasiteter j = 0 til 5.`, { vars: [["i", i], ["w", w], ["v", v]] });
    for (let j = 0; j <= KCAP; j++) {
      const cur = { i, j };
      const vars = [["i", i], ["j", j], ["w", w], ["v", v]];
      const x = K[i - 1][j];
      // Steg 1: x er verdien uten gjenstand i. Den ligger i raden over.
      const t1 = kopi(tab);
      t1[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
      const pilOver = [{ r1: i - 1, c1: j, r2: i, c2: j, color: VCOL6.n, mk: "n" }];
      add(6, `x = K[${i - 1}, ${j}] = ${x}`, `Uten gjenstand ${i} er verdien ${x}. Den står i raden over.`, { cur, pil: pilOver, vars: [...vars, ["x", x]] });
      if (j < w) {
        tab[i][j] = { val: x, state: "done", color: VCOL6.K };
        add(8, `K[${i}, ${j}] = x = ${x}`, `Gjenstand ${i} får ikke plass (${w} > ${j}), så verdien blir ${x}.`, { cur, pil: pilOver, vars: [...vars, ["x", x]] });
      } else {
        const y = K[i - 1][j - w] + v;
        const t2 = kopi(tab);
        t2[i - 1][j - w] = { ...tab[i - 1][j - w], state: "src", color: VCOL6.i };
        t2[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
        const pilVar = [{ r1: i - 1, c1: j - w, r2: i, c2: j, color: VCOL6.i, mk: "i" }];
        steg.push({ line: "9", eq: `y = K[${i - 1}, ${j - w}] + ${v} = ${K[i - 1][j - w]} + ${v} = ${y}`, txt: `Med gjenstand ${i} blir resten ${j} − ${w} = ${j - w} plass. Der er verdien ${K[i - 1][j - w]}, og vi legger til ${v}.`, tab: merk(t2, cur), cur, pil: [...pilVar, ...pilOver], vars: [...vars, ["x", x], ["y", y]] });
        const best = Math.max(x, y);
        const tekst = y > x ? `Med gjenstand ${i} er ${y} større enn ${x}, så vi tar gjenstanden.` : `Uten gjenstand ${i} er ${x}, og det er minst like bra, så vi lar den ligge.`;
        tab[i][j] = { val: best, state: "done", color: VCOL6.K };
        add(10, `K[${i}, ${j}] = max(${x}, ${y}) = ${best}`, tekst, { cur, pil: [...pilVar, ...pilOver], vars: [...vars, ["x", x], ["y", y]] });
      }
    }
  }
  add(11, `K[${n}, ${KCAP}] = ${K[n][KCAP]}`, `Beste verdi med alle gjenstandene og kapasitet ${KCAP} er ${K[n][KCAP]}. Neste steg finner hvilke gjenstander som gir den.`, { cur: { i: n, j: KCAP }, vars: [["K", K[n][KCAP]]] });
  return steg;
}

// Hent ut gjenstandene: start nederst til høyre. Hvis verdien er den samme som i raden over, lar vi gjenstanden ligge.
function byggHent() {
  const steg = [];
  const tab = tomTabell();
  for (let i = 0; i <= n; i++) for (let j = 0; j <= KCAP; j++) tab[i][j] = { val: K[i][j], state: "done", color: VCOL6.K };
  const pilene = [];
  const valgt = [];
  const add = (line, eq, txt, cur, vars) => steg.push({ line: String(line), eq, txt, tab: merk(kopi(tab), cur), cur, pil: [...pilene], vars: vars || [], valgt: [...valgt] });
  let i = n, j = KCAP;
  add("t1", `i = ${i}, j = ${j}`, `Vi starter nederst til høyre, med alle gjenstandene og kapasitet ${KCAP}.`, { i, j }, [["i", i], ["j", j]]);
  while (i > 0) {
    add("t2", `i = ${i} > 0`, "Vi går gjennom gjenstandene fra den siste.", { i, j }, [["i", i], ["j", j]]);
    const lik = K[i][j] === K[i - 1][j];
    add("t3", `K[${i}, ${j}] = ${K[i][j]}, K[${i - 1}, ${j}] = ${K[i - 1][j]}: ${lik ? "like" : "ulike"}`, lik ? `Verdien er den samme som i raden over. Gjenstand ${i} er ikke nødvendig, så vi lar den ligge.` : `Verdien endrer seg, så gjenstand ${i} må være med.`, { i, j }, [["i", i], ["j", j]]);
    if (!lik) {
      valgt.push(i);
      pilene.push({ r1: i, c1: j, r2: i - 1, c2: j - KW[i - 1], color: VCOL6.i, mk: "i" });
      add("t4", `gjenstand ${i} er med (vekt ${KW[i - 1]}, verdi ${KV[i - 1]})`, `Vi tar med gjenstand ${i}, og kapasiteten blir mindre med ${KW[i - 1]}.`, { i, j }, [["i", i], ["j", j]]);
      j = j - KW[i - 1];
      add("t5", `j = ${j + KW[i - 1]} − ${KW[i - 1]} = ${j}`, `Kapasiteten som er igjen, er ${j}.`, { i, j }, [["j", j]]);
    }
    i = i - 1;
    add("t6", `i = ${i}`, i > 0 ? "Vi går til raden over." : "Ingen gjenstander igjen å vurdere.", { i, j }, [["i", i]]);
  }
  const navn = valgt.slice().reverse().join(" og ");
  add("t2", `ferdig: gjenstand ${navn}`, `De valgte gjenstandene er ${navn}. Vekten er ${valgt.reduce((a, g) => a + KW[g - 1], 0)} av ${KCAP}, og verdien er ${valgt.reduce((a, g) => a + KV[g - 1], 0)}.`, null, []);
  return steg;
}

// Ta med eller ikke: for gjenstand 2 med kapasitet 5 er valget mellom verdi 3 (uten) og 4 + K[1, 2] = 7 (med).
export function TaEllerLaFig() {
  const boks = (x, y, w, h, tekst, col, sub) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} style={{ fill: SURF, stroke: col, strokeWidth: 2.8 }} />
      <text x={x + w / 2} y={y + 30} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: col }}>{tekst}</text>
      {sub && <text x={x + w / 2} y={y + 56} textAnchor="middle" style={{ fontSize: 15, fontWeight: 700, fill: FG }}>{sub}</text>}
    </g>
  );
  return (
    <svg viewBox="0 0 700 250" width={700} height={250} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Ta med eller ikke ta med gjenstand 2">
      <ArrowDefs />
      <text x={350} y={26} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: FG }}>Gjenstand 2 (vekt 3, verdi 4), kapasitet 5</text>
      {boks(200, 44, 300, 66, "Verdi til nå: K[1, 5] = 3", VCOL6.n, "Bare gjenstand 1 er med (vekt 2 ≤ 5)")}
      <line x1={250} y1={112} x2={160} y2={150} style={{ stroke: "#64748b", strokeWidth: 2.2 }} markerEnd={mk("grey")} />
      <line x1={450} y1={112} x2={540} y2={150} style={{ stroke: "#64748b", strokeWidth: 2.2 }} markerEnd={mk("grey")} />
      <text x={180} y={134} style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>utelat: 3</text>
      <text x={520} y={134} style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>ta med: 4 + K[1, 2]</text>
      {boks(20, 152, 300, 80, "Utelat gjenstand 2", VCOL6.n, "verdi K[1, 5] = 3")}
      {boks(380, 152, 300, 80, "Tatt med gjenstand 2", VCOL6.i, "4 + K[1, 2] = 4 + 3 = 7")}
      <text x={350} y={246} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.j }}>7 er større enn 3, så K[2, 5] = 7.</text>
    </svg>
  );
}

export function SimKnapsackFill() {
  return (
    <Sim6 steps={byggFyll()} code={KN_CODE} title="KNAPSACK′" desc={KN_DESC} figW={700} figH={330} maxScale={1}
      renderFigure={(st) => <Tabell st={st} />} />
  );
}

export function SimKnapsackTrace() {
  return (
    <Sim6 steps={byggHent()} code={KN_TRACE_CODE} title="FIND-ITEMS" desc={KN_DESC} figW={700} figH={330} maxScale={1}
      renderFigure={(st) => <Tabell st={st} />} />
  );
}
