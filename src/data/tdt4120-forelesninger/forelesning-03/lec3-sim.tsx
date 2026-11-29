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
import { MacFrame } from "./lec3-mac";
import { SimBinary } from "./lec3-bsok";
import { SimMergeNew } from "./lec3-msort";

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
      txt: `= ⌊(${c("p", p)} + ${c("r", r)})/2⌋ = ⌊${p + r}/2⌋ = ${c("q", q)}. Verdien der er ${c("o", A[q - 1])}.`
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

const BS_CW = 66;   // avstand mellom plassene i figuren (px)
const BS_RH = 86;   // høyde per runde (px). Hver runde får en rad, og radene blir stående.
const BS_TOP = 18;  // plass til indeksene over figuren

// En runde starter der linje 1 testes. Raden for runden viser søkeområdet slik det er i starten av runden.
export function bsRounds(steps) {
  const out = [];
  steps.forEach((s, i) => {
    const R = out[out.length - 1];
    if (s.line === "1") out.push({ start: i, p: s.p, r: s.r, q: null, qIdx: -1, found: null, foundIdx: -1 });
    else if (s.line === "2" && R) { R.q = s.q; R.qIdx = i; }
    else if (s.line === "4" && R) { R.found = s.found; R.foundIdx = i; }
  });
  return out;
}

const BS_VARHELP = [
  ["p", "første indeks i søkeområdet", VAR3.p, "val"],
  ["r", "siste indeks i søkeområdet", VAR3.r, "val"],
  ["q", "midtindeksen, sammenlignes", VAR3.q, "val"],
  ["A[q]", "tallet på midten", VAR3.A, "val"],
  ["v", "tallet vi leter etter", VAR3.v, "val"],
  ["A", "den sorterte tabellen", VAR3.A, "none"]
];

