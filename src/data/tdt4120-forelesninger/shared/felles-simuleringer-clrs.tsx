// Migrert fra TDT4120-artifacten (15-felles-simuleringer-clrs.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { Vars, colorPseudo, rt } from "./felles-komponenter";
import { AlgoBoard, CL, colX, spanX, useSteps } from "./felles-algoritmefigurer";
import { VizLegend } from "./felles-algoritmevisualisering";

// ---------- Algoritmesimuleringer med original pseudokode (CLRS / pensum) ----------
// Hver simulering følger pseudokoden linje for linje. Den aktive linjen markeres,
// og de norske forklaringene står i egen kolonne ved siden av koden.

// Kodepanel: viser bare blokken som er aktiv nå (og hovedprosedyren). "Vis hele" åpner resten.
// Pseudokodepanelet er kompakt og rullbart: hele pseudokoden er med, og den aktive linjen rulles inn i synsfeltet.
export function CodePanel({ lines, active, next }) {
  const boxRef = React.useRef(null);
  const actKey = active.map(String).join(",") + "|" + (next || []).map(x => String(x.n)).join(",");
  React.useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const el = box.querySelector("[data-active='1']");
    if (!el) return;
    box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2);
  }, [actKey]);
  return (
    <div ref={boxRef} style={{ position: "relative", border: "1px solid var(--line)", borderRadius: 10, background: "var(--surface)", fontSize: 15, overflow: "auto", maxHeight: 380, overflowX: "auto" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 1, padding: "4px 10px", background: "var(--line)", fontWeight: 800 }}>Pseudokode</div>
      {lines.map((l, k) => {
        if (l.hdr) return <div key={k} style={{ padding: "4px 10px", fontWeight: 800, color: "var(--muted)", borderTop: "1px solid var(--line)" }}>{l.t}</div>;
        const on = active.some(a => String(a) === String(l.n));
        const nx = (next || []).find(x => String(x.n) === String(l.n));
        const nxBg = nx ? (nx.c === "ja" ? "#dcfce7" : "#fee2e2") : "transparent";
        const nxTag = nx ? (nx.tag || (nx.c === "ja" ? "sant → denne" : "usant → denne")) : "";
        return (
          <div key={k} data-active={on ? "1" : undefined} style={{ padding: "1px 10px", whiteSpace: "pre", fontFamily: "ui-monospace, Menlo, monospace", background: on ? "#fde68a" : nxBg, fontWeight: on || nx ? 800 : 400, color: "var(--fg)", lineHeight: 1.5, borderLeft: nx ? "4px solid " + (nx.c === "ja" ? "var(--green)" : "var(--red)") : "4px solid transparent" }}>
            <span style={{ display: "inline-block", width: 26, color: "var(--muted)" }}>{l.ln || ""}</span>{colorPseudo(l.t)}
            {nx && <span style={{ display: "block", fontSize: 13, paddingLeft: 26, color: nx.c === "ja" ? "var(--green)" : "var(--red)" }}>→ {nxTag}</span>}
          </div>
        );
      })}
    </div>
  );
}

// Handlingssteg: et steg der figuren endrer seg (flytting, verdi, synlighet eller sammenligning).
export const ACT_CACHE = new WeakMap();
export function actIdx(steps) {
  if (ACT_CACHE.has(steps)) return ACT_CACHE.get(steps);
  const sig = s => JSON.stringify([
    (s.items || []).map(i => [i.id, Math.round(i.x * 10), i.y, i.v, i.op]),
    (s.tItems || []).map(i => [i.v, i.op]),
    s.aux ? s.aux.map(a => a.vals.join(",") + "|" + a.ptr) : null,
    s.arrows ? s.arrows.length : 0
  ]);
  const out = [];
  let prev = null;
  steps.forEach((s, i) => {
    const g = sig(s);
    if (i === 0 || i === steps.length - 1 || g !== prev || s.cond) out.push(i);
    prev = g;
  });
  ACT_CACHE.set(steps, out);
  return out;
}

// Hjelpetabeller (L, R) under figuren.
export function AuxRow({ name, color, vals, ptr, ptrLabel }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "flex-end", flexWrap: "wrap", margin: "4px 0" }}>
      <b style={{ color, minWidth: 22 }}>{name}</b>
      {vals.map((v, k) => (
        <div key={k} style={{ textAlign: "center" }}>
          <div style={{ width: 32, height: 32, lineHeight: "26px", boxSizing: "border-box", borderRadius: 8, border: `3px solid ${color}`, background: "var(--surface)", fontWeight: 800, color: "var(--fg)", opacity: v === "∞" ? 0.6 : 1, fontSize: 14 }}>{v}</div>
          <div style={{ fontSize: 11, fontWeight: 800, color, minHeight: 14 }}>{ptr === k ? ptrLabel : ""}</div>
        </div>
      ))}
    </div>
  );
}

