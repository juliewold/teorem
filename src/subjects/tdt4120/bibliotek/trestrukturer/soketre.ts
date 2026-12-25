type Node = { left: number | null; right: number | null; parent: number | null };
/** A binary search tree. The keys are different, so a key is also the name of its node. */
export type SearchTree = { root: number | null; nodes: Record<number, Node> };

/** One node on the way down: which way the key goes, and the child there. */
export type Descent = { node: number; goesLeft: boolean; next: number | null };
/** The way down from the root for a key. Tree-Insert follows all of it, and Tree-Search stops when it finds the key. */
export function* descend(tree: SearchTree, key: number): Generator<Descent> {
  let node = tree.root;
  while (node !== null) {
    const goesLeft = key < node, next: number | null = goesLeft ? tree.nodes[node].left : tree.nodes[node].right;
    yield { node, goesLeft, next };
    node = next;
  }
}
/** Links a new node to its parent, as the last lines of Tree-Insert do. Without a parent, it is the root. */
export function attach(tree: SearchTree, key: number, parent: number | null) {
  tree.nodes[key] = { left: null, right: null, parent };
  if (parent === null) tree.root = key;
  else tree.nodes[parent][key < parent ? "left" : "right"] = key;
}
/** The tree after the keys are inserted in this order. */
export function searchTree(keys: readonly number[]): SearchTree {
  const tree: SearchTree = { root: null, nodes: {} };
  for (const key of keys) attach(tree, key, [...descend(tree, key)].at(-1)?.node ?? null);
  return tree;
}

export type Edge = readonly [parent: number, child: number];
/** All edges, by the parent in sorted order. */
export const edgesOf = ({ nodes }: SearchTree): Edge[] => Object.entries(nodes)
  .flatMap(([parent, { left, right }]) => [left, right].filter(child => child !== null).map(child => [Number(parent), child] as const));

/** Where the nodes stand: x goes from 0 to 1. A parent is in the middle above its children, and the order from left to right is sorted. */
export type TreeLayout = { places: Record<number, { x: number; depth: number }>; height: number };
export function layoutOf({ root, nodes }: SearchTree): TreeLayout {
  const slots: Record<number, number> = {}, depths: Record<number, number> = {};
  let leaves = 0;
  function place(key: number, depth: number): number {
    const { left, right } = nodes[key];
    depths[key] = depth;
    const below = [left, right].filter(child => child !== null).map(child => place(child, depth + 1));
    return (slots[key] = below.length ? below.reduce((sum, slot) => sum + slot) / below.length : leaves++);
  }
  if (root !== null) place(root, 0);
  const all = Object.values(slots), first = Math.min(...all), last = Math.max(...all);
  const places = Object.fromEntries(Object.entries(slots).map(([key, slot]) =>
    [key, { x: last > first ? 0.1 + (0.8 * (slot - first)) / (last - first) : 0.5, depth: depths[Number(key)] }]));
  return { places, height: Math.max(0, ...Object.values(depths)) };
}
