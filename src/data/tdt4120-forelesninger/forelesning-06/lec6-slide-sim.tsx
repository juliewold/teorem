// @ts-nocheck
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { CL } from "../shared/felles-algoritmefigurer";
import { DP_LEG, DpGrid } from "./lec6-dp-simuleringer";

// ---------- Forelesning 6: simuleringer etter lysarkene ----------
// Pseudokoden er skrevet nøyaktig som på lysarkene (forelesn06_kort). Linjenumrene i stegene er de
// samme som i pseudokoden, slik at den aktive linjen blir markert riktig.
// Simuleringene følger samme linjer som pseudokoden, og bruker samme eksempler som lysarkene der det er mulig.

// ---- BOTTOM-UP-CUT-ROD (lysark 299–306), eksempel fra lysarkene: p = 1, 5, 8, 9, 10, 17, 17, 20 ----
export const BU_CODE = [
  { hdr: true, t: "BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "let r[0 : n] be a new array", m: "Tabell: r[j] er beste pris for en stav av lengde j." },
  { n: "2", ln: 2, t: "r[0] = 0", m: "En stav av lengde 0 gir ingen pris." },
  { n: "3", ln: 3, t: "for j = 1 to n", m: "For hver lengde j. Kortere staver er allerede løst." },
  { n: "4", ln: 4, t: "  q = −∞", m: "Start under alle mulige priser." },
  { n: "5", ln: 5, t: "  for i = 1 to j", m: "Prøv alle lengder i for første bit." },
  { n: "6", ln: 6, t: "    q = max(q, p[i] + r[j − i])", m: "Pris for bit i, pluss beste pris for resten j − i." },
  { n: "7", ln: 7, t: "  r[j] = q", m: "Lagre beste pris for lengde j." },
  { n: "8", ln: 8, t: "return r[n]", m: "r[n] er beste pris for hele staven." }
];
export const BU_P = [1, 5, 8, 9, 10, 17, 17, 20];
export const BU_N = BU_P.length;
export const BU_COLS = Array.from({ length: BU_N + 1 }, (_, j) => String(j));

export function buSteps() {
  const n = BU_N, p = [0, ...BU_P];
  const r = [0], out = [];
  let cmp = 0;
  const snap = o => {
    const items = [];
    for (let j = 0; j <= n; j++) {
      const pv = j >= 1 ? p[j] : "";
      items.push({ id: "p" + j, x: j, y: 0, r: 0, c: j, v: pv, op: "idle", st: "idle" });
      let st = "idle", v = "";
      if (o.cur === j) { st = "cur"; v = o.qv === undefined || o.qv === -Infinity ? "−∞" : o.qv; }
      else if (r[j] !== undefined) { st = "ok"; v = r[j]; }
      if (o.piv === j) st = "piv";
      items.push({ id: "r" + j, x: j, y: 1, r: 1, c: j, v, op: st, st });
    }
    const arrows = o.arrows || [];
    out.push({ items, arrows, line: o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: o.cond || "", vars: o.vars || [], counters: [["Sammenligninger", cmp]] });
  };
  snap({ line: "1", banner: "Vi fyller r[1…n] fra venstre. r[0] = 0 er gitt.", what: "Hver celle bruker bare celler til venstre for seg, og de er allerede ferdige.", vars: [["n", n]] });
  snap({ line: "2", banner: "r[0] = 0", what: "Ingen lengde, ingen fortjeneste.", vars: [["n", n]] });
  r[0] = 0;
  for (let j = 1; j <= n; j++) {
    snap({ line: "3", banner: `j = ${j}: beregner r[${j}]`, what: `Vi finner beste pris for en stav av lengde ${j}.`, vars: [["j", j]], cur: j });
    snap({ line: "4", banner: `q = −∞`, what: "Vi starter lavere enn alle mulige priser.", vars: [["j", j], ["q", "−∞"]], cur: j, qv: -Infinity });
    let q = -Infinity, bestI = null;
    for (let i = 1; i <= j; i++) {
      const cand = p[i] + r[j - i];
      cmp++;
      const better = cand > q;
      if (better) { q = cand; bestI = i; }
      snap({ line: ["5", "6"], banner: `i = ${i}: p[${i}] + r[${j - i}] = ${p[i]} + ${r[j - i]} = ${cand}`, what: better ? `Ny beste pris for lengde ${j}: ${cand}.` : `${cand} er ikke bedre enn ${q}, så vi beholder ${q}.`, why: `Første bit har lengde ${i}, og resten ${j} − ${i} = ${j - i} er allerede løst i r[${j - i}].`, vars: [["j", j], ["i", i], ["q", q]], cur: j, qv: q, arrows: [{ from: [1, j - i], to: [1, j], c: better ? CL.ptr : CL.cmp }] });
    }
    r[j] = q;
    snap({ line: "7", banner: `r[${j}] = ${q}`, what: `Beste pris for lengde ${j} er ${q}, med første bit ${bestI}.`, vars: [["j", j], ["r[j]", q]], piv: j });
  }
  snap({ line: "8", banner: `return r[${n}] = ${r[n]}`, what: `Beste pris for en stav av lengde ${n} er ${r[n]}.`, vars: [["n", n]], piv: n });
  return out;
}
export const BU_STEPS = buSteps();

export function SimRodBottomUp() {
  return (
    <AlgoPlayer fit title={`BOTTOM-UP-CUT-ROD: n = ${BU_N}, p = ⟨${BU_P.join(", ")}⟩`} steps={BU_STEPS} codeLines={BU_CODE} legend={DP_LEG}
      intro={"Vi fyller r fra venstre: r[j] er beste pris for en stav av lengde j. Hver celle bruker bare celler til venstre for seg, som allerede er ferdige."}
      varNotes={[["j", "lengden vi løser for nå"], ["i", "lengden på første bit vi prøver"], ["q", "beste pris funnet så langt for lengde j"], ["r[j]", "beste pris for en stav av lengde j"], ["p[i]", "prisen for en bit av lengde i"]]}
      render={st => <DpGrid colLabels={BU_COLS} rowLabels={["p[j]", "r[j]"]} cells={st.items} arrows={st.arrows} top={46} />} />
  );
}

// ---- LCS-LENGTH og PRINT-LCS (lysark 420–436 og 548–556), eksempel fra lysarkene: X = klapper, Y = takpapp ----
export const LCS_CODE_S = [
  { hdr: true, t: "LCS-LENGTH(X, Y, m, n)" },
  { n: "1", ln: 1, t: "new: b[1 : m, 1 : n], c[0 : m, 0 : n]", m: "c[i, j] er lengden av LCS for prefiksene. b[i, j] husker hvilken vei vi kom." },
  { n: "2", ln: 2, t: "for i = 1 to m", m: "Første kolonne: tomt prefiks av Y." },
  { n: "3", ln: 3, t: "  c[i, 0] = 0", m: "Et tomt prefiks av Y gir lengde 0." },
  { n: "4", ln: 4, t: "for j = 0 to n", m: "Første rad: tomt prefiks av X." },
  { n: "5", ln: 5, t: "  c[0, j] = 0", m: "Et tomt prefiks av X gir lengde 0." },
  { n: "6", ln: 6, t: "for i = 1 to m", m: "Gå gjennom prefiksene av X, ett tegn om gangen." },
  { n: "7", ln: 7, t: "  for j = 1 to n", m: "For hvert prefiks av X: gå gjennom prefiksene av Y." },
  { n: "8", ln: 8, t: "    if x_i == y_j", m: "Er de to siste tegnene like?" },
  { n: "9", ln: 9, t: "      c[i, j] = c[i − 1, j − 1] + 1", m: "Ta med tegnet. Da får vi ett tegn mer enn for prefiksene før." },
  { n: "10", ln: 10, t: "      b[i, j] = ↖", m: "Vi kom fra diagonalen." },
  { n: "11", ln: 11, t: "    elseif c[i − 1, j] ≥ c[i, j − 1]", m: "Ikke like: den største av cellene over og til venstre." },
  { n: "12", ln: 12, t: "      c[i, j] = c[i − 1, j]", m: "Ta verdien fra cellen over." },
  { n: "13", ln: 13, t: "      b[i, j] = ↑", m: "Vi kom ovenfra." },
  { n: "14", ln: 14, t: "    else c[i, j] = c[i, j − 1]", m: "Ellers: ta verdien fra cellen til venstre." },
  { n: "15", ln: 15, t: "      b[i, j] = ←", m: "Vi kom fra venstre." },
  { n: "16", ln: 16, t: "return c and b", m: "Tabellene er ferdige." }
];
export const PRINT_LCS_CODE = [
  { hdr: true, t: "PRINT-LCS(b, X, i, j)" },
  { n: "1", ln: 1, t: "if i == 0 or j == 0", m: "Tomt prefiks: ingenting å skrive ut." },
  { n: "2", ln: 2, t: "  return", m: "" },
  { n: "3", ln: 3, t: "if b[i, j] == ↖", m: "Tegnet x_i er med i løsningen." },
  { n: "4", ln: 4, t: "  PRINT-LCS(b, X, i − 1, j − 1)", m: "Skriv ut løsningen for prefiksene før." },
  { n: "5", ln: 5, t: "  print x_i", m: "Skriv ut x_i etter, slik at tegnene kommer i rekkefølge." },
  { n: "6", ln: 6, t: "elseif b[i, j] == ↑", m: "Vi kom ovenfra, så x_i er ikke med." },
  { n: "7", ln: 7, t: "  PRINT-LCS(b, X, i − 1, j)", m: "" },
  { n: "8", ln: 8, t: "else PRINT-LCS(b, X, i, j − 1)", m: "Vi kom fra venstre." }
];
export const LCS_X = "klapper", LCS_Y = "takpapp";

export function lcsSteps() {
  const X = LCS_X.split(""), Y = LCS_Y.split(""), m = X.length, n = Y.length;
  const c = [], b = [];
  for (let i = 0; i <= m; i++) { c.push(new Array(n + 1).fill(null)); b.push(new Array(n + 1).fill("")); }
  const out = [];
  let cur = null, arrows = [], cmp = 0;
  const snap = (o) => {
    const items = [];
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
      let st = "idle";
      if (cur && cur[0] === i && cur[1] === j) st = "cur";
      else if (c[i][j] !== null) st = "ok";
      items.push({ id: "c" + i + "_" + j, x: j, y: i, r: i, c: j, v: c[i][j] === null ? "" : c[i][j], op: st, st, sub: b[i][j] || "" });
    }
    out.push({ items, arrows: arrows.slice(), line: o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: o.cond || "", vars: o.vars || [], counters: [["Sammenligninger", cmp]] });
  };
  snap({ line: "1", banner: `X = ${LCS_X}, Y = ${LCS_Y}`, what: "Vi lager to tabeller: c for lengder og b for hvilken vei vi kom.", vars: [["m", m], ["n", n]] });
  for (let i = 1; i <= m; i++) {
    c[i][0] = 0; cur = [i, 0];
    snap({ line: ["2", "3"], banner: `c[${i}, 0] = 0`, what: "Et tomt prefiks av Y gir lengde 0.", vars: [["i", i]] });
  }
  for (let j = 0; j <= n; j++) {
    c[0][j] = 0; cur = [0, j];
    snap({ line: ["4", "5"], banner: `c[0, ${j}] = 0`, what: "Et tomt prefiks av X gir lengde 0.", vars: [["j", j]] });
  }
  cur = null;
  for (let i = 1; i <= m; i++) {
    snap({ line: "6", banner: `i = ${i}: tegn x_${i} = ${X[i - 1]}`, what: `Vi ser på prefikset X[1…${i}].`, vars: [["i", i], ["x_i", X[i - 1]]] });
    for (let j = 1; j <= n; j++) {
      cur = [i, j];
      const eq = X[i - 1] === Y[j - 1];
      cmp++;
      if (eq) {
        c[i][j] = c[i - 1][j - 1] + 1; b[i][j] = "↖";
        arrows = [{ from: [i - 1, j - 1], to: [i, j], c: CL.ptr }];
        snap({ line: ["7", "8", "9", "10"], banner: `x_${i} = y_${j} = ${X[i - 1]}`, cond: `x_${i} == y_${j}? Ja`, what: `Tegnene er like, så c[${i}, ${j}] = c[${i - 1}, ${j - 1}] + 1 = ${c[i][j]}.`, why: "Tegnet tas med, og det gir ett tegn mer enn for prefiksene før.", vars: [["i", i], ["j", j], ["x_i", X[i - 1]], ["y_j", Y[j - 1]]], cur: [i, j] });
      } else {
        const up = c[i - 1][j], left = c[i][j - 1];
        const goUp = up >= left;
        c[i][j] = goUp ? up : left; b[i][j] = goUp ? "↑" : "←";
        arrows = [{ from: goUp ? [i - 1, j] : [i, j - 1], to: [i, j], c: CL.ptr }];
        snap({ line: goUp ? ["7", "8", "11", "12", "13"] : ["7", "8", "11", "14", "15"], banner: `x_${i} = ${X[i - 1]} og y_${j} = ${Y[j - 1]} er ulike`, cond: `c[${i - 1}, ${j}] = ${up} ≥ c[${i}, ${j - 1}] = ${left}? ${goUp ? "Ja" : "Nei"}`, what: goUp ? `Cellen over er størst, så c[${i}, ${j}] = ${c[i][j]} og b = ↑.` : `Cellen til venstre er størst, så c[${i}, ${j}] = ${c[i][j]} og b = ←.`, why: "Når tegnene er ulike, kan vi ikke ta med begge. Vi beholder det beste av å droppe x_i eller y_j.", vars: [["i", i], ["j", j], ["x_i", X[i - 1]], ["y_j", Y[j - 1]]], cur: [i, j] });
      }
      arrows = [];
    }
    cur = null;
  }
  cur = null;
  snap({ line: "16", banner: `c[${m}, ${n}] = ${c[m][n]}`, what: `Lengden på den lengste felles delsekvensen er ${c[m][n]}.`, vars: [["m", m], ["n", n]] });
  return { out, c, b, m, n, X, Y };
}
const LCS_BUILT = lcsSteps();
export const LCS_STEPS = LCS_BUILT.out;
export const LCS_C = LCS_BUILT.c, LCS_B = LCS_BUILT.b;

