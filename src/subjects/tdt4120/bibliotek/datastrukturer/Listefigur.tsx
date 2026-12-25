import { Arrows, Box, Frame, Tag, type ArrowPath } from "./Deler";
import { LIST, type Bridge, type ListStep } from "./liste";
import { BOX } from "./mal";

const nodeX = (k: number) => LIST.left + k * LIST.pitch;

function bridgePath({ from, to, side }: Bridge, y: number): ArrowPath {
  const x1 = nodeX(from) + BOX / 2, x2 = nodeX(to) + BOX / 2, [end, bend] = side === "above" ? [y - 4, y - 44] : [y + 44, y + 84];
  return { d: `M ${x1} ${end} Q ${(x1 + x2) / 2} ${bend} ${x2} ${end}` };
}
/** The pointers between the nodes. The ones back are dashed. */
const linkPaths = (keys: readonly number[], y: number, firstPrevMissing = false) => keys.slice(1).flatMap((_, k): ArrowPath[] => {
  const left = nodeX(k) + BOX + 1, right = nodeX(k + 1) - 2, next = { d: `M ${left} ${y + 10} L ${right} ${y + 10}` };
  return firstPrevMissing && k === 0 ? [next] : [next, { d: `M ${right} ${y + 30} L ${left} ${y + 30}`, dashed: true }];
});

/** The list after every change, from the top. Only the last one is clear, and it has the pointers head, x and y. */
export function ListFigure({ step: { rows, head, x, y, marked, added, removed, bridges = [], firstPrevMissing } }: { step: ListStep }) {
  return rows.map((keys, r) => {
    const now = r === rows.length - 1, top = LIST.top + r * LIST.row + 36, end = nodeX(keys.length);
    return (
      <div key={r} style={{ position: "absolute", left: 0, top: 0, opacity: now ? 1 : 0.42 }}>
        {keys.map((key, k) => <Box key={k} x={nodeX(k)} y={top} value={key} kind={now && marked?.at === k ? marked.kind : "plain"} />)}
        {now && <>
          {added !== undefined && <Box x={end} y={top} value={added} kind="key" />}
          {added !== undefined && <Tag x={end + 4} y={top + 46} role="key">x</Tag>}
          {removed !== undefined && <Box x={end} y={top} value={removed} kind="out" />}
          {x !== undefined && <Frame x={nodeX(x)} y={top} role="key" />}
          {x !== undefined && <Tag x={nodeX(x) + 4} y={top + 46} role="key">x</Tag>}
          {y !== undefined && <Frame x={nodeX(y)} y={top} role="pointer" />}
          {y !== undefined && <Tag x={nodeX(y) + 4} y={top + 46} role="pointer">y</Tag>}
          {keys.length === 0 && <Tag x={nodeX(0) + 6} y={top + 12}>NIL</Tag>}
          {head !== undefined && <Tag x={nodeX(head)} y={top - 22} role="pointer">head</Tag>}
        </>}
        <Arrows width={LIST.width} height={LIST.top + 6 * LIST.row} id={`li-arr-${r}`} paths={[...linkPaths(keys, top, now && firstPrevMissing), ...(now ? bridges.map(bridge => bridgePath(bridge, top)) : [])]} />
      </div>
    );
  });
}
