// @ts-nocheck
// Simuleringer for forelesning 3: Bisect og Merge-Sort, i samme layout som Insertion-Sort (forelesning 1).
// Pseudokoden kommer fra felles-simuleringer-clrs.tsx (BS_CODE og MS_CODE). Den er lik lysarkene og pensum (App. D for Bisect).
// Fargekoding i den gule boksen (se lec3-layout.tsx):
//   variabler og indeksverdier: farget tekst, med variabelens farge (også verdiene)
//   elementverdier: små bokser med samme farge som i figuren
//   konstanter og operatorer: svart
import * as React from "react";
import { BS_A, BS_V, BS_CODE, MS_CODE, MS_A } from "../shared/felles-simuleringer-clrs";
import { SimFrame, VAR3, BOX_ORANGE, BOX_ORANGE_BG, BOX_GREEN, BOX_GREEN_BG, c, rich3 } from "./lec3-layout";

const ant = n => (n === 1 ? "element" : "elementer");

// ---------- Binærsøk ----------
// Ett steg per linje i BISECT (linje 1–8), og ett steg for hver forkastning.
export function bsSteps(A, v) {
  const n = A.length, out = [];
  let p = 1, r = n, q = null, cmp = 0, cmpCell = null, found = null;
  const vars = () => [
    ["p", p, VAR3.p], ["r", r, VAR3.r], ["q", q === null ? "–" : q, VAR3.q],
    ["A[q]", q === null ? "–" : A[q - 1], VAR3.A], ["v", v, VAR3.v]
  ];
  const push = o => out.push(Object.assign({
    p, r, q, cmpCell, found, line: null, nxt: [], eq: "", txt: "", cond: "",
    vars: vars(), counters: [["Runder", cmp], ["Elementer igjen", p <= r ? r - p + 1 : 0]]
  }, o));
  for (;;) {
    q = null; cmpCell = null; found = null;
    if (p > r) {
      push({ line: "8", eq: "return nil", txt: "Segmentet er tomt. Vi har sjekket alle plasser, så v finnes ikke i A." });
      return out;
    }
    push({
      line: "1", eq: `${c("p", "p")} ≤ ${c("r", "r")}?`,
      txt: `${c("A", "A")}[${c("p", p)}…${c("r", r)}] er segmentet. Så lenge p ≤ r er det tall igjen.`,
      cond: `${c("p", p)} ≤ ${c("r", r)}? Ja`, nxt: [{ n: "2", c: "ja", tag: "sant → finn midten" }]
    });
    q = Math.floor((p + r) / 2);
    push({
      line: "2", eq: `${c("q", "q")} = ⌊(${c("p", "p")} + ${c("r", "r")})/2⌋`,
      txt: `= ⌊(${c("p", p)} + ${c("r", r)})/2⌋ = ${c("q", q)}. Verdien der er ${c("o", A[q - 1])}.`
    });
    cmp++;
    cmpCell = q;
    const eq = v === A[q - 1];
    push({
      line: "3", eq: `${c("v", "v")} == ${c("A", "A")}[${c("q", "q")}]?`,
      txt: eq ? `v er ${c("o", A[q - 1])}. Vi har funnet v.` : `v er ikke ${c("o", A[q - 1])}. Vi må lete videre.`,
      cond: `${c("v", v)} == ${c("o", A[q - 1])}? ${eq ? "Ja" : "Nei"}`,
      nxt: eq ? [{ n: "4", c: "ja", tag: "sant → return q" }] : [{ n: "5", c: "nei", tag: "usant → sjekk mindre eller større" }]
    });
    if (eq) {
      found = q;
      push({ line: "4", eq: `return ${c("q", "q")}`, txt: `v står på plass ${c("q", q)}.` });
      return out;
    }
    const lt = v < A[q - 1];
    push({
      line: "5", eq: `${c("v", "v")} < ${c("A", "A")}[${c("q", "q")}]?`,
      txt: lt
        ? `v er mindre enn ${c("o", A[q - 1])}, så v kan bare ligge til venstre for ${c("q", q)}.`
        : `v er større enn ${c("o", A[q - 1])}, så v kan bare ligge til høyre for ${c("q", q)}.`,
      cond: `${c("v", v)} < ${c("o", A[q - 1])}? ${lt ? "Ja" : "Nei"}`,
      nxt: lt ? [{ n: "6", c: "ja", tag: "sant → fjern høyre halvdel" }] : [{ n: "7", c: "nei", tag: "usant → søk til høyre" }]
    });
    if (lt) {
      const old = r;
      r = q - 1; q = null;
      push({
        line: "6", eq: `${c("r", "r")} = ${c("q", "q")} − 1`,
        txt: `${c("r", r)} = ${c("q", old)} − 1. Plassene ${c("q", r + 1)}…${c("r", old)} fjernes: ${old - r} ${ant(old - r)} som ikke kan være v.`
      });
    } else {
      const old = p;
      p = q + 1; q = null;
      push({
        line: "7", eq: `${c("p", "p")} = ${c("q", "q")} + 1`,
        txt: `${c("p", p)} = ${c("q", p - 1)} + 1. Plassene ${c("p", old)}…${c("q", p - 1)} fjernes: ${p - old} ${ant(p - old)} som ikke kan være v.`
      });
    }
  }
}

