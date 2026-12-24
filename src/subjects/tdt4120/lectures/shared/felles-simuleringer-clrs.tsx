// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import { Vars, colorPseudo, rt } from "./felles-komponenter";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { CL } from "./felles-farger";
import { VizLegend } from "./felles-algoritmevisualisering";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import type { PseudoPalette } from "../../../../components/lesson/pseudocode";
import type { AlgoStep, CodeLine, LegendItem, NextLine, LineNo } from "./felles-typer";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// ---------- Algoritmesimuleringer med original pseudokode (CLRS / pensum) ----------
// Hver simulering følger pseudokoden linje for linje. Den aktive linjen markeres,
// og de norske forklaringene står i egen kolonne ved siden av koden.

// Kodepanel: viser bare blokken som er aktiv nå (og hovedprosedyren). "Vis hele" åpner resten.
// Pseudokodepanelet er kompakt og rullbart: hele pseudokoden er med, og den aktive linjen rulles inn i synsfeltet.
// wrap: lange kodelinjer brytes i stedet for å klippes (opt-in, standard er uendret).
export function CodePanel({ lines, active, next, maxH = 380, dense = false, wrap = false, pal }: {
  lines: CodeLine[];
  active: LineNo[];
  next?: NextLine[];
  maxH?: number | string;
  dense?: boolean;
  wrap?: boolean;
  pal?: PseudoPalette;
}) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const actKey = active.map(String).join(",") + "|" + (next || []).map(x => String(x.n)).join(",");
  React.useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const el = box.querySelector<HTMLElement>("[data-active='1']");
    if (!el) return;
    box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2);
  }, [actKey]);
  return (
    <div ref={boxRef} style={{ position: "relative", border: "1px solid var(--line)", borderRadius: 10, background: "var(--surface)", fontSize: 15, overflow: "auto", maxHeight: maxH, overflowX: "auto" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 1, padding: "4px 10px", background: "var(--line)", fontWeight: 600 }}>Pseudokode</div>
      {lines.map((l, k) => {
        if (l.hdr) return <div key={k} style={{ padding: dense ? "2px 10px" : "4px 10px", fontWeight: 600, color: "var(--muted)", borderTop: "1px solid var(--line)" }}>{l.t}</div>;
        const on = active.some(a => String(a) === String(l.n));
        const nx = (next || []).find(x => String(x.n) === String(l.n));
        const nxBg = nx ? (nx.c === "ja" ? "#dcfce7" : "#fee2e2") : "transparent";
        const nxTag = nx ? (nx.tag || (nx.c === "ja" ? "sant → denne" : "usant → denne")) : "";
        return (
          <div key={k} data-active={on ? "1" : undefined} style={{ padding: "1px 10px", whiteSpace: wrap ? "pre-wrap" : "pre", fontFamily: "ui-monospace, Menlo, monospace", background: on ? "#fde68a" : nxBg, fontWeight: on || nx ? 600 : 400, color: on || nx ? "#1c1917" : "var(--fg)", lineHeight: dense ? 1.3 : 1.5, borderLeft: nx ? "4px solid " + (nx.c === "ja" ? "var(--green)" : "var(--red)") : "4px solid transparent" }}>
            <span style={{ display: "inline-block", width: 26, color: "var(--muted)" }}>{l.ln || ""}</span>{colorPseudo(l.t, pal)}
            {nx && <span style={{ display: "block", fontSize: 13, paddingLeft: 26, color: nx.c === "ja" ? "#14532d" : "#7f1d1d" }}>→ {nxTag}</span>}
          </div>
        );
      })}
    </div>
  );
}

// Handlingssteg: et steg der figuren endrer seg (flytting, verdi, synlighet eller sammenligning).
export const ACT_CACHE = new WeakMap<readonly AlgoStep[], number[]>();
export function actIdx(steps: readonly AlgoStep[]) {
  if (ACT_CACHE.has(steps)) return ACT_CACHE.get(steps);
  const sig = (s: AlgoStep) => JSON.stringify([
    (s.items || []).map(i => [i.id, Math.round(i.x * 10), i.y, i.v, i.op]),
    (s.tItems || []).map(i => [i.v, i.op]),
    s.aux ? s.aux.map(a => a.vals.join(",") + "|" + a.ptr) : null,
    s.arrows ? s.arrows.length : 0
  ]);
  const out: number[] = [];
  let prev: string | null = null;
  steps.forEach((s, i) => {
    const g = sig(s);
    if (i === 0 || i === steps.length - 1 || g !== prev || s.cond) out.push(i);
    prev = g;
  });
  ACT_CACHE.set(steps, out);
  return out;
}

