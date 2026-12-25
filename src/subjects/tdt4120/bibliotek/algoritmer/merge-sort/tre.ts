/** L and R are the halves, i and j the two that are compared. */
export type Fill = "idle" | "L" | "R" | "i" | "j" | "placed" | "done" | "used";
export type Side = "L" | "R";
/** One subarray in the tree. It is drawn once on the way down, when it is split, and once when it is merged. */
export type TreeNode = {
  id: string; kind: "split" | "merge";
  /** The row in the figure, counted from the top. */
  row: number;
  /** The middle of the node, in pixels. */
  x: number;
  start: number;
  /** The figure shows a merged node when the merging starts. */
  started: boolean;
  cells: { value: number | null; fill: Fill }[];
};
type Edge = { from: string; to: string; kind: "split" | "merge" };
/** The array has 2 ** `depth` elements. */
export type Tree = { depth: number; nodes: Record<string, TreeNode>; edges: Edge[] };

export const TREE_WIDTH = 440;

/** The two halves of A[p : r]. */
export function halves(p: number, r: number) {
  const q = Math.floor((p + r) / 2);
  return [[p, q], [q + 1, r]] as const;
}
/** How many times the array is split to get A[p : r], and which of the subarrays on that level it is. */
function placeOf({ depth }: Pick<Tree, "depth">, p: number, r: number) {
  const length = r - p + 1;
  return { level: depth - Math.log2(length), number: (p - 1) / length };
}
export function idOf(tree: Pick<Tree, "depth">, kind: "split" | "merge", p: number, r: number) {
  const { level, number } = placeOf(tree, p, r);
  return `${kind}-${level}-${number}`;
}

/** The nodes and arrows of the whole run. The splitting goes down, and the merging continues below it. */
export function buildTree(values: readonly number[]): Tree {
  const tree: Tree = { depth: Math.log2(values.length), nodes: {}, edges: [] };
  const add = (kind: TreeNode["kind"], p: number, r: number) => {
    const id = idOf(tree, kind, p, r), { level, number } = placeOf(tree, p, r);
    tree.nodes[id] = {
      id, kind, row: kind === "split" ? level : 2 * tree.depth - level, x: (TREE_WIDTH * (number + 0.5)) / 2 ** level, start: p, started: false,
      cells: values.slice(p - 1, r).map(value => ({ value: kind === "split" ? value : null, fill: "idle" })),
    };
    return id;
  };
  /** Gives the node that holds the sorted subarray. */
  function build(p: number, r: number): string {
    const split = add("split", p, r);
    if (p === r) return split;
    const sorted = halves(p, r).map(([from, to]) => build(from, to));
    const merged = add("merge", p, r);
    for (const [from, to] of halves(p, r)) tree.edges.push({ from: split, to: idOf(tree, "split", from, to), kind: "split" });
    for (const from of sorted) tree.edges.push({ from, to: merged, kind: "merge" });
    return merged;
  }
  build(1, values.length);
  return tree;
}
