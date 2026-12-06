// @ts-nocheck
// Forelesning 6: LCS (lengste felles delsekvens) med X = ABCB og Y = BDCAB. Svaret er BCB, med lengde 3.
// Pseudokoden er CLRS 14.4 (LCS-LENGTH og PRINT-LCS), med linjenumrene som i lysarkene.
// To simuleringer: LCS-LENGTH fyller ut hele tabellen c og pilene b, og PRINT-LCS følger pilene tilbake.
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6 } from "./lec6-farger";
import { DpGrid } from "./lec6-figurer";

export const X = "ABCB".split("");
export const Y = "BDCAB".split("");
const M = X.length, NN = Y.length;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

export const LCS_CODE = [
  { hdr: true, t: "LCS-LENGTH(X, Y, m, n)" },
  { n: "1", ln: 1, t: "new: b[1 : m, 1 : n], c[0 : m, 0 : n]" },
  { n: "2", ln: 2, t: "for i = 1 to m" },
  { n: "3", ln: 3, t: "  c[i, 0] = 0" },
  { n: "4", ln: 4, t: "for j = 0 to n" },
  { n: "5", ln: 5, t: "  c[0, j] = 0" },
  { n: "6", ln: 6, t: "for i = 1 to m" },
  { n: "7", ln: 7, t: "  for j = 1 to n" },
  { n: "8", ln: 8, t: "    if x_i == y_j" },
  { n: "9", ln: 9, t: "      c[i, j] = c[i−1, j−1] + 1" },
  { n: "10", ln: 10, t: "      b[i, j] = ↖" },
  { n: "11", ln: 11, t: "    elseif c[i−1, j] > c[i, j−1]" },
  { n: "12", ln: 12, t: "      c[i, j] = c[i−1, j]" },
  { n: "13", ln: 13, t: "      b[i, j] = ↑" },
  { n: "14", ln: 14, t: "    else c[i, j] = c[i, j−1]" },
  { n: "15", ln: 15, t: "      b[i, j] = ←" },
  { n: "16", ln: 16, t: "return c and b" }
];

export const LCS_PRINT_CODE = [
  { hdr: true, t: "PRINT-LCS(b, X, i, j)" },
  { n: "p1", ln: 1, t: "if i == 0 or j == 0" },
  { n: "p2", ln: 2, t: "  return" },
  { n: "p3", ln: 3, t: "if b[i, j] == ↖" },
  { n: "p4", ln: 4, t: "  PRINT-LCS(b, X, i−1, j−1)" },
  { n: "p5", ln: 5, t: "  print x_i" },
  { n: "p6", ln: 6, t: "elseif b[i, j] == ↑" },
  { n: "p7", ln: 7, t: "  PRINT-LCS(b, X, i−1, j)" },
  { n: "p8", ln: 8, t: "else PRINT-LCS(b, X, i, j−1)" }
];

export const LCS_DESC = {
  i: "rad: prefiks X[1..i]",
  j: "kolonne: prefiks Y[1..j]",
  c: "lengden av LCS for X[1..i] og Y[1..j]",
  b: "pil: hvilken celle verdien kom fra"
};

// Tabellen beregnes med samme regler som pseudokoden. Simuleringen viser hvert steg.
const C = [];
const B = [];
for (let i = 0; i <= M; i++) { C.push(new Array(NN + 1).fill(0)); B.push(new Array(NN + 1).fill(null)); }
for (let i = 1; i <= M; i++) for (let j = 1; j <= NN; j++) {
  if (X[i - 1] === Y[j - 1]) { C[i][j] = C[i - 1][j - 1] + 1; B[i][j] = "↖"; }
  else if (C[i - 1][j] > C[i][j - 1]) { C[i][j] = C[i - 1][j]; B[i][j] = "↑"; }
  else { C[i][j] = C[i][j - 1]; B[i][j] = "←"; }
}
export const LCS_LENGDE = C[M][NN];

// En tabell er en 2D-liste med {val, state, color}. Pilene er {r1, c1, r2, c2, color, mk}.
function tomTabell() {
  return Array.from({ length: M + 1 }, () => Array.from({ length: NN + 1 }, () => ({ val: "", state: "todo", color: VCOL6.c })));
}
function kopi(t) { return t.map(rad => rad.map(c => ({ ...c }))); }
function merk(t, cur) {
  if (cur) t[cur.i][cur.j] = { ...t[cur.i][cur.j], state: "cur", color: VCOL6.j };
  return t;
}
function bokstaver(cur) {
  const rowLabels = [""].concat(X.map((x, k) => ({ label: x, color: cur && cur.i === k + 1 ? VCOL6.j : VCOL6.X })));
  const colLabels = [""].concat(Y.map((y, k) => ({ label: y, color: cur && cur.j === k + 1 ? VCOL6.j : VCOL6.Y })));
  return { rowLabels, colLabels };
}