// PRINT-LCS: spor tilbake fra c[m, n] og skriv ut tegnene. Hvert kall er ett steg.
export function printLcsSteps() {
  const { c, b, m, n, X } = LCS_BUILT;
  const out = [];
  const printed = [];
  let cur = null;
  const snap = (o) => {
    const items = [];
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
      let st = "idle";
      if (cur && cur[0] === i && cur[1] === j) st = "cur";
      else if (i >= 1 && j >= 1 && b[i][j] !== "") st = "ok";
      items.push({ id: "c" + i + "_" + j, x: j, y: i, r: i, c: j, v: c[i][j] === null ? "" : c[i][j], op: st, st, sub: i >= 1 && j >= 1 ? b[i][j] : "" });
    }
    out.push({ items, arrows: [], line: o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: o.cond || "", vars: o.vars || [], counters: [["Skrevet ut", printed.join("") || "–"]] });
  };
  const rec = (i, j) => {
    cur = [i, j];
    if (i === 0 || j === 0) {
      snap({ line: ["1", "2"], banner: `i = ${i}, j = ${j}: tomt prefiks`, cond: "i == 0 eller j == 0? Ja", what: "Det er ingenting å skrive ut her.", vars: [["i", i], ["j", j]] });
      return;
    }
    const arrow = b[i][j];
    if (arrow === "↖") {
      snap({ line: "3", banner: `b[${i}, ${j}] = ↖`, cond: "b[i, j] == ↖? Ja", what: `x_${i} = ${X[i - 1]} er med i løsningen.`, vars: [["i", i], ["j", j]] });
      rec(i - 1, j - 1);
      printed.push(X[i - 1]);
      snap({ line: "5", banner: `print x_${i} = ${X[i - 1]}`, what: "Tegnet skrives ut nå, etter tegnene før det.", vars: [["i", i], ["j", j]] });
    } else if (arrow === "↑") {
      snap({ line: ["3", "6"], banner: `b[${i}, ${j}] = ↑`, cond: "b[i, j] == ↑? Ja", what: `Vi går opp, og x_${i} er ikke med.`, vars: [["i", i], ["j", j]] });
      rec(i - 1, j);
    } else {
      snap({ line: ["3", "6", "8"], banner: `b[${i}, ${j}] = ←`, cond: "b[i, j] == ↑? Nei", what: "Vi går til venstre, og y_j er ikke med.", vars: [["i", i], ["j", j]] });
      rec(i, j - 1);
    }
  };
  rec(m, n);
  cur = null;
  snap({ line: null, banner: `Ferdig: LCS = ${printed.join("")}`, what: "Alle kall er ferdige. Tegnene er skrevet ut i rekkefølge.", vars: [] });
  return out;
}
export const PRINT_LCS_STEPS = printLcsSteps();

