// Forelesning 6: figurene, tegnet i SVG så de skaleres uten å kutte noe (FitFig i forelesning 4).
// Her står pilspissene som deles av figurene, og to figurer som brukes i læringsmålene og oversikten.
import { VCOL6 } from "./lec6-farger";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

// Pilspisser i variabelfarge. Id-ene er like i alle figurer, og pilene velger farge etter nøkkel.
export function ArrowDefs() {
  return (
    <defs>
      {Object.entries(VCOL6).map(([k, farge]) => (
        <marker key={k} id={"ah6-" + k} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: farge }} />
        </marker>
      ))}
      <marker id="ah6-grey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" style={{ fill: "#94a3b8" }} />
      </marker>
    </defs>
  );
}
export const mk = (k: string) => `url(#ah6-${k})`;

// Statisk figur: delinstansgrafen for stavkapping med n = 4. Pilene går fra en delinstans til de den bruker.
export function DelinstansFig() {
  const pos: Record<number, readonly [x: number, y: number]> = { 4: [330, 40], 3: [150, 150], 2: [330, 150], 1: [510, 150], 0: [330, 270] };
  const R = 26;
  const edges = [[4, 3], [4, 2], [4, 1], [4, 0], [3, 2], [3, 1], [3, 0], [2, 1], [2, 0], [1, 0]];
  return (
    <svg viewBox="0 0 680 320" width="680" height="320" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delinstansgraf for stavkapping, n = 4">
      <ArrowDefs />
      {edges.map(([a, b], k) => {
        const [x1, y1] = pos[a], [x2, y2] = pos[b];
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
        return <line key={k} x1={x1 + (dx / L) * (R + 2)} y1={y1 + (dy / L) * (R + 2)} x2={x2 - (dx / L) * (R + 8)} y2={y2 - (dy / L) * (R + 8)} style={{ stroke: "#64748b", strokeWidth: 2.2 }} markerEnd={mk("grey")} />;
      })}
      {Object.entries(pos).map(([k, [x, y]]) => {
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={R} style={{ fill: SURF, stroke: VCOL6.n, strokeWidth: 3 }} />
            <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 600, fill: FG }}>{"r" + k}</text>
          </g>
        );
      })}
      <text x="330" y="312" textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: MUTED }}>Pil: delinstansen bruker svaret i enden av pilen</text>
    </svg>
  );
}

// Statisk figur: optimal delstruktur er ikke alltid til stede. Ulike enkle veier 1 → 2 og 2 → 4 kan ikke settes sammen.
export function OptDelFig() {
  const pos: Record<number, readonly [x: number, y: number]> = { 1: [70, 150], 3: [170, 60], 2: [170, 250], 4: [270, 150] };
  const E = [[1, 2], [1, 3], [2, 3], [2, 4], [3, 4]];
  const pathA = [[1, 3], [3, 4], [4, 2]];
  const pathB = [[2, 1], [1, 3], [3, 4]];
  const lineOf = (a: number, b: number, col: string, solid: boolean) => {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    return <line key={a + "-" + b + col} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: col, strokeWidth: solid ? 7 : 5, strokeLinecap: "round", strokeDasharray: solid ? undefined : "12 8", opacity: solid ? 1 : 0.9 }} />;
  };
  return (
    <svg viewBox="0 0 680 300" width="680" height="300" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Lengste enkle vei i en graf uten optimal delstruktur">
      {E.map(([a, b]) => <line key={"b" + a + b} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} style={{ stroke: "#94a3b8", strokeWidth: 2 }} />)}
      {pathA.map(([a, b]) => lineOf(a, b, VCOL6.j, true))}
      {pathB.map(([a, b]) => lineOf(a, b, VCOL6.b, false))}
      {Object.entries(pos).map(([k, [x, y]]) => {
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={24} style={{ fill: SURF, stroke: FG, strokeWidth: 2.4 }} />
            <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 600, fill: FG }}>{k}</text>
          </g>
        );
      })}
      <text x="420" y="60" style={{ fontSize: 17, fontWeight: 600, fill: VCOL6.j }}>Lengste vei 1 → 2:</text>
      <text x="420" y="88" style={{ fontSize: 17, fontWeight: 600, fill: FG }}>1 → 3 → 4 → 2 (3 kanter)</text>
      <text x="420" y="140" style={{ fontSize: 17, fontWeight: 600, fill: VCOL6.b }}>Lengste vei 2 → 4:</text>
      <text x="420" y="168" style={{ fontSize: 17, fontWeight: 600, fill: FG }}>2 → 1 → 3 → 4 (3 kanter)</text>
      <text x="420" y="220" style={{ fontSize: 17, fontWeight: 600, fill: "var(--theme-v-bad, #b91c1c)" }}>Setter vi sammen 1 → 2 → 4</text>
      <text x="420" y="246" style={{ fontSize: 17, fontWeight: 600, fill: "var(--theme-v-bad, #b91c1c)" }}>går vi innom 3 og 4 to ganger.</text>
    </svg>
  );
}

