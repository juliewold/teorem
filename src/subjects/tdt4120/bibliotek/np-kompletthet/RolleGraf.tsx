import type { StyledEdge, NodePositions } from "./eksempelgraf";
import { pageColour, ROLE_COLOURS, type Role } from "./farger";

// base: grey, cert: a path (orange), ok: checked (green), cur: being checked (blue), bad: wrong (red), add: new (lime), cycle: a cycle (green).
const EDGE_STYLES: Record<string, { stroke: string; w: number; dash?: string; op: number }> = {
  base:  { stroke: "var(--muted)", w: 1.5, dash: undefined, op: 0.8 },
  cert:  { stroke: pageColour("p"), w: 3, dash: undefined, op: 1 },
  ok:    { stroke: pageColour("ok"), w: 3.5, dash: undefined, op: 1 },
  cur:   { stroke: pageColour("i"), w: 4, dash: undefined, op: 1 },
  bad:   { stroke: pageColour("bad"), w: 3.5, dash: "6 4", op: 1 },
  add:   { stroke: pageColour("up"), w: 2.5, dash: "5 4", op: 1 },
  cycle: { stroke: pageColour("ok"), w: 4, dash: undefined, op: 1 }
};

/** A graph where the nodes can have a role and each edge a style. */
export function RoleGraph({ nodes, edges, nodeRole = {}, aria = "" }: { nodes: NodePositions; edges: readonly StyledEdge[]; nodeRole?: Partial<Record<string, Role>>; aria?: string }) {
  return (
    <svg viewBox="0 0 360 250" width="100%" style={{ display: "block", maxWidth: 520, margin: "0 auto" }} role="img" aria-label={aria}>
      {edges.map(([a, b, s], k) => {
        const [x1, y1] = nodes[a];
        const [x2, y2] = nodes[b];
        const st = EDGE_STYLES[s];
        // A wrong edge (not in G) curves around the nodes, so it does not look like an edge through a node.
        if (s === "bad") {
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          const len = Math.hypot(x2 - x1, y2 - y1) || 1;
          const cx = mx - ((y2 - y1) / len) * 44, cy = my + ((x2 - x1) / len) * 44;
          return <path key={k} d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" style={{ stroke: st.stroke, strokeWidth: st.w, strokeDasharray: st.dash, strokeLinecap: "round" }} />;
        }
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: st.stroke, strokeWidth: st.w, strokeDasharray: st.dash, opacity: st.op, strokeLinecap: "round" }} />;
      })}
      {Object.keys(nodes).map(n => {
        const [x, y] = nodes[n];
        const r = nodeRole[n];
        return (
          <g key={n}>
            <circle cx={x} cy={y} r={14} style={{ fill: r ? ROLE_COLOURS[r].bg : "var(--surface)", stroke: r ? pageColour(r) : "var(--fg)", strokeWidth: 2 }} />
            <text x={x} y={y + 5} textAnchor="middle" style={{ fill: r ? ROLE_COLOURS[r].c : "var(--fg)", fontSize: 14, fontWeight: 600 }}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
}
