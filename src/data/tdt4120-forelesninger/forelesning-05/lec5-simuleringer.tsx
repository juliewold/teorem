// Migrert fra TDT4120-artifacten (17-lec5-simuleringer.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { AlgoBoard, CL, colX } from "../shared/felles-algoritmefigurer";
import { Vars, rt } from "../shared/felles-komponenter";
import { VARC } from "../shared/felles-farger";
import { CodePanel, StartArray } from "../shared/felles-simuleringer-clrs";

// ---------- Forelesning 5: rotfestede trær, hauger og binære søketrær (simuleringer) ----------
// Pseudokode: CLRS kap. 6 og 12. Alle variabler bruker de faste fargene fra p3-core.jsx (VAR_CLS / VARC).
// Elementene i tabellen og treet er grå. En farge betyr bare en rolle i steget (i, l, r, største, nøkkel, forelder, z, x).
// Variabelpanelet viser alle variablene som er i bruk i steget, med verdien.

export const HP_ROW = 22;                    // y for tabellen
export const HP_TREE = d => 10 + d * 62;     // y for nivå d i treet
export const fmtv = v => (v === -Infinity ? "−∞" : String(v));
// Betingelser i den lille statusboksen: verdier vises som farget tekst (ikke bokser), så teksten får plass.
export const CC_ROLE = { i: "vi", L: "vL", r: "vr", max: "vm", key: "vkey", y: "vy", z: "vz", x: "vkey", k: "vk", ptr: "vptr", p: "vp", q: "vq", n: "vn" };
export function ccText(s) { return String(s).replace(/\{\{(\w+):([^}]*)\}\}/g, (m, role, v) => (CC_ROLE[role] ? "[[" + CC_ROLE[role] + ":" + v + "]]" : v)); }
export function ccSteps(arr) { arr.forEach(s => { if (s.cond) s.cond = ccText(s.cond); }); return arr; }

// ===== Hjelpere for heap-figurer =====
// Tre-posisjon for heap-indeks i (1-basert): nivå d = floor(log2 i), posisjon innen nivået.
export function heapPos(i) {
  const d = Math.floor(Math.log2(i));
  const k = i - Math.pow(2, d);
  return { d, x: (k + 0.5) / Math.pow(2, d) * 100 };
}
// Tilstand: arr[p-1] = element-id på plass p, val[id] = verdi, size = A.size, n = lengden på tabellen.
export function heapState(values) {
  return { arr: values.map((_, k) => k), val: values.slice(), size: values.length, n: values.length };
}
// Tabell og tre for en tilstand. roles: {plass: {t: tekst, c: farge}}. Plasser utenfor heapen er stiplet.
export function heapItems(S, roles) {
  roles = roles || {};
  const tree = [], row = [];
  for (let p = 1; p <= S.n; p++) {
    const e = S.arr[p - 1], r = roles[p], inHeap = p <= S.size, hp = heapPos(p);
    const col = r ? r.c : CL.idle;
    if (inHeap) tree.push({ id: "t" + e, v: fmtv(S.val[e]), x: hp.x, y: HP_TREE(hp.d), c: col, glow: r ? r.c : null, tag: r ? r.t : null, tc: r ? r.c : CL.idle, vc: r ? r.c : null, idx: p, op: 1 });
    row.push({ id: "a" + e, v: fmtv(S.val[e]), x: colX(p - 1, S.n), y: HP_ROW, c: col, glow: r ? r.c : null, tag: r ? r.t : null, tc: r ? r.c : CL.idle, vc: r ? r.c : null, idx: p, op: inHeap ? 1 : 0.35, dashed: !inHeap });
  }
  const edges = [];
  for (let p = 2; p <= S.size; p++) {
    const par = heapPos(p >> 1), me = heapPos(p);
    edges.push({ x1: par.x, y1: HP_TREE(par.d) + 46, x2: me.x, y2: HP_TREE(me.d), plain: true, c: CL.idle });
  }
  return { tree, row, edges };
}
export function heapTreeH(n) { return HP_TREE(Math.floor(Math.log2(n))) + 62; }
// Felles tegning: tabell øverst, tre under.
export function HeapFig({ st, n }) {
  return (
    <div>
      <AlgoBoard h={HP_ROW + 66} items={st.row} arrows={st.rowArrows || []} />
      <AlgoBoard h={heapTreeH(n)} items={st.tree} arrows={st.edges} />
    </div>
  );
}
// Rolle-farger for heap-steg. i, l, r og største bruker variabelfargene.
export const HR = {
  i: { t: "i", c: VARC.i },
  l: { t: "l", c: VARC.L },
  r: { t: "r", c: VARC.r },
  max: { t: "største", c: VARC.m },
  key: { t: "key", c: VARC.key },
  forelder: { t: "y", c: VARC.y },
  bytt: { t: "bytt", c: CL.mov },
  ok: { t: "ferdig", c: CL.ok },
  riktig: { t: "riktig plass", c: CL.ok }
};
// Felles felt for et steg: tabell og tre med gitte roller.
export function frame(S, roles) { const it = heapItems(S, roles); return { row: it.row, tree: it.tree, edges: it.edges }; }

// Felles spiller for forelesning 5, etter referansebildet: formel og mellomregning øverst,
// figuren med variabler under, pseudokoden til høyre, og alt synlig på én skjerm.
export function SimPlayer({ title, steps, codeLines, render }) {
  const [i, setI] = React.useState(0);
  const n = steps.length, cur = Math.min(i, n - 1), st = steps[cur];
  const active = st.line == null ? [] : Array.isArray(st.line) ? st.line : [st.line];
  const btn = { minHeight: 32, padding: "4px 10px" };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 12, margin: "12px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
        <b data-title="1" style={{ fontSize: 17 }}>{rt(title)}</b>
        <span className="counter">Steg {cur + 1} av {n}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
        <div style={{ flex: "3 1 340px", minWidth: 0 }}>
          <div className="banner" style={{ fontSize: 17, minHeight: 0, padding: "8px 12px", whiteSpace: "normal", display: "block", textAlign: "center", marginBottom: 8 }}>
            <div style={{ fontWeight: 800 }}>{rt(st.banner || "")}{st.cond && /(Ja|Nei)\s*$/.test(st.cond) && <span style={{ marginLeft: 10, fontSize: 24, fontWeight: 900, color: /Ja\s*$/.test(st.cond) ? "var(--green)" : "var(--red)" }}>{/Ja\s*$/.test(st.cond) ? "✓" : "✗"}</span>}</div>
            {st.what && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.4, fontWeight: 400 }}>{rt(st.what)}</div>}
          </div>
          {render(st)}
          <div style={{ marginTop: 8 }}><Vars items={st.vars || []} /></div>
        </div>
        <div style={{ flex: "2 1 260px", minWidth: 0 }}>
          {codeLines && <CodePanel lines={codeLines} active={active} next={st.nxt} />}
        </div>
      </div>
      <div className="row" style={{ marginTop: 10, flexWrap: "wrap", gap: 6 }}>
        <button style={btn} onClick={() => setI(0)}>⏮ Start på nytt</button>
        <button style={btn} disabled={cur === 0} onClick={() => setI(Math.max(0, cur - 1))}>◀ Forrige steg</button>
        <button style={btn} disabled={cur >= n - 1} onClick={() => setI(Math.min(n - 1, cur + 1))}>Neste steg ▶</button>
      </div>
    </section>
  );
}

// ---- MAX-HEAPIFY ----
export const HEAPIFY_CODE = [
  { hdr: true, t: "MAX-HEAPIFY(A, i)" },
  { n: "1", ln: 1, t: "l = LEFT(i)", m: "Venstre barn av i: plass 2i." },
  { n: "2", ln: 2, t: "r = RIGHT(i)", m: "Høyre barn av i: plass 2i + 1." },
  { n: "3", ln: 3, t: "if l ≤ A.size and A[l] > A[i]", m: "Finnes venstre barn i heapen, og er det større enn forelderen?" },
  { n: "4", ln: 4, t: "  m = l", m: "Ja: det største så langt er venstre barn." },
  { n: "5", ln: 5, t: "else m = i", m: "Nei: forelderen er størst så langt." },
  { n: "6", ln: 6, t: "if r ≤ A.size and A[r] > A[m]", m: "Er høyre barn i heapen, og større enn det største så langt?" },
  { n: "7", ln: 7, t: "  m = r", m: "Ja: høyre barn er det største." },
  { n: "8", ln: 8, t: "if m ≠ i", m: "Er det største et barn? Da bryter heapegenskapen." },
  { n: "9", ln: 9, t: "  exchange A[i] with A[m]", m: "Bytt forelderen med det største barnet." },
  { n: "10", ln: 10, t: "  MAX-HEAPIFY(A, m)", m: "Forelderen står nå på riktig plass. Det bytte barnet kan bryte heapegenskapen lenger ned, så vi fortsetter der." }
];

