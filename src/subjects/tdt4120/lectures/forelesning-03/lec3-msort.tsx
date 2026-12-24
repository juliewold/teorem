// Merge-Sort (forelesning 3), etter Insertion-Sort-standarden. Trestrukturen beholdes.
// Oppdeling går nedover, og flettingen går oppover mot roten. Ett steg per element i flettingen.
// Farger (samme i pseudokode, treet, variabelpanelet og den gule boksen):
//   p brun, q turkis, r grønn (indekser i delarrayet)
//   i blå, j oransje, k fuchsia (indekser under flettingen)
//   venstre halvdel (L) cyan, høyre halvdel (R) rose
//   sammenlignede elementer får fargen til pekeren som peker på dem
//   ferdig skrevne elementer får grønt fyll, og ferdige delarrayer også
// Indekser vises som runde piller over elementene. Verdier vises som firkanter.
import { Fragment, useContext, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { MS_A, MS_CODE } from "../shared/felles-simuleringer-clrs";
import type { NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

const A0 = MS_A.slice();
const N = A0.length;
const D = Math.round(Math.log2(N));
const W = 440;        // tegnebredde for treet
const ROWH = 100;     // høyde per nivå (plass til indeksmarkørene mellom nivåene)
const TOP = 46;       // plass over øverste rad til indeksmarkørene
const CELL = 56;      // størrelse på tallboksene
const CSP = 76;       // avstand mellom tallboksene i samme delarray
const WS_SP = 70;     // avstand mellom tallboksene i L og R
const WS_X = { L: 20, R: 230 };

// Farger for variablene. Lys og mørk modus bruker de samme variablene (--v-*).
type Fill = "idle" | "L" | "R" | "cmpI" | "cmpJ" | "placed" | "done" | "used" | "e";
type Side = "L" | "R";
type Kind = "s" | "m";
/** One subarray in the tree: `s` when it is split, `m` when it is merged. */
type TreeNode = { id: string; kind: Kind; d: number; b: number; row: number; cx: number; start: number; len: number; started: boolean; done: boolean; cells: { v: number | null; fill: Fill }[] };
type Edge = { from: string; to: string; kind: "split" | "merge" };
type Half = { vals: number[]; ptr: number };
type WorkArea = { L: Half; R: Half; fillL?: Fill[]; fillR?: Fill[] };
type Mark = { node: string; idx: number; key: string; tag?: string };
type Arrow = { side: Side; idx: number; to: number; node: string; color: string };
type Variable = [name: string, value: number | string, colour: string, tag?: string];
type Step = {
  nodes: Record<string, TreeNode>; focus: string | null; kids: string[]; ws: WorkArea | null; arrow: Arrow | null; marks: Mark[]; vars: Variable[];
  lines: string[]; eq: string; txt: string; note: string; cond: string; nxt: NextLine[]; counters: [string, number][];
};

const COL: Record<string, string> = {
  p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)",
  i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)",
  L: "var(--v-L)", R: "var(--v-R)"
};
const SOFT: Record<string, string> = {
  p: "rgba(146,64,14,0.16)", q: "rgba(14,116,144,0.16)", r: "rgba(22,163,74,0.16)",
  i: "rgba(37,99,235,0.18)", j: "rgba(234,88,12,0.18)", k: "rgba(162,28,175,0.16)",
  L: "rgba(8,145,178,0.18)", R: "rgba(190,18,60,0.15)"
};

const sid = (d: number, b: number) => "s" + d + "_" + b;   // oppdelingsnode (nivå d, posisjon b)
const mid = (d: number, b: number) => "m" + d + "_" + b;   // flettingsnode
const segOf = (p: number, r: number) => { const size = r - p + 1; return { d: Math.round(Math.log2(N / size)), b: (p - 1) / size, size }; };
const rowOf = (kind: Kind, d: number) => (kind === "s" ? d : 2 * D - d);
const cxOf = (d: number, b: number) => (W * (b + 0.5)) / Math.pow(2, d);
const yOf = (row: number) => TOP + row * ROWH;

