// Migrert fra TDT4120-artifacten (22-lec3-splitt-og-hersk.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { CL } from "../shared/felles-algoritmefigurer";
import { AlgoPlayer, QS_CODE, RQ_CODE, SimBisect, SimMerge } from "../shared/felles-simuleringer-clrs";
import { MstPseudo } from "../forelesning-09/lec9";

// ---------- Forelesning 3: Splitt og hersk (ordinært eksamenspensum) ----------
// Pensum: Innledning del II, kap. 2.3, 4 (innl. og 4.3–4.5), 7 (Quicksort), App. C og D.
// Kilder: pensumheftet 2026, lysark forelesn03, øving 3 med løsning (lf-03), eksamener 2024–2026.

export const C3 = { pivot: "#f97316", i: "#a855f7", j: "#3b82f6", done: "#22c55e", cur: "#f59e0b", mov: "#ec4899", grey: "#cbd5e1", write: "#14b8a6" };

export function addLab(obj, idx, s, n) {
  if (idx < 0 || idx >= n) return;
  obj[idx] = obj[idx] ? obj[idx] + "," + s : s;
}

// Tabell der hvert element har indeks (1-basert, som i pensumet), verdi og en farget kant.
export function Cells({ a, role, below, size, idx }) {
  const w = size || 46;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center", margin: "8px 0" }}>
      {a.map((v, k) => {
        const c = role[k] || "#94a3b8";
        return (
          <div key={k} style={{ textAlign: "center", minWidth: w }}>
            {idx !== false && <div style={{ fontSize: 11, color: "var(--muted)" }}>{k + 1}</div>}
            <div style={{ width: w, height: w, lineHeight: w + "px", borderRadius: 10, border: "3px solid " + c, background: "var(--surface)", fontWeight: 800, fontSize: w > 40 ? 18 : 15, color: "var(--fg)" }}>{v}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: c, minHeight: 16 }}>{(below && below[k]) || ""}</div>
          </div>
        );
      })}
    </div>
  );
}

