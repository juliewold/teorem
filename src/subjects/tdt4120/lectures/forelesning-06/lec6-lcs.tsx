// Forelesning 6: LCS (lengste felles delsekvens) med X = ABCB og Y = BDCAB. Svaret er BCB, med lengde 3.
// Pseudokoden er CLRS 14.4 (LCS-LENGTH og PRINT-LCS), med linjenumrene som i lysarkene.
// To simuleringer: LCS-LENGTH fyller ut hele tabellen c og pilene b, og PRINT-LCS følger pilene tilbake.
// Figuren viser hele prefiksene X[1..i] og Y[1..j]. Pilene går fra den aktive cellen til cellene den bruker.
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { kopi6, merk6, Sim6, tomTabell6, type Pil6, type Pos6, type Step6, type Tabell6 } from "./lec6-felles";
import { VCOL6, paaTone } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";

const X = "ABCB".split("");
const Y = "BDCAB".split("");
const M = X.length, NN = Y.length;
const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const tint = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

export const LCS_CODE: CodeLine[] = [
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
  { n: "11", ln: 11, t: "    elseif c[i−1, j] ≥ c[i, j−1]" },
  { n: "12", ln: 12, t: "      c[i, j] = c[i−1, j]" },
  { n: "13", ln: 13, t: "      b[i, j] = ↑" },
  { n: "14", ln: 14, t: "    else c[i, j] = c[i, j−1]" },
  { n: "15", ln: 15, t: "      b[i, j] = ←" },
  { n: "16", ln: 16, t: "return c and b" }
];

