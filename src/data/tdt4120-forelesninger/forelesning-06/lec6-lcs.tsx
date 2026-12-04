// @ts-nocheck
// Forelesning 6: LCS (lengste felles delsekvens) med X = ABCB og Y = BDCB. Svaret er BCB (lengde 3).
// Én simulering: først fylles tabellen c ut, og så hentes løsningen ut ved å følge pilene b (PRINT-LCS).
// Pseudokoden er lysarkenes: LCS-LENGTH (lysark 191–210) og PRINT-LCS (212–219).
import * as React from "react";
import { Sim6 } from "./lec6-felles";
import { VCOL6 } from "./lec6-farger";

// Lite eksempel: X = abc og Y = acb. LCS er «ac» eller «ab», med lengde 2. Tabellen er 4 × 4.
export const X = "abc".split("");
export const Y = "acb".split("");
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
export const LCS_COMBINED_CODE = [...LCS_CODE, ...LCS_PRINT_CODE];

export const LCS_DESC = {
  i: "rad: prefiks av X (de første i tegnene)",
  j: "kolonne: prefiks av Y (de første j tegnene)",
  x: "tegnet X[i]",
  y: "tegnet Y[j]",
  c: "lengde av felles delsekvens for prefiksene",
  b: "pil: hvor verdien kom fra"
};

// Tabellen og pilene. Ved likhet tar vi diagonalen. Ved ulikhet går pilen opp hvis over er størst, ellers til venstre.
const C = [];
const B = [];
for (let i = 0; i <= M; i++) { C.push(new Array(NN + 1).fill(0)); B.push(new Array(NN + 1).fill(null)); }
for (let i = 1; i <= M; i++) for (let j = 1; j <= NN; j++) {
  if (X[i - 1] === Y[j - 1]) { C[i][j] = C[i - 1][j - 1] + 1; B[i][j] = "↖"; }
  else if (C[i - 1][j] > C[i][j - 1]) { C[i][j] = C[i - 1][j]; B[i][j] = "↑"; }
  else { C[i][j] = C[i][j - 1]; B[i][j] = "←"; }
}

function fyllSteg() {
  const out = [];
  const known = {};
  for (let i = 0; i <= M; i++) for (let j = 0; j <= NN; j++) if (i === 0 || j === 0) known[i + "," + j] = true;
  out.push({ known: { ...known }, cur: null, src: [], arrow: null, path: [], printed: null, line: 3, vars: [], eq: "Rad 0 og kolonne 0 er {{c:0}}", txt: "Et tomt prefiks gir ingen felles tegn." });
  for (let i = 1; i <= M; i++) for (let j = 1; j <= NN; j++) {
    const xl = X[i - 1], yl = Y[j - 1], v = C[i][j], ar = B[i][j];
    let src, eq, txt, line;
    if (ar === "↖") {
      src = [[i - 1, j - 1]];
      line = 9;
      eq = `{{X:${xl}}} = {{Y:${yl}}}: [[c:c]]({{pi:${i}}},{{pj:${j}}}) = {{c:${C[i - 1][j - 1]}}} + 1 = {{c:${v}}}`;
      txt = `Like tegn. Legg til 1 til svaret diagonalt oppe til venstre.`;
    } else {
      src = [[i - 1, j], [i, j - 1]];
      line = ar === "↑" ? 12 : 14;
      eq = `{{X:${xl}}} ≠ {{Y:${yl}}}: [[c:c]] = max({{c:${C[i - 1][j]}}}, {{c:${C[i][j - 1]}}}) = {{c:${v}}}`;
      txt = ar === "↑" ? `Over er størst, så pilen ↑ peker opp.` : `Til venstre er størst eller like, så pilen ← peker til venstre.`;
    }
    out.push({ known: { ...known }, cur: [i, j], src, arrow: ar, path: [], printed: null, line, vars: [["i", i], ["j", j], ["x", xl], ["y", yl], ["c", v]], eq, txt });
    known[i + "," + j] = true;
    out.push({ known: { ...known }, cur: null, src: [], arrow: null, path: [], printed: null, line: ar === "↖" ? 10 : ar === "↑" ? 13 : 15, vars: [["i", i], ["j", j], ["c", v]], eq: `[[c:c]]({{pi:${i}}},{{pj:${j}}}) = {{c:${v}}}, pil ${ar}`, txt: `Vi lagrer verdien og pilen i tabellen.` });
  }
  out.push({ known: { ...known }, cur: [M, NN], src: [], arrow: null, path: [], printed: null, line: 16, vars: [], eq: "return c and b", txt: "c gir lengden, og b lagrer pilene som brukes i Print-LCS." });
  return out;
}

