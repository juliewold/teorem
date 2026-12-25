// Forelesning 5: figurer for heap, binære søketrær og høyde. Tegnes i et fast koordinatsystem (700 px bredt),
// og skaleres av FitFig, så ingenting kuttes på smale skjermer.
// Hver plass og hver node har en rolle (cellRole og pillRole i lec5-farger.tsx), og brikken får samme farge som i
// variabelpanelet og den gule boksen.
import type { ReactNode } from "react";
import { Label } from "../../bibliotek/sortering/Brikker";
import { BST_SHAPE, type BstView, type Shape } from "./lec5-bst-steg";
import { VCOL, chip5, cellRole, pillRole } from "./lec5-farger";
import type { HeapView } from "./lec5-heap-steg";

const IDLE = "#94a3b8";             // ikke aktiv kant (stiplet, dempet)
const SKY = VCOL.ptr;               // sti fra roten (vei i treet)
const HW = 700;                     // bredde på koordinatsystemet
const CW = 64, GAP = 14;            // celle og mellomrom i tabellen
const ROW_Y = 40;                   // øverste kant på tabellen (plass for markører over cellene)
const TREE_Y = 206;                 // øverste kant på rot-noden
const LEVEL = 76;                   // avstand mellom nivåer i treet
const NODE = 52;                    // diameter på trenodene (runde)
const HEAP_FIG_H = 440;

// Runde trenoder. Arrayelementer er firkantede bokser, og indekser er avrundede piller.
// role gir kant, tekst og bakgrunn fra brikkepaletten.
export function Circ({ cx, cy, d, role, text, fs, opacity = 1 }: { cx: number; cy: number; d: number; role: string; text: string; fs: number; opacity?: number }) {
  const ch = chip5(role);
  return (
    <div data-chip={role} style={{
      position: "absolute", left: cx - d / 2, top: cy - d / 2, width: d, height: d, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%",
      border: `3px solid ${ch.border}`, background: ch.background, color: ch.color,
      fontWeight: 600, fontSize: fs, fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease, background .2s, border-color .2s, opacity .2s"
    }}>{text}</div>
  );
}
// Firkantet verdiboks. Samme brikke som i variabelpanelet og den gule boksen.
function Sq({ x, y, w, h, role, text, fs, dashed = false, opacity = 1 }: { x: number; y: number; w: number; h: number; role: string; text: string; fs: number; dashed?: boolean; opacity?: number }) {
  const ch = chip5(role);
  return (
    <div data-chip={role} style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8,
      border: `3px ${dashed ? "dashed" : "solid"} ${ch.border}`, background: ch.background, color: ch.color,
      fontWeight: 600, fontSize: fs, fontVariantNumeric: "tabular-nums", opacity,
      transition: "left .45s ease, top .45s ease, background .2s, border-color .2s, opacity .2s"
    }}>{text}</div>
  );
}
// Markør: variabelnavnet i variabelfarge, som en liten pille.
export function Mark({ x, y, name, w = 30 }: { x: number; y: number; name: string; w?: number }) {
  const ch = chip5(name);
  return (
    <div data-chip={name} style={{
      position: "absolute", left: x, top: y, width: w, height: 20, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
      borderRadius: 999, border: `2px solid ${ch.border}`, background: ch.background, color: ch.color, fontWeight: 600, fontSize: 13,
      transition: "left .45s ease, top .45s ease"
    }}>{name}</div>
  );
}

function cellX(p: number, n: number) {
  const total = n * CW + (n - 1) * GAP;
  const x0 = (HW - total) / 2;
  return x0 + (p - 1) * (CW + GAP) + CW / 2;
}
// Posisjon i treet: plass p ligger på nivå d = ⌊lg p⌋, og er den k-te på nivået.
function treeXY(p: number) {
  const d = Math.floor(Math.log2(p));
  const k = p - Math.pow(2, d);
  return { x: ((k + 0.5) / Math.pow(2, d)) * HW, y: TREE_Y + d * LEVEL, d };
}

