// Forelesning 6, tema 4: LCS. To små figurer for temasiden: eksemplet ABCB og BDCAB, og de tre tilfellene i rekurrensen.
// Pilene følger samme konvensjon som i resten av temaene: en pil fra A til B betyr at A trenger svaret til B.
import { VCOL6, paaTone } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";
import { rt } from "../shared/felles-komponenter";
import { SVG_STIL } from "../shared/felles-svg";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const tint = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

// Eksemplet: BCB er felles delsekvens av ABCB og BDCAB, med lengde 3. Posisjonene er 1-basert.
const X_ORD = "ABCB".split("");
const Y_ORD = "BDCAB".split("");
const PAR = [[2, 1], [3, 3], [4, 5]]; // [posisjon i X, posisjon i Y] for hver B, C og B

export function LcsStrengFig() {
  const bs = 46, pitch = 58, x0 = 150, yX = 40, yY = 150;
  const W = 640, H = 200;
  const xOf = (k: number) => x0 + (k - 1) * pitch;
  const iX = new Set(PAR.map(p => p[0]));
  const iY = new Set(PAR.map(p => p[1]));
  const boks = (x: number, y: number, bokstav: string, match: boolean) => (
    <g key={"b" + x + "-" + y}>
      <rect x={x} y={y} width={bs} height={bs} rx={8} style={{ fill: match ? tint(VCOL6.j, 22) : SURF, stroke: match ? VCOL6.j : "#94a3b8", strokeWidth: match ? 3 : 2 }} />
      <text x={x + bs / 2} y={y + bs / 2 + 8} textAnchor="middle" style={{ fontSize: 24, fontWeight: 600, fill: match ? paaTone(VCOL6.j) : MUTED }}>{bokstav}</text>
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={SVG_STIL} role="img" aria-label="ABCB og BDCAB. Den felles delsekvensen BCB er markert i begge, og lengden er 3.">
      <text x={4} y={yX + bs / 2 + 6} style={{ fontSize: 17, fontWeight: 600, fill: FG }}>X = ABCB</text>
      <text x={4} y={yY + bs / 2 + 6} style={{ fontSize: 17, fontWeight: 600, fill: FG }}>Y = BDCAB</text>
      {PAR.map(([a, b], k) => (
        <line key={"l" + k} x1={xOf(a) + bs / 2} y1={yX + bs + 2} x2={xOf(b) + bs / 2} y2={yY - 2} style={{ stroke: VCOL6.j, strokeWidth: 2.4, strokeDasharray: "5 4" }} />
      ))}
      {X_ORD.map((t, k) => boks(xOf(k + 1), yX, t, iX.has(k + 1)))}
      {Y_ORD.map((t, k) => boks(xOf(k + 1), yY, t, iY.has(k + 1)))}
      <text x={470} y={yX + 22} style={{ fontSize: 22, fontWeight: 600, fill: VCOL6.j }}>BCB</text>
      <text x={470} y={yX + 46} style={{ fontSize: 17, fontWeight: 600, fill: FG }}>lengde 3</text>
    </svg>
  );
}

// Én rute i de små rekurrensfigurene. En rute uten tekst er stiplet, og brukes der cellen ikke trengs.
function Rute({ x, y, tekst, farge = VCOL6.j }: { x: number; y: number; tekst?: string; farge?: string }) {
  const s = 56, tom = !tekst;
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={8} style={{ fill: tom ? "transparent" : tint(farge, 18), stroke: tom ? "#94a3b8" : farge, strokeWidth: tom ? 2 : 3, strokeDasharray: tom ? "5 4" : undefined }} />
      {!tom && <text x={x + s / 2} y={y + s / 2 + 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 600, fill: paaTone(farge) }}>{tekst}</text>}
    </g>
  );
}

// Pil fra en celle til cellen den trenger. Pilen stopper like utenfor rutene.
function Pil({ a, b, navn }: { a: readonly number[]; b: readonly number[]; navn: "i" | "n" | "p" }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  return <line x1={a[0] + (dx / L) * 32} y1={a[1] + (dy / L) * 32} x2={b[0] - (dx / L) * 33} y2={b[1] - (dy / L) * 33} style={{ stroke: VCOL6[navn], strokeWidth: 2.4 }} markerEnd={mk(navn)} />;
}

// Rutene ligger i et 2×2-rutenett. Øverst til venstre er (i−1, j−1), øverst til høyre (i−1, j), nederst til venstre (i, j−1), og nederst til høyre (i, j).
const RUTE_X = [45, 129];
const RUTE_Y = [46, 130];
const midt = (k: number, r: number) => [RUTE_X[k] + 28, RUTE_Y[r] + 28];

function LikFig() {
  return (
    <svg viewBox="0 0 230 196" width={230} height={196} style={SVG_STIL} role="img" aria-label="Like tegn: cellen (i, j) får verdien fra diagonalen pluss 1">
      <ArrowDefs />
      <text x={115} y={22} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Like tegn</text>
      <Rute x={RUTE_X[0]} y={RUTE_Y[0]} tekst="k" farge={VCOL6.i} />
      <Rute x={RUTE_X[1]} y={RUTE_Y[0]} />
      <Rute x={RUTE_X[0]} y={RUTE_Y[1]} />
      <Rute x={RUTE_X[1]} y={RUTE_Y[1]} tekst="k+1" farge={VCOL6.j} />
      <Pil a={midt(1, 1)} b={midt(0, 0)} navn="i" />
    </svg>
  );
}

function UlikFig() {
  return (
    <svg viewBox="0 0 230 196" width={230} height={196} style={SVG_STIL} role="img" aria-label="Ulike tegn: cellen (i, j) får den største av verdien over og verdien til venstre">
      <ArrowDefs />
      <text x={115} y={22} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Ulike tegn</text>
      <Rute x={RUTE_X[0]} y={RUTE_Y[0]} />
      <Rute x={RUTE_X[1]} y={RUTE_Y[0]} tekst="a" farge={VCOL6.n} />
      <Rute x={RUTE_X[0]} y={RUTE_Y[1]} tekst="b" farge={VCOL6.p} />
      <Rute x={RUTE_X[1]} y={RUTE_Y[1]} tekst="max" farge={VCOL6.j} />
      <Pil a={midt(1, 1)} b={midt(1, 0)} navn="n" />
      <Pil a={midt(1, 1)} b={midt(0, 1)} navn="p" />
    </svg>
  );
}

// De to tilfellene i rekurrensen, med tekstene som forklarer symbolene.
export function LcsRegelFig() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", margin: "12px 0" }}>
      <figure style={{ margin: 0, flex: "1 1 230px", maxWidth: 300 }}>
        <LikFig />
        <figcaption style={{ fontSize: 16, lineHeight: 1.5, color: FG }}>{rt("Like tegn, $x_i = y_j$: $c[i,j] = c[i-1,j-1] + 1$. Diagonalen gir $k$, og vi legger til 1.")}</figcaption>
      </figure>
      <figure style={{ margin: 0, flex: "1 1 230px", maxWidth: 300 }}>
        <UlikFig />
        <figcaption style={{ fontSize: 16, lineHeight: 1.5, color: FG }}>{rt("Ulike tegn, $x_i \\ne y_j$: $c[i,j] = \\max(a, b)$, der $a = c[i-1,j]$ og $b = c[i,j-1]$. Diagonalen trengs ikke.")}</figcaption>
      </figure>
    </div>
  );
}