// Én rad per runde. Raden viser søkeområdet i starten av runden. Forkastede plasser er svakt synlige.
// Høyden er fast fra første steg (alle runder er reservert på forhånd), så figuren ikke hopper.
function BisectFig({ st, cur, A, rounds }) {
  const n = A.length;
  const W = n * BS_CW;
  const started = rounds.filter(R => R.start <= cur).length;
  const H = BS_TOP + rounds.length * BS_RH;
  const boxX = k => k * BS_CW + 6;
  // Figuren skaleres ned på smale skjermer, så den ikke går utenfor kolonnen. På desktop er skaleringen 1.
  const wrap = React.useRef(null);
  const [S, setS] = React.useState(1);
  React.useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const avail = el.clientWidth;
      const s = avail > 0 ? Math.min(1.25, avail / W) : 1;
      setS(prev => (Math.abs(prev - s) > 0.001 ? s : prev));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [W]);
  return (
    <div ref={wrap} style={{ width: "100%" }}>
    <div style={{ position: "relative", width: W, height: H, margin: "6px 0", zoom: S }} aria-label="Søkeintervallet i tabellen A, én rad per runde">
      {A.map((_, k) => <div key={"ix" + k} style={{ position: "absolute", left: boxX(k), width: 52, top: 0, textAlign: "center", fontSize: 16, fontWeight: 800, color: "var(--muted)", borderRadius: 999, border: "2px solid var(--muted)", lineHeight: "20px", height: 20, boxSizing: "border-box" }}>{k + 1}</div>)}
      {rounds.map((R, m) => {
        const vis = m < started;
        const top = BS_TOP + m * BS_RH;
        const qShown = R.qIdx >= 0 && R.qIdx <= cur;
        const fnd = R.foundIdx >= 0 && R.foundIdx <= cur;
        const segL = (R.p - 1) * BS_CW + 2, segR = (R.r - 1) * BS_CW + 58;
        return (
          <React.Fragment key={"rd" + m}>
            <div style={{ position: "absolute", left: segL, width: segR - segL, top: top - 6, height: 64, boxSizing: "border-box", border: "1px solid var(--muted)", borderRadius: 10, opacity: vis ? 1 : 0 }} />
            {A.map((val, k) => {
              const idx = k + 1;
              const inR = idx >= R.p && idx <= R.r;
              const isF = fnd && R.q === idx;
              const isC = qShown && !fnd && R.q === idx;
              const col = isF ? BOX_GREEN : isC ? BOX_ORANGE : "var(--fg)";
              const bg = isF ? BOX_GREEN_BG : isC ? BOX_ORANGE_BG : "var(--surface)";
              return (
                <div key={"bx" + k} data-box="1" style={{ position: "absolute", left: boxX(k), top, width: 52, height: 52, boxSizing: "border-box", border: "2px solid " + col, borderRadius: 8, background: bg, color: col, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 20, opacity: !vis ? 0 : inR ? 1 : 0.3 }}>{val}</div>
              );
            })}
            {A.map((_, k) => {
              const idx = k + 1;
              const names = [];
              if (idx === R.p) names.push(["p", VAR3.p]);
              if (qShown && idx === R.q) names.push(["q", VAR3.q]);
              if (idx === R.r) names.push(["r", VAR3.r]);
              if (!vis || !names.length) return null;
              return (
                <div key={"tg" + k} style={{ position: "absolute", left: boxX(k), width: 52, top: top + 58, textAlign: "center", fontSize: 17, fontWeight: 900, lineHeight: 1 }}>
                  {names.map(([nm, col], j) => <span key={j} style={{ color: col, marginLeft: j ? 3 : 0 }}>{nm}</span>)}
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
    </div>
  );
}

export function SimBisect() {
  return <SimBinary />;
}

// ---------- Merge-Sort ----------
// Klassisk trestruktur (som i UCR og VisuAlgo): arrayet står samlet øverst, og hvert delarray deler seg
// diagonalt ned i to. Tallene i samme array ligger tett, og avstanden er mellom delarrayene.
// Fletting går diagonalt ned igjen, til det sorterte arrayet nederst. L og R vises i et eget arbeidsområde under treet.
// Farger: inaktive elementer er svarte. Aktivt L[i] er blått, aktivt R[j] er oransje. i og j er stiplede rammer,
// k er lilla stiplet ramme rundt målplassen, og kopien har kildefargen under kopieringen.
const MS_DW = 440;          // tegnebredde (px). Figuren skaleres ned hvis kolonnen er smalere.
const MS_SP = 44;           // avstand mellom midtpunktene i samme array (px)
const MS_ROW = 72;
const MS_D = Math.round(Math.log2(MS_A.length));          // høyde per nivå (px)
const MS_WS = (2 * MS_D + 1) * MS_ROW + 8;   // toppen av arbeidsområdet (under alle nivåene)
const msRowTop = r => r * MS_ROW;
const msSegCx = (d, b) => MS_DW * (b + 0.5) / Math.pow(2, d);
const MS_STYLE = {
  b: { border: "2px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" },
  e: { border: "2px dashed #94a3b8", background: "transparent", color: "#94a3b8" },
  g: { border: "3px solid " + BOX_GREEN, background: BOX_GREEN_BG, color: "var(--fg)" },
  srcL: { border: "3px dashed " + VAR3.L, background: "var(--surface)", color: "var(--fg)" },
  srcR: { border: "3px dashed " + VAR3.R, background: "var(--surface)", color: "var(--fg)" },
  i: { border: "3px solid " + VAR3.i, background: "#bfdbfe", color: "#1e40af" },
  j: { border: "3px solid " + VAR3.j, background: "#fed7aa", color: "#c2410c" },
  inf: { border: "2px dashed #94a3b8", background: "transparent", color: "#64748b" }
};

export function msRun() {
  const A0 = MS_A.slice(), n = A0.length;
  const D = MS_D;
  const out = [], nodes = {}, edges = [];
  let ws = null;
  const arrVals = A0.slice();
  const V = {};
  let callNo = 0, cmp = 0, mov = 0;
  const vlist = () => ["p", "q", "r", "k", "i", "j"].filter(k => V[k] !== undefined).map(k => [k, V[k], VAR3[k]])
    .concat(ws ? [["L", ws.L.cells.map(x => x.v).join(" "), VAR3.L], ["R", ws.R.cells.map(x => x.v).join(" "), VAR3.R]] : []);
  const snap = o => {
    out.push(Object.assign({
      nodes: JSON.parse(JSON.stringify(nodes)), edges: edges.map(e => Object.assign({}, e)),
      ws: ws ? JSON.parse(JSON.stringify(ws)) : null, act: null, arrow: null, kt: null, line: null,
      eq: "", txt: "", cond: "", nxt: [], vars: vlist(), counters: [["Sammenligninger", cmp], ["Flytt", mov]]
    }, o));
  };
  const K = id => `Kall ${id} · `;
  const val = x => (x === Infinity ? "∞" : String(x));
  const boxes = (vals, role) => vals.map(v => c(role || "b", v)).join(", ");
  // Segmentet (p, r) har nivå d (fra toppen) og posisjon b. Nivå 0 er hele tabellen, nivå D er enkeltelementene.
  const segOf = (p, r) => { const size = r - p + 1; return { d: Math.round(Math.log2(n / size)), b: (p - 1) / size, size }; };
  function mkNode(id, row, d, b, start, vals, st) {
    nodes[id] = { id, row, cx: msSegCx(d, b), start, len: vals.length, cells: vals.map(v => ({ v, st: st || "b" })), frame: null };
  }

  mkNode("d0b0", 0, 0, 0, 1, A0);

  // Deler segmentet (p, r) i to, og legger til de to halvdelene i treet (tegnet med de opprinnelige tallene).
  function ensureSplit(p, r) {
    const s = segOf(p, r);
    const q = Math.floor((p + r) / 2);
    const cL = segOf(p, q), cR = segOf(q + 1, r);
    const idP = `d${s.d}b${s.b}`, idL = `d${cL.d}b${cL.b}`, idR = `d${cR.d}b${cR.b}`;
    if (!nodes[idL]) mkNode(idL, cL.d, cL.d, cL.b, p, A0.slice(p - 1, q));
    if (!nodes[idR]) mkNode(idR, cR.d, cR.d, cR.b, q + 1, A0.slice(q, r));
    if (!edges.some(e => e.from === idP && e.to === idL)) edges.push({ from: idP, to: idL }, { from: idP, to: idR });
  }

  function sortRange(p, r) {
    const id = ++callNo;
    const { d, b } = segOf(p, r);
    const nid = `d${d}b${b}`;
    V.p = p; V.r = r; delete V.q; delete V.k; delete V.i; delete V.j;
    const tomt = p >= r;
    snap({
      line: "1", act: nid, eq: `${K(id)}${c("p", "p")} ≥ ${c("r", "r")}?`,
      cond: `${c("p", p)} ≥ ${c("r", r)}? ${tomt ? "Ja" : "Nei"}`,
      txt: tomt ? "Segmentet har ett tall, så det er allerede sortert." : `Segmentet ${c("A", "A")}[${c("p", p)}…${c("r", r)}] har ${r - p + 1} tall, så vi deler det.`,
      nxt: tomt ? [{ n: "2", c: "ja", tag: "sant → return" }] : [{ n: "3", c: "nei", tag: "usant → del i to" }]
    });
    if (tomt) {
      snap({ line: "2", act: nid, eq: `${K(id)}return`, txt: "Ett tall står allerede der det skal være. Vi gjør ingenting." });
      return;
    }
    const q = Math.floor((p + r) / 2);
    ensureSplit(p, r);
    V.q = q;
    snap({
      line: "3", act: nid, eq: `${K(id)}${c("q", "q")} = ⌊(${c("p", "p")} + ${c("r", "r")})/2⌋`,
      txt: `= ⌊(${c("p", p)} + ${c("r", r)})/2⌋ = ${c("q", q)}. Venstre del er ${c("A", "A")}[${c("p", p)}…${c("q", q)}], og høyre del er ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}].`
    });
    snap({ line: "4", act: nid, eq: `${K(id)}MERGE-SORT(A, ${c("p", "p")}, ${c("q", "q")})`, txt: `Vi sorterer venstre del ${c("A", "A")}[${c("p", p)}…${c("q", q)}] først.` });
    sortRange(p, q);
    V.p = p; V.r = r; V.q = q; delete V.k; delete V.i; delete V.j;
    snap({ line: "5", act: nid, eq: `${K(id)}MERGE-SORT(A, ${c("q", "q")} + 1, ${c("r", "r")})`, txt: `Nå sorterer vi høyre del ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}] på samme måte.` });
    sortRange(q + 1, r);
    V.p = p; V.r = r; V.q = q; delete V.k; delete V.i; delete V.j;
    snap({ line: "6", act: nid, eq: `${K(id)}MERGE(A, ${c("p", "p")}, ${c("q", "q")}, ${c("r", "r")})`, txt: "Begge halvdelene er sortert. Nå flettes de sammen i arbeidsområdet." });
    mergeRange(p, q, r, id);
  }

  function mergeRange(p, q, r, id) {
    const size = r - p + 1;
    const { d, b } = segOf(p, r);
    const tid = `m${d}b${b}`;
    const lenL = q - p + 1, lenR = r - q;
    const Lv = arrVals.slice(p - 1, q), Rv = arrVals.slice(q, r);
    const cL = segOf(p, q), cR = segOf(q + 1, r);
    // Kilden er enkeltelementet (nederst i treet) eller den sammenslåtte halvdelen over.
    const srcOf = cc => (cc.size === 1 ? `d${cc.d}b${cc.b}` : `m${cc.d}b${cc.b}`);
    const leftSrc = srcOf(cL), rightSrc = srcOf(cR);
    if (!nodes[tid]) {
      nodes[tid] = { id: tid, row: 2 * D - d, cx: msSegCx(d, b), start: p, len: size, cells: Array.from({ length: size }, () => ({ v: null, st: "e" })), frame: null };
      edges.push({ from: leftSrc, to: tid }, { from: rightSrc, to: tid });
    }
    const tgt = nodes[tid], srcL = nodes[leftSrc], srcR = nodes[rightSrc];
    // Kildeelementene får kildefargen under kopieringen.
    const prev = [];
    srcL.cells.forEach(cl => { prev.push([cl, cl.st]); cl.st = "srcL"; });
    srcR.cells.forEach(cl => { prev.push([cl, cl.st]); cl.st = "srcR"; });
    ws = { L: { cells: Lv.map(v => ({ v })), ptr: 0 }, R: { cells: Rv.map(v => ({ v })), ptr: 0 }, cmp: false };
    V.p = p; V.q = q; V.r = r; delete V.k; delete V.i; delete V.j;
    snap({
      line: "M1", act: tid, eq: `${K(id)}${c("L", "L")} og ${c("R", "R")}: kopier av halvdelene`,
      txt: `${c("L", "L")} = ${boxes(Lv)}, ∞ og ${c("R", "R")} = ${boxes(Rv)}, ∞. Vi skriver over ${c("A", "A")}, så vi trenger kopiene. ∞ er vaktposten.`
    });
    prev.forEach(([cl, st]) => { cl.st = st; });
    let i = 0, j = 0;
    for (let k = p; k <= r; k++) {
      const tk = k - p;
      const kt = { node: tid, idx: tk };
      V.k = k; V.i = i + 1; V.j = j + 1;
      ws.L.ptr = i; ws.R.ptr = j;
      snap({
        line: "M2", act: tid, kt, eq: `${K(id)}for ${c("k", "k")} = ${c("p", p)} to ${c("r", r)}`,
        txt: `${c("k", k)} er neste plass i ${c("A", "A")}. Den skal få det minste tallet som ikke er brukt.`
      });
      const lval = i < lenL ? Lv[i] : Infinity, rval = j < lenR ? Rv[j] : Infinity;
      const takeL = lval <= rval;
      cmp++;
      ws.cmp = true;
      snap({
        line: "M3", act: tid, kt, eq: `${K(id)}${c("L", "L")}[${c("i", "i")}] ≤ ${c("R", "R")}[${c("j", "j")}]?`,
        txt: takeL
          ? `${c("bi", val(lval))} er ikke større enn ${c("oj", val(rval))}. Derfor er ${c("bi", val(lval))} minst, og vi tar den fra L.`
          : `${c("bi", val(lval))} er større enn ${c("oj", val(rval))}. Derfor er ${c("oj", val(rval))} minst, og vi tar den fra R.`,
        cond: `${c("bi", val(lval))} ≤ ${c("oj", val(rval))}? ${takeL ? "Ja" : "Nei"}`,
        nxt: takeL ? [{ n: "M4", c: "ja", tag: "sant → ta fra L" }] : [{ n: "M6", c: "nei", tag: "usant → ta fra R" }]
      });
      ws.cmp = false;
      if (takeL) {
        const srcIdx = i;
        tgt.cells[tk] = { v: lval, st: "g" };
        arrVals[k - 1] = lval;
        i++; mov++;
        snap({
          line: "M4", act: tid, kt, eq: `${K(id)}${c("A", "A")}[${c("k", "k")}] = ${c("L", "L")}[${c("i", "i")}]`,
          txt: `${c("A", "A")}[${c("k", k)}] = ${c("L", "L")}[${c("i", srcIdx + 1)}] = ${c("g", val(lval))}. Pilen viser hvor tallet kommer fra.`,
          arrow: { from: { side: "L", idx: srcIdx }, to: { node: tid, idx: tk }, color: VAR3.i }
        });
        V.i = i + 1; ws.L.ptr = i;
        snap({ line: "M5", act: tid, kt, eq: `${K(id)}${c("i", "i")} = ${c("i", "i")} + 1`, txt: `${c("i", srcIdx + 1)} + 1 = ${c("i", i + 1)}. Neste tall i ${c("L", "L")} er nå først.` });
      } else {
        const srcIdx = j;
        tgt.cells[tk] = { v: rval, st: "g" };
        arrVals[k - 1] = rval;
        j++; mov++;
        snap({
          line: "M6", act: tid, kt, eq: `${K(id)}${c("A", "A")}[${c("k", "k")}] = ${c("R", "R")}[${c("j", "j")}]`,
          txt: `${c("A", "A")}[${c("k", k)}] = ${c("R", "R")}[${c("j", srcIdx + 1)}] = ${c("g", val(rval))}. Pilen viser hvor tallet kommer fra.`,
          arrow: { from: { side: "R", idx: srcIdx }, to: { node: tid, idx: tk }, color: VAR3.j }
        });
        V.j = j + 1; ws.R.ptr = j;
        snap({ line: "M7", act: tid, kt, eq: `${K(id)}${c("j", "j")} = ${c("j", "j")} + 1`, txt: `${c("j", srcIdx + 1)} + 1 = ${c("j", j + 1)}. Neste tall i ${c("R", "R")} er nå først.` });
      }
    }
    // Segmentet er ferdig: elementene blir svarte i en grønn gruppe, og arbeidsområdet tømmes.
    tgt.cells.forEach(cl => { cl.st = "b"; });
    tgt.frame = "done";
    ws = null;
    delete V.k; delete V.i; delete V.j;
    snap({
      line: null, act: null, eq: `${K(id)}${c("A", "A")}[${c("p", p)}…${c("r", r)}] er sortert`,
      txt: "Segmentet er ferdig sortert. Arbeidsområdet tømmes, og vi går tilbake til det neste nivået."
    });
  }

  sortRange(1, n);
  delete V.p; delete V.q; delete V.r;
  snap({ line: null, act: null, eq: "Hele tabellen er sortert", txt: `${c("A", "A")} = ${arrVals.map(v => c("b", v)).join(", ")}. Det sorterte arrayet står nederst.` });
  return out;
}
export const MS_STEPS = msRun();

// Tegning: klassisk trestruktur. Figuren skaleres ned hvis kolonnen er smalere enn tegnebredden.
function MsFigure({ st }) {
  const ref = React.useRef(null);
  const [S, setS] = React.useState(1);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const upd = () => setS(Math.min(1.3, Math.max(0.5, el.clientWidth / MS_DW)));
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const nodes = st.nodes || {}, edges = st.edges || [];
  const H = MS_WS + 100;
  const cellX = (node, idx) => node.cx + (idx - (node.len - 1) / 2) * MS_SP;
  const boxStyle = s => Object.assign({ position: "absolute", width: 40, height: 40, boxSizing: "border-box", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 }, MS_STYLE[s] || MS_STYLE.b);
  const act = st.act ? nodes[st.act] : null;
  const pq = (st.vars || []).reduce((o, [name, v, col]) => (["p", "q", "r"].includes(name) ? Object.assign(o, { [name]: { v, col } }) : o), {});
  const wsX = (side, idx) => (side === "L" ? 10 : 230) + idx * 40;
  const arrows = [];
  edges.forEach((e, k) => {
    const a = nodes[e.from], b = nodes[e.to];
    if (!a || !b) return;
    arrows.push({ x1: a.cx, y1: msRowTop(a.row) + 58, x2: b.cx, y2: msRowTop(b.row) + 12, color: "#64748b", key: "e" + k });
  });
  if (st.arrow) {
    const a = st.arrow, tn = nodes[a.to.node];
    if (tn) arrows.push({ x1: wsX(a.from.side, a.from.idx) + 20, y1: MS_WS + 14, x2: cellX(tn, a.to.idx), y2: msRowTop(tn.row) + 56, color: a.color, key: "w" });
  }
  return (
    <div ref={ref} style={{ position: "relative", width: "100%", height: H * S }} aria-label="Fletting og deling av tabellen A">
      <div style={{ position: "relative", width: MS_DW, height: H, zoom: S, margin: "0 auto" }}>
        <svg width={MS_DW} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="msarrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill="#64748b" />
            </marker>
            {["L", "R", "i", "j"].map(nm => (
              <marker key={nm} id={"msw" + nm} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" fill={nm === "L" ? VAR3.L : nm === "R" ? VAR3.R : nm === "i" ? VAR3.i : VAR3.j} />
              </marker>
            ))}
          </defs>
          {arrows.map(ar => {
            const my = (ar.y1 + ar.y2) / 2;
            const isW = ar.key === "w";
            const mk = isW ? "url(#msw" + (ar.color === VAR3.i ? "i" : "j") + ")" : "url(#msarrow)";
            return <path key={ar.key} d={`M ${ar.x1} ${ar.y1} C ${ar.x1} ${my}, ${ar.x2} ${my}, ${ar.x2} ${ar.y2}`} fill="none" stroke={isW ? ar.color : "#64748b"} strokeWidth={isW ? 2.5 : 1.8} markerEnd={mk} />;
          })}
        </svg>
        {Object.values(nodes).map(node => {
          const top = msRowTop(node.row) + 14;
          const left0 = cellX(node, 0) - 20, right0 = cellX(node, node.len - 1) + 20;
          const isActive = st.act === node.id;
          return (
            <React.Fragment key={node.id}>
              {node.frame === "done" && <div style={{ position: "absolute", left: left0 - 8, top: top - 8, width: right0 - left0 + 16, height: 56, boxSizing: "border-box", border: "3px solid #15803d", borderRadius: 12 }} />}
              {isActive && !st.kt && <div style={{ position: "absolute", left: left0 - 6, top: top - 6, width: right0 - left0 + 12, height: 52, boxSizing: "border-box", border: "2px solid var(--fg)", borderRadius: 10 }} />}
              {node.cells.map((cl, ci) => {
                const x = cellX(node, ci);
                return (
                  <React.Fragment key={ci}>
                    {node.cells.length > 0 && <div style={{ position: "absolute", left: x - 20, width: 40, top: top - 14, textAlign: "center", fontSize: 12, fontWeight: 800, color: "var(--muted)" }}>{node.start + ci}</div>}
                    <div style={Object.assign(boxStyle(cl.st), { left: x - 20, top })}>{cl.v === null ? "" : cl.v}</div>
                  </React.Fragment>
                );
              })}
              {isActive && (() => {
                // p, q og r samles per element, slik at to navn på samme element står ved siden av hverandre.
                const byIdx = {};
                ["p", "q", "r"].forEach(nm => {
                  if (!pq[nm]) return;
                  const idx = nm === "p" ? 0 : nm === "r" ? node.len - 1 : (pq.q.v - node.start);
                  if (idx < 0 || idx >= node.len) return;
                  (byIdx[idx] = byIdx[idx] || []).push([nm, pq[nm].col]);
                });
                return Object.keys(byIdx).map(ix => (
                  <div key={"pq" + ix} style={{ position: "absolute", left: cellX(node, Number(ix)) - 20, width: 40, top: msRowTop(node.row) + 60, textAlign: "center", fontSize: 14, fontWeight: 900, lineHeight: 1 }}>
                    {byIdx[ix].map(([nm, col], k) => <span key={k} style={{ color: col, marginLeft: k ? 2 : 0 }}>{nm}</span>)}
                  </div>
                ));
              })()}
              {st.kt && st.kt.node === node.id && (
                <React.Fragment>
                  <div style={{ position: "absolute", left: cellX(node, st.kt.idx) - 24, top: top - 4, width: 48, height: 48, boxSizing: "border-box", border: "2px dashed " + VAR3.k, borderRadius: 10 }} />
                  <div style={{ position: "absolute", left: cellX(node, st.kt.idx) - 20, width: 40, top: msRowTop(node.row) + 78, textAlign: "center", fontSize: 14, fontWeight: 900, color: VAR3.k, lineHeight: 1 }}>k</div>
                </React.Fragment>
              )}
            </React.Fragment>
          );
        })}
        <div style={{ position: "absolute", left: 0, top: MS_WS - 6, width: MS_DW, height: 1, background: "var(--line)" }} />
        {st.ws ? ["L", "R"].map(side => {
          const w = st.ws[side], x0 = side === "L" ? 60 : 260, col = side === "L" ? VAR3.L : VAR3.R;
          const ptrCol = side === "L" ? VAR3.i : VAR3.j;
          const len = w.cells.length;
          return (
            <React.Fragment key={side}>
              <div style={{ position: "absolute", left: x0 - 34, top: MS_WS + 22, fontSize: 18, fontWeight: 900, color: col }}>{side}</div>
              {w.cells.map((cl, t) => {
                const isCmp = st.ws.cmp && w.ptr === t;
                const sty = isCmp ? (side === "L" ? MS_STYLE.i : MS_STYLE.j) : MS_STYLE.b;
                return (
                  <React.Fragment key={t}>
                    <div style={{ position: "absolute", left: x0 + t * 40, width: 40, top: MS_WS - 2, textAlign: "center", fontSize: 12, fontWeight: 800, color: "var(--muted)" }}>{t + 1}</div>
                    <div style={Object.assign({}, boxStyle("b"), sty, { left: x0 + t * 40, top: MS_WS + 14 })}>{cl.v}</div>
                  </React.Fragment>
                );
              })}
              {(() => {
                const sentCmp = st.ws.cmp && w.ptr === len;
                const sty = sentCmp ? (side === "L" ? MS_STYLE.i : MS_STYLE.j) : MS_STYLE.inf;
                return <div style={Object.assign({}, boxStyle("inf"), sty, { left: x0 + len * 40, top: MS_WS + 14 })}>∞</div>;
              })()}
              {w.ptr <= len && (
                <React.Fragment>
                  <div style={{ position: "absolute", left: x0 + w.ptr * 40 - 4, top: MS_WS + 10, width: 48, height: 48, boxSizing: "border-box", border: "2px dashed " + ptrCol, borderRadius: 10 }} />
                  <div style={{ position: "absolute", left: x0 + w.ptr * 40, width: 40, top: MS_WS + 64, textAlign: "center", fontSize: 14, fontWeight: 900, color: ptrCol, lineHeight: 1 }}>{side === "L" ? "i" : "j"}</div>
                </React.Fragment>
              )}
            </React.Fragment>
          );
        }) : null}
      </div>
    </div>
  );
}

// Variablene med forklaring. Forklaringen vises alltid, også når variabelen ikke har en aktiv verdi.
const MS_VARHELP = [
  ["p", "første indeks i delarrayet", VAR3.p, "val"],
  ["q", "midtindeksen som deler arrayet i to", VAR3.q, "val"],
  ["r", "siste indeks i delarrayet", VAR3.r, "val"],
  ["L", "kopi av venstre halvdel", VAR3.L, "val"],
  ["R", "kopi av høyre halvdel", VAR3.R, "val"],
  ["i", "gjeldende indeks i L", VAR3.i, "val"],
  ["j", "gjeldende indeks i R", VAR3.j, "val"],
  ["k", "indeksen i A der neste element skrives", VAR3.k, "val"],
  ["A", "arrayet som sorteres", VAR3.A, "none"]
];
function msVarExtra(st) {
  const list = side => (st.ws ? st.ws[side].cells.map(cl => cl.v).join(", ") + ", ∞" : null);
  return { L: list("L"), R: list("R") };
}

export function SimMerge() {
  return <SimMergeNew />;
}
