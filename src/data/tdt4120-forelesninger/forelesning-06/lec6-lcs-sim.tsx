// @ts-nocheck
import * as React from "react";
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { DpTable, DPC, colorSteps } from "./lec6-dp-figurer";

// Lokal palett: x = violett, y = lime, c = oliven, b = himmelblå (samme som panelet og tabellene).
export const LCS_PAL = { i: "v-i", j: "v-j", n: "v-n", m: "v-m", b: "v-ptr", c: "v-C", x: "v-key", y: "v-y" };
export const LCS_PRINT_PAL = { i: "v-i", j: "v-j", b: "v-ptr", x: "v-key", y: "v-y" };
const C_TXT = "#4d7c0f", X_COL = "#7c3aed", Y_COL = "#65a30d";

// ---------- Lengste felles delsekvens (LCS), forelesning 6 tema 4 ----------
// Eksempel: X = ABCB og Y = BDCAB. Lengste felles delsekvens er BCB, med lengde 3.
// Pseudokoden er lysarkenes: LCS-LENGTH (lysark 425–437) og PRINT-LCS (lysark 548–553).

export const LCS_X = "ABCB";
export const LCS_Y = "BDCAB";
const X = LCS_X.split(""), Y = LCS_Y.split("");
const M = X.length, N = Y.length;

export const LCS_CODE = [
  { hdr: true, t: "LCS-LENGTH(X, Y, m, n)" },
  { n: "1", ln: 1, t: "new: b[1 : m, 1 : n], c[0 : m, 0 : n]", m: "c[i, j] er lengden av LCS for prefiksene X[1…i] og Y[1…j]. b[i, j] er pilen som viser hvor verdien kom fra." },
  { n: "2", ln: 2, t: "for i = 1 to m", m: "Første kolonne: tomt prefiks av Y." },
  { n: "3", ln: 3, t: "  c[i, 0] = 0", m: "Et tomt prefiks av Y gir lengde 0." },
  { n: "4", ln: 4, t: "for j = 0 to n", m: "Første rad: tomt prefiks av X." },
  { n: "5", ln: 5, t: "  c[0, j] = 0", m: "Et tomt prefiks av X gir lengde 0." },
  { n: "6", ln: 6, t: "for i = 1 to m", m: "Gå gjennom prefiksene av X, ett tegn om gangen." },
  { n: "7", ln: 7, t: "  for j = 1 to n", m: "For hvert prefiks av X: gå gjennom prefiksene av Y." },
  { n: "8", ln: 8, t: "    if x_i == y_j", m: "Er de to siste tegnene like?" },
  { n: "9", ln: 9, t: "      c[i, j] = c[i − 1, j − 1] + 1", m: "Ta med tegnet. Da får vi ett tegn mer enn for prefiksene før." },
  { n: "10", ln: 10, t: "      b[i, j] = ↖", m: "Verdien kom fra diagonalen." },
  { n: "11", ln: 11, t: "    elseif c[i − 1, j] ≥ c[i, j − 1]", m: "Ikke like: den største av cellen over og cellen til venstre." },
  { n: "12", ln: 12, t: "      c[i, j] = c[i − 1, j]", m: "Ta verdien fra cellen over." },
  { n: "13", ln: 13, t: "      b[i, j] = ↑", m: "Verdien kom ovenfra." },
  { n: "14", ln: 14, t: "    else c[i, j] = c[i, j − 1]", m: "Ellers: ta verdien fra cellen til venstre." },
  { n: "15", ln: 15, t: "      b[i, j] = ←", m: "Verdien kom fra venstre." },
  { n: "16", ln: 16, t: "return c and b", m: "Tabellene er ferdige." }
];