// Spiller: figur til venstre, pseudokode, norsk forklaring av aktiv linje og variabler til høyre.
// Hjelpekomponenter for utgangspunktet: input vises alltid, før og under simuleringen.
export function StartArray({ values, idxBase = 1, caption, colors, names }) {
  return (
    <div>
      {caption && <div className="small muted" style={{ marginBottom: 4 }}>{rt(caption)}</div>}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "flex-end" }}>
        {values.map((v, k) => (
          <div key={k} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>{idxBase + k}</div>
            <div style={{ minWidth: 40, padding: "5px 6px", borderRadius: 8, border: `2px solid ${(colors && colors[k]) || CL.idle}`, fontWeight: 800, textAlign: "center", background: "var(--surface)" }}>{v}</div>
            {names && <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>{names[k]}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
export function StartTable({ caption, colLabels, rowLabels, cells }) {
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

export function AlgoPlayer({ title, steps, render, codeLines, legend, start, intro, varNotes, why, fit }) {
  // Én visning: alle stegene, med den aktive kodelinjen markert.
  const bare = React.useContext(SimBare);
  const measRef = React.useRef(null);
  const [minH, setMinH] = React.useState(0);
  // Høyden til den høyeste simuleringen, så kontrollene ikke hopper mellom steg.
  React.useLayoutEffect(() => {
    const m = measRef.current;
    if (!m) return;
    let mx = 0;
    for (const c of m.children) mx = Math.max(mx, c.offsetHeight);
    setMinH(mx);
  }, [steps, bare]);
  const list = steps.map((_, i) => i);
  const S = useSteps(list.length);
  const cur = Math.min(S.i, list.length - 1);
  const st = steps[list[cur]];
  const active = st.line == null ? [] : Array.isArray(st.line) ? st.line : [st.line];
  const ln = codeLines && active.length ? codeLines.find(l => !l.hdr && String(l.n) === String(active[0])) : null;
  return (
    <section data-sim="1" className={fit ? "algofit" : undefined} style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0", ...(fit ? { height: "calc(100vh - 110px)", minHeight: 540, display: "flex", flexDirection: "column", boxSizing: "border-box", overflow: "hidden", padding: 8 } : {}) }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b data-title="1" style={{ fontSize: 16 }}>{rt(title)}</b>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span className="counter">Steg {cur + 1}/{list.length}</span>
        </div>
      </div>
      {legend && <div style={{ margin: "4px 0" }}><VizLegend items={legend} /></div>}
      {!bare && intro && (fit ? <details style={{ margin: "2px 0 4px", fontSize: 14 }}><summary style={{ cursor: "pointer", fontWeight: 700 }}>Hva vi gjør</summary><div style={{ marginTop: 4 }}>{rt(intro)}</div></details> : <div className="rule" style={{ margin: "6px 0", fontSize: 14 }}><b>Hva vi gjør:</b> {rt(intro)}</div>)}
      {!bare && !fit && start && <div style={{ margin: "6px 0", padding: "6px 8px", border: "1px dashed var(--line)", borderRadius: 10 }}><div className="small" style={{ fontWeight: 800, marginBottom: 4 }}>Eksempel: utgangspunktet før vi starter</div>{start}</div>}
      <div className={fit ? "algofit-body" : undefined} style={fit ? { display: "flex", flexWrap: "nowrap", gap: 12, alignItems: "stretch", marginTop: 6, flex: "1 1 auto", minHeight: 0 } : { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: fit ? "3 1 0" : "3 1 340px", minWidth: 0, position: "relative", ...(fit ? { display: "flex", flexDirection: "column", minHeight: 0 } : {}) }}>
          <div style={{ minHeight: fit ? 0 : 100, display: "flex", flexDirection: "column", justifyContent: "center", margin: fit ? "0 0 6px" : "0 0 8px" }}>
            {!fit && st.cond && /(Ja|Nei)\s*$/.test(st.cond) ? (() => {
              const ans = st.cond.match(/(Ja|Nei)\s*$/)[1];
              const q = st.cond.replace(/\s*(Ja|Nei)\s*$/, "").replace(/\?\s*$/, "?");
              const ja = ans === "Ja";
              return (
                <div role="status" style={{ boxSizing: "border-box", height: fit ? 52 : 100, padding: "4px 16px", borderRadius: 14, border: "3px solid " + (ja ? "var(--green)" : "var(--red)"), background: ja ? "var(--green-soft)" : "var(--red-soft)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 22, fontWeight: 800, color: "var(--fg)" }}>{rt(q)}</span>
                    <span style={{ padding: "6px 20px", borderRadius: 999, background: ja ? "var(--green)" : "var(--red)", color: "#fff", fontSize: 26, fontWeight: 900 }}>{ja ? "Ja, sant" : "Nei, usant"}</span>
                  </div>
                  {st.then && <div style={{ fontSize: 18, color: "var(--fg)" }}><b>Derfor:</b> {rt(st.then)}</div>}
                </div>
              );
            })() : (
              <div className="banner" aria-live="polite" style={fit ? { padding: "8px 14px", display: "flex", flexDirection: "column", gap: 2 } : { padding: "6px 12px", fontSize: 20, fontWeight: 700 }}>{fit ? (<><div style={{ fontSize: 19, fontWeight: 800 }}>{st.banner ? rt(st.banner) : ""}{st.cond && /(Ja|Nei)\s*$/.test(st.cond) && <span style={{ marginLeft: 10, fontSize: 24, fontWeight: 900, color: /Ja\s*$/.test(st.cond) ? "var(--green)" : "var(--red)" }}>{/Ja\s*$/.test(st.cond) ? "✓" : "✗"}</span>}</div>{st.what && <div style={{ fontSize: 16, marginTop: 2, lineHeight: 1.4 }}>{rt(st.what)}</div>}</>) : (st.banner ? rt(st.banner) : st.what ? rt(st.what.split(/(?<=[.!?]) /)[0]) : <span className="muted">&nbsp;</span>)}</div>
            )}
          </div>
          <div style={fit ? { flex: "1 1 auto", minHeight: 0, display: "flex", flexDirection: "column" } : { minHeight: minH }}>{render(st)}</div>
          <div className="row" style={{ marginTop: 8, flexWrap: "wrap", gap: 6 }}>
            <button onClick={S.reset} style={{ minHeight: 34 }}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={{ minHeight: 34 }}>◀ Forrige steg</button>
            <button onClick={() => S.setPlay(!S.play)} style={{ minHeight: 34 }}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= list.length - 1} style={{ minHeight: 34 }}>Neste steg ▶</button>
            <button onClick={S.end} style={{ minHeight: 34 }}>⏭ Siste steg</button>
            <select value={S.speed} onChange={e => S.setSpeed(Number(e.target.value))} style={{ minHeight: 34 }} aria-label="Hastighet">
              <option value={2200}>langsom</option>
              <option value={1300}>middels</option>
              <option value={700}>rask</option>
            </select>
          </div>
          {/* Skjult måling av alle steg, så kontrollene under ikke hopper når høyden endrer seg. */}
          <div ref={measRef} aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 0, overflow: "hidden", visibility: "hidden", pointerEvents: "none" }}>
            {steps.map((s, i) => <div key={i}>{render(s)}</div>)}
          </div>
        </div>
        <div style={{ flex: fit ? "2 1 0" : "2 1 260px", minWidth: 0, ...(fit ? { overflowY: "auto", minHeight: 0 } : {}) }}>
          {codeLines && <CodePanel lines={codeLines} active={active} next={st.nxt} />}
          {!fit && !bare && (st.lexp || ln) && <div style={{ margin: "6px 0", padding: "4px 8px", borderLeft: "4px solid var(--amber)", background: "var(--amber-soft)", fontSize: 13 }}><b>Linje {ln ? ln.ln : active[0]}:</b> {rt(st.lexp || ln.m)}</div>}
          <Vars items={st.vars || []} />
          {!bare && varNotes && (fit ? <details style={{ marginTop: 4 }}><summary style={{ cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Variabler</summary><div className="small muted" style={{ marginTop: 4 }}>{varNotes.map((v, k) => <div key={k}><b>{rt(v[0])}</b>: {rt(v[1])}</div>)}</div></details> : <div className="small muted" style={{ marginTop: 4 }}>{varNotes.map((v, k) => <div key={k}><b>{rt(v[0])}</b>: {rt(v[1])}</div>)}</div>)}
          {st.counters && (
            <div className="counters" style={{ marginTop: 4, fontSize: 13 }}>
              {st.counters.map((c, k) => <span key={k} style={{ marginRight: 10 }}>{c[0]} <b style={{ color: c[2] || "var(--fg)" }}>{c[1]}</b></span>)}
            </div>
          )}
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
  { n: "5", ln: 5, t: "  else if v < A[q]", m: "v kan bare ligge til venstre for q." },
  { n: "6", ln: 6, t: "    return BISECT(A, p, q − 1, v)", m: "Fjern høyre halvdel og søk i venstre." },
  { n: "7", ln: 7, t: "  else return BISECT(A, q + 1, r, v)", m: "Fjern venstre halvdel og søk i høyre." },
  { n: "8", ln: 8, t: "return nil", m: "Tomt segment: v finnes ikke i A." }
];

// Fyll i samme farge som kanten, så tekst, ramme og fyll i boksene stemmer (brukes i forelesning 3).
export const FILL_OF = {};
[[CL.cur, "#fef3c7"], [CL.ptr, "#f3e8ff"], [CL.cmp, "#cffafe"], [CL.mov, "#fce7f3"], [CL.piv, "#ffedd5"], [CL.ok, "#dcfce7"], [CL.out, "#ccfbf1"], [CL.blu, "#dbeafe"]].forEach(([c, bg]) => { FILL_OF[c] = bg; });

export function bisectSteps(v) {
  const A = BS_A, n = A.length, out = [];
  let cmp = 0;
  const Y_IN = 58, Y_OUT = 112;
  const draw = (p, r, q, hit, leave) => {
    const items = A.map((val, k) => {
      const idx = k + 1;
      const gone = leave && idx >= leave[0] && idx <= leave[1];
      const inR = idx >= p && idx <= r && !gone;
      const tg = [];
      if (inR && idx === p) tg.push("p");
      if (inR && idx === r) tg.push("r");
      if (inR && idx === q) tg.push("q");
      const isQ = inR && idx === q;
      return {
        id: "a" + k, v: val, idx, x: colX(k, n),
        y: inR ? Y_IN : Y_OUT, op: inR ? 1 : 0.3,
        c: isQ ? (hit ? CL.ok : CL.ptr) : (inR && idx === r) ? CL.ok : inR ? CL.cur : CL.idle,
        bg: isQ ? (hit ? "#dcfce7" : "#f3e8ff") : (inR && idx === r) ? "#dcfce7" : inR ? "#fef3c7" : undefined,
        glow: isQ ? (hit ? CL.ok : CL.ptr) : null,
        tag: tg.length ? tg.join(" · ") : null, tc: isQ ? (hit ? CL.ok : CL.ptr) : CL.cur
      };
    });
    const brackets = (p <= r && !hit) ? [{ a: spanX(p, r, n).a, b: spanX(p, r, n).b, y: 36, c: CL.cur, t: `søkeområde ${p}…${r}` }] : [];
    return { items, brackets };
  };
  const push = (o, dr) => out.push(Object.assign({ vars: [["p", p, "v-p"], ["r", r, "v-r"], ["q", qv === null ? "–" : qv, "v-q"], ["A[q]", qv === null ? "–" : A[qv - 1], "v-A"], ["v", v, "v-n"]], counters: [["Runder", cmp]], line: null, banner: null, cond: "", what: "", why: "" }, dr, o));
  const size = (p, r) => Math.max(0, r - p + 1);
  let p = 1, r = n;
  let qv = null;   // midten i denne runden, vises i variabelpanelet
  while (true) {
    qv = null;
    push({ line: "1", banner: `BISECT(A, {{cur:${p}}}, {{sorted:${r}}}, {{k:${v}}}): if p ≤ r`, cond: `{{cur:${p}}} ≤ {{sorted:${r}}}? ${p <= r ? "Ja" : "Nei"}`, nxt: p <= r ? [{ n: "2", c: "ja", tag: "sant → finn midten" }] : [{ n: "8", c: "nei", tag: "usant → return nil" }], then: p <= r ? `Vi regner ut midten q.` : `Segmentet er tomt, så v finnes ikke i A.`, what: p <= r ? `Segmentet A[{{cur:${p}}}…{{sorted:${r}}}] har {{max:${size(p, r)}}} ${size(p, r) === 1 ? "element" : "elementer"} igjen. Vi leter videre.` : `p = {{cur:${p}}} er større enn r = {{sorted:${r}}}: segmentet er tomt.`, why: "Så lenge segmentet har elementer, må vi sjekke midten.", counters: [["Runder", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, 0, false, null));
    if (p > r) {
      push({ line: "8", banner: "return nil", what: "Segmentet er tomt, så v finnes ikke i A.", why: "Vi har sjekket alle mulige plasser uten å finne v." , counters: [["Runder", cmp], ["Elementer igjen", 0]]}, draw(1, 0, 0, false, null));
      return out;
    }
    const q = Math.floor((p + r) / 2);
    qv = q;
    push({ line: "2", banner: `q = ⌊({{cur:${p}}} + {{sorted:${r}}})/2⌋ = {{ptr:${q}}}`, what: `Midten er plass {{ptr:${q}}}. Verdien der er {{ptr:${A[q - 1]}}}.`, why: "Vi deler segmentet på midten, så halveres søkeområdet i hvert kall.", counters: [["Runder", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, false, null));
    cmp++;
    push({ line: "3", banner: `v == A[{{ptr:${q}}}]? {{k:${v}}} == {{ptr:${A[q - 1]}}}?`, cond: `{{k:${v}}} == {{ptr:${A[q - 1]}}}? ${v === A[q - 1] ? "Ja" : "Nei"}`, nxt: v === A[q - 1] ? [{ n: "4", c: "ja", tag: "sant → return q" }] : [{ n: "5", c: "nei", tag: "usant → sjekk mindre eller større" }], then: v === A[q - 1] ? `v er funnet på plass ${q}.` : `v er ikke på midten, så vi må lete videre.`, what: v === A[q - 1] ? `A[{{ptr:${q}}}] = {{k:${v}}}. Verdien er funnet.` : `{{k:${v}}} er ikke lik {{ptr:${A[q - 1]}}}. Vi må lete videre.`, why: "Dette er den eneste sammenligningen med elementet i midten.", counters: [["Runder", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, v === A[q - 1], null));
    if (v === A[q - 1]) {
      push({ line: "4", banner: `return q = {{ptr:${q}}}`, what: `Svaret er indeks {{ptr:${q}}}.`, why: "Hver runde halverer søkeområdet, så vi trenger bare lg n runder i stedet for n sammenligninger.", counters: [["Runder", cmp], ["Elementer igjen", 1]] }, draw(p, r, q, true, null));
      return out;
    }
    if (v < A[q - 1]) {
      push({ line: "5", banner: `v < A[{{ptr:${q}}}]: {{k:${v}}} < {{ptr:${A[q - 1]}}}`, cond: `{{k:${v}}} < {{ptr:${A[q - 1]}}}? Ja`, nxt: [{ n: "6", c: "ja", tag: "sant → fjern høyre halvdel" }], then: `v er mindre enn midten, så vi fjerner høyre halvdel (plass ${q} til ${r}).`, what: `{{k:${v}}} er mindre enn {{ptr:${A[q - 1]}}}, så hvis v finnes, er den til venstre for q.`, why: "A er sortert, så alt til høyre for q er større enn A[q].", counters: [["Runder", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, false, null));
      push({ line: "6", banner: `Fjerner høyre halvdel: plass {{ptr:${q}}}…{{sorted:${r}}}`, what: `Plassene {{ptr:${q}}}…{{sorted:${r}}} fjernes fra søkeområdet. Det er {{max:${r - q + 1}}} ${r - q + 1 === 1 ? "element" : "elementer"} som ikke kan være v.`, why: "Vi slipper å sjekke dem. Det er hele ideen med å halvere.", counters: [["Runder", cmp], ["Elementer igjen", size(p, q - 1)]] }, draw(p, q - 1, 0, false, [q, r]));
      r = q - 1;
    } else {
      push({ line: "5", banner: `v < A[{{ptr:${q}}}]: {{k:${v}}} < {{ptr:${A[q - 1]}}}?`, cond: `{{k:${v}}} < {{ptr:${A[q - 1]}}}? Nei`, nxt: [{ n: "7", c: "nei", tag: "usant → søk til høyre" }], then: `v er ikke mindre enn midten, så v kan bare ligge til høyre for q.`, what: `{{k:${v}}} er ikke mindre enn {{ptr:${A[q - 1]}}}. Derfor må v ligge til høyre for q, hvis den finnes.`, why: "A er sortert, så alt til venstre for q er mindre enn eller lik A[q]. Da kan ikke v finnes der.", counters: [["Runder", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, false, null));
      push({ line: "7", banner: `Fjerner venstre halvdel: plass {{cur:${p}}}…{{ptr:${q}}}`, what: `Plassene {{cur:${p}}}…{{ptr:${q}}} fjernes fra søkeområdet. Det er {{max:${q - p + 1}}} ${q - p + 1 === 1 ? "element" : "elementer"} som ikke kan være v.`, why: "Halvparten av området er borte, og vi søker i resten.", counters: [["Runder", cmp], ["Elementer igjen", size(q + 1, r)]] }, draw(q + 1, r, 0, false, [p, q]));
      p = q + 1;
    }
  }
}
export const BS_STEPS = bisectSteps(BS_V);

export function SimBisect() {
  return (
    <AlgoPlayer title={`Binærsøk: BISECT(A, 1, ${BS_A.length}, ${BS_V})`} steps={BS_STEPS} codeLines={BS_CODE} fit
      legend={[[CL.cur, "Søkeområdet"], [CL.ptr, "Midten q"], [CL.ok, "Funnet"], [CL.idle, "Fjernet fra søket (blekna)"]]}
      intro={"Binærsøk krever at tabellen er sortert. Vi sjekker midten av søkeområdet, og fjerner den halvdelen som ikke kan inneholde v. Midten finner vi med ⌊(p + r)/2⌋, der ⌊ ⌋ betyr at vi runder ned."}
      varNotes={[["[[amber:p]]", "første plass i søkeområdet (gul)"], ["[[green:r]]", "siste plass i søkeområdet (grønn)"], ["[[purple:q]]", "midten, ⌊(p + r)/2⌋ (lilla)"], ["[[pink:v]]", "tallet vi leter etter, 38 (rosa)"], ["[[teal:A]][q]", "tallet på midten (grønn)"]]}
      render={st => <AlgoBoard h={176} items={st.items} brackets={st.brackets} />} />
  );
}

// ---------- Merge-Sort: MERGE-SORT og MERGE (CLRS) ----------
export const MS_A = [4, 1, 3, 2];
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

// Figuren bygges nedover (som i læreboka): deling i to om gangen, deretter fletting oppover.
// Hvert steg lager NYE bokser (tallene flyttes ikke); gamle bokser blir stående.
export function msRun4() {
  const out = [];
  const n = MS_A.length;
  const D = Math.round(Math.log2(n));
  const BOX = 46, SP = 12;                    // boks-størrelse (px) og avstand mellom tall i samme segment (%)
  const SEG_C = "#334155";                    // stiplet ramme rundt segmentet vi sorterer nå
  const GOLD_C = "#d97706", GOLD_BG = "#fef3c7";
  const BLUE_BG = "#dbeafe";
  const boxes = [];                           // {id, v, x (%), y (px), c, bg, hot}
  const arrows = [];                          // gruppepiler (deling og fletting), blir stående
  let extra = [];                             // pilen for ett tall, vises bare i steget der tallet skrives
  const rep = MS_A.map(() => -1);             // rep[elementId] = indeks på boksen som viser elementet nå
  const arr = MS_A.map((_, k) => k);          // arr[pos] = elementId som står på posisjon pos nå
  let cmp = 0;
  const splitY = d => 34 + d * 78;
  const mergeY = d => 34 + (2 * D - d) * 78;
  const segSize = d => n / Math.pow(2, d);
  const cX = (d, b) => (b + 0.5) * (100 / Math.pow(2, d));                    // midten av segment b på nivå d
  const eX = (d, b, t) => cX(d, b) + (t - (segSize(d) - 1) / 2) * SP;          // plass for nr. t i segmentet
  const gCenter = ids => ids.reduce((s, id) => s + boxes[rep[id]].x, 0) / ids.length;
  const gBottom = ids => boxes[rep[ids[0]]].y + BOX;
  const addBox = (v, x, y, c, bg) => { boxes.push({ id: "b" + boxes.length, v, x, y, c, bg, hot: true }); return boxes.length - 1; };
  const idsOf = ids => ids.map(id => boxes[rep[id]].id);
  const ring = (ids, c) => ({ ids: idsOf(ids), c });
  const pushArrow = (x1, y1, x2, y2, c, dash) => arrows.push({ x1, y1, x2, y2, c, dash });
  const snap = (o, rings) => {
    const items = boxes.map(b => ({ id: b.id, v: b.v, x: b.x, y: b.y, c: b.c, bg: b.bg, sz: BOX, glow: b.hot ? CL.out : undefined }));
    boxes.forEach(b => { b.hot = false; });
    extra = [];
    out.push(Object.assign({ items, arrows: arrows.concat(extra), rings: rings || [], brackets: [], aux: null, vars: [], counters: [["Sammenligninger", cmp]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };

  // Startraden: alle tallene i A, på nivå 0
  MS_A.forEach((v, k) => { rep[k] = addBox(v, eX(0, 0, k), splitY(0), CL.blu, BLUE_BG); });
  boxes.forEach(b => { b.hot = false; });

  // Deling: nye bokser for segmentet p..r på neste nivå, med blå piler fra forelderen til hver halvdel
  function splitInto(p, q, r, dep) {
    const size = segSize(dep + 1);
    const parentIds = [], Lids = [], Rids = [];
    for (let k = p; k <= r; k++) parentIds.push(k - 1);
    for (let k = p; k <= q; k++) Lids.push(k - 1);
    for (let k = q + 1; k <= r; k++) Rids.push(k - 1);
    const pc = gCenter(parentIds), pb = gBottom(parentIds);
    parentIds.forEach(id => {
      const b = Math.floor(id / size), t = id % size;
      rep[id] = addBox(MS_A[id], eX(dep + 1, b, t), splitY(dep + 1), CL.blu, BLUE_BG);
    });
    pushArrow(pc, pb, gCenter(Lids), splitY(dep + 1), CL.blu, false);
    pushArrow(pc, pb, gCenter(Rids), splitY(dep + 1), CL.blu, false);
  }

  // MERGE(A, p, q, r) med vaktposter: L og R får ∞ sist, og hver runde sammenlignes L[i] og R[j].
  // Når den ene halvdelen er tom, er vaktposten ∞, så den andre halvdelen vinner alle sammenligningene.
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
    pushArrow(gCenter(Lid), gBottom(Lid), tgtX, tgtY, CL.grn, false);
    pushArrow(gCenter(Rid), gBottom(Rid), tgtX, tgtY, CL.grn, false);
    const aux = () => [
      { name: "L", color: CL.cmp, vals: [...Lv, "∞"], ptr: i, ptrLabel: "i" },
      { name: "R", color: CL.mov, vals: [...Rv, "∞"], ptr: j, ptrLabel: "j" }
    ];
    const restRings = () => [ring(Lid.slice(i), CL.cmp), ring(Rid.slice(j), CL.mov)];
    snap({ line: "M1", banner: "copy into L and R", what: `L = {{cmp:${[...Lv, "∞"].join(", ")}}} og R = {{mov:${[...Rv, "∞"].join(", ")}}}. Vi skriver over A, så vi trenger kopiene.`, why: "∞ er vaktposten. Den er større enn alt, så den blir ikke valgt før den andre halvdelen er tom.", aux: aux() }, [ring(Lid, CL.cmp), ring(Rid, CL.mov)]);
    for (let k = p; k <= r; k++) {
      snap({ line: "M2", banner: `for k = ${p} to ${r}: k = {{k:${k}}}`, what: `Vi fyller plass {{k:${k}}} i A med det minste elementet som ikke er brukt.`, why: "Når alle plassene p…r er fylt, er A[p…r] sortert.", aux: aux() }, restRings());
      const lval = lv(), rval = rv();
      const takeL = lval <= rval;
      cmp++;
      const bL = i < Lid.length ? boxes[rep[Lid[i]]] : null, bR = j < Rid.length ? boxes[rep[Rid[j]]] : null;
      const cL0 = bL && bL.c, cR0 = bR && bR.c, gL0 = bL && bL.bg, gR0 = bR && bR.bg;
      if (bL) { bL.c = CL.cmp; bL.bg = "#cffafe"; }
      if (bR) { bR.c = CL.mov; bR.bg = "#fce7f3"; }
      snap({ line: "M3", banner: `L[${i + 1}] = ${shown(lval)} ≤ R[${j + 1}] = ${shown(rval)}?`, cond: `${shown(lval)} ≤ ${shown(rval)}? ${takeL ? "Ja" : "Nei"}`,
        nxt: takeL ? [{ n: "M4", c: "ja", tag: "sant → ta fra L" }] : [{ n: "M6", c: "nei", tag: "usant → ta fra R" }],
        then: takeL ? `${shown(lval)} er minst, så vi tar den fra L.` : `${shown(rval)} er minst, så vi tar den fra R.`,
        what: takeL ? `Venstre er minst. Vi tar L[${i + 1}].` : `Høyre er minst. Vi tar R[${j + 1}].`,
        why: "Begge halvdelene er sortert, så den minste av de to fremste er den minste som gjenstår.", aux: aux() },
        [...(i < Lid.length ? [ring([Lid[i]], CL.cmp)] : []), ...(j < Rid.length ? [ring([Rid[j]], CL.mov)] : [])]);
      if (bL) { bL.c = cL0; bL.bg = gL0; }
      if (bR) { bR.c = cR0; bR.bg = gR0; }
      const id = takeL ? Lid[i] : Rid[j];
      const val = takeL ? lval : rval;
      const bb = Math.floor((k - 1) / segSize(dep)), t = (k - 1) % segSize(dep);
      const nb = addBox(val, eX(dep, bb, t), mergeY(dep), GOLD_C, GOLD_BG);
      extra.push({ x1: boxes[rep[id]].x, y1: boxes[rep[id]].y + BOX, x2: boxes[nb].x, y2: mergeY(dep), c: CL.out, dash: true });
      rep[id] = nb;
      arr[k - 1] = id;
      boxes[nb].c = CL.out; boxes[nb].bg = "#dcfce7";   // grønn kant og fyll ("skrevet nå")
      snap({ line: takeL ? "M4" : "M6", banner: `A[${k}] = ${takeL ? "L" : "R"}[${takeL ? i + 1 : j + 1}] = {{out:${val}}}`, what: `{{out:${val}}} skrives til A[${k}] som en ny boks. Pilen viser hvor tallet kommer fra.`, why: "", aux: aux() }, restRings());
      boxes[nb].c = GOLD_C; boxes[nb].bg = GOLD_BG;
      if (takeL) i++; else j++;
      snap({ line: takeL ? "M5" : "M7", banner: takeL ? `i = ${i + 1}` : `j = ${j + 1}`, what: takeL ? "i øker: neste element i L er nå det som står først." : "j øker: neste element i R er nå det som står først.", why: "Vi har brukt elementet, så vi går videre.", aux: aux() }, restRings());
    }
    snap({ line: null, banner: `A[${p}…${r}] er nå sortert`, what: `Hele segmentet er sortert. Vi går tilbake og fletter det med det neste segmentet.` }, [ring(arr.slice(p - 1, r), SEG_C)]);
  }

  function sort(p, r, dep) {
    const seg = arr.slice(p - 1, r);
    const tomt = p >= r;
    snap({ line: "1", banner: `MERGE-SORT(A, ${p}, ${r}): er p ≥ r?`, cond: `{{cur:${p}}} ≥ {{sorted:${r}}}? ${tomt ? "Ja" : "Nei"}`,
      nxt: tomt ? [{ n: "2", c: "ja", tag: "sant → return" }] : [{ n: "3", c: "nei", tag: "usant → del i to" }],
      then: tomt ? "Ett tall, så det er allerede sortert." : "Segmentet har flere tall, så vi deler det.",
      what: `Segmentet A[${p}…${r}] har ${r - p + 1} tall.` }, [ring(seg, SEG_C)]);
    if (tomt) {
      snap({ line: "2", banner: "return", what: "Ett tall står allerede der det skal være. Vi gjør ingenting.", why: "Dette er bunnen av rekursjonen." }, [ring(seg, SEG_C)]);
      return;
    }
    const q = Math.floor((p + r) / 2);
    const Lseg = arr.slice(p - 1, q), Rseg = arr.slice(q, r);
    splitInto(p, q, r, dep);
    snap({ line: "3", banner: `q = ⌊(${p} + ${r})/2⌋ = ${q}`, what: `Vi deler i to: A[${p}…${q}] og A[${q + 1}…${r}]. Hvert tall får en ny boks på neste nivå.` }, [ring(seg, SEG_C)]);
    snap({ line: "4", banner: `MERGE-SORT(A, ${p}, ${q}): sorter venstre halvdel`, what: "Venstre halvdel sorteres først, med sitt eget kall." }, [ring(Lseg, SEG_C)]);
    sort(p, q, dep + 1);
    snap({ line: "5", banner: `MERGE-SORT(A, ${q + 1}, ${r}): sorter høyre halvdel`, what: "Nå sorterer vi høyre halvdel på samme måte." }, [ring(Rseg, SEG_C)]);
    sort(q + 1, r, dep + 1);
    snap({ line: "6", banner: `MERGE(A, ${p}, ${q}, ${r}): flett`, what: "Begge halvdelene er sortert. Nå flettes de sammen.", why: "Det er flettingen som gjør jobben." }, [ring(arr.slice(p - 1, q), CL.cmp), ring(arr.slice(q, r), CL.mov)]);
    merge(p, q, r, dep);
  }

  sort(1, n, 0);
  snap({ line: null, banner: "Hele tabellen er sortert", what: `A = ${MS_A.slice().sort((x, y) => x - y).map(v => "{{sorted:" + v + "}}").join(", ")}.`, why: "Hver fletting går gjennom tallene én gang. Det er lg n nivåer, og hvert nivå koster Θ(n)." });
  return out;
}
export const MS_STEPS = msRun4();

export const GOLD_LEG = "#d97706";
export function SimMerge() {
  return (
    <AlgoPlayer title="Merge-Sort: deling nedover, sammenligning og fletting oppover" steps={MS_STEPS} codeLines={MS_CODE} fit legend={[[CL.blu, "Deling: tall som ikke er flettet ennå"], [GOLD_LEG, "Flettet, sortert"], [CL.out, "Skrevet nå"], [CL.cmp, "L (venstre kopi)"], [CL.mov, "R (høyre kopi)"], ["#334155", "Segmentet vi jobber med (stiplet)"]]}
      intro={"Merge-Sort deler tabellen i to, sorterer hver halvdel med seg selv, og flettes sammen. Et segment med ett tall er allerede sortert. Figuren viser delingen nedover, og flettingen oppover."}
      varNotes={[["p, r", "start og slutt på segmentet (plassnummer)"], ["q", "midten: ⌊(p + r) / 2⌋"], ["L, R", "kopier av de to halvdelene, klare til flettingen"], ["∞", "vaktpost sist i L og R"], ["i, j", "neste tall vi bruker i L og R"]]}
      render={st => (
        <div>
          <AlgoBoard h={410} items={st.items} arrows={st.arrows} rings={st.rings} />
          {st.aux && st.aux.map((x, k) => <AuxRow key={k} {...x} />)}
        </div>
      )} />
  );
}

export const PART_CODE = [
  { hdr: true, t: "PARTITION(A, p, r)" },
  { n: "P1", ln: 1, t: "x = A[r]", m: "Pivot x er siste element i segmentet." },
  { n: "P2", ln: 2, t: "i = p − 1", m: "i er grensen: alt til og med plass i er ≤ x. Ingen elementer ennå." },
  { n: "P3", ln: 3, t: "for j = p to r − 1", m: "j går gjennom alle elementene unntatt pivot." },
  { n: "P4", ln: 4, t: "  if A[j] ≤ x", m: "Er A[j] mindre enn eller lik pivot?" },
  { n: "P5", ln: 5, t: "    i = i + 1", m: "Den lille delen blir ett element større." },
  { n: "P6", ln: 6, t: "    bytt A[i] og A[j]", m: "Bytt A[j] inn i den lille delen. Hvis i = j, skjer ingenting synlig." },
  { n: "P7", ln: 7, t: "bytt A[i + 1] og A[r]", m: "Sett pivot mellom den lille og den store delen." },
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
  { n: "RP1", ln: 1, t: "i = RANDOM(p, r)", m: "Velg en tilfeldig indeks i mellom p og r." },
  { n: "RP2", ln: 2, t: "bytt A[r] og A[i]", m: "Flytt det valgte elementet bakerst, der pivot skal være." },
  { n: "RP3", ln: 3, t: "return PARTITION(A, p, r)", m: "Nå er pivot bakerst. Vanlig PARTITION gjør resten." },
  { hdr: true, t: "PARTITION(A, p, r)" },
  ...PART_CODE.slice(1)
];

// Kjører Quicksort (rnd = false) eller Randomized-Quicksort (rnd = true) med et forhåndsbestemt "tilfeldig" valg.
// Figuren går nedover: hvert kall har sin egen rad. Partisjonen gjøres i raden for kallet, og delene under
// blir egne rader med piler fra forelderen. Når partisjonen er ferdig, fryses raden, og pivot står på sin plass.
export const QS_TREE_Y = d => 6 + d * 70;   // y for nivå d, nedover
export const QS_SP = 12;                    // avstand mellom tall i samme rad (samme som i Merge-Sort)
export const QS_NODE = 40;                  // størrelse på tallboksene
export const QS_SEG = "#334155";            // stiplet ramme rundt raden vi jobber med
// CL2 ligger i felles-farger.ts (uten importer), så det kan brukes ved modul-oppstart.
export { CL2 } from "./felles-farger";
