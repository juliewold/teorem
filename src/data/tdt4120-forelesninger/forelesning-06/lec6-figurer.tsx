// @ts-nocheck
// Forelesning 6: figurene, tegnet i SVG så de skaleres uten å kutte noe (FitFig i forelesning 4).
// Tallbokser er firkanter, indekser er piller, og pilene viser hvilke celler verdien kommer fra.
// Ferdige celler har hvit bakgrunn, celler som ikke er beregnet er stiplede, og den aktive cellen har variabelfarge.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

// Pilspisser i variabelfarge. Id-ene er like i alle figurer, og pilene velger farge etter nøkkel.
export function ArrowDefs() {
  return (
    <defs>
      {Object.keys(VCOL6).map(k => (
        <marker key={k} id={"ah6-" + k.replace(/[^A-Za-z]/g, "x")} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: VCOL6[k] }} />
        </marker>
      ))}
      <marker id="ah6-grey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" style={{ fill: "#94a3b8" }} />
      </marker>
    </defs>
  );
}
export const mk = (k) => "url(#ah6-" + String(k).replace(/[^A-Za-z]/g, "x") + ")";

// Firkantet tallboks i SVG. state: todo (ikke beregnet), done (ferdig), cur (aktiv celle), src (hentes fra).
export function Cell({ x, y, s = 52, val, state = "done", color = VCOL6.j, label }) {
  const todo = state === "todo";
  const cur = state === "cur";
  const src = state === "src";
  const stroke = cur ? VCOL6.j : src ? color : todo ? "#94a3b8" : FG;
  const fill = cur ? "color-mix(in srgb, var(--v-j) 22%, transparent)" : src ? `color-mix(in srgb, ${color} 18%, transparent)` : todo ? "transparent" : SURF;
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={8} style={{ fill, stroke, strokeWidth: cur || src ? 3.5 : 2.2, strokeDasharray: todo ? "5 4" : undefined }} />
      <text x={x + s / 2} y={y + s / 2 + 7} textAnchor="middle" style={{ fontSize: 22, fontWeight: 800, fill: todo ? "#94a3b8" : cur ? VCOL6.j : src ? color : FG }}>
        {todo ? "" : String(val)}
      </text>
      {label && <text x={x + s / 2} y={y - 8} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: cur ? VCOL6.j : src ? color : MUTED }}>{label}</text>}
    </g>
  );
}

// Indeks som pille med en farge.
export function Pill({ x, y, text, color = FG, w = 34, h = 26 }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} style={{ fill: SURF, stroke: color, strokeWidth: 2.2 }} />
      <text x={x} y={y + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: color }}>{text}</text>
    </g>
  );
}

// Rad av celler med indekser under. Pilene går under radene fra cellen som hentes, til cellen som beregnes.
// cells: [{val, state, color}] der indeksen er posisjonen i raden. arrows: [{from, to, color, depth}].
export function DpRow({ cells, arrows = [], rowLabel = "", idxLabels, pitch = 70, s = 52, top = 64, width = 700, height = 250, left = 92, bottomArrows = true }) {
  const xOf = (k) => left + k * pitch;
  const yCell = top;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", overflow: "visible", maxWidth: "100%", height: "auto" }} role="img" aria-label={rowLabel}>
      <ArrowDefs />
      {rowLabel && <text x={left - 20} y={yCell + s / 2 + 7} textAnchor="end" style={{ fontSize: 20, fontWeight: 800, fill: FG }}>{rowLabel}</text>}
      {arrows.map((a, k) => {
        const x1 = xOf(a.from) + s / 2, x2 = xOf(a.to) + s / 2;
        const y0 = yCell + s + 4;
        const dep = a.depth || 34;
        const xm = (x1 + x2) / 2;
        const col = a.color || FG;
        return (
          <g key={"a" + k}>
            <path d={`M${x1},${y0} Q${xm},${y0 + dep * 2} ${x2},${y0}`} style={{ fill: "none", stroke: col, strokeWidth: 2.6, opacity: a.dim ? 0.35 : 1 }} markerEnd={mk(a.mk || "j")} />
            {a.label && <text x={xm} y={y0 + dep + 4} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: col }}>{a.label}</text>}
          </g>
        );
      })}
      {cells.map((c, k) => <Cell key={"c" + k} x={xOf(k)} y={yCell} s={s} val={c.val} state={c.state} color={c.color} label={c.label} />)}
      {idxLabels && idxLabels.map((t, k) => <Pill key={"p" + k} x={xOf(k) + s / 2} y={yCell + s + 26 + (bottomArrows ? 56 : 0)} text={t} color={FG} />)}
    </svg>
  );
}

