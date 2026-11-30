// @ts-nocheck
// Forelesning 5: figurer for heap, binære søketrær og høyde. Tegnes i et fast koordinatsystem (700 px bredt),
// og skaleres av FitFig, så ingenting kuttes på smale skjermer.
// Farger og markører følger lec5-farger.tsx: samme variabel har samme farge i figuren, pseudokoden og variabelpanelet.
import * as React from "react";
import { Tag } from "../forelesning-04/lec4-felles";
import { BST_SHAPE } from "./lec5-bst-steg";
import { VCOL, fyll } from "./lec5-farger";

const IDLE = "#94a3b8";
const SKY = "var(--v-ptr)";         // sti fra roten (vei i treet)
const HW = 700;                     // bredde på koordinatsystemet
const CW = 64, GAP = 14;            // celle og mellomrom i tabellen
const ROW_Y = 40;                   // øverste kant på tabellen (plass for markører over cellene)
const TREE_Y = 206;                 // øverste kant på rot-noden
const LEVEL = 76;                   // avstand mellom nivåer i treet
const NODE = 52;                    // diameter på trenodene (runde)
export const HEAP_FIG_H = 440;

// Runde trenoder. Arrayelementer er firkantede bokser, og indekser er avrundede piller.
export function Circ({ cx, cy, d, bg, bd, col, text, fs, opacity = 1, dashed = false }) {
  return (
    <div style={{
      position: "absolute", left: cx - d / 2, top: cy - d / 2, width: d, height: d, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%",
      border: `3px ${dashed ? "dashed" : "solid"} ${bd || "var(--fg)"}`, background: bg || "var(--surface)", color: col || "var(--fg)",
      fontWeight: 900, fontSize: fs || Math.round(d * 0.4), fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease, background .2s, border-color .2s, opacity .2s"
    }}>{text}</div>
  );
}
function Sq({ x, y, w, h, bg, bd, col, text, fs, dashed = false, opacity = 1 }) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8,
      border: `3px ${dashed ? "dashed" : "solid"} ${bd || "var(--fg)"}`, background: bg || "var(--surface)", color: col || "var(--fg)",
      fontWeight: 900, fontSize: fs, fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease, background .2s, border-color .2s, opacity .2s"
    }}>{text}</div>
  );
}
// Markør: variabelnavnet i variabelfarge, som en liten pille.
function Mark({ x, y, name, w = 30 }) {
  const col = VCOL[name] || "var(--fg)";
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: 20, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
      borderRadius: 999, border: `2px solid ${col}`, background: "var(--surface)", color: col, fontWeight: 900, fontSize: 13,
      transition: "left .45s ease, top .45s ease"
    }}>{name}</div>
  );
}

function cellX(p, n) {
  const total = n * CW + (n - 1) * GAP;
  const x0 = (HW - total) / 2;
  return x0 + (p - 1) * (CW + GAP) + CW / 2;
}
// Posisjon i treet: plass p ligger på nivå d = ⌊lg p⌋, og er den k-te på nivået.
function treeXY(p) {
  const d = Math.floor(Math.log2(p));
  const k = p - Math.pow(2, d);
  return { x: ((k + 0.5) / Math.pow(2, d)) * HW, y: TREE_Y + d * LEVEL, d };
}

// Variablene som peker på hver plass.
function namesAt(at) {
  const by = {};
  Object.entries(at || {}).forEach(([name, p]) => { (by[p] = by[p] || []).push(name); });
  return by;
}
// Farge for en plass: tilstand (bytt, ok) først, deretter første variabel som peker dit.
function fillFor(p, byP, fill, sorted, inHeap) {
  const state = (fill || {})[p];
  if (state === "bytt") return { c: VCOL.bytt, bg: fyll("bytt", 18) };
  if (state === "ok") return { c: VCOL.ok, bg: fyll("ok", 18) };
  if (sorted !== null && sorted !== undefined && p >= sorted) return { c: VCOL.ok, bg: fyll("ok", 18) };
  const names = byP[p];
  if (names && names.length) return { c: VCOL[names[0]], bg: fyll(names[0], 16) };
  if (!inHeap) return { c: IDLE, bg: "transparent", dashed: true, op: 0.55 };
  return { c: IDLE, bg: "var(--surface)" };
}