// Kjører MAX-HEAPIFY på tilstand S fra plass i. Legger steg til i out. ctx.swaps teller byttene.
export function heapifyRun(S, i, out, ctx) {
  const val = p => S.val[S.arr[p - 1]];
  const l = 2 * i, r = 2 * i + 1;
  const hasL = l <= S.size, hasR = r <= S.size;
  const vi = val(i);
  const snap = (o, roles, extra, varsOverride) => out.push(Object.assign({ line: null, banner: null, what: "", cond: "", vars: [["i", i], ["A.size", S.size]].concat(extra || []), counters: [["Bytt", ctx.swaps]] }, frame(S, roles), o, varsOverride ? { vars: varsOverride } : {}));

  // Linje 1 og 2: finn barna.
  snap({ line: "1", banner: `l = 2i = 2 · ${i} = {{L:${l}}}`, what: hasL ? `Forelderen er A[{{i:${i}}}] = {{i:${vi}}}. Venstre barn ligger på plass {{L:${l}}}.` : `Forelderen er A[{{i:${i}}}] = {{i:${vi}}}. Venstre barn skulle ligget på plass {{L:${l}}}, men A.size er ${S.size}, så det finnes ikke.` },
    { [i]: HR.i, ...(hasL ? { [l]: HR.l } : {}) }, hasL ? [["l", l]] : []);
  snap({ line: "2", banner: `r = 2i + 1 = 2 · ${i} + 1 = {{r:${r}}}`, what: hasR ? `Høyre barn ligger på plass {{r:${r}}}.` : `Plass {{r:${r}}} er utenfor heapen (A.size er ${S.size}), så det finnes ikke noe høyre barn.` },
    { [i]: HR.i, ...(hasL ? { [l]: HR.l } : {}), ...(hasR ? { [r]: HR.r } : {}) }, hasL ? [["l", l], ["r", r]] : [["r", r]]);

  // Linje 3–5: er venstre barn større enn forelderen?
  let m = i;
  if (hasL && val(l) > vi) {
    snap({ line: "3", banner: `A[{{L:${l}}}] = {{L:${val(l)}}} > A[{{i:${i}}}] = {{i:${vi}}}?  Ja`, cond: `A[{{L:${l}}}] = {{L:${val(l)}}} > A[{{i:${i}}}] = {{i:${vi}}}? Ja`, nxt: [{ n: "4", c: "ja", tag: "sant → største er venstre barn" }], then: "Venstre barn er større enn forelderen.", what: `Venstre barn {{L:${val(l)}}} er større enn forelderen {{i:${vi}}}.` },
      { [i]: HR.i, [l]: HR.l }, [["l", l], ["r", r]]);
    m = l;
    snap({ line: "4", banner: `m = {{max:${l}}}`, what: `Venstre barn på plass {{max:${l}}} er det største så langt.` },
      { [i]: HR.i, [l]: HR.max }, [["l", l], ["m", m]]);
  } else {
    snap({ line: "3", banner: hasL ? `A[{{L:${l}}}] = {{L:${val(l)}}} > A[{{i:${i}}}] = {{i:${vi}}}?  Nei` : `l = ${l} ≤ A.size (${S.size})?  Nei`, cond: hasL ? `A[{{L:${l}}}] = {{L:${val(l)}}} > A[{{i:${i}}}] = {{i:${vi}}}? Nei` : `l = ${l} ≤ A.size (${S.size})? Nei`, nxt: [{ n: "5", c: "nei", tag: "usant → største er i" }], then: "Ingen større venstre barn, så forelderen er størst så langt.", what: hasL ? `Venstre barn {{L:${val(l)}}} er ikke større enn forelderen {{i:${vi}}}.` : "Det finnes ikke noe venstre barn i heapen." },
      { [i]: HR.i, ...(hasL ? { [l]: HR.l } : {}) }, hasL ? [["l", l], ["r", r]] : [["r", r]]);
    snap({ line: "5", banner: `m = {{i:${i}}}`, what: "Forelderen er størst så langt." }, { [i]: HR.i }, [["m", i]]);
  }

  // Linje 6–7: er høyre barn større enn det største så langt?
  if (hasR && val(r) > val(m)) {
    snap({ line: "6", banner: `A[{{r:${r}}}] = {{r:${val(r)}}} > A[{{max:${m}}}] = {{max:${val(m)}}}?  Ja`, cond: `A[{{r:${r}}}] = {{r:${val(r)}}} > A[{{max:${m}}}] = {{max:${val(m)}}}? Ja`, nxt: [{ n: "7", c: "ja", tag: "sant → høyre barn er størst" }], then: "Høyre barn er større enn det største så langt.", what: `Høyre barn {{r:${val(r)}}} er større enn {{max:${val(m)}}}.` },
      { [i]: HR.i, [m]: HR.max, [r]: HR.r }, [["r", r], ["m", m]]);
    m = r;
    snap({ line: "7", banner: `m = {{max:${r}}}`, what: `Høyre barn på plass {{max:${r}}} er det største.` }, { [i]: HR.i, [r]: HR.max }, [["r", r], ["m", m]]);
  } else {
    snap({ line: "6", banner: hasR ? `A[{{r:${r}}}] = {{r:${val(r)}}} > A[{{max:${m}}}] = {{max:${val(m)}}}?  Nei` : `r = ${r} ≤ A.size (${S.size})?  Nei`, cond: hasR ? `A[{{r:${r}}}] = {{r:${val(r)}}} > A[{{max:${m}}}] = {{max:${val(m)}}}? Nei` : `r = ${r} ≤ A.size (${S.size})? Nei`, nxt: [{ n: "8", c: "nei", tag: "usant → gå videre" }], then: hasR ? "Høyre barn er ikke større enn det største, så det største står fortsatt." : "Ingen høyre barn å ta, så det største står fortsatt.", what: hasR ? `Høyre barn {{r:${val(r)}}} er ikke større enn {{max:${val(m)}}}.` : `Plass ${r} finnes ikke i heapen.` },
      { [i]: HR.i, [m]: HR.max }, [["m", m]]);
  }

  // Linje 8–10: bytt hvis det største er et barn.
  if (m !== i) {
    snap({ line: "8", banner: `m = {{max:${m}}} ≠ {{i:${i}}}`, cond: `m ≠ i? Ja`, nxt: [{ n: "9", c: "ja", tag: "sant → bytt" }], then: "Det største er et barn, så heapegenskapen er brutt her.", what: `Forelderen {{i:${vi}}} er mindre enn barnet {{max:${val(m)}}}, så de må bytte.` },
      { [i]: HR.i, [m]: HR.max }, [["m", m]]);
    const vl = val(m);
    snap({ line: "9", banner: `bytt A[{{i:${i}}}] og A[{{max:${m}}}]`, what: `Verdiene {{max:${vl}}} og {{i:${vi}}} bytter plass.` }, { [i]: HR.bytt, [m]: HR.bytt }, [["m", m]]);
    [S.arr[i - 1], S.arr[m - 1]] = [S.arr[m - 1], S.arr[i - 1]];
    ctx.swaps++;
    snap({ line: "10", banner: `Nytt kall: MAX-HEAPIFY(A, {{i:${m}}})`, what: `Elementet {{i:${vi}}} står nå på plass {{L:${m}}}. Det nye i er ${m}, og vi sjekker om {{i:${vi}}} bryter heapegenskapen lenger ned.` }, { [m]: HR.i, [i]: HR.riktig }, [["m", m]], [["i", m], ["A.size", S.size], ["m", m]]);
    heapifyRun(S, m, out, ctx);
  } else {
    snap({ line: "8", banner: `Heapegenskapen holder: m = {{i:${i}}}`, cond: "m ≠ i? Nei", nxt: [], then: "Heapegenskapen holder, så MAX-HEAPIFY er ferdig.", what: "Forelderen er størst, så ingen bytte trengs." }, { [i]: HR.riktig });
  }
}

// Eksempel: heapegenskapen er brutt bare ved roten.
export const MH_VALUES = [2, 9, 7, 6, 5, 4, 3];
export const MH_STEPS = (() => { const S = heapState(MH_VALUES), out = [], ctx = { swaps: 0 }; heapifyRun(S, 1, out, ctx); return out; })();
export function SimMaxHeapify() {
  return (
    <SimPlayer title="MAX-HEAPIFY: flytt en node nedover til heapegenskapen holder" steps={ccSteps(MH_STEPS)} codeLines={HEAPIFY_CODE}
      legend={[[VARC.i, "i (forelder)"], [VARC.L, "l: venstre barn"], [VARC.r, "r: høyre barn"], [VARC.m, "største"], [CL.mov, "Bytter"], [CL.ok, "Riktig plass"]]}
      intro={"En maks-heap er et binærtre der hver forelder er minst like stor som barna sine. Den lagres i en tabell: roten er A[1], og barna til plass i er 2i og 2i + 1. MAX-HEAPIFY reparerer én forelder når bare den bryter heapegenskapen. Forutsetningen er at delene under barna allerede er heaper."}
      varNotes={[["[[vi:i]]", "forelderen vi reparerer nå"], ["[[vL:l]]", "venstre barn: plass 2i"], ["[[vr:r]]", "høyre barn: plass 2i + 1"], ["[[vm:m]]", "plassen til det største av i, l og r"], ["A.size", "hvor mange plasser som er med i heapen"]]}
      render={st => <HeapFig st={st} n={MH_VALUES.length} />} />
  );
}