// Alle noder og piler, laget én gang.
function buildStatic() {
  const nodes: Record<string, TreeNode> = {};
  const edges: Edge[] = [];
  const mk = (id: string, kind: Kind, d: number, b: number, start: number, len: number) => {
    nodes[id] = { id, kind, d, b, row: rowOf(kind, d), cx: cxOf(d, b), start, len, started: false, done: false, cells: [] };
    for (let t = 0; t < len; t++) nodes[id].cells.push({ v: kind === "s" ? A0[start - 1 + t] : null, fill: "idle" });
  };
  const rec = (p: number, r: number) => {
    const s = segOf(p, r);
    mk(sid(s.d, s.b), "s", s.d, s.b, p, s.size);
    if (s.size === 1) return;
    const q = Math.floor((p + r) / 2);
    rec(p, q);
    rec(q + 1, r);
    mk(mid(s.d, s.b), "m", s.d, s.b, p, s.size);
    edges.push({ from: sid(s.d, s.b), to: sid(s.d + 1, 2 * s.b), kind: "split" });
    edges.push({ from: sid(s.d, s.b), to: sid(s.d + 1, 2 * s.b + 1), kind: "split" });
    const ls = segOf(p, q), rs = segOf(q + 1, r);
    const src = (cc: ReturnType<typeof segOf>) => (cc.size === 1 ? sid(cc.d, cc.b) : mid(cc.d, cc.b));
    edges.push({ from: src(ls), to: mid(s.d, s.b), kind: "merge" });
    edges.push({ from: src(rs), to: mid(s.d, s.b), kind: "merge" });
  };
  rec(1, N);
  return { nodes, edges };
}
const STATIC = buildStatic();

// Tekst i den gule boksen. Indekser er piller, verdier er firkanter. Samme farger som i treet.
function msRich(s: string): ReactNode {
  return s.split(/(\[\[[a-zA-Z]+:[^\]]*\]\])/g).map((t, k) => {
    const m = t.match(/^\[\[([a-zA-Z]+):([^\]]*)\]\]$/);
    if (!m) return <Fragment key={k}>{t}</Fragment>;
    const kind = m[1], val = m[2];
    if (kind[0] === "i" && COL[kind.slice(1)]) {
      const key = kind.slice(1);
      return <span key={k} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 28, height: 24, padding: "0 8px", margin: "0 2px", borderRadius: 999, border: "2px solid " + COL[key], background: SOFT[key], color: COL[key], fontWeight: 600, fontSize: 14, verticalAlign: "middle", boxSizing: "border-box" }}>{val}</span>;
    }
    if (kind === "p" || kind === "q" || kind === "r" || kind === "k" || kind === "L" || kind === "R" || kind === "i" || kind === "j") {
      return <span key={k} style={{ color: COL[kind], fontWeight: 600 }}>{val}</span>;
    }
    const st = kind === "bi" ? { b: COL.i, bg: SOFT.i, f: COL.i }
      : kind === "bj" ? { b: COL.j, bg: SOFT.j, f: COL.j }
      : kind === "bk" ? { b: COL.k, bg: SOFT.k, f: COL.k }
      : kind === "bL" ? { b: COL.L, bg: SOFT.L, f: "var(--fg)" }
      : kind === "bR" ? { b: COL.R, bg: SOFT.R, f: "var(--fg)" }
      : kind === "bg" ? { b: "var(--green)", bg: "var(--green-soft)", f: "var(--green)" }
      : { b: "var(--muted)", bg: "transparent", f: "var(--fg)" };
    return <span key={k} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 28, height: 28, padding: "0 6px", margin: "0 2px", borderRadius: 6, border: "2px solid " + st.b, background: st.bg, color: st.f, fontWeight: 600, fontSize: 15, verticalAlign: "middle", boxSizing: "border-box" }}>{val}</span>;
  });
}

