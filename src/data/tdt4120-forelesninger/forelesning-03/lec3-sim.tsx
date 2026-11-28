// @ts-nocheck
// Simuleringer for forelesning 3: Bisect og Merge-Sort, i samme layout som Insertion-Sort (forelesning 1).
// Pseudokoden kommer fra felles-simuleringer-clrs.tsx (BS_CODE og MS_CODE). Den er lik lysarkene og pensum (App. D for Bisect).
// Fargekoding i den gule boksen (se lec3-layout.tsx):
//   variabler og indeksverdier: farget tekst, med variabelens farge (også verdiene)
//   elementverdier: små bokser med samme farge som i figuren
//   konstanter og operatorer: svart
import * as React from "react";
import { BS_A, BS_V, BS_CODE, MS_CODE, MS_A } from "../shared/felles-simuleringer-clrs";
import { AlgoBoard } from "../shared/felles-algoritmefigurer";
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
// Figuren bygges nedover (deling), og flettingen bygges oppover. Hvert steg lager NYE bokser; gamle bokser blir stående.
// Svarte bokser er standard. Oransje er tallene som sammenlignes. Grønne er tallene som er skrevet nå.
// Venstre og høyre delarray har hver sin ramme: venstre i L-fargen og høyre i R-fargen.
const BLACK = "var(--fg)";
const SURF = "var(--surface)";
const SEG_L = VAR3.L;
const SEG_R = VAR3.R;
const SLATE = "#334155";

