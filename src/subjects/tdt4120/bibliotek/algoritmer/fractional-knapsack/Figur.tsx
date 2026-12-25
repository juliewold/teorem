import { DivisibleKnapsack } from "../../gradighet/Delbarsekk";
import { chip, itemRole, roleFill, roleText } from "../../gradighet/farger";
import type { FractionalItem, FractionalStep } from "./steg";

const UNIT = 11; // piksler per kg, både i sekken og i gjenstandene
const LEFT = 170, TOP = 52, ROW = 100;
const oneDecimal = (x: number) => Math.round(x * 10) / 10;

function ItemRow({ item, value, weight, taken, current, y }: FractionalItem & { item: number; taken: number; current: boolean; y: number }) {
  const role = itemRole(item), colour = chip(role).border, whole = taken === weight;
  const status = current ? "vurderes" : taken === 0 ? "ingen plass" : whole ? "tatt hel" : `tatt ${oneDecimal(taken)} av ${weight} kg`;
  return (
    <g opacity={taken === 0 && !current ? 0.6 : 1}>
      <text x={LEFT} y={y + 12} style={{ fontSize: 13, fontWeight: 600, fill: roleText(role) }}>{`Gjenstand ${item} · ${oneDecimal(value / weight)} kr/kg`}</text>
      {current && <rect x={LEFT - 6} y={y + 18} width={weight * UNIT + 12} height="30" rx="8" style={{ fill: "none", stroke: colour, strokeWidth: 2.5 }} />}
      <rect x={LEFT} y={y + 22} width={weight * UNIT} height="22" rx="5" style={{ fill: "var(--surface)", stroke: colour, strokeWidth: 1.6, strokeDasharray: whole ? undefined : "5 4" }} />
      {taken > 0 && <rect x={LEFT} y={y + 22} width={taken * UNIT} height="22" rx="5" style={{ fill: whole ? roleFill(role) : `url(#fkh${item - 1})`, stroke: colour, strokeWidth: 1.6 }} />}
      <text x={LEFT} y={y + 64} style={{ fontSize: 13, fontWeight: 600, fill: current ? "var(--fg)" : taken > 0 ? roleText(role) : "var(--muted)" }}>{status}</text>
    </g>
  );
}

type FractionalProps = { items: readonly FractionalItem[]; step: FractionalStep };
/** The knapsack, and the items beside it on the same scale. A whole item is filled, a part is striped, and what is left is dashed. */
export function FractionalFigure({ items, capacity, step }: FractionalProps & { capacity: number }) {
  const { order, taken, value, current } = step;
  return (
    <svg viewBox="0 0 380 380" width="380" height="380" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label={`Sekken på ${capacity} kg og gjenstandene, med det som er tatt`}>
      <defs>
        {items.map((_, i) => (
          <pattern key={i} id={`fkh${i}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="7" height="7" style={{ fill: roleFill(itemRole(i + 1)) }} />
            <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: chip(itemRole(i + 1)).border }} strokeWidth="3" />
          </pattern>
        ))}
      </defs>
      <text x={16} y="22" style={{ fontSize: 15, fontWeight: 600, fill: "var(--fg)" }}>Sekken: {capacity} kg</text>
      <text x={370} y="22" textAnchor="end" style={{ fontSize: 15, fontWeight: 600, fill: roleText("verdi") }}>verdi {oneDecimal(value)}</text>
      <DivisibleKnapsack x={16} y={TOP} capacity={capacity} unit={UNIT} id="fk7" items={order.filter(item => taken[item - 1] > 0).map(item => ({ item, taken: taken[item - 1], weight: items[item - 1].weight }))} />
      {order.map((item, k) => <ItemRow key={item} item={item} {...items[item - 1]} taken={taken[item - 1]} current={current === item} y={TOP + k * ROW} />)}
    </svg>
  );
}

export function ItemTable({ items, step }: FractionalProps) {
  return (
    <table className="tab" style={{ margin: "0 0 4px", fontSize: 14 }}>
      <thead><tr><th>Gjenstand</th><th>v</th><th>w (kg)</th><th>v / w</th></tr></thead>
      <tbody>
        {step.order.map(item => {
          const { value, weight } = items[item - 1];
          return (
            <tr key={item}>
              <td style={{ fontWeight: 600, color: roleText(itemRole(item)) }}>{item}</td>
              <td>{value}</td>
              <td>{weight}</td>
              <td>{oneDecimal(value / weight)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
