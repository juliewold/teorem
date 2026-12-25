import { edgeLine, edgeName, type Edge, type Point } from "./grafkanter";

/** A graph where some nodes and edges have a colour. `hi` is node to colour, `he` is edge name to colour, and `stiplet` are the dashed edges. */
export function ColouredGraph({ nodes, edges, hi, he, w, h, stiplet = [] }: {
  nodes: Record<string, Point>; edges: readonly Edge[]; hi: Partial<Record<string, string>>; he: Partial<Record<string, string>>; w: number; h: number; stiplet?: readonly string[];
}) {
  return (
    <svg viewBox={"0 0 " + w + " " + h} width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Graf">
      {edges.map((e, i) => {
        const p = nodes[e[0]], q = nodes[e[1]];
        const navn = edgeName(e[0], e[1]);
        const c = he[navn];
        return <line key={"e" + i} {...edgeLine(p, q, 17)} stroke={c || "var(--line)"} strokeWidth={c ? 4 : 2} strokeDasharray={stiplet.includes(navn) ? "5 4" : undefined} />;
      })}
      {Object.keys(nodes).map(id => {
        const p = nodes[id];
        const c = hi[id];
        return (
          <g key={"n" + id}>
            <circle cx={p[0]} cy={p[1]} r="17" style={{ fill: c || "var(--surface)", stroke: c || "var(--fg)", strokeWidth: 2 }} />
            <text x={p[0]} y={p[1] + 5} textAnchor="middle" style={{ fill: c ? "#ffffff" : "var(--fg)", fontSize: 13, fontWeight: 600 }}>{id}</text>
          </g>
        );
      })}
    </svg>
  );
}
