// Forelesning 11: statiske figurer. Begreper vises som figurer, ikke som simuleringer (visuell standard, avsnitt 6).
// Alle grafene bruker samme nodeplassering som simuleringene (FLOYD_EXAMPLE), slik at nodene står på samme sted.
import { FLOYD_EXAMPLE } from "../../bibliotek/algoritmer/floyd-warshall/eksempler";
import { MATRIX_COLORS } from "../../bibliotek/korteste-vei-alle-par/farger";
import { MatrixFigure, NumberedGraph } from "../../bibliotek/korteste-vei-alle-par/Figur";
import type { Arc, Layout } from "../../bibliotek/korteste-vei-alle-par/markering";
import { weightMatrix, type WeightedEdge } from "../../bibliotek/korteste-vei-alle-par/matriser";

const { edges: FW_EDGES, layout: FW_LAYOUT, curved: FW_CURVED, labels: FW_LABELS } = FLOYD_EXAMPLE;

// Den korteste veien fra 1 til 2 går via 5, 4 og 3. Den direkte kanten 1 → 2 er 3, men den korteste avstanden er 1.
export function StiFig() {
  const path = [[1, 5], [5, 4], [4, 3], [3, 2]].map(([u, v]) => ({ from: u, to: v, color: MATRIX_COLORS.d, bend: 0, marker: "d" }));
  return (
    <svg viewBox="0 0 560 270" width={560} height={270} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Korteste vei fra 1 til 2 er 1 → 5 → 4 → 3 → 2">
      <NumberedGraph id="sti" W={560} H={270} nodes={FW_LAYOUT} edges={FW_EDGES} arcs={path} curved={FW_CURVED} labelOpts={FW_LABELS} />
    </svg>
  );
}

// Negativ sykel: 1 → 2 har vekt 1, og 2 → 1 har vekt −3. Sykelen har vekt −2.
// Etter første runde (k = 1) er d_22 = min(0, d_21 + d_12) = −2. En negativ verdi på diagonalen viser en negativ sykel.
export function NegSyklusFig() {
  const edges: WeightedEdge[] = [[1, 2, 1], [2, 1, -3]];
  const W = weightMatrix(2, edges);
  // D(1): bare d_22 endres, fordi d_22 = min(d_22, d_21 + d_12) = min(0, −3 + 1) = −2. Resten er som i W.
  const D1 = [[0, 0, 0], [0, 0, 1], [0, -3, -2]];
  return (
    <svg viewBox="0 0 600 200" width={600} height={200} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Negativ sykel med diagonal −2">
      <NumberedGraph id="neg" W={300} H={200} nodes={{ 1: [70, 100], 2: [210, 100] }}
        arcs={[
          { from: 1, to: 2, color: MATRIX_COLORS.w, bend: 22, marker: "w", label: "1", lx: 0, ly: 26 },
          { from: 2, to: 1, color: MATRIX_COLORS.neg, bend: 22, marker: "neg", label: "−3", lx: 0, ly: -22 }
        ]} />
      <MatrixFigure M={W} n={2} x0={300} y0={50} title="W" cell={44} />
      <MatrixFigure M={D1} n={2} x0={440} y0={50} title="D(1)" cell={44} />
    </svg>
  );
}

// i, j og k: to valg for d_ij(k). Enten bruker den korteste veien ikke k, eller den går via k.
export function KFig() {
  const nodes: Layout = { i: [80, 135], k: [240, 80], j: [400, 135] };
  const arcs: Arc[] = [
    { from: "i", to: "j", color: MATRIX_COLORS.j, bend: -32, marker: "j", label: "uten k", ly: 20 },
    { from: "i", to: "k", color: MATRIX_COLORS.k, bend: 0, marker: "k", label: "til k", lx: -10, ly: -8 },
    { from: "k", to: "j", color: MATRIX_COLORS.k, bend: 0, marker: "k", label: "fra k", lx: 14, ly: -8 }
  ];
  return (
    <svg viewBox="0 0 600 220" width={600} height={220} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Korteste vei enten uten k eller via k">
      <NumberedGraph id="kf" W={600} H={220} nodes={nodes} arcs={arcs} roles={{ i: [["i", MATRIX_COLORS.i]], j: [["j", MATRIX_COLORS.j]], k: [["k", MATRIX_COLORS.k]] }} />
    </svg>
  );
}

