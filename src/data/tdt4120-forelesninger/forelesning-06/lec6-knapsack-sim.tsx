// @ts-nocheck
import * as React from "react";
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { DpTable, Sack, DPC, colorSteps } from "./lec6-dp-figurer";

// Lokal palett: x = violett, y = lime, w = gul-oransje, v = gul, K = indigo (samme som panelet og tabellen).
export const KN_PAL = { i: "v-i", j: "v-j", n: "v-n", x: "v-key", y: "v-y", K: "v-B", w: "v-d", v: "v-m" };
const K_TXT = "#4f46e5";

// ---------- 0-1 ryggsekk, forelesning 6 tema 5 ----------
// Eksempel: fire gjenstander med vekt w = 2, 3, 4, 5 og verdi v = 3, 4, 5, 6. Sekken tåler W = 5.
// Beste løsning er gjenstand 1 og 2: vekt 2 + 3 = 5, verdi 3 + 4 = 7.
// Pseudokoden er KNAPSACK′ fra lysarkene (lysark 636–644). Tilbakesporingen er ikke i lysarkene. Det står i teksten.

export const KN_W = [2, 3, 4, 5];
export const KN_V = [3, 4, 5, 6];
export const KN_CAP = 5;
const n = KN_W.length, W = KN_CAP;

export const KN_CODE = [
  { hdr: true, t: "KNAPSACK′(n, W)" },
  { n: "1", ln: 1, t: "let K[0 : n, 0 : W] be a new array", m: "K[i, j] er beste verdi med de første i gjenstandene og kapasitet j." },
  { n: "2", ln: 2, t: "for j = 0 to W", m: "Tom rad: ingen gjenstander gir verdi 0." },
  { n: "3", ln: 3, t: "  K[0, j] = 0", m: "" },
  { n: "4", ln: 4, t: "for i = 1 to n", m: "Gå gjennom gjenstandene én om gangen." },
  { n: "5", ln: 5, t: "  for j = 0 to W", m: "For hver kapasitet j." },
  { n: "6", ln: 6, t: "    x = K[i − 1, j]", m: "x: verdien uten gjenstand i." },
  { n: "7", ln: 7, t: "    if j < w_i", m: "Gjenstand i får ikke plass." },
  { n: "8", ln: 8, t: "      K[i, j] = x", m: "Da er verdien den samme som uten gjenstand i." },
  { n: "9", ln: 9, t: "    else y = K[i − 1, j − w_i] + v_i", m: "y: ta med gjenstand i, og fyll resten med de første i − 1 gjenstandene." },
  { n: "10", ln: 10, t: "      K[i, j] = max(x, y)", m: "Det beste av å ta med og la være." },
  { n: "11", ln: 11, t: "return K[n, W]", m: "Svaret er verdien med alle gjenstander og full kapasitet." }
];

const rowLbl = (i) => i === 0
  ? <span style={{ color: "var(--muted)", fontWeight: 700 }}>0 (ingen)</span>
  : <span style={{ fontSize: 13 }}><b>{i}</b> <span style={{ color: "var(--v-d)", fontWeight: 700 }}>w = {KN_W[i - 1]}</span>, <span style={{ color: "var(--v-m)", fontWeight: 700 }}>v = {KN_V[i - 1]}</span></span>;
const COLS = Array.from({ length: W + 1 }, (_, j) => String(j));
const ROWS_ALL = Array.from({ length: n + 1 }, (_, i) => rowLbl(i));

