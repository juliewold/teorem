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
// Figuren er en vertikal utvikling: hver rad er ett nivå i rekursjonstreet, eller én fase i flettingen.
// Tidligere rader blir stående. L- og R-kopiene ligger rett under delarrayet de kommer fra,
// og målsegmentet i A vises med alle plassene (tomme plasser er stiplede) før de fylles.
// Farger: i er blå, j er oransje, k er fuchsia, p/q/r har egne farger, L er cyan og R er rød.
export const MS_COL = 68;       // avstand mellom plassene (px). 5 plasser får plass også på mobil.
const MS_ROW = 78;              // høyde per rad (px)
const MS_HEAD = 22;             // plass til kallnavnet øverst
const MS_OFF = 14;              // avstand fra kolonnens venstre kant til elementboksen
const MS_SLATE = "#64748b";

export function msRun() {
  const A0 = MS_A.slice();
  const n = A0.length, W = n + 1;   // én ekstra kolonne for vaktposten ∞
  const rows = [], out = [];
  const arrVals = A0.slice();       // gjeldende innhold i A (det som er skrevet så langt)
  const bands = {};                 // størrelse → rader for L, R og målsegmentet T
  const V = {};
  let callNo = 0, cmp = 0, mov = 0;
  let rowA = -1, rowH = -1, rowLf = -1;
  const cellsEmpty = () => Array(W).fill(null);
  const baseCells = () => A0.map((v, k) => ({ v, st: "b", idx: String(k + 1) })).concat([null]);
  const vlist = () => ["p", "q", "r", "k", "i", "j"].filter(k => V[k] !== undefined).map(k => [k, V[k], VAR3[k]]);
  const snap = o => {
    out.push(Object.assign({
      rows: JSON.parse(JSON.stringify(rows)), act: null, marks: [], arrow: null, call: null, line: null,
      eq: "", txt: "", cond: "", nxt: [], vars: vlist(), counters: [["Sammenligninger", cmp], ["Flytt", mov]]
    }, o));
  };
  const val = x => (x === Infinity ? "∞" : String(x));
  const boxes = (vals, role) => vals.map(v => c(role || "b", v)).join(", ");

  // Startraden: hele tabellen A
  rows.push({ kind: "A", cells: baseCells(), frames: [{ a: 0, b: n - 1, kind: "seg" }] });
  rowA = 0;

  function sortRange(p, r, depth) {
    const id = ++callNo;
    const myRow = depth === 0 ? rowA : depth === 1 ? rowH : rowLf;
    const act = { row: myRow, a: p - 1, b: r - 1 };
    const call = `Kall ${id}: MERGE-SORT(A, ${p}, ${r})`;
    V.p = p; V.r = r; delete V.q; delete V.k; delete V.i; delete V.j;
    const tomt = p >= r;
    snap({
      line: "1", act, call, eq: `${c("p", "p")} ≥ ${c("r", "r")}?`,
      cond: `${c("p", p)} ≥ ${c("r", r)}? ${tomt ? "Ja" : "Nei"}`,
      txt: tomt ? "Segmentet har ett tall, så det er allerede sortert." : `Segmentet ${c("A", "A")}[${c("p", p)}…${c("r", r)}] har ${r - p + 1} tall, så vi deler det.`,
      nxt: tomt ? [{ n: "2", c: "ja", tag: "sant → return" }] : [{ n: "3", c: "nei", tag: "usant → del i to" }]
    });
    if (tomt) {
      snap({ line: "2", act, call, eq: "return", txt: "Ett tall står allerede der det skal være. Vi gjør ingenting." });
      return;
    }
    const q = Math.floor((p + r) / 2);
    // Nivåene i treet legges til første gang de trengs, med alle tallene i A.
    if (depth === 0) { rows.push({ kind: "H", cells: baseCells(), frames: [{ a: 0, b: 1, kind: "seg" }, { a: 2, b: 3, kind: "seg" }] }); rowH = rows.length - 1; }
    if (depth === 1 && rowLf < 0) { rows.push({ kind: "Lf", cells: baseCells(), frames: [0, 1, 2, 3].map(k => ({ a: k, b: k, kind: "seg" })) }); rowLf = rows.length - 1; }
    V.q = q;
    snap({
      line: "3", act, call, eq: `${c("q", "q")} = ⌊(${c("p", "p")} + ${c("r", "r")})/2⌋`,
      txt: `= ⌊(${c("p", p)} + ${c("r", r)})/2⌋ = ${c("q", q)}. Venstre del er ${c("A", "A")}[${c("p", p)}…${c("q", q)}], og høyre del er ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}].`
    });
    snap({ line: "4", act, call, eq: `MERGE-SORT(A, ${c("p", "p")}, ${c("q", "q")})`, txt: `Vi sorterer venstre del ${c("A", "A")}[${c("p", p)}…${c("q", q)}] først.` });
    sortRange(p, q, depth + 1);
    V.p = p; V.r = r; V.q = q; delete V.k; delete V.i; delete V.j;
    snap({ line: "5", act, call, eq: `MERGE-SORT(A, ${c("q", "q")} + 1, ${c("r", "r")})`, txt: `Nå sorterer vi høyre del ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}] på samme måte.` });
    sortRange(q + 1, r, depth + 1);
    V.p = p; V.r = r; V.q = q; delete V.k; delete V.i; delete V.j;
    snap({ line: "6", act: { row: rowH, a: p - 1, b: r - 1 }, call, eq: `MERGE(A, ${c("p", "p")}, ${c("q", "q")}, ${c("r", "r")})`, txt: "Begge halvdelene er sortert. Nå flettes de sammen." });
    mergeRange(p, q, r, call);
  }

  function mergeRange(p, q, r, call) {
    const size = r - p + 1, key = String(size);
    const lenL = q - p + 1, lenR = r - q;
    const Lv = arrVals.slice(p - 1, q), Rv = arrVals.slice(q, r);
    if (!bands[key]) {
      rows.push({ kind: "L", cells: cellsEmpty(), frames: [] }); const Li = rows.length - 1;
      rows.push({ kind: "R", cells: cellsEmpty(), frames: [] }); const Ri = rows.length - 1;
      rows.push({ kind: "T", cells: Array.from({ length: W }, (_, k) => (k < n ? { v: null, st: "e", idx: String(k + 1) } : null)), frames: [] });
      bands[key] = { L: Li, R: Ri, T: rows.length - 1 };
    }
    const B = bands[key], Lr = rows[B.L], Rr = rows[B.R], Tr = rows[B.T];
    const Lc = p - 1, Rc = q;      // første kolonne for L-kopien og R-kopien
    Lv.forEach((v, t) => { Lr.cells[Lc + t] = { v, st: "b", idx: String(t + 1) }; });
    Lr.cells[Lc + lenL] = { v: "∞", st: "inf", idx: "" };
    Lr.frames.push({ a: Lc, b: Lc + lenL - 1, kind: "L" });
    Rv.forEach((v, t) => { Rr.cells[Rc + t] = { v, st: "b", idx: String(t + 1) }; });
    Rr.cells[Rc + lenR] = { v: "∞", st: "inf", idx: "" };
    Rr.frames.push({ a: Rc, b: Rc + lenR - 1, kind: "R" });
    Tr.frames.push({ a: p - 1, b: r - 1, kind: "T" });
    const actM = { row: rowH, a: p - 1, b: r - 1 };
    V.p = p; V.q = q; V.r = r; delete V.k; delete V.i; delete V.j;
    snap({
      line: "M1", act: actM, call, eq: `${c("L", "L")} og ${c("R", "R")}: kopier av halvdelene`,
      txt: `${c("L", "L")} = ${boxes(Lv)}, ${c("b", "∞")} og ${c("R", "R")} = ${boxes(Rv)}, ${c("b", "∞")}. Vi skriver over A, så vi trenger kopiene. ∞ er vaktposten.`
    });
    let i = 0, j = 0;
    const lv = () => (i < lenL ? Lv[i] : Infinity);
    const rv = () => (j < lenR ? Rv[j] : Infinity);
    // i og j vises hele tiden de er relevante, også i skrive- og økesteg.
    const ptrMarks = () => [{ row: B.L, col: Lc + i, letter: "i", color: VAR3.i }, { row: B.R, col: Rc + j, letter: "j", color: VAR3.j }];
    for (let k = p; k <= r; k++) {
      const tk = k - 1;
      V.k = k; V.i = i + 1; V.j = j + 1;
      const kMark = { row: B.T, col: tk, letter: "k", color: VAR3.k };
      snap({
        line: "M2", act: actM, call, eq: `for ${c("k", "k")} = ${c("p", p)} to ${c("r", r)}`,
        txt: `${c("k", k)} er neste plass i ${c("A", "A")}. Den skal få det minste tallet som ikke er brukt.`,
        marks: [kMark, ...ptrMarks()]
      });
      const lval = lv(), rval = rv(), takeL = lval <= rval;
      cmp++;
      const lcol = Lc + i, rcol = Rc + j;
      const prevL = Lr.cells[lcol].st, prevR = Rr.cells[rcol].st;
      Lr.cells[lcol].st = "i"; Rr.cells[rcol].st = "j";
      const iMark = { row: B.L, col: lcol, letter: "i", color: VAR3.i };
      const jMark = { row: B.R, col: rcol, letter: "j", color: VAR3.j };
      snap({
        line: "M3", act: actM, call,
        eq: `${c("L", "L")}[${c("i", "i")}] ≤ ${c("R", "R")}[${c("j", "j")}]?`,
        txt: takeL
          ? `${c("bi", val(lval))} er ikke større enn ${c("oj", val(rval))}. Derfor er ${c("bi", val(lval))} minst, og vi tar den fra L.`
          : `${c("bi", val(lval))} er større enn ${c("oj", val(rval))}. Derfor er ${c("oj", val(rval))} minst, og vi tar den fra R.`,
        cond: `${c("bi", val(lval))} ≤ ${c("oj", val(rval))}? ${takeL ? "Ja" : "Nei"}`,
        nxt: takeL ? [{ n: "M4", c: "ja", tag: "sant → ta fra L" }] : [{ n: "M6", c: "nei", tag: "usant → ta fra R" }],
        marks: [iMark, jMark, kMark]
      });
      Lr.cells[lcol].st = prevL; Rr.cells[rcol].st = prevR;
      if (takeL) {
        const old = i;
        Tr.cells[tk] = { v: lval, st: "g", idx: String(k) };
        arrVals[tk] = lval;
        i++; mov++;
        snap({
          line: "M4", act: actM, call, eq: `${c("A", "A")}[${c("k", "k")}] = ${c("L", "L")}[${c("i", "i")}]`,
          txt: `${c("A", "A")}[${c("k", k)}] = ${c("L", "L")}[${c("i", old + 1)}] = ${c("g", val(lval))}. Pilen viser hvor tallet kommer fra.`,
          marks: [kMark, ...ptrMarks()], arrow: { from: { row: B.L, col: lcol }, to: { row: B.T, col: tk }, color: VAR3.i }
        });
        V.i = i + 1;
        snap({
          line: "M5", act: actM, call, eq: `${c("i", "i")} = ${c("i", "i")} + 1`,
          txt: `${c("i", old + 1)} + 1 = ${c("i", i + 1)}. Neste tall i ${c("L", "L")} er nå først.`, marks: [kMark, ...ptrMarks()]
        });
      } else {
        const old = j;
        Tr.cells[tk] = { v: rval, st: "g", idx: String(k) };
        arrVals[tk] = rval;
        j++; mov++;
        snap({
          line: "M6", act: actM, call, eq: `${c("A", "A")}[${c("k", "k")}] = ${c("R", "R")}[${c("j", "j")}]`,
          txt: `${c("A", "A")}[${c("k", k)}] = ${c("R", "R")}[${c("j", old + 1)}] = ${c("g", val(rval))}. Pilen viser hvor tallet kommer fra.`,
          marks: [kMark, ...ptrMarks()], arrow: { from: { row: B.R, col: rcol }, to: { row: B.T, col: tk }, color: VAR3.j }
        });
        V.j = j + 1;
        snap({
          line: "M7", act: actM, call, eq: `${c("j", "j")} = ${c("j", "j")} + 1`,
          txt: `${c("j", old + 1)} + 1 = ${c("j", j + 1)}. Neste tall i ${c("R", "R")} er nå først.`, marks: [kMark, ...ptrMarks()]
        });
      }
    }
    delete V.k; delete V.i; delete V.j;
    snap({
      line: null, act: { row: B.T, a: p - 1, b: r - 1 }, call,
      eq: `${c("A", "A")}[${c("p", p)}…${c("r", r)}] er sortert`,
      txt: "Hele segmentet er skrevet inn i A. Vi går tilbake og fletter det med det neste segmentet."
    });
  }

  sortRange(1, n, 0);
  delete V.p; delete V.q; delete V.r;
  snap({
    line: null, act: null, call: null, eq: "Hele tabellen er sortert",
    txt: `${c("A", "A")} = ${arrVals.map(v => c("g", v)).join(", ")}.`
  });
  return out;
}
export const MS_STEPS = msRun();