// Steg for steg. Hvert steg har en tilstand som er lik i kode, treet, variabelpanelet og forklaringen.
function mergeSortSteps(): Step[] {
  const out: Step[] = [];
  const nodes = structuredClone(STATIC.nodes);
  const arr = A0.slice();
  let cmp = 0, mov = 0;
  let focus: string | null = null, kids: string[] = [], ws: WorkArea | null = null, arrow: Arrow | null = null, marks: Mark[] = [], vars: Variable[] = [];
  // Farger styrer oppmerksomheten: bare det aktive steget får sterke halvdelsfarger. Andre delarrayer blir grå.
  const shownNodes = () => {
    const allowed = new Set([focus, ...kids]);
    const res: Record<string, TreeNode> = {};
    Object.keys(nodes).forEach(id => {
      const n = structuredClone(nodes[id]);
      if (!allowed.has(id)) n.cells.forEach(c => { if (c.fill === "L" || c.fill === "R" || c.fill === "cmpI" || c.fill === "cmpJ") c.fill = "idle"; });
      res[id] = n;
    });
    return res;
  };
  const snap = (o: Partial<Step>) => out.push({
    nodes: shownNodes(), focus, kids: kids.slice(), ws: structuredClone(ws),
    arrow: arrow && { ...arrow }, marks: marks.slice(), vars: vars.slice(),
    lines: [], eq: "", txt: "", note: "", cond: "", nxt: [], counters: [["Sammenligninger", cmp], ["Flytt", mov]], ...o,
  });
  // Markørene settes eksplisitt, slik at de alltid samsvarer med variabelpanelet.
  const mark = (node: string, idx: number, key: string, tag?: string) => marks.push({ node, idx, key, tag });
  const setFill = (nodeId: string, fills: Fill[]) => fills.forEach((f, t) => { nodes[nodeId].cells[t].fill = f; });
  const resetFill = (nodeId: string) => nodes[nodeId].cells.forEach(c => { c.fill = "idle"; });

  // Ett merge-steg per element: sammenlign, skriv til A[k], og marker det som ble brukt.
  function mergeNode(p: number, q: number, r: number) {
    const s = segOf(p, r);
    const mp = mid(s.d, s.b);
    const ls = segOf(p, q), rs = segOf(q + 1, r);
    const leftId = ls.size === 1 ? sid(ls.d, ls.b) : mid(ls.d, ls.b);
    const rightId = rs.size === 1 ? sid(rs.d, rs.b) : mid(rs.d, rs.b);
    const Lv = arr.slice(p - 1, q), Rv = arr.slice(q, r);
    nodes[mp].started = true;
    ws = { L: { vals: Lv.slice(), ptr: 0 }, R: { vals: Rv.slice(), ptr: 0 } };
    focus = mp;
    // Kopiering: halvdelene og målplassen markeres med p, q og r.
    kids = [leftId, rightId];
    setFill(leftId, nodes[leftId].cells.map((): Fill => "L"));
    setFill(rightId, nodes[rightId].cells.map((): Fill => "R"));
    marks = []; mark(mp, 0, "p"); mark(mp, q - p, "q"); mark(mp, r - p, "r");
    vars = [["p", p, COL.p], ["q", q, COL.q], ["r", r, COL.r]];
    snap({
      lines: ["6", "M1"],
      eq: "Kopier halvdelene",
      txt: `L = [[bL:${Lv.join("]] [[bL:")}]]   R = [[bR:${Rv.join("]] [[bR:")}]]`,
      note: "Vi trenger kopiene, fordi vi skriver over A."
    });
    resetFill(leftId); resetFill(rightId);
    kids = [];
    vars = vars.concat([["L", Lv.join(" "), COL.L], ["R", Rv.join(" "), COL.R]]);
    let i = 0, j = 0;
    for (let k = p; k <= r; k++) {
      const lval = i < Lv.length ? Lv[i] : Infinity;
      const rval = j < Rv.length ? Rv[j] : Infinity;
      const takeL = lval <= rval;
      cmp++;
      const kpos = k - p;
      // Fyll: L og R, med de to som sammenlignes markert og de som er brukt dempet.
      const lf = Lv.map((_, t): Fill => (t < i ? "used" : t === i ? "cmpI" : "L"));
      const rf = Rv.map((_, t): Fill => (t < j ? "used" : t === j ? "cmpJ" : "R"));
      ws.L.ptr = i; ws.R.ptr = j;
      ws.fillL = lf; ws.fillR = rf;
      marks = [];
      if (i < Lv.length) mark("ws:L", i, "i");
      if (j < Rv.length) mark("ws:R", j, "j");
      mark(mp, kpos, "k");
      vars = [["p", p, COL.p], ["q", q, COL.q], ["r", r, COL.r], ["k", k, COL.k], ["i", i + 1, COL.i], ["j", j + 1, COL.j], ["L", Lv.slice(i).join(" ") || "∅", COL.L], ["R", Rv.slice(j).join(" ") || "∅", COL.R]];
      const shownL = lval === Infinity ? "∞" : lval, shownR = rval === Infinity ? "∞" : rval;
      const v = takeL ? lval : rval;
      const fromIdx = takeL ? i + 1 : j + 1;
      if (takeL) i++; else j++;
      mov++;
      nodes[mp].cells[kpos] = { v, fill: "placed" };
      arr[k - 1] = v;
      arrow = { side: takeL ? "L" : "R", idx: takeL ? i - 1 : j - 1, to: kpos, node: mp, color: takeL ? COL.L : COL.R };
      snap({
        lines: takeL ? ["M2", "M3", "M4", "M5"] : ["M2", "M3", "M6", "M7"],
        eq: "[[L:L]][[[i:i]]] ≤ [[R:R]][[[j:j]]]?",
        txt: `[[bi:${shownL}]] ≤ [[bj:${shownR}]]   ${takeL ? "Ja" : "Nei"}`,
        note: takeL
          ? `Flytt [[bL:${v}]] til plass [[ik:${k}]] i A. Pekeren [[i:i]] går fra [[ii:${fromIdx}]] til [[ii:${i + 1}]].`
          : `Flytt [[bR:${v}]] til plass [[ik:${k}]] i A. Pekeren [[j:j]] går fra [[ij:${fromIdx}]] til [[ij:${j + 1}]].`
      });
      arrow = null;
    }
    // Segmentet er ferdig sortert: alle elementene får grønt fyll.
    nodes[mp].cells.forEach(c => { c.fill = "done"; });
    nodes[mp].done = true;
    ws = null; focus = null; marks = []; vars = [];
  }

  function sortCall(p: number, r: number) {
    const s = segOf(p, r);
    const sp = sid(s.d, s.b);
    if (s.size === 1) return;
    const q = Math.floor((p + r) / 2);
    focus = sp;
    kids = [sid(s.d + 1, 2 * s.b), sid(s.d + 1, 2 * s.b + 1)];
    // Halvdelene av delarrayet får sine farger, og p, q og r markeres på de rette plassene.
    setFill(sp, nodes[sp].cells.map((_, t): Fill => (t < q - p + 1 ? "L" : "R")));
    marks = []; mark(sp, 0, "p"); mark(sp, q - p, "q"); mark(sp, r - p, "r");
    vars = [["p", p, COL.p], ["q", q, COL.q], ["r", r, COL.r]];
    snap({
      lines: ["1", "3"],
      eq: "Del delarrayet",
      txt: `[[p:p]] ≥ [[r:r]]?  [[ip:${p}]] ≥ [[ir:${r}]]  Nei.   [[q:q]] = [[iq:${q}]]`,
      note: `Venstre: plass [[ip:${p}]] til [[iq:${q}]]. Høyre: [[iq:${q + 1}]] til [[ir:${r}]].`,
      cond: ""
    });
    if (s.size === 2) {
      // To kall med ett element hver. Ett steg viser begge, med hver sine verdier.
      const lId = sid(s.d + 1, 2 * s.b), rId = sid(s.d + 1, 2 * s.b + 1);
      kids = [lId, rId];
      setFill(lId, ["L"]); setFill(rId, ["R"]);
      marks = [];
      mark(lId, 0, "p", "venstre"); mark(lId, 0, "r", "venstre");
      mark(rId, 0, "p", "høyre"); mark(rId, 0, "r", "høyre");
      vars = [["p", p, COL.p, "venstre"], ["r", q, COL.r, "venstre"], ["p", q + 1, COL.p, "høyre"], ["r", r, COL.r, "høyre"]];
      snap({
        lines: ["1", "2"],
        eq: "Ett element i hvert kall",
        txt: `Venstre: [[ip:${p}]] ≥ [[ir:${q}]] Ja.   Høyre: [[ip:${q + 1}]] ≥ [[ir:${r}]] Ja.`,
        note: "Begge kall returnerer, fordi delarrayet har ett element.",
        cond: ""
      });
      kids = []; marks = []; vars = [];
      resetFill(lId); resetFill(rId);
      mergeNode(p, q, r);
      return;
    }
    sortCall(p, q);
    sortCall(q + 1, r);
    focus = sp; kids = [];
    mergeNode(p, q, r);
  }

  snap({
    lines: [],
    eq: "Start",
    txt: "Del til enkeltelementer, og flett sammen oppover.",
    note: "",
    cond: ""
  });
  sortCall(1, N);
  focus = null; kids = []; ws = null; arrow = null; marks = []; vars = [];
  snap({ lines: [], eq: "Ferdig", txt: `A = [[bg:${arr.join("]] [[bg:")}]]`, note: "Hvert grønne element står på sin endelige plass.", cond: "" });
  return out;
}
const MS_STEPS_NEW = mergeSortSteps();