// Hjelpetabeller (L, R) under figuren.
export function AuxRow({ name, color, vals, ptr, ptrLabel }: { name: React.ReactNode; color: string; vals: React.ReactNode[]; ptr?: number | null; ptrLabel?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "flex-end", flexWrap: "wrap", margin: "4px 0" }}>
      <b style={{ color, minWidth: 22 }}>{name}</b>
      {vals.map((v, k) => (
        <div key={k} style={{ textAlign: "center" }}>
          <div style={{ width: 32, height: 32, lineHeight: "26px", boxSizing: "border-box", borderRadius: 8, border: `3px solid ${color}`, background: "var(--surface)", fontWeight: 600, color: "var(--fg)", opacity: v === "∞" ? 0.6 : 1, fontSize: 14 }}>{v}</div>
          <div style={{ fontSize: 11, fontWeight: 600, color, minHeight: 14 }}>{ptr === k ? ptrLabel : ""}</div>
        </div>
      ))}
    </div>
  );
}

// Spiller: figur til venstre, pseudokode, norsk forklaring av aktiv linje og variabler til høyre.
// Hjelpekomponenter for utgangspunktet: input vises alltid, før og under simuleringen.
export function StartArray({ values, idxBase = 1, caption, colors, names }: {
  values: React.ReactNode[];
  idxBase?: number;
  caption?: React.ReactNode;
  colors?: (string | null | undefined)[];
  names?: React.ReactNode[];
}) {
  return (
    <div>
      {caption && <div className="small muted" style={{ marginBottom: 4 }}>{rt(caption)}</div>}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "flex-end" }}>
        {values.map((v, k) => (
          <div key={k} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)" }}>{idxBase + k}</div>
            <div style={{ minWidth: 40, padding: "5px 6px", borderRadius: 8, border: `2px solid ${(colors && colors[k]) || CL.idle}`, fontWeight: 600, textAlign: "center", background: "var(--surface)" }}>{v}</div>
            {names && <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)" }}>{names[k]}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
export function StartTable({ caption, colLabels, rowLabels, cells }: {
  caption?: React.ReactNode;
  colLabels: React.ReactNode[];
  rowLabels: React.ReactNode[];
  cells: React.ReactNode[][];
}) {
  return (
    <div style={{ overflowX: "auto" }}>
      {caption && <div className="small muted" style={{ marginBottom: 4 }}>{rt(caption)}</div>}
      <table className="tab" style={{ fontSize: 14 }}>
        <thead><tr><th></th>{colLabels.map((c, k) => <th key={k}>{c}</th>)}</tr></thead>
        <tbody>{cells.map((row, r) => <tr key={r}><th>{rowLabels[r]}</th>{row.map((v, k) => <td key={k} style={{ textAlign: "center" }}>{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
// Algoritmebanken viser bare kode, simulering og kjøretid. Forklaringstekst skjules der.
export const SimBare = React.createContext(false);

export function AlgoPlayer<S extends AlgoStep>({ title, steps, render, codeLines, legend, start, intro, varNotes, fit, varsOpen, varsPlain, codeMaxH, wrap, bannerBelow, varsInFig, dense, varNotesCols, pseudoPal, btnsRight }: {
  title: React.ReactNode;
  steps: S[];
  render: (st: S) => React.ReactNode;
  codeLines?: CodeLine[];
  legend?: readonly LegendItem[];
  start?: React.ReactNode;
  intro?: React.ReactNode;
  varNotes?: (readonly [name: React.ReactNode, text: React.ReactNode])[];
  why?: React.ReactNode;
  fit?: boolean;
  varsOpen?: boolean;
  varsPlain?: boolean;
  codeMaxH?: number | string;
  wrap?: boolean;
  bannerBelow?: boolean;
  varsInFig?: boolean;
  dense?: boolean;
  varNotesCols?: boolean | number;
  pseudoPal?: PseudoPalette;
  btnsRight?: boolean;
}) {
  // Én visning: alle stegene, med den aktive kodelinjen markert.
  const bare = React.useContext(SimBare);
  const measRef = React.useRef<HTMLDivElement>(null);
  const [minH, setMinH] = React.useState(0);
  // Høyden til den høyeste simuleringen, så kontrollene ikke hopper mellom steg.
  React.useLayoutEffect(() => {
    const m = measRef.current;
    if (!m) return;
    let mx = 0;
    for (const c of Array.from(m.children) as HTMLElement[]) mx = Math.max(mx, c.offsetHeight);
    setMinH(mx);
  }, [steps, bare]);
  const list = steps.map((_, i) => i);
  const S = useSteps(list.length);
  const cur = Math.min(S.i, list.length - 1);
  const st = steps[list[cur]];
  const active: LineNo[] = st.line == null ? [] : Array.isArray(st.line) ? st.line : [st.line];
  const ln = codeLines && active.length ? codeLines.find(l => !l.hdr && String(l.n) === String(active[0])) : null;
  const bannerFor = (st: S) => (
          <div style={{ minHeight: fit ? 0 : 100, display: "flex", flexDirection: "column", justifyContent: "center", margin: fit ? "0 0 6px" : "0 0 8px" }}>
            {!fit && st.cond && /(Ja|Nei)\s*$/.test(st.cond) ? (() => {
              const ans = (st.cond.match(/(Ja|Nei)\s*$/) as RegExpMatchArray)[1];
              const q = st.cond.replace(/\s*(Ja|Nei)\s*$/, "").replace(/\?\s*$/, "?");
              const ja = ans === "Ja";
              return (
                <div role="status" style={{ boxSizing: "border-box", height: fit ? 52 : 100, padding: "4px 16px", borderRadius: 14, border: "3px solid " + (ja ? "var(--green)" : "var(--red)"), background: ja ? "var(--green-soft)" : "var(--red-soft)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 22, fontWeight: 600, color: "var(--fg)" }}>{rt(q)}</span>
                    <span style={{ padding: "6px 20px", borderRadius: 999, background: ja ? "var(--green)" : "var(--red)", color: "#fff", fontSize: 26, fontWeight: 600 }}>{ja ? "Ja, sant" : "Nei, usant"}</span>
                  </div>
                  {st.then && <div style={{ fontSize: 18, color: "var(--fg)" }}><b>Derfor:</b> {rt(st.then)}</div>}
                </div>
              );
            })() : (
              <div className="banner" aria-live="polite" style={fit ? { padding: "8px 14px", display: "flex", flexDirection: "column", gap: 2 } : { padding: "6px 12px", fontSize: 20, fontWeight: 600 }}>{fit ? (<><div style={{ fontSize: 19, fontWeight: 600 }}>{st.banner ? rt(st.banner) : ""}{st.cond && /(Ja|Nei)\s*$/.test(st.cond) && <span style={{ marginLeft: 10, fontSize: 24, fontWeight: 600, color: /Ja\s*$/.test(st.cond) ? "var(--green)" : "var(--red)" }}>{/Ja\s*$/.test(st.cond) ? "✓" : "✗"}</span>}</div>{st.what && <div style={{ fontSize: 16, marginTop: 2, lineHeight: 1.4 }}>{rt(st.what)}</div>}</>) : (st.banner ? rt(st.banner) : st.what ? rt(st.what.split(/(?<=[.!?]) /)[0]) : <span className="muted">&nbsp;</span>)}</div>
            )}
          </div>
  );
  const varsFor = (st: S) => (
    <React.Fragment>
          <Vars items={st.vars || []} plain={varsPlain} />
          {!bare && varNotes && (fit ? <details open={varsOpen} style={{ marginTop: 4 }}><summary style={{ cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Variabler</summary><div className="small muted" style={{ marginTop: 4, ...(varNotesCols ? { display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 10 } : {}) }}>{varNotes.map((v, k) => <div key={k}><b>{rt(v[0])}</b>: {rt(v[1])}</div>)}</div></details> : <div className="small muted" style={{ marginTop: 4 }}>{varNotes.map((v, k) => <div key={k}><b>{rt(v[0])}</b>: {rt(v[1])}</div>)}</div>)}
          {st.counters && (
            <div className="counters" style={{ marginTop: 4, fontSize: 13 }}>
              {st.counters.map((c, k) => <span key={k} style={{ marginRight: 10 }}>{c[0]} <b style={{ color: c[2] || "var(--fg)" }}>{c[1]}</b></span>)}
            </div>
          )}
    </React.Fragment>
  );
  const btnsEl = (
            <div className="row" style={{ marginTop: 8, flexWrap: "wrap", gap: 6 }}>
              <button onClick={S.reset} style={{ minHeight: 34 }}>⏮ Start på nytt</button>
              <button onClick={S.prev} disabled={cur === 0} style={{ minHeight: 34 }}>◀ Forrige steg</button>
              <button onClick={() => S.setPlay(!S.play)} style={{ minHeight: 34 }}><SimPlayLabel playing={S.play} /></button>
              <button onClick={S.next} disabled={cur >= list.length - 1} style={{ minHeight: 34 }}>Neste steg ▶</button>
              <button onClick={S.end} style={{ minHeight: 34 }}>⏭ Siste steg</button>
              <select value={S.speed} onChange={e => S.setSpeed(Number(e.target.value))} style={{ minHeight: 34 }} aria-label="Hastighet">
                <option value={2200}>langsom</option>
                <option value={1300}>middels</option>
                <option value={700}>rask</option>
              </select>
            </div>
  );
  return (
    <section data-sim="1" className={fit ? "algofit" : undefined} style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0", ...(fit ? { height: "calc(100vh - 110px)", minHeight: 540, display: "flex", flexDirection: "column", boxSizing: "border-box", overflow: "hidden", padding: 8 } : {}) }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b data-title="1" style={{ fontSize: 16 }}>{rt(title)}</b>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span className="counter">Steg {cur + 1}/{list.length}</span>
        </div>
      </div>
      {legend && <div style={{ margin: "4px 0" }}><VizLegend items={legend} /></div>}
      {!bare && intro && (fit ? <details style={{ margin: "2px 0 4px", fontSize: 14 }}><summary style={{ cursor: "pointer", fontWeight: 600 }}>Hva vi gjør</summary><div style={{ marginTop: 4 }}>{rt(intro)}</div></details> : <div className="rule" style={{ margin: "6px 0", fontSize: 14 }}><b>Hva vi gjør:</b> {rt(intro)}</div>)}
      {!bare && !fit && start && <div style={{ margin: "6px 0", padding: "6px 8px", border: "1px dashed var(--line)", borderRadius: 10 }}><div className="small" style={{ fontWeight: 600, marginBottom: 4 }}>Eksempel: utgangspunktet før vi starter</div>{start}</div>}
      <div className={fit ? "algofit-body" : undefined} style={fit ? { display: "flex", flexWrap: "nowrap", gap: 12, alignItems: "stretch", marginTop: 6, flex: "1 1 auto", minHeight: 0 } : { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: fit ? "3 1 0" : "3 1 340px", minWidth: 0, position: "relative", ...(fit ? { display: "flex", flexDirection: "column", minHeight: 0 } : {}) }}>
          {!bannerBelow && <ReservertHoyde steg={steps} st={st} vis={s => bannerFor(s)} />}          <div style={fit && !varsInFig ? { flex: "1 1 auto", minHeight: 0, display: "flex", flexDirection: "column" } : fit ? { flexShrink: 0 } : { minHeight: minH }}>{render(st)}</div>
          {varsInFig && <ReservertHoyde steg={steps} st={st} vis={s => varsFor(s)} />}
          {bannerBelow && <ReservertHoyde steg={steps} st={st} vis={s => bannerFor(s)} />}
          {!btnsRight && btnsEl}
          {/* Skjult måling av alle steg, så kontrollene under ikke hopper når høyden endrer seg. */}
          <div ref={measRef} aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 0, overflow: "hidden", visibility: "hidden", pointerEvents: "none" }}>
            {steps.map((s, i) => <div key={i}>{render(s)}</div>)}
          </div>
        </div>
        <div style={{ flex: fit ? "2 1 0" : "2 1 260px", minWidth: 0, ...(fit ? { overflowY: "auto", minHeight: 0 } : {}) }}>
          {btnsRight && btnsEl}
          {codeLines && <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a = []) => <CodePanel lines={codeLines} active={a} next={s.nxt} maxH={codeMaxH} wrap={wrap} dense={dense} pal={pseudoPal} />} />}
          {!fit && !bare && (st.lexp || ln) && <div style={{ margin: "6px 0", padding: "4px 8px", borderLeft: "4px solid var(--amber)", background: "var(--amber-soft)", fontSize: 13 }}><b>Linje {ln ? ln.ln : active[0]}:</b> {rt(st.lexp || ln?.m)}</div>}
          {!varsInFig && <ReservertHoyde steg={steps} st={st} vis={s => varsFor(s)} />}
        </div>
      </div>
      {!fit && <div style={{ fontSize: 17, marginTop: 8, lineHeight: 1.5, minHeight: 80 }}>
        {!bare && st.what && <span>{rt(st.what)}</span>}
        {!bare && st.why && <span className="muted"> {rt(st.why)}</span>}
      </div>}
    </section>
  );
}

// ---------- Binærsøk: BISECT (pensum, appendiks D) ----------
export const BS_A = [2, 5, 8, 12, 16, 23, 38];
export const BS_V = 38;
export const BS_CODE = [
  { hdr: true, t: "BISECT(A, p, r, v)" },
  { n: "1", ln: 1, t: "if p ≤ r", m: "Har vi fortsatt et segment å lete i? Hvis ikke, finnes ikke v." },
  { n: "2", ln: 2, t: "  q = ⌊(p + r)/2⌋", m: "Midtpunktet i segmentet A[p…r]." },
  { n: "3", ln: 3, t: "  if v == A[q]", m: "Er midtverdien lik v? Da er vi ferdige." },
  { n: "4", ln: 4, t: "    return q", m: "Fant v på plass q." },
  { n: "5", ln: 5, t: "  elseif v < A[q]", m: "v kan bare ligge til venstre for q." },
  { n: "6", ln: 6, t: "    return BISECT(A, p, q − 1, v)", m: "Fjern høyre halvdel og søk i venstre." },
  { n: "7", ln: 7, t: "  else return BISECT(A, q + 1, r, v)", m: "Fjern venstre halvdel og søk i høyre." },
  { n: "8", ln: 8, t: "return nil", m: "Tomt segment: v finnes ikke i A." }
];

// Fyll i samme farge som kanten, så tekst, ramme og fyll i boksene stemmer (brukes i forelesning 3).
export const FILL_OF: Record<string, string> = {};
[[CL.cur, "#fef3c7"], [CL.ptr, "#f3e8ff"], [CL.cmp, "#cffafe"], [CL.mov, "#fce7f3"], [CL.piv, "#ffedd5"], [CL.ok, "#dcfce7"], [CL.out, "#ccfbf1"], [CL.blu, "#dbeafe"]].forEach(([c, bg]) => { FILL_OF[c] = bg; });



// ---------- Merge-Sort: MERGE-SORT og MERGE (CLRS) ----------
export const MS_A = [38, 27, 43, 10];
export const MS_N = MS_A.length;
// Pseudokoden er lik lysarkene: MERGE-SORT (s. 278–284) og MERGE med vaktposter (s. 191–198).
// Samme tekst og linjenummer brukes i algoritmebanken.
export const MS_CODE = [
  { hdr: true, t: "MERGE-SORT(A, p, r)" },
  { n: "1", ln: 1, t: "if p ≥ r", m: "Tomt segment eller ett element? Da er det allerede sortert." },
  { n: "2", ln: 2, t: "  return", m: "Grunntilfellet: ingenting å gjøre." },
  { n: "3", ln: 3, t: "q = ⌊(p + r)/2⌋", m: "Finn midten. Segmentet deles i A[p : q] og A[q + 1 : r]." },
  { n: "4", ln: 4, t: "MERGE-SORT(A, p, q)", m: "Sorter venstre halvdel. Et rekursivt kall, som deler den enda en gang." },
  { n: "5", ln: 5, t: "MERGE-SORT(A, q + 1, r)", m: "Sorter høyre halvdel. Også et rekursivt kall." },
  { n: "6", ln: 6, t: "MERGE(A, p, q, r)", m: "Begge halvdelene er sortert. Flett dem sammen." },
  { hdr: true, t: "MERGE(A, p, q, r)" },
  { n: "M1", ln: 1, t: "copy into L and R", m: "Kopier A[p : q] til L og A[q + 1 : r] til R. Sett ∞ sist i begge: vaktposten." },
  { n: "M2", ln: 2, t: "for k = p to r", m: "Fyll A[p : r] med ett element per runde." },
  { n: "M3", ln: 3, t: "  if L[i] ≤ R[j]", m: "Sammenlign de to minste elementene som ikke er brukt." },
  { n: "M4", ln: 4, t: "    A[k] = L[i]", m: "Venstre er minst (eller lik). Skriv det til A[k]." },
  { n: "M5", ln: 5, t: "    i = i + 1", m: "Neste element i L rykker frem." },
  { n: "M6", ln: 6, t: "  else A[k] = R[j]", m: "Ellers er høyre minst. Skriv det til A[k]." },
  { n: "M7", ln: 7, t: "    j = j + 1", m: "Neste element i R rykker frem." }
];


export const GOLD_LEG = "#d97706";

export const PART_CODE: CodeLine[] = [
  { hdr: true, t: "PARTITION(A, p, r)" },
  { n: "P1", ln: 1, t: "x = A[r]", m: "Pivot x er siste element i segmentet." },
  { n: "P2", ln: 2, t: "i = p − 1", m: "i er grensen: alt til og med plass i er ≤ x. Ingen elementer ennå." },
  { n: "P3", ln: 3, t: "for j = p to r − 1", m: "j går gjennom alle elementene unntatt pivot." },
  { n: "P4", ln: 4, t: "  if A[j] ≤ x", m: "Er A[j] mindre enn eller lik pivot?" },
  { n: "P5", ln: 5, t: "    i = i + 1", m: "Den lille delen blir ett element større." },
  { n: "P6", ln: 6, t: "    exchange A[i] with A[j]", m: "Byt A[i] og A[j]: A[j] er ≤ x og kommer inn i den lille delen." },
  { n: "P7", ln: 7, t: "exchange A[i + 1] with A[r]", m: "Sett pivot mellom den lille og den store delen." },
  { n: "P8", ln: 8, t: "return i + 1", m: "Returner pivots endelige plass." }
];
export const QS_CODE = [
  { hdr: true, t: "QUICKSORT(A, p, r)" },
  { n: "QS1", ln: 1, t: "if p < r", m: "Mer enn ett element? Ellers er det ferdig." },
  { n: "QS2", ln: 2, t: "  q = PARTITION(A, p, r)", m: "Plasser pivot på sin endelige plass q." },
  { n: "QS3", ln: 3, t: "  QUICKSORT(A, p, q − 1)", m: "Sorter venstre del (rekursivt)." },
  { n: "QS4", ln: 4, t: "  QUICKSORT(A, q + 1, r)", m: "Sorter høyre del (rekursivt)." },
  { hdr: true, t: "PARTITION(A, p, r)" },
  ...PART_CODE.slice(1)
];
export const RQ_CODE = [
  { hdr: true, t: "RANDOMIZED-QUICKSORT(A, p, r)" },
  { n: "R1", ln: 1, t: "if p < r", m: "Mer enn ett element? Ellers er det ferdig." },
  { n: "R2", ln: 2, t: "  q = RANDOMIZED-PARTITION(A, p, r)", m: "Partisjon med tilfeldig pivot." },
  { n: "R3", ln: 3, t: "  RANDOMIZED-QUICKSORT(A, p, q − 1)", m: "Sorter venstre del." },
  { n: "R4", ln: 4, t: "  RANDOMIZED-QUICKSORT(A, q + 1, r)", m: "Sorter høyre del." },
  { hdr: true, t: "RANDOMIZED-PARTITION(A, p, r)" },
  { n: "RP1", ln: 1, t: "i = Random(p, r)", m: "Velg en tilfeldig indeks i mellom p og r." },
  { n: "RP2", ln: 2, t: "exchange A[r] and A[i]", m: "Flytt det valgte elementet bakerst, der pivot skal være." },
  { n: "RP3", ln: 3, t: "return Partition(A, p, r)", m: "Nå er pivot bakerst. Vanlig PARTITION gjør resten." },
  { hdr: true, t: "PARTITION(A, p, r)" },
  ...PART_CODE.slice(1)
];

// Kjører Quicksort (rnd = false) eller Randomized-Quicksort (rnd = true) med et forhåndsbestemt "tilfeldig" valg.
// Figuren går nedover: hvert kall har sin egen rad. Partisjonen gjøres i raden for kallet, og delene under
// blir egne rader med piler fra forelderen. Når partisjonen er ferdig, fryses raden, og pivot står på sin plass.
export const QS_TREE_Y = (d: number) => 6 + d * 70;   // y for nivå d, nedover
export const QS_SP = 12;                    // avstand mellom tall i samme rad (samme som i Merge-Sort)
export const QS_NODE = 40;                  // størrelse på tallboksene
export const QS_SEG = "#334155";            // stiplet ramme rundt raden vi jobber med
// CL2 ligger i felles-farger.ts (uten importer), så det kan brukes ved modul-oppstart.
export { CL2 } from "./felles-farger";
