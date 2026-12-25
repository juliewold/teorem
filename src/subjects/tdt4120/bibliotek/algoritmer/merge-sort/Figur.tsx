import type { CSSProperties } from "react";
import { FitFig } from "../../../../../components/lesson/StepPlayer/FitFig";
import { COLOUR, FILL } from "../../sortering/farger";
import type { MergeSortStep } from "./steg";
import { TREE_WIDTH, type Fill, type Side, type Tree, type TreeNode } from "./tre";

const CELL = 56, SPACING = 76, TOP = 46, ROW_HEIGHT = 100, MAX_SCALE = 1.15;
const COPY_LEFT = { L: 20, R: 230 }, COPY_SPACING = 70;

const cellX = (node: TreeNode, index: number) => node.x + (index - (node.cells.length - 1) / 2) * SPACING;
const rowY = (row: number) => TOP + row * ROW_HEIGHT;

const LOOKS: Record<Fill | "empty", CSSProperties> = {
  L: { border: "3px solid " + COLOUR.L, background: FILL.L, color: "var(--fg)" },
  R: { border: "3px solid " + COLOUR.R, background: FILL.R, color: "var(--fg)" },
  i: { border: "4px solid " + COLOUR.i, background: "rgba(37,99,235,0.32)", color: "var(--fg)" },
  j: { border: "4px solid " + COLOUR.j, background: "rgba(234,88,12,0.32)", color: "var(--fg)" },
  placed: { border: "3px solid var(--green)", background: "rgba(22,163,74,0.34)", color: "var(--fg)" },
  done: { border: "3px solid var(--green)", background: "rgba(22,163,74,0.22)", color: "var(--fg)" },
  used: { border: "2px dashed var(--muted)", background: "transparent", color: "var(--muted)", opacity: 0.6 },
  empty: { border: "2px dashed var(--muted)", background: "transparent", color: "var(--muted)" },
  idle: { border: "2px solid var(--line)", background: "rgba(120,120,130,0.10)", color: "var(--fg)", opacity: 0.7 },
};
const cellStyle = (fill: Fill | "empty"): CSSProperties => ({
  position: "absolute", width: CELL, height: CELL, boxSizing: "border-box", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
  fontWeight: 600, fontSize: 20, transition: "all .3s ease", ...LOOKS[fill],
});

/** The arrows between the subarrays. The ones to a merged subarray come when it is drawn. */
function Edges({ tree, nodes }: { tree: Tree; nodes: MergeSortStep["nodes"] }) {
  return tree.edges.map(({ from, to, kind }) => {
    const a = nodes[from], b = nodes[to], isSplit = kind === "split";
    if (!isSplit && !b.started) return null;
    const y1 = rowY(a.row) + CELL + 4, y2 = rowY(b.row) - 4, middle = (y1 + y2) / 2;
    return <path key={from + to} d={`M ${a.x} ${y1} C ${a.x} ${middle}, ${b.x} ${middle}, ${b.x} ${y2}`} fill="none" stroke={isSplit ? "var(--muted)" : COLOUR.L} strokeWidth={isSplit ? 1.6 : 2} markerEnd="url(#ms-arr)" opacity={isSplit ? 0.8 : 0.6} />;
  });
}