export const PRINT_CODE = [
  { hdr: true, t: "PRINT-LCS(b, X, i, j)" },
  { n: "1", ln: 1, t: "if i == 0 or j == 0", m: "Tomt prefiks: ingenting å skrive ut." },
  { n: "2", ln: 2, t: "  return", m: "" },
  { n: "3", ln: 3, t: "if b[i, j] == ↖", m: "Tegnet x_i er med i løsningen." },
  { n: "4", ln: 4, t: "  PRINT-LCS(b, X, i − 1, j − 1)", m: "Skriv ut løsningen for prefiksene før." },
  { n: "5", ln: 5, t: "  print x_i", m: "Skriv ut x_i etter, slik at tegnene kommer i rekkefølge." },
  { n: "6", ln: 6, t: "elseif b[i, j] == ↑", m: "Vi kom ovenfra, så x_i er ikke med." },
  { n: "7", ln: 7, t: "  PRINT-LCS(b, X, i − 1, j)", m: "Fortsett oppover." },
  { n: "8", ln: 8, t: "else PRINT-LCS(b, X, i, j − 1)", m: "Vi kom fra venstre, så y_j er ikke med." }
];

const TEAL = "var(--v-A)";

// Radetikett: indeks i (liten) og tegnet fra X. Tegn i løsningen markeres grønt.
const rowLbl = (i, solved) => i === 0
  ? <span style={{ color: "var(--muted)", fontWeight: 700 }}>0</span>
  : <span><span style={{ color: "var(--muted)", fontSize: 12, marginRight: 4 }}>{i}</span><b style={{ color: solved ? DPC.win : X_COL, fontSize: 16 }}>{X[i - 1]}</b></span>;
const colLbl = (j, solved) => j === 0
  ? <span style={{ color: "var(--muted)", fontWeight: 700 }}>0</span>
  : <span style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1.1 }}><span style={{ color: "var(--muted)", fontSize: 11 }}>{j}</span><b style={{ color: solved ? DPC.win : Y_COL, fontSize: 16 }}>{Y[j - 1]}</b></span>;