// Bygger tabellen K. Hver celle er ett steg, eller to steg når begge valgene vises: x (ikke ta med) og y (ta med).
function fillSteps() {
  const K = [];
  for (let i = 0; i <= n; i++) K.push(new Array(W + 1).fill(undefined));
  const out = [];
  let cmp = 0;
  const cellsOf = (over) => {
    const cl = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= W; j++) {
      if (K[i][j] !== undefined) cl.push({ r: i, c: j, v: K[i][j], st: "done" });
    }
    (over || []).forEach(x => {
      const k = cl.findIndex(e => e.r === x.r && e.c === x.c);
      if (k >= 0) cl[k] = x; else cl.push(x);
    });
    return cl;
  };
  const push = (o) => out.push({
    line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars,
    counters: [["Sammenligninger", cmp]], cells: cellsOf(o.over), arrows: o.arrows || [], hi: o.hi, rows: ROWS_ALL, cap: [] , chosen: []
  });
  push({ line: "1", banner: `Gjenstander: w = ⟨${KN_W.join(", ")}⟩, v = ⟨${KN_V.join(", ")}⟩, W = ${W}`, what: "Rader er gjenstander, kolonner er kapasitet j. K[i, j] er den største verdien vi kan få med de første i gjenstandene og kapasitet j. Ingen celle er fylt ut ennå.", vars: [["n", n, "v-n", "n"], ["W", W, "", "W"]] });
  for (let j = 0; j <= W; j++) {
    K[0][j] = 0;
    push({ line: ["2", "3"], banner: `K[0, ${j}] = 0`, what: "Uten gjenstander er verdien 0. Vi vet dette uten å regne.", vars: [["j", j, "v-j", "j"]], over: [{ r: 0, c: j, v: 0, st: "done" }], hi: { r: 0, c: j } });
  }
  for (let i = 1; i <= n; i++) {
    const wi = KN_W[i - 1], vi = KN_V[i - 1];
    push({ line: "4", banner: `i = ${i}: gjenstand ${i}, w = ${wi}, v = ${vi}`, what: `Vi ser på gjenstand ${i} og de ${i - 1} før den. Gjenstand ${i} tar ${wi} av kapasiteten.`, vars: [["i", i, "v-i", "i"], ["w_i", wi, "v-d", "w"], ["v_i", vi, "v-m", "v"]], hi: { r: i, c: 0 } });
    for (let j = 0; j <= W; j++) {
      const x = K[i - 1][j];
      if (j < wi) {
        K[i][j] = x;
        push({
          line: ["5", "6", "7", "8"], cond: `j < w_i? Ja`,
          banner: `K[${i}, ${j}] = K[${i - 1}, ${j}] = ${x}`,
          what: `Gjenstand ${i} får ikke plass, så verdien er den samme som over.`,
          vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"], ["x", x, "v-key", "x"]],
          over: [{ r: i, c: j, v: x, st: "act" }], arrows: [{ from: [i - 1, j], to: [i, j], col: "read" }], hi: { r: i, c: j }
        });
      } else {
        const y = K[i - 1][j - wi] + vi;
        const mx = Math.max(x, y);
        cmp++;
        // Steg A: begge alternativene. Ikke ta med (x) og ta med (y) vises med tall og piler.
        push({
          line: ["5", "6", "7", "9"], cond: `j < w_i? Nei`,
          banner: `x = K[i − 1, j] og y = v_i + K[i − 1, j − w_i]`,
          what: `Ikke ta med: x = K[${i - 1}, ${j}] = ${x}. Ta med: y = K[${i - 1}, ${j - wi}] + v_${i} = ${K[i - 1][j - wi]} + ${vi} = ${y}.`,
          vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"], ["x", x, "v-key", "x"], ["y", y, "v-y", "y"]],
          over: [{ r: i, c: j, v: "", st: "act" }, { r: i - 1, c: j, v: x, st: "vx" }, { r: i - 1, c: j - wi, v: K[i - 1][j - wi], st: "vy" }],
          arrows: [{ from: [i - 1, j], to: [i, j], col: "vx" }, { from: [i - 1, j - wi], to: [i, j], col: "vy" }], hi: { r: i, c: j }
        });
        // Steg B: velg den største. Den valgte cellen er grønn.
        K[i][j] = mx;
        const takeWins = y > x;
        push({
          line: "10", cond: `v_${i} + K[${i - 1}, ${j - wi}] > K[${i - 1}, ${j}]? ${takeWins ? "Ja" : "Nei"}`,
          banner: `K[i, j] = max(x, y)`,
          what: `K[${i}, ${j}] = max(${x}, ${y}) = ${mx}. ` + (takeWins ? `Å ta med gjenstand ${i} gir ${y}, og det er mer enn ${x}. Vi tar med den.` : `Uten gjenstand ${i} blir verdien ${x}. Med den blir verdien ${y}, og det er ikke mer enn ${x}. Vi beholder ${x}.`),
          vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"], ["K[i,j]", mx, "v-B", "K"]],
          over: [{ r: i, c: j, v: mx, st: "act" }, takeWins ? { r: i - 1, c: j - wi, v: K[i - 1][j - wi], st: "vy", sub: "✓" } : { r: i - 1, c: j, v: x, st: "vx", sub: "✓" }, takeWins ? { r: i - 1, c: j, v: x, st: "vx" } : { r: i - 1, c: j - wi, v: K[i - 1][j - wi], st: "vy" }],
          arrows: takeWins ? [{ from: [i - 1, j - wi], to: [i, j], col: "vy" }] : [{ from: [i - 1, j], to: [i, j], col: "vx" }], hi: { r: i, c: j }
        });
      }
    }
  }
  push({ line: "11", banner: `K[${n}, ${W}] = ${K[n][W]}`, what: `Største verdi med alle gjenstander og kapasitet ${W} er ${K[n][W]}. Nå må vi finne hvilke gjenstander som gir den.`, vars: [["n", n, "v-n", "n"], ["W", W, "", "W"], ["K[n,W]", K[n][W], "v-B", "K"]], over: [{ r: n, c: W, v: K[n][W], st: "win" }], hi: { r: n, c: W } });
  return { out, K };
}
const FILL = fillSteps();
colorSteps(FILL.out, { i: "vi", j: "vj", n: "vn", x: "vkey", y: "vy", K: "vB", w: "vd", v: "vm" });
const KN_K = FILL.K;