/** The tree with the splitting on the way down and the merging below it. L and R are drawn at the bottom while they are used. */
export function MergeSortFigure({ step, tree }: { step: MergeSortStep; tree: Tree }) {
  const { nodes, copies, marks, move } = step;
  const copyTop = rowY(2 * tree.depth) + CELL + 46, height = copyTop + CELL + 40;
  const copyX = (side: Side, index: number) => COPY_LEFT[side] + index * COPY_SPACING;
  const focus = step.focus ? nodes[step.focus] : null;
  /** The top middle of a cell in the tree, or in a copy. */
  const place = (on: string, index: number) => (on === "L" || on === "R"
    ? { x: copyX(on, index) + CELL / 2, y: copyTop }
    : { x: cellX(nodes[on], index), y: rowY(nodes[on].row) });

  let moveArrow = null;
  if (move && focus) {
    const { x: x1, y } = place(move.from, move.index), y1 = y - 4;
    const x2 = cellX(focus, move.to), y2 = rowY(focus.row) + CELL + 2, middle = (y1 + y2) / 2;
    moveArrow = <path d={`M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2 + 6}`} fill="none" stroke={COLOUR[move.from]} strokeWidth="3" markerEnd="url(#ms-arr-c)" />;
  }

  return (
    <div className="step-player-centered" style={{ maxWidth: TREE_WIDTH * MAX_SCALE }}>
      <FitFig w={TREE_WIDTH} h={height} maxScale={MAX_SCALE}>
        <div style={{ position: "relative", width: TREE_WIDTH, height }} aria-label="Merge-Sort: trestruktur med oppdeling og flettingen">
          <svg width={TREE_WIDTH} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
            <defs>
              <marker id="ms-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" /></marker>
              <marker id="ms-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--fg)" /></marker>
            </defs>
            <Edges tree={tree} nodes={nodes} />
            {moveArrow}
          </svg>
          {focus && <div style={{ position: "absolute", left: focus.x - (focus.cells.length * SPACING) / 2 - 8, top: rowY(focus.row) - 8, width: focus.cells.length * SPACING + 4, height: CELL + 16, boxSizing: "border-box", border: "2px dashed var(--v-d)", borderRadius: 14, pointerEvents: "none" }} />}
          {Object.values(nodes).filter(node => node.kind === "split" || node.started).map(node => {
            const top = rowY(node.row);
            return (
              <div key={node.id}>
                {step.children.includes(node.id) && <div style={{ position: "absolute", left: node.x - (node.cells.length * SPACING) / 2 - 6, top: top - 6, width: node.cells.length * SPACING + 4, height: CELL + 12, boxSizing: "border-box", border: "2px dotted var(--muted)", borderRadius: 14, pointerEvents: "none" }} />}
                {node.cells.map(({ value, fill }, index) => <div key={index} style={{ ...cellStyle(value === null ? "empty" : fill), left: cellX(node, index) - CELL / 2, top }}>{value}</div>)}
                {/* The positions, under the whole array at the top */}
                {node.row === 0 && node.cells.map((_, index) => <div key={index} style={{ position: "absolute", left: cellX(node, index) - 10, top: top + CELL + 4, width: 20, textAlign: "center", fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{node.start + index}</div>)}
              </div>
            );
          })}
          {copies && (["L", "R"] as const).map(side => {
            const { values, fills } = copies[side];
            return (
              <div key={side}>
                <div style={{ position: "absolute", left: COPY_LEFT[side], top: copyTop - 30, fontWeight: 600, fontSize: 18, color: COLOUR[side] }}>{side}</div>
                {values.map((value, index) => (
                  <div key={index}>
                    <div style={{ ...cellStyle(fills?.[index] ?? side), left: copyX(side, index), top: copyTop }}>{value}</div>
                    <div style={{ position: "absolute", left: copyX(side, index) + CELL / 2 - 10, top: copyTop + CELL + 4, width: 20, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>{index + 1}</div>
                  </div>
                ))}
                <div style={{ ...cellStyle("empty"), left: copyX(side, values.length), top: copyTop, opacity: 0.5, fontSize: 18 }}>∞</div>
              </div>
            );
          })}
          {/* The pointers. Two at the same cell stand side by side. */}
          {marks.map(({ on, index, name }) => {
            const here = marks.filter(mark => mark.on === on && mark.index === index);
            const { x: middle, y } = place(on, index), x = middle + (here.findIndex(mark => mark.name === name) - (here.length - 1) / 2) * 30;
            return (
              <div key={on + name}>
                <div style={{ position: "absolute", left: x - 15, top: y - 42, width: 30, height: 24, boxSizing: "border-box", borderRadius: 999, border: "2px solid " + COLOUR[name], background: FILL[name], color: COLOUR[name], fontWeight: 600, fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center" }}>{name}</div>
                <div style={{ position: "absolute", left: x - 1, top: y - 18, width: 2, height: 14, background: COLOUR[name] }} />
              </div>
            );
          })}
        </div>
      </FitFig>
    </div>
  );
}
