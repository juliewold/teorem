// Nettverkene i maksimal flyt. Hver kant er én sti med fast strekbredde og fast pilhode. Når en kant blir aktiv, endres
// bare fargen (visuell standard, avsnitt 20).
import type { ReactNode } from "react";
import { roleColour, SHADES } from "./farger";
import { GAP, PANEL, TOP, type EdgeKind, type Layout, type NetItem, type NodeLooks, type Point, type Token } from "./tegning";

const R = 17;
const BEND = 14;
// Fast strekbredde for alle kanter og baner. Den endres aldri.
const STROKE = 2.2;

// Kanttyper: hver type har én farge, og pilhodet får samme farge. Oransje er bare for valgt sti.
// Kantfarger er rollefargen (samme hex i alle moduser). Aktiv kant er oransje med samme strek som andre kanter.
const KIND_COL: Record<EdgeKind, string> = {
  flow: SHADES.edge.light,
  active: SHADES.o.light,
  cut: "var(--fg)",
  cf: SHADES.cf.light,
  back: SHADES.back.light,
  match: SHADES.f.light
};
const KIND_MK: Record<EdgeKind, string> = { flow: "n", active: "o", cut: "k", cf: "g", back: "r", match: "f" };

// Avstand fra et punkt til et linjestykke.
function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay;
  const L2 = dx * dx + dy * dy || 1;
  let t = ((px - ax) * dx + (py - ay) * dy) / L2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

// Etiketter i grafen er ren farget tekst (rollefargen, med mørk variant på mørk side), uten bokser og uten hvit kontur.
// Brikker (sirkler) brukes bare for noder. Visuell standard, avsnitt 39.
const CH_W = 9.6; // anslag: bredde per tegn ved 15 px fet skrift, brukt til plassering
function tokW(tk: Token) { return tk.t.length * CH_W; }
function tokensWidth(tokens: readonly Token[]) { return tokens.reduce((a, tk) => a + tokW(tk), 0); }
// Tegner en etikett sentrert på (cx, cy). Tall og tekst har rollefargen. Skjuler ikke linjer: etiketten ligger på skjermen
// der kanten ikke går, og kanten tegnes først.
function renderTokens(tokens: readonly Token[], cx: number, cy: number, key: string) {
  let x = cx - tokensWidth(tokens) / 2;
  const out: ReactNode[] = [];
  tokens.forEach((tk, i) => {
    const w = tokW(tk);
    out.push(<text key={key + "t" + i} x={x} y={cy + 5.5} fontSize="15" fontWeight="600" style={{ fill: tk.c ? roleColour(tk.c) : "var(--fg)" }}>{tk.t}</text>);
    x += w;
  });
  return out;
}

