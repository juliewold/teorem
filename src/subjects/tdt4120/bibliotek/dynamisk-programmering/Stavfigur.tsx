import { LENGTH_COLOURS, tint, VARIABLE_COLOURS } from "./farger";
import type { Prices, RodCut } from "./stavkapping";

const FG = "var(--fg)";

/** The rod, with one square for each cm. A cut divides it in two, and each part has the colour of its length. With `prices`, the prices are below. */
export function Rod({ n, i, t, rest, x, y, prices }: RodCut & { x: number; y: number; prices?: Prices }) {
  const unit = 58, left = n - (i ?? 0), cut = x + (i ?? 0) * unit;
  const first = i === null ? FG : LENGTH_COLOURS[i], second = i === null ? FG : LENGTH_COLOURS[left];
  return (
    <g>
      <text x={x} y={y - 40} style={{ fontSize: 16, fontWeight: 600, fill: FG }}>Staven: {n} cm</text>
      {Array.from({ length: n }, (_, k) => {
        const colour = i !== null && k < i ? first : second;
        return <rect key={k} x={x + k * unit} y={y} width={unit} height={44} style={{ fill: i === null ? "var(--surface)" : tint(colour, 24), stroke: colour, strokeWidth: 2.4 }} />;
      })}
      {i !== null && i < n && <line x1={cut} y1={y - 12} x2={cut} y2={y + 56} style={{ stroke: FG, strokeWidth: 3, strokeDasharray: "6 4" }} />}
      {i !== null && <text x={x + (i * unit) / 2} y={y - 12} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: first }}>{i} cm</text>}
      {i !== null && left > 0 && <text x={cut + 8} y={y - 12} textAnchor="start" style={{ fontSize: 15, fontWeight: 600, fill: second }}>{left} cm igjen</text>}
      {prices && i !== null && <text x={cut - 4} y={y + 72} textAnchor="end" style={{ fontSize: 15, fontWeight: 600, fill: first }}>p[{i}] = {prices[i]} kr</text>}
      {prices && i !== null && rest !== undefined && left > 0 && <text x={cut + 4} y={y + 72} textAnchor="start" style={{ fontSize: 15, fontWeight: 600, fill: second }}>r[{left}] = {rest} kr</text>}
      {t !== undefined && i !== null && <text x={x + n * unit + 14} y={y + 26} style={{ fontSize: 16, fontWeight: 600, fill: VARIABLE_COLOURS.t }}>t = {t}</text>}
    </g>
  );
}
