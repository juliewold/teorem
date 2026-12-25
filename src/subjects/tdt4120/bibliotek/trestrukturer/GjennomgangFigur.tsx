import { WALK_TREE, type WalkView } from "./gjennomgang";
import { edgesOf } from "./soketre";
import { PointersAbove, TreeEdge, TreeNode } from "./Trenode";

export const WALK_HEIGHT = 290;
const NODE = 46;
const PLACES: Record<number, readonly [x: number, y: number]> = { 4: [350, 48], 2: [180, 132], 6: [520, 132], 1: [96, 220], 3: [264, 220], 5: [436, 220], 7: [604, 220] };
const at = (key: number) => ({ x: PLACES[key][0], y: PLACES[key][1] });
const above = (key: number) => ({ x: at(key).x, y: at(key).y - NODE / 2 });

export function WalkFigure({ view: { x, y, printed = [], path, result, label } }: { view: WalkView }) {
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 280 }}>
      <svg width={700} height={280} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {edgesOf(WALK_TREE).map(([parent, child]) => (
          <TreeEdge key={child} from={{ x: at(parent).x, y: at(parent).y + NODE / 2 }} to={above(child)}
            onPath={path.includes(parent) && path.includes(child)} pathColour="var(--v-ptr)" />
        ))}
      </svg>
      {Object.keys(PLACES).map(Number).map(key => <TreeNode key={key} {...at(key)} size={NODE} role={printed.includes(key) || result === key ? "ok" : "t"} text={String(key)} fs={19} />)}
      <PointersAbove x={x} y={y} at={above} />
      <div style={{ position: "absolute", left: 0, top: 254, width: 700, fontSize: 16, fontWeight: 600, color: "var(--fg)" }}>{label}</div>
    </div>
  );
}