// Bygger tabellen for LCS-LENGTH. c og b fylles i gangen; cellene vises bare når de er beregnet.
function fillSteps() {
  const c = [], b = [];
  for (let i = 0; i <= M; i++) { c.push(new Array(N + 1).fill(undefined)); b.push(new Array(N + 1).fill("")); }
  const out = [];
  let cmp = 0;
  const cellsOf = (over) => {
    const cl = [];
    for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) {
      if (c[i][j] !== undefined) cl.push({ r: i, c: j, v: c[i][j], st: "done", sub: i > 0 && j > 0 ? b[i][j] : "" });
    }
    (over || []).forEach(x => {
      const k = cl.findIndex(e => e.r === x.r && e.c === x.c);
      if (k >= 0) cl[k] = x; else cl.push(x);
    });
    return cl;
  };
  const push = (o) => {
    out.push({
      line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars,
      counters: [["Sammenligninger", cmp]], cells: cellsOf(o.over), arrows: o.arrows || [], hi: o.hi,
      rows: o.rows || rowsPlain(), cols: o.cols || colsPlain()
    });
  };
  const rowsPlain = () => Array.from({ length: M + 1 }, (_, i) => rowLbl(i, false));
  const colsPlain = () => Array.from({ length: N + 1 }, (_, j) => colLbl(j, false));
  push({ line: "1", banner: `X = ${LCS_X}, Y = ${LCS_Y}`, what: "Vi lager to tabeller. c er lengdene, og b er pilene som viser hvor verdien kom fra. Ingen celle er fylt ut ennå.", vars: [["m", M, "", "m"], ["n", N, "v-n", "n"]] });
  for (let i = 1; i <= M; i++) {
    c[i][0] = 0;
    push({ line: ["2", "3"], banner: `i = ${i}: c[${i}, 0] = 0`, what: "Et tomt prefiks av Y gir lengde 0.", vars: [["i", i, "v-i", "i"]], over: [{ r: i, c: 0, v: 0, st: "act" }], hi: { r: i, c: 0 } });
  }
  for (let j = 0; j <= N; j++) {
    c[0][j] = 0;
    push({ line: ["4", "5"], banner: `j = ${j}: c[0, ${j}] = 0`, what: "Et tomt prefiks av X gir lengde 0.", vars: [["j", j, "v-j", "j"]], over: [{ r: 0, c: j, v: 0, st: "act" }], hi: { r: 0, c: j } });
  }
  for (let i = 1; i <= M; i++) {
    push({ line: "6", banner: `i = ${i}: tegnet x_${i} = ${X[i - 1]}`, what: `Vi ser på prefikset X[1…${i}], og går gjennom Y ett tegn om gangen.`, vars: [["i", i, "v-i", "i"], ["x_i", X[i - 1], "v-key", "x"]], hi: { r: i, c: 0 } });
    for (let j = 1; j <= N; j++) {
      const eq = X[i - 1] === Y[j - 1];
      cmp++;
      // Steg A: sammenlign tegnene. Cellen er aktiv, og radene og kolonnene markeres.
      push({
        line: ["7", "8"], cond: `x_${i} == y_${j}? ${eq ? "Ja" : "Nei"}`,
        banner: `x_${i} = ${X[i - 1]} og y_${j} = ${Y[j - 1]}: ${eq ? "like" : "ulike"}`,
        what: eq ? "Tegnene er like, så vi tar med tegnet. Det gir ett tegn mer enn prefiksene før." : "Tegnene er ulike, så vi kan ikke ta med begge. Vi ser på cellene over og til venstre.",
        vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"], ["x_i", X[i - 1], "v-key", "x"], ["y_j", Y[j - 1], "v-y", "y"]],
        over: [{ r: i, c: j, v: "", st: "act" }], hi: { r: i, c: j }
      });
      if (eq) {
        const v = c[i - 1][j - 1] + 1;
        c[i][j] = v; b[i][j] = "↖";
        push({
          line: ["9", "10"], cond: `x_${i} == y_${j}? Ja`,
          banner: `c[i, j] = c[i − 1, j − 1] + 1`,
          what: `c[${i}, ${j}] = ${c[i - 1][j - 1]} + 1 = ${v}. Pilen b[${i}, ${j}] = ↖, fordi verdien kom fra diagonalen. Den grønne cellen er den vi kopierer fra.`,
          vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"], ["c[i,j]", v, "v-C", "c"]],
          over: [{ r: i, c: j, v, st: "act", sub: "↖" }, { r: i - 1, c: j - 1, v: c[i - 1][j - 1], st: "win" }],
          arrows: [{ from: [i - 1, j - 1], to: [i, j], col: "win" }], hi: { r: i, c: j }
        });
      } else {
        const up = c[i - 1][j], left = c[i][j - 1];
        const goUp = up >= left;
        const v = goUp ? up : left;
        c[i][j] = v; b[i][j] = goUp ? "↑" : "←";
        const winCell = goUp ? { r: i - 1, c: j } : { r: i, c: j - 1 };
        const loseCell = goUp ? { r: i, c: j - 1 } : { r: i - 1, c: j };
        push({
          line: goUp ? ["11", "12", "13"] : ["11", "14", "15"],
          cond: `c[${i - 1}, ${j}] ≥ c[${i}, ${j - 1}]? ${goUp ? "Ja" : "Nei"}`,
          banner: `c[i, j] = største av c[i − 1, j] og c[i, j − 1]`,
          what: `c[${i}, ${j}] = ${v} fra ${goUp ? "over" : "til venstre"}. ${goUp ? `Cellen over er ${up}, og den er ikke mindre enn ${left} til venstre.` : `Cellen til venstre er ${left}, og den er større enn ${up} over.`} Vi kopierer ${v}, og b[${i}, ${j}] = ${goUp ? "↑" : "←"}.`,
          vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"], ["c[i,j]", v, "v-C", "c"]],
          over: [{ r: i, c: j, v, st: "act", sub: goUp ? "↑" : "←" }, { ...winCell, v: c[winCell.r][winCell.c], st: "win" }, { ...loseCell, v: c[loseCell.r][loseCell.c], st: "read" }],
          arrows: [{ from: [winCell.r, winCell.c], to: [i, j], col: "win" }], hi: { r: i, c: j }
        });
      }
    }
  }
  push({ line: "16", banner: `c[${M}, ${N}] = ${c[M][N]}: LCS har lengde ${c[M][N]}`, what: "Nederst til høyre står lengden på den lengste felles delsekvensen. Pilene viser hvordan vi finner tegnene.", vars: [["m", M, "", "m"], ["n", N, "v-n", "n"], ["c[m,n]", c[M][N], "v-C", "c"]], over: [{ r: M, c: N, v: c[M][N], st: "win" }], hi: { r: M, c: N } });
  return { out, c, b };
}
const FILL = fillSteps();
colorSteps(FILL.out, { i: "vi", j: "vj", n: "vn", m: "vm", c: "vC", b: "vptr", x: "vkey", y: "vy" });
const LCS_C = FILL.c, LCS_B = FILL.b;

