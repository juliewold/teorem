// Vektet graf i SVG. Nodene er faste. Kantene er rette linjer, og antiparallelle kanter (u → v og v → u)
// forskyves i hver sin retning, så de ikke ligger oppå hverandre. Alle etiketter (vekter, nodenavn og π) plasseres etter poeng:
// de velges der de krysser færrest kanter, noder og andre etiketter. Ingen etikett ligger oppå en pil eller en node.
import { useId } from "react";
import { EDGE_COLORS, NODE_COLORS, PATH_COLORS } from "./farger";
import type { Estimates, WeightedGraph } from "./relax";
import { showNumber } from "./tekst";

const NODE_RADIUS = 22;

type NodeState = keyof typeof NODE_COLORS;
type EdgeKind = "cur" | "tree" | "plain" | "rej";
type GraphNode = { id: string; x: number; y: number; st?: NodeState; d?: number | string; pi?: string | null; ringU?: boolean; ringV?: boolean };
type GraphEdge = { u: string; v: string; w?: number; kind?: EdgeKind };
type Point = { x: number; y: number };
type Line = { e: GraphEdge; x1: number; y1: number; x2: number; y2: number; nx: number; ny: number };
type Box = { l: number; r: number; t: number; b: number };
type Label = Point & { anchor: "start" | "middle" | "end" };