// Rutenett for LCS og ryggsekk. cells[r][c] = {val, state, color}. Radetiketter til venstre, kolonnetiketter over.
// arrows: [{r1,c1,r2,c2,color,mk,label}] der (r1,c1) er cellen som hentes, (r2,c2) er cellen som beregnes.
export function DpGrid({ cells, rowLabels, colLabels, arrows = [], s = 50, gap = 6, left = 110, top = 70, width = 700, height = 360, corner = "" }) {
  const pitch = s + gap;
  const xOf = (c) => left + c * pitch;
  const yOf = (r) => top + r * pitch;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", overflow: "visible", maxWidth: "100%", height: "auto" }} role="img">
      <ArrowDefs />
      {colLabels && colLabels.map((t, c) => c === 0 && t === "" ? null : <Pill key={"cl" + c} x={xOf(c) + s / 2} y={top - 26} text={t.label} color={t.color || FG} w={t.w || 34} />)}
      {rowLabels && rowLabels.map((t, r) => r === 0 && t === "" ? null : <Pill key={"rl" + r} x={left - 26} y={yOf(r) + s / 2} text={t.label} color={t.color || FG} w={t.w || 34} />)}
      {arrows.map((a, k) => {
        const x1 = xOf(a.c1) + s / 2, y1 = yOf(a.r1) + s / 2, x2 = xOf(a.c2) + s / 2, y2 = yOf(a.r2) + s / 2;
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
        const sx = x1 + (dx / L) * (s / 2 + 2), sy = y1 + (dy / L) * (s / 2 + 2);
        const ex = x2 - (dx / L) * (s / 2 + 6), ey = y2 - (dy / L) * (s / 2 + 6);
        return (
          <g key={"ar" + k}>
            <line x1={sx} y1={sy} x2={ex} y2={ey} style={{ stroke: a.color || FG, strokeWidth: 2.8, opacity: a.dim ? 0.3 : 1 }} markerEnd={mk(a.mk || "j")} />
          </g>
        );
      })}
      {cells.map((row, r) => row.map((c, k) => c === null ? null : <Cell key={"g" + r + "-" + k} x={xOf(k)} y={yOf(r)} s={s} val={c.val} state={c.state} color={c.color} />))}
      {corner && <text x={left - 26} y={top - 26} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: MUTED }}>{corner}</text>}
    </svg>
  );
}