export function SimLCSLength() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title={`LCS-LENGTH: X = ${LCS_X}, Y = ${LCS_Y}`} steps={FILL.out} codeLines={LCS_CODE} pseudoPal={LCS_PAL}
      intro={"Vi fyller tabellen rad for rad. Hver celle c[i, j] er lengden av LCS for prefiksene X[1…i] og Y[1…j]. Pilen b[i, j] peker på cellen verdien kom fra."}
      varNotes={[["m", "lengden på X (antall tegn)"], ["n", "lengden på Y (antall tegn)"], ["i", "rad i: de første i tegnene i X"], ["j", "kolonne j: de første j tegnene i Y"], ["x_i, y_j", "tegnene vi sammenligner"], ["c[i,j]", "lengden av LCS for prefiksene"], ["↖ ↑ ←", "pilen i cellen: diagonal, opp eller venstre"]]}
      render={st => <DpTable rows={st.rows} cols={st.cols} cells={st.cells} arrows={st.arrows} hi={st.hi} top={60} labelW={70} pitch={64} valColor={C_TXT} />} />
  );
}

// PRINT-LCS: start i c[m, n] og følg pilene b. Hvert kall er ett steg.
function printSteps() {
  const out = [];
  const printed = [];       // tegn som er skrevet ut, i rekkefølgen de skrives
  const solvedRow = new Set(), solvedCol = new Set();
  const cellsOf = (cur, path) => {
    const cl = [];
    for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) {
      const isCur = cur && cur[0] === i && cur[1] === j;
      cl.push({ r: i, c: j, v: LCS_C[i][j], st: isCur ? "act" : "done", sub: i > 0 && j > 0 ? LCS_B[i][j] : "" });
    }
    return cl;
  };
  const push = (o) => {
    const rows = Array.from({ length: M + 1 }, (_, i) => rowLbl(i, solvedRow.has(i)));
    const cols = Array.from({ length: N + 1 }, (_, j) => colLbl(j, solvedCol.has(j)));
    out.push({
      line: o.line, cond: o.cond || "", banner: o.banner, what: o.what, vars: o.vars,
      counters: [["Skrevet ut", printed.join("") || "–"]],
      cells: cellsOf(o.cur), arrows: o.arrows || [], hi: o.cur ? { r: o.cur[0], c: o.cur[1] } : undefined, rows, cols
    });
  };
  const rec = (i, j) => {
    if (i === 0 || j === 0) {
      push({ line: ["1", "2"], cond: "i == 0 eller j == 0? Ja", banner: `i = ${i}, j = ${j}: tomt prefiks`, what: "Det er ingenting å skrive ut her, så vi stopper.", vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"]], cur: [i, j] });
      return;
    }
    const arrow = LCS_B[i][j];
    if (arrow === "↖") {
      push({ line: "3", cond: "b[i, j] == ↖? Ja", banner: `b[${i}, ${j}] = ↖`, what: `Tegnet x_${i} = ${X[i - 1]} er med i løsningen. Vi går diagonalt til [${i - 1}, ${j - 1}].`, vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"]], cur: [i, j], arrows: [{ from: [i, j], to: [i - 1, j - 1], col: "ptr" }] });
      rec(i - 1, j - 1);
      printed.push(X[i - 1]);
      solvedRow.add(i); solvedCol.add(j);
      push({ line: "5", banner: `print x_${i} = ${X[i - 1]}`, what: `Tegnet skrives ut etter tegnene før det. Y-tegnet y_${j} = ${Y[j - 1]} er med også.`, vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"], ["x_i", X[i - 1], "v-key", "x"]], cur: [i, j] });
    } else if (arrow === "↑") {
      push({ line: ["3", "6", "7"], cond: "b[i, j] == ↑? Ja", banner: `b[${i}, ${j}] = ↑`, what: `Pilen peker opp, så x_${i} = ${X[i - 1]} er ikke med. Vi går til [${i - 1}, ${j}].`, vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"]], cur: [i, j], arrows: [{ from: [i, j], to: [i - 1, j], col: "ptr" }] });
      rec(i - 1, j);
    } else {
      push({ line: ["3", "6", "8"], cond: "b[i, j] == ↑? Nei", banner: `b[${i}, ${j}] = ←`, what: `Pilen peker til venstre, så y_${j} = ${Y[j - 1]} er ikke med. Vi går til [${i}, ${j - 1}].`, vars: [["i", i, "v-i", "i"], ["j", j, "v-j", "j"]], cur: [i, j], arrows: [{ from: [i, j], to: [i, j - 1], col: "ptr" }] });
      rec(i, j - 1);
    }
  };
  push({ line: null, banner: `Start nederst til høyre: c[${M}, ${N}] = ${LCS_C[M][N]}`, what: "Vi følger pilene tilbake. Hver diagonal pil betyr at tegnet er med i løsningen.", vars: [["i", M, "v-i", "i"], ["j", N, "v-j", "j"]], cur: [M, N] });
  rec(M, N);
  push({ line: null, banner: `Ferdig: LCS = ${printed.join("")}`, what: `Tegnene ${printed.join(", ")} er skrevet ut i rekkefølge. Lengden er ${printed.length}.`, vars: [["m", M, "", "m"], ["n", N, "v-n", "n"]] });
  return out;
}
const PRINT_STEPS = colorSteps(printSteps(), { i: "vi", j: "vj", n: "vn", m: "vm", b: "vptr", x: "vkey", y: "vy" });

export function SimPrintLCS() {
  return (
    <AlgoPlayer fit varsOpen varsPlain codeMaxH="none" btnsRight bannerBelow title="PRINT-LCS: hent ut selve delsekvensen" steps={PRINT_STEPS} codeLines={PRINT_CODE} pseudoPal={LCS_PRINT_PAL}
      intro={"Vi starter nederst til høyre og følger pilene b. En diagonal pil betyr at tegnet er med. Opp og venstre betyr at tegnet ble droppet. Tegnene som er med i løsningen skrives ut under «Skrevet ut»."}
      varNotes={[["m, n", "lengdene på X og Y"], ["i", "rad vi er på nå"], ["j", "kolonne vi er på nå"], ["b[i,j]", "pilen i cellen"], ["x_i, y_j", "tegnene som er med i løsningen"]]}
      render={st => <DpTable rows={st.rows} cols={st.cols} cells={st.cells} arrows={st.arrows} hi={st.hi} top={60} labelW={70} pitch={64} valColor={C_TXT} />} />
  );
}
