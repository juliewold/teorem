// Huffman-treet, som Huffman bygger og Decode-PFC leser.

export type Frequencies = Readonly<Record<string, number>>;
export const EXAMPLE_FREQUENCIES: Frequencies = { A: 5, B: 9, C: 12, D: 35 };

/** `kids` is null in a leaf. `slot` is the place from the left, where leaves have 0, 1, 2 and so on, and `row` is the height above the lowest leaf. */
export type HuffmanNode = { frequency: number; kids: readonly [left: string, right: string] | null; slot: number; row: number };
/** The queues are sorted. `before` has both x and y, and `after` has z. */
export type Merge = { x: string; y: string; z: string; before: readonly string[]; after: readonly string[] };
/** The name of a node is the characters below it, in alphabetical order. */
export type HuffmanTree = { nodes: Readonly<Record<string, HuffmanNode>>; root: string; merges: readonly Merge[] };

/** There must be at least two characters. */
export function huffmanTree(frequencies: Frequencies): HuffmanTree {
  const nodes: Record<string, HuffmanNode> = {}, merges: Merge[] = [];
  for (const [character, frequency] of Object.entries(frequencies)) nodes[character] = { frequency, kids: null, slot: 0, row: 0 };
  const sorted = (queue: readonly string[]) => [...queue].sort((a, b) => nodes[a].frequency - nodes[b].frequency);
  let queue = sorted(Object.keys(nodes));
  while (queue.length > 1) {
    const [x, y, ...rest] = queue, z = [...x + y].sort().join("");
    nodes[z] = { frequency: nodes[x].frequency + nodes[y].frequency, kids: [x, y], slot: 0, row: Math.max(nodes[x].row, nodes[y].row) + 1 };
    const after = sorted([...rest, z]);
    merges.push({ x, y, z, before: queue, after });
    queue = after;
  }
  const [root] = queue;
  let leaves = 0;
  // En node står midt over det første og det siste bladet sitt.
  const place = (name: string): readonly [first: number, last: number] => {
    const node = nodes[name], ends = node.kids ? [place(node.kids[0])[0], place(node.kids[1])[1]] as const : [leaves, leaves++] as const;
    node.slot = (ends[0] + ends[1]) / 2;
    return ends;
  };
  place(root);
  return { nodes, root, merges };
}

/** The way from the root to a node, and its bits: 0 is left and 1 is right. */
export function wayTo({ nodes, root }: HuffmanTree, target: string) {
  const path = [root];
  let bits = "";
  for (let at = root; at !== target;) {
    const { kids } = nodes[at];
    if (!kids) break;
    const bit = kids[0].includes(target[0]) ? 0 : 1;
    at = kids[bit];
    path.push(at);
    bits += bit;
  }
  return { path, bits };
}