// Avstand fra et punkt til et linjestykke.
function segDist(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

// Rektangelet til en tekst, med ankerpunkt og grunnlinje. Brukes til kollisjonssjekk.
function textBox({ x, y, anchor }: Label, text: string, fs: number): Box {
  const w = 0.62 * fs * text.length + 4, h = fs + 4;
  const l = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  return { l, r: l + w, t: y - fs + 2, b: y - fs + 2 + h };
}

// Plasserer vektetikettene. Hver kant prøver flere posisjoner langs linjen og på begge sider. Den beste er den med
// størst avstand til andre kanter, noder og etiketter.
function placeWeights(nodes: readonly GraphNode[], geo: readonly (Line | null)[], r: number, labelBoxes: readonly Box[] = []) {
  const placed: Point[] = [];
  const out: (Point | null)[] = [];
  geo.forEach((own, i) => {
    if (!own) { out.push(null); return; }
    let best: Point = { x: 0, y: 0 }, bestScore = -Infinity;
    for (const t of [0.5, 0.42, 0.58, 0.34, 0.66]) {
      for (const side of [1, -1]) {
        for (const dist of [17, 22]) {
          const px = own.x1 + (own.x2 - own.x1) * t + own.nx * side * dist;
          const py = own.y1 + (own.y2 - own.y1) * t + own.ny * side * dist;
          let s = 1e9;
          geo.forEach((g, j) => { if (!g) return; s = Math.min(s, segDist(px, py, g.x1, g.y1, g.x2, g.y2) - (j === i ? 12 : 9)); });
          nodes.forEach(n => { s = Math.min(s, Math.hypot(px - n.x, py - n.y) - (r + 16)); });
          labelBoxes.forEach(b => { if (px > b.l - 26 && px < b.r + 26 && py > b.t - 26 && py < b.b + 26) s = Math.min(s, -50); });
          placed.forEach(p => { s = Math.min(s, Math.max(Math.abs(px - p.x), Math.abs(py - p.y)) - 18); });
          s -= dist * 0.05 + Math.abs(t - 0.5) * 2;
          if (s > bestScore) { bestScore = s; best = { x: px, y: py }; }
        }
      }
    }
    placed.push(best);
    out.push(best);
  });
  return out;
}

// Plasserer node- og π-etiketter rundt hver node. Fire posisjoner (over, høyre, venstre, under). Ringen rundt en node
// reserveres plass. Den beste er den som krysser færrest kanter, noder, vektetiketter og andre etiketter.
function placeNodeLabels(nodes: readonly GraphNode[], geo: readonly (Line | null)[], weights: readonly (Point | null)[], W: number, H: number, r: number, showD: boolean, showPi: boolean, fs = 14) {
  const ringR = r + 12;
  const boxes: Box[] = [];
  const segHit = (bx: Box) => geo.some(g => {
    if (!g) return false;
    for (let k = 0; k <= 40; k++) {
      const x = g.x1 + (g.x2 - g.x1) * k / 40, y = g.y1 + (g.y2 - g.y1) * k / 40;
      if (x > bx.l - 6 && x < bx.r + 6 && y > bx.t - 6 && y < bx.b + 6) return true;
    }
    return false;
  });
  const wHit = (bx: Box) => weights.some(p => p && p.x > bx.l - 28 && p.x < bx.r + 28 && p.y > bx.t - 28 && p.y < bx.b + 28);
  const nodeHit = (bx: Box, self: GraphNode) => nodes.some(m => {
    if (m.id === self.id) return false;
    const nx = Math.max(bx.l, Math.min(m.x, bx.r)), ny = Math.max(bx.t, Math.min(m.y, bx.b));
    return Math.hypot(nx - m.x, ny - m.y) < r + 4;
  });
  const place = (n: GraphNode, text: string): Label => {
    const cands: Label[] = [
      { x: n.x, y: n.y - ringR - 2, anchor: "middle" },
      { x: n.x + ringR + 6, y: n.y + 5, anchor: "start" },
      { x: n.x - ringR - 6, y: n.y + 5, anchor: "end" },
      { x: n.x, y: n.y + ringR + 14, anchor: "middle" },
      { x: n.x + r + 8, y: n.y - r - 4, anchor: "start" },
      { x: n.x - r - 8, y: n.y - r - 4, anchor: "end" },
      { x: n.x + r + 8, y: n.y + r + 14, anchor: "start" },
      { x: n.x - r - 8, y: n.y + r + 14, anchor: "end" }
    ];
    let best = cands[0], bestBox = textBox(best, text, fs), bestPen = Infinity;
    cands.forEach((c, ci) => {
      const bx = textBox(c, text, fs);
      let pen = (ci < 4 ? ci * 3 : 6 + (ci - 4) * 2);
      if (bx.l < 0 || bx.r > W || bx.t < 0 || bx.b > H) pen += 1000;
      if (nodeHit(bx, n)) pen += 500;
      if (segHit(bx)) pen += 300;
      if (wHit(bx)) pen += 250;
      boxes.forEach(p => { if (!(bx.r < p.l || bx.l > p.r || bx.b < p.t || bx.t > p.b)) pen += 400; });
      if (pen < bestPen) { bestPen = pen; best = c; bestBox = bx; }
    });
    boxes.push(bestBox);
    return best;
  };
  const labels: Record<string, { name: Label | null; pi: Label | null }> = {};
  nodes.forEach(n => { labels[n.id] = { name: null, pi: null }; });
  nodes.forEach(n => { if (showD) labels[n.id].name = place(n, n.id); });
  nodes.forEach(n => { if (showPi && n.pi !== undefined && n.pi !== null) labels[n.id].pi = place(n, "π=" + n.pi); });
  // Boksene er med, så vektetikettene kan unngå dem.
  return { labels, boxes };
}

// Graf i SVG. nodes: {id, x, y, st ("w" | "g" | "b"), d, pi, ringU, ringV}. edges: {u, v, w, kind: "cur" | "tree" | "plain" | "rej"}.
export function GraphFigure({ nodes, edges, W = 340, H = 270, showD = true, showPi = true, r = NODE_RADIUS, directed = true }: {
  nodes: readonly GraphNode[]; edges: readonly GraphEdge[]; W?: number; H?: number; showD?: boolean; showPi?: boolean; r?: number; directed?: boolean;
}) {
  const P: Record<string, GraphNode> = {};
  nodes.forEach(n => { P[n.id] = n; });
  const pairs = new Set(edges.map(e => e.u + ">" + e.v));
  const geo = edges.map((e): Line | null => {
    const a = P[e.u], b = P[e.v];
    if (!a || !b) return null;
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    // Antiparallelle kanter forskyves med samme avstand i sin egen normalretning. De havner da på hver sin side.
    const off = pairs.has(e.v + ">" + e.u) ? 8 : 0;
    const x1 = a.x + ux * (r + 3) + nx * off, y1 = a.y + uy * (r + 3) + ny * off;
    const x2 = b.x - ux * (r + 6) + nx * off, y2 = b.y - uy * (r + 6) + ny * off;
    return { e, x1, y1, x2, y2, nx, ny };
  });
  // Nodeetiketter plasseres først. Vektetikettene unngår deretter boksene deres.
  // To runder: først etiketter og vekter uten hverandre, så etiketter som unngår vektene, og til slutt vekter som unngår etikettene.
  const first = placeNodeLabels(nodes, geo, [], W, H, r, showD, showPi);
  const { labels, boxes } = placeNodeLabels(nodes, geo, placeWeights(nodes, geo, r, first.boxes), W, H, r, showD, showPi);
  const weights = placeWeights(nodes, geo, r, boxes);
  const sty = {
    cur: { stroke: EDGE_COLORS.cur, width: 5.5, dash: undefined, marker: "cur" },
    tree: { stroke: EDGE_COLORS.tree, width: 4, dash: undefined, marker: "tree" },
    plain: { stroke: EDGE_COLORS.plain, width: 2.2, dash: undefined, marker: "plain" },
    rej: { stroke: EDGE_COLORS.rej, width: 2, dash: "6 4", marker: "plain" }
  };
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const mk = (k: string) => "graph-" + instanceId + "-" + k;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: Math.round(W * 1.3), height: "auto", display: "block", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Graf">
      <defs>
        {(["cur", "tree", "plain"] as const).map(k => (
          <marker key={k} id={mk(k)} markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
            <path d="M0,0 L12,6 L0,12 z" style={{ fill: EDGE_COLORS[k] }} />
          </marker>
        ))}
      </defs>
      {geo.map((g, i) => {
        if (!g) return null;
        const e = g.e, s = sty[e.kind || "plain"];
        const wp = weights[i];
        return (
          <g key={i}>
            <line x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} style={{ stroke: s.stroke }} strokeWidth={s.width} strokeDasharray={s.dash} strokeLinecap="round" markerEnd={directed ? "url(#" + mk(s.marker) + ")" : undefined} />
            {e.w !== undefined && wp && (
              <text x={wp.x} y={wp.y} textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="600"
                style={{ fill: e.w < 0 ? EDGE_COLORS.neg : "var(--fg)", paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>{showNumber(e.w)}</text>
            )}
          </g>
        );
      })}
      {nodes.map(n => {
        const st = NODE_COLORS[n.st || "w"];
        return (
          <g key={n.id}>
            {n.ringV && <circle cx={n.x} cy={n.y} r={r + 12} fill="none" strokeWidth="2.5" strokeDasharray="4 3" style={{ stroke: PATH_COLORS.v }} />}
            {n.ringU && <circle cx={n.x} cy={n.y} r={r + 7} fill="none" strokeWidth="3" strokeDasharray="5 3" style={{ stroke: PATH_COLORS.u }} />}
            <circle cx={n.x} cy={n.y} r={r} strokeWidth="2.5" style={{ fill: st.fill, fillOpacity: st.op, stroke: st.stroke }} />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="600" style={{ fill: st.text }}>{showD ? (n.d === undefined ? "–" : typeof n.d === "string" ? n.d : showNumber(n.d)) : n.id}</text>
            {showD && labels[n.id].name && (
              <text x={labels[n.id].name!.x} y={labels[n.id].name!.y} textAnchor={labels[n.id].name!.anchor} fontSize="14" fontWeight="600" style={{ fill: "var(--fg)", paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>{n.id}</text>
            )}
            {showPi && labels[n.id].pi && (
              <text x={labels[n.id].pi!.x} y={labels[n.id].pi!.y} textAnchor={labels[n.id].pi!.anchor} fontSize="14" fontWeight="600" style={{ fill: PATH_COLORS["π"], paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>{"π=" + n.pi}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Where the nodes are drawn, and the size of the drawing. */
export type DrawnGraph = WeightedGraph & { pos: Record<string, readonly [x: number, y: number]>; W?: number; H?: number };

/** The graph with the estimates so far. White nodes have no estimate, grey nodes have one, and black nodes are finished. */
export function ShortestPathFigure({ graph, d, pi, finished = [], u, v, showPi = true }: Estimates & {
  graph: DrawnGraph;
  finished?: readonly string[];
  /** The node whose edges are relaxed, and the node at the other end of the current edge. */
  u?: string | null;
  v?: string | null;
  showPi?: boolean;
}) {
  const state = (node: string): NodeState => finished.includes(node) ? "b" : d[node] === undefined || d[node] === Infinity ? "w" : "g";
  return (
    <GraphFigure
      nodes={graph.V.map(node => ({ id: node, x: graph.pos[node][0], y: graph.pos[node][1], st: state(node), d: d[node], pi: pi[node], ringU: u === node, ringV: v === node }))}
      edges={graph.E.map(([from, to, w]) => ({ u: from, v: to, w, kind: u === from && v === to ? "cur" : pi[to] === from ? "tree" : "plain" }))}
      W={graph.W} H={graph.H} showPi={showPi}
    />
  );
}
