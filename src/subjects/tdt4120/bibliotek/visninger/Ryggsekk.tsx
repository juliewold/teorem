import { KNAPSACK, knapsackHeight } from "./ryggsekkmaal";

const { width, top, pocket } = KNAPSACK;
const LINE = "var(--v-z)", SURFACE = "var(--surface)";
const tint = (colour: string, percent: number) => `color-mix(in srgb, ${colour} ${percent}%, transparent)`;

/** What is in the knapsack of an item. `label` is the two lines in the piece. A part of an item is striped. */
export type KnapsackPiece = { item: number; weight: number; label: readonly [string, string]; colour: string; textColour?: string; part?: boolean };
type KnapsackProps = {
  x: number; y: number; capacity: number;
  /** From the bottom and up. */
  pieces: readonly KnapsackPiece[];
  /** Pixels for each unit of weight. */
  unit?: number;
  /** The unit of the weight in the texts, for example " kg". */
  suffix?: string;
  /** Must be unique on the page when there are parts, because the stripes are found by id. */
  id?: string;
};

/** A knapsack with the items stacked from the bottom. The free space is dashed, and the texts below say how much is used and left. */
export function Knapsack({ x, y, capacity, pieces, unit = KNAPSACK.unit, suffix = "", id = "knapsack" }: KnapsackProps) {
  const bottom = y + knapsackHeight(capacity, unit), right = x + width, middle = x + width / 2;
  const used = pieces.reduce((sum, piece) => sum + piece.weight, 0), free = (capacity - used) * unit;
  const parts = pieces.filter(piece => piece.part);
  const above = (k: number) => pieces.slice(0, k + 1).reduce((sum, piece) => sum + piece.weight * unit, 0);
  const strap = (left: number) => <rect x={left} y={y + 34} width={10} height={bottom - y - 56} rx={5} style={{ fill: SURFACE, stroke: LINE, strokeWidth: 2 }} />;
  return (
    <g>
      {parts.length > 0 && (
        <defs>
          {parts.map(({ item, colour }) => (
            <pattern key={item} id={`${id}-h${item}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="7" height="7" style={{ fill: tint(colour, 22) }} />
              <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: colour }} strokeWidth="3" />
            </pattern>
          ))}
        </defs>
      )}
      {strap(x - 7)}
      {strap(right - 3)}
      <path d={`M${x + 40},${y + 6} Q${middle},${y - 44} ${right - 40},${y + 6}`} style={{ fill: "none", stroke: LINE, strokeWidth: 4, strokeLinecap: "round" }} />
      <path d={`M${x},${bottom} L${x},${y + 36} Q${x},${y} ${x + 36},${y} L${right - 36},${y} Q${right},${y} ${right},${y + 36} L${right},${bottom} Z`} style={{ fill: SURFACE, stroke: LINE, strokeWidth: 3, strokeLinejoin: "round" }} />
      {free > 0 && (
        <g>
          <rect x={x + 10} y={y + top + 2} width={width - 20} height={free - 4} rx={7} style={{ fill: "none", stroke: "#94a3b8", strokeWidth: 2, strokeDasharray: "5 4" }} />
          <text x={middle} y={y + top + free / 2 + 5} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--muted)" }}>{`ledig ${capacity - used}${suffix}`}</text>
        </g>
      )}
      {pieces.map(({ item, weight, label, colour, textColour = colour, part }, k) => {
        const height = weight * unit, pieceY = bottom - pocket - above(k);
        return (
          <g key={item}>
            <rect x={x + 10} y={pieceY + 2} width={width - 20} height={height - 4} rx={7} style={{ fill: part ? `url(#${id}-h${item})` : tint(colour, 22), stroke: colour, strokeWidth: 2.4 }} />
            {part && <rect x={middle - 50} y={pieceY + height / 2 - 24} width={100} height={50} rx={7} style={{ fill: SURFACE, stroke: colour, strokeWidth: 1.2 }} />}
            <text x={middle} y={pieceY + height / 2 - 2} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: `color-mix(in srgb, ${textColour} 60%, var(--fg))` }}>{label[0]}</text>
            <text x={middle} y={pieceY + height / 2 + 14} textAnchor="middle" style={{ fontSize: 12, fontWeight: 600, fill: "var(--fg)" }}>{label[1]}</text>
          </g>
        );
      })}
      <line x1={x} y1={bottom - pocket} x2={right} y2={bottom - pocket} style={{ stroke: LINE, strokeWidth: 2 }} />
      <rect x={x + 8} y={bottom - pocket + 7} width={width - 16} height={pocket - 14} rx={8} style={{ fill: tint(LINE, 6), stroke: LINE, strokeWidth: 2 }} />
      <text x={middle} y={bottom + 20} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--fg)" }}>{`brukt ${used} av ${capacity}${suffix}`}</text>
      <text x={middle} y={bottom + 38} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--fg)" }}>{`igjen ${capacity - used}${suffix}`}</text>
    </g>
  );
}