export const LCS_PRINT_CODE: CodeLine[] = [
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

const LCS_DESC = {
  i: "rad: prefiks X[1..i]",
  j: "kolonne: prefiks Y[1..j]",
  c: "lengden av LCS for X[1..i] og Y[1..j]",
  b: "pil: hvilken celle verdien kom fra"
};

// Tabellen beregnes med samme regler som pseudokoden. Simuleringen viser hvert steg.
const C = Array.from({ length: M + 1 }, () => new Array<number>(NN + 1).fill(0));
const B = Array.from({ length: M + 1 }, () => new Array<"↖" | "↑" | "←" | null>(NN + 1).fill(null));
for (let i = 1; i <= M; i++) for (let j = 1; j <= NN; j++) {
  if (X[i - 1] === Y[j - 1]) { C[i][j] = C[i - 1][j - 1] + 1; B[i][j] = "↖"; }
  else if (C[i - 1][j] >= C[i][j - 1]) { C[i][j] = C[i - 1][j]; B[i][j] = "↑"; }
  else { C[i][j] = C[i][j - 1]; B[i][j] = "←"; }
}

const tomTabell = () => tomTabell6(M + 1, NN + 1, VCOL6.c);

// Geometri: kolonne 0 og rad 0 er de tomme prefiksene, som i CLRS. Pilene får plass i gapet mellom rutene.
const SK = 50, PITCH = 72, GX = 150, GY = 150, BREDDE = 650;
const kolX = (c: number) => GX + c * PITCH;
const radY = (r: number) => GY + r * PITCH;
const sentrum = (r: number, c: number) => [kolX(c) + SK / 2, radY(r) + SK / 2];
// Høyden på selve SVG-en. Containeren i Sim6 må være minst like høy, ellers klippes nederste rad.
const FIG_H = radY(M) + SK + 12;
// PRINT-LCS har en utskriftslinje under SVG-en, som også må få plass i containeren.
const UTSKRIFT_H = 44;

function prefiks(n: number, tegn: readonly string[]) {
  return n === 0 ? "∅" : `«${tegn.slice(0, n).join("")}»`;
}

// Figuren: aktiv celle med hele prefiksene, i- og j-pekere, bokstavene i prefiksene, og pilene for den aktive cellen.
// Utskriften vises under figuren i PRINT-LCS, slik at det er synlig hvilke tegn som er funnet så langt.
type LcsSteg = Step6 & { tab: Tabell6; cur: Pos6 | null; pil: Pil6[]; utskrift?: string };
function Tabell({ st }: { st: LcsSteg }) {
  const cur = st.cur;
  const tittel = cur
    ? `Celle (${cur.i}, ${cur.j}): lengden av LCS for ${prefiks(cur.i, X)} og ${prefiks(cur.j, Y)}`
    : st.utskrift !== undefined ? "Følg pilene b fra nederst til høyre" : "Tabellen c fylles rad for rad";
  const hoyde = FIG_H;
  return (
    <div>
      <svg viewBox={`0 0 ${BREDDE} ${hoyde}`} width={BREDDE} height={hoyde} style={{ display: "block", overflow: "visible", maxWidth: "100%", height: "auto" }} role="img" aria-label={tittel}>
        <ArrowDefs />
        <text x={0} y={20} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>{tittel}</text>
        {cur && cur.j > 0 && <text x={kolX(1)} y={52} style={{ fontSize: 14, fontWeight: 600, fill: VCOL6.Y }}>{`Y[1..${cur.j}]`}</text>}
        {cur && cur.i > 0 && <text x={4} y={(radY(1) + radY(cur.i) + SK) / 2 + 5} style={{ fontSize: 14, fontWeight: 600, fill: VCOL6.X }}>{`X[1..${cur.i}]`}</text>}
        {Y.map((y, k) => {
          const on = cur ? k + 1 <= cur.j : false;
          const akt = cur && cur.j === k + 1;
          return (
            <g key={"y" + k}>
              <rect x={kolX(k + 1)} y={66} width={SK} height={30} rx={6} style={{ fill: on ? tint(VCOL6.Y, 18) : "transparent", stroke: akt ? VCOL6.j : on ? VCOL6.Y : "#94a3b8", strokeWidth: akt ? 3 : 2 }} />
              <text x={kolX(k + 1) + SK / 2} y={87} textAnchor="middle" style={{ fontSize: 19, fontWeight: 600, fill: on ? paaTone(VCOL6.Y) : MUTED }}>{y}</text>
            </g>
          );
        })}
        {X.map((x, k) => {
          const on = cur ? k + 1 <= cur.i : false;
          const akt = cur && cur.i === k + 1;
          return (
            <g key={"x" + k}>
              <rect x={82} y={radY(k + 1)} width={SK} height={SK} rx={6} style={{ fill: on ? tint(VCOL6.X, 18) : "transparent", stroke: akt ? VCOL6.j : on ? VCOL6.X : "#94a3b8", strokeWidth: akt ? 3 : 2 }} />
              <text x={82 + SK / 2} y={radY(k + 1) + SK / 2 + 7} textAnchor="middle" style={{ fontSize: 20, fontWeight: 600, fill: on ? paaTone(VCOL6.X) : MUTED }}>{x}</text>
            </g>
          );
        })}
        {st.tab.map((rad, r) => rad.map((c, k) => {
          const x = kolX(k), y = radY(r);
          const todo = c.state === "todo";
          const akt = c.state === "cur";
          const src = c.state === "src";
          const stroke = akt ? VCOL6.j : src ? c.color : todo ? "#94a3b8" : FG;
          const fill = akt ? tint("var(--v-j)", 22) : src ? tint(c.color, 18) : todo ? "transparent" : SURF;
          const b = r > 0 && k > 0 && !todo && (!akt || c.val !== "") ? B[r][k] : null;
          return (
            <g key={"c" + r + "-" + k}>
              <rect x={x} y={y} width={SK} height={SK} rx={8} style={{ fill, stroke, strokeWidth: akt || src ? 3.4 : 2.2, strokeDasharray: todo ? "5 4" : undefined }} />
              <text x={x + SK / 2} y={y + SK / 2 + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 600, fill: todo ? "#94a3b8" : akt ? paaTone(VCOL6.j) : src ? paaTone(c.color) : FG }}>{todo ? "" : String(c.val)}</text>
              {b && <text x={x + SK - 4} y={y + 12} textAnchor="end" style={{ fontSize: 13, fontWeight: 600, fill: paaTone(VCOL6.b) }}>{b}</text>}
            </g>
          );
        }))}
        {st.pil.map((a, k) => {
          const [x1, y1] = sentrum(a.r1, a.c1), [x2, y2] = sentrum(a.r2, a.c2);
          const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
          const sx = x1 + (dx / L) * (SK / 2 + 2), sy = y1 + (dy / L) * (SK / 2 + 2);
          const ex = x2 - (dx / L) * (SK / 2 + 3), ey = y2 - (dy / L) * (SK / 2 + 3);
          return <line key={"p" + k} x1={sx} y1={sy} x2={ex} y2={ey} style={{ stroke: a.color, strokeWidth: 3 }} markerEnd={mk(a.mk)} />;
        })}
        {cur && (
          <g>
            <line x1={kolX(cur.j) + SK / 2} y1={cur.j > 0 ? 114 : 138} x2={kolX(cur.j) + SK / 2} y2={cur.j > 0 ? 98 : 148} style={{ stroke: VCOL6.j, strokeWidth: 2.4 }} markerEnd={mk("j")} />
            <rect x={kolX(cur.j) + SK / 2 - 30} y={114} width={60} height={22} rx={11} style={{ fill: paaTone(VCOL6.j) }} />
            <text x={kolX(cur.j) + SK / 2} y={129} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: "var(--surface)" }}>{`j = ${cur.j}`}</text>
            <line x1={kolX(NN) + SK + 20} y1={radY(cur.i) + SK / 2} x2={kolX(NN) + SK + 4} y2={radY(cur.i) + SK / 2} style={{ stroke: VCOL6.j, strokeWidth: 2.4 }} markerEnd={mk("j")} />
            <rect x={kolX(NN) + SK + 20} y={radY(cur.i) + SK / 2 - 11} width={60} height={22} rx={11} style={{ fill: paaTone(VCOL6.j) }} />
            <text x={kolX(NN) + SK + 50} y={radY(cur.i) + SK / 2 + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: "var(--surface)" }}>{`i = ${cur.i}`}</text>
          </g>
        )}
      </svg>
      {st.utskrift !== undefined && (
        <div style={{ marginTop: 12, fontSize: 17, fontWeight: 600, color: FG }}>
          Utskrift så langt: <span style={{ fontFamily: "var(--mono, monospace)", color: VCOL6.j, letterSpacing: "0.08em" }}>{st.utskrift || "ingenting ennå"}</span>
        </div>
      )}
    </div>
  );
}