// Trekantulikheten d_ij ≤ d_ik + d_kj som to små bilder. Til venstre er den direkte kanten lengst (5). Til høyre
// er veien via k kortere (2 + 2 = 4), så den direkte avstanden oppdateres til 4. Det er hele regelen i én figur.
type Point = readonly [x: number, y: number];
export function TrekantFig() {
  const r = 17;
  const seg = (p: Point, q: Point) => {
    const dx = q[0] - p[0];
    const dy = q[1] - p[1];
    const L = Math.hypot(dx, dy);
    const ux = dx / L;
    const uy = dy / L;
    return { x1: p[0] + ux * r, y1: p[1] + uy * r, x2: q[0] - ux * (r + 6), y2: q[1] - uy * (r + 6) };
  };
  const Pil = ({ p, q, c, w, mk, dash, label, lx = 0, ly = 0, id }: {
    p: Point; q: Point; c: string; w: number; mk: string; dash?: boolean; label: string; lx?: number; ly?: number; id: string;
  }) => {
    const s = seg(p, q);
    const mx = (p[0] + q[0]) / 2 + lx;
    const my = (p[1] + q[1]) / 2 + ly;
    return (
      <g>
        <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={c} strokeWidth={w} strokeDasharray={dash ? "6 5" : undefined} markerEnd={`url(#${id}-${mk})`} />
        <text x={mx} y={my} textAnchor="middle" fontSize="18" fontWeight="600" style={{ fill: c }}>{label}</text>
      </g>
    );
  };
  const Knute = ({ p, bokstav, c }: { p: Point; bokstav: string; c: string }) => (
    <g>
      <circle cx={p[0]} cy={p[1]} r={r} style={{ fill: "var(--surface)", stroke: c, strokeWidth: 2.5 }} />
      <text x={p[0]} y={p[1] + 6} textAnchor="middle" fontSize="18" fontWeight="600" style={{ fill: c }}>{bokstav}</text>
    </g>
  );
  const Panel = ({ cx, id, direkte, direkteFarge, direkteTekst, tittel }: {
    cx: number; id: string; direkte: number; direkteFarge: string; direkteTekst: string; tittel: string;
  }) => {
    const i: Point = [cx - 70, 150];
    const j: Point = [cx + 70, 150];
    const k: Point = [cx, 60];
    return (
      <g>
        <text x={cx} y={24} textAnchor="middle" fontSize="16" fontWeight="600" style={{ fill: "var(--fg)" }}>{tittel}</text>
        <Pil id={id} p={i} q={k} c={MATRIX_COLORS.k} w={2.5} mk="k" label="2" lx={-16} ly={-6} />
        <Pil id={id} p={k} q={j} c={MATRIX_COLORS.k} w={2.5} mk="k" label="2" lx={16} ly={-6} />
        <Pil id={id} p={i} q={j} c={direkteFarge} w={direkte} mk={direkteFarge === MATRIX_COLORS.d ? "d" : "w"} label={direkteTekst} lx={0} ly={30} dash={direkteFarge !== MATRIX_COLORS.d} />
        <Knute p={i} bokstav="i" c={MATRIX_COLORS.i} />
        <Knute p={j} bokstav="j" c={MATRIX_COLORS.j} />
        <Knute p={k} bokstav="k" c={MATRIX_COLORS.k} />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 600 236" width={600} height={236} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Trekantulikheten: den direkte kanten fra i til j er 5, og veien via k er 2 + 2 = 4, så avstanden oppdateres til 4">
      <defs>
        {[["w", MATRIX_COLORS.w], ["d", MATRIX_COLORS.d], ["k", MATRIX_COLORS.k]].map(([n, c]) => (
          <marker key={n} id={`tri-${n}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: c }} />
          </marker>
        ))}
      </defs>
      <Panel cx={150} id="tri" tittel="Direkte kant: 5" direkte={2.5} direkteFarge={MATRIX_COLORS.w} direkteTekst="5" />
      <Panel cx={450} id="tri" tittel="Via k: 2 + 2 = 4" direkte={4} direkteFarge={MATRIX_COLORS.d} direkteTekst="4" />
      <line x1={272} y1={128} x2={328} y2={128} stroke={MATRIX_COLORS.w} strokeWidth={2.5} markerEnd="url(#tri-w)" />
      <text x={300} y={112} textAnchor="middle" fontSize="13" fontWeight="600" style={{ fill: "var(--muted)" }}>Oppdater</text>
    </svg>
  );
}