// Rekursjonstre (eller memo-tre). nodes: [{id, x, y, n, state, count}], edges: [[a, b]].
// state: idle (ikke besøkt), active, done, hit (slått opp i cache), base (n = 0), pruned (ikke besøkt pga. cache).
export function CallTree({ nodes, edges, width = 700, height = 420, cache = null, cacheTitle = "" }) {
  const byId = {};
  nodes.forEach(nd => { byId[nd.id] = nd; });
  const R = 21;
  const stroke = (st) => st === "active" ? VCOL6.j : st === "hit" ? VCOL6.b : st === "done" ? FG : "#94a3b8";
  const fillOf = (st) => st === "active" ? "color-mix(in srgb, var(--v-j) 26%, transparent)" : st === "hit" ? "color-mix(in srgb, var(--v-ptr) 20%, transparent)" : SURF;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", overflow: "visible", maxWidth: "100%", height: "auto" }} role="img">
      {edges.map(([a, b], k) => {
        const na = byId[a], nb = byId[b];
        const dim = nb.state === "pruned" || nb.state === "idle";
        return <line key={"e" + k} x1={na.x} y1={na.y + R} x2={nb.x} y2={nb.y - R} style={{ stroke: dim ? "#cbd5e1" : FG, strokeWidth: 2, strokeDasharray: dim ? "4 4" : undefined, opacity: dim ? 0.6 : 1 }} />;
      })}
      {nodes.map(nd => {
        const dim = nd.state === "pruned" || nd.state === "idle";
        return (
          <g key={"n" + nd.id} style={{ opacity: dim ? 0.45 : 1 }}>
            <circle cx={nd.x} cy={nd.y} r={R} style={{ fill: fillOf(nd.state), stroke: stroke(nd.state), strokeWidth: nd.state === "active" || nd.state === "hit" ? 3.4 : 2.2, strokeDasharray: dim ? "4 3" : undefined }} />
            <text x={nd.x} y={nd.y + 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 800, fill: dim ? MUTED : nd.state === "active" ? VCOL6.j : nd.state === "hit" ? VCOL6.b : FG }}>{nd.n}</text>
            {nd.count !== undefined && nd.count > 0 && (
              <g>
                <circle cx={nd.x + R - 2} cy={nd.y - R + 2} r={10} style={{ fill: VCOL6.K, stroke: SURF, strokeWidth: 1.5 }} />
                <text x={nd.x + R - 2} y={nd.y - R + 6.5} textAnchor="middle" style={{ fontSize: 12, fontWeight: 800, fill: "#ffffff" }}>{nd.count}</text>
              </g>
            )}
            {nd.tag && <text x={nd.x} y={nd.y + R + 15} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: nd.state === "hit" ? VCOL6.b : MUTED }}>{nd.tag}</text>}
          </g>
        );
      })}
      {cache && (
        <g>
          <rect x={width - 170} y={8} width={164} height={44 + cache.length * 34 + 12} rx={12} style={{ fill: SURF, stroke: VCOL6.key, strokeWidth: 2.6 }} />
          <text x={width - 88} y={30} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.key }}>{cacheTitle || "cache"}</text>
          {cache.map((e, k) => (
            <g key={"ce" + k}>
              <rect x={width - 156} y={44 + k * 34} width={62} height={26} rx={13} style={{ fill: SURF, stroke: VCOL6.n, strokeWidth: 2 }} />
              <text x={width - 125} y={62 + k * 34} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.n }}>{e.k}</text>
              <text x={width - 84} y={62 + k * 34} textAnchor="middle" style={{ fontSize: 16, fontWeight: 400, fill: FG }}>→</text>
              <rect x={width - 70} y={44 + k * 34} width={44} height={26} rx={6} style={{ fill: SURF, stroke: VCOL6.r, strokeWidth: 2 }} />
              <text x={width - 48} y={62 + k * 34} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.r }}>{e.v}</text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

// Statisk figur: delinstansgrafen for stavkapping med n = 4. Pilene går fra en delinstans til de den bruker.
export function DelinstansFig() {
  const pos = { 4: [330, 40], 3: [150, 150], 2: [330, 150], 1: [510, 150], 0: [330, 270] };
  const R = 26;
  const edges = [[4, 3], [4, 2], [4, 1], [4, 0], [3, 2], [3, 1], [3, 0], [2, 1], [2, 0], [1, 0]];
  return (
    <svg viewBox="0 0 680 320" width="680" height="320" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delinstansgraf for stavkapping, n = 4">
      <ArrowDefs />
      {edges.map(([a, b], k) => {
        const [x1, y1] = pos[a], [x2, y2] = pos[b];
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
        return <line key={k} x1={x1 + (dx / L) * (R + 2)} y1={y1 + (dy / L) * (R + 2)} x2={x2 - (dx / L) * (R + 8)} y2={y2 - (dy / L) * (R + 8)} style={{ stroke: "#64748b", strokeWidth: 2.2 }} markerEnd={mk("grey")} />;
      })}
      {Object.keys(pos).map(k => {
        const [x, y] = pos[k];
        const col = k === "0" ? VCOL6.n : VCOL6.n;
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={R} style={{ fill: SURF, stroke: col, strokeWidth: 3 }} />
            <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 800, fill: FG }}>{"r" + k}</text>
          </g>
        );
      })}
      <text x="330" y="312" textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>Pil: delinstansen bruker svaret i enden av pilen</text>
    </svg>
  );
}