// LCS-LENGTH: hvert steg er en linje i pseudokoden, og cellene som brukes er merket.
function byggLengde() {
  const steg: LcsSteg[] = [];
  const tab = tomTabell();
  const add = (line: number, eq: string, txt: string, { cur = null, pil = [], vars = [] }: Partial<LcsSteg> = {}) => steg.push({ line, eq, txt, tab: merk6(kopi6(tab), cur), cur, pil, vars });
  add(1, "Tabellen c er tom. Rader er prefikser av X, og kolonner er prefikser av Y.", "Rad i står for X[1..i] og kolonne j for Y[1..j]. Celle (i, j) skal inneholde lengden av LCS for de to prefiksene.");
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
  add(6, "Nå fyller vi resten, rad for rad: i = 1 til 4, og innen hver rad j = 1 til 5.", "Hver celle bruker bare celler som allerede er fylt ut. Pilene viser hvilke celler som hentes.");
  for (let i = 1; i <= M; i++) {
    add(6, `i = ${i}: X[${i}] = ${X[i - 1]}`, `Vi går gjennom rad ${i}, der tegnet er ${X[i - 1]}.`, { vars: [["i", i]] });
    for (let j = 1; j <= NN; j++) {
      const x = X[i - 1], y = Y[j - 1], v = C[i][j], ar = B[i][j];
      const cur = { i, j };
      const vars: LcsSteg["vars"] = [["i", i], ["j", j]];
      add(8, `X[${i}] = ${x}, Y[${j}] = ${y}: ${x === y ? "like" : "ulike"}`, x === y ? `Tegnene er like, så cellen (${i}, ${j}) bruker diagonalen og legger til 1.` : "Tegnene er ulike, så vi må sammenligne cellen over og cellen til venstre.", { cur, vars });
      if (ar === "↖") {
        const t = kopi6(tab);
        t[i - 1][j - 1] = { ...tab[i - 1][j - 1], state: "src", color: VCOL6.i };
        const pilDiag = [{ r1: i, c1: j, r2: i - 1, c2: j - 1, color: VCOL6.i, mk: "i" }];
        steg.push({ line: "9", eq: `c[${i}, ${j}] = c[${i - 1}, ${j - 1}] + 1 = ${C[i - 1][j - 1]} + 1 = ${v}`, txt: `Diagonalcellen (${i - 1}, ${j - 1}) er ${C[i - 1][j - 1]}. Tegnet ${x} står i begge ordene, så det kan være med i en lengste felles delsekvens. Vi legger til 1 og bruker diagonalcellen.`, tab: merk6(t, cur), cur, pil: pilDiag, vars: [...vars, ["c", v]] });
        tab[i][j] = { val: v, state: "done", color: VCOL6.c };
        add(10, `b[${i}, ${j}] = ↖`, "Pilen ↖ betyr at verdien kom fra diagonalen. Vi lagrer den nå, fordi det er herfra løsningen skal hentes senere.", { cur, pil: pilDiag, vars: [...vars, ["c", v]] });
      } else {
        const opp = C[i - 1][j], venstre = C[i][j - 1];
        const t = kopi6(tab);
        t[i - 1][j] = { ...tab[i - 1][j], state: "src", color: VCOL6.n };
        t[i][j - 1] = { ...tab[i][j - 1], state: "src", color: VCOL6.p };
        const pilOpp = [{ r1: i, c1: j, r2: i - 1, c2: j, color: VCOL6.n, mk: "n" }];
        const pilVen = [{ r1: i, c1: j, r2: i, c2: j - 1, color: VCOL6.p, mk: "p" }];
        const stor = Math.max(opp, venstre);
        steg.push({ line: "11", eq: `max(c[${i - 1}, ${j}], c[${i}, ${j - 1}]) = max(${opp}, ${venstre}) = ${stor}`, txt: "Tegnene er ulike, så vi dropper ett av dem. Over dropper vi X[" + i + "], til venstre dropper vi Y[" + j + "]. Vi tar den største. Ved likhet tar vi over, som i pseudokoden.", tab: merk6(t, cur), cur, pil: [...pilOpp, ...pilVen], vars: [...vars, ["c", stor]] });
        if (opp >= venstre) {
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
  const rad = (valgte: readonly number[], navn: string, tekst: string, y: number) => (
    <g>
      <text x={20} y={y + 36} style={{ fontSize: 17, fontWeight: 600, fill: FG }}>{navn}</text>
      {X1.map((b, k) => {
        const on = valgte.includes(k);
        return (
          <g key={navn + k}>
            <rect x={150 + k * 62} y={y} width={50} height={50} rx={8} style={{ fill: on ? "color-mix(in srgb, var(--v-j) 18%, transparent)" : SURF, stroke: on ? VCOL6.j : "#94a3b8", strokeWidth: on ? 3 : 2 }} />
            <text x={150 + k * 62 + 25} y={y + 34} textAnchor="middle" style={{ fontSize: 22, fontWeight: 600, fill: on ? paaTone(VCOL6.j) : MUTED }}>{b}</text>
          </g>
        );
      })}
      <text x={150} y={y + 84} style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{tekst}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 700 250" width={700} height={250} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delsekvens og delstreng av ABCB">
      <text x={20} y={22} style={{ fontSize: 15, fontWeight: 600, fill: MUTED }}>Tegnene i X = ABCB, med posisjon 1 til 4 fra venstre.</text>
      {rad([1, 3], "Delsekvens", "B og B (posisjon 2 og 4). Vi hopper over C, men rekkefølgen er bevart.", 40)}
      {rad([1, 2], "Delstreng", "BC (posisjon 2 og 3). Tegnene ligger etter hverandre, uten hull.", 150)}
    </svg>
  );
}

// PRINT-LCS: følg pilene fra nederst til høyre. Utskriften skjer når rekursjonen går tilbake.
function byggUtskrift() {
  const steg: LcsSteg[] = [];
  const pilene: Pil6[] = [];
  const utskrift: string[] = [];
  const tab = tomTabell();
  for (let i = 0; i <= M; i++) for (let j = 0; j <= NN; j++) tab[i][j] = { val: C[i][j], state: "done", color: VCOL6.c };
  const add = (line: string, eq: string, txt: string, cur: Pos6 | null, vars: LcsSteg["vars"]) => steg.push({ line, eq, txt, tab: merk6(kopi6(tab), cur), cur, pil: [...pilene], vars, utskrift: utskrift.join("") });
  const rek = (i: number, j: number) => {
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
      add("p5", `print x${String(i).replace(/\d/g, d => "₀₁₂₃₄₅₆₇₈₉"[Number(d)])} = ${X[i - 1]}`, `Tegnet ${X[i - 1]} skrives ut nå. Det er X[${i}].`, cur, [["i", i], ["j", j]]);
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
    <Sim6 steps={STEG_LENGDE} code={LCS_CODE} title="LCS-Length: fyll tabellen rad for rad" codeTitle="LCS-LENGTH" desc={LCS_DESC} figW={BREDDE} figH={FIG_H}
      renderFigure={(st) => <Tabell st={st} />} />
  );
}

export function SimPrintLCS() {
  return (
    <Sim6 steps={STEG_UTSKRIFT} code={LCS_PRINT_CODE} title="Print-LCS: følg pilene tilbake" codeTitle="PRINT-LCS" desc={LCS_DESC} figW={BREDDE} figH={FIG_H + UTSKRIFT_H}
      renderFigure={(st) => <Tabell st={st} />} />
  );
}
