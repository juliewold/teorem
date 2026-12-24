// Forelesning 11: statiske figurer. Begreper vises som figurer, ikke som simuleringer (visuell standard, avsnitt 6).
// Alle grafene bruker samme nodeplassering som simuleringene (FW_LAYOUT), slik at nodene står på samme sted.
import { GraphSvg11, MatrixSvg11, FW_LAYOUT, FW_CURVED, FW_LABELS, FW_LABELS_W, scalePos, type Arc, type Layout } from "./lec11-felles";
import { VCOL11 } from "./lec11-farger";
import { FW_EDGES, weightMatrix, type WeightedEdge } from "./lec11-algoritmer";

// Vektmatrisen W ved siden av grafen. Diagonalen er 0, ∞ er manglende kant, og negative vekter er røde.
export function GrafMatrisFig() {
  const W = weightMatrix(5, FW_EDGES);
  // Grafen er skalert ned, og matrisen står til høyre. Hele figuren er innenfor viewBox (ingenting kuttes).
  const P = scalePos(FW_LAYOUT, 0.75, -37, 0);
  // Rad-indeksene er i (blå) og kolonne-indeksene er j (brun), slik forklaringsteksten sier.
  const rowRole = { 1: [VCOL11.i], 2: [VCOL11.i], 3: [VCOL11.i], 4: [VCOL11.i], 5: [VCOL11.i] };
  const colRole = { 1: [VCOL11.j], 2: [VCOL11.j], 3: [VCOL11.j], 4: [VCOL11.j], 5: [VCOL11.j] };
  return (
    <svg viewBox="0 0 600 236" width={600} height={236} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Graf og vektmatrisen W">
      <GraphSvg11 id="gm" W={370} H={236} nodes={P} edges={FW_EDGES} curved={{ "4-1": 150 }} labelOpts={FW_LABELS_W} />
      <MatrixSvg11 M={W} n={5} x0={380} y0={20} title="W" cell={34} rowRole={rowRole} colRole={colRole} />
    </svg>
  );
}

// Den korteste veien fra 1 til 2 går via 5, 4 og 3. Den direkte kanten 1 → 2 er 3, men den korteste avstanden er 1.
export function StiFig() {
  const path = [[1, 5], [5, 4], [4, 3], [3, 2]].map(([u, v]) => ({ from: u, to: v, color: VCOL11.d, bend: 0, marker: "d" }));
  return (
    <svg viewBox="0 0 560 270" width={560} height={270} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Korteste vei fra 1 til 2 er 1 → 5 → 4 → 3 → 2">
      <GraphSvg11 id="sti" W={560} H={270} nodes={FW_LAYOUT} edges={FW_EDGES} arcs={path} curved={FW_CURVED} labelOpts={FW_LABELS} />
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
      <GraphSvg11 id="neg" W={300} H={200} nodes={{ 1: [70, 100], 2: [210, 100] }}
        arcs={[
          { from: 1, to: 2, color: VCOL11.w, bend: 22, marker: "w", label: "1", lx: 0, ly: 26 },
          { from: 2, to: 1, color: VCOL11.neg, bend: 22, marker: "neg", label: "−3", lx: 0, ly: -22 }
        ]} />
      <MatrixSvg11 M={W} n={2} x0={300} y0={50} title="W" cell={44} />
      <MatrixSvg11 M={D1} n={2} x0={440} y0={50} title="D(1)" cell={44} />
    </svg>
  );
}

// i, j og k: to valg for d_ij(k). Enten bruker den korteste veien ikke k, eller den går via k.
export function KFig() {
  const nodes: Layout = { i: [80, 135], k: [240, 80], j: [400, 135] };
  const arcs: Arc[] = [
    { from: "i", to: "j", color: VCOL11.j, bend: -32, marker: "j", label: "uten k", ly: 20 },
    { from: "i", to: "k", color: VCOL11.k, bend: 0, marker: "k", label: "til k", lx: -10, ly: -8 },
    { from: "k", to: "j", color: VCOL11.k, bend: 0, marker: "k", label: "fra k", lx: 14, ly: -8 }
  ];
  return (
    <svg viewBox="0 0 600 220" width={600} height={220} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Korteste vei enten uten k eller via k">
      <GraphSvg11 id="kf" W={600} H={220} nodes={nodes} arcs={arcs} roles={{ i: [["i", VCOL11.i]], j: [["j", VCOL11.j]], k: [["k", VCOL11.k]] }} />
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
        <Pil id={id} p={i} q={k} c={VCOL11.k} w={2.5} mk="k" label="2" lx={-16} ly={-6} />
        <Pil id={id} p={k} q={j} c={VCOL11.k} w={2.5} mk="k" label="2" lx={16} ly={-6} />
        <Pil id={id} p={i} q={j} c={direkteFarge} w={direkte} mk={direkteFarge === VCOL11.d ? "d" : "w"} label={direkteTekst} lx={0} ly={30} dash={direkteFarge !== VCOL11.d} />
        <Knute p={i} bokstav="i" c={VCOL11.i} />
        <Knute p={j} bokstav="j" c={VCOL11.j} />
        <Knute p={k} bokstav="k" c={VCOL11.k} />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 600 236" width={600} height={236} style={{ maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="Trekantulikheten: den direkte kanten fra i til j er 5, og veien via k er 2 + 2 = 4, så avstanden oppdateres til 4">
      <defs>
        {[["w", VCOL11.w], ["d", VCOL11.d], ["k", VCOL11.k]].map(([n, c]) => (
          <marker key={n} id={`tri-${n}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: c }} />
          </marker>
        ))}
      </defs>
      <Panel cx={150} id="tri" tittel="Direkte kant: 5" direkte={2.5} direkteFarge={VCOL11.w} direkteTekst="5" />
      <Panel cx={450} id="tri" tittel="Via k: 2 + 2 = 4" direkte={4} direkteFarge={VCOL11.d} direkteTekst="4" />
      <line x1={272} y1={128} x2={328} y2={128} stroke={VCOL11.w} strokeWidth={2.5} markerEnd="url(#tri-w)" />
      <text x={300} y={112} textAnchor="middle" fontSize="13" fontWeight="600" style={{ fill: "var(--muted)" }}>Oppdater</text>
    </svg>
  );
}