// ---- BUILD-MAX-HEAP ----
export const BUILD_CODE = [
  { hdr: true, t: "BUILD-MAX-HEAP(A, n)" },
  { n: "B1", ln: 1, t: "A.size = n", m: "Hele tabellen er en heap som skal bygges." },
  { n: "B2", ln: 2, t: "for i = ⌊n/2⌋ downto 1", m: "Bladene er allerede heaper. Gå baklengs fra den siste forelderen til roten." },
  { n: "B3", ln: 3, t: "  MAX-HEAPIFY(A, i)", m: "Gjør delen under i til en heap. Nedenfor er allerede heaper." }
];
export const HEAPSORT_CODE = [
  { hdr: true, t: "HEAPSORT(A, n)" },
  { n: "H1", ln: 1, t: "BUILD-MAX-HEAP(A, n)", m: "Gjør hele tabellen om til en maks-heap." },
  { n: "H2", ln: 2, t: "for i = n downto 2", m: "Hent ut det største elementet én gang for hver plass bakfra." },
  { n: "H3", ln: 3, t: "  exchange A[1] with A[i]", m: "Det største står på toppen. Flytt det til sin endelige plass i." },
  { n: "H4", ln: 4, t: "  A.size = A.size − 1", m: "Plass i er ferdig sortert, så den er ikke lenger en del av heapen." },
  { n: "H5", ln: 5, t: "  MAX-HEAPIFY(A, 1)", m: "Det nye elementet på toppen kan være for lite. Heapify fra roten." }
];
export function buildRun(S, out, ctx) {
  for (let i = Math.floor(S.n / 2); i >= 1; i--) {
    out.push(Object.assign({ line: "B2", banner: i === Math.floor(S.n / 2) ? `i = ⌊n/2⌋ = ⌊${S.n}/2⌋ = ⌊${(S.n / 2).toString().replace(".", ",")}⌋ = {{i:${i}}}` : `BUILD-MAX-HEAP: i = {{i:${i}}}`, what: `Vi kaller MAX-HEAPIFY på plass {{i:${i}}}. Barna ligger lenger bak i tabellen, og er allerede heaper.`, vars: [["i", i], ["A.size", S.size]], counters: [["Bytt", ctx.swaps]] }, frame(S, { [i]: HR.i })));
    out.push(Object.assign({ line: "B3", banner: `MAX-HEAPIFY(A, {{i:${i}}})`, what: `Vi reparerer delen under plass {{i:${i}}}, så den blir en heap.`, vars: [["i", i], ["A.size", S.size]], counters: [["Bytt", ctx.swaps]] }, frame(S, { [i]: HR.i })));
    heapifyRun(S, i, out, ctx);
  }
}
export const HB_VALUES = [4, 1, 3, 2, 16, 9, 10];
export const HB_STEPS = (() => {
  const S = heapState(HB_VALUES), out = [], ctx = { swaps: 0 };
  out.push(Object.assign({ line: null, banner: "Tabellen er ikke en heap ennå", what: "Vi gjør om tabellen til en maks-heap ved å kalle MAX-HEAPIFY nedenfra og opp.", vars: [["A.size", S.size]], counters: [["Bytt", 0]] }, frame(S, {})));
  buildRun(S, out, ctx);
  out.push(Object.assign({ line: null, banner: "Tabellen er nå en maks-heap", what: "Alle foreldrene er større enn barna sine. Roten er det største elementet.", vars: [["A.size", S.size]], counters: [["Bytt", ctx.swaps]] }, frame(S, {})));
  return out;
})();
export function SimBuildHeap() {
  return (
    <SimPlayer title={`BUILD-MAX-HEAP på ⟨${HB_VALUES.join(", ")}⟩`} steps={ccSteps(HB_STEPS)} codeLines={[...BUILD_CODE, ...HEAPIFY_CODE]}
      legend={[[VARC.i, "i (forelder)"], [VARC.L, "l"], [VARC.r, "r"], [VARC.m, "største"], [CL.mov, "Bytter"], [CL.ok, "Riktig plass"]]}
      intro={"BUILD-MAX-HEAP gjør en vilkårlig tabell til en maks-heap. Vi går fra midten og bakover, og kaller MAX-HEAPIFY på hver forelder. Bladene er allerede heaper med ett element."}
      varNotes={[["[[vi:i]]", "forelderen vi reparerer nå, fra ⌊n/2⌋ ned til 1"], ["A.size", "antall elementer i heapen (her 7)"]]}
      render={st => <HeapFig st={st} n={HB_VALUES.length} />} />
  );
}

// ---- HEAPSORT ----
export const HS_VALUES = [4, 1, 3, 2, 16, 9, 10];
// Kompakt MAX-HEAPIFY til HEAPSORT: ett steg for sammenligningene (linje 3–7), ett for bytte (linje 8–10).
// Alle operasjonene er med, men færre klikk enn i den fulle simuleringen.
export function heapifyCompact(S, i, out, ctx) {
  const val = p => S.val[S.arr[p - 1]];
  const l = 2 * i, r = 2 * i + 1;
  const hasL = l <= S.size, hasR = r <= S.size;
  let m = i;
  if (hasL && val(l) > val(m)) m = l;
  if (hasR && val(r) > val(m)) m = r;
  const roles = { [i]: HR.i, ...(hasL ? { [l]: HR.l } : {}), ...(hasR ? { [r]: HR.r } : {}) };
  const L = hasL ? `A[{{L:${l}}}] = {{L:${val(l)}}}` : `{{L:${l}}} finnes ikke`;
  const R = hasR ? `A[{{r:${r}}}] = {{r:${val(r)}}}` : `{{r:${r}}} finnes ikke`;
  out.push(Object.assign({ line: ["3", "4", "5", "6", "7"], banner: `l = 2 · ${i} = {{L:${l}}}, r = 2 · ${i} + 1 = {{r:${r}}}`, what: `Største av A[{{i:${i}}}] = {{i:${val(i)}}}, ${L} og ${R} er {{max:${m}}}.`, counters: [["Bytt", ctx.swaps]], vars: [["i", i], ["A.size", S.size], ["m", m]] }, frame(S, { ...roles, [m]: HR.max })));
  if (m === i) {
    out.push(Object.assign({ line: "8", banner: `Heapegenskapen holder: m = {{i:${i}}}`, what: "Forelderen er størst, så ingen bytte trengs.", counters: [["Bytt", ctx.swaps]], vars: [["i", i], ["A.size", S.size]] }, frame(S, { [i]: HR.riktig })));
    return;
  }
  [S.arr[i - 1], S.arr[m - 1]] = [S.arr[m - 1], S.arr[i - 1]];
  ctx.swaps++;
  out.push(Object.assign({ line: ["8", "9", "10"], banner: `bytt A[{{i:${i}}}] og A[{{max:${m}}}]`, what: `Nå står {{max:${val(m)}}} på plass {{i:${i}}}, og {{i:${val(i)}}} står på plass {{max:${m}}}. Vi fortsetter nedover fra {{max:${m}}}.`, counters: [["Bytt", ctx.swaps]], vars: [["i", i], ["A.size", S.size], ["m", m]] }, frame(S, { [i]: HR.riktig, [m]: HR.bytt })));
  heapifyCompact(S, m, out, ctx);
}
export const HS_STEPS = (() => {
  const S = heapState(HS_VALUES), out = [], ctx = { swaps: 0 };
  out.push(Object.assign({ line: "H1", banner: "HEAPSORT: først BUILD-MAX-HEAP", what: "Vi gjør hele tabellen om til en maks-heap. Da ligger det største på toppen.", vars: [["A.size", S.size]], counters: [["Bytt", 0]] }, frame(S, {})));
  // BUILD-MAX-HEAP er vist i sin egen simulering. Her gjør vi den ferdig i ett steg, så tabellen ikke gjentas.
  { const S0 = heapState(HS_VALUES); buildRun(S0, [], ctx); S.arr = S0.arr; S.val = S0.val; }
  out.push(Object.assign({ line: "H1", banner: "BUILD-MAX-HEAP er ferdig", what: `Tabellen er nå en maks-heap: ⟨${S.arr.map(e => S.val[e]).join(", ")}⟩. Hvordan den ble bygget, er vist i simuleringen over.`, vars: [["A.size", S.size]], counters: [["Bytt", ctx.swaps]] }, frame(S, {})));
  for (let i = S.n; i >= 2; i--) {
    const mx = S.val[S.arr[0]];
    out.push(Object.assign({ line: "H2", banner: `Hent ut det største, der i = {{i:${i}}}`, what: `Det største er {{max:${mx}}}, på toppen. Det skal til plass {{i:${i}}}.`, vars: [["i", i], ["A.size", S.size], ["max", mx, "v-m"]], counters: [["Bytt", ctx.swaps]] }, frame(S, { [i]: HR.i, 1: HR.max })));
    [S.arr[0], S.arr[i - 1]] = [S.arr[i - 1], S.arr[0]];
    ctx.swaps++;
    out.push(Object.assign({ line: "H3", banner: `bytt A[1] og A[{{i:${i}}}]`, what: `{{max:${mx}}} står nå på plass {{i:${i}}}, bakerst i den sorterte delen.`, vars: [["i", i], ["A.size", i - 1], ["max", mx, "v-m"]], counters: [["Bytt", ctx.swaps]] }, frame(Object.assign({}, S, { size: i - 1 }), { [i]: HR.ok, 1: HR.bytt })));
    S.size -= 1;
    out.push(Object.assign({ line: "H4", banner: `A.size = ${S.size}`, what: `Heapen blir ett element mindre. Plass ${i} er utenfor heapen og er ferdig sortert.`, vars: [["i", i], ["A.size", S.size]], counters: [["Bytt", ctx.swaps]] }, frame(S, { [i]: HR.ok })));
    out.push(Object.assign({ line: "H5", banner: "MAX-HEAPIFY(A, 1)", what: "Det nye elementet på toppen kan være for lite. Vi reparerer heapen fra roten.", vars: [["i", i], ["A.size", S.size]], counters: [["Bytt", ctx.swaps]] }, frame(S, { 1: HR.key })));
    heapifyCompact(S, 1, out, ctx);
  }
  const sorted = S.arr.map(e => S.val[e]).join(", ");
  out.push(Object.assign({ line: null, banner: "Tabellen er sortert", what: `Tabellen er nå ⟨${sorted}⟩, sortert stigende.`, vars: [["A.size", S.size]], counters: [["Bytt", ctx.swaps]] }, frame(S, {})));
  return out;
})();
export function SimHeapsort() {
  return (
    <SimPlayer title={`Heapsort på ⟨${HS_VALUES.join(", ")}⟩`} steps={ccSteps(HS_STEPS)} codeLines={[...HEAPSORT_CODE, ...HEAPIFY_CODE]}
      legend={[[VARC.i, "i"], [VARC.m, "største"], [CL.mov, "Bytter"], [CL.ok, "Ferdig sortert"]]}
      intro={"Heapsort bygger først en maks-heap, og henter deretter ut det største tallet én gang for hver plass, bakfra. Plassene til høyre for heapen er det ferdig sorterte området."}
      varNotes={[["A.size", "hvor mange plasser som fortsatt er i heapen"], ["[[vi:i]]", "plassen vi henter det største tallet til"], ["[[vm:max]]", "det største tallet, som ligger på toppen"]]}
      render={st => <HeapFig st={st} n={HS_VALUES.length} />} />
  );
}

