import { IndexChip, Label, ValueChip } from "../visninger/Brikker";
import { chip, roleColour } from "./farger";
import { cellRole, keyText, pillRole, type HeapView } from "./haug";
import { Pointer, TreeEdge, TreeNode } from "./Trenode";

export const HEAP_HEIGHT = 440;
const WIDTH = 700;
const CELL = 64, GAP = 14, ROW_Y = 40;                    // the array, with room for the pointers above it
const TREE_Y = 206, LEVEL = 76, NODE = 52;                // the tree, with round nodes

/** The middle of a position in an array with n positions. */
function cellX(p: number, n: number) {
  const total = n * CELL + (n - 1) * GAP;
  return (WIDTH - total) / 2 + (p - 1) * (CELL + GAP) + CELL / 2;
}
/** The middle of a node. Position p is on level ⌊lg p⌋. */
function nodeAt(p: number) {
  const depth = Math.floor(Math.log2(p)), onLevel = 2 ** depth;
  return { x: ((p - onLevel + 0.5) / onLevel) * WIDTH, y: TREE_Y + depth * LEVEL + NODE / 2 };
}

/** The heap as an array and as a tree. The same position has the same colours in both. */
export function HeapFigure({ view }: { view: HeapView }) {
  const { ids, keys, size, capacity, sortedFrom, at, swap, returned } = view;
  const positions = ids.map((id, index) => {
    const p = index + 1, role = cellRole(p, view);
    return { id, p, role, text: keyText(keys[id]), index: chip(pillRole(p, view)), pointers: Object.keys(at).filter(name => at[name] === p) };
  });
  const inHeap = positions.slice(0, size);
  const below = ROW_Y + CELL;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: WIDTH, height: HEAP_HEIGHT }}>
      <svg width={WIDTH} height={HEAP_HEIGHT} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <marker id="hp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={roleColour("bytt")} />
          </marker>
        </defs>
        {inHeap.slice(1).map(({ p }) => {
          const parent = nodeAt(p >> 1), child = nodeAt(p);
          return <TreeEdge key={p} from={{ x: parent.x, y: parent.y + NODE / 2 }} to={{ x: child.x, y: child.y - NODE / 2 }} />;
        })}
        {swap && <SwapArc from={cellX(swap[0], capacity)} to={cellX(swap[1], capacity)} y={below + 34} />}
      </svg>
      {sortedFrom !== null && (
        <div style={{ position: "absolute", left: cellX(sortedFrom, capacity) - CELL / 2 - 6, top: ROW_Y - 8, width: cellX(capacity, capacity) - cellX(sortedFrom, capacity) + CELL + 12, height: CELL + 16, boxSizing: "border-box", border: "2px solid " + roleColour("ok"), borderRadius: 12 }} />
      )}
      {positions.map(({ id, p, role, text }) => (
        <ValueChip key={id} x={cellX(p, capacity) - CELL / 2} y={ROW_Y} w={CELL} h={CELL} look={chip(role)} text={text} fs={24} dashed={role === "dim"} opacity={role === "dim" ? 0.6 : 1} />
      ))}
      {positions.map(({ p, index }) => <IndexChip key={p} x={cellX(p, capacity) - 16} y={below + 8} w={32} h={24} look={index} text={p} fs={13} />)}
      {positions.flatMap(({ p, pointers }) => pointers.map((name, k) => <Pointer key={name} x={cellX(p, capacity) - 15 + (k - (pointers.length - 1) / 2) * 34} y={ROW_Y - 26} name={name} />))}
      {inHeap.flatMap(({ p, pointers }) => pointers.map((name, k) => <Pointer key={name} x={nodeAt(p).x + NODE / 2 + 6} y={nodeAt(p).y - NODE / 2 + 14 + k * 24} name={name} />))}
      {swap && <Label x={(cellX(swap[0], capacity) + cellX(swap[1], capacity)) / 2} y={below + 62} text="bytt" col="var(--fg)" fs={14} w={80} />}
      {inHeap.map(({ id, p, role, text }) => <TreeNode key={id} {...nodeAt(p)} size={NODE} role={role} text={text} fs={20} />)}
      {inHeap.map(({ p, index }) => <IndexChip key={p} x={nodeAt(p).x - NODE / 2 - 38} y={nodeAt(p).y - 12} w={30} h={24} look={index} text={p} fs={13} />)}
      {/* The returned value stands alone, so that it does not look like a part of the heap. */}
      {returned !== undefined && (
        <>
          <Label x={638} y={120} text="returnert" col="var(--fg)" fs={13} w={100} />
          <ValueChip x={610} y={148} w={CELL} h={CELL} look={chip("ok")} text={returned} fs={24} />
        </>
      )}
      <Label x={4} y={ROW_Y + 10} text="A" col="var(--muted)" fs={13} w={24} align="left" />
      <Label x={4} y={TREE_Y + 4} text="Heap" col="var(--muted)" fs={13} w={60} align="left" />
    </div>
  );
}

function SwapArc({ from, to, y }: { from: number; to: number; y: number }) {
  return <path d={`M ${from} ${y} Q ${(from + to) / 2} ${y + 46} ${to} ${y}`} fill="none" stroke={roleColour("bytt")} strokeWidth={2.5} markerEnd="url(#hp-arrow)" />;
}
