import { chip, QUIET_CHIP, roleText } from "../../gradighet/farger";
import { wayTo, type HuffmanTree } from "../../gradighet/huffmantre";
import type { DecodeStep } from "./steg";

const R = 21, LEFT = 20, BIT = 36, MESSAGE_Y = 50;
const columnX = (slot: number) => 70 + slot * 105, rowY = (row: number) => 246 - row * 48;

/** The bits. The one that is read has a thick line and an arrow, and the ones before it are faint. */
function Bits({ bits, i }: { bits: string; i: number }) {
  return [...bits].map((bit, k) => {
    const x = LEFT + k * BIT, middle = x + BIT / 2, current = k + 1 === i, look = k < i ? chip("C") : QUIET_CHIP;
    return (
      <g key={k} opacity={k + 1 < i ? 0.5 : 1}>
        <rect x={x + 2} y={8} width={BIT - 4} height="28" rx="6" style={{ fill: look.background, stroke: look.border, strokeWidth: current ? 3.5 : 2 }} />
        <text x={middle} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: look.color }}>{bit}</text>
        <text x={middle} y={54} textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: "var(--muted)" }}>{k + 1}</text>
        {current && <path d={`M ${middle - 5} 6 L ${middle + 5} 6 L ${middle} 12 Z`} style={{ fill: look.border }} />}
      </g>
    );
  });
}

function Message({ printed, final }: DecodeStep) {
  const { background, border, color } = chip(final ? "ok" : "tegn");
  return (
    <g>
      <text x={LEFT} y={MESSAGE_Y + 22} style={{ fontSize: 14, fontWeight: 600, fill: "var(--fg)" }}>Melding:</text>
      {!printed && <text x={112} y={MESSAGE_Y + 22} style={{ fontSize: 14, fill: "var(--muted)" }}>ingenting ennå</text>}
      {[...printed].map((character, k) => (
        <g key={k}>
          <rect x={112 + k * 32} y={MESSAGE_Y} width="28" height="28" rx="6" style={{ fill: background, stroke: border, strokeWidth: 2 }} />
          <text x={126 + k * 32} y={MESSAGE_Y + 20} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: color }}>{character}</text>
        </g>
      ))}
    </g>
  );
}

/** The tree. The way to the node we are at is clear, and the rest is faint. */
function Tree({ tree, node, edge }: { tree: HuffmanTree } & Pick<DecodeStep, "node" | "edge">) {
  const { nodes } = tree, names = Object.keys(nodes), path = node === null ? names : wayTo(tree, node).path;
  return (
    <g>
      {names.flatMap(name => (nodes[name].kids ?? []).map((kid, bit) => {
        const x1 = columnX(nodes[name].slot), y1 = rowY(nodes[name].row), x2 = columnX(nodes[kid].slot), y2 = rowY(nodes[kid].row);
        const length = Math.hypot(x2 - x1, y2 - y1), dx = (x2 - x1) / length * R, dy = (y2 - y1) / length * R;
        const followed = edge?.[0] === name && edge[1] === kid, look = chip("C");
        return (
          <g key={kid} opacity={path.includes(name) && path.includes(kid) ? 1 : 0.5}>
            <line x1={x1 + dx} y1={y1 + dy} x2={x2 - dx} y2={y2 - dy} style={{ stroke: followed ? look.border : "var(--fg)" }} strokeWidth={followed ? 4 : 2} />
            <text x={(x1 + x2) / 2 + (bit === 0 ? -9 : 9)} y={(y1 + y2) / 2 + 5} textAnchor={bit === 0 ? "end" : "start"} style={{ fontSize: 15, fontWeight: 600, fill: followed ? look.color : "var(--fg)" }}>{bit}</text>
          </g>
        );
      }))}
      {names.map(name => {
        const { frequency, kids, slot, row } = nodes[name], x = columnX(slot), y = rowY(row), current = name === node;
        const { background, border, color } = current ? chip("x") : QUIET_CHIP;
        return (
          <g key={name} opacity={path.includes(name) ? 1 : 0.5}>
            <circle cx={x} cy={y} r={R} style={{ fill: background, stroke: border }} strokeWidth={current ? 4 : 2} />
            <text x={x} y={y + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: color }}>{frequency}</text>
            {!kids && <text x={x} y={y + R + 20} textAnchor="middle" style={{ fontSize: 17, fontWeight: 600, fill: roleText("tegn") }}>{name}</text>}
          </g>
        );
      })}
    </g>
  );
}

export function DecodeFigure({ tree, bits, step }: { tree: HuffmanTree; bits: string; step: DecodeStep }) {
  return (
    <svg viewBox="0 0 455 306" width="455" height="306" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Bitstrengen, treet og meldingen i Decode-PFC">
      <Bits bits={bits} i={step.i} />
      <Message {...step} />
      <Tree tree={tree} node={step.node} edge={step.edge} />
    </svg>
  );
}
