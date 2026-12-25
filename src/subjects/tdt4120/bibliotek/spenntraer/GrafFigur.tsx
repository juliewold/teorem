import { Pill } from "./Etikett";
import { EDGE_COLOURS, ROLE_COLOURS, tint, type EdgeKind } from "./farger";

// Graf i SVG. Nodene er faste. Kantene har tilstand (kind) og vekt. Node-fargen viser mengden eller tilstanden.
/** En node. fill er komponentfargen, ring markerer noden vi behandler, og sub er tekst ved siden av. */
export type GraphNode = { id: string; x: number; y: number; label?: string; fill?: string; stroke?: string; ring?: string; sub?: string; subCol?: string };
/** En kant. w er etiketten, vanligvis vekten. */
export type GraphEdge = { u: string; v: string; w?: string | number; kind?: EdgeKind };
type GraphProps = { nodes: readonly GraphNode[]; edges: readonly GraphEdge[]; W?: number; H?: number; cutPath?: string };
type Spot = { anchor: "start" | "middle" | "end"; x: number; y: number };
type Point = { x: number; y: number };
export function WeightedGraphFigure({ nodes, edges, W = 340, H = 280, cutPath }: GraphProps) {
  const R = 20;
  const P: Record<string, GraphNode | undefined> = Object.fromEntries(nodes.map(n => [n.id, n]));
  const sty: Record<EdgeKind, { stroke: string; width: number; dash?: string }> = {
    tree: { stroke: EDGE_COLOURS.tree, width: 4.5 },
    cur: { stroke: EDGE_COLOURS.cur, width: 5.5 },
    rej: { stroke: EDGE_COLOURS.rej, width: 2.5, dash: "6 4" },
    cand: { stroke: EDGE_COLOURS.cand, width: 2.5, dash: "6 4" },
    plain: { stroke: EDGE_COLOURS.plain, width: 2 }
  };
  // Plasser vektetiketten der den ikke ligger oppå en annen kant eller en node. Prøver flere posisjoner langs kanten, og begge sider.
  const segDist = (px: number, py: number, a: Point, b: Point) => {
    const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / L2));
    return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
  };
  const geo = edges.flatMap(e => {
    const a = P[e.u], b = P[e.v];
    if (!a || !b) return [];
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    return [{ e, a, b, ux: dx / L, uy: dy / L, L }];
  });
  const labelAt: Record<number, Point | undefined> = {};
  geo.forEach((g, i) => {
    if (g.e.w === undefined) return;
    let best: Point | undefined, bestScore = -1;
    for (const t of [0.5, 0.35, 0.65, 0.25, 0.75]) {
      for (const side of [1, -1]) {
        const nx = -g.uy * side, ny = g.ux * side;
        const px = g.a.x + g.ux * g.L * t + nx * 18, py = g.a.y + g.uy * g.L * t + ny * 18;
        let score = 1e9;
        geo.forEach((h, j) => { if (j !== i) score = Math.min(score, segDist(px, py, h.a, h.b)); });
        nodes.forEach(n => { score = Math.min(score, Math.hypot(px - n.x, py - n.y) - R + 6); });
        if (score > bestScore) { bestScore = score; best = { x: px, y: py }; }
      }
    }
    labelAt[i] = best;
  });
  // Tekst under/over/ved siden av en node (sub): velg den posisjonen som ikke ligger oppå en kant.
  const subAt: Record<string, Spot | undefined> = {};
  nodes.forEach(n => {
    if (!n.sub) return;
    const wdt = 7.6 * n.sub.length, half = wdt / 2 + 4;
    const cands: (Spot & { cx: number; cy: number })[] = [
      { anchor: "middle", x: n.x, y: n.y + R + 20, cx: n.x, cy: n.y + R + 15 },
      { anchor: "middle", x: n.x, y: n.y - R - 10, cx: n.x, cy: n.y - R - 15 },
      { anchor: "start", x: n.x + R + 6, y: n.y + 4, cx: n.x + R + 6 + half, cy: n.y + 1 },
      { anchor: "end", x: n.x - R - 6, y: n.y + 4, cx: n.x - R - 6 - half, cy: n.y + 1 }
    ];
    // Etiketten må ligge helt innenfor figuren.
    const inside = (c: Spot) => {
      const l = c.anchor === "start" ? c.x : c.anchor === "end" ? c.x - 2 * half : c.x - half;
      const r = c.anchor === "start" ? c.x + 2 * half : c.anchor === "end" ? c.x : c.x + half;
      return l >= 2 && r <= W - 2 && c.y - 10 >= 2 && c.y + 10 <= H - 2;
    };
    let pick = cands[0], pickScore = -1e9;
    for (const c of cands) {
      if (!inside(c)) continue;
      let score = 1e9;
      geo.forEach(g => { score = Math.min(score, segDist(c.cx, c.cy, g.a, g.b) - half * 0.3); });
      if (score > pickScore) { pickScore = score; pick = c; }
      if (score >= 14) { pick = c; break; }
    }
    subAt[n.id] = pick;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "hidden" }} role="img" aria-label="Graf">
      {geo.map((g, i) => {
        const s = sty[g.e.kind || "plain"];
        const x1 = g.a.x + g.ux * (R + 2), y1 = g.a.y + g.uy * (R + 2), x2 = g.b.x - g.ux * (R + 2), y2 = g.b.y - g.uy * (R + 2);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: s.stroke }} strokeWidth={s.width} strokeDasharray={s.dash} strokeLinecap="round" />;
      })}
      {geo.map((g, i) => {
        const at = labelAt[i];
        return at && g.e.w !== undefined ? <Pill key={"w" + i} x={at.x} y={at.y} text={g.e.w} col={ROLE_COLOURS.w} /> : null;
      })}
      {cutPath && <path d={cutPath} fill="none" strokeWidth="2.5" strokeDasharray="8 6" style={{ stroke: "var(--fg)" }} />}
      {nodes.map(n => {
        const at = subAt[n.id];
        return (
        <g key={n.id}>
          {n.ring && <circle cx={n.x} cy={n.y} r={R + 6} fill="none" strokeWidth="3" strokeDasharray="5 3" style={{ stroke: n.ring }} />}
          {/* Nøytrale noder er uten fyll og får fargen fra teksten. Rollenoder har lys tint i rollens farge. */}
          <circle cx={n.x} cy={n.y} r={R} strokeWidth={2.5} style={{ fill: n.fill ? tint(n.fill) : "none", stroke: n.stroke || (n.fill ? n.fill : "var(--fg)") }} />
          {n.label !== "" && <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="600" style={{ fill: n.fill ? n.fill : "var(--fg)" }}>{n.label ?? n.id}</text>}
          {n.sub && at && <Pill x={at.x} y={at.y} anchor={at.anchor} text={n.sub} col={n.subCol ?? ROLE_COLOURS.t} fs={12} />}
        </g>
        );
      })}
    </svg>
  );
}
