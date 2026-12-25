import { LENGTH_COLOURS, onTint, tint, VARIABLE_COLOURS } from "./farger";
import type { RecursionStep } from "./kuttrekursjon";
import { ArrowHeads } from "./Piler";
import type { Call, Prices } from "./stavkapping";
import { Rod } from "./Stavfigur";

const R = 17;

/** A leaf gets the next place in the row, and a call with kids is above the middle of them. */
function places(calls: readonly Call[]) {
  const x: number[] = [];
  let leaves = 0;
  const place = ({ id, kids }: Call): number => {
    const below = kids.map(kid => place(calls[kid]));
    return x[id] = below.length ? below.reduce((sum, at) => sum + at, 0) / below.length : 30 + 62 * leaves++;
  };
  place(calls[0]);
  return calls.map(call => ({ ...call, x: x[call.id], y: 40 + call.depth * 50 }));
}

/** The calls, the stored answers and the rod. The call we are at is orange, and the others have the colour of their length. */
export function CallTreeFigure({ step, calls, prices }: { step: RecursionStep; calls: readonly Call[]; prices: Prices }) {
  const nodes = places(calls), { cache } = step, width = cache ? 700 : 520;
  const stored = cache ? Object.entries(cache).map(([n, q]) => [Number(n), q]) : [];
  return (
    <svg viewBox={`0 0 ${width} 420`} width={width} height="420" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Kalltreet for CUT-ROD">
      <ArrowHeads />
      {nodes.map(({ id, parent, x, y }) => {
        if (parent === null) return null;
        const off = step.skipped.includes(id) || step.state[id] === undefined;
        return <line key={id} x1={nodes[parent].x} y1={nodes[parent].y + R} x2={x} y2={y - R} style={{ stroke: off ? "#cbd5e1" : "var(--fg)", strokeWidth: 1.7, strokeDasharray: off ? "4 4" : undefined }} />;
      })}
      {nodes.map(({ id, n, x, y }) => {
        const looked = step.looked.includes(id), off = step.state[id] === undefined && !looked, active = step.call === id;
        const colour = active ? VARIABLE_COLOURS.j : LENGTH_COLOURS[n], value = step.value[id];
        return (
          <g key={id} style={{ opacity: off ? 0.35 : 1 }}>
            <circle cx={x} cy={y} r={R} style={{ fill: active ? tint(VARIABLE_COLOURS.j, 24) : looked ? "transparent" : "var(--surface)", stroke: colour, strokeWidth: active || looked ? 3.2 : 2, strokeDasharray: looked || off ? "4 3" : undefined }} />
            <text x={x} y={y + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: active ? onTint(colour) : colour }}>{n}</text>
            {value !== undefined && <text x={x + R + 3} y={y + 5} style={{ fontSize: 13, fontWeight: 600, fill: LENGTH_COLOURS[n] }}>{value}</text>}
            {looked && <text x={x} y={y + R + 13} textAnchor="middle" style={{ fontSize: 12, fontWeight: 600, fill: VARIABLE_COLOURS.b }}>slå opp</text>}
          </g>
        );
      })}
      {cache && (
        <g>
          <rect x={522} y={58} width={160} height={40 + stored.length * 30} rx={10} style={{ fill: "var(--surface)", stroke: VARIABLE_COLOURS.key, strokeWidth: 2.4 }} />
          <text x={602} y={82} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: VARIABLE_COLOURS.key }}>cache</text>
          {stored.map(([n, q], k) => (
            <g key={n}>
              <text x={550} y={118 + k * 30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: LENGTH_COLOURS[n] }}>n={n}</text>
              <text x={590} y={118 + k * 30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: "var(--fg)" }}>→</text>
              <text x={625} y={118 + k * 30} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: LENGTH_COLOURS[n] }}>{q} kr</text>
            </g>
          ))}
        </g>
      )}
      <Rod {...step.rod} x={40} y={334} prices={prices} />
    </svg>
  );
}