// Statisk figur: optimal delstruktur er ikke alltid til stede. Ulike enkle veier 1 → 2 og 2 → 4 kan ikke settes sammen.
export function OptDelFig() {
  const pos = { 1: [70, 150], 3: [170, 60], 2: [170, 250], 4: [270, 150] };
  const E = [[1, 2], [1, 3], [2, 3], [2, 4], [3, 4]];
  const pathA = [[1, 3], [3, 4], [4, 2]];
  const pathB = [[2, 1], [1, 3], [3, 4]];
  const lineOf = (a, b, col, solid) => {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    return <line key={a + "-" + b + col} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: col, strokeWidth: solid ? 7 : 5, strokeLinecap: "round", strokeDasharray: solid ? undefined : "12 8", opacity: solid ? 1 : 0.9 }} />;
  };
  return (
    <svg viewBox="0 0 680 300" width="680" height="300" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Lengste enkle vei i en graf uten optimal delstruktur">
      {E.map(([a, b]) => <line key={"b" + a + b} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} style={{ stroke: "#94a3b8", strokeWidth: 2 }} />)}
      {pathA.map(([a, b]) => lineOf(a, b, VCOL6.j, true))}
      {pathB.map(([a, b]) => lineOf(a, b, VCOL6.b, false))}
      {Object.keys(pos).map(k => {
        const [x, y] = pos[k];
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={24} style={{ fill: SURF, stroke: FG, strokeWidth: 2.4 }} />
            <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 800, fill: FG }}>{k}</text>
          </g>
        );
      })}
      <text x="420" y="60" style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.j }}>Lengste vei 1 → 2:</text>
      <text x="420" y="88" style={{ fontSize: 17, fontWeight: 800, fill: FG }}>1 → 3 → 4 → 2 (3 kanter)</text>
      <text x="420" y="140" style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.b }}>Lengste vei 2 → 4:</text>
      <text x="420" y="168" style={{ fontSize: 17, fontWeight: 800, fill: FG }}>2 → 1 → 3 → 4 (3 kanter)</text>
      <text x="420" y="220" style={{ fontSize: 17, fontWeight: 800, fill: "#b91c1c" }}>Setter vi sammen 1 → 2 → 4</text>
      <text x="420" y="246" style={{ fontSize: 17, fontWeight: 800, fill: "#b91c1c" }}>går vi innom 3 og 4 to ganger.</text>
    </svg>
  );
}

// Statisk figur: ryggsekken har tid Θ(nW), men W er bare ett tall. W = 1000 krever 10 bits.
export function BitsFig() {
  const bits = "1111101000".split("");
  return (
    <svg viewBox="0 0 680 230" width="680" height="230" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Kapasiteten W = 1000 skrevet med 10 bit">
      <text x="20" y="34" style={{ fontSize: 18, fontWeight: 800, fill: FG }}>Inputen: W = 1000 skrevet i binært</text>
      {bits.map((b, k) => (
        <g key={k}>
          <rect x={20 + k * 44} y={50} width={38} height={38} rx={8} style={{ fill: SURF, stroke: VCOL6.W, strokeWidth: 2.2 }} />
          <text x={39 + k * 44} y={77} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: VCOL6.W }}>{b}</text>
        </g>
      ))}
      <text x="20" y="118" style={{ fontSize: 17, fontWeight: 800, fill: VCOL6.W }}>10 bit: lengden på inputen vokser som lg W</text>
      <text x="20" y="150" style={{ fontSize: 18, fontWeight: 800, fill: FG }}>Tabellen K har W + 1 = 1001 kolonner.</text>
      <rect x="20" y="168" width="640" height="18" rx="9" style={{ fill: VCOL6.K, opacity: 0.55 }} />
      <text x="20" y="214" style={{ fontSize: 16, fontWeight: 800, fill: MUTED }}>Tabellen vokser med W, altså eksponentielt med antall bit.</text>
    </svg>
  );
}
