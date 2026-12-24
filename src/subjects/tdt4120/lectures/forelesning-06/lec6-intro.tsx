// Forelesning 6, tema 3: figurer som viser tankegangen i dynamisk programmering.
// Eksempelet er trappen: f(n) = antall måter å gå opp n trinn med steg på 1 eller 2 trinn.
// Grunntilfeller: f(0) = 1 (stå på bakken) og f(1) = 1. Da blir f(2) = 2, f(3) = 3 og f(4) = 5.
// Farger: hvert delproblem har én farge (trinn 0 turkis, trinn 1 brun, trinn 2 oransje, trinn 3 blå, trinn 4 skiferblå).
// Svar (f-verdier) er grønne. En pil har fargen til delproblemet den henter svaret fra.
// Alle figurene er statiske. Tallene, kallrekkefølgen og lageret genereres fra algoritmene under.
import type { ReactNode } from "react";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

export const TRIN: Record<number, string> = { 0: VCOL6.q, 1: VCOL6.p, 2: VCOL6.j, 3: VCOL6.i, 4: VCOL6.n };

// ---------- Trappen: én vei av gangen ----------
// Posisjon q er «q trinn oppe». Posisjon 0 er bakken, og posisjon q ≥ 1 er midt på trinn q.
function posXY(x0: number, sw: number, base: number, sh: number, q: number) {
  return q === 0 ? [x0 - sw / 2, base] : [x0 + (q - 0.5) * sw, base - q * sh];
}

// Én vei opp trappen: stigen, og en bue for hvert steg. moves er stegene, for eksempel [1, 2, 1].
// Siste steg får en egen farge, slik at det er tydelig hvilket delproblem veien kommer fra.
function Vei({ moves, x0, last }: { moves: readonly number[]; x0: number; last: "i" | "j" }) {
  const base = 180, sw = 26, sh = 20;
  const n = moves.reduce((a, b) => a + b, 0);
  let d = `M${x0},${base}`;
  for (let p = 0; p < n; p++) d += ` L${x0 + p * sw},${base - (p + 1) * sh} L${x0 + (p + 1) * sw},${base - (p + 1) * sh}`;
  // Trinnet man står på før og etter hvert steg.
  const pts = [0];
  for (const m of moves) pts.push(pts[pts.length - 1] + m);
  return (
    <g>
      <path d={d} style={{ fill: "none", stroke: FG, strokeWidth: 2.2, strokeLinejoin: "round" }} />
      {moves.map((_, k) => {
        const a = pts[k], b = pts[k + 1];
        const [x1, y1] = posXY(x0, sw, base, sh, a), [x2, y2] = posXY(x0, sw, base, sh, b);
        const hi = k === moves.length - 1;
        const col = hi ? VCOL6[last] : "#94a3b8";
        const lift = 14 + (b - a) * 10;
        const ym = Math.min(y1, y2) - lift;
        return (
          <path key={k} d={`M${x1},${y1 - 6} Q${(x1 + x2) / 2},${ym} ${x2},${y2 - 6}`}
            style={{ fill: "none", stroke: col, strokeWidth: hi ? 2.8 : 1.8 }}
            markerEnd={mk(hi ? last : "grey")} />
        );
      })}
      {Array.from({ length: n }, (_, k) => {
        const [x, y] = posXY(x0, sw, base, sh, k + 1);
        return <circle key={k} cx={x} cy={y - 12} r={7} style={{ fill: SURF, stroke: FG, strokeWidth: 1.4 }} />;
      })}
      <text x={x0 + (n * sw) / 2} y={base + 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: FG }}>{moves.join(" + ")}</text>
    </g>
  );
}

// Trinn 4: de fem veiene, sortert etter hvilket delproblem det siste steget kommer fra.
export function TrappFire() {
  const blue = [[1, 1, 1, 1], [1, 2, 1], [2, 1, 1]];
  const orange = [[1, 1, 2], [2, 2]];
  let x = 14;
  const items: ReactNode[] = [];
  const place = (ways: readonly (readonly number[])[], last: "i" | "j") => {
    ways.forEach(w => {
      items.push(<Vei key={w.join("")} moves={w} x0={x + 16} last={last} />);
      x += 4 * 26 + 24;
    });
  };
  const startBlue = x;
  place(blue, "i");
  const endBlue = x - 24;
  x += 22;
  const startOr = x;
  place(orange, "j");
  const endOr = x - 24;
  items.unshift(
    <text key="tb" x={(startBlue + endBlue) / 2} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: VCOL6.i }}>3 måter: siste steg er ett steg fra trinn 3</text>,
    <line key="lb" x1={startBlue} y1={42} x2={endBlue} y2={42} style={{ stroke: VCOL6.i, strokeWidth: 3 }} />,
    <text key="to" x={(startOr + endOr) / 2} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: VCOL6.j }}>2 måter: siste steg er hopp fra trinn 2</text>,
    <line key="lo" x1={startOr} y1={42} x2={endOr} y2={42} style={{ stroke: VCOL6.j, strokeWidth: 3 }} />
  );
  return (
    <svg viewBox="0 0 700 215" width="700" height="215" style={{ display: "block", maxWidth: "100%", height: "auto" }} role="img" aria-label="De fem måtene å nå trinn 4">
      <ArrowDefs />
      {items}
    </svg>
  );
}

