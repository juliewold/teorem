import { ValueChip } from "../visninger/Brikker";
import { chip } from "./farger";
import { edgesOf, layoutOf, type SearchTree } from "./soketre";
import { Pointer, PointersAbove, TreeEdge, TreeNode } from "./Trenode";

export const SEARCH_TREE_HEIGHT = 340;
const WIDTH = 700, TOP = 100, LEVEL = 92, NODE = 52, INPUT = 48;

/** The tree is the finished one, so that a node keeps its place when more are inserted. `present` are the nodes to show. */
export type SearchTreeView = {
  tree: SearchTree; present: readonly number[]; path: readonly number[];
  /** The keys to insert and how many of them are in the tree, or the key we look for. They stand above the tree. */
  input: { keys: readonly number[]; done: number } | { search: number };
  x?: number | null; y?: number | null; z?: number;
  /** The nodes that are the result. */
  result?: readonly number[];
};

export function SearchTreeFigure({ view: { tree, present, path, input, x = null, y = null, z, result = [] } }: { view: SearchTreeView }) {
  const { places } = layoutOf(tree);
  const at = (key: number) => ({ x: 30 + places[key].x * (WIDTH - 60), y: TOP + places[key].depth * LEVEL });
  const pointsTo = (key: number | null) => (key !== null && present.includes(key) ? key : null);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: WIDTH, height: SEARCH_TREE_HEIGHT }}>
      <svg width={WIDTH} height={SEARCH_TREE_HEIGHT} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {edgesOf(tree).filter(([parent, child]) => present.includes(parent) && present.includes(child)).map(([parent, child]) => (
          <TreeEdge key={child} from={{ x: at(parent).x, y: at(parent).y + NODE / 2 }} to={{ x: at(child).x, y: at(child).y - NODE / 2 }}
            onPath={path.includes(parent) && path.includes(child)} />
        ))}
      </svg>
      {"search" in input ? (
        <>
          <ValueChip x={WIDTH / 2 - INPUT / 2} y={4} w={INPUT} h={INPUT} look={chip("k")} text={input.search} fs={18} />
          <Pointer x={WIDTH / 2 + 30} y={18} name="k" />
        </>
      ) : input.keys.map((key, index) => (
        <ValueChip key={key} x={WIDTH / 2 + (index - (input.keys.length - 1) / 2) * 78 - INPUT / 2} y={4} w={INPUT} h={INPUT}
          look={chip(index < input.done ? "ok" : index === input.done ? "z" : "t")} text={key} fs={18} opacity={index > input.done ? 0.5 : 1} />
      ))}
      {Object.keys(tree.nodes).map(Number).filter(key => present.includes(key)).map(key => {
        // Nodes outside the path are dimmed, so that it is clear where we are.
        const isActive = !path.length || path.includes(key) || result.includes(key) || [x, y, z].includes(key);
        return <TreeNode key={key} {...at(key)} size={NODE} role={result.includes(key) ? "ok" : key === z ? "z" : "t"} text={String(key)} fs={20} opacity={isActive ? 1 : 0.45} />;
      })}
      <PointersAbove x={pointsTo(x)} y={pointsTo(y)} at={key => ({ x: at(key).x, y: at(key).y - NODE / 2 })} />
    </div>
  );
}