const BS_CW = 48;   // avstand mellom plassene i figuren (px). 7 plasser får plass også på mobil.
function BisectFig({ st, A }) {
  const n = A.length;
  const W = n * BS_CW;
  const inSeg = k => st.p <= k + 1 && k + 1 <= st.r;
  const pointers = [["p", st.p, VAR3.p], ["r", st.r, VAR3.r]];
  if (st.q !== null && st.q !== undefined) pointers.push(["q", st.q, VAR3.q]);
  return (
    <div style={{ position: "relative", width: W, maxWidth: "100%", height: 104, margin: "10px 0" }} aria-label="Søkeintervallet i tabellen A">
      {A.map((_, k) => <div key={"ix" + k} style={{ position: "absolute", left: k * BS_CW, top: 0, width: BS_CW, textAlign: "center", fontSize: 13, fontWeight: 800, color: "var(--muted)" }}>{k + 1}</div>)}
      {st.p <= st.r && (
        <div style={{ position: "absolute", left: (st.p - 1) * BS_CW - 4, top: 22, width: (st.r - st.p + 1) * BS_CW + 8, height: 56, boxSizing: "border-box", border: "3px solid " + BOX_GREEN, borderRadius: 12 }} />
      )}
      {A.map((val, k) => {
        const cmp = st.cmpCell === k + 1;
        const fnd = st.found === k + 1;
        const col = fnd ? BOX_GREEN : cmp ? BOX_ORANGE : "var(--fg)";
        const bg = fnd ? BOX_GREEN_BG : cmp ? BOX_ORANGE_BG : "var(--surface)";
        return (
          <div key={"bx" + k} data-box="1" style={{ position: "absolute", left: k * BS_CW + 4, top: 30, width: 40, height: 40, boxSizing: "border-box", border: "2px solid " + col, borderRadius: 8, background: bg, color: (cmp || fnd) ? col : "var(--fg)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, opacity: inSeg(k) ? 1 : 0.3 }}>{val}</div>
        );
      })}
      {pointers.map(([name, pos, col]) => (
        <div key={"fr" + name} style={{ position: "absolute", left: (pos - 1) * BS_CW, top: 26, width: 48, height: 48, boxSizing: "border-box", border: "2px dashed " + col, borderRadius: 10 }} />
      ))}
      {A.map((_, k) => {
        const names = pointers.filter(([, pos]) => pos === k + 1);
        if (!names.length) return null;
        return (
          <div key={"tg" + k} style={{ position: "absolute", left: k * BS_CW, top: 80, width: BS_CW, textAlign: "center", fontSize: 14, fontWeight: 900, lineHeight: 1 }}>
            {names.map(([name, , col], j) => <span key={j} style={{ color: col, marginLeft: j ? 3 : 0 }}>{name}</span>)}
          </div>
        );
      })}
    </div>
  );
}

export function SimBisect() {
  const steps = React.useMemo(() => bsSteps(BS_A, BS_V), []);
  return <SimFrame steps={steps} codeLines={BS_CODE} renderFigure={st => <BisectFig st={st} A={BS_A} />} />;
}

// ---------- Merge-Sort ----------
// Figuren er et sentrert rekursjonstre oppover i skjermen: A øverst, halvdelene under sine plasser, og det flettede
// resultatet nederst. Hver rad er ett nivå, eller en fase i flettingen. Tidligere rader blir stående.
// L- og R-kopiene ligger under de delarrayene de kommer fra. Farger:
//   inaktive elementer: svart ramme, svart tall, nøytral bakgrunn
//   aktivt L[i]: blå ramme og blått tall på lys blå bakgrunn. aktivt R[j]: oransje ramme og tall på lys oransje bakgrunn
//   i og j: stiplede rammer i sine farger. k: lilla stiplet ramme rundt målplassen
//   kopien har kildeelementets farge under kopieringen (L cyan, R rød)
//   ferdig sortert gruppe: grønn grupperamme, med svarte elementbokser
const MS_ROW = 80;     // høyde per rad (px)
const MS_STYLE = {
  b: { border: "2px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" },
  i: { border: "3px solid " + VAR3.i, background: "#bfdbfe", color: "#1e40af" },
  j: { border: "3px solid " + VAR3.j, background: "#fed7aa", color: "#c2410c" },
  g: { border: "3px solid " + BOX_GREEN, background: BOX_GREEN_BG, color: "var(--fg)" },
  e: { border: "2px dashed #94a3b8", background: "transparent", color: "#94a3b8" },
  inf: { border: "2px dashed #94a3b8", background: "transparent", color: "#64748b" },
  srcL: { border: "3px dashed " + VAR3.L, background: "var(--surface)", color: "var(--fg)" },
  srcR: { border: "3px dashed " + VAR3.R, background: "var(--surface)", color: "var(--fg)" }
};

export function msRun() {
  const A0 = MS_A.slice();
  const n = A0.length;
  const rows = [], out = [];
  const arrVals = A0.slice();     // det som står i A akkurat nå
  const bands = {};               // størrelse på segmentet → rader for L/R-kopier og målsegment
  const V = {};
  let callNo = 0, cmp = 0, mov = 0;
  let rowA = -1, rowH = -1, rowLf = -1;
  const cellsEmpty = () => Array(n).fill(null);
  const baseCells = () => A0.map((v, k) => ({ v, st: "b", idx: String(k + 1) }));
  const vlist = () => ["p", "q", "r", "k", "i", "j"].filter(k => V[k] !== undefined).map(k => [k, V[k], VAR3[k]]);
  const snap = o => {
    out.push(Object.assign({
      rows: JSON.parse(JSON.stringify(rows)), act: null, marks: [], arrow: null, line: null,
      eq: "", txt: "", cond: "", nxt: [], vars: vlist(), counters: [["Sammenligninger", cmp], ["Flytt", mov]]
    }, o));
  };
  const val = x => (x === Infinity ? "∞" : String(x));
  const boxes = (vals, role) => vals.map(v => c(role || "b", v)).join(", ");
  const K = id => `Kall ${id} · `;

  rows.push({ kind: "A", cells: baseCells(), sent: [], labels: [], frames: [{ a: 0, b: n - 1, kind: "seg" }] });
  rowA = 0;

  function sortRange(p, r, depth) {
    const id = ++callNo;
    const myRow = depth === 0 ? rowA : depth === 1 ? rowH : rowLf;
    const act = { row: myRow, a: p - 1, b: r - 1 };
    V.p = p; V.r = r; delete V.q; delete V.k; delete V.i; delete V.j;
    const tomt = p >= r;
    snap({
      line: "1", act, eq: `${K(id)}${c("p", "p")} ≥ ${c("r", "r")}?`,
      cond: `${c("p", p)} ≥ ${c("r", r)}? ${tomt ? "Ja" : "Nei"}`,
      txt: tomt ? "Segmentet har ett tall, så det er allerede sortert." : `Segmentet ${c("A", "A")}[${c("p", p)}…${c("r", r)}] har ${r - p + 1} tall, så vi deler det.`,
      nxt: tomt ? [{ n: "2", c: "ja", tag: "sant → return" }] : [{ n: "3", c: "nei", tag: "usant → del i to" }]
    });
    if (tomt) {
      snap({ line: "2", act, eq: `${K(id)}return`, txt: "Ett tall står allerede der det skal være. Vi gjør ingenting." });
      return;
    }
    const q = Math.floor((p + r) / 2);
    if (depth === 0) {
      rows.push({ kind: "H", cells: baseCells(), sent: [], labels: [], frames: [{ a: 0, b: 1, kind: "seg" }, { a: 2, b: 3, kind: "seg" }] });
      rowH = rows.length - 1;
    }
    if (depth === 1 && rowLf < 0) {
      rows.push({ kind: "Lf", cells: baseCells(), sent: [], labels: [], frames: [0, 1, 2, 3].map(k => ({ a: k, b: k, kind: "seg" })) });
      rowLf = rows.length - 1;
    }
    V.q = q;
    snap({
      line: "3", act, eq: `${K(id)}${c("q", "q")} = ⌊(${c("p", "p")} + ${c("r", "r")})/2⌋`,
      txt: `= ⌊(${c("p", p)} + ${c("r", r)})/2⌋ = ${c("q", q)}. Venstre del er ${c("A", "A")}[${c("p", p)}…${c("q", q)}], og høyre del er ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}].`
    });
    snap({ line: "4", act, eq: `${K(id)}MERGE-SORT(A, ${c("p", "p")}, ${c("q", "q")})`, txt: `Vi sorterer venstre del ${c("A", "A")}[${c("p", p)}…${c("q", q)}] først.` });
    sortRange(p, q, depth + 1);
    V.p = p; V.r = r; V.q = q; delete V.k; delete V.i; delete V.j;
    snap({ line: "5", act, eq: `${K(id)}MERGE-SORT(A, ${c("q", "q")} + 1, ${c("r", "r")})`, txt: `Nå sorterer vi høyre del ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}] på samme måte.` });
    sortRange(q + 1, r, depth + 1);
    V.p = p; V.r = r; V.q = q; delete V.k; delete V.i; delete V.j;
    snap({ line: "6", act: { row: rowH, a: p - 1, b: r - 1 }, eq: `${K(id)}MERGE(A, ${c("p", "p")}, ${c("q", "q")}, ${c("r", "r")})`, txt: "Begge halvdelene er sortert. Nå flettes de sammen." });
    mergeRange(p, q, r, id);
  }

  function mergeRange(p, q, r, id) {
    const size = r - p + 1, key = String(size);
    const lenL = q - p + 1, lenR = r - q;
    const Lv = arrVals.slice(p - 1, q), Rv = arrVals.slice(q, r);
    if (!bands[key]) {
      rows.push({ kind: "LR", cells: cellsEmpty(), sent: [], labels: [], frames: [] });
      const LRi = rows.length - 1;
      rows.push({ kind: "T", cells: Array.from({ length: n }, (_, k) => ({ v: null, st: "e", idx: String(k + 1) })), sent: [], labels: [], frames: [] });
      bands[key] = { LR: LRi, T: rows.length - 1 };
    }
    const B = bands[key], LR = rows[B.LR], Tr = rows[B.T];
    const srcRow = size === 2 ? rowLf : bands["2"].T;   // kildeelementene: leaves for små fletting, halvdelene for den store
    const Lc = p - 1, Rc = q;
    const sentL = { v: "∞", st: "inf", after: Lc + lenL - 1, side: "L" };
    const sentR = { v: "∞", st: "inf", after: Rc + lenR - 1, side: "R" };
    Lv.forEach((v, t) => { LR.cells[Lc + t] = { v, st: "b", idx: String(t + 1) }; });
    Rv.forEach((v, t) => { LR.cells[Rc + t] = { v, st: "b", idx: String(t + 1) }; });
    LR.sent.push(sentL, sentR);
    LR.labels.push({ col: Lc, letter: "L", color: VAR3.L }, { col: Rc, letter: "R", color: VAR3.R });
    LR.frames.push({ a: Lc, b: Lc + lenL - 1, kind: "L" }, { a: Rc, b: Rc + lenR - 1, kind: "R" });
    Tr.frames.push({ a: p - 1, b: r - 1, kind: "T" });
    const actM = { row: rowH, a: p - 1, b: r - 1 };
    V.p = p; V.q = q; V.r = r; delete V.k; delete V.i; delete V.j;
    // Kopien får kildeelementets farge under kopieringen.
    const srcCells = [];
    for (let t = 0; t < lenL; t++) { const cell = rows[srcRow].cells[Lc + t]; if (cell) { srcCells.push([cell, cell.st]); cell.st = "srcL"; } }
    for (let t = 0; t < lenR; t++) { const cell = rows[srcRow].cells[Rc + t]; if (cell) { srcCells.push([cell, cell.st]); cell.st = "srcR"; } }
    snap({
      line: "M1", act: actM, eq: `${K(id)}${c("L", "L")} og ${c("R", "R")}: kopier av halvdelene`,
      txt: `${c("L", "L")} = ${boxes(Lv)} og ${c("R", "R")} = ${boxes(Rv)}. Vi skriver over A, så vi trenger kopiene. ∞ er vaktposten.`
    });
    srcCells.forEach(([cell, st]) => { cell.st = st; });
    let i = 0, j = 0;
    const lv = () => (i < lenL ? Lv[i] : Infinity);
    const rv = () => (j < lenR ? Rv[j] : Infinity);
    // Markeringen for i og j følger pekeren hele tiden, også på vaktposten.
    const ptrMark = (side, t) => {
      const len = side === "L" ? lenL : lenR, base = side === "L" ? Lc : Rc;
      const color = side === "L" ? VAR3.i : VAR3.j;
      const letter = side === "L" ? "i" : "j";
      if (t < len) return { row: B.LR, col: base + t, letter, color };
      return { row: B.LR, col: base + len - 1, sent: side, letter, color };
    };
    const cellFor = (side, t) => {
      if (side === "L") return t < lenL ? LR.cells[Lc + t] : sentL;
      return t < lenR ? LR.cells[Rc + t] : sentR;
    };
    const ptrs = () => [ptrMark("L", i), ptrMark("R", j)];
    for (let k = p; k <= r; k++) {
      const tk = k - 1;
      V.k = k; V.i = i + 1; V.j = j + 1;
      const kMark = { row: B.T, col: tk, letter: "k", color: VAR3.k };
      snap({
        line: "M2", act: actM, eq: `${K(id)}for ${c("k", "k")} = ${c("p", p)} to ${c("r", r)}`,
        txt: `${c("k", k)} er neste plass i ${c("A", "A")}. Den skal få det minste tallet som ikke er brukt.`,
        marks: [kMark, ...ptrs()]
      });
      const lval = lv(), rval = rv(), takeL = lval <= rval;
      cmp++;
      const cl = cellFor("L", i), cr = cellFor("R", j);
      const prevL = cl.st, prevR = cr.st;
      cl.st = "i"; cr.st = "j";
      snap({
        line: "M3", act: actM,
        eq: `${K(id)}${c("L", "L")}[${c("i", "i")}] ≤ ${c("R", "R")}[${c("j", "j")}]?`,
        txt: takeL
          ? `${c("bi", val(lval))} er ikke større enn ${c("oj", val(rval))}. Derfor er ${c("bi", val(lval))} minst, og vi tar den fra L.`
          : `${c("bi", val(lval))} er større enn ${c("oj", val(rval))}. Derfor er ${c("oj", val(rval))} minst, og vi tar den fra R.`,
        cond: `${c("bi", val(lval))} ≤ ${c("oj", val(rval))}? ${takeL ? "Ja" : "Nei"}`,
        nxt: takeL ? [{ n: "M4", c: "ja", tag: "sant → ta fra L" }] : [{ n: "M6", c: "nei", tag: "usant → ta fra R" }],
        marks: [kMark, ...ptrs()]
      });
      cl.st = prevL; cr.st = prevR;
      if (takeL) {
        const old = i;
        const srcCell = LR.cells[Lc + i];
        Tr.cells[tk] = { v: lval, st: "g", idx: String(k) };
        arrVals[tk] = lval;
        i++; mov++;
        snap({
          line: "M4", act: actM, eq: `${K(id)}${c("A", "A")}[${c("k", "k")}] = ${c("L", "L")}[${c("i", "i")}]`,
          txt: `${c("A", "A")}[${c("k", k)}] = ${c("L", "L")}[${c("i", old + 1)}] = ${c("g", val(lval))}. Pilen viser hvor tallet kommer fra.`,
          marks: [kMark, ...ptrs()], arrow: { from: { row: B.LR, col: Lc + old, side: "L" }, to: { row: B.T, col: tk }, color: VAR3.i }
        });
        V.i = i + 1;
        snap({
          line: "M5", act: actM, eq: `${K(id)}${c("i", "i")} = ${c("i", "i")} + 1`,
          txt: `${c("i", old + 1)} + 1 = ${c("i", i + 1)}. Neste tall i ${c("L", "L")} er nå først.`, marks: [kMark, ...ptrs()]
        });
      } else {
        const old = j;
        Tr.cells[tk] = { v: rval, st: "g", idx: String(k) };
        arrVals[tk] = rval;
        j++; mov++;
        snap({
          line: "M6", act: actM, eq: `${K(id)}${c("A", "A")}[${c("k", "k")}] = ${c("R", "R")}[${c("j", "j")}]`,
          txt: `${c("A", "A")}[${c("k", k)}] = ${c("R", "R")}[${c("j", old + 1)}] = ${c("g", val(rval))}. Pilen viser hvor tallet kommer fra.`,
          marks: [kMark, ...ptrs()], arrow: { from: { row: B.LR, col: Rc + old, side: "R" }, to: { row: B.T, col: tk }, color: VAR3.j }
        });
        V.j = j + 1;
        snap({
          line: "M7", act: actM, eq: `${K(id)}${c("j", "j")} = ${c("j", "j")} + 1`,
          txt: `${c("j", old + 1)} + 1 = ${c("j", j + 1)}. Neste tall i ${c("R", "R")} er nå først.`, marks: [kMark, ...ptrs()]
        });
      }
    }
    // Segmentet er ferdig: elementene blir svarte i en grønn gruppe.
    for (let k = p - 1; k < r; k++) Tr.cells[k] = Object.assign({}, Tr.cells[k], { st: "b" });
    Tr.frames = Tr.frames.map(f => (f.kind === "T" && f.a === p - 1 && f.b === r - 1 ? Object.assign({}, f, { kind: "done" }) : f));
    delete V.k; delete V.i; delete V.j;
    snap({
      line: null, act: { row: B.T, a: p - 1, b: r - 1 }, eq: `${K(id)}${c("A", "A")}[${c("p", p)}…${c("r", r)}] er sortert`,
      txt: "Hele segmentet står nå i A. Vi går tilbake og fletter det med det neste segmentet."
    });
  }

  sortRange(1, n, 0);
  delete V.p; delete V.q; delete V.r;
  snap({ line: null, act: null, eq: "Hele tabellen er sortert", txt: `${c("A", "A")} = ${arrVals.map(v => c("g", v)).join(", ")}. Det flettede resultatet er sentrert nederst.` });
  return out;
}
export const MS_STEPS = msRun();

// Tegning: sentrert rekursjonstre. Kolonnene fordeler seg over hele bredden, og målt bredde gir riktig skala.
function MsFigure({ st }) {
  const ref = React.useRef(null);
  const [W, setW] = React.useState(440);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const upd = () => setW(Math.max(300, Math.round(el.clientWidth)));
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const n = MS_A.length, PAD = 30;
  const colW = (W - 2 * PAD) / n;
  const x = c => PAD + (c + 0.5) * colW;
  const rows = st.rows || [];
  const H = rows.length * MS_ROW + 4;
  const top = r => r * MS_ROW;
  const pq = (st.vars || []).reduce((o, [name, v, col]) => (["p", "q", "r"].includes(name) ? Object.assign(o, { [name]: { v, col } }) : o), {});
  const tagsAct = [];
  if (st.act) {
    const byCol = {};
    const add = (cx, name, color) => { if (cx < 0 || cx >= n) return; (byCol[cx] = byCol[cx] || []).push([name, color]); };
    if (pq.p) add(pq.p.v - 1, "p", pq.p.col);
    if (pq.q) add(pq.q.v - 1, "q", pq.q.col);
    if (pq.r) add(pq.r.v - 1, "r", pq.r.col);
    Object.keys(byCol).forEach(k => tagsAct.push({ cx: Number(k), items: byCol[k] }));
  }
  const srcX = (s) => (s.sent ? x(s.col) + 28 + 20 : x(s.col));
  const cellX = (ci) => x(ci);
  const arrows = [];
  if (st.arrow) {
    const a = st.arrow;
    const x1 = x(a.from.col), y1 = top(a.from.row) + 58;
    const x2 = x(a.to.col), y2 = top(a.to.row) + 16;
    arrows.push({ d: `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`, color: a.color });
  }
  return (
    <div ref={ref} style={{ position: "relative", width: "100%", height: H }} aria-label="Fletting og deling av tabellen A">
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
        <defs>
          {arrows.map((ap, k) => (
            <marker key={k} id={"msarr" + k} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={ap.color} />
            </marker>
          ))}
        </defs>
        {arrows.map((ap, k) => <path key={k} d={ap.d} fill="none" stroke={ap.color} strokeWidth="2.5" markerEnd={"url(#msarr" + k + ")"} />)}
      </svg>
      {rows.map((row, ri) => {
        const t0 = top(ri);
        const isAct = st.act && st.act.row === ri;
        const marks = (st.marks || []).filter(m => m.row === ri);
        return (
          <div key={ri} style={{ position: "absolute", left: 0, top: t0, width: W, height: MS_ROW }}>
            {row.frames.map((f, fi) => {
              const active = isAct && f.kind === "seg" && f.a >= st.act.a && f.b <= st.act.b;
              let border;
              if (f.kind === "L") border = "2px solid " + VAR3.L;
              else if (f.kind === "R") border = "2px solid " + VAR3.R;
              else if (f.kind === "done") border = "3px solid #15803d";
              else if (active) border = "3px solid var(--fg)";
              else border = "2px dashed #64748b";
              return (
                <div key={"f" + fi} style={{ position: "absolute", left: x(f.a) - 30, top: 10, width: x(f.b) - x(f.a) + 60, height: 54, boxSizing: "border-box", border, borderRadius: 12, pointerEvents: "none" }} />
              );
            })}
            {row.cells.map((cell, ci) => {
              if (!cell) return null;
              const sty = Object.assign({}, MS_STYLE[cell.st] || MS_STYLE.b);
              return (
                <React.Fragment key={"c" + ci}>
                  {cell.idx && <div style={{ position: "absolute", left: x(ci) - 20, width: 40, top: 0, textAlign: "center", fontSize: 12, fontWeight: 800, color: "var(--muted)" }}>{cell.idx}</div>}
                  <div style={Object.assign({ position: "absolute", left: x(ci) - 20, top: 18, width: 40, height: 40, boxSizing: "border-box", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 }, sty)}>{cell.v === null ? "" : cell.v}</div>
                </React.Fragment>
              );
            })}
            {row.sent.map((s, si) => {
              const sty = Object.assign({}, MS_STYLE[s.st] || MS_STYLE.inf);
              return <div key={"s" + si} style={Object.assign({ position: "absolute", left: x(s.after) + 28, top: 18, width: 40, height: 40, boxSizing: "border-box", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 }, sty)}>∞</div>;
            })}
            {row.labels.map((lb, li) => (
              <div key={"l" + li} style={{ position: "absolute", left: x(lb.col) - 44, top: 28, width: 16, textAlign: "center", fontSize: 16, fontWeight: 900, color: lb.color }}>{lb.letter}</div>
            ))}
            {marks.map((m, mi) => {
              const cx = m.sent ? x(m.col) + 28 + 20 : x(m.col);
              return (
                <React.Fragment key={"m" + mi}>
                  <div style={{ position: "absolute", left: cx - 24, top: 14, width: 48, height: 48, boxSizing: "border-box", border: "2px dashed " + m.color, borderRadius: 10, pointerEvents: "none" }} />
                  <div style={{ position: "absolute", left: cx - 20, width: 40, top: 64, textAlign: "center", fontSize: 14, fontWeight: 900, color: m.color, lineHeight: 1 }}>{m.letter}</div>
                </React.Fragment>
              );
            })}
            {isAct && tagsAct.map((t, ti) => (
              <div key={"t" + ti} style={{ position: "absolute", left: x(t.cx) - 20, width: 40, top: 64, textAlign: "center", fontSize: 14, fontWeight: 900, lineHeight: 1 }}>
                {t.items.map(([name, color], k) => <span key={k} style={{ color, marginLeft: k ? 3 : 0 }}>{name}</span>)}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function SimMerge() {
  return (
    <SimFrame
      steps={MS_STEPS}
      codeLines={MS_CODE}
      pseudoMaxH={250}
      inlineVars
      renderFigure={st => <MsFigure st={st} />}
    />
  );
}
