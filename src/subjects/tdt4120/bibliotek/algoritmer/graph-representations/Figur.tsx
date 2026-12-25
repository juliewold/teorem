import { EXAMPLE_ADJACENCY, EXAMPLE_GRAPH } from "../../graftraversering/eksempelgraf";
import { Graph } from "../../graftraversering/GrafFigur";
import { MatrixTable } from "../../graftraversering/Paneler";

const { nodes: NODES, edges: EDGES, places, width, height } = EXAMPLE_GRAPH;

// Den samme grafen lagret på to måter. Kanten A → C er markert alle tre stedene.
export function GraphRepresentations() {
  const hi = (a: string, b: string) => a === "A" && b === "C";
  const nodes = NODES.map(id => ({ id, x: places[id][0], y: places[id][1], tag: id === "A" ? "start" : undefined }));
  const edges = EDGES.map(([u, v]) => ({ u, v, kind: hi(u, v) ? "cur" as const : undefined }));
  return (
    <div className="graph-representations">
      <Graph nodes={nodes} edges={edges} W={width} H={height} directed />
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Nabolister</div>
        {NODES.map(a => (
          <div key={a} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
            <span style={{ width: 30, height: 30, borderRadius: 999, background: "var(--line)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>{a}</span>
            {EXAMPLE_ADJACENCY[a].length ? EXAMPLE_ADJACENCY[a].map(b => (
              <span key={b} style={{ width: 30, height: 30, borderRadius: 8, border: "2px solid var(--fg)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 600, background: hi(a, b) ? "#fef3c7" : "var(--surface)", color: hi(a, b) ? "#422006" : "var(--fg)" }}>{b}</span>
            )) : <span style={{ color: "var(--muted)" }}>–</span>}
          </div>
        ))}
        <div style={{ fontSize: 14, fontWeight: 600, margin: "10px 0 4px" }}>Nabomatrise</div>
        <MatrixTable ids={NODES} rows={NODES.map(a => ({ label: a, get: b => (EDGES.some(([x, y]) => x === a && y === b) ? 1 : 0) }))} />
      </div>
    </div>
  );
}
