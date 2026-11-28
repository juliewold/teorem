// @ts-nocheck
// Simuleringer for forelesning 3: Bisect og Merge-Sort, i samme layout som Insertion-Sort (forelesning 1).
// Pseudokoden er hentet fra felles-simuleringer-clrs.tsx (BS_CODE og MS_CODE), som er lik lysarkene.
import * as React from "react";
import { BS_A, BS_V, BS_CODE, MS_CODE, MS_STEPS, MS_A } from "../shared/felles-simuleringer-clrs";
import { AlgoBoard, CL } from "../shared/felles-algoritmefigurer";
import { SimFrame, VAR3, BOX_ORANGE, BOX_ORANGE_BG, BOX_GREEN, BOX_GREEN_BG, rich3 } from "./lec3-layout";

// ---------- Binærsøk ----------
// Én runde per halvering. Linjene er BISECT i BS_CODE (linje 1–8). Ett steg per linje, og ett steg per forkastning.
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
      push({ line: "8", eq: "return nil", txt: `Segmentet er tomt. Vi har sjekket alle plasser, så v finnes ikke i A.` });
      return out;
    }
    push({
      line: "1", eq: "Er p ≤ r?",
      txt: `Segmentet er A[${p}…${r}]. Så lenge p ≤ r er det tall igjen å sjekke.`,
      cond: `${p} ≤ ${r}? Ja`, nxt: [{ n: "2", c: "ja", tag: "sant → finn midten" }]
    });
    q = Math.floor((p + r) / 2);
    push({
      line: "2", eq: `q = ⌊(p + r)/2⌋ = ${q}`,
      txt: `Midten er plass ${q}. Verdien der er [[o:${A[q - 1]}]].`
    });
    cmp++;
    cmpCell = q;
    const eq = v === A[q - 1];
    push({
      line: "3", eq: "Er midten lik v?",
      txt: eq ? `[[o:${A[q - 1]}]] er v. Vi har funnet v.` : `[[o:${A[q - 1]}]] er ikke v. Vi må lete videre.`,
      cond: `${v} == ${A[q - 1]}? ${eq ? "Ja" : "Nei"}`,
      nxt: eq ? [{ n: "4", c: "ja", tag: "sant → return q" }] : [{ n: "5", c: "nei", tag: "usant → sjekk mindre eller større" }]
    });
    if (eq) {
      found = q;
      push({ line: "4", eq: `return q = ${q}`, txt: `v står på plass ${q}.`, cond: "" });
      return out;
    }
    const lt = v < A[q - 1];
    push({
      line: "5", eq: "Er v mindre enn midten?",
      txt: lt ? `${v} er mindre enn ${A[q - 1]}. Hvis v finnes, er den til venstre for q.` : `${v} er ikke mindre enn ${A[q - 1]}. Hvis v finnes, er den til høyre for q.`,
      cond: `${v} < ${A[q - 1]}? ${lt ? "Ja" : "Nei"}`,
      nxt: lt ? [{ n: "6", c: "ja", tag: "sant → fjern høyre halvdel" }] : [{ n: "7", c: "nei", tag: "usant → søk til høyre" }]
    });
    if (lt) {
      const old = r;
      r = q - 1; q = null;
      push({ line: "6", eq: "Fjern høyre halvdel", txt: `Plassene ${r + 1}…${old} fjernes. Det er ${old - r} elementer som ikke kan være v.` });
    } else {
      const old = p;
      p = q + 1; q = null;
      push({ line: "7", eq: "Fjern venstre halvdel", txt: `Plassene ${old}…${p - 1} fjernes. Det er ${p - old} elementer som ikke kan være v.` });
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
  return (
    <SimFrame
      steps={steps}
      codeLines={BS_CODE}
      codeH={230}
      renderFigure={st => <BisectFig st={st} A={BS_A} />}
    />
  );
}

// ---------- Merge-Sort ----------
// Bruker de samme stegene som i felles-simuleringer-clrs.tsx (msRun4). Her er fargene og layouten
// lagt om etter Insertion-Sort: svarte bokser, oransje for tallene som sammenlignes, grønne for tallene som er skrevet.
const SVART = "var(--fg)";
function paintItem(it) {
  const c = it.c;
  if (c === CL.cmp || c === CL.mov) return Object.assign({}, it, { c: BOX_ORANGE, bg: BOX_ORANGE_BG });
  if (c === CL.out || c === CL.ok) return Object.assign({}, it, { c: BOX_GREEN, bg: BOX_GREEN_BG });
  return Object.assign({}, it, { c: SVART, bg: "var(--surface)" });
}
function paintArrow(a) {
  const c = a.c;
  if (c === CL.out || c === CL.grn) return Object.assign({}, a, { c: BOX_GREEN });
  if (c === CL.cmp || c === CL.mov) return Object.assign({}, a, { c: BOX_ORANGE });
  return Object.assign({}, a, { c: "#475569" });
}
function paintRing(rg) {
  if (rg.c === CL.cmp || rg.c === CL.mov) return Object.assign({}, rg, { c: BOX_ORANGE });
  return Object.assign({}, rg, { c: "#334155" });
}

function MsAux({ name, color, vals, ptr, ptrLabel }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "flex-end", flexWrap: "wrap", margin: "4px 0" }}>
      <b style={{ color, minWidth: 22 }}>{name}</b>
      {vals.map((v, k) => (
        <div key={k} style={{ textAlign: "center" }}>
          <div style={{ width: 32, height: 32, lineHeight: "26px", boxSizing: "border-box", borderRadius: 8, border: "2px solid var(--fg)", background: "var(--surface)", fontWeight: 800, color: "var(--fg)", opacity: v === "∞" ? 0.45 : 1 }}>{v}</div>
          <div style={{ fontSize: 12, fontWeight: 800, color, minHeight: 14 }}>{ptr === k ? ptrLabel : ""}</div>
        </div>
      ))}
    </div>
  );
}

function msVars(st) {
  const L = st.aux && st.aux[0], R = st.aux && st.aux[1];
  if (!L || !R) return [];
  return [["i", L.ptr + 1, VAR3.i], ["j", R.ptr + 1, VAR3.j]];
}

export function SimMerge() {
  const steps = React.useMemo(() => MS_STEPS.map(s => Object.assign({}, s, {
    eq: s.banner || "",
    txt: s.what || "",
    vars: msVars(s),
    counters: s.counters || [],
  })), []);
  return (
    <SimFrame
      steps={steps}
      codeLines={MS_CODE}
      codeH={300}
      renderFigure={st => (
        <div>
          <AlgoBoard h={410} items={(st.items || []).map(paintItem)} arrows={(st.arrows || []).map(paintArrow)} rings={(st.rings || []).map(paintRing)} />
          {st.aux && st.aux.map((x, k) => <MsAux key={k} {...x} color={x.name === "L" ? VAR3.L : VAR3.R} />)}
        </div>
      )}
    />
  );
}