// ===== Prioritetskø: MAX-HEAP-INSERT og HEAP-EXTRACT-MAX =====
export const PQ_CODE = [
  { hdr: true, t: "MAX-HEAP-INSERT(A, x, n)" },
  { n: "I1", ln: 1, t: "if A.size == n", m: "Er heapen full? Da kan vi ikke sette inn mer." },
  { n: "I2", ln: 2, t: "  error \"heap overflow\"", m: "Bare hvis heapen er full." },
  { n: "I3", ln: 3, t: "A.size = A.size + 1", m: "Heapen får en plass til, nederst til høyre." },
  { n: "I4", ln: 4, t: "k = x.key", m: "Husk den nye verdien, key, i k." },
  { n: "I5", ln: 5, t: "x.key = −∞", m: "Sett den nye plassen til −∞ først." },
  { n: "I6", ln: 6, t: "A[A.size] = x", m: "Legg x nederst til høyre." },
  { n: "I7", ln: 7, t: "MAX-HEAP-INCREASE-KEY(A, x, k)", m: "Øk verdien til k. Den kan stige oppover i treet." },
  { hdr: true, t: "MAX-HEAP-INCREASE-KEY(A, x, key)" },
  { n: "K1", ln: 1, t: "if key < x.key", m: "Den nye nøkkelen må ikke være mindre enn den gamle." },
  { n: "K2", ln: 2, t: "  error \"new key is smaller\"", m: "Bare ved feil." },
  { n: "K3", ln: 3, t: "x.key = key", m: "Sett den nye verdien." },
  { n: "K4", ln: 4, t: "find index i of x", m: "Finn plassen i som x står på." },
  { n: "K5", ln: 5, t: "while i > 1 and A[PARENT(i)].key < A[i].key", m: "Så lenge vi ikke er i roten, og forelderen er mindre enn oss ..." },
  { n: "K6", ln: 6, t: "  exchange A[i] with A[PARENT(i)]", m: "... bytt med forelderen, slik at den største stiger opp." },
  { n: "K7", ln: 7, t: "  i = PARENT(i)", m: "Fortsett fra den nye plassen." },
  { hdr: true, t: "MAX-HEAP-EXTRACT-MAX(A)" },
  { n: "X1", ln: 1, t: "max = MAX-HEAP-MAXIMUM(A)", m: "Det største står alltid på toppen, A[1]." },
  { n: "X2", ln: 2, t: "A[1] = A[A.size]", m: "Flytt det siste elementet til toppen." },
  { n: "X3", ln: 3, t: "A.size = A.size − 1", m: "Heapen blir ett element mindre." },
  { n: "X4", ln: 4, t: "MAX-HEAPIFY(A, 1)", m: "Gjenopprett heapegenskapen fra roten." },
  { n: "X5", ln: 5, t: "return max", m: "Returner det største elementet." }
];
export const PQ_START = [16, 4, 10, 2, 1, 9, 3];
export const PQ_KEY = 15;
export const PQ_STEPS = (() => {
  const S = heapState(PQ_START), out = [], ctx = { swaps: 0 };
  const N = PQ_START.length + 1;
  const push = (o, roles, extra) => out.push(Object.assign({ line: null, banner: null, what: "", cond: "", vars: [["A.size", S.size]].concat(extra || []), counters: [["Bytt", ctx.swaps]] }, frame(S, roles || {}), o));
  push({ banner: "Prioritetskøen: en maks-heap", what: `Heapen er ⟨${PQ_START.join(", ")}⟩. Toppen er det største elementet, 16.` }, {});
  // MAX-HEAP-INSERT(A, x, n) med key = 15
  push({ line: "I1", banner: `A.size == n? Nei`, cond: `A.size = ${S.size}, n = ${N}: A.size == n? Nei`, what: "Det er plass til ett element til i heapen, så vi kan sette inn." }, {}, [["n", N]]);
  const id = S.arr.length;
  S.arr.push(id); S.val.push(-Infinity); S.n = S.arr.length;
  S.size += 1;
  push({ line: "I3", banner: `A.size = ${S.size}`, what: "Heapen utvides med én plass nederst til høyre." }, { [S.size]: HR.key }, [["n", N]]);
  push({ line: "I4", banner: `k = ${PQ_KEY}`, what: `Vi husker den nye verdien, ${PQ_KEY}, i k.` }, {}, [["k", PQ_KEY], ["n", N]]);
  push({ line: "I5", banner: "x.key = −∞", what: "Den nye plassen settes først til −∞." }, { [S.size]: HR.key }, [["k", PQ_KEY]]);
  push({ line: "I6", banner: `A[${S.size}] = x`, what: "Elementet x legges nederst til høyre." }, { [S.size]: HR.key }, [["k", PQ_KEY]]);
  push({ line: "I7", banner: `MAX-HEAP-INCREASE-KEY(A, x, ${PQ_KEY})`, what: `Nå øker vi nøkkelen fra −∞ til ${PQ_KEY}, og lar den stige opp.` }, { [S.size]: HR.key }, [["key", PQ_KEY]]);
  // MAX-HEAP-INCREASE-KEY
  push({ line: "K1", banner: `${PQ_KEY} < −∞? Nei`, cond: `key < x.key: ${PQ_KEY} < −∞? Nei`, what: "Den nye nøkkelen er ikke mindre enn den gamle, så vi fortsetter." }, { [S.size]: HR.key }, [["key", PQ_KEY]]);
  S.val[id] = PQ_KEY;
  push({ line: "K3", banner: `x.key = ${PQ_KEY}`, what: `Vi setter {{key:${PQ_KEY}}} på plass {{i:${S.size}}}.` }, { [S.size]: HR.key }, [["i", S.size], ["key", PQ_KEY]]);
  push({ line: "K4", banner: `i = ${S.size}`, what: `x står nå på plass {{i:${S.size}}}.` }, { [S.size]: HR.key }, [["i", S.size], ["key", PQ_KEY]]);
  let i = S.size;
  while (i > 1 && S.val[S.arr[(i >> 1) - 1]] < S.val[S.arr[i - 1]]) {
    const p = i >> 1, vp = S.val[S.arr[p - 1]];
    push({ line: "K5", banner: `A[{{y:${p}}}].key = {{y:${vp}}} < A[{{i:${i}}}].key = {{key:${PQ_KEY}}}?  Ja`, cond: `A[{{y:${p}}}] = {{y:${vp}}} < A[{{i:${i}}}] = {{key:${PQ_KEY}}}? Ja`, nxt: [{ n: "K6", c: "ja", tag: "sant → bytt" }], then: `Forelderen {{y:${vp}}} er mindre enn ${PQ_KEY}, så de må bytte.`, what: `Forelderen til {{i:${i}}} er ⌊${i}/2⌋ = {{y:${p}}}. A[{{y:${p}}}] = {{y:${vp}}} er mindre enn ${PQ_KEY}, så den må ned.` }, { [i]: HR.key, [p]: HR.forelder }, [["i", i], ["key", PQ_KEY], ["y", p]]);
    [S.arr[p - 1], S.arr[i - 1]] = [S.arr[i - 1], S.arr[p - 1]];
    ctx.swaps++;
    push({ line: "K6", banner: `bytt A[{{i:${i}}}] og A[{{y:${p}}}]`, what: `${PQ_KEY} flyttes opp til plass {{y:${p}}}, og {{y:${vp}}} flyttes ned.` }, { [i]: HR.bytt, [p]: HR.bytt }, [["i", i], ["key", PQ_KEY], ["y", p]]);
    i = p;
    push({ line: "K7", banner: `i = {{i:${i}}}`, what: `Vi fortsetter fra plass {{i:${i}}}.` }, { [i]: HR.key }, [["i", i], ["key", PQ_KEY]]);
  }
  push({ line: "K5", banner: i === 1 ? `i > 1? Nei, så i = {{i:1}} er roten` : `forelderen til {{i:${i}}} er større? Ja`, cond: i === 1 ? "i > 1? Nei" : `A[{{y:${i >> 1}}}] = {{y:${S.val[S.arr[(i >> 1) - 1]]}}} < {{key:${PQ_KEY}}}? Nei`, nxt: [], then: "Heapegenskapen gjelder igjen, så vi stopper å flytte opp.", what: "Nå er forelderen større enn eller lik nøkkelen, eller vi er i roten." }, { [i]: HR.key }, i > 1 ? [["i", i], ["key", PQ_KEY], ["y", i >> 1]] : [["i", i], ["key", PQ_KEY]]);
  // MAX-HEAP-EXTRACT-MAX
  const mx = S.val[S.arr[0]];
  push({ line: "X1", banner: `max = A[1] = {{max:${mx}}}`, what: `Det største er {{max:${mx}}}, på toppen.` }, { 1: HR.max }, [["max", mx, "v-m"]]);
  S.arr[0] = S.arr[S.size - 1];
  push({ line: "X2", banner: `A[1] = A[${S.size}] = {{val:${S.val[S.arr[0]]}}}`, what: `Det siste elementet, {{val:${S.val[S.arr[0]]}}}, flyttes til toppen.` }, { 1: HR.key }, [["max", mx, "v-m"]]);
  S.size -= 1;
  push({ line: "X3", banner: `A.size = ${S.size}`, what: `Heapen blir ett element mindre. Det hentede ${mx} er ikke lenger i heapen.` }, { 1: HR.key }, [["max", mx, "v-m"]]);
  push({ line: "X4", banner: "MAX-HEAPIFY(A, 1)", what: "Det nye elementet på toppen kan være for lite. Vi lar det synke ned til riktig plass." }, { 1: HR.key }, [["max", mx, "v-m"]]);
  heapifyRun(S, 1, out, ctx);
  push({ line: "X5", banner: `return {{max:${mx}}}`, what: `Vi har hentet ut {{max:${mx}}}, og heapen har nå ${S.size} elementer.` }, {}, [["max", mx, "v-m"]]);
  return out;
})();
export function SimPriorityQueue() {
  return (
    <SimPlayer title="Prioritetskø: MAX-HEAP-INSERT og HEAP-EXTRACT-MAX" steps={ccSteps(PQ_STEPS)} codeLines={[...PQ_CODE, ...HEAPIFY_CODE]}
      legend={[[VARC.key, "key: ny verdi"], [VARC.y, "y: forelder"], [VARC.i, "i"], [VARC.m, "største"], [CL.mov, "Bytter"], [CL.ok, "Riktig plass"]]}
      intro={"En prioritetskø er en maks-heap der vi kan sette inn et tall, og hente ut det største. Toppen A[1] er alltid det største tallet."}
      varNotes={[["A.size", "antall elementer i heapen"], ["[[vkey:key]]", "tallet vi setter inn (15)"], ["[[vi:i]]", "plassen vi flytter oppover"], ["[[vy:y]]", "forelderen til i"], ["[[vm:max]]", "det største tallet, som hentes ut"]]}
      render={st => <HeapFig st={st} n={PQ_START.length + 1} />} />
  );
}

