import { VARIABLE_COLOURS } from "./farger";
import { STAIR_COLOURS, type StairCall } from "./trapp";

const R = 22, OFF = "#cbd5e1";

type StairTreeProps = { calls: readonly StairCall[]; height?: number; looked?: readonly number[]; skipped?: readonly number[]; numbered?: boolean };
/** The calls, each in the colour of its step. The number in the corner is the order they are made in. It is shown when the tree is `numbered`. `looked` found a stored answer, and `skipped` are never made. */
export function StairTree({ calls, height = 300, looked = [], skipped = [], numbered = true }: StairTreeProps) {
  return (
    <svg viewBox={`0 0 460 ${height}`} width={460} height={height} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img">
      {calls.map(({ id, parent, x, y }) => {
        if (parent === null) return null;
        const off = skipped.includes(id);
        return <line key={id} x1={calls[parent].x} y1={calls[parent].y + R} x2={x} y2={y - R} style={{ stroke: off ? OFF : "var(--fg)", strokeWidth: 1.8, strokeDasharray: off ? "4 4" : undefined }} />;
      })}
      {calls.map(({ id, n, x, y }) => {
        const hit = looked.includes(id), off = skipped.includes(id), colour = off ? OFF : STAIR_COLOURS[n];
        return (
          <g key={id}>
            <circle cx={x} cy={y} r={R} style={{ fill: hit ? "transparent" : "var(--surface)", stroke: colour, strokeWidth: 3, strokeDasharray: hit || off ? "4 3" : undefined }} />
            <text x={x} y={y + 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 600, fill: off ? "var(--muted)" : colour }}>{n}</text>
            {numbered && !off && <g>
              <circle cx={x - R + 2} cy={y - R + 2} r={9} style={{ fill: "var(--fg)", stroke: "var(--surface)", strokeWidth: 1.4 }} />
              <text x={x - R + 2} y={y - R + 6} textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: "var(--surface)" }}>{id + 1}</text>
            </g>}
            {hit && <text x={x} y={y + R + 15} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: VARIABLE_COLOURS.b }}>slå opp</text>}
          </g>
        );
      })}
    </svg>
  );
}