// Quicksort som rekursjonstre. Hver deltabell er en egen node. Under en splitt: venstre del, pivot i midten, høyre del.
// Rekkefølgen i delene er den PARTITION-algoritmen gir (samme som figuren).
export const QT_COLS = ["#db2777"];   // pivot x er rosa, som variabelen x i kodepanelet (v-n)
export const QT_TINT = { "#2563eb": "#dbeafe", "#dc2626": "#fee2e2", "#16a34a": "#dcfce7", "#9333ea": "#f3e8ff", "#0d9488": "#ccfbf1", "#ea580c": "#ffedd5", "#db2777": "#fce7f3", "#ca8a04": "#fef9c3" };
export const QT_NAME = { "#2563eb": "nb", "#dc2626": "nr", "#16a34a": "ng", "#9333ea": "np", "#0d9488": "nt", "#ea580c": "no", "#db2777": "nk", "#ca8a04": "na" };
export function qtSteps(A, rnd) {
  // Foreldrenoden står urørt. Tallene leses ett og ett, og faller ned til venstre eller høyre barnenode.
  // Plassen i barnenoden er den PARTITION gir (samme rekkefølge som figuren).
  // rnd (valgfri, gir tall mellom 0 og 1): velger pivot tilfeldig. Det valgte tallet byttes bakerst i en arbeidskopi,
  // og arbeidskopien partisjoneres. Foreldrenoden står fortsatt urørt.
  // Hvert steg markerer linjen i pseudokoden. L er prefikset for linjene: QS1–QS4 eller R1–R4.
  // p, r, q, i og j er absolutte posisjoner i hele tabellen (1–9), slik som i pseudokoden.
  const steps = [], T = {};
  let nid = 0, cmp = 0, colNo = 0, curWork = null, cur = null;
  const L = rnd ? "R" : "QS";
  const QN = rnd ? "RANDOMIZED-QUICKSORT" : "QUICKSORT";
  const newNode = (arr, kind, lab, filled, p, r) => {
    const id = ++nid;
    T[id] = { arr: arr.slice(), kind, lab: lab || null, col: null, j: null, pv: null, done: false, L: null, P: null, R: null, filled: arr.map(() => !!filled), p, r };
    return id;
  };
  const snap = o => {
    const nodes = {};
    Object.keys(T).forEach(k => { const n = T[k]; nodes[k] = Object.assign({}, n, { arr: n.arr.slice(), filled: n.filled.slice() }); });
    steps.push(Object.assign({ line: null, banner: null, what: "", why: "", cond: "", vars: [], counters: [["Sammenligninger", cmp]], nodes, root: 1, work: curWork ? curWork.slice() : null, active: cur }, o));
  };
  // Kall på en tom deltabell (p > r): ingen node, bare basistilfellet.
  const emptyCall = (k, p, r) => {
    cur = null;
    snap({ line: `${L}${k}`, banner: `${QN}(A, ${p}, ${r}): kallet på en tom deltabell`, what: "Det er ingen tall å dele.", why: "", vars: [["p", p, "v-p"], ["r", r, "v-r"]] });
    snap({ line: `${L}1`, banner: `p = ${p} og r = ${r}: if p < r er falsk`, what: "Basistilfellet: en tom deltabell deles ikke videre.", why: "", vars: [["p", p, "v-p"], ["r", r, "v-r"]] });
  };
  newNode(A, "node", null, true, 1, A.length);
  snap({ banner: "Rot-noden: hele tabellen", what: `Noden er [${A.join(", ")}]. Den blir stående uendret.`, why: "Vi leser tallene ett og ett og bestemmer hvor de havner.", vars: [["p", 1, "v-p"], ["r", A.length, "v-r"]] });
  function split(id) {
    const n = T[id], arr = n.arr;
    cur = id;
    const pA = n.p, rA = n.r;   // absolutte grenser for deltabellen
    if (arr.length === 1) {
      n.kind = "leaf"; n.done = true;
      snap({ line: `${L}1`, banner: `[${arr[0]}] har ett element: if p < r er falsk`, what: `Ett tall: {{ng:${arr[0]}}} står allerede på sin plass. Deltabellen deles ikke videre.`, why: "Basistilfellet.", vars: [["p", pA, "v-p"], ["r", rA, "v-r"]] });
      return;
    }
    const last = arr.length - 1;
    snap({ line: `${L}1`, banner: `Deltabell [${arr.join(", ")}]: if p < r er sann`, what: "Mer enn ett element, så vi deler.", why: "", vars: [["p", pA, "v-p"], ["r", rA, "v-r"]] });
    const pick = rnd ? Math.min(last, Math.floor(rnd() * arr.length)) : last;
    const x = arr[pick];
    n.col = QT_COLS[colNo++ % QT_COLS.length];
    const nc = QT_NAME[n.col] || "nb";
    if (rnd) {
      snap({ line: "R2", banner: "q = RANDOMIZED-PARTITION(A, p, r)", what: "Vi kaller på partisjonen med tilfeldig pivot.", why: "", vars: [["p", pA, "v-p"], ["r", rA, "v-r"]] });
      n.pv = pick;
      snap({ line: "RP1", lexp: `i = RANDOM(p, r): plass ${pA + pick} velges tilfeldig. Tallet {{${nc}:${x}}} blir pivot.`, banner: `Tilfeldig valg: {{${nc}:${x}}} på plass ${pA + pick}`, what: `Pivot er {{${nc}:${x}}}.`, why: "", vars: [["i", pA + pick, "v-i"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
      curWork = arr.slice(); { const t = curWork[pick]; curWork[pick] = curWork[last]; curWork[last] = t; }
      snap({ line: "RP2", lexp: "bytt A[r] og A[i]: det valgte tallet flyttes bakerst i arbeidskopien.", banner: `Bytt {{${nc}:${x}}} bakerst i arbeidskopien`, what: "Arbeidskopien er den som deles. Foreldrenoden står fortsatt urørt.", why: "", vars: [["i", pA + pick, "v-i"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
      snap({ line: "RP3", lexp: "return PARTITION(A, p, r): nå står pivot bakerst.", banner: "return PARTITION(A, p, r)", what: "Vanlig PARTITION gjør resten.", why: "", vars: [["p", pA, "v-p"], ["r", rA, "v-r"]] });
      snap({ line: "P1", lexp: `x = A[r] er {{${nc}:${x}}}: det valgte tallet, nå bakerst.`, banner: `Pivot x = {{${nc}:${x}}}`, what: "Partisjonen gjøres på arbeidskopien.", why: "", vars: [["x", x, "v-n"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
    } else {
      snap({ line: "QS2", banner: "q = PARTITION(A, p, r)", what: "Vi kaller på PARTITION for denne deltabellen.", why: "", vars: [["p", pA, "v-p"], ["r", rA, "v-r"]] });
      n.pv = last;
      snap({ line: "P1", lexp: `x = A[r] er {{${nc}:${x}}}: det høyre ytterste tallet i noden.`, banner: `Pivot x = {{${nc}:${x}}}: tallet helt til høyre i noden`, what: `Noden [${arr.join(", ")}] blir stående. Pivot er {{${nc}:${x}}}.`, why: "", vars: [["x", x, "v-n"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
    }
    // PARTITION-rekkefølgen gir plassene i barnenodene. Med tilfeldig pivot er det arbeidskopien som partisjoneres.
    const wk = curWork ? curWork : arr;
    const rowOf = j => (rnd && j === pick ? last : j);
    const fa = wk.slice(); let ii = -1;
    for (let j = 0; j < last; j++) if (fa[j] <= x) { ii++; const t = fa[ii]; fa[ii] = fa[j]; fa[j] = t; }
    const pl = ii + 1;                       // pivots plass i noden (0-basert)
    { const t = fa[pl]; fa[pl] = fa[last]; fa[last] = t; }
    const q = pA + pl;                        // pivots absolutte plass
    const Lv = fa.slice(0, pl), Rv = fa.slice(pl + 1);
    const Lid = Lv.length ? newNode(Lv, "node", `≤ [[${nc}:${x}]]`, false, pA, q - 1) : null;
    const Pid = newNode([x], "pivot", null, false, q, q); T[Pid].col = n.col;
    const Rid = Rv.length ? newNode(Rv, "node", `> [[${nc}:${x}]]`, false, q + 1, rA) : null;
    n.L = Lid; n.P = Pid; n.R = Rid;
    let iA = pA - 1;                          // i = p − 1
    snap({ line: "P2", lexp: "i = p − 1: den lille delen er tom ennå.", banner: `Barnenodene under er tomme. Vi leser tallene fra venstre`, what: `Når alle tallene er lest, blir det ${Lv.length} tall til venstre og ${Rv.length} til høyre.`, why: "", vars: [["x", x, "v-n"], ["i", iA, "v-i"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
    for (let j = 0; j < last; j++) {
      const ri = rowOf(j), v = wk[j], jA = pA + j;   // j og i er absolutte posisjoner
      n.j = ri;
      snap({ line: "P3", lexp: "for j: {{j:A[j]}} er neste tall som leses. Noden står urørt.", banner: `Les {{j:A[j]}} = {{j:${v}}}`, what: `Vi leser {{j:${v}}}.`, vars: [["x", x, "v-n"], ["i", iA, "v-i"], ["j", jA, "v-j"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
      const le = v <= x; cmp++;
      snap({ line: "P4", lexp: `Er {{j:A[j]}} ≤ {{${nc}:${x}}}?`, banner: `{{j:${v}}} ≤ {{${nc}:${x}}}?`, cond: `{{j:${v}}} ≤ {{${nc}:${x}}}? ${le ? "Ja" : "Nei"}`, what: le ? `Ja: {{j:${v}}} faller ned til venstre.` : `Nei: {{j:${v}}} er større enn {{${nc}:${x}}}, og faller ned til høyre.`, vars: [["x", x, "v-n"], ["i", iA, "v-i"], ["j", jA, "v-j"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
      const target = le ? Lid : Rid;
      const slot = le ? fa.indexOf(v) : fa.indexOf(v) - (pl + 1);
      T[target].filled[slot] = true;
      if (le) {
        iA = iA + 1;
        snap({ line: "P5", lexp: "i = i + 1: grensen for den lille delen flyttes ett steg til høyre.", banner: `i = i + 1`, what: `{{j:${v}}} er den nyeste i den lille delen.`, vars: [["x", x, "v-n"], ["i", iA, "v-i"], ["j", jA, "v-j"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
        snap({ line: "P6", lexp: "bytt A[i] og A[j]: {{j:A[j]}} flyttes inn i den lille delen.", banner: `{{j:${v}}} havner i venstre node, plass ${slot + 1}`, what: `Kopien av {{j:${v}}} faller ned. Foreldrenoden er uendret.`, vars: [["x", x, "v-n"], ["i", iA, "v-i"], ["j", jA, "v-j"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
      } else {
        snap({ line: "P4", banner: `{{j:${v}}} havner i høyre node, plass ${slot + 1}`, what: `Kopien av {{j:${v}}} faller ned. Foreldrenoden er uendret.`, vars: [["x", x, "v-n"], ["i", iA, "v-i"], ["j", jA, "v-j"], ["p", pA, "v-p"], ["r", rA, "v-r"]] });
      }
    }
    n.j = null;
    T[Pid].filled[0] = true;
    const vq = [["x", x, "v-n"], ["i", iA, "v-i"], ["q", q, "v-q"], ["p", pA, "v-p"], ["r", rA, "v-r"]];
    snap({ line: "P7", lexp: `bytt A[i + 1] og A[r]: pivot {{${nc}:${x}}} settes på sin plass.`, banner: `Pivot {{${nc}:${x}}} settes inn mellom delene`, what: "Pivot står nå på sin endelige plass.", why: "", vars: vq });
    snap({ line: "P8", lexp: `return i + 1: pivot {{${nc}:${x}}} står mellom delene.`, banner: `Pivot {{${nc}:${x}}} står alene midt mellom de to nodene`, what: `Venstre: [${Lv.join(", ")}]. Pivot: {{${nc}:${x}}}. Høyre: [${Rv.join(", ")}].`, why: "Hver node får sin egen splitt videre.", vars: vq });
    curWork = null;
    n.done = true;
    // Linje 3: rekursivt kall på venstre del. Hele kallet gjennomføres før linje 4.
    if (Lid) { cur = Lid; snap({ line: `${L}3`, banner: `${QN}(A, p, q − 1): venstre deltabell [${Lv.join(", ")}]`, what: "Vi jobber nå med venstre node.", why: "", vars: [["p", pA, "v-p"], ["r", q - 1, "v-r"]] }); split(Lid); }
    else emptyCall(3, pA, q - 1);
    // Linje 4: rekursivt kall på høyre del.
    if (Rid) { cur = Rid; snap({ line: `${L}4`, banner: `${QN}(A, q + 1, r): høyre deltabell [${Rv.join(", ")}]`, what: "Når venstre del er ferdig, jobber vi med høyre node.", why: "", vars: [["p", q + 1, "v-p"], ["r", rA, "v-r"]] }); split(Rid); }
    else emptyCall(4, q + 1, rA);
  }
  split(1);
  cur = null;
  snap({ line: null, banner: "Alle nodene er blad. Tabellen er sortert", what: "Lest fra venstre til høyre gir bladene den sorterte tabellen.", why: "", sorted: A.slice().sort((x, y) => x - y) });
  return steps;
}

export function QtNode({ T, id, labelColor, label, active }) {
  const n = id ? T[id] : null;
  const arrRef = React.useRef(null), rowRef = React.useRef(null), lRef = React.useRef(null), rRef = React.useRef(null);
  const [arrows, setArrows] = React.useState([]);
  const hasKids = !!(n && (n.L || n.R) && n.kind !== "pivot");
  // Piler fra foreldrenodens rad ned til venstre og høyre barnenode (pivot-noden får ingen pil)
  React.useLayoutEffect(() => {
    if (!hasKids || !rowRef.current || !arrRef.current) { setArrows(prev => (prev.length ? [] : prev)); return; }
    const rr = rowRef.current.getBoundingClientRect(), ar = arrRef.current.getBoundingClientRect();
    const px = ar.left + ar.width / 2 - rr.left;
    const out = [];
    if (n.L && lRef.current) { const b = lRef.current.getBoundingClientRect(); out.push({ x: px, x2: b.left + b.width / 2 - rr.left }); }
    if (n.R && rRef.current) { const b = rRef.current.getBoundingClientRect(); out.push({ x: px, x2: b.left + b.width / 2 - rr.left }); }
    setArrows(prev => (JSON.stringify(prev) === JSON.stringify(out) ? prev : out));
  });
  if (!n) return <div style={{ width: 52 }} />;
  const isPivotNode = n.kind === "pivot";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 52 }}>
      <div style={{ minHeight: 20, fontSize: 14, fontWeight: 800, color: labelColor || "var(--fg)", whiteSpace: "nowrap" }}>{rt(label || "")}</div>
      <div ref={arrRef} style={{ display: "flex", gap: 4, borderRadius: 9, outline: (active != null && String(active) === String(id)) ? "3px solid #f59e0b" : "none", outlineOffset: 4 }}>
        {n.arr.map((v, k) => {
          if (!n.filled[k]) return <div key={k} style={{ width: 38, height: 38, boxSizing: "border-box", border: "2px dashed #94a3b8", borderRadius: 7 }} />;
          let c = null, bg = undefined;
          // Pivot som står alene i sin rad er på endelig plass: grønn. Pivoten i en deltabell er rosa (under).
          if (isPivotNode) { c = "#16a34a"; bg = "#dcfce7"; }
          else if (n.col && k === n.pv) { c = n.col; bg = QT_TINT[n.col]; }
          if (n.j !== null && k === n.j) { c = CL.piv; bg = "#ffedd5"; }
          if (n.kind === "leaf" && !c) { c = "#16a34a"; bg = "#dcfce7"; }
          return (
            <div key={k} style={{ width: 38, height: 38, boxSizing: "border-box", border: "3px solid " + (c || "#64748b"), borderRadius: 7, background: bg || "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "var(--fg)" }}>{v}</div>
          );
        })}
      </div>
      {hasKids && (
        <div ref={rowRef} style={{ position: "relative", display: "flex", alignItems: "flex-start", gap: 6, marginTop: 14 }}>
          <svg width="100%" height="14" style={{ position: "absolute", left: 0, top: -14, overflow: "visible", pointerEvents: "none" }}>
            <defs>
              <marker id="qtarr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" fill="#475569" />
              </marker>
            </defs>
            {arrows.map((ar, k) => <line key={k} x1={ar.x} y1={0} x2={ar.x2} y2={13} stroke="#475569" strokeWidth="2" markerEnd="url(#qtarr)" />)}
          </svg>
          <div ref={lRef}><QtNode T={T} id={n.L} labelColor={n.col} label={n.L ? T[n.L].lab : null} active={active} /></div>
          <div><QtNode T={T} id={n.P} active={active} /></div>
          <div ref={rRef}><QtNode T={T} id={n.R} labelColor={n.col} label={n.R ? T[n.R].lab : null} active={active} /></div>
        </div>
      )}
    </div>
  );
}
export const QT_STEPS = qtSteps([9, -3, 5, 2, 6, 8, -6, 1, 3]);
// Skalerer treet ned, slik at det får plass i kolonnen uten vannrett rulling. Brukes av begge Quicksort-simuleringene.
function TreeFit({ children }) {
  const outer = React.useRef(null), inner = React.useRef(null);
  const [z, setZ] = React.useState(1);
  React.useLayoutEffect(() => {
    const measure = () => {
      const o = outer.current, i = inner.current;
      if (!o || !i) return;
      const have = o.clientWidth;
      const need = i.getBoundingClientRect().width / z;   // bredde uten zoom
      const s = need > have ? Math.max(0.45, have / need) : 1;
      if (Math.abs(s - z) > 0.001) setZ(s);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (outer.current) ro.observe(outer.current);
    return () => ro.disconnect();
  });
  return (
    <div ref={outer} style={{ width: "100%" }}>
      <div ref={inner} style={{ display: "flex", justifyContent: "flex-start", width: "max-content", zoom: z }}>
        {children}
      </div>
    </div>
  );
}

export function QsTreeSim() {
  return (
    <AlgoPlayer title="Quicksort: rekursjonstreet, steg for steg" steps={QT_STEPS} codeLines={QS_CODE} fit
      legend={[[CL.piv, "j"], [CL.cur, "i (lille del)"], [CL.ok, "Blad"]]}
      intro={"Hver deltabell er en node. Pivot er tallet helt til høyre i noden. Under splitten blir venstre del til venstre, pivot står i midten, og høyre del til høyre."}
      render={st => (
        <div className="tree-scroll" style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 12, background: "var(--surface)", padding: "10px 8px" }}>
          <TreeFit>
            <QtNode T={st.nodes} id={st.root} active={st.active} />
          </TreeFit>
          {st.sorted && (
            <div style={{ marginTop: 18, borderTop: "1px dashed var(--line)", paddingTop: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#16a34a", marginBottom: 6 }}>Sortert tabell</div>
              <div style={{ display: "flex", gap: 4 }}>
                {st.sorted.map((v, k) => <div key={k} style={{ width: 38, height: 38, boxSizing: "border-box", border: "3px solid #16a34a", borderRadius: 7, background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "#166534" }}>{v}</div>)}
              </div>
            </div>
          )}
        </div>
      )} />
  );
}

// Randomized-Quicksort: samme tre, samme starttabell og samme fargeregler som QsTreeSim. Bare pivotvalget er tilfeldig.
// Tallfølgen er fast, så simuleringen kan gjentas. Arbeidskopien vises over treet.
export const QT_RAND_SEQ = [0.7, 0.2, 0.5, 0.9, 0.1, 0.4, 0.6, 0.3, 0.8, 0.05, 0.55, 0.25];
export const QT_RAND_STEPS = (() => { let k = 0; return qtSteps([9, -3, 5, 2, 6, 8, -6, 1, 3], () => QT_RAND_SEQ[k++ % QT_RAND_SEQ.length]); })();
export function QsRandSim() {
  // Første kjøring bruker fast tallfølge, så figuren er den samme hver gang. "Ny tilfeldig kjøring" bruker Math.random.
  const [run, setRun] = React.useState(0);
  const steps = React.useMemo(() => (run === 0 ? QT_RAND_STEPS : qtSteps([9, -3, 5, 2, 6, 8, -6, 1, 3], Math.random)), [run]);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}>
        <button onClick={() => setRun(r => r + 1)} style={{ minHeight: 34 }}>Ny tilfeldig kjøring</button>
      </div>
      <AlgoPlayer key={run} title="Randomized-Quicksort: tilfeldig pivot, samme tre" steps={steps} codeLines={RQ_CODE} fit
        legend={[[CL.piv, "j"], [CL.cur, "i (lille del)"], [CL.ok, "Blad"]]}
        intro={"Samme tre og samme starttabell som Quicksort. Eneste forskjell er at pivot velges tilfeldig i hver deltabell."}
        render={st => (
          <div className="tree-scroll" style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 12, background: "var(--surface)", padding: "10px 8px" }}>
            {st.work && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "var(--muted)", marginBottom: 4 }}>Arbeidskopi (RANDOMIZED-PARTITION)</div>
                <div style={{ display: "flex", gap: 4 }}>
                  {st.work.map((v, k) => <div key={k} style={{ width: 38, height: 38, boxSizing: "border-box", border: "3px solid " + (k === st.work.length - 1 ? "#db2777" : "#64748b"), borderRadius: 7, background: k === st.work.length - 1 ? "#fce7f3" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "var(--fg)" }}>{v}</div>)}
                </div>
              </div>
            )}
            <TreeFit>
              <QtNode T={st.nodes} id={st.root} active={st.active} />
            </TreeFit>
            {st.sorted && (
              <div style={{ marginTop: 18, borderTop: "1px dashed var(--line)", paddingTop: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#16a34a", marginBottom: 6 }}>Sortert tabell</div>
                <div style={{ display: "flex", gap: 4 }}>
                  {st.sorted.map((v, k) => <div key={k} style={{ width: 38, height: 38, boxSizing: "border-box", border: "3px solid #16a34a", borderRadius: 7, background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "#166534" }}>{v}</div>)}
                </div>
              </div>
            )}
          </div>
        )}
      />
    </div>
  );
}

// Kjøretid med enkle figurer. Hver rad er ett nivå i treet; tallene er antall tall i hver node.
export function QsCase({ title, color, rows, note, formula }) {
  return (
    <div style={{ flex: "1 1 200px", minWidth: 180, border: "1px solid var(--line)", borderRadius: 12, padding: "10px 12px", background: "var(--surface)" }}>
      <div style={{ fontWeight: 800, color, marginBottom: 6 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        {rows.map((row, r) => (
          <div key={r} style={{ display: "flex", gap: 6 }}>
            {row.map((g, k) => (
              <div key={k} style={{ display: "flex", gap: 2 }}>
                {Array.from({ length: g }).map((_, i) => <div key={i} style={{ width: 14, height: 14, boxSizing: "border-box", border: "2px solid " + color, borderRadius: 3, background: "#fff" }} />)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, fontSize: 14 }}>{rt(note)}</div>
      <div style={{ marginTop: 4, fontWeight: 800 }}>{rt(formula)}</div>
    </div>
  );
}
export function QsRuntimeFig() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "12px 0" }}>
      <QsCase title="Beste tilfelle" color="#16a34a" rows={[[15], [7, 7], [3, 3, 3, 3], [1, 1, 1, 1, 1, 1, 1, 1]]}
        note="Pivot deler i to omtrent like store deler. Hver deling halverer størrelsen, så det er lg n nivåer, og hvert nivå koster Θ(n)." formula={"$\\Theta(n \\lg n)$"} />
      <QsCase title="Gjennomsnittlig" color="#16a34a" rows={[[8], [3, 4], [1, 1, 1, 2]]}
        note="Tilfeldig pivot deler ofte ganske jevnt. Forventet tid er som i beste tilfelle." formula={"$\\Theta(n \\lg n)$"} />
      <QsCase title="Verste tilfelle" color="#dc2626" rows={[[8], [7], [6], [5], [4], [3], [2], [1]]}
        note="Pivot er alltid minst eller størst, så den ene delen er tom. Med tilfeldig pivot er dette sjeldent." formula={"$n + (n-1) + \\ldots + 1 = \\Theta(n^2)$"} />
    </div>
  );
}

export function DCSkjema() {
  const boks = [
    { h: "1. Del", t: "Del instansen i mindre delinstanser, ofte to like store.", c: "var(--blue)" },
    { h: "2. Løs", t: "Løs hver delinstans rekursivt. Når den er liten nok, løs den direkte (grunntilfelle).", c: "var(--purple)" },
    { h: "3. Kombiner", t: "Sett løsningene sammen til en løsning for hele instansen.", c: "var(--green)" }
  ];
  return (
    <div className="grid2">
      {boks.map((b, k) => (
        <div key={k} className="card" style={{ borderTop: "6px solid " + b.c }}>
          <b style={{ color: b.c }}>{b.h}</b>
          <p>{b.t}</p>
        </div>
      ))}
    </div>
  );
}

// Induksjonsstigen: samme trinn om og om igjen, så det er nok å vise ett trinn.
export function Induksjon() {
  return (
    <ol className="plain">
      <li><b>Grunntilfellet:</b> vis at det stemmer for det minste tilfellet, for eksempel n = 1.</li>
      <li><b>Antakelsen:</b> anta at det stemmer for alle mindre tilfeller.</li>
      <li><b>Det neste tilfellet:</b> del problemet, bruk antakelsen på delene, og sett sammen. Da vet vi at det stemmer for hele problemet.</li>
    </ol>
  );
}

// ---------- Rekursjonstrær ----------
// ---------- Masterteoremet: farger og fullstendige løsninger ----------
// Fargeskjema for matematikken. Tall som erstatter en variabel får samme farge som variabelen.
export const MK = { a: "#0d9488", b: "#ea580c", f: "#db2777", c: "#7c3aed", d: "#ca8a04", k: "#92400e", e: "#64748b", g: "#0e7490", t1: "#2563eb", t2: "#b45309", t3: "#16a34a" };
// MathJax-farge i RGB (0 til 1), slik at \textcolor[rgb]{...} virker
export const mcRgb = hex => [1, 3, 5].map(i => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)).join(",");
export const mc = (key, s) => "\\textcolor[rgb]{" + mcRgb(MK[key]) + "}{" + s + "}";
export const Ta = s => mc("a", s), Tb = s => mc("b", s), Tf = s => mc("f", s), Tc = s => mc("c", s);
export const Td = s => mc("d", s), Tk = s => mc("k", s), Te = s => mc("e", s), Tg = s => mc("g", s);

export function MtMath({ lines }) {
  // Hver linje er en egen matematisk linje (ingen tykk bakgrunn)
  return <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>{lines.map((s, j) => <TeX key={j} block s={s} />)}</div>;
}

// Fullstendig løsning: nummererte steg, alle synlige samtidig. Hvert steg viser hva vi skal finne,
// den generelle formelen, formelen med verdiene satt inn, mellomregningen og resultatet.
export function MSol({ steps }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {steps.map((st, j) => (
        <div key={j} style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 12, borderLeft: "3px solid var(--line)" }}>
          <div style={{ fontWeight: 800 }}>{rt("Steg " + (j + 1) + ": " + st.h)}</div>
          {st.goal && <div className="small">{rt("Vi skal finne: " + st.goal)}</div>}
          {st.rows.map((r, q) => (
            <div key={q} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {r.lab && <div className="small muted">{rt(r.lab)}</div>}
              <TeX block s={r.m} />
            </div>
          ))}
          {st.res && <div style={{ fontWeight: 800 }}>{rt("Resultat: " + st.res)}</div>}
        </div>
      ))}
    </div>
  );
}

// Illustrasjonene for de tre tilfellene: hvert nivå i treet koster a^i · f(n/b^i).
// Stolpene viser hvor kostnaden ligger, og det forklarer kjøretiden.
export const MT_FIG = [
  { kase: 1, a: 3, b: 2, d: 1, n: 8, why: "Kostnaden per nivå vokser nedover, så bunnen dominerer: $\\Theta(n^{" + Tc("c") + "})$." },
  { kase: 2, a: 2, b: 2, d: 1, n: 8, why: "Hvert nivå koster like mye. Det er $\\lg n$ nivåer, så $\\Theta(n\\lg n)$." },
  { kase: 3, a: 2, b: 2, d: 2, n: 8, why: "Kostnaden per nivå synker nedover, så toppen dominerer: $\\Theta(" + Tf("f(n)") + ")$." }
];
// Regneeksempel som kan åpnes og lukkes. Tittelen og oppgaven er synlige når den er lukket.
// Hele løsningen vises samtidig når den åpnes, med formler, mellomregninger, figurer og farger.
export function Eks({ tittel, children }) {
  return (
    <details className="exam-fold">
      <summary><span>{rt(tittel)}</span></summary>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: "12px 4px 4px" }}>{children}</div>
    </details>
  );
}
export function MtCaseFig({ fig }) {
  const { kase, a, b, d, n } = fig;
  const levels = Math.round(Math.log(n) / Math.log(b)) + 1;
  const rows = [];
  for (let i = 0; i < levels; i++) {
    const fv = Math.pow(n / Math.pow(b, i), d);
    rows.push({ i, fv, cost: Math.pow(a, i) * fv });
  }
  const maxC = Math.max(...rows.map(r => r.cost));
  const colHex = kase === 1 ? MK.t1 : kase === 2 ? MK.t2 : MK.t3;
  const intro = "T(n) = " + Ta(String(a)) + "\\,T\\!\\left(\\frac{n}{" + Tb(String(b)) + "}\\right) + " + Tf("n^{" + d + "}");
  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontWeight: 800, color: colHex }}>{rt("Tilfelle " + kase + ": " + (kase === 1 ? "bunnen av treet dominerer" : kase === 2 ? "like mye på hvert nivå" : "toppen av treet dominerer"))}</div>
      <TeX block s={intro} />
      <div className="small">{rt("Nivå $i$ koster $" + Ta("a") + "^{i} \\cdot " + Tf("f(n/b^{i})") + "$. Her er $n = " + n + "$.")}</div>
      {rows.map(r => (
        <div key={r.i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 230 }}><TeX s={Ta(String(a)) + "^{" + r.i + "} \\cdot " + Tf(String(r.fv)) + " = " + r.cost} /></div>
          <div style={{ flex: 1, height: 14, background: "var(--line)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ width: (r.cost / maxC) * 100 + "%", height: "100%", background: colHex }} />
          </div>
        </div>
      ))}
      <div>{rt(fig.why)}</div>
    </div>
  );
}

// Viser utregningen steg for steg: ett steg per linje.
export function Steg({ lines, style }) {
  return <div className="rule" style={{ lineHeight: 1.9, margin: 0, ...style }}>{lines.map((x, i) => <div key={i}>{rt(x)}</div>)}</div>;
}
// Tegningen av treet: ett nivå per linje, boksene i midten og kostnaden til høyre.
export function Figur({ rows, total, style }) {
  return (
    <div className="card" style={{ margin: 0, ...style }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ minWidth: 62, fontSize: 14 }}>{rt(r.label)}</div>
          <div style={{ display: "flex", gap: 3, justifyContent: "center", flex: 1, flexWrap: "nowrap" }}>
            {r.bokser.map((b, k) => <span key={k} style={{ border: "2px solid var(--accent)", borderRadius: 6, padding: "2px 5px", fontWeight: 800, fontSize: 14 }}>{b}</span>)}
          </div>
          <div style={{ minWidth: 64, fontWeight: 700, textAlign: "right", fontSize: 14 }}>{rt(r.kost)}</div>
        </div>
      ))}
      {total && <div style={{ fontWeight: 800, marginTop: 4 }}>{rt(total)}</div>}
    </div>
  );
}

// Rekursjonstre som enkle rader: hver boks er ett kall, og kostnaden for raden står til høyre.
export function Treg({ rows, total }) {
  return (
    <div className="card" style={{ margin: "8px 0", textAlign: "center" }}>
      {rows.map((r, i) => (
        <div key={i} style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            {r.bokser.map((b, k) => <span key={k} style={{ border: "2px solid var(--accent)", borderRadius: 8, padding: "4px 10px", fontWeight: 800, minWidth: 34 }}>{b}</span>)}
            <span style={{ marginLeft: 12, fontWeight: 800 }}>{rt(r.kost)}</span>
          </div>
          <div className="small muted">{rt(r.label)}</div>
        </div>
      ))}
      {total && <div style={{ fontWeight: 800, marginTop: 4 }}>{rt(total)}</div>}
    </div>
  );
}

// Formel, tegning og kostnad på samme linje: ett nivå per linje.
export function Parvis({ rows, total }) {
  return (
    <div className="card" style={{ margin: "8px 0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: "8px 14px", alignItems: "center" }}>
        {rows.map((r, i) => (
          <React.Fragment key={i}>
            <div>{rt(r.formel)}</div>
            <div style={{ display: "flex", gap: 3, justifyContent: "center", flexWrap: "nowrap" }}>
              {r.bokser.map((b, k) => <span key={k} style={{ border: "2px solid var(--accent)", borderRadius: 6, padding: "2px 5px", fontWeight: 800, fontSize: 14 }}>{b}</span>)}
            </div>
            <div style={{ fontWeight: 700, minWidth: 70, textAlign: "right" }}>{rt(r.kost)}</div>
          </React.Fragment>
        ))}
      </div>
      {total && <div style={{ fontWeight: 800, marginTop: 8 }}>{rt(total)}</div>}
    </div>
  );
}

// ---------- Tema ----------
export const LECTURE3 = {
  no: "3", title: "Splitt og hersk (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Hva er splitt og hersk?", C: function T3t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Løse rekurrenser med substitusjon, rekursjonstre, masterteoremet og iterasjonsmetoden (C6, C7). Finne kjøretiden til Merge-Sort, Quicksort og Bisect (C3–C5).")}</div><div><b>Må forstå:</b> {rt("Rekursiv dekomponering og induksjon over delinstanser (C1), og hvorfor splitt og hersk gir raskere algoritmer (C2).")}</div></div>
            <ul className="plain">
              <li><b>Rekursjon:</b> {rt("en metode som kaller seg selv på et mindre problem.")}</li>
              <li><b>Grunntilfelle:</b> {rt("det minste problemet, som vi svarer direkte på.")}</li>
              <li><b>T(n):</b> {rt("antall steg for et problem med $n$ tall.")}</li>
            </ul>
            <DCSkjema />
            <div className="rule"><b>Rekurrens:</b> {rt("en oppskrift for $T(n)$ med $T$ for mindre problemer, for eksempel $T(n) = 2\\,T(\\frac{n}{2}) + n$.")}</div>
            <div className="rule"><b>Det vi må vise:</b> {rt("at vi kan dele i mindre instanser, og at vi kan kombinere de antatt korrekte delløsningene til en korrekt løsning. Delinstansene er uavhengige og overlapper ikke, men det kan være flere enn to.")}</div>
            <div className="rule"><b>Samme som induksjon:</b> {rt("vi reduserer til mindre instanser helt til vi treffer grunntilfellet. Så løser vi grunntilfellet, og bygger oppover igjen.")}</div>
            <div className="rule"><b>Flere delinstanser:</b> {rt("vi kan også dele i flere delinstanser, ikke bare to. Antall delinstanser er $a$, og hver er $1/b$ av størrelsen.")}</div>
          </div>
        );
      }
    },
    {
            id: 2, title: "Rekurrenser", C: function T3t2() {
        return (
          <div>
            <h3>1. Hva er en rekurrens?</h3>
            <div className="rule">{rt("En rekurrens er en formel for hvor mye arbeid $T(n)$ en rekursiv algoritme gjør på et problem med $n$ tall. Den bruker $T$ for de mindre kallene, og den trenger et grunntilfelle, for eksempel $T(1) = 1$.")}</div>
            <div className="rule"><b>Algoritmisk rekurrens:</b> {rt("grunntilfellet har konstant størrelse, og rekursjonen stopper etter et endelig antall kall. Det antar vi når ikke annet er sagt.")}</div>
            <div className="rule"><b>Mål:</b> {rt("Gå fra en rekurrens til et enkelt svar, for eksempel $\\Theta(n\\lg n)$. Det gjør vi med rekursjonstre, substitusjon eller iterasjon. Masterteoremet (tema 6) er en fjerde snarvei for en bestemt form.")}</div>

            <h3>2. Slik setter du opp rekurrensen fra koden</h3>
            <div className="small">{rt("Se på én kjøring av algoritmen, og svar på tre spørsmål. Svarene går rett inn i formelen.")}</div>
            <ol className="plain">
              <li>{rt("Hvor mange rekursive kall gjøres? Det er " + Ta("a") + ".")}</li>
              <li>{rt("Hvor store er kallene? Hvert kall har størrelse " + "$\\frac{n}{" + Tb("b") + "}$" + ", eller $n - 1$ hvis algoritmen bare tar ett element bort.")}</li>
              <li>{rt("Hva koster arbeidet utenfor kallene? Det er " + Tf("f(n)") + ". Konstant arbeid skriver vi som $\\Theta(1)$.")}</li>
            </ol>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kall</th><th>Størrelse</th><th>Arbeid utenfor kallene</th><th>Rekurrens</th></tr></thead>
              <tbody>
                <tr><td><b>Bisect</b></td><td>{rt("1")}</td><td>{rt("$\\frac{n}{2}$")}</td><td>{rt("konstant, $1$")}</td><td>{rt("$T(n) = T(\\frac{n}{2}) + 1$")}</td></tr>
                <tr><td><b>Merge-Sort</b></td><td>{rt("2")}</td><td>{rt("$\\frac{n}{2}$ hver")}</td><td>{rt("flettingen, $n$")}</td><td>{rt("$T(n) = 2\\,T(\\frac{n}{2}) + n$")}</td></tr>
                <tr><td><b>Quicksort</b>, verste</td><td>{rt("1, den andre er tom")}</td><td>{rt("$n - 1$ (pivot ytterst)")}</td><td>{rt("partisjonen, $n$")}</td><td>{rt("$T(n) = T(n - 1) + n$")}</td></tr>
              </tbody>
            </table>
            <div className="small muted">{rt("Konstanten $1$ kan være 2 sammenligninger i stedet for 1. Det endrer ikke svaret i $\\Theta$-notasjon.")}</div>

            <h3>3. Rekursjonstreet med konkrete tall</h3>
            <div className="rule">
              <b>Slik tegner du treet:</b><br />
              {rt("1. Øverst står hele problemet, med størrelse $n$.")}<br />
              {rt("2. Under hver boks tegner du kallene den lager, med størrelsen de får.")}<br />
              {rt("3. Kostnaden for ett kall er arbeidet utenfor kallene. Kostnaden for et nivå er antall bokser · kostnad per boks.")}<br />
              {rt("4. Legg sammen alle nivåene. Det gir totalkostnaden.")}
            </div>

            <h4>{rt("a) Bisect: $T(n) = T(\\frac{n}{2}) + 1$, med $n = 8$")}</h4>
            <Treg rows={[
              { bokser: ["8"], kost: "kostnad $1$", label: "Nivå 1: ett kall med størrelse 8" },
              { bokser: ["4"], kost: "kostnad $1$", label: "Nivå 2: ett kall med størrelse 4" },
              { bokser: ["2"], kost: "kostnad $1$", label: "Nivå 3: ett kall med størrelse 2" },
              { bokser: ["1"], kost: "kostnad $1$", label: "Nivå 4: grunntilfellet, størrelse 1" }
            ]} total={"Sum: $1 + 1 + 1 + 1 = 4 = \\lg 8 + 1$"} />
            <div className="small">{rt("Hvert nivå halverer størrelsen, så nivå $i$ har størrelse $n / 2^{i-1}$. Vi er ferdige når størrelsen er 1. Det gir $\\lg n + 1$ nivåer, og hvert koster 1. Derfor er $T(n) = \\lg n + 1 = \\Theta(\\lg n)$.")}</div>

            <h4>{rt("b) Merge-Sort: $T(n) = 2\\,T(\\frac{n}{2}) + n$, med $n = 8$")}</h4>
            <Treg rows={[
              { bokser: ["8"], kost: "$1 \\cdot 8 = 8$", label: "Nivå 1: ett kall, størrelse 8. Flettingen koster $n = 8$" },
              { bokser: ["4", "4"], kost: "$2 \\cdot 4 = 8$", label: "Nivå 2: to kall, størrelse 4 hver" },
              { bokser: ["2", "2", "2", "2"], kost: "$4 \\cdot 2 = 8$", label: "Nivå 3: fire kall, størrelse 2 hver" },
              { bokser: ["1", "1", "1", "1", "1", "1", "1", "1"], kost: "$8 \\cdot 1 = 8$", label: "Nivå 4: åtte grunntilfelle, størrelse 1" }
            ]} total={"Sum: $8 + 8 + 8 + 8 = 32 = 8\\lg 8 + 8$"} />
            <div className="small">{rt("Nivå $i$ har $2^{i}$ kall med størrelse $n / 2^{i}$. Kostnaden er $2^{i} \\cdot \\frac{n}{2^{i}} = n$ på hvert nivå. Det er $\\lg n + 1$ nivåer, så $T(n) = n\\lg n + n = \\Theta(n\\lg n)$.")}</div>

            <h4>{rt("c) Quicksort i verste tilfelle: $T(n) = T(n - 1) + n$, med $n = 5$")}</h4>
            <Treg rows={[
              { bokser: ["5"], kost: "kostnad $5$", label: "Nivå 1: pivot havner ytterst, så det ene kallet har størrelse 4" },
              { bokser: ["4"], kost: "kostnad $4$", label: "Nivå 2: kallet har størrelse 4. Pivot havner ytterst, så neste kall har størrelse 3" },
              { bokser: ["3"], kost: "kostnad $3$", label: "Nivå 3: størrelse 2" },
              { bokser: ["2"], kost: "kostnad $2$", label: "Nivå 4: størrelse 1" },
              { bokser: ["1"], kost: "kostnad $1$", label: "Nivå 5: grunntilfellet" }
            ]} total={"Sum: $5 + 4 + 3 + 2 + 1 = 15 = \\frac{5 \\cdot 6}{2}$"} />
            <div className="small">{rt("Her er nivåene ikke like store. Treet er en kjede, der hvert nivå er 1 mindre. Summen blir $1 + 2 + \\ldots + n = \\frac{n(n+1)}{2} = \\Theta(n^2)$.")}</div>

            <h3>4. Substitusjon: gjett, og bevis med induksjon</h3>
            <div className="small">{rt("Du gjetter svaret, for eksempel fra et rekursjonstre. Så setter du inn gjetningen i rekurrensen og viser at den holder. Vi antar at $n$ er en potens av 2, så $\\frac{n}{2}$ er et helt tall.")}</div>
            <MSol steps={[
              { h: "Gjett løsningen", goal: "$T(n)$ for Merge-Sort.", rows: [
                { lab: "Fra treet med $n = 8$ fikk vi $32 = 8\\lg 8 + 8$. Gjetning:", m: "T(n) = n\\lg n + n" }
              ]},
              { h: "Induksjonshypotese", goal: "at gjetningen holder for alle mindre tall.", rows: [
                { lab: "Anta at $T(k) = k\\lg k + k$ for alle $k < n$. Vi bruker det for $k = \\frac{n}{2}$.", m: "T\\!\\left(\\frac{n}{2}\\right) = \\frac{n}{2}\\lg\\frac{n}{2} + \\frac{n}{2}" }
              ]},
              { h: "Sett inn i rekurrensen", goal: "$T(n)$.", rows: [
                { lab: "Rekurrensen: $T(n) = 2\\,T(\\frac{n}{2}) + n$", m: "T(n) = 2\\!\\left(\\frac{n}{2}\\lg\\frac{n}{2} + \\frac{n}{2}\\right) + n" }
              ]},
              { h: "Forenkle", goal: "at vi får gjetningen tilbake.", rows: [
                { lab: "Bruk $\\lg\\frac{n}{2} = \\lg n - 1$", m: "T(n) = n(\\lg n - 1) + n + n" },
                { lab: "Regn ut", m: "T(n) = n\\lg n - n + 2n = n\\lg n + n" }
              ], res: "gjetningen holder for store $n$." },
              { h: "Grunntilfellet", goal: "at det stemmer for $n = 1$.", rows: [
                { lab: "$T(1) = 1$, og $1\\lg 1 + 1 = 0 + 1 = 1$", m: "T(1) = 1 = 1\\lg 1 + 1" }
              ], res: "$T(n) = n\\lg n + n = \\Theta(n\\lg n)$." }
            ]} />
            <div className="rule"><b>To korte eksempler:</b><br />
              {rt("$T(n) = T(\\frac{n}{2}) + 1$ med gjetning $\\lg n + 1$: $T(\\frac{n}{2}) = \\lg n - 1 + 1 = \\lg n$, så $T(n) = \\lg n + 1$. Grunntilfellet: $T(1) = 1$.")}<br />
              {rt("$T(n) = T(n - 1) + n$ med gjetning $\\frac{n(n+1)}{2}$: $T(n) = \\frac{(n-1)n}{2} + n = \\frac{n^2 + n}{2}$. Grunntilfellet: $T(1) = 1$.")}
            </div>
            <div className="warn"><b>Felle:</b> {rt("Vær forsiktig med $\\Theta$ og $O$ i induksjonssteget. Hvis du bare skriver $T(n-1) = \\Theta(1)$, og så regner $\\Theta(1) + 1 = \\Theta(1)$, har du ikke vist noe. Bruk en konkret formel, og sjekk grunntilfellet.")}</div>

            <h3>5. Iterasjon: sett inn igjen og igjen</h3>
            <div className="small">{rt("Iterasjon er å sette rekurrensen inn i seg selv, til argumentet er lik grunntilfellet. Det er samme metode som å regne ut noen få trinn for hånd, men generelt.")}</div>
            <MSol steps={[
              { h: "Bisect: $T(n) = T(\\frac{n}{2}) + 1$", goal: "$T(n)$.", rows: [
                { lab: "Første innsetting", m: "T(n) = T\\!\\left(\\frac{n}{2}\\right) + 1" },
                { lab: "Andre innsetting: $T(\\frac{n}{2}) = T(\\frac{n}{4}) + 1$", m: "T(n) = T\\!\\left(\\frac{n}{4}\\right) + 2" },
                { lab: "Etter $k$ innsettinger", m: "T(n) = T\\!\\left(\\frac{n}{2^{k}}\\right) + k" },
                { lab: "Stopp når $\\frac{n}{2^k} = 1$, det vil si $k = \\lg n$", m: "T(n) = T(1) + \\lg n = \\lg n + 1" }
              ], res: "$T(n) = \\lg n + 1 = \\Theta(\\lg n)$." },
              { h: "Merge-Sort: $T(n) = 2\\,T(\\frac{n}{2}) + n$", goal: "$T(n)$.", rows: [
                { lab: "Etter $k$ innsettinger, med $" + Ta("2") + "^{k}$ kall og kostnad $n$ per nivå", m: "T(n) = " + Ta("2") + "^{k}\\,T\\!\\left(\\frac{n}{" + Tb("2") + "^{k}}\\right) + k\\,n" },
                { lab: "Stopp når $\\frac{n}{2^k} = 1$, det vil si $k = \\lg n$, og $2^{k} = n$", m: "T(n) = n\\,T(1) + n\\lg n = n + n\\lg n" }
              ], res: "$T(n) = n\\lg n + n = \\Theta(n\\lg n)$." }
            ]} />

            <h3>6. Hvilken metode skal jeg bruke?</h3>
            <table className="tab">
              <thead><tr><th>Metode</th><th>Bruk den når</th><th>Hva du må gjøre</th></tr></thead>
              <tbody>
                <tr><td><b>Rekursjonstre</b></td><td>{rt("du vil se mønsteret, eller gjette svaret.")}</td><td>{rt("Finn kostnaden per nivå og antall nivåer, og summer.")}</td></tr>
                <tr><td><b>Substitusjon</b></td><td>{rt("du har en gjetning og vil bevise den.")}</td><td>{rt("Anta hypotesen, sett inn, forenkle, sjekk grunntilfellet.")}</td></tr>
                <tr><td><b>Iterasjon</b></td><td>{rt("du vil regne ut en lukket formel direkte.")}</td><td>{rt("Sett inn til argumentet er $1$, og tell.")}</td></tr>
                <tr><td><b>Masterteoremet</b></td><td>{rt("rekurrensen har formen $a\\,T(n/b) + f(n)$.")}</td><td>{rt("Følg de fire stegene i tema 6.")}</td></tr>
              </tbody>
            </table>

            <ExamSection ids={["e25d-14", "e24a-14", "e23d-3a", "e26a-14"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Binærsøk", C: function T3t3() {
        return (
          <div>
            <h3>Oppgaven</h3>
            <div className="rule">{rt("Vi har en sortert liste: $\\langle 2, 5, 8, 12, 16, 23, 38 \\rangle$. Finn plassen til 38.")}</div>
            <div className="rule"><b>Poenget:</b> {rt("Vi leter etter et bestemt tall, og vet ikke hvor det står. Fordi tabellen er sortert, kan vi lete smartere enn å sjekke ett og ett tall.")}</div>
            <h3>Slik gjør vi det</h3>
            <ol className="plain">
              <li>{rt("Finn midten: $q = \\lfloor \\frac{p + r}{2} \\rfloor$. [[amber:p]] er første plass og [[green:r]] siste. Vi runder ned.")}</li>
              <li>{rt("Sammenlign tallet vi leter etter med tallet på midten.")}</li>
              <li>{rt("Er de like, er vi ferdige. Mindre: se på venstre halvdel. Større: se på høyre halvdel.")}</li>
              <li>{rt("Gjenta med halvdelen som er igjen. Stopp når tallet er funnet, eller området er tomt.")}</li>
            </ol>
            <div className="rule"><b>Hvorfor går det?</b> {rt("Listen er sortert, så vi kan kaste hele halvdelen uten å sjekke den.")}</div>
            <SimBisect />
            <h3>Iterativ versjon: Bisect′</h3>
            <p>{rt("Den samme ideen kan skrives uten rekursjon. Det er vanligvis raskere, fordi vi slipper kostnaden ved funksjonskall. Korrektheten og kjøretiden er de samme.")}</p>
            <MstPseudo lines={["BISECT′(A, p, r, v)", "  while p ≤ r", "    q = ⌊(p + r)/2⌋", "    if v == A[q]", "      return q", "    else if v < A[q]", "      r = q − 1", "    else p = q + 1", "  return nil"]} />
            <Eks tittel={"Utregning: hvor mange steg bruker Bisect?"}>
            <MSol steps={[
              { h: "Rekurrensen", goal: "antall steg $T(n)$.", rows: [
                { lab: "Hvert kall gjør én sammenligning, og halverer området: $T(n) = T(\\frac{n}{2}) + 1$", m: "T(n) = T\\!\\left(\\frac{n}{2}\\right) + 1" }
              ]},
              { h: "Størrelsen etter k runder", goal: "størrelsen av området etter $k$ runder.", rows: [
                { lab: "Hver runde halverer området: $n \\to \\frac{n}{2} \\to \\frac{n}{4} \\to \\ldots$", m: "\\text{størrelse etter } k \\text{ runder} = \\frac{n}{2^k}" }
              ]},
              { h: "Når er vi ferdige?", goal: "$k$ når området har 1 tall.", rows: [
                { lab: "Vi er ferdige når området har 1 tall: $\\frac{n}{2^k} = 1$", m: "\\frac{n}{2^k} = 1 \\quad\\Rightarrow\\quad 2^k = n" },
                { lab: "Regel: $\\lg$ er den inverse av $2^k$, så $2^{\\lg n} = n$ og $k = \\lg n$", m: "k = \\lg n" }
              ], res: "$k = \\lg n$ runder." },
              { h: "Med n = 7", goal: "antall runder.", rows: [
                { lab: "Vi finner $\\lg 7$ ved å sammenligne med $2^2 = 4$ og $2^3 = 8$", m: "2^2 = 4 < 7 < 8 = 2^3 \\quad\\Rightarrow\\quad 2 < \\lg 7 < 3" },
                { lab: "Vi runder opp, siden en runde til trengs for å nå 1 tall", m: "\\lg 7 \\approx 2{,}81 \\quad\\Rightarrow\\quad 3 \\text{ runder}" }
              ], res: "3 runder." },
              { h: "Svar", goal: "$T(n)$.", rows: [
                { lab: "Utregning", m: "T(n) = \\Theta(\\lg n)" }
              ], res: "$T(n) = \\Theta(\\lg n)$." }
            ]} />
            </Eks>
            <div className="rule"><b>Beste og verste tilfelle:</b> {rt("hvis $v$ står akkurat midt i tabellen, er det ett kall, så kjøretiden er $\\Theta(1)$. I verste tilfelle må vi halvere til ett tall er igjen, og da er kjøretiden $\\Theta(\\lg n)$.")}</div>
            <ExamSection ids={[]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Merge sort", C: function T3t4() {
        return (
          <div>
            <div className="rule"><b>Å flette</b> {rt("betyr å slå sammen to sorterte lister til én sortert liste, ved å ta det minste av de to første tallene hele tiden.")}</div>
            <div className="rule"><b>Kjernen:</b> {rt("del i to på midten, sorter hver halvdel rekursivt, og flett de sorterte halvdelene til én.")}</div>
            <div className="rule"><b>Vaktpost:</b> {rt("$\\infty$ sist i $L$ og $R$ gjør at vi ikke trenger å sjekke om en halvdel er tom. Den største verdien i den andre halvdelen blir valgt til slutt, og $\\infty$ blir aldri valgt.")}</div>
            <SimMerge />
            <Eks tittel={"Utregning: T(n) = 2T(n/2) + Θ(n)"}>
            <MSol steps={[
              { h: "Rekurrensen", goal: "$T(n)$.", rows: [
                { lab: "Generell formel: to kall på halvparten, og flettingen koster $\\Theta(n)$", m: "T(n) = 2\\,T\\!\\left(\\frac{n}{2}\\right) + \\Theta(n)" }
              ]},
              { h: "Kostnaden per nivå", goal: "kostnaden på ett nivå.", rows: [
                { lab: "Nivå $i$ har $2^i$ bokser, og hver har størrelse $\\frac{n}{2^i}$", m: "2^i \\cdot \\frac{n}{2^i} = n" },
                { lab: "Antall nivåer: $\\frac{n}{2^k} = 1$, så $k = \\lg n$. Nivåene går fra $0$ til $\\lg n$.", m: "\\lg n + 1 \\text{ nivåer}" }
              ]},
              { h: "Legg sammen nivåene", goal: "$T(n)$.", rows: [
                { lab: "Utregning", m: "T(n) = n + n + \\ldots + n = n\\,(\\lg n + 1) = n\\lg n + n" }
              ], res: "$T(n) = \\Theta(n\\lg n)$." }
            ]} />
            </Eks>
            <Eks tittel={"Kjøretid for Merge-Sort, linje for linje"}>
            <RuntimeDerivation title="Merge-Sort" code={[["1", "if p ≥ r"], ["2", "return"], ["3", "q = ⌊(p + r)/2⌋"], ["4", "MERGE-SORT(A, p, q)"], ["5", "MERGE-SORT(A, q + 1, r)"], ["6", "MERGE(A, p, q, r)"]]} cols={["Generelt", "Med n = 4"]} rows={[{ line: "1", code: "if p ≥ r", counts: ["$2n - 1$", "7"], why: "hvert kall, også bunnkallene, sjekker linje 1" }, { line: "2", code: "return", counts: ["$n$", "4"], why: "bare bunnkallene, med ett element" }, { line: "3", code: "q = ⌊(p + r)/2⌋", counts: ["$n - 1$", "3"], why: "bare kall som deler" }, { line: "4", code: "MERGE-SORT(A, p, q)", counts: ["$n - 1$", "3"], why: "ett kall for hver deling, venstre" }, { line: "5", code: "MERGE-SORT(A, q + 1, r)", counts: ["$n - 1$", "3"], why: "ett kall for hver deling, høyre" }, { line: "6", code: "MERGE(A, p, q, r)", counts: ["$n \\lg n$", "8"], why: "flettingen koster $n$ per nivå, og det er $\\lg n$ nivåer" }]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "orange", "6": "pink" }} sums={["Totalt: [[blue:$(2n - 1)$]] + [[purple:$n$]] + [[teal:$(n - 1)$]] + [[orange:$2(n - 1)$]] + [[pink:$n \\lg n$]] = $n\\lg n + 6n - 4$", "Med $n = 4$: $7 + 4 + 3 + 6 + 8 = 28$. Flettingen: $4$ i roten og $2 + 2$ i de to kallene under, til sammen $8$."]} result="Θ(n lg n) i alle tilfeller, fordi flettingen dominerer." />
            </Eks>
          </div>
        );
      }
    },
    {
      id: 5, title: "Quicksort", C: function T3t5() {
        return (
          <div>
            <div className="rule"><b>Kjernen:</b> {rt("del i to deler: små tall til venstre, store tall til høyre. Sorter så hver del på samme måte.")}</div>
            <div className="rule"><b>Variablene:</b> {rt("[[pink:x]] er pivot, tallet helt til høyre. [[blue:i]] er grensen for den lille delen. [[orange:j]] leser gjennom delen. [[purple:q]] er pivotens endelige plass.")}</div>
            <h3>{rt("Quicksort")}</h3>
            <QsTreeSim />
            <h3>{rt("Randomized-Quicksort")}</h3>
            <div className="rule">{rt("Samme prosess, men pivot er et tilfeldig valgt tall i delen. Det valgte tallet bytes bakerst i en arbeidskopi, og så partisjonerer vi som vanlig.")}</div>
            <QsRandSim />
            <h3>{rt("Kjøretid")}</h3>
            <Eks tittel={"Utregning: verste og typisk tilfelle"}>
            <MSol steps={[
              { h: "Verste tilfelle: én del er tom", goal: "$T(n)$.", rows: [
                { lab: "Rekurrensen: pivot gir delene $n-1$ og $0$, og delingen koster $n$", m: "T(n) = T(n-1) + n,\\qquad T(0) = 0" },
                { lab: "Utrulling: $T(n) = n + (n-1) + (n-2) + \\ldots + 1$", m: "T(n) = n + (n-1) + \\ldots + 1 + T(0)" },
                { lab: "Gauss-summen: $1 + 2 + \\ldots + n = \\frac{n(n+1)}{2}$. Sjekk for $n = 4$: $4 \\cdot 5 / 2 = 10 = 4 + 3 + 2 + 1$", m: "T(n) = \\frac{n(n+1)}{2} = \\Theta(n^2)" }
              ], res: "$\\Theta(n^2)$ i verste tilfelle." },
              { h: "Typisk tilfelle: pivot deler omtrent likt", goal: "$T(n)$.", rows: [
                { lab: "Rekurrensen, med to deler på $\\frac{n}{2}$", m: "T(n) = 2\\,T\\!\\left(\\frac{n}{2}\\right) + \\Theta(n)" },
                { lab: "Samme utregning som Merge-Sort (tema 4)", m: "T(n) = \\Theta(n\\lg n)" }
              ], res: "$\\Theta(n\\lg n)$ typisk." }
            ]} />
            </Eks>
            <QsRuntimeFig />
            <ExamSection ids={["e26a-4", "e24d-16"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Masterteoremet", C: function T3t6() {
        const STD = "T(n) = " + Ta("a") + "\\,T\\!\\left(\\frac{n}{" + Tb("b") + "}\\right) + " + Tf("f(n)");
        const FG = Tf("f(n)") + " = n^{" + Td("d") + "}\\,\\lg^{" + Tk("k") + "} n";
        const CG = Tc("c") + " = \\log_{" + Tb("b") + "} " + Ta("a");
        // Eksempel: oppgaven er gitt med tall i stedet for bokstaver
        const sub = (a, b, rec, fInn) => "T(n) = " + Ta(a) + "\\,T\\!\\left(\\frac{n}{" + Tb(b) + "}\\right) + " + fInn;
        return (
          <div>
            <div className="rule"><b>Hva brukes det til?</b> {rt("Til å løse rekurrenser på formen $T(n) = a\\,T(n/b) + f(n)$: et problem deles i $a$ deler, hver $b$ ganger mindre, og $f(n)$ er arbeidet utenfor de rekursive kallene. Pensum: læringsmål C6.")}</div>
            <div className="rule"><b>Når på eksamen?</b> {rt("Når rekurrensen står i oppgaven og har denne formen. Passer den ikke, må du først bruke substitusjon eller rekursjonstre (se e25d-15 nederst).")}</div>

            <h3>1. Standardformen</h3>
            <MtMath lines={[STD, FG]} />
            <div className="card" style={{ display: "flex", justifyContent: "center", padding: 12 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ border: "3px solid " + MK.f, borderRadius: 8, padding: "6px 14px", fontWeight: 800, color: MK.f }}>n</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ border: "3px solid " + MK.a, borderRadius: 8, padding: "4px 10px", fontWeight: 800, color: MK.a }}>n/2</div>
                  <div style={{ border: "3px solid " + MK.a, borderRadius: 8, padding: "4px 10px", fontWeight: 800, color: MK.a }}>n/2</div>
                </div>
                <div className="small">{rt("Eksempel $T(n) = " + Ta("2") + "\\,T(n/" + Tb("2") + ") + " + Tf("n") + "$: to kall (turkis) med halv størrelse, og $" + Tf("f(n)") + "$ utenfor kallene.")}</div>
              </div>
            </div>

            <h3>2. Symbolene</h3>
            <table className="tab">
              <thead><tr><th>Symbol</th><th>Betyr</th></tr></thead>
              <tbody>
                <tr><td>{<TeX s={Ta("a")} />}</td><td>{rt("antall kall per gang.")}</td></tr>
                <tr><td>{<TeX s={Tb("b")} />}</td><td>{rt("hvor mange ganger mindre hvert kall er.")}</td></tr>
                <tr><td>{<TeX s={Tf("f(n)")} />}</td><td>{rt("arbeidet utenfor kallene.")}</td></tr>
                <tr><td>{<TeX s={Tc("c") + " = \\log_{" + Tb("b") + "} " + Ta("a")} />}</td><td>{rt("hvilken potens av $b$ gir $a$: $b^c = a$.")}</td></tr>
                <tr><td>{<TeX s={Td("d")} />}</td><td>{rt("eksponenten i $f(n) = n^{d}$.")}</td></tr>
                <tr><td>{<TeX s={Tk("k")} />}</td><td>{rt("eksponenten i lg-leddet, $\\lg^{k} n$.")}</td></tr>
                <tr><td>{<TeX s={Te("\\varepsilon")} />}</td><td>{rt("et lite positivt tall, for eksempel $0{,}5$.")}</td></tr>
                <tr><td>{<TeX s={Tg("\\gamma")} />}</td><td>{rt("regularitetskonstanten i tilfelle 3, med $\\gamma < 1$.")}</td></tr>
                <tr><td>{<TeX s={"\\lg n"} />}</td><td>{rt("$\\log_2 n$. Derfor er $\\lg 2 = 1$, fordi $2^1 = 2$.")}</td></tr>
              </tbody>
            </table>

            <h3>3. De tre tilfellene</h3>
            <table className="tab">
              <thead><tr><th>Tilfelle</th><th>{rt("Betingelse på $f(n)$")}</th><th>Svar</th></tr></thead>
              <tbody>
                <tr><td>{<TeX s={mc("t1", "1")} />}</td><td>{<TeX s={Tf("f(n)") + " = O\\!\\left(n^{" + Tc("c") + "-" + Te("\\varepsilon") + "}\\right),\\quad " + Te("\\varepsilon") + " > 0"} />}</td><td>{<TeX s={"\\Theta\\!\\left(n^{" + Tc("c") + "}\\right)"} />}</td></tr>
                <tr><td>{<TeX s={mc("t2", "2")} />}</td><td>{<TeX s={Tf("f(n)") + " = \\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "} n\\right),\\quad " + Tk("k") + " \\ge 0"} />}</td><td>{<TeX s={"\\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "+1} n\\right)"} />}</td></tr>
                <tr><td>{<TeX s={mc("t3", "3")} />}</td><td>{<TeX s={Tf("f(n)") + " = \\Omega\\!\\left(n^{" + Tc("c") + "+" + Te("\\varepsilon") + "}\\right),\\quad " + Te("\\varepsilon") + " > 0,\\quad \\text{og regulariteten holder}"} />}</td><td>{<TeX s={"\\Theta\\!\\left(" + Tf("f(n)") + "\\right)"} />}</td></tr>
              </tbody>
            </table>
            <MtCaseFig fig={MT_FIG[0]} />
            <MtCaseFig fig={MT_FIG[1]} />
            <MtCaseFig fig={MT_FIG[2]} />

            <h3>4. Den forenklede metoden med d og k</h3>
            <div className="rule">{rt("Du kan skrive $f(n) = n^{d}\\lg^{k} n$ bare når $f(n)$ er $\\Theta$ av en potens av $n$ ganget med en potens av $\\lg n$. Eksemplene under er slike. Dette gjelder ikke for $f(n) = 2^n$ eller $f(n) = n\\sin n$. Da bruker du de formelle betingelsene i tabellen direkte.")}</div>
            <div className="rule">{rt("Med $f(n) = \\Theta(n^{d}\\lg^{k} n)$ følger tilfellene av $d$ mot $c$: $d < c$ gir tilfelle 1, $d = c$ gir tilfelle 2 (med $k \\ge 0$), og $d > c$ gir tilfelle 3. Ved $d \\neq c$ kan du velge $\\varepsilon = \\frac{|c-d|}{2}$, slik at betingelsen med $\\varepsilon$ holder.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("$f(n) = n\\lg n$ med $d = 1$ og $c = 1$ er $\\Theta(n^{1}\\lg^{1} n)$, så $k = 1$. Det er tilfelle 2 og gir $\\Theta(n\\lg^2 n)$.")}</div>

            <h3>5. Fremgangsmåten</h3>
            <div className="small">{rt("Denne fremgangsmåten brukes i alle eksemplene under og i eksamensløsningene.")}</div>
            <ol className="plain">
              <li>{rt("Les av $a$, $b$ og $f(n)$. Finn $d$ og $k$ i $f(n) = n^{d}\\lg^{k} n$.")}</li>
              <li>{rt("Regn ut $c = \\log_b a$.")}</li>
              <li>{rt("Sammenlign $d$ med $c$, og sjekk betingelsene for tilfellet.")}</li>
              <li>{rt("Tilfelle 3: sjekk regulariteten.")}</li>
              <li>{rt("Skriv svaret for tilfellet, og sett inn verdiene.")}</li>
            </ol>

            <h3>6. Eksempler med full utregning</h3>
            <Eks tittel={"A. Merge-Sort: $T(n) = 2\\,T(n/2) + n$"}>
            <MSol steps={[
              { h: "Finn a, b, f(n), d og k", goal: "$a$, $b$, $f(n)$, $d$ og $k$.", rows: [
                { lab: "Generell formel", m: STD },
                { lab: "Rekurrensen fra oppgaven", m: sub("2", "2", "", Tf("n")) },
                { lab: "Les av verdiene", m: Ta("a") + " = " + Ta("2") + ",\\quad " + Tb("b") + " = " + Tb("2") + ",\\quad " + Tf("f(n)") + " = " + Tf("n") },
                { lab: "Generell form for f(n)", m: FG },
                { lab: "Innsatt", m: Tf("n") + " = n^{" + Td("1") + "}\\,\\lg^{" + Tk("0") + "} n \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("1") + ",\\; " + Tk("k") + " = " + Tk("0") }
              ]},
              { h: "Regn ut c", goal: "$c$.", rows: [
                { lab: "Generell formel. Regel: $b^c = a$ betyr at $c$ er potensen som gir $a$.", m: CG },
                { lab: "Innsatt", m: Tc("c") + " = \\log_{" + Tb("2") + "} " + Ta("2") },
                { lab: "Utregning: $" + Tb("2") + "^{" + Tc("c") + "} = " + Ta("2") + "$, og $" + Ta("2") + " = " + Tb("2") + "^1$", m: Tb("2") + "^{" + Tc("c") + "} = " + Tb("2") + "^{1} \\quad\\Rightarrow\\quad " + Tc("c") + " = 1" }
              ], res: "$c = 1$." },
              { h: "Sammenlign d og c", goal: "tilfellet.", rows: [
                { lab: "Betingelser: $d < c$ gir tilfelle 1, $d = c$ gir tilfelle 2, $d > c$ gir tilfelle 3.", m: Td("d") + " \\;\\text{ og }\\; " + Tc("c") },
                { lab: "Innsatt", m: Td("1") + " = " + Tc("1") + " \\quad\\Rightarrow\\quad d = c" },
                { lab: "Tilfelle 2 krever $f(n) = \\Theta(n^{c}\\lg^{k} n)$ med $k \\ge 0$. Her: $n = \\Theta(n^{" + Tc("1") + "}\\lg^{" + Tk("0") + "} n)$, og $" + Tk("0") + " \\ge 0$.", m: "n = \\Theta(n^{" + Tc("1") + "}\\lg^{" + Tk("0") + "} n)" }
              ], res: "tilfelle 2." },
              { h: "Svar", goal: "$T(n)$.", rows: [
                { lab: "Svarformel for tilfelle 2", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "+1} n\\right)" },
                { lab: "Innsatt", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("1") + "}\\lg^{" + Tk("0") + "+1} n\\right)" },
                { lab: "Utregning: $\\lg^{1} n = \\lg n$", m: "T(n) = \\Theta(n\\lg n)" }
              ], res: "$T(n) = \\Theta(n\\lg n)$." }
            ]} />
            </Eks>

            <Eks tittel={"B. Eksamen 2026: $T(n) = 3\\,T(n/2) + n$"}>
            <MSol steps={[
              { h: "Finn a, b, f(n), d og k", goal: "$a$, $b$, $f(n)$, $d$ og $k$.", rows: [
                { lab: "Generell formel", m: STD },
                { lab: "Rekurrensen fra oppgaven", m: sub("3", "2", "", Tf("n")) },
                { lab: "Les av verdiene", m: Ta("a") + " = " + Ta("3") + ",\\quad " + Tb("b") + " = " + Tb("2") + ",\\quad " + Tf("f(n)") + " = " + Tf("n") },
                { lab: "Generell form for f(n)", m: FG },
                { lab: "Innsatt", m: Tf("n") + " = n^{" + Td("1") + "}\\,\\lg^{" + Tk("0") + "} n \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("1") + ",\\; " + Tk("k") + " = " + Tk("0") }
              ]},
              { h: "Regn ut c", goal: "$c$.", rows: [
                { lab: "Generell formel. Regel: $c = \\log_b a = \\frac{\\lg a}{\\lg b}$, og $\\lg 2 = 1$.", m: CG + " = \\frac{\\lg " + Ta("a") + "}{\\lg " + Tb("b") + "}" },
                { lab: "Innsatt", m: Tc("c") + " = \\log_{" + Tb("2") + "} " + Ta("3") + " = \\frac{\\lg " + Ta("3") + "}{\\lg " + Tb("2") + "}" },
                { lab: "Utregning: $\\lg 2 = 1$", m: Tc("c") + " = \\frac{\\lg " + Ta("3") + "}{1} = \\lg " + Ta("3") + " \\approx " + Tc("1{,}585") }
              ], res: "$c = \\lg 3 \\approx 1{,}585$." },
              { h: "Sammenlign d og c", goal: "tilfellet.", rows: [
                { lab: "Innsatt", m: Td("1") + " < " + Tc("1{,}585") + " \\quad\\Rightarrow\\quad d < c" },
                { lab: "Tilfelle 1 krever $f(n) = O(n^{c-\\varepsilon})$ med $\\varepsilon > 0$. Velg $\\varepsilon = 0{,}5$.", m: Tc("c") + " - " + Te("\\varepsilon") + " = " + Tc("1{,}585") + " - " + Te("0{,}5") + " = " + Tc("1{,}085") },
                { lab: "Innsatt: $n = O(n^{1{,}085})$, fordi $n^{1} \\le n^{1{,}085}$ for $n \\ge 1$.", m: Tf("n") + " = O\\!\\left(n^{" + Tc("1{,}085") + "}\\right)" }
              ], res: "tilfelle 1, med $\\varepsilon = 0{,}5$." },
              { h: "Svar", goal: "$T(n)$.", rows: [
                { lab: "Svarformel for tilfelle 1", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("c") + "}\\right)" },
                { lab: "Innsatt", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("\\lg 3") + "}\\right) \\approx \\Theta\\!\\left(n^{" + Tc("1{,}585") + "}\\right)" }
              ], res: "$T(n) = \\Theta(n^{\\lg 3})$." }
            ]} />
            </Eks>

            <Eks tittel={"C. Øving 3, oppgave 12: $T(n) = 32\\,T(n/4) + 3n^3 + 7n$"}>
            <MSol steps={[
              { h: "Finn a, b, f(n), d og k", goal: "$a$, $b$, $f(n)$, $d$ og $k$.", rows: [
                { lab: "Generell formel", m: STD },
                { lab: "Rekurrensen fra oppgaven", m: sub("32", "4", "", "3n^3 + 7n") },
                { lab: "Les av verdiene", m: Ta("a") + " = " + Ta("32") + ",\\quad " + Tb("b") + " = " + Tb("4") + ",\\quad " + Tf("f(n)") + " = " + Tf("3n^3 + 7n") },
                { lab: "Generell form for f(n), og innsatt. Lavere ledd kan ikke bli større enn $n^3$ for $n \\ge 1$, så $f(n) = \\Theta(n^3)$.", m: Tf("3n^3 + 7n") + " = \\Theta(n^{" + Td("3") + "}) \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("3") + ",\\; " + Tk("k") + " = " + Tk("0") },
                { lab: "Begrunnelse for $\\Theta(n^3)$: $3n^3 \\le 3n^3 + 7n \\le 3n^3 + 7n^3 = 10n^3$ for $n \\ge 1$.", m: "3n^3 \\le 3n^3 + 7n \\le 10n^3" }
              ]},
              { h: "Regn ut c", goal: "$c$.", rows: [
                { lab: "Generell formel. Regel: $(2^2)^{x} = 2^{2x}$, og $b^c = a$.", m: CG + ",\\qquad " + Tb("b") + "^{" + Tc("c") + "} = " + Ta("a") },
                { lab: "Innsatt", m: Tc("c") + " = \\log_{" + Tb("4") + "} " + Ta("32") + ",\\qquad " + Tb("4") + "^{" + Tc("c") + "} = " + Ta("32") },
                { lab: "Utregning: $4 = 2^2$, så $(2^2)^{c} = 2^{2c}$ og $32 = 2^5$", m: "2^{2" + Tc("c") + "} = 2^5 \\quad\\Rightarrow\\quad 2" + Tc("c") + " = 5 \\quad\\Rightarrow\\quad " + Tc("c") + " = \\frac{5}{2}" }
              ], res: "$c = \\frac{5}{2}$." },
              { h: "Sammenlign d og c", goal: "tilfellet.", rows: [
                { lab: "Innsatt", m: Td("3") + " > " + Tc("\\frac{5}{2}") + " \\quad\\Rightarrow\\quad d > c" },
                { lab: "Tilfelle 3 krever $f(n) = \\Omega(n^{c+\\varepsilon})$ med $\\varepsilon > 0$. Velg $\\varepsilon = 0{,}5$: $c + \\varepsilon = " + Tc("\\frac{5}{2}") + " + " + Te("0{,}5") + " = " + Td("3") + "$.", m: Tf("f(n)") + " = \\Omega(n^{" + Td("3") + "}) \\quad\\text{fordi } 3n^3 + 7n \\ge 3n^3" }
              ], res: "tilfelle 3, med $\\varepsilon = 0{,}5$." },
              { h: "Sjekk regulariteten", goal: "at $a\\,f(n/b) \\le \\gamma\\, f(n)$ for store $n$, med $\\gamma < 1$.", rows: [
                { lab: "Generell betingelse", m: Ta("a") + "\\," + Tf("f") + "(n/" + Tb("b") + ") \\le " + Tg("\\gamma") + "\\," + Tf("f(n)") },
                { lab: "Innsatt venstre side: $f(n/4) = 3(n/4)^3 + 7(n/4)$", m: Ta("32") + "\\left(3\\left(\\frac{n}{" + Tb("4") + "}\\right)^{3} + 7\\cdot\\frac{n}{" + Tb("4") + "}\\right) = 1{,}5n^3 + 56n" },
                { lab: "Velg $\\gamma = 0{,}6$. Høyre side: $" + Tg("0{,}6") + "\\,f(n) = " + Tg("0{,}6") + "(3n^3 + 7n)$", m: Tg("0{,}6") + "(3n^3 + 7n) = 1{,}8n^3 + 4{,}2n" },
                { lab: "Differansen: $1{,}8n^3 + 4{,}2n - (1{,}5n^3 + 56n) = 0{,}3n^3 - 51{,}8n \\ge 0$", m: "0{,}3n^3 - 51{,}8n \\ge 0 \\quad\\Leftrightarrow\\quad n^2 \\ge 172{,}7 \\quad\\Leftrightarrow\\quad n \\ge 14" },
                { lab: "Kontroll: $0{,}3 \\cdot 14^3 = 823{,}2 \\ge 51{,}8 \\cdot 14 = 725{,}2$", m: "823{,}2 \\ge 725{,}2" }
              ], res: "regulariteten holder med $\\gamma = 0{,}6 < 1$ for $n \\ge 14$." },
              { h: "Svar", goal: "$T(n)$.", rows: [
                { lab: "Svarformel for tilfelle 3", m: "T(n) = \\Theta\\!\\left(" + Tf("f(n)") + "\\right)" },
                { lab: "Innsatt", m: "T(n) = \\Theta(3n^3 + 7n)" },
                { lab: "Utregning: lavere ledd fjernes", m: "T(n) = \\Theta(n^3)" }
              ], res: "$T(n) = \\Theta(n^3)$." }
            ]} />
            </Eks>

                                    <Eks tittel={"D. Eksamen 2024 (desember), oppgave 11: $T(n) = 2\\,T(n/4) + \\sqrt{n\\lg n}$"}>
            <MSol steps={[
              { h: "Finn a, b, f(n), d og k", goal: "$a$, $b$, $f(n)$, $d$ og $k$.", rows: [
                { lab: "Generell formel", m: STD },
                { lab: "Rekurrensen fra oppgaven", m: sub("2", "4", "", "\\sqrt{n\\lg n}") },
                { lab: "Les av verdiene", m: Ta("a") + " = " + Ta("2") + ",\\quad " + Tb("b") + " = " + Tb("4") + ",\\quad " + Tf("f(n)") + " = " + Tf("\\sqrt{n\\lg n}") },
                { lab: "Regler: $\\sqrt{xy} = \\sqrt{x}\\sqrt{y}$ og $\\sqrt{x} = x^{1/2}$", m: Tf("\\sqrt{n\\lg n}") + " = \\sqrt{n}\\cdot\\sqrt{\\lg n} = n^{1/2}\\,\\lg^{1/2} n" },
                { lab: "Generell form for f(n), og innsatt", m: FG + " \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("\\tfrac{1}{2}") + ",\\; " + Tk("k") + " = " + Tk("\\tfrac{1}{2}") }
              ]},
              { h: "Regn ut c", goal: "$c$.", rows: [
                { lab: "Generell formel", m: CG + ",\\qquad " + Tb("b") + "^{" + Tc("c") + "} = " + Ta("a") },
                { lab: "Innsatt, med $4 = 2^2$", m: Tc("c") + " = \\log_{" + Tb("4") + "} " + Ta("2") + ",\\qquad (2^2)^{" + Tc("c") + "} = " + Ta("2") },
                { lab: "Utregning: $2^{2c} = 2^1$", m: "2^{2" + Tc("c") + "} = 2^1 \\quad\\Rightarrow\\quad 2" + Tc("c") + " = 1 \\quad\\Rightarrow\\quad " + Tc("c") + " = \\frac{1}{2}" }
              ], res: "$c = \\frac{1}{2}$." },
              { h: "Sammenlign d og c", goal: "tilfellet.", rows: [
                { lab: "Innsatt", m: Td("\\tfrac{1}{2}") + " = " + Tc("\\tfrac{1}{2}") + " \\quad\\Rightarrow\\quad d = c" },
                { lab: "Tilfelle 2 krever $f(n) = \\Theta(n^{c}\\lg^{k} n)$ med $k \\ge 0$. Her er $f(n) = n^{" + Tc("\\tfrac{1}{2}") + "}\\lg^{" + Tk("\\tfrac{1}{2}") + "} n$, og $" + Tk("\\tfrac{1}{2}") + " \\ge 0$.", m: Tf("f(n)") + " = \\Theta\\!\\left(n^{" + Tc("\\tfrac{1}{2}") + "}\\lg^{" + Tk("\\tfrac{1}{2}") + "} n\\right)" }
              ], res: "tilfelle 2, med $k = \\frac{1}{2}$." },
              { h: "Svar", goal: "$T(n)$.", rows: [
                { lab: "Svarformel for tilfelle 2", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "+1} n\\right)" },
                { lab: "Innsatt", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("\\tfrac{1}{2}") + "}\\lg^{" + Tk("\\tfrac{1}{2}") + "+1} n\\right)" },
                { lab: "Utregning: $\\frac{1}{2} + 1 = \\frac{3}{2}$, og $n^{1/2}\\lg^{3/2} n = \\sqrt{n\\lg^3 n}$", m: "T(n) = \\Theta\\!\\left(n^{1/2}\\lg^{3/2} n\\right) = \\Theta\\!\\left(\\sqrt{n\\lg^3 n}\\right)" }
              ], res: "$T(n) = \\Theta(\\sqrt{n\\lg^3 n})$." }
            ]} />
            </Eks>

<Eks tittel={"E. Bisect: $T(n) = T(n/2) + 1$"}>
            <MSol steps={[
              { h: "Finn a, b, f(n), d og k", goal: "$a$, $b$, $f(n)$, $d$ og $k$.", rows: [
                { lab: "Generell formel", m: STD },
                { lab: "Rekurrensen fra oppgaven", m: sub("1", "2", "", "1") },
                { lab: "Les av verdiene", m: Ta("a") + " = " + Ta("1") + ",\\quad " + Tb("b") + " = " + Tb("2") + ",\\quad " + Tf("f(n)") + " = " + Tf("1") },
                { lab: "Generell form, og innsatt: $1 = n^{0}\\lg^{0} n$", m: FG + " \\quad\\Rightarrow\\quad " + Tf("1") + " = n^{" + Td("0") + "}\\lg^{" + Tk("0") + "} n \\quad\\Rightarrow\\quad " + Td("d") + " = " + Td("0") + ",\\; " + Tk("k") + " = " + Tk("0") }
              ]},
              { h: "Regn ut c", goal: "$c$.", rows: [
                { lab: "Generell formel", m: CG + ",\\qquad " + Tb("b") + "^{" + Tc("c") + "} = " + Ta("a") },
                { lab: "Innsatt", m: Tc("c") + " = \\log_{" + Tb("2") + "} " + Ta("1") + ",\\qquad " + Tb("2") + "^{" + Tc("c") + "} = " + Ta("1") },
                { lab: "Utregning: $2^0 = 1$", m: Tb("2") + "^{" + Tc("c") + "} = " + Tb("2") + "^{0} = " + Ta("1") + " \\quad\\Rightarrow\\quad " + Tc("c") + " = 0" }
              ], res: "$c = 0$." },
              { h: "Sammenlign d og c", goal: "tilfellet.", rows: [
                { lab: "Innsatt", m: Td("0") + " = " + Tc("0") + " \\quad\\Rightarrow\\quad d = c" },
                { lab: "Tilfelle 2 krever $f(n) = \\Theta(n^{c}\\lg^{k} n)$ med $k \\ge 0$. Her: $1 = \\Theta(n^{" + Tc("0") + "}\\lg^{" + Tk("0") + "} n)$, og $" + Tk("0") + " \\ge 0$.", m: Tf("1") + " = \\Theta\\!\\left(n^{" + Tc("0") + "}\\lg^{" + Tk("0") + "} n\\right)" }
              ], res: "tilfelle 2, med $k = 0$." },
              { h: "Svar", goal: "$T(n)$.", rows: [
                { lab: "Svarformel for tilfelle 2", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("c") + "}\\lg^{" + Tk("k") + "+1} n\\right)" },
                { lab: "Innsatt", m: "T(n) = \\Theta\\!\\left(n^{" + Tc("0") + "}\\lg^{" + Tk("0") + "+1} n\\right)" },
                { lab: "Utregning: $n^{0} = 1$ og $\\lg^{1} n = \\lg n$", m: "T(n) = \\Theta(\\lg n)" }
              ], res: "$T(n) = \\Theta(\\lg n)$." }
            ]} />
            </Eks>

            <h3>7. Eksamensoppgaver</h3>
            <div className="small">{rt("Eksamen 2026 oppgir $\\log_2 3 \\approx 1{,}5496$ som hint. Riktig verdi er $\\log_2 3 \\approx 1{,}585$. Svaret $\\Theta(n^{\\log_2 3})$ gjelder.")}</div>
            <ExamSection ids={["e26a-13", "e25d-15", "e24d-11"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 3", C: function T3tOving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("Oppgavene under er fra øving 3 og hører til forelesning 3. Du øver på sorteringsbegrepene, Partition og Merge på konkrete tall, og på rekurrenser med masterteoremet, rekursjonstrær og substitusjon. Løsningene følger løsningsforslaget lf-03.")}</div>
            <div className="rule"><b>Slik jobber du:</b> {rt("Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå. Hvis du bruker masterteoremet, følg de fem stegene i tema 6.")}</div>
            <div className="warn"><b>Utelatt fra denne siden:</b> {rt("Kodeoppgavene 9 og 11 (Python), og oppgavene 20, 23 og 24. Oppgave 20 bruker variabelskifte, som ikke er i pensum.")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 3" ids={["o3-2", "o3-3", "o3-4", "o3-5", "o3-6", "o3-7", "o3-8", "o3-10", "o3-12", "o3-13", "o3-14", "o3-15", "o3-16", "o3-17", "o3-18", "o3-19", "o3-21", "o3-22"]} />
          </div>
        );
      }
    },
    {
      
      id: 8, title: "Eksamensrepetisjon", C: function T3t7() {
        const T = s => <TeX s={s} />;
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c={MK.c}><b className="c-purple">Splitt og hersk</b><div className="small">Del, løs delene, kombiner.</div></Kort>
              <Kort c={MK.a}><b className="c-teal">Rekurrens</b><div className="small">{rt("$T(n)$ med $T$ for mindre instanser.")}</div></Kort>
              <Kort c={MK.b}><b className="c-orange">Grunntilfelle</b><div className="small">{rt("Minste instans, $T(1)$ er kjent.")}</div></Kort>
              <Kort c={MK.f}><b className="c-pink">Pivot</b><div className="small">{rt("Tallet vi deler rundt. Står på sin endelige plass.")}</div></Kort>
              <Kort c={MK.k}><b style={{ color: MK.k }}>Partition</b><div className="small">{rt("Mindre enn pivot til venstre, større til høyre.")}</div></Kort>
              <Kort c={MK.g}><b style={{ color: MK.g }}>lg</b><div className="small">{rt("$\\lg n = \\log_2 n$.")}</div></Kort>
            </div>

            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th><span style={{ color: "#16a34a" }}>Beste</span></th><th><span style={{ color: "#7c3aed" }}>Gjennomsnittlig</span></th><th><span style={{ color: "#dc2626" }}>Verste</span></th></tr></thead>
              <tbody>
                <tr><td><b>Bisect</b></td><td>{T("\\Theta(1)")}</td><td>{T("\\Theta(\\lg n)")}</td><td>{T("\\Theta(\\lg n)")}</td></tr>
                <tr><td><b>Merge-Sort</b></td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td></tr>
                <tr><td><b>Quicksort</b></td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n^2)")}</td></tr>
                <tr><td><b>Randomized-Quicksort</b></td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n^2)")}</td></tr>
              </tbody>
            </table>

            <h3>Formler</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
              <TeX block s={"T(n) = " + mc("a", "a") + "\\,T(n/" + mc("b", "b") + ") + " + mc("f", "f(n)") + " \\quad\\text{med}\\quad " + mc("c", "c") + " = \\log_{" + mc("b", "b") + "} " + mc("a", "a")} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 8 }}>
              <Kort c={MK.t1}><div style={{ color: MK.t1, fontWeight: 800 }}>Tilfelle 1</div>{T(mc("d", "d") + " < " + mc("c", "c") + " \\Rightarrow \\Theta(n^{" + mc("c", "c") + "})")}</Kort>
              <Kort c={MK.t2}><div style={{ color: MK.t2, fontWeight: 800 }}>Tilfelle 2</div>{T(mc("d", "d") + " = " + mc("c", "c") + " \\Rightarrow \\Theta(n^{" + mc("c", "c") + "}\\lg^{" + mc("k", "k") + "+1} n)," + " \\; " + mc("k", "k") + " \\ge 0")}</Kort>
              <Kort c={MK.t3}><div style={{ color: MK.t3, fontWeight: 800 }}>Tilfelle 3</div>{T(mc("d", "d") + " > " + mc("c", "c") + " \\Rightarrow \\Theta(" + mc("f", "f(n)") + ")")}</Kort>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {T("\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}")}
              {T("\\sum_{k=1}^{n}(2k-1) = n^2")}
              {T("b^{\\log_b a} = a")}
            </div>

            <h3>Fremgangsmåter</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 8 }}>
              <Kort c={MK.c}><b className="c-purple">Masterteoremet</b>
                <div className="small">{rt("1. Finn $" + mc("a", "a") + ", " + mc("b", "b") + ", " + mc("f", "f(n)") + "$.")}</div>
                <div className="small">{rt("2. Regn ut $" + mc("c", "c") + "$.")}</div>
                <div className="small">{rt("3. Sammenlign $" + mc("d", "d") + "$ med $" + mc("c", "c") + "$.")}</div>
                <div className="small">{rt("4. Tilfelle 3: sjekk regulariteten.")}</div>
              </Kort>
              <Kort c={MK.a}><b className="c-teal">Substitusjon</b>
                <div className="small">1. Gjett løsningen.</div>
                <div className="small">2. Sett inn og vis at den holder.</div>
                <div className="small">3. Sjekk grunntilfellet.</div>
              </Kort>
              <Kort c={MK.b}><b className="c-orange">Rekursjonstre</b>
                <div className="small">1. Kostnad per nivå.</div>
                <div className="small">2. Antall nivåer.</div>
                <div className="small">3. Summer.</div>
              </Kort>
              <Kort c={MK.f}><b className="c-pink">Bisect</b>
                <div className="small">{rt("$n/2^k = 1$, så $k = \\lg n$.")}</div>
              </Kort>
            </div>

            <h3>Input, forutsetninger og korrekthet</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Input og output</th><th>Forutsetning</th><th>Korrekthet</th><th>Styrker og svakheter</th></tr></thead>
              <tbody>
                <tr><td><b>Bisect</b></td><td>{rt("sortert tabell $A$ og verdi $v$. Output: plassen til $v$, eller NIL")}</td><td>{rt("$A$ må være sortert")}</td><td>{rt("hver sammenligning halverer intervallet, og $v$ er i det som er igjen hvis den finnes")}</td><td>{rt("$\\Theta(\\lg n)$ verste tilfelle, men krever sortert input")}</td></tr>
                <tr><td><b>Merge-Sort</b></td><td>{rt("tabell $A$ med $n$ tall. Output: $A$ sortert stigende")}</td><td>ingen</td><td>{rt("flettingen tar alltid det minste av de gjenværende, så etter flettingen er delen sortert")}</td><td>{rt("stabil, $\\Theta(n\\lg n)$ alltid, men trenger $\\Theta(n)$ hjelpeplass")}</td></tr>
                <tr><td><b>Quicksort</b></td><td>{rt("tabell $A$ med $n$ tall. Output: $A$ sortert stigende")}</td><td>ingen</td><td>{rt("etter partisjonen står pivot på sin endelige plass, med mindre til venstre og større til høyre")}</td><td>{rt("in-place, ikke stabil, raskt i praksis, men $\\Theta(n^2)$ verste tilfelle")}</td></tr>
                <tr><td><b>Randomized-Quicksort</b></td><td>{rt("samme som Quicksort")}</td><td>{rt("ingen, men pivot velges tilfeldig")}</td><td>{rt("samme som Quicksort")}</td><td>{rt("forventet $\\Theta(n\\lg n)$ for alle input, men verste tilfelle $\\Theta(n^2)$ er fortsatt mulig")}</td></tr>
              </tbody>
            </table>

            <h3>Huskeregler og feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>{rt("Masterteoremet gjelder bare $T(n) = aT(n/b) + f(n)$, ikke $T(n-1)$.")}</div>
              <div>{rt("Tilfelle 2 gir ett ekstra lg: $\\lg^{k+1}$.")}</div>
              <div>{rt("Quicksort er $\\Theta(n^2)$ på sortert input og like elementer.")}</div>
              <div>{rt("Randomisering fjerner ikke verste tilfelle, bare gjør det usannsynlig.")}</div>
              <div>{rt("$\\log_2 3 \\approx 1{,}585$.")}</div>
            </div>
          </div>
        );
      }
    }
  ]
};