export function msRun() {
  const out = [];
  const n = MS_A.length;
  const D = Math.round(Math.log2(n));
  const BOX = 40, SP = 12;                    // boks-størrelse (px) og avstand mellom tall i samme segment (%)
  const boxes = [];                           // {id, v, x (%), y (px), c, bg}
  const arrows = [];                          // gruppepiler (deling og fletting), blir stående
  let extra = [];                             // pilen for ett tall, vises bare i steget der tallet skrives
  const rep = MS_A.map(() => -1);             // rep[elementId] = indeks på boksen som viser elementet nå
  const arr = MS_A.map((_, k) => k);          // arr[pos] = elementId som står på posisjon pos nå
  const V = {};                               // variablene som vises i variabelpanelet
  let cmp = 0, mov = 0;
  const splitY = d => 34 + d * 78;
  const mergeY = d => 34 + (2 * D - d) * 78;
  const segSize = d => n / Math.pow(2, d);
  const cX = (d, b) => (b + 0.5) * (100 / Math.pow(2, d));                    // midten av segment b på nivå d
  const eX = (d, b, t) => cX(d, b) + (t - (segSize(d) - 1) / 2) * SP;          // plass for nr. t i segmentet
  const gCenter = ids => ids.reduce((s, id) => s + boxes[rep[id]].x, 0) / ids.length;
  const gBottom = ids => boxes[rep[ids[0]]].y + BOX;
  const addBox = (v, x, y, col, bg) => { boxes.push({ id: "b" + boxes.length, v, x, y, c: col, bg }); return boxes.length - 1; };
  const idsOf = ids => ids.map(id => boxes[rep[id]].id);
  const ring = (ids, col) => ({ ids: idsOf(ids), c: col });
  const pushArrow = (x1, y1, x2, y2, col, dash) => arrows.push({ x1, y1, x2, y2, c: col, dash });
  const varList = () => ["p", "q", "r", "k", "i", "j"].filter(k => V[k] !== undefined).map(k => [k, V[k], VAR3[k]]);
  const snap = (o, rings) => {
    const items = boxes.map(b => ({ id: b.id, v: b.v, x: b.x, y: b.y, c: b.c, bg: b.bg, sz: BOX }));
    out.push(Object.assign({
      items, arrows: arrows.concat(extra), rings: rings || [], aux: null, vars: varList(),
      counters: [["Sammenligninger", cmp], ["Flytt", mov]], line: null, eq: "", txt: "", cond: "", nxt: []
    }, o));
    extra = [];
  };

  // Startraden: alle tallene i A, på nivå 0
  MS_A.forEach((v, k) => { rep[k] = addBox(v, eX(0, 0, k), splitY(0), BLACK, SURF); });

  // Deling: nye bokser for segmentet p..r på neste nivå, med piler fra forelderen til hver halvdel
  function splitInto(p, q, r, dep) {
    const size = segSize(dep + 1);
    const parentIds = [], Lids = [], Rids = [];
    for (let k = p; k <= r; k++) parentIds.push(k - 1);
    for (let k = p; k <= q; k++) Lids.push(k - 1);
    for (let k = q + 1; k <= r; k++) Rids.push(k - 1);
    const pc = gCenter(parentIds), pb = gBottom(parentIds);
    parentIds.forEach(id => {
      const b = Math.floor(id / size), t = id % size;
      rep[id] = addBox(MS_A[id], eX(dep + 1, b, t), splitY(dep + 1), BLACK, SURF);
    });
    pushArrow(pc, pb, gCenter(Lids), splitY(dep + 1), "#475569", false);
    pushArrow(pc, pb, gCenter(Rids), splitY(dep + 1), "#475569", false);
  }

  // MERGE(A, p, q, r) med vaktposter: L og R får ∞ sist, og hver runde sammenlignes L[i] og R[j].
  function merge(p, q, r, dep) {
    const Lid = [], Rid = [];
    for (let k = p; k <= q; k++) Lid.push(arr[k - 1]);
    for (let k = q + 1; k <= r; k++) Rid.push(arr[k - 1]);
    const Lv = Lid.map(id => MS_A[id]), Rv = Rid.map(id => MS_A[id]);
    let i = 0, j = 0;
    const lv = () => (i < Lv.length ? Lv[i] : Infinity);
    const rv = () => (j < Rv.length ? Rv[j] : Infinity);
    const shown = x => (x === Infinity ? "∞" : String(x));
    const tgtX = cX(dep, (p - 1) / segSize(dep)), tgtY = mergeY(dep);
    pushArrow(gCenter(Lid), gBottom(Lid), tgtX, tgtY, "#16a34a", false);
    pushArrow(gCenter(Rid), gBottom(Rid), tgtX, tgtY, "#16a34a", false);
    const aux = () => [
      { name: "L", color: VAR3.L, vals: [...Lv, "∞"], ptr: i, ptrLabel: "i" },
      { name: "R", color: VAR3.R, vals: [...Rv, "∞"], ptr: j, ptrLabel: "j" }
    ];
    const restRings = () => [ring(Lid.slice(i), SEG_L), ring(Rid.slice(j), SEG_R)];
    const lbl = ids => ids.map(v => c("b", v)).join(", ");
    snap({
      line: "M1", eq: `${c("L", "L")} og ${c("R", "R")}: kopier av halvdelene`,
      txt: `${c("L", "L")} = ${lbl(Lv)} ${c("b", "∞")} og ${c("R", "R")} = ${lbl(Rv)} ${c("b", "∞")}. Vi skriver over A, så vi trenger kopiene. ∞ er vaktposten.`,
      aux: aux()
    }, [ring(Lid, SEG_L), ring(Rid, SEG_R)]);
    for (let k = p; k <= r; k++) {
      V.k = k; V.i = i + 1; V.j = j + 1;
      snap({
        line: "M2", eq: `for ${c("k", "k")} = ${c("p", p)} to ${c("r", r)}`,
        txt: `Plass ${c("k", k)} i ${c("A", "A")} fylles med det minste tallet som ikke er brukt.`,
        aux: aux()
      }, restRings());
      const lval = lv(), rval = rv();
      const takeL = lval <= rval;
      cmp++;
      const bL = i < Lid.length ? boxes[rep[Lid[i]]] : null, bR = j < Rid.length ? boxes[rep[Rid[j]]] : null;
      const cL0 = bL && bL.c, cR0 = bR && bR.c, gL0 = bL && bL.bg, gR0 = bR && bR.bg;
      if (bL) { bL.c = BOX_ORANGE; bL.bg = BOX_ORANGE_BG; }
      if (bR) { bR.c = BOX_ORANGE; bR.bg = BOX_ORANGE_BG; }
      snap({
        line: "M3", eq: `${c("L", "L")}[${c("i", "i")}] ≤ ${c("R", "R")}[${c("j", "j")}]?`,
        txt: takeL ? `Venstre er minst, så vi tar ${c("L", "L")}[${c("i", i + 1)}].` : `Høyre er minst, så vi tar ${c("R", "R")}[${c("j", j + 1)}].`,
        cond: `${c("L", "L")}[${c("i", i + 1)}] = ${c("o", shown(lval))} ≤ ${c("R", "R")}[${c("j", j + 1)}] = ${c("o", shown(rval))}? ${takeL ? "Ja" : "Nei"}`,
        nxt: takeL ? [{ n: "M4", c: "ja", tag: "sant → ta fra L" }] : [{ n: "M6", c: "nei", tag: "usant → ta fra R" }],
        aux: aux()
      }, [...(i < Lid.length ? [ring([Lid[i]], BOX_ORANGE)] : []), ...(j < Rid.length ? [ring([Rid[j]], BOX_ORANGE)] : [])]);
      if (bL) { bL.c = cL0; bL.bg = gL0; }
      if (bR) { bR.c = cR0; bR.bg = gR0; }
      const id = takeL ? Lid[i] : Rid[j];
      const val = takeL ? lval : rval;
      const bb = Math.floor((k - 1) / segSize(dep)), t = (k - 1) % segSize(dep);
      const nb = addBox(val, eX(dep, bb, t), mergeY(dep), BOX_GREEN, BOX_GREEN_BG);
      extra.push({ x1: boxes[rep[id]].x, y1: boxes[rep[id]].y + BOX, x2: boxes[nb].x, y2: mergeY(dep), c: BOX_GREEN, dash: true });
      rep[id] = nb;
      arr[k - 1] = id;
      snap({
        line: takeL ? "M4" : "M6",
        eq: `${c("A", "A")}[${c("k", "k")}] = ${takeL ? c("L", "L") + "[" + c("i", "i") + "]" : c("R", "R") + "[" + c("j", "j") + "]"}`,
        txt: `${c("A", "A")}[${c("k", k)}] = ${takeL ? c("L", "L") + "[" + c("i", i + 1) + "]" : c("R", "R") + "[" + c("j", j + 1) + "]"} = ${c("g", val)}. Pilen viser hvor tallet kommer fra.`,
        aux: aux()
      }, restRings());
      boxes[nb].c = BOX_GREEN; boxes[nb].bg = BOX_GREEN_BG;
      if (takeL) { i++; } else { j++; }
      mov++;
      if (takeL) {
        snap({ line: "M5", eq: `${c("i", "i")} = ${c("i", "i")} + 1`, txt: `${c("i", i)} + 1 = ${c("i", i + 1)}. Neste tall i ${c("L", "L")} er nå først.`, aux: aux() }, restRings());
      } else {
        snap({ line: "M7", eq: `${c("j", "j")} = ${c("j", "j")} + 1`, txt: `${c("j", j)} + 1 = ${c("j", j + 1)}. Neste tall i ${c("R", "R")} er nå først.`, aux: aux() }, restRings());
      }
      boxes[nb].c = BOX_GREEN; boxes[nb].bg = BOX_GREEN_BG;
    }
    delete V.k; delete V.i; delete V.j;
    snap({ line: null, eq: `${c("A", "A")}[${c("p", p)}…${c("r", r)}] er sortert`, txt: "Hele segmentet er sortert. Vi går tilbake og fletter det med det neste segmentet.", aux: null }, [ring(arr.slice(p - 1, r), SLATE)]);
  }

  function sort(p, r, dep) {
    V.p = p; V.r = r; delete V.q;
    const seg = arr.slice(p - 1, r);
    const tomt = p >= r;
    snap({
      line: "1", eq: `${c("p", "p")} ≥ ${c("r", "r")}?`,
      cond: `${c("p", p)} ≥ ${c("r", r)}? ${tomt ? "Ja" : "Nei"}`,
      nxt: tomt ? [{ n: "2", c: "ja", tag: "sant → return" }] : [{ n: "3", c: "nei", tag: "usant → del i to" }],
      txt: tomt ? "Ett tall, så det er allerede sortert." : `${c("A", "A")}[${c("p", p)}…${c("r", r)}] har ${r - p + 1} tall, så vi deler det.`
    }, [ring(seg, SLATE)]);
    if (tomt) {
      snap({ line: "2", eq: "return", txt: "Ett tall står allerede der det skal være. Vi gjør ingenting." }, [ring(seg, SLATE)]);
      return;
    }
    const q = Math.floor((p + r) / 2);
    const Lseg = arr.slice(p - 1, q), Rseg = arr.slice(q, r);
    splitInto(p, q, r, dep);
    V.q = q;
    snap({
      line: "3", eq: `${c("q", "q")} = ⌊(${c("p", "p")} + ${c("r", "r")})/2⌋`,
      txt: `= ⌊(${c("p", p)} + ${c("r", r)})/2⌋ = ${c("q", q)}. Venstre del er ${c("A", "A")}[${c("p", p)}…${c("q", q)}] og høyre er ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}].`
    }, [ring(Lseg, SEG_L), ring(Rseg, SEG_R)]);
    snap({ line: "4", eq: `MERGE-SORT(A, ${c("p", "p")}, ${c("q", "q")})`, txt: `Sorter venstre del ${c("A", "A")}[${c("p", p)}…${c("q", q)}] først.` }, [ring(Lseg, SEG_L)]);
    sort(p, q, dep + 1);
    V.p = p; V.r = r; V.q = q;
    snap({ line: "5", eq: `MERGE-SORT(A, ${c("q", "q")} + 1, ${c("r", "r")})`, txt: `Sorter høyre del ${c("A", "A")}[${c("q", q + 1)}…${c("r", r)}] på samme måte.` }, [ring(Rseg, SEG_R)]);
    sort(q + 1, r, dep + 1);
    V.p = p; V.r = r; V.q = q;
    snap({ line: "6", eq: `MERGE(A, ${c("p", "p")}, ${c("q", "q")}, ${c("r", "r")})`, txt: "Begge halvdelene er sortert. Nå flettes de sammen.", }, [ring(arr.slice(p - 1, q), SEG_L), ring(arr.slice(q, r), SEG_R)]);
    merge(p, q, r, dep);
  }

  sort(1, n, 0);
  delete V.p; delete V.q; delete V.r;
  snap({ line: null, eq: "Hele tabellen er sortert", txt: `${c("A", "A")} = ${MS_A.slice().sort((x, y) => x - y).map(v => c("g", v)).join(" ")}.` });
  return out;
}
export const MS_STEPS = msRun();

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

export function SimMerge() {
  return (
    <SimFrame
      steps={MS_STEPS}
      codeLines={MS_CODE}
      renderFigure={st => (
        <div>
          <AlgoBoard h={410} items={st.items || []} arrows={st.arrows || []} rings={st.rings || []} />
          {st.aux && st.aux.map((x, k) => <MsAux key={k} {...x} />)}
        </div>
      )}
    />
  );
}