// Tegning: rader med elementbokser, indekser over boksene, segmentrammer, i/j/k-markeringer og pekere.
function MsFigure({ st }) {
  const rows = st.rows || [];
  const W = (MS_A.length + 1) * MS_COL;
  const H = MS_HEAD + rows.length * MS_ROW + 4;
  const rowTop = r => MS_HEAD + r * MS_ROW;
  const boxStyle = s => {
    const base = { position: "absolute", top: 16, width: 40, height: 40, boxSizing: "border-box", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 };
    if (s === "i") return Object.assign({}, base, { border: "2px solid " + VAR3.i, background: "#dbeafe", color: VAR3.i });
    if (s === "j") return Object.assign({}, base, { border: "2px solid " + VAR3.j, background: BOX_ORANGE_BG, color: VAR3.j });
    if (s === "g") return Object.assign({}, base, { border: "2px solid " + BOX_GREEN, background: BOX_GREEN_BG, color: "var(--fg)" });
    if (s === "e") return Object.assign({}, base, { border: "2px dashed #94a3b8", background: "transparent", color: "var(--fg)" });
    if (s === "inf") return Object.assign({}, base, { border: "2px dashed #94a3b8", background: "transparent", color: "#94a3b8" });
    return Object.assign({}, base, { border: "2px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" });
  };
  // Pekere (p, q, r) under den aktive raden. Flere pekere i samme kolonne skrives sammen.
  const pq = (st.vars || []).reduce((o, [name, v, col]) => (["p", "q", "r"].includes(name) ? Object.assign(o, { [name]: { v, col } }) : o), {});
  const tagsAct = [];
  if (st.act) {
    const byCol = {};
    const add = (col, name, color) => { if (col < 0 || col >= W) return; (byCol[col] = byCol[col] || []).push([name, color]); };
    if (pq.p) add(pq.p.v - 1, "p", pq.p.col);
    if (pq.q) add(pq.q.v - 1, "q", pq.q.col);
    if (pq.r) add(pq.r.v - 1, "r", pq.r.col);
    Object.keys(byCol).forEach(k => tagsAct.push({ col: Number(k), items: byCol[k] }));
  }
  const arrowPaths = [];
  if (st.arrow) {
    const a = st.arrow;
    const x1 = a.from.col * MS_COL + MS_OFF + 20, y1 = rowTop(a.from.row) + 58;
    const x2 = a.to.col * MS_COL + MS_OFF + 20, y2 = rowTop(a.to.row) + 15;
    const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 16;
    arrowPaths.push({ d: `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`, color: a.color });
  }
  return (
    <div style={{ position: "relative", width: W, maxWidth: "100%", height: H }} aria-label="Fletting og deling av tabellen A">
      {st.call && <div style={{ position: "absolute", left: 0, top: 0, fontSize: 14, fontWeight: 800, color: "var(--fg)", whiteSpace: "nowrap" }}>{st.call}</div>}
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
        <defs>
          {arrowPaths.map((ap, k) => (
            <marker key={k} id={"msarr" + k} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={ap.color} />
            </marker>
          ))}
        </defs>
        {arrowPaths.map((ap, k) => <path key={k} d={ap.d} fill="none" stroke={ap.color} strokeWidth="2.5" markerEnd={"url(#msarr" + k + ")"} />)}
      </svg>
      {rows.map((row, ri) => {
        const top = rowTop(ri);
        const isAct = st.act && st.act.row === ri;
        const marks = (st.marks || []).filter(m => m.row === ri);
        return (
          <div key={ri} style={{ position: "absolute", left: 0, top, width: W, height: MS_ROW }}>
            {row.frames.map((f, fi) => {
              const active = isAct && st.act && f.kind === "seg" && f.a >= st.act.a && f.b <= st.act.b;
              const sameFrame = row.frames.length === 1 || true;
              const color = f.kind === "L" ? VAR3.L : f.kind === "R" ? VAR3.R : (active ? "var(--fg)" : MS_SLATE);
              const solid = f.kind === "L" || f.kind === "R" || active;
              return (
                <div key={"f" + fi} style={{ position: "absolute", left: f.a * MS_COL + 4, top: 12, width: (f.b - f.a + 1) * MS_COL - 8, height: 48, boxSizing: "border-box", border: (active ? 3 : 2) + "px " + (solid ? "solid" : "dashed") + " " + color, borderRadius: 10, pointerEvents: "none" }} />
              );
            })}
            {row.cells.map((cell, ci) => {
              if (!cell) return null;
              const mark = marks.find(m => m.col === ci);
              let s = cell.st;
              const label = cell.st === "e" ? "" : cell.v === null ? "" : String(cell.v);
              return (
                <React.Fragment key={"c" + ci}>
                  {cell.idx && <div style={{ position: "absolute", left: ci * MS_COL, width: MS_COL, top: 0, textAlign: "center", fontSize: 12, fontWeight: 800, color: "var(--muted)" }}>{cell.idx}</div>}
                  <div style={Object.assign(boxStyle(s), { left: ci * MS_COL + MS_OFF })}>{label}</div>
                  {mark && <div style={{ position: "absolute", left: ci * MS_COL + MS_OFF - 4, top: 12, width: 48, height: 48, boxSizing: "border-box", border: "2px dashed " + mark.color, borderRadius: 10, pointerEvents: "none" }} />}
                </React.Fragment>
              );
            })}
            {marks.map((m, mi) => (
              <div key={"m" + mi} style={{ position: "absolute", left: m.col * MS_COL, width: MS_COL, top: 62, textAlign: "center", fontSize: 14, fontWeight: 900, color: m.color, lineHeight: 1 }}>{m.letter}</div>
            ))}
            {isAct && tagsAct.map((t, ti) => (
              <div key={"t" + ti} style={{ position: "absolute", left: t.col * MS_COL, width: MS_COL, top: 62, textAlign: "center", fontSize: 14, fontWeight: 900, lineHeight: 1 }}>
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