export function HeapFig({ f }: { f: HeapView }) {
  const { n, size } = f;
  const pointers = (p: number) => Object.keys(f.at).filter(name => f.at[name] === p);
  const c = { fill: f.fill, at: f.at, sorted: f.sorted, size };
  const cells: ReactNode[] = [], trees: ReactNode[] = [], idx: ReactNode[] = [], marks: ReactNode[] = [], edges: ReactNode[] = [];
  for (let p = 1; p <= n; p++) {
    const id = f.ids[p - 1];
    if (id === undefined) continue;
    const v = f.val[id];
    const inHeap = p <= size;
    const role = cellRole(p, c), prole = pillRole(p, c);
    const dim = role === "dim";
    const txt = v === -Infinity ? "−∞" : String(v);
    const cx = cellX(p, n);
    cells.push(<Sq key={"c" + id} x={cx - CW / 2} y={ROW_Y} w={CW} h={CW} role={role} text={txt} fs={24} dashed={dim} opacity={dim ? 0.6 : 1} />);
    idx.push(<div key={"ip" + p} data-chip={prole} style={{ position: "absolute", left: cx - 16, top: ROW_Y + CW + 8, width: 32, height: 24, boxSizing: "border-box", borderRadius: 999, border: `2px solid ${chip5(prole).border}`, color: chip5(prole).color, background: chip5(prole).background, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 13, transition: "left .45s ease" }}>{p}</div>);
    pointers(p).forEach((name, k, arr) => marks.push(<Mark key={"mc" + p + name} x={cx - 15 + (k - (arr.length - 1) / 2) * 34} y={ROW_Y - 26} name={name} />));
    if (inHeap) {
      const P = treeXY(p);
      trees.push(<Circ key={"t" + id} cx={P.x} cy={P.y + NODE / 2} d={NODE} role={role} text={txt} fs={20} />);
      if (p >= 2) {
        const Q = treeXY(p >> 1);
        edges.push(<line key={"e" + p} x1={Q.x} y1={Q.y + NODE} x2={P.x} y2={P.y} stroke={IDLE} strokeWidth={1.6} />);
      }
      // Indeksen i treet (samme tall og farge som i tabellen), og markørene for variablene som peker hit.
      trees.push(<div key={"it" + p} data-chip={prole} style={{ position: "absolute", left: P.x - NODE / 2 - 38, top: P.y + NODE / 2 - 12, width: 30, height: 24, boxSizing: "border-box", borderRadius: 999, border: `2px solid ${chip5(prole).border}`, color: chip5(prole).color, background: chip5(prole).background, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 13, transition: "left .45s ease, top .45s ease" }}>{p}</div>);
      pointers(p).forEach((name, k) => marks.push(<Mark key={"mt" + p + name} x={P.x + NODE / 2 + 6} y={P.y + 14 + k * 24} name={name} />));
    }
  }
  // Bue under tabellen for bytt, med etiketten «bytt».
  let swapArc: ReactNode = null, swapLabel: ReactNode = null;
  if (f.swap) {
    const [a, b] = f.swap;
    const x1 = cellX(a, n), x2 = cellX(b, n);
    const mid = (x1 + x2) / 2;
    swapArc = <path d={`M ${x1} ${ROW_Y + CW + 34} Q ${mid} ${ROW_Y + CW + 80} ${x2} ${ROW_Y + CW + 34}`} fill="none" stroke={VCOL.bytt} strokeWidth={2.5} markerEnd="url(#hp-arrow)" />;
    swapLabel = <Label key="swl" x={mid} y={ROW_Y + CW + 62} text="bytt" col="var(--fg)" fs={14} w={80} />;
  }
  const sortedFrame = f.sorted !== null && f.sorted <= n ? (
    <div key="sf" style={{ position: "absolute", left: cellX(f.sorted, n) - CW / 2 - 6, top: ROW_Y - 8, width: cellX(n, n) - cellX(f.sorted, n) + CW + 12, height: CW + 16, boxSizing: "border-box", border: "2px solid " + VCOL.ok, borderRadius: 12 }} />
  ) : null;
  // Returnert verdi (uttak): vises for seg, til høyre for heapen, slik at den ikke forveksles med heapen.
  const ret = f.ret !== undefined ? (
    <>
      <Label x={638} y={120} text="returnert" col="var(--fg)" fs={13} w={100} />
      <Sq x={610} y={148} w={CW} h={CW} role="ok" text={String(f.ret)} fs={24} />
    </>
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
      {ret}
      <Label x={4} y={ROW_Y + 10} text={"A"} col="var(--muted)" fs={13} w={24} align="left" />
      <Label x={4} y={TREE_Y + 4} text={"Heap"} col="var(--muted)" fs={13} w={60} align="left" />
    </div>
  );
}

// ============ Binært søketre: plassene er faste, nodene vises når de settes inn ============

const BW = 700, BTOP = 100, BLEVEL = 92, BNODE = 52;
function bstXY(SH: Shape, k: number) {
  const P = SH.pos[k];
  return { x: 30 + P.x * (BW - 60), y: BTOP + P.d * BLEVEL, d: P.d };
}

