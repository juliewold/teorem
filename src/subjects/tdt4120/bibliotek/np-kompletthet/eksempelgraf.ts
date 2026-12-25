export type NodePositions = Record<string, [x: number, y: number]>;
/** An edge between two nodes and its style in the figure (see RolleGraf.tsx). */
export type StyledEdge = [a: string | number, b: string | number, style: string];

/** The graph in the slides of lecture 13. It has the Hamiltonian cycle 1–2–4–5–7–6–3–1. */
export const EXAMPLE_NODES: NodePositions = { "1": [128, 46], "2": [73, 103], "3": [260, 103], "4": [166, 149], "5": [73, 195], "6": [260, 195], "7": [166, 231] };
export const EXAMPLE_EDGES = [["1", "2"], ["1", "3"], ["2", "3"], ["2", "4"], ["2", "5"], ["3", "4"], ["3", "6"], ["4", "5"], ["4", "6"], ["5", "6"], ["5", "7"], ["6", "7"]];

/** The same key for an edge in both directions. */
const pairKey = (a: string | number, b: string | number) => [String(a), String(b)].sort().join("-");

/** The edges of the example graph, where the path `sti` has its own styles. `extra` are edges that are not in the graph. */
export function exampleEdges({ extra = [], sti = [], stil = "cert" }: { extra?: StyledEdge[]; sti?: [string | number, string | number, string?][]; stil?: string }): StyledEdge[] {
  const onPath = new Set(sti.map(([a, b]) => pairKey(a, b)));
  const edges: StyledEdge[] = [];
  for (const [a, b] of EXAMPLE_EDGES) if (!onPath.has(pairKey(a, b))) edges.push([a, b, "base"]);
  for (const [a, b, s] of extra) if (!onPath.has(pairKey(a, b))) edges.push([a, b, s]);
  for (const [a, b, s] of sti) edges.push([a, b, s || stil]);
  return edges;
}