// Fyll for en celle, med bakgrunn og ramme.
function cellStyle(fill: Fill): CSSProperties {
  const base: CSSProperties = { position: "absolute", width: CELL, height: CELL, boxSizing: "border-box", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 20, transition: "all .3s ease" };
  switch (fill) {
    case "L": return { ...base, border: "3px solid " + COL.L, background: SOFT.L, color: "var(--fg)" };
    case "R": return { ...base, border: "3px solid " + COL.R, background: SOFT.R, color: "var(--fg)" };
    case "cmpI": return { ...base, border: "4px solid " + COL.i, background: "rgba(37,99,235,0.32)", color: "var(--fg)" };
    case "cmpJ": return { ...base, border: "4px solid " + COL.j, background: "rgba(234,88,12,0.32)", color: "var(--fg)" };
    case "placed": return { ...base, border: "3px solid var(--green)", background: "rgba(22,163,74,0.34)", color: "var(--fg)" };
    case "done": return { ...base, border: "3px solid var(--green)", background: "rgba(22,163,74,0.22)", color: "var(--fg)" };
    case "used": return { ...base, border: "2px dashed var(--muted)", background: "transparent", color: "var(--muted)", opacity: 0.6 };
    case "e": return { ...base, border: "2px dashed var(--muted)", background: "transparent", color: "var(--muted)" };
    default: return { ...base, border: "2px solid var(--line)", background: "rgba(120,120,130,0.10)", color: "var(--fg)", opacity: 0.7 };
  }
}

