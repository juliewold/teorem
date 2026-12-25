import { useId } from "react";
import type { DisjointSets, Forest } from "./disjunkteMengder";
import { Pill } from "./Etikett";
import { MARK_COLOURS, ROLE_COLOURS, tint } from "./farger";
import { NodeTable } from "./Paneler";

// Roten står øverst, og barna ligger under foreldrene. Hver node har fast kolonne (x), så den bare flytter seg
// vertikalt når forelderen endres. Stikomprimering flytter A opp fra nivå 2 til nivå 1 (pilen blir kortere).
const COLUMN: Record<string, number> = { A: 40, B: 105, C: 170, D: 235, E: 300 };
const NODES = Object.keys(COLUMN);
const TOP = 62, LEVEL = 70;
function placesOf(p: DisjointSets["p"]) {
  const depth = (x: string) => { let d = 0, y = x; while (p[y] !== undefined && p[y] !== y) { y = p[y]; d++; } return d; };
  return Object.fromEntries(NODES.map(x => [x, [COLUMN[x], TOP + LEVEL * depth(x)] as const]));
}

// p: forelder per node. rank: rang per node. active: noden vi jobber med. path: noder på Find-Set-stien.
// changed: pekere som nettopp ble endret (grønn). Roten får en grå stiplet ring.
type LabelBox = { l: number; r: number; t: number; b: number };
type RankLabel = { anchor: "start" | "middle" | "end"; x: number; y: number };
type ForestFigureProps = Forest & { active?: string; activeColour?: string; path?: readonly string[] };
export function ForestFigure({ p, rank, active, activeColour = MARK_COLOURS.u, path = [], changed = [] }: ForestFigureProps) {
  const W = 340, H = 262;
  const marker = useId().replace(/[^a-zA-Z0-9]/g, "");
  const POS = placesOf(p);
  const isRoot = (x: string) => p[x] === x;
  const segD = (px: number, py: number, a: readonly number[], b: readonly number[]) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / L2));
    return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
  };
  // Rangetallet legges der det ikke ligger oppå en peker, en node, en annen rangetikett eller utenfor figuren.
  const rl: Record<string, RankLabel | undefined> = {};
  const placed: LabelBox[] = [];
  const hit = (b: LabelBox, px: number, py: number, pad: number) => px > b.l - pad && px < b.r + pad && py > b.t - pad && py < b.b + pad;
  NODES.forEach(x => {
    if (rank[x] === undefined) return;
    const [cx0, cy0] = POS[x];
    const wdt = 7.4 * (`rank ${rank[x]}`).length;
    const cands: (RankLabel & { mx: number; my: number; l: number; r: number })[] = [
      { anchor: "start", x: cx0 + 28, y: cy0 + 5, mx: cx0 + 28 + wdt / 2, my: cy0, l: cx0 + 28, r: cx0 + 28 + wdt },
      { anchor: "end", x: cx0 - 28, y: cy0 + 5, mx: cx0 - 28 - wdt / 2, my: cy0, l: cx0 - 28 - wdt, r: cx0 - 28 },
      { anchor: "middle", x: cx0, y: cy0 + 44, mx: cx0, my: cy0 + 40, l: cx0 - wdt / 2, r: cx0 + wdt / 2 },
      { anchor: "middle", x: cx0, y: cy0 - 32, mx: cx0, my: cy0 - 36, l: cx0 - wdt / 2, r: cx0 + wdt / 2 }
    ];
    let pick: RankLabel = cands[0], box: LabelBox | undefined, best = -1e9;
    for (const c of cands) {
      const b = { l: c.l, r: c.r, t: c.my - 8, b: c.my + 8 };
      if (b.l < 3 || b.r > W - 3 || b.t < 4 || b.b > H - 4) continue;
      if (NODES.some(y => hit(b, POS[y][0], POS[y][1], 30))) continue;
      if (placed.some(q => !(b.r < q.l - 3 || b.l > q.r + 3 || b.b < q.t - 3 || b.t > q.b + 3))) continue;
      let score = 1e9;
      NODES.forEach(y => {
        if (p[y] !== y && p[y] !== undefined) [[b.l, b.t], [b.r, b.t], [b.l, b.b], [b.r, b.b], [c.mx, c.my]].forEach(([qx, qy]) => { score = Math.min(score, segD(qx, qy, POS[y], POS[p[y]])); });
      });
      if (score > best) { best = score; pick = c; box = b; }
    }
    if (box) placed.push(box);
    rl[x] = pick;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "hidden" }} role="img" aria-label="Disjunkte mengder som skog">
      <defs>
        <marker id={`ds9-arr-${marker}`} markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: MARK_COLOURS.p }} />
        </marker>
        <marker id={`ds9-arr-ok-${marker}`} markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#16a34a" />
        </marker>
      </defs>
      {NODES.map(x => {
        if (isRoot(x)) return null;
        const [ax, ay] = POS[x], [bx, by] = POS[p[x]];
        const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
        const ux = dx / L, uy = dy / L;
        const ok = changed.includes(x);
        return <line key={"p" + x} x1={ax + ux * 23} y1={ay + uy * 23} x2={bx - ux * 25} y2={by - uy * 25} stroke={ok ? "#16a34a" : MARK_COLOURS.p} strokeWidth={ok ? 4 : 2.5} markerEnd={`url(#ds9-arr-${ok ? "ok-" : ""}${marker})`} />;
      })}
      {NODES.map(x => {
        const [cx, cy] = POS[x];
        const rootRing = isRoot(x);
        const onPath = path.includes(x);
        const label = rl[x];
        return (
          <g key={x}>
            {rootRing && <circle cx={cx} cy={cy} r={29} fill="none" strokeWidth="2.5" strokeDasharray="5 3" style={{ stroke: "var(--muted)" }} />}
            {active === x && <circle cx={cx} cy={cy} r={34} fill="none" strokeWidth="3" style={{ stroke: activeColour }} />}
            {/* Nodene er nøytrale (uten fyll). Den aktive stien får rollen p sin tint. */}
            <circle cx={cx} cy={cy} r={22} strokeWidth={2.5} style={{ fill: onPath ? tint(ROLE_COLOURS.p) : "none", stroke: onPath ? ROLE_COLOURS.p : "var(--fg)" }} />
            <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="600" style={{ fill: onPath ? ROLE_COLOURS.p : "var(--fg)" }}>{x}</text>
            {label && <Pill x={label.x} y={label.y} anchor={label.anchor} text={`rank ${rank[x]}`} col={ROLE_COLOURS.rank} fs={12} />}
          </g>
        );
      })}
    </svg>
  );
}

/** p and rank for each node. A node without a rank has not been through Make-Set yet. */
export function ForestValues({ p, rank, changed = [] }: Forest) {
  return <NodeTable ids={NODES} rows={[
    { label: "p", key: "p", get: v => rank[v] === undefined ? "–" : p[v], hot: v => changed.includes(v) },
    { label: "rank", key: "rank", get: v => rank[v] ?? "–" }
  ]} />;
}