// ---------- Trærne: generert fra algoritmen ----------
// Hver node er et kall f(n). Trinn 0 og 1 er grunntilfeller, og de har ingen barn.
type Kall = { id: number; n: number; depth: number; parent: number | null; kids: number[]; x: number; y: number };
export function byggF(N: number) {
  const nodes: Kall[] = [];
  const build = (n: number, depth: number, parent: number | null) => {
    const id = nodes.length;
    nodes.push({ id, n, depth, parent, kids: [], x: 0, y: 0 });
    if (parent !== null) nodes[parent].kids.push(id);
    if (n >= 2) { build(n - 1, depth + 1, id); build(n - 2, depth + 1, id); }
    return id;
  };
  build(N, 0, null);
  let leaf = 0;
  const place = (id: number, pitch: number) => {
    const nd = nodes[id];
    if (nd.kids.length === 0) { nd.x = 46 + leaf * pitch; leaf++; }
    else { nd.kids.forEach(k => place(k, pitch)); nd.x = nd.kids.reduce((a, k) => a + nodes[k].x, 0) / nd.kids.length; }
    nd.y = 42 + nd.depth * 78;
  };
  place(0, 96);
  return nodes;
}

// Med lagring: hvor mange verdier som regnes ut, hvilke kall som slår opp, og hvilke som aldri gjøres.
// Oppslag hopper over barna til noden, og de noder blir stående som ikke besøkt.
export function memoHendelser(nodes: readonly Kall[]) {
  const cache: Record<number, number | undefined> = {};
  const hit: number[] = [];
  const skipped: number[] = [];
  let utregninger = 0;
  const visit = (id: number): number => {
    const nd = nodes[id];
    const lagret = cache[nd.n];
    if (lagret !== undefined) {
      hit.push(id);
      nodes.filter(x => x.parent === id).forEach(x => skipped.push(x.id));
      return lagret;
    }
    const v = nd.n < 2 ? 1 : visit(nd.kids[0]) + visit(nd.kids[1]);
    cache[nd.n] = v;
    utregninger++;
    return v;
  };
  visit(0);
  return { utregninger, hit, skipped };
}

// Trær: nodene farges etter delproblemet. Kallnummeret står i det lille merket øverst til venstre.
// hitIds får en stiplet ramme og «slå opp». dimIds er noder som ikke besøkes.
type TreProps = { nodes: readonly Kall[]; height?: number; hitIds?: readonly number[]; dimIds?: readonly number[]; showOrder?: boolean };
export function FTre({ nodes, height = 300, hitIds = [], dimIds = [], showOrder = true }: TreProps) {
  const width = 460;
  // Nummeret til en node er plassen den har i listen.
  const edges = nodes.flatMap(nd => (nd.parent === null ? [] : [[nodes[nd.parent], nd]]));
  const R = 22;
  const dimmed = (id: number) => dimIds.includes(id);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img">
      {edges.map(([na, nb], k) => {
        const off = dimmed(nb.id);
        return <line key={k} x1={na.x} y1={na.y + R} x2={nb.x} y2={nb.y - R} style={{ stroke: off ? "#cbd5e1" : FG, strokeWidth: 1.8, strokeDasharray: off ? "4 4" : undefined }} />;
      })}
      {nodes.map(nd => {
        const hit = hitIds.includes(nd.id);
        const off = dimmed(nd.id);
        const col = off ? "#cbd5e1" : TRIN[nd.n];
        return (
          <g key={nd.id}>
            <circle cx={nd.x} cy={nd.y} r={R} style={{ fill: hit ? "transparent" : SURF, stroke: col, strokeWidth: 3, strokeDasharray: hit || off ? "4 3" : undefined }} />
            <text x={nd.x} y={nd.y + 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 600, fill: off ? "var(--muted)" : col }}>{nd.n}</text>
            {showOrder && !off && <g>
              <circle cx={nd.x - R + 2} cy={nd.y - R + 2} r={9} style={{ fill: FG, stroke: SURF, strokeWidth: 1.4 }} />
              <text x={nd.x - R + 2} y={nd.y - R + 6} textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: SURF }}>{nd.id + 1}</text>
            </g>}
            {hit && <text x={nd.x} y={nd.y + R + 15} textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: VCOL6.b }}>slå opp</text>}
          </g>
        );
      })}
    </svg>
  );
}

// Overlapp: rekursjonstreet for trinn 4 uten lagring. Samme delproblem får samme farge og kommer opp igjen.
export function OverlappTre() {
  const nodes = byggF(4);
  const count: Record<number, number> = {};
  nodes.forEach(nd => { count[nd.n] = (count[nd.n] || 0) + 1; });
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      <FTre nodes={nodes} />
      <div style={{ fontSize: 16, lineHeight: 1.7, flex: "1 1 220px" }}>
        <div><b>{nodes.length} kall</b> for trinn 4.</div>
        <div>Trinn 2 kalles <b style={{ color: TRIN[2] }}>{count[2]} ganger</b>.</div>
        <div>Trinn 1 kalles <b style={{ color: TRIN[1] }}>{count[1]} ganger</b>.</div>
        <div>Trinn 0 kalles <b style={{ color: TRIN[0] }}>{count[0]} ganger</b>.</div>
        <div style={{ marginTop: 6, color: MUTED }}>Tallene i de små merkene viser kallrekkefølgen.</div>
      </div>
    </div>
  );
}