// Tegningen: treet, flettingen under, og indeksmarkører som piller med en stilk ned til tallboksen.
function MsTree({ st }: { st: Step }) {
  const H = yOf(2 * D) + CELL + 46 + CELL + 40;
  const wsTop = yOf(2 * D) + CELL + 46;   // L og R ligger rett under det øverste flettede nivået
  const ref = useRef<HTMLDivElement>(null);
  const [S, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => setS(Math.min(1.25, Math.max(0.4, el.clientWidth / W))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { nodes, ws } = st;
  const cellX = (node: TreeNode, idx: number) => node.cx + (idx - (node.len - 1) / 2) * CSP;
  const cellY = (node: TreeNode) => yOf(node.row);

  const edgePaths: ReactNode[] = [];
  STATIC.edges.forEach((e, k) => {
    const a = nodes[e.from], b = nodes[e.to];
    if (!a || !b) return;
    if (e.kind === "merge" && !b.started) return;
    const x1 = a.cx, y1 = yOf(a.row) + CELL + 4;
    const x2 = b.cx, y2 = yOf(b.row) - 4;
    const my = (y1 + y2) / 2;
    edgePaths.push(<path key={"e" + k} d={`M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`} fill="none" stroke={e.kind === "split" ? "var(--muted)" : COL.L} strokeWidth={e.kind === "split" ? 1.6 : 2} markerEnd="url(#ms-arr)" opacity={e.kind === "merge" ? 0.6 : 0.8} />);
  });

  // Arbeidsområdet: L og R vises bare mens de brukes.
  const wsCellX = (side: Side, t: number) => WS_X[side] + t * WS_SP;
  const wsCellY = wsTop;
  let arrowEl: ReactNode = null;
  if (st.arrow && st.ws) {
    const tn = nodes[st.arrow.node];
    if (tn) {
      const wx = wsCellX(st.arrow.side, st.arrow.idx) + CELL / 2;
      const wy = wsCellY - 4;
      const tx = cellX(tn, st.arrow.to), ty = cellY(tn) + CELL + 2;
      arrowEl = <path d={`M ${wx} ${wy} C ${wx} ${(wy + ty) / 2}, ${tx} ${(wy + ty) / 2}, ${tx} ${ty + 6}`} fill="none" stroke={st.arrow.color} strokeWidth="3" markerEnd="url(#ms-arr-c)" />;
    }
  }

  // Markører: en pille over elementet, med stilk ned til tallboksen.
  const markerEls: ReactNode[] = [];
  const cellAt = (ref2: string, idx: number) => {
    if (ref2.startsWith("ws:")) {
      const side = ref2.slice(3) as Side;
      return { x: wsCellX(side, idx) + CELL / 2, top: wsCellY };
    }
    const node = nodes[ref2];
    return { x: cellX(node, idx), top: cellY(node) };
  };
  const byCell: Record<string, Mark[]> = {};
  st.marks.forEach(m => {
    const key = m.node + "#" + m.idx;
    (byCell[key] = byCell[key] || []).push(m);
  });
  Object.keys(byCell).forEach(key => {
    const list = byCell[key];
    const first = list[0];
    const pos = cellAt(first.node, first.idx);
    list.forEach((m, n) => {
      const dx = (n - (list.length - 1) / 2) * 30;
      const col = COL[m.key];
      markerEls.push(
        <Fragment key={key + "-" + n}>
          <div style={{ position: "absolute", left: pos.x + dx - 15, top: pos.top - 42, width: 30, height: 24, boxSizing: "border-box", borderRadius: 999, border: "2px solid " + col, background: SOFT[m.key] || "var(--surface)", color: col, fontWeight: 600, fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center" }}>{m.key}</div>
          <div style={{ position: "absolute", left: pos.x + dx - 1, top: pos.top - 18, width: 2, height: 14, background: col }} />
        </Fragment>
      );
    });
  });

  const focusNode = st.focus ? nodes[st.focus] : null;
  return (
    <div ref={ref} style={{ width: "100%", height: H * S, overflow: "hidden", display: "flex", justifyContent: "center" }} aria-label="Merge-Sort: trestruktur med oppdeling og flettingen">
      <div style={{ position: "relative", flex: "0 0 auto", width: W, height: H, transform: `scale(${S})`, transformOrigin: "top center" }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="ms-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" /></marker>
            <marker id="ms-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--fg)" /></marker>
          </defs>
          {edgePaths}
          {arrowEl}
        </svg>
        {focusNode && (
          <div style={{ position: "absolute", left: focusNode.cx - (focusNode.len * CSP) / 2 - 8, top: cellY(focusNode) - 8, width: focusNode.len * CSP + 4, height: CELL + 16, boxSizing: "border-box", border: "2px dashed var(--v-d)", borderRadius: 14, pointerEvents: "none" }} />
        )}
        {Object.values(nodes).map(node => {
          if (node.kind === "m" && !node.started) return null;
          const top = cellY(node);
          const isKid = st.kids.indexOf(node.id) >= 0;
          return (
            <Fragment key={node.id}>
              {isKid && <div style={{ position: "absolute", left: node.cx - (node.len * CSP) / 2 - 6, top: top - 6, width: node.len * CSP + 4, height: CELL + 12, boxSizing: "border-box", border: "2px dotted var(--muted)", borderRadius: 14, pointerEvents: "none" }} />}
              {node.cells.map((cell, t) => (
                <div key={t} style={{ ...cellStyle(cell.v === null ? "e" : cell.fill), left: cellX(node, t) - CELL / 2, top }}>{cell.v === null ? "" : cell.v}</div>
              ))}
              {node.id === sid(0, 0) && node.cells.map((_, t) => (
                <div key={"ix" + t} style={{ position: "absolute", left: cellX(node, t) - 10, top: top + CELL + 4, width: 20, textAlign: "center", fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{node.start + t}</div>
              ))}
            </Fragment>
          );
        })}
        {/* L og R under treet, bare når de brukes */}
        {ws && (["L", "R"] as const).map(side => {
          const data = ws[side];
          const fills = ws[side === "L" ? "fillL" : "fillR"] ?? [];
          return (
            <Fragment key={side}>
              <div style={{ position: "absolute", left: WS_X[side], top: wsTop - 30, fontWeight: 600, fontSize: 18, color: COL[side] }}>{side}</div>
              {data.vals.map((v, t) => (
                <Fragment key={t}>
                  <div style={{ ...cellStyle(fills[t] || side), left: wsCellX(side, t), top: wsTop }}>{v}</div>
                  <div style={{ position: "absolute", left: wsCellX(side, t) + CELL / 2 - 10, top: wsTop + CELL + 4, width: 20, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>{t + 1}</div>
                </Fragment>
              ))}
              <div style={{ ...cellStyle("e"), left: wsCellX(side, data.vals.length), top: wsTop, opacity: 0.5, fontSize: 18 }}>∞</div>
            </Fragment>
          );
        })}
        {markerEls}
      </div>
    </div>
  );
}

// Layout: figur til venstre; kodevindu, variabelpanel og gul forklaringsboks til høyre.
export function SimMergeNew() {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(MS_STEPS_NEW.length);
  const cur = Math.min(S.i, MS_STEPS_NEW.length - 1);
  const st = MS_STEPS_NEW[cur];
  const btn = { minHeight: 30, padding: "4px 7px", fontSize: 13 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0 }}>
          <ReservertHoyde steg={MS_STEPS_NEW} st={st} vis={s => <MsTree st={s} />} />
        </div>
        <div style={{ flex: "0 1 440px", minWidth: "min(100%, 300px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= MS_STEPS_NEW.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <span className="counter" style={{ display: "block", textAlign: "right", fontSize: 13, marginTop: 2 }}>Steg {cur + 1}/{MS_STEPS_NEW.length}</span>
          {showCode && (
            <div style={{ marginTop: 6 }}>
              <PseudocodeWindow lines={MS_CODE} active={st.lines} title="MERGE-SORT og MERGE" maxHeight={420} colors={MS_CODE_COL} colorVars={MS_WIN} fontSize="clamp(11px, 2.4vw, 13px)" lineHeight={1.4} />
            </div>
          )}
          <ReservertHoyde steg={MS_STEPS_NEW} st={st} vis={s => <MsVars vars={s.vars} />} />
          {showExplanation && (
            <ReservertHoyde steg={MS_STEPS_NEW} st={st} vis={s => (
              <div style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: 96, boxSizing: "border-box", color: "#1c1917", ...MS_YELLOW }} aria-live="polite">
                {s.eq && <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45 }}>{msRich(s.eq)}</div>}
                {s.txt && <div style={{ fontSize: 16, marginTop: 6, lineHeight: 1.5 }}>{msRich(s.txt)}</div>}
                {s.note && <div style={{ fontSize: 14, marginTop: 6, lineHeight: 1.45, opacity: 0.9 }}>{msRich(s.note)}</div>}
                {s.cond && <div style={{ fontSize: 14, marginTop: 4, fontWeight: 600 }}>Svar: {s.cond}</div>}
              </div>
            )} />
          )}
          <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
            {st.counters.map(([name, val], k) => <span key={k} style={{ marginRight: 12 }}>{name} <b>{val}</b></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function MsVars({ vars }: { vars: Variable[] }) {
  if (!vars.length) return <div style={{ marginTop: 8, minHeight: 40 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 12px", alignItems: "center" }}>
      {vars.map(([name, val, col, tag], k) => {
        const isIdx = name === "p" || name === "q" || name === "r" || name === "k" || name === "i" || name === "j";
        const soft = SOFT[name] || "rgba(120,120,130,0.10)";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontWeight: 600, fontSize: 16, color: col }}>{name}{tag ? <span style={{ fontSize: 10, fontWeight: 600, marginLeft: 2 }}>({tag})</span> : null}</span>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", minWidth: isIdx ? 30 : 40, height: isIdx ? 28 : 36, padding: "0 8px", borderRadius: isIdx ? 999 : 8, border: "2px solid " + col, color: col, background: soft, fontWeight: 600, fontSize: 15 }}>{val}</span>
          </span>
        );
      })}
    </div>
  );
}

const MS_CODE_COL = { p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)", L: "var(--v-L)", R: "var(--v-R)", A: "var(--v-A)" };
const MS_WIN = { "--v-p": "#e0b07a", "--v-q": "#67e8f9", "--v-r": "#7ee69b", "--v-i": "#7fb0ff", "--v-j": "#ffb07a", "--v-k": "#e879f9", "--v-L": "#67d4f7", "--v-R": "#ff9fb8", "--v-A": "#5ee0d2" } as CSSProperties;
// Lys variant av variablene for den gule boksen, så de er lesbare på lys bakgrunn i begge moduser.
const MS_YELLOW = { "--surface": "#ffffff", "--fg": "#1c1917", "--muted": "#57534e", "--green": "#15803d", "--green-soft": "#dcfce7", "--v-p": "#92400e", "--v-q": "#0e7490", "--v-r": "#15803d", "--v-i": "#1d4ed8", "--v-j": "#c2410c", "--v-k": "#a21caf", "--v-L": "#0e7490", "--v-R": "#be123c", "--v-A": "#0f766e" } as CSSProperties;
