// Grafen og matrisen i korteste vei fra alle til alle.
import type { CSSProperties } from "react";
import { CELL_COLORS, EDGE_COLORS, MATRIX_COLORS, showNumber } from "./farger";
import type { Arc, Curved, IndexRoles, LabelOptions, Layout, Point, Roles } from "./markering";

// Graf i SVG. nodes: { id: [x, y] }. edges: [[u, v, w]] tegnes som nøytrale kanter, og vektene vises som etiketter.
// arcs: [{ from, to, color, bend, marker, label }] er tegnet over kantene (relevante veier). Strek og pilspiss er de samme som for kanter.
// roles: { id: [[tekst, farge]] } tegnes som ringer rundt noden.
// curved: { "u-v": bend } gjør kanten buet. Vekter under null er røde. Etiketter har en halo i flatens farge.
// Alle kanter og relevante veier har samme strek. Når en kant markeres, endres bare fargen (ingen stiplet linje,
// annen tykkelse, annen pilspiss eller annen plassering).
const EDGE_WIDTH = 1.8;

export function NumberedGraph({ id, W, H, nodes, edges = [], arcs = [], roles = {}, labelOpts = {}, curved = {}, noLabels = false }: {
  id: string; W: number; H: number; nodes: Layout; edges?: readonly (readonly [from: number, to: number, weight?: number])[]; arcs?: readonly Arc[]; roles?: Roles;
  labelOpts?: LabelOptions; curved?: Curved; noLabels?: boolean;
}) {
  const R = 18;
  const mk = (suffix: string, color: string) => (
    <marker id={id + "-" + suffix} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: color }} />
    </marker>
  );
  const halo: CSSProperties = { paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4, strokeLinejoin: "round" };
  // Start og slutt på kanten, rett ut fra sirklene.
  const ends = (a: Point, b: Point) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    return { ux, uy, x1: a[0] + ux * (R + 9), y1: a[1] + uy * (R + 9), x2: b[0] - ux * (R + 9), y2: b[1] - uy * (R + 9) };
  };
  // Kurve med kontrollpunkt forskjøvet bend langs normalen. Returnerer sti og midtpunkt (t = 0.5).
  const curve = (a: Point, b: Point, bend: number) => {
    const e = ends(a, b);
    const nx = -e.uy, ny = e.ux;
    const cx = (a[0] + b[0]) / 2 + nx * bend, cy = (a[1] + b[1]) / 2 + ny * bend;
    const d = `M${e.x1},${e.y1} Q${cx},${cy} ${e.x2},${e.y2}`;
    const mx = 0.25 * e.x1 + 0.5 * cx + 0.25 * e.x2, my = 0.25 * e.y1 + 0.5 * cy + 0.25 * e.y2;
    return { d, mx, my, e, nx, ny };
  };
  const els = [];
    for (const [u, v, w = 1] of edges) {
      const a = nodes[u], b = nodes[v];
      const key = u + "-" + v;
      const col = w < 0 ? EDGE_COLORS.neg : EDGE_COLORS.plain;
      if (curved[key] !== undefined) {
        const c = curve(a, b, curved[key]);
        els.push(<path key={"e" + key} d={c.d} fill="none" style={{ stroke: col, strokeWidth: EDGE_WIDTH }} markerEnd={`url(#${id}-plain)`} />);
        if (!noLabels) {
          const o = labelOpts[key] || {};
          els.push(<text key={"w" + key} x={c.mx + (o.dx || 0)} y={c.my + (o.dy || 0) + 5} textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: w < 0 ? MATRIX_COLORS.neg : MATRIX_COLORS.w, ...halo }}>{w}</text>);
        }
      } else {
        const e = ends(a, b);
        els.push(<line key={"e" + key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} style={{ stroke: col, strokeWidth: EDGE_WIDTH }} markerEnd={`url(#${id}-plain)`} />);
        if (!noLabels) {
          const o = labelOpts[key] || {};
          const t = o.t ?? 0.5, side = o.side ?? 1;
          const px = e.x1 + (e.x2 - e.x1) * t, py = e.y1 + (e.y2 - e.y1) * t;
          const off = 15 * side;
          els.push(<text key={"w" + key} x={px - e.uy * off} y={py + e.ux * off + 5} textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: w < 0 ? MATRIX_COLORS.neg : MATRIX_COLORS.w, ...halo }}>{w}</text>);
        }
      }
    }
  for (const [n, arc] of arcs.entries()) {
    const a = nodes[arc.from], b = nodes[arc.to];
    const c = curve(a, b, arc.bend || 0);
    els.push(<path key={"a" + n} d={c.d} fill="none" style={{ stroke: arc.color, strokeWidth: EDGE_WIDTH }} markerEnd={`url(#${id}-${arc.marker || "plain"})`} />);
    if (arc.label) {
      els.push(<text key={"al" + n} x={c.mx + (arc.lx || 0)} y={c.my + (arc.ly || 0)} textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: arc.color, ...halo }}>{arc.label}</text>);
    }
  }
  for (const k of Object.keys(nodes)) {
    const [x, y] = nodes[k];
    els.push(<circle key={"c" + k} cx={x} cy={y} r={R} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.6 }} />);
    els.push(<text key={"t" + k} x={x} y={y + 5} textAnchor="middle" fontSize="16" fontWeight="600" style={{ fill: "var(--fg)" }}>{k}</text>);
    const role = roles[k] || [];
    // Rollene vises som ringer rundt noden i rollefargen (innerst til ytterst). Ingen tekst, så ingenting kan overlappe.
    role.forEach(([, col], idx) => {
      els.push(<circle key={"ring" + k + "-" + idx} cx={x} cy={y} r={R + 3 + idx * 2.6} style={{ fill: "none", stroke: col, strokeWidth: 2.2 }} />);
    });
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <defs>
        {mk("plain", EDGE_COLORS.plain)}
        {mk("d", MATRIX_COLORS.d)}
        {mk("w", MATRIX_COLORS.w)}
        {mk("i", MATRIX_COLORS.i)}
        {mk("j", MATRIX_COLORS.j)}
        {mk("k", MATRIX_COLORS.k)}
        {mk("t", MATRIX_COLORS.t)}
        {mk("pi", MATRIX_COLORS.pi)}
        {mk("neg", MATRIX_COLORS.neg)}
        {mk("fg", "var(--fg)")}
      </defs>
      {els}
    </svg>
  );
}