// Tegner ett panel i en gruppe. Items er kanter: NetItem.
// kind velger farge og pilhode: flow (grå), active (oransje, valgt sti), cut (snitt, tekstfarge), cf (grønn), back (rød),
// match (fiolett, matchet kant). Antiparallelle kanter bøyes fra hverandre. Etiketter velges blant kandidatposisjoner:
// den med størst avstand til kurver, noder, andre etiketter og tittelbåndet vinner (samme regel som overlappskontrollen).
export function NetworkGroup({ id, ox = 0, pos, items, nodes = {}, title, w = PANEL.width, h = PANEL.height }: {
  id: string; ox?: number; pos: Layout; items: readonly NetItem[]; nodes?: NodeLooks; title?: readonly Token[]; w?: number; h?: number;
}) {
  const P = (n: string): Point => [pos[n][0] + ox, pos[n][1] + TOP];
  const keys = new Set(items.map(it => it.from + ">" + it.to));
  const marker = (suffix: string, color: string) => (
    <marker id={id + "-" + suffix} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: color }} />
    </marker>
  );
  const geo = items.map(it => {
    const a = P(it.from), b = P(it.to);
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    const sx = a[0] + ux * (R + 6), sy = a[1] + uy * (R + 6), ex = b[0] - ux * (R + 8), ey = b[1] - uy * (R + 8);
    const nx = -uy, ny = ux;
    const bend = keys.has(it.to + ">" + it.from) ? BEND : 0;
    const cx = (sx + ex) / 2 + nx * bend, cy = (sy + ey) / 2 + ny * bend;
    const at = (t: number): Point => [(1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex, (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey];
    const pts: Point[] = []; for (let k = 0; k <= 12; k++) pts.push(at(k / 12));
    return { nx, ny, at, pts, d: bend ? `M${sx},${sy} Q${cx},${cy} ${ex},${ey}` : `M${sx},${sy} L${ex},${ey}` };
  });
  const nodeNames = Object.keys(pos);
  const polyDist = (px: number, py: number, pts: readonly Point[]) => { let best = Infinity; for (let k = 0; k + 1 < pts.length; k++) best = Math.min(best, segDist(px, py, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1])); return best; };
  const placed: [x: number, y: number, half: number][] = []; // [x, y, halvbredde] for etiketter som er plassert
  // half er halvparten av etikettens bredde: en brikke skal ikke krysse en kant, en node eller en annen etikett.
  const scoreAt = (lx: number, ly: number, half: number) => {
    let best = Infinity;
    geo.forEach(g => { best = Math.min(best, polyDist(lx, ly, g.pts) - half - 2); });
    placed.forEach(([px, py, ph]) => { best = Math.min(best, Math.hypot(lx - px, ly - py) - half - ph); });
    nodeNames.forEach(k => { const [x, y] = P(k); best = Math.min(best, Math.hypot(lx - x, ly - y) - R - 4 - half); });
    best = Math.min(best, lx - ox - half - 2, ox + w - lx - half - 2, ly - 42, h - ly - 14);
    return best;
  };
  // Rekkefølge: alle kanter først, så etiketter (verdier og tekst), så noder. En etikett skal aldri skjules av en kant.
  const paths: ReactNode[] = [], labels: ReactNode[] = [], nodeEls: ReactNode[] = [];
  items.forEach((it, n) => {
    const g = geo[n];
    const kind = it.kind || "flow";
    const col = KIND_COL[kind];
    const mk = KIND_MK[kind];
    paths.push(<path key={n + "p"} d={g.d} fill="none" style={{ stroke: col, strokeWidth: STROKE }} strokeDasharray={it.dash} markerEnd={`url(#${id}-${mk})`} />);
    if (it.tokens && it.tokens.length) {
      const half = tokensWidth(it.tokens) / 2 + 3;
      let best = { sc: -Infinity, px: 0, py: 0 };
      [0.5, 0.38, 0.62, 0.28, 0.72, 0.2, 0.8].forEach((tt, ti) => [1, -1].forEach(sd => [14, 22, 30, 40, 52].forEach(off => {
        const [mx, my] = g.at(tt);
        const px = mx + g.nx * sd * off, py = my + g.ny * sd * off;
        const sc = scoreAt(px, py, half) - ti * 0.5;
        if (sc > best.sc) best = { sc, px, py };
      })));
      placed.push([best.px, best.py, half]);
      labels.push(...renderTokens(it.tokens, best.px, best.py, n + "e"));
    }
  });
  nodeNames.forEach(name => {
    const [x, y] = P(name);
    const st = nodes[name] ?? {};
    const ring = st.ring;
    if (ring) nodeEls.push(<circle key={"ring" + name} cx={x} cy={y} r={R + 5} style={{ fill: "none", stroke: ring, strokeWidth: 2.6 }} />);
    // s og t er sirkler med rollens brikke (samme som i gul boks). Andre noder er nøytrale: hvite med mørk kant, i begge moduser.
    const role = name === "s" || name === "t" ? name : null;
    const brikke = role ? SHADES[role] : null;
    // Rollenoder er brikker med rollens tint. Nøytrale noder følger temaet: bakgrunn og kant i tekstfarge.
    const fillDef = brikke ? brikke.tint : "var(--surface)";
    const line = brikke ? brikke.light : "var(--fg)";
    nodeEls.push(<circle key={"c" + name} cx={x} cy={y} r={R} style={{ fill: st.fill || fillDef, stroke: line, strokeWidth: role ? 2.6 : 1.6 }} />);
    nodeEls.push(<text key={"t" + name} x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="600" style={{ fill: line }}>{name}</text>);
    if (st.label) {
      const lab = st.label;
      const half = tokensWidth(lab) / 2 + 3;
      const cands = [[0, -28], [0, 30], [36, -12], [-36, -12], [36, 14], [-36, 14], [0, -44], [0, 44], [48, -4], [-48, -4], [50, -24], [-50, -24], [50, 22], [-50, 22], [0, -56], [0, 58]];
      let best = { score: -Infinity, px: 0, py: 0 };
      cands.forEach(([dx, dy], k) => {
        const px = x + dx, py = y + dy;
        let sc = Infinity;
        geo.forEach(g => { sc = Math.min(sc, polyDist(px, py, g.pts) - half - 4); });
        nodeNames.forEach(o => { if (o !== name) { const [ox2, oy2] = P(o); sc = Math.min(sc, Math.hypot(px - ox2, py - oy2) - R - 16); } });
        sc = Math.min(sc, Math.hypot(px - x, py - y) - (st.ring ? R + 5 : R) - 12 - half);
        sc = Math.min(sc, py - 36);
        sc = Math.min(sc, px - ox - half - 4, ox + w - px - half - 4, py - 14, h - py - 6);
        placed.forEach(([qx, qy, qh]) => { sc = Math.min(sc, Math.hypot(px - qx, py - qy) - half - qh); });
        const score = sc - k * 0.01;
        if (score > best.score) best = { score, px, py };
      });
      placed.push([best.px, best.py, half]);
      labels.push(...renderTokens(lab, best.px, best.py, "l" + name));
    }
  });
  return (
    <g>
      <defs>
        {marker("n", KIND_COL.flow)}
        {marker("o", KIND_COL.active)}
        {marker("k", KIND_COL.cut)}
        {marker("g", KIND_COL.cf)}
        {marker("r", KIND_COL.back)}
        {marker("f", KIND_COL.match)}
      </defs>
      {title && (
        <text x={ox + 4} y={17} fontSize="14" fontWeight="600" style={{ fill: "var(--fg)" }}>
          {title.map((tk, k) => <tspan key={k} style={{ fill: tk.c ? roleColour(tk.c) : "var(--fg)" }}>{tk.t}</tspan>)}
        </text>
      )}
      {paths}
      {labels}
      {nodeEls}
    </g>
  );
}

// To paneler side om side.
type Panel = { pos: Layout; items: readonly NetItem[]; nodes?: NodeLooks; title: readonly Token[] };
export function NetworkPair({ id, left, right }: { id: string; left: Panel; right: Panel }) {
  const W = PANEL.width * 2 + GAP, H = PANEL.height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <rect x="0" y="0" width={PANEL.width} height={H} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <rect x={PANEL.width + GAP} y="0" width={PANEL.width} height={H} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <NetworkGroup id={id + "L"} {...left} />
      <NetworkGroup id={id + "R"} ox={PANEL.width + GAP} {...right} />
    </svg>
  );
}

// Ett panel alene (for eksempel ett rør, eller nettverk B med snitt).
export function NetworkFigure({ id, ...panel }: { id: string } & Panel) {
  return (
    <svg viewBox={`0 0 ${PANEL.width} ${PANEL.height}`} width={PANEL.width} height={PANEL.height} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <rect x="0" y="0" width={PANEL.width} height={PANEL.height} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <NetworkGroup id={id} {...panel} />
    </svg>
  );
}
