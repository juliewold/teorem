/** The disjoint sets as a forest: the parent and the rank of each node. A root is its own parent. */
export type DisjointSets = { p: Record<string, string>; rank: Record<string, number> };
/** The forest in one step. `changed` are the nodes with a new parent. */
export type Forest = DisjointSets & { changed?: readonly string[] };

export function makeSet({ p, rank }: DisjointSets, x: string) {
  p[x] = x;
  rank[x] = 0;
}

export function makeSets(nodes: readonly string[]): DisjointSets {
  const sets: DisjointSets = { p: {}, rank: {} };
  for (const x of nodes) makeSet(sets, x);
  return sets;
}

/** Find-Set with path compression. */
export function findSet(sets: DisjointSets, x: string): string {
  const { p } = sets;
  if (p[x] !== x) p[x] = findSet(sets, p[x]);
  return p[x];
}

/** Link of two different roots, by rank. When the ranks are equal, y becomes the root. Returns the root that got a parent. */
export function link({ p, rank }: DisjointSets, x: string, y: string): string {
  if (rank[x] > rank[y]) { p[y] = x; return y; }
  p[x] = y;
  if (rank[x] === rank[y]) rank[y] += 1;
  return x;
}

/** The nodes from x up to its root. Changes nothing. */
export function pathToRoot({ p }: DisjointSets, x: string): string[] {
  const path = [x];
  while (p[path[path.length - 1]] !== path[path.length - 1]) path.push(p[path[path.length - 1]]);
  return path;
}

export const copyOf = ({ p, rank }: DisjointSets): DisjointSets => ({ p: { ...p }, rank: { ...rank } });
