// Figurer til begrepene i dynamisk programmering, som forelesningen, oversikten og pensumoppsummeringen viser.
import { arrowHead, VARIABLE_COLOURS } from "./farger";
import { ArrowHeads } from "./Piler";
import { STAIR_COLOURS, stairCalls } from "./trapp";
import { StairTree } from "./Trappetre";

/** The subproblems of rod cutting with n = 4. An arrow goes from a subproblem to one that it uses. */
export function SubproblemGraph() {
  const pos: Record<number, readonly [x: number, y: number]> = { 4: [330, 40], 3: [150, 150], 2: [330, 150], 1: [510, 150], 0: [330, 270] };
  const R = 26;
  const edges = [[4, 3], [4, 2], [4, 1], [4, 0], [3, 2], [3, 1], [3, 0], [2, 1], [2, 0], [1, 0]];
  return (
    <svg viewBox="0 0 680 320" width="680" height="320" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delinstansgraf for stavkapping, n = 4">
      <ArrowHeads />
      {edges.map(([a, b], k) => {
        const [x1, y1] = pos[a], [x2, y2] = pos[b];
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
        return <line key={k} x1={x1 + (dx / L) * (R + 2)} y1={y1 + (dy / L) * (R + 2)} x2={x2 - (dx / L) * (R + 8)} y2={y2 - (dy / L) * (R + 8)} style={{ stroke: "#64748b", strokeWidth: 2.2 }} markerEnd={arrowHead("grey")} />;
      })}
      {Object.entries(pos).map(([k, [x, y]]) => {
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={R} style={{ fill: "var(--surface)", stroke: VARIABLE_COLOURS.n, strokeWidth: 3 }} />
            <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 600, fill: "var(--fg)" }}>{"r" + k}</text>
          </g>
        );
      })}
      <text x="330" y="312" textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: "var(--muted)" }}>Pil: delinstansen bruker svaret i enden av pilen</text>
    </svg>
  );
}

/** Longest simple path has no optimal substructure: the longest paths 1 → 2 and 2 → 4 can not be put together. */
export function LongestPathCounterexample() {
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
      {pathA.map(([a, b]) => lineOf(a, b, VARIABLE_COLOURS.j, true))}
      {pathB.map(([a, b]) => lineOf(a, b, VARIABLE_COLOURS.b, false))}
      {Object.entries(pos).map(([k, [x, y]]) => {
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={24} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2.4 }} />
            <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 600, fill: "var(--fg)" }}>{k}</text>
          </g>
        );
      })}
      <text x="420" y="60" style={{ fontSize: 17, fontWeight: 600, fill: VARIABLE_COLOURS.j }}>Lengste vei 1 → 2:</text>
      <text x="420" y="88" style={{ fontSize: 17, fontWeight: 600, fill: "var(--fg)" }}>1 → 3 → 4 → 2 (3 kanter)</text>
      <text x="420" y="140" style={{ fontSize: 17, fontWeight: 600, fill: VARIABLE_COLOURS.b }}>Lengste vei 2 → 4:</text>
      <text x="420" y="168" style={{ fontSize: 17, fontWeight: 600, fill: "var(--fg)" }}>2 → 1 → 3 → 4 (3 kanter)</text>
      <text x="420" y="220" style={{ fontSize: 17, fontWeight: 600, fill: "var(--theme-v-bad, #b91c1c)" }}>Setter vi sammen 1 → 2 → 4</text>
      <text x="420" y="246" style={{ fontSize: 17, fontWeight: 600, fill: "var(--theme-v-bad, #b91c1c)" }}>går vi innom 3 og 4 to ganger.</text>
    </svg>
  );
}

/** Overlapping subproblems: the calls for step 4 of the stairs when nothing is stored. The same subproblem has the same colour. */
export function OverlappingCalls() {
  const calls = stairCalls(4);
  const count: Record<number, number> = {};
  for (const { n } of calls) count[n] = (count[n] ?? 0) + 1;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      <StairTree calls={calls} />
      <div style={{ fontSize: 16, lineHeight: 1.7, flex: "1 1 220px" }}>
        <div><b>{calls.length} kall</b> for trinn 4.</div>
        <div>Trinn 2 kalles <b style={{ color: STAIR_COLOURS[2] }}>{count[2]} ganger</b>.</div>
        <div>Trinn 1 kalles <b style={{ color: STAIR_COLOURS[1] }}>{count[1]} ganger</b>.</div>
        <div>Trinn 0 kalles <b style={{ color: STAIR_COLOURS[0] }}>{count[0]} ganger</b>.</div>
        <div style={{ marginTop: 6, color: "var(--muted)" }}>Tallene i de små merkene viser kallrekkefølgen.</div>
      </div>
    </div>
  );
}
