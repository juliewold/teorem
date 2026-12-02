// @ts-nocheck
// Forelesning 10: grafkomponenten G10. Nodene er faste. Kantene er rette linjer, og antiparallelle kanter (u → v og v → u)
// forskyves i hver sin retning, så de ikke ligger oppå hverandre. Alle etiketter (vekter, d og π) plasseres etter poeng:
// de velges der de krysser færrest kanter, noder og andre etiketter. Ingen etikett ligger oppå en pil eller en node.
import * as React from "react";
import { EDGE10, STATE10, VCOL10 } from "./lec10-farger";

export const R10 = 22;

// Tall og uendelig, slik de vises i figuren og variabelpanelet.
export const dd = v => (v === null || v === undefined || v === Infinity ? "∞" : v < 0 ? "−" + (-v) : String(v));
export const wt = w => (w < 0 ? "−" + (-w) : String(w));

// Avstand fra et punkt til et linjestykke.
function segDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

// Rektangelet til en tekst, med ankerpunkt og grunnlinje. Brukes til kollisjonssjekk.
function textBox(x, y, anchor, text, fs) {
  const w = 0.62 * fs * String(text).length + 4, h = fs + 4;
  const l = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  return { l, r: l + w, t: y - fs + 2, b: y - fs + 2 + h };
}

