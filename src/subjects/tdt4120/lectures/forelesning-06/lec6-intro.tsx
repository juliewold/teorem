// Forelesning 6, tema 3: figurer som viser tankegangen i dynamisk programmering.
// Eksempelet er trappen: f(n) = antall måter å gå opp n trinn med steg på 1 eller 2 trinn.
// Grunntilfeller: f(0) = 1 (stå på bakken) og f(1) = 1. Da blir f(2) = 2, f(3) = 3 og f(4) = 5.
// Farger: hvert delproblem har én farge (trinn 0 turkis, trinn 1 brun, trinn 2 oransje, trinn 3 blå, trinn 4 skiferblå).
// Svar (f-verdier) er grønne. En pil har fargen til delproblemet den henter svaret fra.
// Alle figurene er statiske. Tallene, kallrekkefølgen og lageret genereres fra algoritmene under.
import type { ReactNode } from "react";
import { arrowHead, VARIABLE_COLOURS } from "../../bibliotek/dynamisk-programmering/farger";
import { ArrowHeads } from "../../bibliotek/dynamisk-programmering/Piler";

const FG = "var(--fg)";
const SURF = "var(--surface)";

// ---------- Trappen: én vei av gangen ----------
// Posisjon q er «q trinn oppe». Posisjon 0 er bakken, og posisjon q ≥ 1 er midt på trinn q.
function posXY(x0: number, sw: number, base: number, sh: number, q: number) {
  return q === 0 ? [x0 - sw / 2, base] : [x0 + (q - 0.5) * sw, base - q * sh];
}

// Én vei opp trappen: stigen, og en bue for hvert steg. moves er stegene, for eksempel [1, 2, 1].
// Siste steg får en egen farge, slik at det er tydelig hvilket delproblem veien kommer fra.
function Vei({ moves, x0, last }: { moves: readonly number[]; x0: number; last: "i" | "j" }) {
  const base = 180, sw = 26, sh = 20;
  const n = moves.reduce((a, b) => a + b, 0);
  let d = `M${x0},${base}`;
  for (let p = 0; p < n; p++) d += ` L${x0 + p * sw},${base - (p + 1) * sh} L${x0 + (p + 1) * sw},${base - (p + 1) * sh}`;
  // Trinnet man står på før og etter hvert steg.
  const pts = [0];
  for (const m of moves) pts.push(pts[pts.length - 1] + m);
  return (
    <g>
      <path d={d} style={{ fill: "none", stroke: FG, strokeWidth: 2.2, strokeLinejoin: "round" }} />
      {moves.map((_, k) => {
        const a = pts[k], b = pts[k + 1];
        const [x1, y1] = posXY(x0, sw, base, sh, a), [x2, y2] = posXY(x0, sw, base, sh, b);
        const hi = k === moves.length - 1;
        const col = hi ? VARIABLE_COLOURS[last] : "#94a3b8";
        const lift = 14 + (b - a) * 10;
        const ym = Math.min(y1, y2) - lift;
        return (
          <path key={k} d={`M${x1},${y1 - 6} Q${(x1 + x2) / 2},${ym} ${x2},${y2 - 6}`}
            style={{ fill: "none", stroke: col, strokeWidth: hi ? 2.8 : 1.8 }}
            markerEnd={arrowHead(hi ? last : "grey")} />
        );
      })}
      {Array.from({ length: n }, (_, k) => {
        const [x, y] = posXY(x0, sw, base, sh, k + 1);
        return <circle key={k} cx={x} cy={y - 12} r={7} style={{ fill: SURF, stroke: FG, strokeWidth: 1.4 }} />;
      })}
      <text x={x0 + (n * sw) / 2} y={base + 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{moves.join(" + ")}</text>
    </g>
  );
}

// Trinn 4: de fem veiene, sortert etter hvilket delproblem det siste steget kommer fra.
export function TrappFire() {
  const blue = [[1, 1, 1, 1], [1, 2, 1], [2, 1, 1]];
  const orange = [[1, 1, 2], [2, 2]];
  let x = 14;
  const items: ReactNode[] = [];
  const place = (ways: readonly (readonly number[])[], last: "i" | "j") => {
    ways.forEach(w => {
      items.push(<Vei key={w.join("")} moves={w} x0={x + 16} last={last} />);
      x += 4 * 26 + 24;
    });
  };
  const startBlue = x;
  place(blue, "i");
  const endBlue = x - 24;
  x += 22;
  const startOr = x;
  place(orange, "j");
  const endOr = x - 24;
  items.unshift(
    <text key="tb" x={(startBlue + endBlue) / 2} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: VARIABLE_COLOURS.i }}>3 måter: siste steg er ett steg fra trinn 3</text>,
    <line key="lb" x1={startBlue} y1={42} x2={endBlue} y2={42} style={{ stroke: VARIABLE_COLOURS.i, strokeWidth: 3 }} />,
    <text key="to" x={(startOr + endOr) / 2} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: VARIABLE_COLOURS.j }}>2 måter: siste steg er hopp fra trinn 2</text>,
    <line key="lo" x1={startOr} y1={42} x2={endOr} y2={42} style={{ stroke: VARIABLE_COLOURS.j, strokeWidth: 3 }} />
  );
  return (
    <svg viewBox="0 0 700 215" width="700" height="215" style={{ display: "block", maxWidth: "100%", height: "auto" }} role="img" aria-label="De fem måtene å nå trinn 4">
      <ArrowHeads />
      {items}
    </svg>
  );
}