function utskriftSteg() {
  const out = [];
  let i = M, j = NN;
  const printed = [];
  const path = [];
  out.push({ known: null, cur: [i, j], src: [], arrow: null, path: [], printed: [], line: "p1", vars: [["i", i], ["j", j]], eq: `Start nederst til høyre: {{c:${C[i][j]}}}`, txt: "Vi følger pilene tilbake. Hvert ↖ gir ett tegn i svaret." });
  while (i > 0 && j > 0) {
    const ar = B[i][j];
    path.push([i, j, ar]);
    if (ar === "↖") {
      printed.unshift(X[i - 1]);
      out.push({ known: null, cur: [i, j], src: [], arrow: ar, path: [...path], printed: [...printed], line: "p5", vars: [["i", i], ["j", j], ["x", X[i - 1]]], eq: `{{X:${X[i - 1]}}} med, skriv ut`, txt: `${X[i - 1]} er med i svaret. Vi går til (${i - 1},${j - 1}).` });
      i--; j--;
    } else if (ar === "↑") {
      out.push({ known: null, cur: [i, j], src: [], arrow: ar, path: [...path], printed: [...printed], line: "p7", vars: [["i", i], ["j", j]], eq: `Pil ↑: dropp {{X:${X[i - 1]}}}`, txt: `${X[i - 1]} droppes. Vi går opp til (${i - 1},${j}).` });
      i--;
    } else {
      out.push({ known: null, cur: [i, j], src: [], arrow: ar, path: [...path], printed: [...printed], line: "p8", vars: [["i", i], ["j", j]], eq: `Pil ←: dropp {{Y:${Y[j - 1]}}}`, txt: `${Y[j - 1]} droppes. Vi går til venstre til (${i},${j - 1}).` });
      j--;
    }
  }
  out.push({ known: null, cur: null, src: [], arrow: null, path: [...path], printed: [...printed], line: "p2", vars: [], eq: `Løsning: {{c:${printed.length}}} tegn: ${printed.join("")}`, txt: `Tegnene står i riktig rekkefølge. Svaret er ${printed.join("")}.` });
  return out;
}

const FILL = fyllSteg();
const PRINT = utskriftSteg();