export function HeapFig({ st }) {
  const f = st.fig || {};
  const n = f.n, size = f.size, sorted = f.sorted;
  const byP = namesAt(f.at);
  const cells = [], trees = [], idx = [], marks = [], edges = [];
  for (let p = 1; p <= n; p++) {
    const id = f.ids[p - 1];
    if (id === undefined) continue;
    const v = f.val[id];
    const inHeap = p <= size;
    const sty = fillFor(p, byP, f.fill, sorted, inHeap);
    const txt = v === -Infinity ? "−∞" : String(v);
    const cx = cellX(p, n);
    cells.push(<Sq key={"c" + id} x={cx - CW / 2} y={ROW_Y} w={CW} h={CW} bg={sty.bg} bd={sty.c} col={sty.c} text={txt} fs={24} dashed={sty.dashed} opacity={sty.op} />);
    idx.push(<div key={"ip" + p} style={{ position: "absolute", left: cx - 16, top: ROW_Y + CW + 8, width: 32, height: 24, boxSizing: "border-box", borderRadius: 999, border: `2px solid ${sty.c}`, color: sty.c, background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, transition: "left .45s ease" }}>{p}</div>);
    (byP[p] || []).forEach((name, k) => marks.push(<Mark key={"mc" + p + name} x={cx - 15 + (k - ((byP[p] || []).length - 1) / 2) * 34} y={ROW_Y - 26} name={name} />));
    if (inHeap) {
      const P = treeXY(p);
      trees.push(<Circ key={"t" + id} cx={P.x} cy={P.y + NODE / 2} d={NODE} bg={sty.bg} bd={sty.c} col={sty.c} text={txt} fs={20} dashed={sty.dashed} opacity={sty.op} />);
      if (p >= 2) {
        const Q = treeXY(p >> 1);
        edges.push(<line key={"e" + p} x1={Q.x} y1={Q.y + NODE} x2={P.x} y2={P.y} stroke={IDLE} strokeWidth={1.6} />);
      }
      // Indeksen i treet (samme tall som i tabellen), og markørene for variablene som peker hit.
      trees.push(<div key={"it" + p} style={{ position: "absolute", left: P.x - NODE / 2 - 38, top: P.y + NODE / 2 - 12, width: 30, height: 24, boxSizing: "border-box", borderRadius: 999, border: `2px solid ${sty.c}`, color: sty.c, background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, transition: "left .45s ease, top .45s ease" }}>{p}</div>);
      (byP[p] || []).forEach((name, k) => marks.push(<Mark key={"mt" + p + name} x={P.x + NODE / 2 + 6} y={P.y + 14 + k * 24} name={name} />));
    }
  }
  // Bue under tabellen for bytt, med etiketten «bytt».
  let swapArc = null, swapLabel = null;
  if (f.swap) {
    const [a, b] = f.swap;
    const x1 = cellX(a, n), x2 = cellX(b, n);
    const mid = (x1 + x2) / 2;
    swapArc = <path d={`M ${x1} ${ROW_Y + CW + 34} Q ${mid} ${ROW_Y + CW + 80} ${x2} ${ROW_Y + CW + 34}`} fill="none" stroke={VCOL.bytt} strokeWidth={2.5} markerEnd="url(#hp-arrow)" />;
    swapLabel = <Tag key="swl" x={mid} y={ROW_Y + CW + 62} text="bytt" col={VCOL.bytt} fs={14} w={80} />;
  }
  const sortedFrame = sorted !== null && sorted !== undefined && sorted <= n ? (
    <div key="sf" style={{ position: "absolute", left: cellX(sorted, n) - CW / 2 - 6, top: ROW_Y - 8, width: cellX(n, n) - cellX(sorted, n) + CW + 12, height: CW + 16, boxSizing: "border-box", border: "2px solid " + VCOL.ok, borderRadius: 12 }} />
  ) : null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: HW, height: HEAP_FIG_H }}>
      <svg width={HW} height={HEAP_FIG_H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <marker id="hp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={VCOL.bytt} />
          </marker>
        </defs>
        {edges}
        {swapArc}
      </svg>
      {sortedFrame}
      {cells}
      {idx}
      {marks}
      {swapLabel}
      {trees}
      <Tag x={4} y={ROW_Y + 10} text={"A"} col="var(--muted)" fs={13} w={24} align="left" />
      <Tag x={4} y={TREE_Y + 4} text={"Heap"} col="var(--muted)" fs={13} w={60} align="left" />
    </div>
  );
}

// ============ Binært søketre: plassene er faste, nodene vises når de settes inn ============

const BW = 700, BTOP = 100, BLEVEL = 92, BNODE = 52;
function bstXY(SH, k) {
  const P = SH.pos[k];
  return { x: 30 + P.x * (BW - 60), y: BTOP + P.d * BLEVEL, d: P.d };
}