// ===== Binært søketre: TREE-INSERT og TREE-SEARCH (CLRS 12) =====
// Trelayout: x = plass i inorder-rekkefølge, y = dybde. Nodene er et objekt "n<nøkkel>" -> {left, right, parent}.
export function bstLayout(tree, root) {
  const order = [];
  const depth = {};
  const walk = (k, d) => { if (k === null || k === undefined) return; walk(tree["n" + k].left, d + 1); order.push(k); depth[k] = d; walk(tree["n" + k].right, d + 1); };
  walk(root, 0);
  const pos = {};
  order.forEach((k, idx) => { pos[k] = { x: colX(idx, order.length), d: depth[k] }; });
  return { pos, order, depth };
}
export function bstItems(tree, root, roles) {
  const L = bstLayout(tree, root);
  const items = [], edges = [];
  L.order.forEach(k => {
    const r = roles && roles[k];
    items.push({ id: "n" + k, v: k, x: L.pos[k].x, y: 10 + L.pos[k].d * 60, c: r ? r.c : CL.idle, glow: r ? r.c : null, tag: r ? r.t : null, tc: r ? r.c : CL.idle, vc: r ? r.c : null, op: 1, fs: 16 });
    const t = tree["n" + k];
    [t.left, t.right].forEach(ch => { if (ch !== null && ch !== undefined) edges.push({ x1: L.pos[k].x, y1: 10 + L.pos[k].d * 60 + 46, x2: L.pos[ch].x, y2: 10 + L.pos[ch].d * 60, plain: true, c: CL.idle }); });
  });
  return { items, edges, h: 10 + (Math.max(0, ...Object.values(L.depth)) + 1) * 60 + 10 };
}
export const BR_X = { t: "x", c: VARC.key };
export const TI_CODE = [
  { hdr: true, t: "TREE-INSERT(T, z)" },
  { n: "1", ln: 1, t: "y = NIL", m: "y skal være forelderen til z. Starter uten forelder." },
  { n: "2", ln: 2, t: "x = T.root", m: "x starter i roten og leter etter en ledig plass." },
  { n: "3", ln: 3, t: "while x ≠ NIL", m: "Så lenge vi ikke har funnet en ledig plass ..." },
  { n: "4", ln: 4, t: "  y = x", m: "Husk den nåværende noden: den kan bli forelder." },
  { n: "5", ln: 5, t: "  if z.key < x.key", m: "Skal z ligge i venstre deltre?" },
  { n: "6", ln: 6, t: "    x = x.left", m: "Ja: gå til venstre." },
  { n: "7", ln: 7, t: "  else x = x.right", m: "Nei: gå til høyre." },
  { n: "8", ln: 8, t: "z.p = y", m: "Nå er x = NIL. Forelderen til z er y." },
  { n: "9", ln: 9, t: "if y == NIL", m: "Var treet tomt?" },
  { n: "10", ln: 10, t: "  T.root = z", m: "Ja: z blir roten." },
  { n: "11", ln: 11, t: "elseif z.key < y.key", m: "Ellers: skal z være venstre eller høyre barn av y?" },
  { n: "12", ln: 12, t: "  y.left = z", m: "Venstre barn." },
  { n: "13", ln: 13, t: "else y.right = z", m: "Høyre barn." }
];
export const BST_KEYS = [5, 3, 8, 1, 4];
export function bstInsertRun(keys) {
  const out = [], tree = {};
  let root = null, ci = -1;
  const N = v => (v === null || v === undefined ? "NIL" : v);
  // Inputraden viser alle nøklene hele tiden: grønn = satt inn, slate = behandles nå, grå = gjenstår.
  const rowItems = () => keys.map((k, i) => {
    const done = i < ci, now = i === ci;
    return { id: "in" + i, v: k, x: colX(i, keys.length), y: 14, c: done ? CL.ok : now ? VARC.z : CL.idle, glow: now ? VARC.z : null, tag: now ? "z" : null, tc: now ? VARC.z : CL.idle, idx: i + 1, op: i > ci ? 0.55 : 1, fs: 16 };
  });
  const V = (z, x, y) => [["z", z === null ? "–" : z], ["x", N(x)], ["y", N(y)], ["root", N(root)]];
  const push = (o, roles, vars) => {
    const gv = n => { const e = vars.find(v => v[0] === n); return e ? e[1] : null; };
    const markers = [];
    if (typeof gv("x") === "number" && tree["n" + gv("x")]) markers.push({ k: gv("x"), v: "x", c: VARC.key });
    if (typeof gv("y") === "number" && tree["n" + gv("y")]) markers.push({ k: gv("y"), v: "y", c: VARC.y });
    const it = bstFixedItems(tree, roles, markers, CL.ok);
    out.push(Object.assign({ line: null, banner: null, what: "", cond: "", vars, counters: [], row: rowItems(), tree: it.items, edges: it.edges, h: it.h }, o));
  };
  push({ banner: `Vi setter inn ⟨${keys.join(", ")}⟩ én etter én`, what: "Hver nøkkel går nedover fra roten, og blir et nytt blad der den finner en ledig plass." }, {}, V(null, null, null));
  keys.forEach((z, idx) => {
    ci = idx;
    let y = null, x = root;
    push({ line: "1", banner: "y = NIL", what: "Vi har ikke funnet noen forelder ennå." }, {}, V(z, null, null));
    push({ line: "2", banner: `Setter inn {{z:${z}}}: x = T.root = ${N(root)}`, what: root === null ? `Treet er tomt, så x er NIL. Da hopper vi over løkken.` : `Vi starter i roten.` }, {}, V(z, x, y));
    for (;;) {
      push({ line: "3", banner: `x ≠ NIL? ${x === null ? "Nei" : "Ja"}`, cond: `x ≠ NIL? ${x === null ? "Nei" : "Ja"}`, nxt: x === null ? [] : [{ n: "4", c: "ja", tag: "sant → fortsett" }], then: x === null ? "Vi har funnet en ledig plass." : "Vi er fortsatt i treet, så vi må lete videre.", what: x === null ? "x er NIL, så vi har funnet en ledig plass under treet." : `Noden ${x} finnes, så vi fortsetter nedover.` }, {}, V(z, x, y));
      if (x === null) break;
      y = x;
      const goLeft = z < x;
      push({ line: "4", banner: `y = x = {{y:${x}}}`, what: `y husker noden vi står på, i tilfelle den blir forelder.` }, {}, V(z, x, y));
      push({ line: "5", banner: `{{z:${z}}} < {{x:${x}}}?  ${goLeft ? "Ja" : "Nei"}`, cond: `{{z:${z}}} < {{x:${x}}}? ${goLeft ? "Ja" : "Nei"}`, nxt: goLeft ? [{ n: "6", c: "ja", tag: "sant → venstre" }] : [{ n: "7", c: "nei", tag: "usant → høyre" }], then: goLeft ? `Gå til venstre.` : `Gå til høyre.`, what: goLeft ? `${z} er mindre enn ${x}, så vi går til venstre.` : `${z} er større enn ${x}, så vi går til høyre.` }, {}, V(z, x, y));
      x = goLeft ? tree["n" + x].left : tree["n" + x].right;
      push({ line: goLeft ? "6" : "7", banner: `x = ${N(x)}`, what: x === null ? `Det finnes ingen node der, så vi slutter å lete.` : `Vi flytter x til ${x}.` }, {}, V(z, x, y));
    }
    push({ line: "8", banner: `z.p = y = ${N(y)}`, what: y === null ? `Treet er tomt, så z får ingen forelder.` : `${z} får forelder ${y}.` }, {}, V(z, x, y));
    tree["n" + z] = { left: null, right: null, parent: y };
    push({ line: "9", banner: `y == NIL? ${y === null ? "Ja" : "Nei"}`, cond: `y == NIL? ${y === null ? "Ja" : "Nei"}`, nxt: y === null ? [{ n: "10", c: "ja", tag: "sant → z blir roten" }] : [{ n: "11", c: "nei", tag: "usant → sjekk barn" }], then: y === null ? "Treet var tomt, så z blir roten." : `Treet er ikke tomt, så z skal inn som barn av ${y}.`, what: y === null ? "Treet var tomt." : `${y} er forelderen til z.` }, {}, V(z, null, y));
    if (y === null) {
      root = z;
      push({ line: "10", banner: `T.root = {{z:${z}}}`, what: `${z} blir roten, fordi treet var tomt.` }, {}, V(z, null, null));
    } else {
      push({ line: "11", banner: `z.key < y.key? ${z < y ? "Ja" : "Nei"}`, cond: `z.key < y.key? ${z < y ? "Ja" : "Nei"}`, nxt: z < y ? [{ n: "12", c: "ja", tag: "sant → venstre barn" }] : [{ n: "13", c: "nei", tag: "usant → høyre barn" }], then: z < y ? `${z} er mindre enn ${y}.` : `${z} er større enn ${y}.`, what: z < y ? `${z} er mindre enn ${y}, så z blir venstre barn.` : `${z} er større enn ${y}, så z blir høyre barn.` }, {}, V(z, null, y));
      if (z < y) {
        tree["n" + y].left = z;
        push({ line: "12", banner: `y.left = {{z:${z}}}`, what: `${z} er mindre enn ${y}, så ${z} blir venstre barn av ${y}.` }, {}, V(z, null, y));
      } else {
        tree["n" + y].right = z;
        push({ line: "13", banner: `y.right = {{z:${z}}}`, what: `${z} er større enn ${y}, så ${z} blir høyre barn av ${y}.` }, {}, V(z, null, y));
      }
    }
  });
  ci = keys.length;
  push({ line: null, banner: "Ferdig: alle nøklene er satt inn", what: "Treet er et binært søketre. Inorder-gjennomgang gir nøklene i sortert rekkefølge." }, {}, V(null, null, null));
  return out;
}
// Faste posisjoner for TREE-INSERT og TREE-SEARCH. Hver node har plassen den får i det ferdige treet,
// og flytter seg ikke når nye noder legges til. Roten står midt i bildet.
export const BST_SHAPE = (() => { const t = {}; let root = null; BST_KEYS.forEach(z => { t["n" + z] = { left: null, right: null }; if (root === null) { root = z; return; } let x = root; for (;;) { if (z < x) { if (t["n" + x].left === null) { t["n" + x].left = z; break; } x = t["n" + x].left; } else { if (t["n" + x].right === null) { t["n" + x].right = z; break; } x = t["n" + x].right; } } }); return { t, root }; })();
export const BST_POS = (() => { const pos = {}; const place = (k, lo, hi, d) => { if (k === null || k === undefined) return; const x = (lo + hi) / 2; pos[k] = { x, d }; place(BST_SHAPE.t["n" + k].left, lo, x, d + 1); place(BST_SHAPE.t["n" + k].right, x, hi, d + 1); }; place(BST_SHAPE.root, 4, 96, 0); return pos; })();
export const BST_H = 40 + (Math.max(...Object.values(BST_POS).map(p => p.d)) + 1) * 60 + 40;
// Tegner nodene som finnes nå, på faste plasser. Markører for x og y er egne bokser: y over noden, x under.
export function bstFixedItems(tree, roles, markers, base) {
  const items = [], edges = [];
  Object.keys(tree).forEach(nk => {
    const k = Number(nk.slice(1)), P = BST_POS[k], r = roles && roles[k];
    items.push({ id: "n" + k, v: k, x: P.x, y: 40 + P.d * 60, c: r ? r.c : (base || CL.idle), glow: r ? r.c : null, tag: r ? r.t : null, tc: r ? r.c : (base || CL.idle), op: 1, fs: 16 });
    const t = tree[nk];
    [t.left, t.right].forEach(ch => { if (ch !== null && ch !== undefined) edges.push({ x1: P.x, y1: 40 + P.d * 60 + 46, x2: BST_POS[ch].x, y2: 40 + BST_POS[ch].d * 60, plain: true, c: CL.idle }); });
  });
  (markers || []).forEach(m => { const P = BST_POS[m.k]; items.push({ id: "mk" + m.v, v: m.v, x: P.x, y: m.v === "y" ? 40 + P.d * 60 - 34 : 40 + P.d * 60 + 56, sz: 26, fs: 13, c: m.c, tc: m.c, op: 1 }); });
  return { items, edges, h: BST_H };
}
export const BR_NY = { t: "ny", c: CL.ok };
export const BSTI_STEPS = bstInsertRun(BST_KEYS);

