// Migrert fra TDT4120-artifacten (19-lec6-kompakte-dp.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { AlgoPlayer } from "../shared/felles-simuleringer-clrs";
import { DP_LEG, DpGrid, LCS_CODE, RC_CODE } from "./lec6-dp-simuleringer";
import { cv } from "../forelesning-08/lec8-tegning";
import { CL } from "../shared/felles-algoritmefigurer";

// ---------- Forelesning 6, kompakte DP-simuleringer (ett handlingssteg per celle) ----------
// Mellomtrinn (sammenligninger) ligger i stegene for kodelinjevisningen, men endrer ikke figuren,
// så de blir ikke egne handlinger i visningen "Handlinger". Hver celle får ett steg med hele beregningen.

// Stavkapping: lysarkets priser, n = 8.
export const RC2_P = [1, 5, 8, 9, 10, 17, 17, 20];
export const RC2_N = RC2_P.length;
export const RC2_COLS = Array.from({ length: RC2_N + 1 }, (_, j) => String(j));
export function rcV2Steps() {
  const n = RC2_N, p = [0, ...RC2_P];
  const r = [0], s = [0], out = [];
  let done = 0, cur = null, qv = -Infinity, curS = null, rec = null, cmp = 0;
  const qTxt = () => (qv === -Infinity ? "−∞" : qv);
  const snap = o => {
    const items = [];
    for (let j = 0; j <= n; j++) {
      let st = "idle", v = "";
      if (j === cur) { st = "cur"; v = qTxt(); }
      else if (j <= done) { st = "ok"; v = r[j]; }
      if (j === rec) { st = "piv"; v = r[j]; }
      items.push({ id: "r" + j, x: j, y: 0, r: 0, c: j, v, op: st, st });
      let ss = "idle", sv = "";
      if (j >= 1 && j <= done) { ss = "ok"; sv = s[j]; }
      if (j === cur && curS !== null) { ss = "ptr"; sv = curS; }
      if (j === rec) { ss = "piv"; sv = s[j]; }
      items.push({ id: "s" + j, x: j, y: 1, r: 1, c: j, v: sv, op: ss, st: ss });
      items.push({ id: "p" + j, x: j, y: 2, r: 2, c: j, v: j >= 1 ? p[j] : "", op: "idle", st: "idle" });
    }
    out.push(Object.assign({ items, arrows: [], vars: [], counters: [["Sammenligninger", cmp]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  snap({ banner: "Vi fyller r[1…n] fra venstre. r[0] = 0 er gitt.", what: "Hver celle bruker bare celler til venstre for seg, og de er allerede ferdige.", why: "Slik løser vi hver delinstans bare én gang.", vars: [["n", n, "v-n"]] });
  for (let j = 1; j <= n; j++) {
    cur = j; qv = -Infinity; curS = null;
    snap({ line: "3", banner: `j = ${j}: beregner r[${j}]`, what: `Vi finner beste pris for en stav av lengde ${j}.`, why: "Alle kortere staver er allerede løst og lagret i r.", vars: [["j", j, "v-n"]] });
    const vals = [];
    for (let i = 1; i <= j; i++) {
      const cand = p[i] + r[j - i];
      vals.push(cand);
      cmp++;
      const better = cand > qv;
      if (better) { qv = cand; curS = i; }
      snap({ line: "6", banner: `i = ${i}: p[${i}] + r[${j - i}] = ${p[i]} + ${r[j - i]} = ${cand}`, what: better ? `Ny beste pris for lengde ${j}: ${cand}.` : `${cand} er ikke bedre enn ${qv}, så vi beholder ${qv}.`, why: `Første bit har lengde ${i}, og resten ${j} − ${i} = ${j - i} er allerede løst.`, vars: [["j", j, "v-n"], ["i", i, "v-n"], ["q", qTxt(), "v-n"]] });
    }
    r[j] = qv; s[j] = curS; done = j; cur = null;
    snap({ line: "9", banner: `r[${j}] = ${qv}`, cond: `Kandidatene er ${vals.join(", ")}. Største er ${qv}, med første bit ${curS}.`, what: `r[${j}] = ${qv} og s[${j}] = ${curS} er nå ferdige.`, why: `Den beste løsningen for lengde ${j} starter med en bit på ${curS}.`, vars: [["j", j, "v-n"], ["r[j]", qv, "v-n"], ["s[j]", curS, "v-n"]] });
  }
  let nn = n; const pieces = [];
  snap({ banner: `Tabellene er ferdige: r[${n}] = ${r[n]}`, what: "Nå henter vi ut kuttingen. Vi følger s-verdiene baklengs fra n.", why: "s[n] forteller hvor stor første bit er.", vars: [["n", n, "v-n"]] });
  while (nn > 0) {
    rec = nn;
    snap({ line: "P3", banner: `s[${nn}] = ${s[nn]}: første bit er ${s[nn]}`, what: `Gjenstår ${nn}. Første bit har lengde ${s[nn]}, og prisen er p[${s[nn]}] = ${p[s[nn]]}.`, why: `Resten ${nn} − ${s[nn]} = ${nn - s[nn]} løses på samme måte.`, vars: [["n", nn, "v-n"], ["biter", pieces.join(", ") || "–", "v-n"]] });
    pieces.push(s[nn]);
    nn -= s[nn];
    rec = nn > 0 ? nn : null;
  }
  rec = null;
  snap({ banner: `Biter: ${pieces.join(", ")}`, what: `Summen av bitene er ${n}, og verdien er r[${n}] = ${r[n]}.`, why: `Verdien: ${pieces.map(b => p[b]).join(" + ")} = ${r[n]}.`, vars: [["biter", pieces.join(", "), "v-n"]] });
  return out;
}
export const RC2_STEPS = rcV2Steps();

export function SimRodCutV2() {
  return (
    <AlgoPlayer fit title={`Stavkapping: n = ${RC2_N}, priser p = ⟨${RC2_P.join(", ")}⟩`} steps={RC2_STEPS} codeLines={RC_CODE} legend={DP_LEG}
      intro={"Stavkapping: en stav på n enheter kuttes i biter med heltallslengde. Hver bit gir en pris p[i]. r[j] er beste pris for en stav av lengde j. Hver celle får ett steg med hele beregningen."}
      varNotes={[["j", "lengden vi løser for nå"], ["i", "lengden på første bit vi prøver"], ["q", "beste pris funnet så langt for lengde j"], ["r[j]", "beste pris for en stav av lengde j"], ["s[j]", "lengden på første bit i den beste løsningen for j"], ["p[i]", "prisen for en bit av lengde i"]]}
      render={st => <DpGrid colLabels={RC2_COLS} rowLabels={["r[j]", "s[j]", "p[j]"]} cells={st.items} arrows={st.arrows} top={46} />} />
  );
}

// LCS: lite eksempel, X = ABCB og Y = BDCB (4 × 4 celler). Svaret er BCB, lengde 3.
export const LCS2_X = "ABCB", LCS2_Y = "BDCB";
export function lcsV2Steps() {
  const X = LCS2_X.split(""), Y = LCS2_Y.split(""), m = X.length, nY = Y.length;
  const cv = [], bv = [];
  for (let i = 0; i <= m; i++) { cv.push(new Array(nY + 1).fill(null)); bv.push(new Array(nY + 1).fill("")); }
  const out = [];
  let cur = null, arr = [], path = [], cmp = 0;
  const has = (list, i, j) => list.some(q => q[0] === i && q[1] === j);
  const snap = o => {
    const items = [];
    for (let i = 0; i <= m; i++) for (let j = 0; j <= nY; j++) {
      let s = "idle";
      if (cur && cur[0] === i && cur[1] === j) s = "cur";
      else if (has(path, i, j)) s = "piv";
      else if (cv[i][j] !== null) s = "ok";
      items.push({ id: "c" + i + "_" + j, x: j, y: i, r: i, c: j, v: cv[i][j] === null ? "" : cv[i][j], op: s, st: s, sub: bv[i][j] || "" });
    }
    out.push(Object.assign({ items, arrows: arr.slice(), vars: [], counters: [["Sammenligninger", cmp]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  for (let i = 0; i <= m; i++) cv[i][0] = 0;
  for (let j = 0; j <= nY; j++) cv[0][j] = 0;
  snap({ banner: "Første rad og første kolonne er 0: tomme prefikser har LCS-lengde 0.", what: `Vi fyller tabellen for X = ${LCS2_X} og Y = ${LCS2_Y}, én celle om gangen.`, why: "Hver celle bruker bare celler til venstre, over og diagonalt, og de er allerede ferdige." });
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= nY; j++) {
      const eq = X[i - 1] === Y[j - 1];
      cur = [i, j]; arr = [];
      snap({ line: "9", banner: `c[${i},${j}]: sammenlign ${X[i - 1]} og ${Y[j - 1]}`, what: `x${i} = ${X[i - 1]} og y${j} = ${Y[j - 1]}. Prefiksene er X[1…${i}] = ${LCS2_X.slice(0, i)} og Y[1…${j}] = ${LCS2_Y.slice(0, j)}.`, why: eq ? "De to siste tegnene er like." : "De to siste tegnene er ulike.", vars: [["i", i, "v-n"], ["j", j, "v-n"]] });
      cmp++;
      if (eq) {
        const d = cv[i - 1][j - 1] + 1;
        cv[i][j] = d; bv[i][j] = "↖"; cur = null;
        arr = [{ from: [i - 1, j - 1], to: [i, j], c: CL.ptr }];
        snap({ line: "11", banner: `c[${i},${j}] = c[${i - 1},${j - 1}] + 1 = ${cv[i - 1][j - 1]} + 1 = ${d}`, cond: `${X[i - 1]} = ${Y[j - 1]}, så tegnet tas med. Pilen peker på c[${i - 1},${j - 1}].`, what: `Tegnet ${X[i - 1]} er med i løsningen.`, why: "Diagonalen gir ett tegn mer enn prefiksene før.", vars: [["i", i, "v-n"], ["j", j, "v-n"]] });
      } else {
        const up = cv[i - 1][j], left = cv[i][j - 1];
        const v = Math.max(up, left), dir = up >= left ? "↑" : "←";
        cv[i][j] = v; bv[i][j] = dir; cur = null;
        arr = [{ from: dir === "↑" ? [i - 1, j] : [i, j - 1], to: [i, j], c: CL.ptr }];
        snap({ line: dir === "↑" ? "14" : "16", banner: `c[${i},${j}] = max(${up}, ${left}) = ${v}`, cond: `c[${i - 1},${j}] = ${up} og c[${i},${j - 1}] = ${left}. Vi tar den største.`, what: dir === "↑" ? `${X[i - 1]} og ${Y[j - 1]} er ulike, så vi tar verdien fra cellen over.` : `${X[i - 1]} og ${Y[j - 1]} er ulike, så vi tar verdien fra cellen til venstre.`, why: "Ett av de to tegnene droppes.", vars: [["i", i, "v-n"], ["j", j, "v-n"]] });
      }
    }
  }
  // Hent ut løsningen: følg pilene baklengs fra c[m,n].
  arr = []; cur = null; path = [];
  let pi = m, pj = nY; const found = [];
  snap({ banner: `Løsningen: følg pilene fra c[${m},${nY}] = ${cv[m][nY]}`, what: "Vi starter nederst til høyre. En diagonal pil betyr at tegnet er med.", why: "De andre pilene peker til cellen vi må gå videre til.", vars: [["c", cv[m][nY], "v-n"]] });
  while (pi > 0 && pj > 0) {
    const mv = bv[pi][pj];
    path.push([pi, pj]);
    const from = [pi, pj];
    if (mv === "↖") found.push(X[pi - 1]);
    const to = mv === "↖" ? [pi - 1, pj - 1] : (mv === "↑" ? [pi - 1, pj] : [pi, pj - 1]);
    arr = [{ from, to, c: CL.piv }];
    snap({ banner: `b[${pi},${pj}] = ${mv}`, cond: mv === "↖" ? `Diagonal: ${X[pi - 1]} er med.` : `${mv}: ${X[pi - 1]} er ikke med, og vi går ${mv === "↑" ? "opp" : "til venstre"}.`, what: mv === "↖" ? `Tegnet ${X[pi - 1]} legges til. Vi går til cellen diagonalt til venstre.` : `Vi går til cellen ${mv === "↑" ? "over" : "til venstre"}.`, why: `Funnet så langt (baklengs): ${found.join("")}`, vars: [["i", pi, "v-n"], ["j", pj, "v-n"], ["tegn", found.slice().reverse().join(""), "v-n"]] });
    pi = to[0]; pj = to[1];
  }
  arr = []; cur = null;
  const lcs = found.slice().reverse().join("");
  snap({ banner: `LCS = ${lcs}, lengde ${lcs.length}`, what: `Den lengste felles delsekvensen er ${lcs}, med ${lcs.length} tegn.`, why: `c[${m},${nY}] = ${cv[m][nY]} stemmer med lengden.`, vars: [["LCS", lcs, "v-n"]] });
  return out;
}
export const LCS2_STEPS = lcsV2Steps();

export function SimLCSV2() {
  const X = LCS2_X.split(""), Y = LCS2_Y.split("");
  const cols = ["0", ...Y.map((ch, k) => (k + 1) + "·" + ch)];
  const rows = ["0", ...X.map((ch, k) => (k + 1) + "·" + ch)];
  return (
    <AlgoPlayer fit title={`LCS: X = ${LCS2_X}, Y = ${LCS2_Y}`} steps={LCS2_STEPS} codeLines={LCS_CODE} legend={DP_LEG}
      intro={"Lengste felles delsekvens: en følge som finnes i begge ordene, i samme rekkefølge, men ikke nødvendigvis sammenhengende. Hver celle c[i, j] får ett steg med hele beregningen."}
      varNotes={[["i, j", "rad i (tegn i X) og kolonne j (tegn i Y)"], ["c[i,j]", "lengden av LCS for prefiksene X[1…i] og Y[1…j]"], ["b[i,j]", "pilen som viser hvilken celle verdien kom fra"], ["x_i, y_j", "tegn nummer i i X, og tegn nummer j i Y"]]}
      render={st => <DpGrid colLabels={cols} rowLabels={rows} cells={st.items} arrows={st.arrows} />} />
  );
}

// Ryggsekk: lite eksempel fra forelesningsteksten, vekter 2 og 3, verdier 3 og 4, W = 4.
// Samme figur for 0-1-ryggsekk og ubegrenset ryggsekk (Knapsack′). Bare rekurrensen og hentingen skiller dem.
export const KN2_W = [2, 3], KN2_V = [3, 4], KN2_CAP = 4;
export const KN2_COLS = Array.from({ length: KN2_CAP + 1 }, (_, j) => String(j));
export const KN2_ROWS = ["0 (ingen)"].concat(KN2_W.map((w, k) => (k + 1) + " (w=" + w + ", v=" + KN2_V[k] + ")"));
export const KN2_CODE_BIN = [
  { hdr: true, t: "0-1-RYGGSEKK(w, v, n, W)" },
  { n: "1", ln: 1, t: "for j = 0 to W: K[0, j] = 0", m: "Uten gjenstander er verdien 0." },
  { n: "2", ln: 2, t: "for i = 1 to n", m: "Gå gjennom gjenstandene, én om gangen." },
  { n: "3", ln: 3, t: "  for j = 0 to W", m: "For hver kapasitet j." },
  { n: "4", ln: 4, t: "    if j < w_i: K[i, j] = K[i−1, j]", m: "Gjenstand i får ikke plass, så verdien er den samme som over." },
  { n: "5", ln: 5, t: "    else K[i,j] = max(K[i-1,j], K[i-1,j-w_i]+v_i)", m: "Enten lar vi gjenstand i ligge, eller vi tar den og fyller resten med rad i − 1." },
  { n: "6", ln: 6, t: "Hent ut: hvis K[i, j] ≠ K[i−1, j]", m: "Gjenstand i er med. Gå videre til (i − 1, j − w_i). Start baklengs fra K[n, W]." }
];
export const KN2_CODE_UNB = [
  { hdr: true, t: "UBEGRENSET-RYGGSEKK(w, v, n, W)" },
  { n: "1", ln: 1, t: "for j = 0 to W: K[0, j] = 0", m: "Uten gjenstander er verdien 0." },
  { n: "2", ln: 2, t: "for i = 1 to n", m: "Gå gjennom gjenstandene, én om gangen." },
  { n: "3", ln: 3, t: "  for j = 0 to W", m: "For hver kapasitet j." },
  { n: "4", ln: 4, t: "    if j < w_i: K[i, j] = K[i−1, j]", m: "Gjenstand i får ikke plass, så verdien er den samme som over." },
  { n: "5", ln: 5, t: "    else K[i, j] = max(K[i−1, j], K[i, j − w_i] + v_i)", m: "Samme rad: gjenstand i kan tas én gang til." },
  { n: "6", ln: 6, t: "Hent ut: hvis K[i, j] ≠ K[i−1, j]", m: "Gjenstand i er med. Gå til (i, j − w_i), fordi den kan tas igjen." }
];
export function knV2Steps(unb) {
  const n = KN2_W.length, W = KN2_CAP;
  const K = [];
  for (let i = 0; i <= n; i++) K.push(new Array(W + 1).fill(null));
  const out = [];
  let cur = null, arr = [], path = [];
  const snap = o => {
    const items = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= W; j++) {
      let s = "idle";
      if (cur && cur[0] === i && cur[1] === j) s = "cur";
      else if (path.some(q => q[0] === i && q[1] === j)) s = "piv";
      else if (K[i][j] !== null) s = "ok";
      items.push({ id: "k" + i + "_" + j, x: j, y: i, r: i, c: j, v: K[i][j] === null ? "" : K[i][j], op: s, st: s, sub: "" });
    }
    out.push(Object.assign({ items, arrows: arr.slice(), vars: [], counters: [], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  for (let j = 0; j <= W; j++) K[0][j] = 0;
  snap({ line: "1", banner: "Tom rad: K[0, j] = 0 for alle kapasiteter j.", what: "Med 0 gjenstander kan vi ikke få noen verdi.", why: unb ? "Ubegrenset: hver gjenstand kan tas flere ganger." : "0-1: hver gjenstand kan tas høyst én gang." });
  for (let i = 1; i <= n; i++) {
    const w = KN2_W[i - 1], v = KN2_V[i - 1];
    for (let j = 0; j <= W; j++) {
      cur = [i, j]; arr = [];
      snap({ line: "3", banner: `K[${i},${j}]: gjenstand ${i} har vekt ${w}, kapasitet ${j}`, what: j < w ? `Gjenstand ${i} er tyngre enn ${j}, så den får ikke plass.` : `Gjenstand ${i} får plass. Vi må sammenligne to valg.`, why: `Vi bruker bare celler som allerede er ferdige: raden over og til venstre.`, vars: [["i", i, "v-n"], ["j", j, "v-n"], ["w_i", w, "v-n"], ["v_i", v, "v-n"]] });
      if (j < w) {
        const x = K[i - 1][j];
        K[i][j] = x; cur = null;
        arr = [{ from: [i - 1, j], to: [i, j], c: CL.ptr }];
        snap({ line: "4", banner: `K[${i},${j}] = K[${i - 1},${j}] = ${x}`, cond: `${j} < ${w}, så gjenstand ${i} får ikke plass.`, what: "Vi tar verdien fra raden over.", why: "Gjenstanden kan ikke være med i denne kapasiteten.", vars: [["i", i, "v-n"], ["j", j, "v-n"]] });
      } else {
        const x = K[i - 1][j];
        const src = unb ? K[i][j - w] : K[i - 1][j - w];
        const y = src + v;
        const best = Math.max(x, y);
        K[i][j] = best; cur = null;
        arr = [{ from: [i - 1, j], to: [i, j], c: CL.cmp }, { from: [unb ? i : i - 1, j - w], to: [i, j], c: CL.ptr }];
        snap({ line: "5", banner: `K[${i},${j}] = max(${x}, ${src} + ${v}) = max(${x}, ${y}) = ${best}`, cond: `Uten gjenstand ${i}: ${x}. Med gjenstand ${i}: ${unb ? "K[" + i + "," + (j - w) + "]" : "K[" + (i - 1) + "," + (j - w) + "]"} + ${v} = ${y}.`, what: best === y ? `Det er bedre å ta gjenstand ${i}.` : `Det er bedre å la gjenstand ${i} ligge.`, why: unb ? "Ubegrenset: vi kan bruke samme rad, så gjenstanden kan tas flere ganger." : "0-1: vi bruker raden over, så gjenstanden bare tas én gang.", vars: [["i", i, "v-n"], ["j", j, "v-n"], ["K[i,j]", best, "v-n"]] });
      }
    }
  }
  // Hent ut gjenstandene: gå baklengs fra K[n, W].
  let i = n, j = W; const taken = [];
  arr = []; cur = null; path = [[i, j]];
  snap({ line: "6", banner: `Hent ut: start i K[${n},${W}] = ${K[n][W]}`, what: "Hvis verdien er forskjellig fra raden over, er gjenstanden med.", why: "Ellers går vi rett opp." });
  while (i > 0) {
    const w = KN2_W[i - 1];
    const takeIt = j >= w && K[i][j] !== K[i - 1][j];
    if (takeIt) {
      taken.push(i);
      const to = [unb ? i : i - 1, j - w];
      arr = [{ from: [i, j], to, c: CL.piv }];
      path.push(to);
      snap({ line: "6", banner: `K[${i},${j}] = ${K[i][j]} ≠ K[${i - 1},${j}] = ${K[i - 1][j]}: gjenstand ${i} er med`, what: `Vi går til (${to[0]}, ${to[1]}), og trekker fra vekt ${w}.`, why: unb ? "Ubegrenset: vi blir på samme rad, fordi gjenstanden kan tas igjen." : "0-1: vi går til raden over, fordi gjenstanden bare kan tas én gang." });
      j -= w; if (!unb) i -= 1;
    } else {
      arr = [{ from: [i, j], to: [i - 1, j], c: CL.cmp }];
      path.push([i - 1, j]);
      snap({ line: "6", banner: `K[${i},${j}] = K[${i - 1},${j}] = ${K[i][j]}: gjenstand ${i} er ikke med`, what: "Verdien er den samme som raden over, så vi går opp.", why: "Gjenstanden trengs ikke for å få denne verdien." });
      i -= 1;
    }
  }
  arr = []; cur = null;
  const sumW = taken.reduce((a, g) => a + KN2_W[g - 1], 0);
  const desc = taken.slice().reverse().map(g => "gjenstand " + g).join(", ");
  snap({ line: "6", banner: `Valgt: ${desc}, vekt ${sumW}, verdi ${K[n][W]}`, what: `Vi fikk verdi ${K[n][W]} med total vekt ${sumW} av kapasiteten ${W}.`, why: unb ? "Samme gjenstand kan være valgt flere ganger." : "Hver gjenstand er valgt høyst én gang." });
  return out;
}
export const KN2_BIN_STEPS = knV2Steps(false);
export const KN2_UNB_STEPS = knV2Steps(true);

export function SimKnapsackV2() {
  return (
    <AlgoPlayer fit title={`0-1 ryggsekk: vekter ⟨${KN2_W.join(", ")}⟩, verdier ⟨${KN2_V.join(", ")}⟩, W = ${KN2_CAP}`} steps={KN2_BIN_STEPS} codeLines={KN2_CODE_BIN} legend={DP_LEG}
      render={st => <DpGrid colLabels={KN2_COLS} rowLabels={KN2_ROWS} cells={st.items} arrows={st.arrows} />} />
  );
}
export function SimKnapsackUnbV2() {
  return (
    <AlgoPlayer fit title={`Ubegrenset ryggsekk: vekter ⟨${KN2_W.join(", ")}⟩, verdier ⟨${KN2_V.join(", ")}⟩, W = ${KN2_CAP}`} steps={KN2_UNB_STEPS} codeLines={KN2_CODE_UNB} legend={DP_LEG}
      render={st => <DpGrid colLabels={KN2_COLS} rowLabels={KN2_ROWS} cells={st.items} arrows={st.arrows} />} />
  );
}