// Rutenettet. Pilene går fra cellen som hentes til cellen som beregnes.
function Rutenett({ known, cur, src, arrow, path, printed }) {
  const s = 50, pitch = 64, left = 110, top = 100;
  const xOf = (c) => left + c * pitch;
  const yOf = (r) => top + r * pitch;
  const col = (r, c) => {
    const isKnown = known ? !!known[r + "," + c] : true;
    const isCur = cur && cur[0] === r && cur[1] === c;
    const isSrc = src.some(([a, b]) => a === r && b === c);
    const onPath = path.some(([a, b]) => a === r && b === c);
    return { isKnown, isCur, isSrc, onPath };
  };
  const arrows = [];
  if (cur && arrow) {
    const [ci, cj] = cur;
    src.forEach(([a, b]) => arrows.push({ a, b, ci, cj, c: arrow === "↖" ? VCOL6.c : VCOL6.i }));
  }
  if (path && path.length) {
    path.forEach(([i, j, ar]) => {
      const from = ar === "↖" ? [i - 1, j - 1] : ar === "↑" ? [i - 1, j] : [i, j - 1];
      arrows.push({ a: from[0], b: from[1], ci: i, cj: j, c: VCOL6.j });
    });
  }
  const gx = (r, c) => [xOf(c) + s / 2, yOf(r) + s / 2];
  return (
    <svg viewBox={`0 0 ${left + NN * pitch + s + 40} ${top + M * pitch + s + 56}`} width={left + NN * pitch + s + 40} height={top + M * pitch + s + 56} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="LCS-tabell">
      <defs>
        {["c", "i", "j"].map(k => (
          <marker key={k} id={"lcs-" + k} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: k === "c" ? VCOL6.c : k === "i" ? VCOL6.i : VCOL6.j }} />
          </marker>
        ))}
      </defs>
      {/* Overskrifter: kolonnene er tegnene i Y, radene er tegnene i X. */}
      <text x={left - 62} y={top - 14} textAnchor="middle" style={{ fontSize: 15, fontWeight: 900, fill: MUTED }}>i</text>
      {Y.map((t, c) => (
        <text key={"yc" + c} x={xOf(c + 1) + s / 2} y={top - 14} textAnchor="middle" style={{ fontSize: 18, fontWeight: 900, fill: VCOL6.Y }}>{t}</text>
      ))}
      {Array.from({ length: NN + 1 }, (_, c) => c).map(c => (
        <text key={"jc" + c} x={xOf(c) + s / 2} y={top - 44} textAnchor="middle" style={{ fontSize: 15, fontWeight: 900, fill: VCOL6.j }}>{c}</text>
      ))}
      {X.map((t, r) => (
        <g key={"xr" + r}>
          <text x={left - 62} y={yOf(r + 1) + s / 2 + 6} textAnchor="middle" style={{ fontSize: 18, fontWeight: 900, fill: VCOL6.X }}>{t}</text>
        </g>
      ))}
      {Array.from({ length: M + 1 }, (_, r) => r).map(r => (
        <text key={"ir" + r} x={left - 30} y={yOf(r) + s / 2 + 6} textAnchor="middle" style={{ fontSize: 15, fontWeight: 900, fill: VCOL6.i }}>{r}</text>
      ))}
      {arrows.map((a, k) => {
        const [x1, y1] = gx(a.a, a.b), [x2, y2] = gx(a.ci, a.cj);
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
        const sx = x1 + (dx / L) * (s / 2 + 3), sy = y1 + (dy / L) * (s / 2 + 3);
        const ex = x2 - (dx / L) * (s / 2 + 6), ey = y2 - (dy / L) * (s / 2 + 6);
        return <line key={"a" + k} x1={sx} y1={sy} x2={ex} y2={ey} style={{ stroke: a.c, strokeWidth: 3 }} markerEnd={`url(#lcs-${a.c === VCOL6.c ? "c" : a.c === VCOL6.i ? "i" : "j"})`} />;
      })}
      {Array.from({ length: M + 1 }, (_, r) => r).map(r => Array.from({ length: NN + 1 }, (_, c) => c).map(c => {
        const st = col(r, c);
        const v = C[r][c];
        const show = st.isKnown || st.isCur;
        const stroke = st.isCur ? VCOL6.j : st.isSrc ? VCOL6.c : st.onPath ? VCOL6.j : st.isKnown ? FG : "#94a3b8";
        const fill = st.isCur ? "color-mix(in srgb, var(--v-j) 22%, transparent)" : st.isSrc ? "color-mix(in srgb, var(--v-key) 18%, transparent)" : st.isKnown ? SURF : "transparent";
        return (
          <g key={"c" + r + "-" + c}>
            <rect x={xOf(c)} y={yOf(r)} width={s} height={s} rx={9} style={{ fill, stroke, strokeWidth: st.isCur || st.isSrc ? 3.4 : 2.2, strokeDasharray: st.isKnown ? undefined : "5 4" }} />
            <text x={xOf(c) + s / 2} y={yOf(r) + s / 2 + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 900, fill: st.isCur ? VCOL6.j : st.isSrc ? VCOL6.c : FG }}>{st.isCur ? "?" : show ? v : ""}</text>
          </g>
        );
      }))}
      {printed && (
        <text x={40} y={top + M * pitch + s + 40} style={{ fontSize: 20, fontWeight: 900, fill: VCOL6.x }}>Skrevet ut: {printed.length ? printed.join("") : "–"}</text>
      )}
    </svg>
  );
}

export function SimLCSLength() {
  return (
    <Sim6 steps={FILL} code={LCS_CODE} title="LCS-LENGTH(X, Y, m, n)" renderFigure={(st) => <Rutenett known={st.known || null} cur={st.cur} src={st.src || []} arrow={st.arrow} path={st.path || []} printed={st.printed} />}
      figW={390} figH={420} maxScale={1.15} minYellow={96} desc={LCS_DESC} />
  );
}

export function SimPrintLCS() {
  return (
    <Sim6 steps={PRINT} code={LCS_PRINT_CODE} title="PRINT-LCS(b, X, i, j)" renderFigure={(st) => <Rutenett known={null} cur={st.cur} src={[]} arrow={st.arrow} path={st.path || []} printed={st.printed} />}
      figW={390} figH={420} maxScale={1.15} minYellow={96} desc={LCS_DESC} />
  );
}

export { C as LCS_TAB, X as LCS_X, Y as LCS_Y };