export function SimLCSLength() {
  const cols = ["0", ...LCS_Y.split("").map((ch, k) => (k + 1) + "·" + ch)];
  const rows = ["0", ...LCS_X.split("").map((ch, k) => (k + 1) + "·" + ch)];
  return (
    <AlgoPlayer fit title={`LCS-LENGTH: X = ${LCS_X}, Y = ${LCS_Y}`} steps={LCS_STEPS} codeLines={LCS_CODE_S} legend={DP_LEG}
      intro={"Tabellen fylles én celle om gangen. Hver celle c[i, j] er lengden av LCS for prefiksene X[1…i] og Y[1…j], og pilen b[i, j] viser hvilken celle verdien kom fra."}
      varNotes={[["i, j", "rad i (tegn i X) og kolonne j (tegn i Y)"], ["c[i,j]", "lengden av LCS for prefiksene"], ["b[i,j]", "pilen som viser hvilken celle verdien kom fra"]]}
      render={st => <DpGrid colLabels={cols} rowLabels={rows} cells={st.items} arrows={st.arrows} />} />
  );
}

export function SimPrintLCS() {
  const cols = ["0", ...LCS_Y.split("").map((ch, k) => (k + 1) + "·" + ch)];
  const rows = ["0", ...LCS_X.split("").map((ch, k) => (k + 1) + "·" + ch)];
  return (
    <AlgoPlayer fit title="PRINT-LCS: henter ut selve delsekvensen" steps={PRINT_LCS_STEPS} codeLines={PRINT_LCS_CODE} legend={DP_LEG}
      intro={"Vi starter nederst til høyre og følger pilene b. Diagonal pil betyr at tegnet er med. Opp og venstre betyr at tegnet ble droppet."}
      varNotes={[["i, j", "hvor vi er nå i tabellen"], ["b[i,j]", "pilen i cellen"]]}
      render={st => <DpGrid colLabels={cols} rowLabels={rows} cells={st.items} arrows={st.arrows} />} />
  );
}