// Matrise i SVG: firkantede celler og pilleformede indekser (visuell standard, avsnitt 5).
// M: 1-indeksert matrise. cur: { i, j } aktiv celle (tykk kant). used: [[i, j]] brukte celler (stiplet grønn kant).
// upd: [i, j] oppdatert celle (grønn fyll). rowRole / colRole: { idx: farge } for indeks som er aktive.
export function MatrixFigure({ M, n, x0 = 0, y0 = 0, title, cell = 36, cur = null, used = [], upd = null, rowRole = {}, colRole = {}, neg = true, oneColor, usedColor = MATRIX_COLORS.d, updColor = CELL_COLORS.upd, okAll = false, titleColor = "var(--fg)" }: {
  M: readonly (readonly (number | null)[])[]; n: number; x0?: number; y0?: number; title: string; cell?: number;
  cur?: { i: number; j: number } | null; used?: readonly (readonly [number, number])[]; upd?: readonly [number, number] | null;
  rowRole?: IndexRoles; colRole?: IndexRoles; neg?: boolean; oneColor?: string; usedColor?: string; updColor?: string; okAll?: boolean; titleColor?: string;
}) {
  const lab = 26;
  const cx = (j: number) => x0 + lab + 8 + (j - 1) * cell;
  const cy = (i: number) => y0 + lab + 8 + (i - 1) * cell;
  const els = [];
  // En indeks kan ha to roller (i og k er samme tall). Da tegnes to ringer, den ene inni den andre.
  const pill = (x: number, y: number, w: number, h: number, list: readonly string[], key: string) => {
    if (!list.length) return <rect key={key} x={x} y={y} width={w} height={h} rx={h / 2} style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1 }} />;
    return list.map((c, idx) => (
      <rect key={key + idx} x={x + idx * 3} y={y + idx * 3} width={w - idx * 6} height={h - idx * 6} rx={(h - idx * 6) / 2}
        style={{ fill: idx === 0 ? "var(--surface)" : "none", stroke: c, strokeWidth: 2.2 }} />
    ));
  };
  const hdrCol = (roles: readonly string[]) => roles[0] ?? "var(--muted)";
  for (let j = 1; j <= n; j++) {
    const roles = colRole[j] ?? [];
    els.push(
      <g key={"c" + j}>
        {pill(cx(j) + cell / 2 - 14, y0, 28, lab, roles, "cp" + j)}
        <text x={cx(j) + cell / 2} y={y0 + lab / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: hdrCol(roles) }}>{j}</text>
      </g>
    );
  }
  for (let i = 1; i <= n; i++) {
    const roles = rowRole[i] ?? [];
    els.push(
      <g key={"r" + i}>
        {pill(x0, cy(i) + cell / 2 - lab / 2, lab + 6, lab, roles, "rp" + i)}
        <text x={x0 + (lab + 6) / 2} y={cy(i) + cell / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: hdrCol(roles) }}>{i}</text>
      </g>
    );
  }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      const v = M[i][j];
      const isCur = cur && cur.i === i && cur.j === j;
      const isUsed = used.some(([a, b]) => a === i && b === j);
      const isUpd = upd && upd[0] === i && upd[1] === j;
      const active = isCur || isUsed || isUpd;
      const fill = okAll ? CELL_COLORS.ok : isUpd ? updColor : CELL_COLORS.bg;
      const stroke = isCur ? "var(--fg)" : isUsed ? usedColor : CELL_COLORS.line;
      const sw = isCur ? 3.2 : isUsed ? 2.4 : 1.2;
      const isNeg = neg && typeof v === "number" && v < 0;
      // Aktive celler får rollefargen i verdien, slik at verdien står i samme farge som brikken i gul boks.
      const colr = isNeg ? MATRIX_COLORS.neg : active ? usedColor : v === null ? CELL_COLORS.muted : v === 1 && oneColor ? oneColor : "var(--fg)";
      els.push(
        <g key={"c" + i + "-" + j}>
          <rect x={cx(j)} y={cy(i)} width={cell} height={cell} rx={6} style={{ fill, stroke }} strokeWidth={sw} strokeDasharray={isUsed && !isCur ? "5 3" : undefined} />
          <text x={cx(j) + cell / 2} y={cy(i) + cell / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={active ? 600 : 400} style={{ fill: colr, fontVariantNumeric: "tabular-nums" }}>{v === null ? "NIL" : showNumber(v)}</text>
        </g>
      );
    }
  }
  return (
    <g>
      <text x={x0} y={y0 - 8} fontSize="16" fontWeight="600" style={{ fill: titleColor }}>{title}</text>
      {els}
    </g>
  );
}