export function BstFig({ st }) {
  const f = st.fig || {};
  const SH = BST_SHAPE;
  const pres = f.present || new Set();
  const pathSet = new Set(f.path || []);
  const nodes = [], edges = [], marks = [], inputs = [];
  if (f.k !== null && f.k !== undefined) {
    inputs.push(<Sq key="kin" x={BW / 2 - 24} y={4} w={48} h={48} bg="var(--surface)" bd={VCOL.k} col={VCOL.k} text={String(f.k)} fs={18} />);
    inputs.push(<Mark key="kinm" x={BW / 2 + 30} y={18} name="k" />);
  } else {
    (f.input || []).forEach((v, i) => {
      const done = i < f.inputIdx, now = i === f.inputIdx;
      const c = done ? VCOL.ok : now ? VCOL.z : IDLE;
      inputs.push(<Sq key={"in" + i} x={cellX(i + 1, f.input.length) - 24} y={4} w={48} h={48} bg={done ? fyll("ok", 18) : "var(--surface)"} bd={c} col={c} text={String(v)} fs={18} opacity={i > f.inputIdx ? 0.5 : 1} />);
    });
  }
  SH.order.forEach(k => {
    if (!pres.has(k)) return;
    const t = SH.t["n" + k];
    [t.left, t.right].forEach(ch => {
      if (ch === null || ch === undefined || !pres.has(ch)) return;
      const A = bstXY(SH, k), B = bstXY(SH, ch);
      const onPath = pathSet.has(k) && pathSet.has(ch);
      edges.push(<line key={"e" + k + "-" + ch} x1={A.x} y1={A.y + BNODE / 2} x2={B.x} y2={B.y - BNODE / 2} stroke={onPath ? SKY : IDLE} strokeWidth={onPath ? 3.5 : 1.6} />);
    });
  });
  SH.order.forEach(k => {
    if (!pres.has(k)) return;
    const P = bstXY(SH, k);
    let bd = IDLE, bg = "var(--surface)", col = "var(--fg)";
    if (f.found === k) { bd = VCOL.ok; bg = fyll("ok", 18); col = VCOL.ok; }
    else if (f.z === k) { bd = VCOL.z; bg = fyll("z", 18); col = VCOL.z; }
    else if (pathSet.has(k)) { bd = SKY; bg = fyll("ptr", 14); col = SKY; }
    nodes.push(<Circ key={"n" + k} cx={P.x} cy={P.y} d={BNODE} bg={bg} bd={bd} col={col} text={String(k)} fs={20} />);
  });
  // Markører: x (noden vi står på) og y (forelderen) over noden. Begge vises når de peker på samme node.
  if (f.x !== null && f.x !== undefined && pres.has(f.x)) {
    const P = bstXY(SH, f.x);
    marks.push(<Mark key="mx" x={P.x - 34} y={P.y - BNODE / 2 - 22} name="x" />);
  }
  if (f.y !== null && f.y !== undefined && pres.has(f.y)) {
    const P = bstXY(SH, f.y);
    marks.push(<Mark key="my" x={P.x + 6} y={P.y - BNODE / 2 - 22} name="y" />);
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: BW, height: 340 }}>
      <svg width={BW} height={340} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{edges}</svg>
      {inputs}
      {nodes}
      {marks}
    </div>
  );
}

// ============ Høyde: to søketrær med samme nøkler, ulik form ============

export function HeightTree({ SH, x0, w, y0, path, title }) {
  const nodes = [], edges = [];
  const pathSet = new Set(path || []);
  SH.order.forEach(k => {
    const P = { x: x0 + 26 + SH.pos[k].x * (w - 52), y: y0 + SH.pos[k].d * 70 };
    const t = SH.t["n" + k];
    [t.left, t.right].forEach(ch => {
      if (ch === null || ch === undefined) return;
      const C = { x: x0 + 26 + SH.pos[ch].x * (w - 52), y: y0 + SH.pos[ch].d * 70 };
      const onPath = pathSet.has(k) && pathSet.has(ch);
      edges.push(<line key={"e" + k + "-" + ch} x1={P.x} y1={P.y + 22} x2={C.x} y2={C.y - 22} stroke={onPath ? SKY : IDLE} strokeWidth={onPath ? 3.5 : 1.6} />);
    });
    nodes.push(<Circ key={"n" + k} cx={P.x} cy={P.y} d={44} bg={pathSet.has(k) ? fyll("ptr", 14) : "var(--surface)"} bd={pathSet.has(k) ? SKY : IDLE} col="var(--fg)" text={String(k)} fs={17} />);
  });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 400 }}>
      <Tag x={x0 + w / 2} y={y0 - 36} text={title} col="var(--muted)" fs={14} w={w} />
      <svg width={w} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{edges}</svg>
      {nodes}
    </div>
  );
}

export function HeightFig({ st }) {
  const f = st.fig || {};
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 400 }}>
      <HeightTree SH={f.A} x0={0} w={340} y0={70} path={f.showPath ? f.pathA : []} title={"Sortert innsetting: høyde " + f.A.h} />
      <HeightTree SH={f.B} x0={360} w={340} y0={70} path={f.showPath ? f.pathB : []} title={"Balansert innsetting: høyde " + f.B.h} />
    </div>
  );
}
