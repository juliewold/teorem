import { onRoleTint, QUIET_CHIP, roleText, roleTint } from "../../gradighet/farger";
import { wayTo, type HuffmanTree } from "../../gradighet/huffmantre";
import { stepText } from "../../gradighet/tekst";
import type { HuffmanStep } from "./steg";

const R = 22;
const columnX = (slot: number) => 60 + slot * 105, rowY = (row: number) => 196 - row * 50;

/** The tree so far. Every node has the same place in all steps. A tree that is merged into another one is faint. */
export function HuffmanFigure({ tree, step }: { tree: HuffmanTree; step: HuffmanStep }) {
  const { nodes } = tree, { made, queue, path = [] } = step;
  return (
    <svg viewBox="0 0 436 270" style={{ display: "block", margin: "0 auto", width: "100%", maxWidth: 436, height: "auto", overflow: "visible" }} role="img" aria-label="Huffman-treet">
      {made.flatMap(name => (nodes[name].kids ?? []).map((kid, bit) => {
        const x1 = columnX(nodes[name].slot), y1 = rowY(nodes[name].row), x2 = columnX(nodes[kid].slot), y2 = rowY(nodes[kid].row);
        const onPath = path.includes(name) && path.includes(kid), colour = onPath ? roleText("C") : "var(--fg)";
        return (
          <g key={kid}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: colour }} strokeWidth={onPath ? 4 : 2} />
            <text x={(x1 + x2) / 2 + (bit === 0 ? -10 : 10)} y={(y1 + y2) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: colour }}>{bit}</text>
          </g>
        );
      }))}
      {made.map(name => {
        const { frequency, kids, slot, row } = nodes[name], x = columnX(slot), y = rowY(row), strong = step.strong === name;
        const role = step.roles[name] ?? (queue.includes(name) ? "Q" : undefined);
        return (
          <g key={name} opacity={kids && !role && !step.final ? 0.4 : 1}>
            {role && "xyz".includes(role) && <text x={x} y={y - R - 7} textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: roleText(role) }}>{role}</text>}
            <circle cx={x} cy={y} r={R} style={{ fill: role ? roleTint(role, 12) : QUIET_CHIP.background, stroke: role ? roleText(role) : QUIET_CHIP.border }} strokeWidth={strong ? 4 : 2.5} />
            <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="600" style={{ fill: role ? onRoleTint(role) : QUIET_CHIP.color }}>{frequency}</text>
            {!kids && <text x={x} y={y + R + 20} textAnchor="middle" fontSize="18" fontWeight="600" style={{ fill: roleText("tegn") }}>{name}</text>}
            {!kids && step.codes && <text x={x} y={y + R + 42} textAnchor="middle" fontSize="16" fontWeight="600" style={{ fill: roleText("C") }}>{wayTo(tree, name).bits}</text>}
          </g>
        );
      })}
    </svg>
  );
}

/** The formula, the table or the queue, below the tree. */
export function HuffmanDetails({ tree, step }: { tree: HuffmanTree; step: HuffmanStep }) {
  const { formula, table, queue, roles } = step;
  return (
    <div>
      {formula && <div style={{ textAlign: "center", fontSize: 17, fontWeight: 600, margin: "2px 0 6px" }}>{stepText(formula, true)}</div>}
      {table && (
        <div style={{ overflowX: "auto", margin: "0 0 4px" }}>
          <table className="tab" style={{ margin: "0 auto", fontSize: 13 }}>
            <thead><tr>{table[0].map((name, k) => <th key={k}>{name}</th>)}</tr></thead>
            <tbody>{table.slice(1).map((row, i) => <tr key={i}>{row.map((value, k) => <td key={k} style={{ fontWeight: k === 0 ? 600 : 400, padding: "1px 6px" }}>{value}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {!table && queue.length > 0 && (
        <div>
          <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600, marginBottom: 4 }}>Prioritetskø Q (minst frekvens først)</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {queue.map(name => {
              const role = roles[name] ?? "Q";
              return <span key={name} style={{ border: `2px solid ${roleText(role)}`, background: roleTint(role, 12), color: onRoleTint(role), borderRadius: 10, padding: "2px 8px", fontWeight: 600 }}>{name} = {tree.nodes[name].frequency}</span>;
            })}
          </div>
        </div>
      )}
    </div>
  );
}