// Tilbakesporing: sammenlign K[i, j] med K[i − 1, j]. Ulikt betyr at gjenstand i er tatt med.
function traceSteps() {
  const out = [];
  const taken = [];         // gjenstander tatt med, i indeksrekkefølge
  const cellsOf = (cur, visited) => {
    const cl = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= W; j++) {
      const isCur = cur && cur[0] === i && cur[1] === j;
      cl.push({ r: i, c: j, v: KN_K[i][j], st: isCur ? "act" : "done" });
    }
    return cl;
  };
  const capOf = () => taken.slice().sort((a, b) => a - b).map(i => ({ w: KN_W[i - 1], label: `${i} (v ${KN_V[i - 1]})` }));
  const rowsOf = () => Array.from({ length: n + 1 }, (_, i) => (i > 0 && taken.indexOf(i) >= 0)
    ? <span style={{ fontSize: 13 }}><b style={{ color: DPC.win }}>{i} ✓</b> <span style={{ color: "var(--v-d)", fontWeight: 700 }}>w = {KN_W[i - 1]}</span>, <span style={{ color: "var(--v-m)", fontWeight: 700 }}>v = {KN_V[i - 1]}</span></span>
    : rowLbl(i));
  const visited = [];
  const push = (o) => out.push({
    line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars,
    counters: [["Tatt med", taken.slice().sort((a, b) => a - b).join(", ") || "–"], ["Verdi", taken.reduce((s, i) => s + KN_V[i - 1], 0)], ["Vekt", taken.reduce((s, i) => s + KN_W[i - 1], 0)]],
    cells: cellsOf(o.cur, visited), arrows: o.arrows || [], hi: o.cur ? { r: o.cur[0], c: o.cur[1] } : undefined,
    rows: rowsOf(), cap: capOf()
  });
  let i = n, j = W;
  push({ line: null, banner: `Start i nederst til høyre: K[${n}, ${W}] = ${KN_K[n][W]}`, what: "Vi sjekker om verdien endret seg da gjenstand i kom til. Hvis den ikke gjorde det, er gjenstand i ikke med.", vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"]], cur: [i, j] });
  let guard = 0;
  while (i > 0 && guard++ < 20) {
    const same = KN_K[i][j] === KN_K[i - 1][j];
    if (same) {
      push({ line: null, cond: `K[${i}, ${j}] == K[${i - 1}, ${j}]? Ja`, banner: `K[${i}, ${j}] = ${KN_K[i][j]} = K[${i - 1}, ${j}]`, what: `Verdien er den samme uten gjenstand ${i}, så gjenstand ${i} er ikke med. Vi går opp til [${i - 1}, ${j}].`, vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"]], cur: [i, j], arrows: [{ from: [i, j], to: [i - 1, j], col: "ptr" }] });
      visited.push([i, j]);
      i = i - 1;
    } else {
      const wi = KN_W[i - 1];
      push({ line: null, cond: `K[${i}, ${j}] == K[${i - 1}, ${j}]? Nei`, banner: `K[${i}, ${j}] = ${KN_K[i][j]} ≠ K[${i - 1}, ${j}] = ${KN_K[i - 1][j]}`, what: `Verdien endret seg da gjenstand ${i} kom til, så gjenstand ${i} er med. Vi går til [${i - 1}, ${j - wi}], fordi den har plass ${wi} mindre.`, vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"]], cur: [i, j], arrows: [{ from: [i, j], to: [i - 1, j - wi], col: "ptr" }] });
      visited.push([i, j]);
      taken.push(i);
      j = j - wi;
      i = i - 1;
    }
  }
  push({ line: null, cond: "", banner: `Ferdig: gjenstand ${taken.slice().sort((a, b) => a - b).join(" og ")} gir verdi ${KN_K[n][W]}`, what: `Vekten er ${taken.reduce((s, k) => s + KN_W[k - 1], 0)} av ${W}, og verdien er ${taken.reduce((s, k) => s + KN_V[k - 1], 0)}. Gjenstand 4 alene gir bare 6, og det er mindre enn 7.`, vars: [["W", W, "", "W"]], cur: null });
  return out;
}
const TRACE = colorSteps(traceSteps(), { i: "vi", j: "vj", n: "vn", K: "vB" });

export function SimKnapsackFill() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title={`0-1 ryggsekk: K[i, j] fylles rad for rad, W = ${W}`} steps={FILL.out} codeLines={KN_CODE} pseudoPal={KN_PAL}
      intro={"Hver celle K[i, j] er den største verdien med de i første gjenstandene og kapasitet j. Vi sammenligner å ta med og å la være, og velger den største."}
      varNotes={[["n", "antall gjenstander"], ["W", "kapasiteten til sekken"], ["i", "gjenstanden vi ser på"], ["j", "kapasiteten i kolonnen"], ["x", "verdien uten gjenstand i"], ["y", "verdien med gjenstand i"], ["w_i, v_i", "vekt og verdi for gjenstand i"], ["K[i,j]", "beste verdi med gjenstand 1 til i og kapasitet j"]]}
      render={st => <DpTable rows={st.rows} cols={COLS} cells={st.cells} arrows={st.arrows} hi={st.hi} top={50} labelW={170} pitch={64} valColor={K_TXT} />} />
  );
}

export function SimKnapsackTrace() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title="Tilbakesporing i K: hvilke gjenstander er med?" steps={TRACE} codeLines={KN_CODE} pseudoPal={KN_PAL}
      intro={"Vi går fra nederst til høyre. Hvis verdien endret seg da gjenstanden kom til, er den med, og vi går til cellen med mindre kapasitet. Ellers går vi rett opp."}
      varNotes={[["i", "gjenstanden vi vurderer nå"], ["j", "kapasiteten som er igjen"]]}
      render={st => <React.Fragment><Sack W={W} items={st.cap} /><DpTable rows={st.rows} cols={COLS} cells={st.cells} arrows={st.arrows} hi={st.hi} top={50} labelW={170} pitch={64} valColor={K_TXT} /></React.Fragment>} />
  );
}