// Tegn tabellen med de gjeldende cellene, pilene og bokstavene som sammenlignes.
// Utskriften vises under tabellen i PRINT-LCS, slik at det er synlig hvilke tegn som er funnet så langt.
function Tabell({ st }) {
  const { rowLabels, colLabels } = bokstaver(st.cur);
  return (
    <div>
      <DpGrid cells={st.tab} rowLabels={rowLabels} colLabels={colLabels} arrows={st.pil || []} s={54} gap={8} left={120} top={78} width={700} height={400} />
      {st.utskrift !== undefined && (
        <div style={{ marginTop: 12, fontSize: 17, fontWeight: 800, color: FG }}>
          Utskrift så langt: <span style={{ fontFamily: "var(--mono, monospace)", color: VCOL6.j, letterSpacing: "0.08em" }}>{st.utskrift || "ingenting ennå"}</span>
        </div>
      )}
    </div>
  );
}

// LCS-LENGTH: hvert steg er en linje i pseudokoden, og cellene som brukes er merket.
function byggLengde() {
  const steg = [];
  const tab = tomTabell();
  const add = (line, eq, txt, opts = {}) => steg.push({ line: String(line), eq, txt, tab: merk(kopi(tab), opts.cur), cur: opts.cur || null, pil: opts.pil || [], vars: opts.vars || [] });
  add(1, "Tabellen c er tom. Rader er prefikser av X, og kolonner er prefikser av Y.", "Rad i står for X[1..i] og kolonne j for Y[1..j]. Celle (i, j) skal inneholde lengden av LCS for de to prefiksene.", { vars: [] });
  add(2, "for i = 1 til 4", "Først kolonne 0: et tomt prefiks av Y gir ingen felles tegn.", { vars: [["i", 1]] });
  for (let i = 1; i <= M; i++) {
    tab[i][0] = { val: 0, state: "done", color: VCOL6.c };
    add(3, `c[${i}, 0] = 0`, `Et tomt prefiks av Y gir lengde 0 mot X[1..${i}].`, { cur: { i, j: 0 }, vars: [["i", i], ["j", 0]] });
  }
  add(4, "for j = 0 til 5", "Så rad 0: et tomt prefiks av X gir lengde 0 mot alle prefikser av Y.");
  for (let j = 0; j <= NN; j++) {
    tab[0][j] = { val: 0, state: "done", color: VCOL6.c };
    add(5, `c[0, ${j}] = 0`, `Et tomt prefiks av X gir lengde 0 mot Y[1..${j}].`, { cur: { i: 0, j }, vars: [["j", j]] });
  }
  add(6, "Nå fyller vi resten, rad for rad: i = 1 til 4, og innen hver rad j = 1 til 5.", "Hver celle bruker bare celler som allerede er fylt ut. Pilene viser hvilke celler som hentes.", { vars: [] });
  for (let i = 1; i <= M; i++) {
    add(7, `i = ${i}: X[${i}] = ${X[i - 1]}`, `Vi går gjennom rad ${i}, der tegnet er ${X[i - 1]}.`, { vars: [["i", i]] });
    for (let j = 1; j <= NN; j++) {
      const x = X[i - 1], y = Y[j - 1], v = C[i][j], ar = B[i][j];
      const cur = { i, j };
      const vars = [["i", i], ["j", j]];
      add(8, `X[${i}] = ${x}, Y[${j}] = ${y}: ${x === y ? "like" : "ulike"}`, x === y ? `Tegnene er like, så cellen (${i}, ${j}) bruker diagonalen og legger til 1.` : "Tegnene er ulike, så vi må sammenligne cellen over og cellen til venstre.", { cur, vars });
      if (ar === "↖") {
        const t = kopi(tab);
        t[i - 1][j - 1] = { ...tab[i - 1][j - 1], state: "src", color: VCOL6.i };
        steg.push({ line: "9", eq: `c[${i}, ${j}] = c[${i - 1}, ${j - 1}] + 1 = ${C[i - 1][j - 1]} + 1 = ${v}`, txt: `Diagonalcellen (${i - 1}, ${j - 1}) er ${C[i - 1][j - 1]}. Vi legger til 1 for det felles tegnet ${x}, og lagrer ${v}.`, tab: merk(t, cur), cur, pil: [{ r1: i - 1, c1: j - 1, r2: i, c2: j, color: VCOL6.i, mk: "i" }], vars: [...vars, ["c", v]] });
        tab[i][j] = { val: v, state: "done", color: VCOL6.c };
        add(10, `b[${i}, ${j}] = ↖`, "Pilen ↖ betyr at verdien kom fra diagonalen. Vi lagrer den nå, fordi det er herfra løsningen skal hentes senere.", { cur, pil: [{ r1: i - 1, c1: j - 1, r2: i, c2: j, color: VCOL6.i, mk: "i" }], vars: [...vars, ["c", v]] });
      } else {
        const opp = C[i - 1][j], venstre = C[i][j - 1];
        const t = kopi(tab);
        t[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
        t[i][j - 1] = { ...tab[i][j - 1], state: "src", color: VCOL6.p };
        const pilOpp = [{ r1: i - 1, c1: j, r2: i, c2: j, color: VCOL6.n, mk: "n" }];
        const pilVen = [{ r1: i, c1: j - 1, r2: i, c2: j, color: VCOL6.p, mk: "p" }];
        steg.push({ line: "11", eq: `c[${i - 1}, ${j}] = ${opp} og c[${i}, ${j - 1}] = ${venstre}`, txt: `Over er ${opp}, og til venstre er ${venstre}. Vi tar den største. Ved likhet tar vi venstre, som i pseudokoden.`, tab: merk(t, cur), cur, pil: [], vars: [...vars, ["c", "?"]] });
        if (opp > venstre) {
          tab[i][j] = { val: opp, state: "done", color: VCOL6.c };
          add(12, `c[${i}, ${j}] = c[${i - 1}, ${j}] = ${opp}`, `Vi tar verdien over, ${opp}, og lagrer den i cellen (${i}, ${j}).`, { cur, pil: pilOpp, vars: [...vars, ["c", opp]] });
          add(13, `b[${i}, ${j}] = ↑`, "Pilen ↑ betyr at verdien kom fra cellen over. Vi lagrer den nå, fordi løsningen skal hentes ut senere.", { cur, pil: pilOpp, vars: [...vars, ["c", opp]] });
        } else {
          tab[i][j] = { val: venstre, state: "done", color: VCOL6.c };
          add(14, `c[${i}, ${j}] = c[${i}, ${j - 1}] = ${venstre}`, `Vi tar verdien til venstre, ${venstre}, og lagrer den i cellen (${i}, ${j}).`, { cur, pil: pilVen, vars: [...vars, ["c", venstre]] });
          add(15, `b[${i}, ${j}] = ←`, "Pilen ← betyr at verdien kom fra cellen til venstre.", { cur, pil: pilVen, vars: [...vars, ["c", venstre]] });
        }
      }
    }
  }
  add(16, `Lengden er c[${M}, ${NN}] = ${C[M][NN]}`, `Den lengste felles delsekvensen har lengde ${C[M][NN]}. Hvilke tegn den består av, finner vi ved å følge pilene b.`, { cur: { i: M, j: NN }, vars: [["c", C[M][NN]]] });
  return steg;
}

// Delsekvens og delstreng av ABCB. Delsekvensen kan hoppe over tegn, delstrengen kan ikke.
export function DelsekvensFig() {
  const X1 = "ABCB".split("");
  const rad = (valgte, navn, tekst, y) => (
    <g>
      <text x={20} y={y + 36} style={{ fontSize: 17, fontWeight: 800, fill: FG }}>{navn}</text>
      {X1.map((b, k) => {
        const on = valgte.includes(k);
        return (
          <g key={navn + k}>
            <rect x={150 + k * 62} y={y} width={50} height={50} rx={8} style={{ fill: on ? "color-mix(in srgb, var(--v-j) 18%, transparent)" : SURF, stroke: on ? VCOL6.j : "#94a3b8", strokeWidth: on ? 3 : 2 }} />
            <text x={150 + k * 62 + 25} y={y + 34} textAnchor="middle" style={{ fontSize: 22, fontWeight: 800, fill: on ? VCOL6.j : MUTED }}>{b}</text>
          </g>
        );
      })}
      <text x={150} y={y + 84} style={{ fontSize: 15, fontWeight: 700, fill: FG }}>{tekst}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 700 250" width={700} height={250} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delsekvens og delstreng av ABCB">
      <text x={20} y={22} style={{ fontSize: 15, fontWeight: 700, fill: MUTED }}>Tegnene i X = ABCB, med posisjon 1 til 4 fra venstre.</text>
      {rad([1, 3], "Delsekvens", "B og B (posisjon 2 og 4). Vi hopper over C, men rekkefølgen er bevart.", 40)}
      {rad([1, 2], "Delstreng", "BC (posisjon 2 og 3). Tegnene ligger etter hverandre, uten hull.", 150)}
    </svg>
  );
}

// PRINT-LCS: følg pilene fra nederst til høyre. Utskriften skjer når rekursjonen går tilbake.
function byggUtskrift() {
  const steg = [];
  const pilene = [];
  const utskrift = [];
  const tab = tomTabell();
  for (let i = 0; i <= M; i++) for (let j = 0; j <= NN; j++) tab[i][j] = { val: C[i][j], state: "done", color: VCOL6.c };
  const add = (line, eq, txt, cur, vars) => steg.push({ line: String(line), eq, txt, tab: merk(kopi(tab), cur), cur, pil: [...pilene], vars: vars || [], utskrift: utskrift.join("") });
  const rek = (i, j) => {
    const cur = { i, j };
    if (i === 0 || j === 0) {
      add("p1", `i = ${i} eller j = ${j}`, "Vi er ved kanten av tabellen, så vi stopper.", cur, [["i", i], ["j", j]]);
      add("p2", "return", "Ingen flere tegn å skrive ut her.", cur, [["i", i], ["j", j]]);
      return;
    }
    const ar = B[i][j];
    add("p1", `i = ${i}, j = ${j}`, `Vi er i celle (${i}, ${j}), og leser pilen b[${i}, ${j}].`, cur, [["i", i], ["j", j]]);
    if (ar === "↖") {
      add("p3", `b[${i}, ${j}] = ↖`, `Pilen peker diagonalt, så tegnet ${X[i - 1]} hører til løsningen.`, cur, [["i", i], ["j", j]]);
      pilene.push({ r1: i, c1: j, r2: i - 1, c2: j - 1, color: VCOL6.b, mk: "b" });
      add("p4", `PRINT-LCS(b, X, ${i - 1}, ${j - 1})`, `Vi går diagonalt til (${i - 1}, ${j - 1}). Tegnet skrives ut først når vi kommer tilbake hit.`, { i: i - 1, j: j - 1 }, [["i", i - 1], ["j", j - 1]]);
      rek(i - 1, j - 1);
      utskrift.push(X[i - 1]);
      add("p5", `print x_${i} = ${X[i - 1]}`, `Tegnet ${X[i - 1]} skrives ut nå. Det er X[${i}].`, cur, [["i", i], ["j", j]]);
    } else if (ar === "↑") {
      add("p6", `b[${i}, ${j}] = ↑`, `Pilen peker opp, så X[${i}] er ikke med her. Vi går opp.`, cur, [["i", i], ["j", j]]);
      pilene.push({ r1: i, c1: j, r2: i - 1, c2: j, color: VCOL6.b, mk: "b" });
      add("p7", `PRINT-LCS(b, X, ${i - 1}, ${j})`, `Vi går opp til (${i - 1}, ${j}).`, { i: i - 1, j }, [["i", i - 1], ["j", j]]);
      rek(i - 1, j);
    } else {
      add("p8", `b[${i}, ${j}] = ←`, `Pilen peker til venstre, så Y[${j}] er ikke med her. Vi går til venstre.`, cur, [["i", i], ["j", j]]);
      pilene.push({ r1: i, c1: j, r2: i, c2: j - 1, color: VCOL6.b, mk: "b" });
      add("p8", `PRINT-LCS(b, X, ${i}, ${j - 1})`, `Vi går til venstre til (${i}, ${j - 1}).`, { i, j: j - 1 }, [["i", i], ["j", j - 1]]);
      rek(i, j - 1);
    }
  };
  rek(M, NN);
  add("p2", `Ferdig: ${utskrift.join("")}`, `Den lengste felles delsekvensen er ${utskrift.join("")}, med lengde ${utskrift.length}.`, null, []);
  return steg;
}

const STEG_LENGDE = byggLengde();
const STEG_UTSKRIFT = byggUtskrift();

export function SimLCSLength() {
  return (
    <Sim6 steps={STEG_LENGDE} code={LCS_CODE} title="LCS-LENGTH" desc={LCS_DESC} figW={700} figH={400} maxScale={1}
      renderFigure={(st) => <Tabell st={st} />} />
  );
}

export function SimPrintLCS() {
  return (
    <Sim6 steps={STEG_UTSKRIFT} code={LCS_PRINT_CODE} title="PRINT-LCS" desc={LCS_DESC} figW={700} figH={456} maxScale={1}
      renderFigure={(st) => <Tabell st={st} />} />
  );
}