// Plasserer vektetikettene. Hver kant prøver flere posisjoner langs linjen og på begge sider. Den beste er den med
// størst avstand til andre kanter, noder og etiketter.
function placeWeights(nodes, geo, r, labelBoxes = []) {
  const placed = [];
  const out = [];
  geo.forEach((own, i) => {
    if (!own) { out.push(null); return; }
    let best = null, bestScore = -Infinity;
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

// Plasserer d- og π-etiketter rundt hver node. Fire posisjoner (over, høyre, venstre, under). Ringen rundt en node
// reserveres plass. Den beste er den som krysser færrest kanter, noder, vektetiketter og andre etiketter.
function placeNodeLabels(nodes, geo, weights, W, H, r, fs = 14) {
  const ringR = r + 12;
  const boxes = [];
  const segHit = (bx) => geo.some(g => {
    if (!g) return false;
    for (let k = 0; k <= 40; k++) {
      const x = g.x1 + (g.x2 - g.x1) * k / 40, y = g.y1 + (g.y2 - g.y1) * k / 40;
      if (x > bx.l - 6 && x < bx.r + 6 && y > bx.t - 6 && y < bx.b + 6) return true;
    }
    return false;
  });
  const wHit = bx => weights.some(p => p && p.x > bx.l - 28 && p.x < bx.r + 28 && p.y > bx.t - 28 && p.y < bx.b + 28);
  const nodeHit = (bx, self) => nodes.some(m => {
    if (m.id === self.id) return false;
    const nx = Math.max(bx.l, Math.min(m.x, bx.r)), ny = Math.max(bx.t, Math.min(m.y, bx.b));
    return Math.hypot(nx - m.x, ny - m.y) < r + 4;
  });
  const ownHit = (bx, n) => { const nx = Math.max(bx.l, Math.min(n.x, bx.r)), ny = Math.max(bx.t, Math.min(n.y, bx.b)); return Math.hypot(nx - n.x, ny - n.y) < ringR + 2; };
  const place = (n, text) => {
    const cands = [
      { x: n.x, y: n.y - ringR - 2, anchor: "middle" },
      { x: n.x + ringR + 6, y: n.y + 5, anchor: "start" },
      { x: n.x - ringR - 6, y: n.y + 5, anchor: "end" },
      { x: n.x, y: n.y + ringR + 14, anchor: "middle" },
      { x: n.x + r + 8, y: n.y - r - 4, anchor: "start" },
      { x: n.x - r - 8, y: n.y - r - 4, anchor: "end" },
      { x: n.x + r + 8, y: n.y + r + 14, anchor: "start" },
      { x: n.x - r - 8, y: n.y + r + 14, anchor: "end" }
    ];
    let best = null, bestPen = Infinity;
    cands.forEach((c, ci) => {
      const bx = textBox(c.x, c.y, c.anchor, text, fs);
      let pen = (ci < 4 ? ci * 3 : 6 + (ci - 4) * 2);
      if (bx.l < 0 || bx.r > W || bx.t < 0 || bx.b > H) pen += 1000;
      if (nodeHit(bx, n)) pen += 500;
      if (ownHit(bx, n) && ci !== 0) pen += 0;
      if (segHit(bx)) pen += 300;
      if (wHit(bx)) pen += 250;
      boxes.forEach(p => { if (!(bx.r < p.l || bx.l > p.r || bx.b < p.t || bx.t > p.b)) pen += 400; });
      if (pen < bestPen) { bestPen = pen; best = { ...c, bx }; }
    });
    boxes.push(best.bx);
    return { x: best.x, y: best.y, anchor: best.anchor };
  };
  const out = {};
  nodes.forEach(n => { out[n.id] = { d: null, pi: null }; });
  // boksene til etikettene, så vektetikettene kan unngå dem
  const boxesOut = boxes;
  nodes.forEach(n => { if (n.d !== undefined) out[n.id].d = place(n, "d=" + dd(n.d)); });
  nodes.forEach(n => { if (n.pi !== undefined && n.pi !== null) out[n.id].pi = place(n, "π=" + n.pi); });
  Object.defineProperty(out, "__boxes", { value: boxesOut, enumerable: false });
  return out;
}

// Graf i SVG. nodes: {id, x, y, st ("w" | "g" | "b"), d, pi, ringU, ringV}. edges: {u, v, w, kind: "cur" | "tree" | "plain" | "rej"}.
export function G10({ nodes, edges, W = 340, H = 270, showD = true, showPi = true, uid = "g10", r = R10, directed = true }) {
  const P = {};
  nodes.forEach(n => { P[n.id] = n; });
  const pairs = new Set(edges.map(e => e.u + ">" + e.v));
  const geo = edges.map(e => {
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
  let labels = (showD || showPi) ? placeNodeLabels(nodes, geo, [], W, H, r) : {};
  let weights = placeWeights(nodes, geo, r, labels.__boxes || []);
  if (showD || showPi) {
    labels = placeNodeLabels(nodes, geo, weights, W, H, r);
    weights = placeWeights(nodes, geo, r, labels.__boxes || []);
  }
  const sty = {
    cur: { stroke: EDGE10.cur, width: 5.5, dash: null, marker: "cur" },
    tree: { stroke: EDGE10.tree, width: 4, dash: null, marker: "tree" },
    plain: { stroke: EDGE10.plain, width: 2.2, dash: null, marker: "plain" },
    rej: { stroke: EDGE10.rej, width: 2, dash: "6 4", marker: "plain" }
  };
  const mk = k => uid + "-" + k;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: Math.round(W * 1.3), height: "auto", display: "block", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Graf">
      <defs>
        {["cur", "tree", "plain"].map(k => (
          <marker key={k} id={mk(k)} markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
            <path d="M0,0 L12,6 L0,12 z" style={{ fill: k === "cur" ? EDGE10.cur : k === "tree" ? EDGE10.tree : EDGE10.plain }} />
          </marker>
        ))}
      </defs>
      {geo.map((g, i) => {
        if (!g) return null;
        const e = g.e, s = sty[e.kind || "plain"];
        const wp = weights[i];
        return (
          <g key={i}>
            <line x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} style={{ stroke: s.stroke }} strokeWidth={s.width} strokeDasharray={s.dash || undefined} strokeLinecap="round" markerEnd={directed ? "url(#" + mk(s.marker) + ")" : undefined} />
            {e.w !== undefined && wp && (
              <text x={wp.x} y={wp.y} textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="900"
                style={{ fill: e.w < 0 ? EDGE10.neg : "var(--fg)", paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>{wt(e.w)}</text>
            )}
          </g>
        );
      })}
      {nodes.map(n => {
        const st = STATE10[n.st || "w"];
        return (
          <g key={n.id}>
            {n.ringV && <circle cx={n.x} cy={n.y} r={r + 12} fill="none" strokeWidth="2.5" strokeDasharray="4 3" style={{ stroke: VCOL10.v }} />}
            {n.ringU && <circle cx={n.x} cy={n.y} r={r + 7} fill="none" strokeWidth="3" strokeDasharray="5 3" style={{ stroke: VCOL10.u }} />}
            <circle cx={n.x} cy={n.y} r={r} strokeWidth="2.5" style={{ fill: st.fill, fillOpacity: st.op, stroke: st.stroke }} />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="900" style={{ fill: st.text }}>{n.id}</text>
            {showD && labels[n.id] && labels[n.id].d && (
              <text x={labels[n.id].d.x} y={labels[n.id].d.y} textAnchor={labels[n.id].d.anchor} fontSize="14" fontWeight="800" style={{ fill: VCOL10.d, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>{"d=" + dd(n.d)}</text>
            )}
            {showPi && labels[n.id] && labels[n.id].pi && (
              <text x={labels[n.id].pi.x} y={labels[n.id].pi.y} textAnchor={labels[n.id].pi.anchor} fontSize="14" fontWeight="800" style={{ fill: VCOL10["π"], paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>{"π=" + n.pi}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