// Materialiserer treet etter innsetting, for søkesimuleringen.
export const BST_TREE = (() => { const t = {}; let root = null; BST_KEYS.forEach(z => { t["n" + z] = { left: null, right: null }; if (root === null) { root = z; return; } let x = root; for (;;) { if (z < x) { if (t["n" + x].left === null) { t["n" + x].left = z; break; } x = t["n" + x].left; } else { if (t["n" + x].right === null) { t["n" + x].right = z; break; } x = t["n" + x].right; } } }); return { t, root }; })();
export const TS_CODE = [
  { hdr: true, t: "ITERATIVE-TREE-SEARCH(x, k)" },
  { n: "1", ln: 1, t: "while x ≠ NIL and k ≠ x.key", m: "Så lenge vi ikke er ute av treet og ikke har funnet k." },
  { n: "2", ln: 2, t: "  if k < x.key", m: "Skal vi søke i venstre deltre?" },
  { n: "3", ln: 3, t: "    x = x.left", m: "Ja: alle mindre nøkler er i venstre deltre." },
  { n: "4", ln: 4, t: "  else x = x.right", m: "Nei: søk i høyre deltre." },
  { n: "5", ln: 5, t: "return x", m: "Returner noden som har k, eller NIL." }
];
export function bstSearchRun(k) {
  const out = [], t = BST_TREE.t, root = BST_TREE.root;
  let x = root;
  const push = (o, roles) => {
    const vars = [["k", k], ["x", x === null ? "NIL" : x]];
    const gv = n => { const e = vars.find(v => v[0] === n); return e ? e[1] : null; };
    const markers = typeof gv("x") === "number" ? [{ k: gv("x"), v: "x", c: VARC.key }] : [];
    const it = bstFixedItems(t, roles, markers);
    out.push(Object.assign({ line: null, banner: null, what: "", cond: "", vars, counters: [], row: [], tree: it.items, edges: it.edges, h: it.h }, o));
  };
  push({ line: "1", banner: `ITERATIVE-TREE-SEARCH(T.root, {{k:${k}}})`, what: `Vi leter etter {{k:${k}}}. Vi starter i roten, {{x:${x}}}.` }, { [x]: BR_X });
  while (x !== null && k !== x) {
    push({ line: "1", banner: `x = {{x:${x}}} ≠ {{k:${k}}}?  Ja`, cond: `x ≠ NIL og {{k:${k}}} ≠ {{key:${x}}}? Ja`, nxt: [{ n: "2", c: "ja", tag: "sant → sjekk retning" }], then: `${x} er ikke ${k}, så vi må sjekke hvilken vei vi går.`, what: `{{key:${x}}} er ikke {{k:${k}}}, så vi fortsetter.` }, { [x]: BR_X });
    const goLeft = k < x;
    push({ line: "2", banner: `{{k:${k}}} < {{key:${x}}}?  ${goLeft ? "Ja" : "Nei"}`, cond: `{{k:${k}}} < {{key:${x}}}? ${goLeft ? "Ja" : "Nei"}`, nxt: goLeft ? [{ n: "3", c: "ja", tag: "sant → gå til venstre" }] : [{ n: "4", c: "nei", tag: "usant → gå til høyre" }], then: goLeft ? `${k} er mindre, så vi går til venstre.` : `${k} er større, så vi går til høyre.`, what: goLeft ? `{{k:${k}}} er mindre enn {{key:${x}}}. Alt større kan vi se bort fra.` : `{{k:${k}}} er større enn {{key:${x}}}. Alt mindre kan vi se bort fra.` }, { [x]: BR_X });
    x = goLeft ? t["n" + x].left : t["n" + x].right;
    push({ line: goLeft ? "3" : "4", banner: x === null ? "x = NIL" : `x = {{x:${x}}}`, what: x === null ? `Vi er ute av treet. {{k:${k}}} finnes ikke.` : `Vi går til {{key:${x}}}.` }, x === null ? {} : { [x]: BR_X });
  }
  push({ line: "5", banner: x === null ? "return NIL" : `return x  ({{k:${k}}} funnet)`, what: x === null ? `{{k:${k}}} finnes ikke i treet.` : `Vi fant {{k:${k}}} ved å gå ned i treet, ett nivå om gangen.` }, x === null ? {} : { [x]: HR.ok });
  return out;
}
export const BSTS_STEPS = bstSearchRun(4);
export function SimBSTInsert() {
  return (
    <SimPlayer title={`Binært søketre: TREE-INSERT av ⟨${BST_KEYS.join(", ")}⟩`} steps={ccSteps(BSTI_STEPS)} codeLines={TI_CODE}
      legend={[[CL.idle, "gjenstår"], [VARC.z, "behandles nå"], [CL.ok, "satt inn"], [VARC.key, "x"], [VARC.y, "y"]]}
      intro={"Et binært søketre har en rot. Mindre nøkler går til venstre, og større nøkler til høyre. Hver ny nøkkel går nedover til den finner en ledig plass, og blir et nytt blad der."}
      start={<div className="small">Nøklene settes inn i rekkefølgen ⟨5, 3, 8, 1, 4⟩. Den første, 5, blir roten.</div>}
      varNotes={[["[[vz:z]]", "nøkkelen som behandles nå"], ["[[vkey:x]]", "noden vi står på"], ["[[vy:y]]", "forelderen til x"], ["[[vptr:root]]", "roten"]]}
      render={st => (
        <div>
          <AlgoBoard h={92} items={st.row} />
          <AlgoBoard h={st.h || 200} items={st.tree} arrows={st.edges} />
        </div>
      )} />
  );
}
export function SimBSTSearch() {
  return (
    <SimPlayer title="Binært søketre: søk etter 4" steps={ccSteps(BSTS_STEPS)} codeLines={TS_CODE}
      legend={[[VARC.k, "k: nøkkelen vi leter etter"], [VARC.key, "x: søkepeker"], [CL.ok, "Funnet"]]}
      intro={"TREE-SEARCH følger én vei fra roten. Er nøkkelen mindre enn noden, går vi til venstre. Er den større, går vi til høyre. Vi stopper når vi finner nøkkelen, eller når vi kommer til et tomt barn."}
      start={<div className="small">Søketreet fra innsettingen: rot 5, med venstre barn 3 (med barna 1 og 4) og høyre barn 8. Vi leter etter nøkkelen k = 4.</div>}
      varNotes={[["[[vk:k]]", "nøkkelen vi leter etter (4)"], ["[[vkey:x]]", "noden vi står i nå, starter i roten"]]}
      render={st => <AlgoBoard h={st.h || 200} items={st.tree} arrows={st.edges} />} />
  );
}


