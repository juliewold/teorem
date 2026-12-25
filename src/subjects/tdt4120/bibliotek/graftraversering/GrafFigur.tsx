import { useId } from "react";
import { EDGE_COLOURS, ROLE_COLOURS, textColour, type EdgeKind, type GraphRole } from "./farger";
import type { NodeState, SubAt } from "./graf";

const STATE = {
  w: { fill: "#ffffff", stroke: "#475569", text: "#0f172a" },
  g: { fill: "#9ca3af", stroke: "#374151", text: "#0f172a" },
  b: { fill: "#111827", stroke: "#111827", text: "#ffffff" }
};
const STROKE = 2.5;
const R = 22;

type Point = { x: number; y: number };
/** En node. sub er verdier ved siden av noden, i rollens farge. tag er et ord over noden. */
export type GraphNode = Point & {
  id: string; state?: NodeState; ringU?: boolean; ringV?: boolean; sub?: (readonly [text: string, role: GraphRole])[]; subAt?: SubAt; tag?: string;
};
export type GraphEdge = { u: string; v: string; kind?: EdgeKind };
export type NodeGroup = { pts: readonly Point[]; color: string; halo?: boolean; opacity?: string };
type GraphProps = { nodes: readonly GraphNode[]; edges: readonly GraphEdge[]; W: number; H: number; directed?: boolean; groups?: readonly NodeGroup[]; radius?: number };
export function Graph({ nodes, edges, W, H, directed = false, groups = [], radius }: GraphProps) {
  const Rr = radius || R;
  // Hver graf har egne pilhoder. Like id-er på flere figurer på samme side gjør at pilene forsvinner i skjulte kort.
  const uid = useId().replace(/[^A-Za-z0-9]/g, "");
  const P: Record<string, GraphNode | undefined> = Object.fromEntries(nodes.map(n => [n.id, n]));
  const has = new Set(edges.map(e => e.u + ">" + e.v));
  const kinds = Object.keys(EDGE_COLOURS) as EdgeKind[];
  // Kanten går fra kant til kant, og aldri inn i en node. Ved to kanter mellom samme par forskyves de.
  const ends = (a: Point, b: Point, off: number) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off;
    return { x1: a.x + ux * (Rr + 2) + nx, y1: a.y + uy * (Rr + 2) + ny, x2: b.x - ux * (Rr + 3) + nx, y2: b.y - uy * (Rr + 3) + ny };
  };
  const subPos = (n: GraphNode) => {
    const at = n.subAt || "right";
    if (at === "left") return { x: n.x - Rr - 14, y: n.y - 7, anchor: "end" } as const;
    if (at === "below") return { x: n.x, y: n.y + Rr + 16, anchor: "middle" } as const;
    if (at === "above") return { x: n.x, y: n.y - Rr - 8, anchor: "middle" } as const;
    return { x: n.x + Rr + 14, y: n.y - 7, anchor: "start" } as const;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Graf">
      <defs>
        {kinds.map(k => (
          <marker key={k} id={"a8-" + uid + "-" + k} markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: EDGE_COLOURS[k] }} />
          </marker>
        ))}
      </defs>
      {groups.map((g, i) => {
        // Halo rundt hver node i gruppen. Brukes når gruppene ikke er konvekse, slik at to grupper ikke overlapper.
        if (g.halo) return g.pts.map((p, j) => <circle key={"h" + i + "-" + j} cx={p.x} cy={p.y} r={Rr + 9} fill={g.color} fillOpacity={g.opacity || "0.22"} stroke="none" />);
        const xs = g.pts.map(p => p.x), ys = g.pts.map(p => p.y);
        const pad = Rr + 9, padB = Rr + 26;
        return <rect key={"g" + i} x={Math.min(...xs) - pad} y={Math.min(...ys) - pad} width={Math.max(...xs) - Math.min(...xs) + 2 * pad} height={Math.max(...ys) - Math.min(...ys) + pad + padB} rx="14" fill={g.color} fillOpacity="0.10" stroke={g.color} strokeWidth="2" strokeDasharray="6 4" />;
      })}
      {edges.map((e, i) => {
        const a = P[e.u], b = P[e.v];
        if (!a || !b) return null;
        const k = e.kind || "plain";
        // Alle kanter har samme strek. Aktiv kant endrer bare farge (avsnitt 20). Bakoverkanter er stiplet.
        const dash = k === "back" ? "6 4" : undefined;
        const mk = directed ? "url(#a8-" + uid + "-" + k + ")" : undefined;
        if (e.u === e.v) {
          return <path key={i} d={`M${a.x + 10},${a.y - Rr + 1} C${a.x + 56},${a.y - 40} ${a.x + 56},${a.y + 28} ${a.x + 10},${a.y + Rr - 1}`} fill="none" style={{ stroke: EDGE_COLOURS[k] }} strokeWidth={STROKE} strokeDasharray={dash} markerEnd={mk} />;
        }
        const off = directed && has.has(e.v + ">" + e.u) ? 7 : 0;
        const s = ends(a, b, off);
        return <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} style={{ stroke: EDGE_COLOURS[k] }} strokeWidth={STROKE} strokeDasharray={dash} markerEnd={mk} strokeLinecap="round" />;
      })}
      {nodes.map(n => {
        const st = STATE[n.state || "w"];
        const fs = n.id.length > 2 ? 12 : 16;
        const sp = subPos(n);
        return (
          <g key={n.id}>
            {n.ringV && <circle cx={n.x} cy={n.y} r={Rr + 11} fill="none" strokeWidth="2.5" strokeDasharray="4 3" style={{ stroke: ROLE_COLOURS.v }} />}
            {n.ringU && <circle cx={n.x} cy={n.y} r={Rr + 6} fill="none" strokeWidth="3" strokeDasharray="5 3" style={{ stroke: ROLE_COLOURS.u }} />}
            <circle cx={n.x} cy={n.y} r={Rr} strokeWidth={2} style={{ fill: st.fill, stroke: st.stroke }} />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight="600" style={{ fill: st.text }}>{n.id}</text>
            {n.tag && <text x={n.x} y={n.y - Rr - 9} textAnchor="middle" fontSize="12" fontWeight="600" style={{ fill: textColour("s") }}>{n.tag}</text>}
            {n.sub && (
              <text x={sp.x} y={sp.y} textAnchor={sp.anchor} fontSize="13" fontWeight="600" strokeWidth="4" paintOrder="stroke" style={{ stroke: "var(--surface)" }}>
                {n.sub.map((p, k) => <tspan key={k} style={{ fill: textColour(p[1]) }}>{p[0]}</tspan>)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