// ---- 0-1 ryggsekk, KNAPSACK′ (lysark 636–644), eksempel fra lysark 644: w = 1,2,1,3,1,2, v = 6,5,2,1,3,4, W = 5 ----
export const KN_CODE_S = [
  { hdr: true, t: "KNAPSACK′(n, W)" },
  { n: "1", ln: 1, t: "let K[0 : n, 0 : W] be a new array", m: "K[i, j] er beste verdi med de første i gjenstandene og kapasitet j." },
  { n: "2", ln: 2, t: "for j = 0 to W", m: "Tom rad: ingen gjenstander gir verdi 0." },
  { n: "3", ln: 3, t: "  K[0, j] = 0", m: "" },
  { n: "4", ln: 4, t: "for i = 1 to n", m: "Gå gjennom gjenstandene én om gangen." },
  { n: "5", ln: 5, t: "  for j = 0 to W", m: "For hver kapasitet j." },
  { n: "6", ln: 6, t: "    x = K[i − 1, j]", m: "x: verdien uten gjenstand i." },
  { n: "7", ln: 7, t: "    if j < w_i", m: "Gjenstand i får ikke plass." },
  { n: "8", ln: 8, t: "      K[i, j] = x", m: "Da er verdien den samme som uten gjenstand i." },
  { n: "9", ln: 9, t: "    else y = K[i − 1, j − w_i] + v_i", m: "y: ta gjenstand i, og fyll resten med de første i − 1 gjenstandene." },
  { n: "10", ln: 10, t: "      K[i, j] = max(x, y)", m: "Det beste av å ta med og la være." },
  { n: "11", ln: 11, t: "return K[n, W]", m: "Svaret er verdien med alle gjenstander og full kapasitet." }
];
export const KN_W = [1, 2, 1, 3, 1, 2], KN_V = [6, 5, 2, 1, 3, 4], KN_CAP = 5;
export const KN_COLS = Array.from({ length: KN_CAP + 1 }, (_, j) => String(j));