// ===== Høyde og balansering =====
// To trær med samme 7 nøkler: innsatt i sortert rekkefølge (kjede) og i balansert rekkefølge.
// Markerer lengste sti fra roten ned til et løv: den viser hva høyden er.
export function heightPath(t, root) {
  const roles = {};
  const depthOf = k => { if (k === null || k === undefined) return -1; const n = t["n" + k]; return 1 + Math.max(depthOf(n.left), depthOf(n.right)); };
  let k = root;
  while (k !== null && k !== undefined) {
    roles[k] = { t: "sti", c: CL.cmp };
    const n = t["n" + k], dl = depthOf(n.left), dr = depthOf(n.right);
    if (dl < 0 && dr < 0) break;
    k = dl >= dr ? n.left : n.right;
  }
  return roles;
}
export function heightRun() {
  const out = [];
  const build = keys => { const t = {}; let root = null; keys.forEach(z => { t["n" + z] = { left: null, right: null }; if (root === null) { root = z; return; } let x = root; for (;;) { if (z < x) { if (t["n" + x].left === null) { t["n" + x].left = z; break; } x = t["n" + x].left; } else { if (t["n" + x].right === null) { t["n" + x].right = z; break; } x = t["n" + x].right; } } }); return { t, root }; };
  const A = build([1, 2, 3, 4, 5, 6, 7]), B = build([4, 2, 6, 1, 3, 5, 7]);
  const itA = bstItems(A.t, A.root, {}), itB = bstItems(B.t, B.root, {});
  const itAp = bstItems(A.t, A.root, heightPath(A.t, A.root)), itBp = bstItems(B.t, B.root, heightPath(B.t, B.root));
  const hA = bstLayout(A.t, A.root), hB = bstLayout(B.t, B.root);
  const maxA = Math.max(...Object.values(hA.depth)), maxB = Math.max(...Object.values(hB.depth));
  out.push({ line: null, banner: "To søketrær med samme 7 nøkler", what: "Venstre: nøklene satt inn i sortert rekkefølge. Høyre: nøklene satt inn i en balansert rekkefølge.", why: "Samme innhold, men svært ulik form. Formen avgjør hvor lang søkeveien blir.", vars: [["høyde (venstre)", maxA, ""], ["høyde (høyre)", maxB, ""]], counters: [], tree: itAp.items, edges: itA.edges, h: Math.max(itA.h, itB.h), row: [], treeB: itBp.items, edgesB: itB.edges });
  out.push({ line: null, banner: `Høyde: ${maxA} mot ${maxB}`, what: `Venstre tre har høyde ${maxA}: det er en kjede. Den markerte stien er den lengste veien fra roten ned til et løv. Høyre tre har høyde ${maxB}.`, why: "Søk, innsetting og sletting tar O(h). Det er derfor høyden er avgjørende.", vars: [["høyde (venstre)", maxA, ""], ["høyde (høyre)", maxB, ""]], counters: [["Søkesteg for 7 (venstre)", maxA + 1], ["Søkesteg for 7 (høyre)", maxB + 1]], tree: itAp.items, edges: itA.edges, h: Math.max(itA.h, itB.h), row: [], treeB: itBp.items, edgesB: itB.edges });
  out.push({ line: null, banner: "Balansert tre: høyde Θ(lg n)", what: "Et balansert tre med n noder har høyde Θ(lg n). Et tilfeldig søketre har forventet høyde Θ(lg n).", why: "Balanserte søketrær (f.eks. AVL- eller rød-svarte trær) garanterer Θ(lg n) i verste tilfelle.", vars: [["høyde (høyre)", maxB, ""]], counters: [], tree: itAp.items, edges: itA.edges, h: Math.max(itA.h, itB.h), row: [], treeB: itBp.items, edgesB: itB.edges });
  return out;
}
export const HT_STEPS = heightRun();
export function SimHeight() {
  return (
    <SimPlayer title="Høyde og balansering: samme nøkler, ulik form" steps={HT_STEPS} codeLines={null}
      intro={"To søketrær med de samme 7 nøklene, satt inn i ulik rekkefølge. Hver ny nøkkel går nedover fra roten: er den mindre enn noden, går vi til venstre, og er den større, går vi til høyre. Høyden er lengste vei fra roten ned til en løv."}
      start={<div><StartArray values={[1, 2, 3, 4, 5, 6, 7]} caption="Venstre tre: innsettingsrekkefølgen er 1, 2, 3, 4, 5, 6, 7. Første nøkkel, 1, blir roten." /><div style={{ height: 8 }} /><StartArray values={[4, 2, 6, 1, 3, 5, 7]} caption="Høyre tre: innsettingsrekkefølgen er 4, 2, 6, 1, 3, 5, 7. Første nøkkel, 4, blir roten, og 2 og 6 blir barna." /></div>}
      varNotes={[["høyde", "antall kanter på lengste vei fra roten ned til en løv"], ["søkesteg", "antall noder vi besøker for å finne en nøkkel, altså dybde + 1"], ["h", "høyden, som bestemmer tiden for søk, innsetting og sletting"]]}
      legend={[[CL.idle, "Noder"]]}
      render={st => (
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 260px", minWidth: 0 }}>
            <div className="small muted">Sortert innsetting (kjede)</div>
            <AlgoBoard h={st.h} items={st.tree} arrows={st.edges} />
          </div>
          <div style={{ flex: "1 1 260px", minWidth: 0 }}>
            <div className="small muted">Balansert innsetting</div>
            <AlgoBoard h={st.h} items={st.treeB} arrows={st.edgesB} />
          </div>
        </div>
      )} />
  );
}