export function BstFig({ f }: { f: BstView }) {
  const SH = BST_SHAPE;
  const pres = f.present;
  const pathSet = new Set(f.path);
  const nodes: ReactNode[] = [], edges: ReactNode[] = [], marks: ReactNode[] = [], inputs: ReactNode[] = [];
  if (f.k !== null) {
    inputs.push(<Sq key="kin" x={BW / 2 - 24} y={4} w={48} h={48} role="k" text={String(f.k)} fs={18} />);
    inputs.push(<Mark key="kinm" x={BW / 2 + 30} y={18} name="k" />);
  } else {
    f.input.forEach((v, i) => {
      const done = i < f.inputIdx, now = i === f.inputIdx;
      inputs.push(<Sq key={"in" + i} x={cellX(i + 1, f.input.length) - 24} y={4} w={48} h={48} role={done ? "ok" : now ? "z" : "t"} text={String(v)} fs={18} opacity={i > f.inputIdx ? 0.5 : 1} />);
    });
  }
  SH.order.forEach(k => {
    if (!pres.has(k)) return;
    const t = SH.t["n" + k];
    [t.left, t.right].forEach(ch => {
      if (ch === null || !pres.has(ch)) return;
      const A = bstXY(SH, k), B = bstXY(SH, ch);
      const onPath = pathSet.has(k) && pathSet.has(ch);
      edges.push(<line key={"e" + k + "-" + ch} x1={A.x} y1={A.y + BNODE / 2} x2={B.x} y2={B.y - BNODE / 2} stroke={onPath ? SKY : IDLE} strokeWidth={onPath ? 3.5 : 1.6} />);
    });
  });
  SH.order.forEach(k => {
    if (!pres.has(k)) return;
    const P = bstXY(SH, k);
    // Ferdig-steget (f.done) og funnet node er grønne. Den nye noden z er lilla. Andre noder er nøytrale.
    let role = "t";
    if (f.done || f.found === k) role = "ok";
    else if (f.z === k) role = "z";
    // Noder utenfor søkeveien og innsettingsveien dempes, slik at det aktive er tydelig.
    const aktiv = f.done || f.found === k || f.z === k || pathSet.has(k) || f.x === k || f.y === k || !f.path.length;
    nodes.push(<Circ key={"n" + k} cx={P.x} cy={P.y} d={BNODE} role={role} text={String(k)} fs={20} opacity={aktiv ? 1 : 0.45} />);
  });
  // Markører: x (noden vi står på) og y (forelderen) over noden. Begge vises når de peker på samme node.
  if (f.x !== null && pres.has(f.x)) {
    const P = bstXY(SH, f.x);
    marks.push(<Mark key="mx" x={P.x - 34} y={P.y - BNODE / 2 - 22} name="x" />);
  }
  if (f.y !== null && pres.has(f.y)) {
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

function HeightTree({ SH, x0, w, y0, path, title }: { SH: Shape; x0: number; w: number; y0: number; path: readonly number[]; title: string }) {
  const nodes: ReactNode[] = [], edges: ReactNode[] = [];
  const pathSet = new Set(path);
  SH.order.forEach(k => {
    const P = { x: x0 + 26 + SH.pos[k].x * (w - 52), y: y0 + SH.pos[k].d * 70 };
    const t = SH.t["n" + k];
    [t.left, t.right].forEach(ch => {
      if (ch === null) return;
      const C = { x: x0 + 26 + SH.pos[ch].x * (w - 52), y: y0 + SH.pos[ch].d * 70 };
      const onPath = pathSet.has(k) && pathSet.has(ch);
      edges.push(<line key={"e" + k + "-" + ch} x1={P.x} y1={P.y + 22} x2={C.x} y2={C.y - 22} stroke={onPath ? SKY : IDLE} strokeWidth={onPath ? 3.5 : 1.6} />);
    });
    nodes.push(<Circ key={"n" + k} cx={P.x} cy={P.y} d={44} role="t" text={String(k)} fs={17} />);
  });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 400 }}>
      <Label x={x0 + w / 2} y={y0 - 36} text={title} col="var(--muted)" fs={14} w={w} />
      <svg width={w} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{edges}</svg>
      {nodes}
    </div>
  );
}

/** pathA og pathB er den lengste veien i hvert tre. */
export type HeightView = { A: Shape; B: Shape; pathA: readonly number[]; pathB: readonly number[] };
export function HeightFig({ f }: { f: HeightView }) {
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 400 }}>
      <HeightTree SH={f.A} x0={0} w={340} y0={70} path={f.pathA} title={"Sortert innsetting: høyde " + f.A.h} />
      <HeightTree SH={f.B} x0={360} w={340} y0={70} path={f.pathB} title={"Balansert innsetting: høyde " + f.B.h} />
    </div>
  );
}