export function knSteps() {
  const n = KN_W.length, W = KN_CAP, out = [];
  const K = [];
  for (let i = 0; i <= n; i++) K.push(new Array(W + 1).fill(null));
  let cur = null, arrows = [], cmp = 0;
  const rowName = i => (i === 0 ? "0 (ingen)" : i + " (w=" + KN_W[i - 1] + ", v=" + KN_V[i - 1] + ")");
  const snap = (o) => {
    const items = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= W; j++) {
      let st = "idle";
      if (cur && cur[0] === i && cur[1] === j) st = "cur";
      else if (K[i][j] !== null) st = "ok";
      items.push({ id: "k" + i + "_" + j, x: j, y: i, r: i, c: j, v: K[i][j] === null ? "" : K[i][j], op: st, st });
    }
    out.push({ items, arrows: arrows.slice(), line: o.line, banner: o.banner, what: o.what || "", why: o.why || "", cond: o.cond || "", vars: o.vars || [], counters: [["Sammenligninger", cmp]] });
  };
  const rowLabels = Array.from({ length: n + 1 }, (_, i) => rowName(i));
  snap({ line: "1", banner: "Vi lager en tabell med n + 1 rader og W + 1 kolonner", what: "Radene er gjenstandene, og kolonnene er kapasiteter.", vars: [["n", n], ["W", W]] });
  for (let j = 0; j <= W; j++) {
    K[0][j] = 0; cur = [0, j];
    snap({ line: ["2", "3"], banner: `K[0, ${j}] = 0`, what: "Uten gjenstander er verdien 0.", vars: [["j", j]] });
  }
  cur = null;
  for (let i = 1; i <= n; i++) {
    snap({ line: "4", banner: `i = ${i}: gjenstand ${i} (w = ${KN_W[i - 1]}, v = ${KN_V[i - 1]})`, what: `Vi ser på gjenstand ${i} og de ${i - 1} før den.`, vars: [["i", i], ["w_i", KN_W[i - 1]], ["v_i", KN_V[i - 1]]] });
    for (let j = 0; j <= W; j++) {
      cur = [i, j];
      const x = K[i - 1][j];
      if (j < KN_W[i - 1]) {
        K[i][j] = x; arrows = [{ from: [i - 1, j], to: [i, j], c: CL.cmp }];
        snap({ line: ["5", "6", "7", "8"], banner: `K[${i}, ${j}] = K[${i - 1}, ${j}] = ${x}`, cond: `${j} < w_${i} = ${KN_W[i - 1]}? Ja`, what: "Gjenstanden får ikke plass, så verdien er den samme som over.", vars: [["i", i], ["j", j], ["x", x]] });
      } else {
        const y = K[i - 1][j - KN_W[i - 1]] + KN_V[i - 1];
        cmp++;
        const mx = Math.max(x, y);
        K[i][j] = mx;
        arrows = [{ from: [i - 1, j], to: [i, j], c: CL.cmp }, { from: [i - 1, j - KN_W[i - 1]], to: [i, j], c: CL.ptr }];
        snap({ line: ["5", "6", "7", "9", "10"], banner: `K[${i}, ${j}] = max(${x}, ${y}) = ${mx}`, cond: `${j} < w_${i}? Nei`, what: `x = K[${i - 1}, ${j}] = ${x}. y = K[${i - 1}, ${j - KN_W[i - 1]}] + v_${i} = ${y}.`, why: y > x ? "Det er bedre å ta med gjenstanden." : "Det er ikke bedre å ta med gjenstanden her.", vars: [["i", i], ["j", j], ["x", x], ["y", y]] });
      }
      arrows = [];
    }
    cur = null;
  }
  cur = null;
  snap({ line: "11", banner: `K[${n}, ${W}] = ${K[n][W]}`, what: `Største verdi med alle gjenstander og kapasitet ${W} er ${K[n][W]}.`, vars: [["n", n], ["W", W]] });
  return { out, rowLabels };
}
const KN_BUILT = knSteps();
export const KN_STEPS = KN_BUILT.out;
export const KN_ROWS = KN_BUILT.rowLabels;

export function SimKnapsackBU() {
  return (
    <AlgoPlayer fit title={`0-1 ryggsekk: vekter ⟨${KN_W.join(", ")}⟩, verdier ⟨${KN_V.join(", ")}⟩, W = ${KN_CAP}`} steps={KN_STEPS} codeLines={KN_CODE_S} legend={DP_LEG}
      intro={"Vi fyller K rad for rad. Hver celle K[i, j] er den største verdien vi kan få med de i første gjenstandene og kapasitet j."}
      varNotes={[["i", "gjenstanden vi ser på nå"], ["j", "kapasiteten i kolonnen"], ["x", "verdien uten gjenstand i"], ["y", "verdien med gjenstand i"]]}
      render={st => <DpGrid colLabels={KN_COLS} rowLabels={KN_ROWS} cells={st.items} arrows={st.arrows} />} />
  );
}