// ===== Trebegreper: rot, løvnoder, interne noder, dybde og høyde =====
export const TT_NODES = [
  { k: "A", x: 50, y: 0, par: null }, { k: "B", x: 25, y: 1, par: "A" }, { k: "C", x: 75, y: 1, par: "A" },
  { k: "D", x: 12, y: 2, par: "B" }, { k: "E", x: 38, y: 2, par: "B" }, { k: "F", x: 75, y: 2, par: "C" },
  { k: "G", x: 60, y: 3, par: "F" }
];
export function ttItems(roles) {
  const items = [], edges = [];
  TT_NODES.forEach(nd => {
    const r = roles && roles[nd.k];
    items.push({ id: "t" + nd.k, v: nd.k, x: nd.x, y: 10 + nd.y * 62, c: r ? r.c : CL.idle, glow: r ? r.c : null, tag: r ? r.t : null, tc: r ? r.c : CL.idle, op: 1 });
    if (nd.par) { const p = TT_NODES.find(q => q.k === nd.par); edges.push({ x1: p.x, y1: 10 + p.y * 62 + 46, x2: nd.x, y2: 10 + nd.y * 62, plain: true, c: CL.idle }); }
  });
  return { items, edges, h: 10 + 4 * 62 + 34 };
}
export const TT_STEPS = (() => {
  const out = [], push = (o, roles) => { const it = ttItems(roles); out.push(Object.assign({ line: null, cond: "", vars: [], counters: [], row: [], tree: it.items, edges: it.edges, h: it.h }, o)); };
  push({ banner: "Et rotfast tre med 7 noder", what: "Et rotfast tre har én rot. Hver node har én forelder, bortsett fra roten, og barn der det finnes kanter nedover.", why: "Piler i figuren peker fra forelder til barn." }, {});
  push({ banner: "Rota: A har ingen forelder", what: "A er rotnoden. Den har ingen forelder, og alle andre noder er etterkommere av den.", why: "Det er rota som gir treet en retning: alle kanter peker bort fra den." }, { A: { t: "rot", c: CL.ptr } });
  push({ banner: "Løvnoder: D, E, G", what: "Løvnoder har ingen barn. Her er D, E og G løvnoder.", why: "Løvnodene er endene av treet. Det er der søket stopper." }, { D: { t: "løv", c: CL.ok }, E: { t: "løv", c: CL.ok }, G: { t: "løv", c: CL.ok } });
  push({ banner: "Interne noder: A, B, C, F", what: "Interne noder er alle noder som ikke er løvnoder. De har minst ett barn.", why: "I binære trær har interne noder ett eller to barn." }, { A: { t: "intern", c: CL.cmp }, B: { t: "intern", c: CL.cmp }, C: { t: "intern", c: CL.cmp }, F: { t: "intern", c: CL.cmp } });
  push({ banner: "Dybde: antall kanter fra rota", what: "Dybden til en node er antall kanter fra rota. Dybde 0: A. Dybde 1: B og C. Dybde 2: D, E og F. Dybde 3: G.", why: "Dybde er et egenskap per node. Den er høyest for G." }, { A: { t: "0", c: CL.ptr }, B: { t: "1", c: CL.ptr }, C: { t: "1", c: CL.ptr }, D: { t: "2", c: CL.ptr }, E: { t: "2", c: CL.ptr }, F: { t: "2", c: CL.ptr }, G: { t: "3", c: CL.ptr } });
  push({ banner: "Høyde = 3: lengste sti fra rota til en løvnode", what: "Høyden til treet er maksimal dybde. Stien A → C → F → G er lengst, så høyden er 3.", why: "Høyden bestemmer hvor lang en søkevei kan bli." }, { A: { t: "h", c: CL.ok }, C: { t: "h", c: CL.ok }, F: { t: "h", c: CL.ok }, G: { t: "h", c: CL.ok } });
  return out;
})();
export function SimTreeTerms() {
  return (
    <SimPlayer title="Trebegreper: rot, løv, intern node, dybde og høyde" steps={TT_STEPS} codeLines={null}
      intro={"Et rotfast tre er et tre der én node er valgt som rot. Alle kanter peker nedover, fra forelder til barn. Figuren går gjennom begrepene ett om gangen, med samme tre hele veien."}
      start={<div className="small">Treet har 7 noder: A, B, C, D, E, F og G. Kantene (forelder → barn) er A → B, A → C, B → D, B → E, C → F og F → G. Hver node har én forelder, bortsett fra A.</div>}
      varNotes={[["rot", "noden uten forelder (her A)"], ["løv", "node uten barn"], ["intern", "node som ikke er løv"], ["dybde", "antall kanter fra roten ned til noden"], ["høyde", "største dybde i treet (her 3)"]]}
      legend={[[CL.ptr, "Dybde"], [CL.ok, "Løv / høyde"], [CL.cmp, "Intern"]]}
      render={st => <AlgoBoard h={st.h} items={st.tree} arrows={st.edges} />} />
  );
}

