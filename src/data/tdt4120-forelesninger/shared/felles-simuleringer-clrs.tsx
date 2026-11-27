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
                    <span style={{ padding: "6px 20px", borderRadius: 999, background: ja ? "var(--green)" : "var(--red)", color: "#fff", fontSize: 26, fontWeight: 900 }}>{ja ? "Ja, sant" : "Nei, ikke sant"}</span>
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
  { n: "8", ln: 8, t: "else return nil", m: "Tomt segment: v finnes ikke i A." }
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
  const push = (o, dr) => out.push(Object.assign({ vars: [["p", p, "v-p"], ["r", r, "v-r"], ["q", qv === null ? "–" : qv, "v-q"], ["A[q]", qv === null ? "–" : A[qv - 1], "v-A"], ["v", v, "v-n"]], counters: [["Sammenligninger", cmp]], line: null, banner: null, cond: "", what: "", why: "" }, dr, o));
  const size = (p, r) => Math.max(0, r - p + 1);
  let p = 1, r = n;
  let qv = null;   // midten i denne runden, vises i variabelpanelet
  while (true) {
    qv = null;
    push({ line: "1", banner: `BISECT(A, {{cur:${p}}}, {{sorted:${r}}}, {{k:${v}}}): if p ≤ r`, cond: `{{cur:${p}}} ≤ {{sorted:${r}}}? ${p <= r ? "Ja" : "Nei"}`, nxt: p <= r ? [{ n: "2", c: "ja", tag: "sant → finn midten" }] : [{ n: "8", c: "nei", tag: "usant → return nil" }], then: p <= r ? `Vi regner ut midten q.` : `Segmentet er tomt, så v finnes ikke i A.`, what: p <= r ? `Segmentet A[{{cur:${p}}}…{{sorted:${r}}}] har {{max:${size(p, r)}}} elementer igjen. Vi leter videre.` : `p = {{cur:${p}}} er større enn r = {{sorted:${r}}}: segmentet er tomt.`, why: "Så lenge segmentet har elementer, må vi sjekke midten.", counters: [["Sammenligninger", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, 0, false, null));
    if (p > r) {
      push({ line: "8", banner: "else return nil", what: "Segmentet er tomt, så v finnes ikke i A.", why: "Vi har sjekket alle mulige plasser uten å finne v." , counters: [["Sammenligninger", cmp], ["Elementer igjen", 0]]}, draw(1, 0, 0, false, null));
      return out;
    }
    const q = Math.floor((p + r) / 2);
    qv = q;
    push({ line: "2", banner: `q = ⌊({{cur:${p}}} + {{sorted:${r}}})/2⌋ = {{ptr:${q}}}`, what: `Midten er plass {{ptr:${q}}}. Verdien der er {{ptr:${A[q - 1]}}}.`, why: "Vi deler segmentet på midten, så halveres søkeområdet i hvert kall.", counters: [["Sammenligninger", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, false, null));
    cmp++;
    push({ line: "3", banner: `v == A[{{ptr:${q}}}]? {{k:${v}}} == {{ptr:${A[q - 1]}}}?`, cond: `{{k:${v}}} == {{ptr:${A[q - 1]}}}? ${v === A[q - 1] ? "Ja" : "Nei"}`, nxt: v === A[q - 1] ? [{ n: "4", c: "ja", tag: "sant → return q" }] : [{ n: "5", c: "nei", tag: "usant → sjekk mindre eller større" }], then: v === A[q - 1] ? `v er funnet på plass ${q}.` : `v er ikke på midten, så vi må lete videre.`, what: v === A[q - 1] ? `A[{{ptr:${q}}}] = {{k:${v}}}. Verdien er funnet.` : `{{k:${v}}} er ikke lik {{ptr:${A[q - 1]}}}. Vi må lete videre.`, why: "Dette er den eneste sammenligningen med elementet i midten.", counters: [["Sammenligninger", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, v === A[q - 1], null));
    if (v === A[q - 1]) {
      push({ line: "4", banner: `return q = {{ptr:${q}}}`, what: `Svaret er indeks {{ptr:${q}}}.`, why: "Vi fant v etter bare lg n sammenligninger, i stedet for n.", counters: [["Sammenligninger", cmp], ["Elementer igjen", 1]] }, draw(p, r, q, true, null));
      return out;
    }
    if (v < A[q - 1]) {
      push({ line: "5", banner: `v < A[{{ptr:${q}}}]: {{k:${v}}} < {{ptr:${A[q - 1]}}}`, cond: `{{k:${v}}} < {{ptr:${A[q - 1]}}}? Ja`, nxt: [{ n: "6", c: "ja", tag: "sant → fjern høyre halvdel" }], then: `v er mindre enn midten, så vi fjerner høyre halvdel (plass ${q} til ${r}).`, what: `{{k:${v}}} er mindre enn {{ptr:${A[q - 1]}}}, så hvis v finnes, er den til venstre for q.`, why: "A er sortert, så alt til høyre for q er større enn A[q].", counters: [["Sammenligninger", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, false, null));
      push({ line: "6", banner: `Fjerner høyre halvdel: plass {{ptr:${q}}}…{{sorted:${r}}}`, what: `Plassene {{ptr:${q}}}…{{sorted:${r}}} fjernes fra søkeområdet. Det er {{max:${r - q + 1}}} elementer som ikke kan være v.`, why: "Vi slipper å sjekke dem. Det er hele ideen med å halvere.", counters: [["Sammenligninger", cmp], ["Elementer igjen", size(p, q - 1)]] }, draw(p, q - 1, 0, false, [q, r]));
      r = q - 1;
    } else {
      push({ line: "5", banner: `v > A[{{ptr:${q}}}]: {{k:${v}}} > {{ptr:${A[q - 1]}}}`, cond: `{{k:${v}}} > {{ptr:${A[q - 1]}}}? Ja`, nxt: [{ n: "7", c: "ja", tag: "sant → fjern venstre halvdel" }], then: `v er større enn midten, så vi fjerner venstre halvdel (plass ${p} til ${q}).`, what: `{{k:${v}}} er større enn {{ptr:${A[q - 1]}}}, så hvis v finnes, er den til høyre for q.`, why: "A er sortert, så alt til venstre for q er mindre enn A[q].", counters: [["Sammenligninger", cmp], ["Elementer igjen", size(p, r)]] }, draw(p, r, q, false, null));
      push({ line: "7", banner: `Fjerner venstre halvdel: plass {{cur:${p}}}…{{ptr:${q}}}`, what: `Plassene {{cur:${p}}}…{{ptr:${q}}} fjernes fra søkeområdet. Det er {{max:${q - p + 1}}} elementer som ikke kan være v.`, why: "Halvparten av området er borte, og vi søker i resten.", counters: [["Sammenligninger", cmp], ["Elementer igjen", size(q + 1, r)]] }, draw(q + 1, r, 0, false, [p, q]));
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
export const MS_ROW = d => 28 + d * 64;
export const TREE_ROW = d => 6 + d * 54;
export const MS_CODE = [
  { hdr: true, t: "MERGE-SORT(A, p, r)" },
  { n: "1", ln: 1, t: "if p < r", m: "Mer enn ett element i segmentet? Ellers er det allerede sortert." },
  { n: "2", ln: 2, t: "  q = ⌊(p + r)/2⌋", m: "Finn midten. Segmentet deles i A[p…q] og A[q+1…r]." },
  { n: "3", ln: 3, t: "  MERGE-SORT(A, p, q)", m: "Sorter venstre halvdel. Et rekursivt kall, som deler den enda en gang." },
  { n: "4", ln: 4, t: "  MERGE-SORT(A, q + 1, r)", m: "Sorter høyre halvdel. Også et rekursivt kall." },
  { n: "5", ln: 5, t: "  MERGE(A, p, q, r)", m: "Begge halvdelene er sortert. Flett dem sammen." },
  { hdr: true, t: "MERGE(A, p, q, r)" },
  { n: "M1", ln: 1, t: "n1 = q − p + 1", m: "Antall elementer i venstre halvdel." },
  { n: "M2", ln: 2, t: "n2 = r − q", m: "Antall elementer i høyre halvdel." },
  { n: "M3", ln: 3, t: "let L[1 .. n1 + 1] and R[1 .. n2 + 1] be new arrays", m: "Lag to hjelpetabeller. Vi kopierer, så A kan skrives over." },
  { n: "M4", ln: 4, t: "for i = 1 to n1", m: "Kopier venstre halvdel til L, ett element om gangen." },
  { n: "M5", ln: 5, t: "  L[i] = A[p + i − 1]", m: "Kopier element nummer i fra venstre halvdel." },
  { n: "M6", ln: 6, t: "for j = 1 to n2", m: "Kopier høyre halvdel til R, ett element om gangen." },
  { n: "M7", ln: 7, t: "  R[j] = A[q + j]", m: "Kopier element nummer j fra høyre halvdel." },
  { n: "M8", ln: 8, t: "L[n1 + 1] = ∞", m: "Vaktpost: en verdi større enn alle, så L aldri blir tom før vi er ferdige." },
  { n: "M9", ln: 9, t: "R[n2 + 1] = ∞", m: "Vaktpost for R på samme måte." },
  { n: "M10", ln: 10, t: "i = 1", m: "i peker på det minste elementet som ikke er brukt i L." },
  { n: "M11", ln: 11, t: "j = 1", m: "j peker på det minste elementet som ikke er brukt i R." },
  { n: "M12", ln: 12, t: "for k = p to r", m: "Fyll A[p…r] med ett element per runde." },
  { n: "M13", ln: 13, t: "  if L[i] ≤ R[j]", m: "Sammenlign de to minste ikke-brukte elementene." },
  { n: "M14", ln: 14, t: "    A[k] = L[i]", m: "Venstre er minst. Skriv det til A[k]." },
  { n: "M15", ln: 15, t: "    i = i + 1", m: "Gå til neste element i L." },
  { n: "M16", ln: 16, t: "  else A[k] = R[j]", m: "Høyre er minst (eller lik). Skriv det til A[k]." },
  { n: "M17", ln: 17, t: "    j = j + 1", m: "Gå til neste element i R." }
];

export function msTree() {
  const nodes = [], edges = [];
  const go = (p, r, d, key, parent) => {
    const x = colX(((p - 1) + (r - 1)) / 2, MS_N);
    const node = { key, p, r, d, x, label: p === r ? String(p) : p + "–" + r };
    nodes.push(node);
    if (parent) edges.push({ x1: parent.x, y1: TREE_ROW(parent.d) + 46, x2: x, y2: TREE_ROW(d), plain: true, c: CL.idle });
    if (p < r) {
      const q = Math.floor((p + r) / 2);
      go(p, q, d + 1, key + "L", node);
      go(q + 1, r, d + 1, key + "R", node);
    }
  };
  go(1, MS_N, 0, "", null);
  return { nodes, edges, h: TREE_ROW(Math.max(...nodes.map(nd => nd.d))) + 60 };
}
export const MS_TREE = msTree();

export function msRun() {
  const n = MS_N, out = [];
  const E = MS_A.map((v, k) => ({ id: "e" + k, v, col: k, row: 0, dx: 0, c: CL.idle, glow: null, tag: null, tc: null, done: false, wrote: false }));
  const TS = {};
  let cmpN = 0, mvN = 0;
  const gapOf = d => (100 / n) * 0.34 / (d + 1);
  const clear = () => E.forEach(e => { e.c = e.done ? CL.ok : e.wrote ? CL.out : CL.idle; e.glow = null; e.tag = null; e.tc = null; });
  const seg = (p, r) => E.filter(e => e.col >= p - 1 && e.col <= r - 1);
  const setT = (key, c) => { TS[key] = { c }; };
  const span = (p, r, y, c, t) => ({ a: spanX(p, r, n).a, b: spanX(p, r, n).b, y, c, t });
  const snap = (o) => {
    const items = E.map(e => ({ id: e.id, v: e.v, x: colX(e.col, n) + e.dx, y: MS_ROW(e.row), c: e.c, glow: e.glow, tag: e.tag, tc: e.tc }));
    const tItems = MS_TREE.nodes.map(nd => {
      const s = TS[nd.key];
      const vals = seg(nd.p, nd.r).sort((a, b) => a.col - b.col).map(e => e.v).join(",");
      return { id: "t" + nd.key, v: vals, x: nd.x, y: TREE_ROW(nd.d), c: s ? s.c : CL.idle, op: s ? 1 : 0.35, fs: vals.length > 4 ? 11 : 13, wide: true };
    });
    out.push(Object.assign({ items, tItems, arrows: [], brackets: [], aux: null, vars: [], counters: [["Sammenligninger", cmpN], ["Flytt", mvN]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };

  const merge = (p, q, r, d, key) => {
    const Lel = seg(p, q).sort((a, b) => a.col - b.col), Rel = seg(q + 1, r).sort((a, b) => a.col - b.col);
    const n1 = Lel.length, n2 = Rel.length;
    const Lc = [], Rc = [];
    let i = 0, j = 0;
    const aux = () => [
      { name: "L", color: CL.cmp, vals: [...Lc, "∞"], ptr: i, ptrLabel: "i" },
      { name: "R", color: CL.mov, vals: [...Rc, "∞"], ptr: j, ptrLabel: "j" }
    ];
    const lv = (arr, idx) => (idx < arr.length ? arr[idx] : Infinity);
    clear(); setT(key, CL.cur);
    Lel.forEach(e => e.c = CL.cmp); Rel.forEach(e => e.c = CL.mov);
    snap({ line: "M1", banner: `n1 = q − p + 1 = {{max:${n1}}}`, brackets: [span(p, q, MS_ROW(d + 1) - 16, CL.cmp, `L: A[${p}}…${q}}]`), span(q + 1, r, MS_ROW(d + 1) - 16, CL.mov, `R: A[${q + 1}}…${r}}]`)], vars: [["p", p, "v-n"], ["q", q, "v-n"], ["r", r, "v-n"], ["n1", n1, "v-n"]], what: "Vi teller hvor mange elementer som er i venstre halvdel.", why: "Hjelpetabellene må ha riktig størrelse før vi lager dem." });
    snap({ line: "M2", banner: `n2 = r − q = {{max:${n2}}}`, vars: [["n1", n1, "v-n"], ["n2", n2, "v-n"]], what: "Vi teller hvor mange elementer som er i høyre halvdel.", why: "Da vet vi hvor store L og R skal være." });
    snap({ line: "M3", banner: "L og R er nye hjelpetabeller", aux: aux(), vars: [["n1", n1, "v-n"], ["n2", n2, "v-n"]], what: "L og R er tomme ennå. Ekstra plass til vaktposten ∞ på slutten.", why: "Vi kopierer før vi fletter, fordi A må skrives over under flettingen." });
    snap({ line: "M4", banner: `for i = 1 to {{max:${n1}}}`, aux: aux(), what: "Vi starter løkken som kopierer venstre halvdel.", why: "Den kjører n1 ganger, én gang for hvert element i venstre halvdel." });
    for (let t = 0; t < n1; t++) {
      Lc.push(Lel[t].v);
      snap({ line: "M5", banner: `L[{{ptr:${t + 1}}}] = A[{{ptr:${p + t}}}] = {{val:${Lel[t].v}}}`, aux: aux(), what: `Kopier element nummer {{ptr:${t + 1}}} fra venstre halvdel til L.`, why: "L er en kopi, så originalplassene i A kan brukes senere." });
    }
    snap({ line: "M6", banner: `for j = 1 to {{max:${n2}}}`, aux: aux(), what: "Så kopierer vi høyre halvdel til R.", why: "Samme prosedyre, bare for høyre halvdel." });
    for (let t = 0; t < n2; t++) {
      Rc.push(Rel[t].v);
      snap({ line: "M7", banner: `R[{{ptr:${t + 1}}}] = A[{{ptr:${q + t + 1}}}] = {{val:${Rel[t].v}}}`, aux: aux(), what: `Kopier element nummer {{ptr:${t + 1}}} fra høyre halvdel til R.`, why: "Nå har vi begge halvdelene i hjelpetabeller." });
    }
    snap({ line: "M8", banner: "L[n1 + 1] = ∞", aux: aux(), what: "Vaktposten ∞ settes sist i L.", why: "Når L er tom, blir ∞ større enn alt i R, så R blir valgt. Da trenger vi ingen egen sjekk for tom L." });
    snap({ line: "M9", banner: "R[n2 + 1] = ∞", aux: aux(), what: "Vaktposten ∞ settes sist i R.", why: "Samme idé for R." });
    snap({ line: "M10", banner: "i = 1", aux: aux(), vars: [["i", 1, "v-n"]], what: "i peker på første element i L.", why: "Vi har ikke brukt noe element fra L ennå." });
    snap({ line: "M11", banner: "j = 1", aux: aux(), vars: [["i", 1, "v-n"], ["j", 1, "v-n"]], what: "j peker på første element i R.", why: "Vi har ikke brukt noe element fra R ennå." });
    let kk = p;
    for (kk = p; kk <= r; kk++) {
      const k = kk - 1;
      snap({ line: "M12", banner: `for k = {{ptr:${p}}} to {{ptr:${r}}}: k = {{k:${kk}}}`, aux: aux(), vars: [["i", i + 1, "v-n"], ["j", j + 1, "v-n"], ["k", kk, "v-n"]], what: `Vi fyller plass {{k:${kk}}} i A med det minste ikke-brukte elementet.`, why: "Når alle plassene p…r er fylt, er A[p…r] sortert." });
      const lval = lv(Lc, i), rval = lv(Rc, j);
      const takeL = lval <= rval;
      cmpN++;
      snap({ line: "M13", banner: `L[{{i:${i + 1}}}] = ${i < n1 ? lval : "∞"} ≤ R[{{j:${j + 1}}}] = ${j < n2 ? rval : "∞"}?`, aux: aux(), cond: `${i < n1 ? lval : "∞"} ≤ ${j < n2 ? rval : "∞"}? ${takeL ? "Ja" : "Nei"}`, nxt: takeL ? [{ n: "14", c: "ja", tag: "sant → ta fra L" }] : [{ n: "16", c: "nei", tag: "usant → ta fra R" }], then: takeL ? `L[${i + 1}] = ${lval} skrives til A[${kk}].` : `R[${j + 1}] = ${rval} skrives til A[${kk}].`, vars: [["i", i + 1, "v-n"], ["j", j + 1, "v-n"], ["k", kk, "v-n"]], what: takeL ? `Venstre er minst. Vi tar L[{{i:${i + 1}}}].` : `Høyre er minst. Vi tar R[{{j:${j + 1}}}].`, why: "Begge halvdelene er sortert, så den minste av de to fremste er den minste som gjenstår." });
      const from = takeL ? Lel[i] : Rel[j];
      const oldX = colX(from.col, n) + from.dx, oldY = MS_ROW(from.row) + 25;
      from.row = d; from.col = k; from.dx = 0; from.wrote = true; from.glow = CL.out; from.tag = null;
      mvN++;
      const arrow = [{ x1: oldX, y1: oldY, x2: colX(k, n), y2: MS_ROW(d) + 25, c: CL.out, dash: true }];
      if (takeL) {
        snap({ line: "M14", banner: `A[{{k:${kk}}}] = L[{{i:${i + 1}}}] = {{val:${lval}}}`, aux: aux(), arrows: arrow, vars: [["i", i + 1, "v-n"], ["j", j + 1, "v-n"], ["k", kk, "v-n"]], what: `{{val:${lval}}} flyttes fra venstre halvdel til A[{{k:${kk}}}].`, why: "Plassen er nå endelig for denne flettingen." });
        i++;
        snap({ line: "M15", banner: `i = {{i:${i + 1}}}`, aux: aux(), arrows: [], vars: [["i", i + 1, "v-n"], ["j", j + 1, "v-n"], ["k", kk, "v-n"]], what: "i øker: neste element i L er nå det som står først.", why: "Vi har brukt L[i], så vi går videre." });
      } else {
        snap({ line: "M16", banner: `else A[{{k:${kk}}}] = R[{{j:${j + 1}}}] = {{val:${rval}}}`, aux: aux(), arrows: arrow, vars: [["i", i + 1, "v-n"], ["j", j + 1, "v-n"], ["k", kk, "v-n"]], what: `{{val:${rval}}} flyttes fra høyre halvdel til A[{{k:${kk}}}].`, why: "Plassen er nå endelig for denne flettingen." });
        j++;
        snap({ line: "M17", banner: `j = {{j:${j + 1}}}`, aux: aux(), arrows: [], vars: [["i", i + 1, "v-n"], ["j", j + 1, "v-n"], ["k", kk, "v-n"]], what: "j øker: neste element i R er nå det som står først.", why: "Vi har brukt R[j], så vi går videre." });
      }
      void k;
    }
    clear();
    seg(p, r).forEach(e => { e.done = true; e.wrote = false; e.c = CL.ok; });
    setT(key, CL.ok);
    snap({ line: "M12", banner: `A[{{ptr:${p}}}…{{ptr:${r}}}] er nå sortert`, aux: null, what: `Alle elementene i A[{{ptr:${p}}}…{{ptr:${r}}}] står i sortert rekkefølge på nivå {{ptr:${d}}}.`, why: "Derfor kan forrige nivå flette sine to halvdeler." });
  };

  const ms = (p, r, d, key) => {
    clear(); setT(key, CL.cur);
    seg(p, r).forEach(e => e.c = CL.cur);
    snap({ line: "1", banner: `MERGE-SORT(A, {{ptr:${p}}}, {{ptr:${r}}}): if p < r`, brackets: [span(p, r, MS_ROW(d) - 16, CL.cur, `A[${p}…${r}]`)], vars: [["p", p, "v-n"], ["r", r, "v-n"]], cond: `{{ptr:${p}}} < {{ptr:${r}}}? ${p < r ? "Ja" : "Nei"}`, nxt: p < r ? [{ n: "2", c: "ja", tag: "sant → del i to" }] : [{ n: "1", c: "nei", tag: "usant → ferdig, ingen endring" }], then: p < r ? `Segmentet har flere enn ett element, så vi deler det.` : `Bare ett element. Det er allerede sortert, så vi gjør ingenting.`, what: `Vi tar segmentet A[{{ptr:${p}}}…{{ptr:${r}}}], med {{max:${r - p + 1}}} element${r > p ? "er" : ""}. Det ligger på nivå {{ptr:${d}}}.`, why: d === 0 ? "Dette er hele tabellen. Her starter oppdelingen." : "Dette er en av delene vi fikk da den større delen ble delt." });
    if (p >= r) {
      seg(p, r).forEach(e => { e.done = true; });
      clear(); setT(key, CL.ok);
      snap({ line: "1", banner: "p < r er falsk: ett element", what: "Segmentet har bare ett element, så det er allerede sortert.", why: "Dette er bunnen av rekursjonen." });
      return;
    }
    const q = Math.floor((p + r) / 2);
    clear(); setT(key, CL.cur); seg(p, r).forEach(e => e.c = CL.cur);
    snap({ line: "2", banner: `q = ⌊({{ptr:${p}}} + {{ptr:${r}}})/2⌋ = {{ptr:${q}}}`, brackets: [span(p, q, MS_ROW(d) - 16, CL.cmp, `venstre ${p}}…${q}}`), span(q + 1, r, MS_ROW(d) - 16, CL.mov, `høyre ${q + 1}}…${r}}`)], vars: [["p", p, "v-n"], ["q", q, "v-n"], ["r", r, "v-n"]], what: `Vi deler på midten. Venstre halvdel er A[{{ptr:${p}}}…{{ptr:${q}}}], høyre er A[{{ptr:${q + 1}}}…{{ptr:${r}}}].`, why: "Hver halvdel sorteres for seg, og så flettes de sammen." });
    const gap = gapOf(d);
    seg(p, r).forEach(e => { e.row = d + 1; e.dx += e.col <= q - 1 ? -gap : gap; });
    snap({ line: "2", banner: "Halvdelene flyttes ned ett nivå", brackets: [span(p, q, MS_ROW(d + 1) - 16, CL.cmp, "venstre"), span(q + 1, r, MS_ROW(d + 1) - 16, CL.mov, "høyre")], what: "De to halvdelene er nå to separate delarrayer. Gapet viser at de sorteres hver for seg.", why: "Hver halvdel blir et eget rekursivt kall, og derfor får vi to nye noder i rekursjonstreet." });
    snap({ line: "3", banner: `MERGE-SORT(A, {{ptr:${p}}}, {{ptr:${q}}})`, what: "Første rekursive kall: venstre halvdel.", why: "Dette kallet sorterer A[p…q] før vi går videre." });
    ms(p, q, d + 1, key + "L");
    snap({ line: "4", banner: `MERGE-SORT(A, {{ptr:${q + 1}}}, {{ptr:${r}}})`, what: "Andre rekursive kall: høyre halvdel.", why: "Nå er venstre halvdel sortert, og vi sorterer høyre." });
    ms(q + 1, r, d + 1, key + "R");
    snap({ line: "5", banner: `MERGE(A, {{ptr:${p}}}, {{ptr:${q}}}, {{ptr:${r}}})`, what: "Begge halvdelene er sortert. Nå flettes de sammen.", why: "Det er flettingen som gjør jobben." });
    merge(p, q, r, d, key);
  };
  snap({ line: null, banner: `Vi sorterer {{max:${MS_N}}} tall med MERGE-SORT`, what: "Tabellen er uordnet. MERGE-SORT deler den i to, deler hver halvdel i to, og så videre, til hvert element står alene.", why: "Når alle er enkeltelementer, bygger vi opp igjen ved å flette." });
  ms(1, n, 0, "");
  snap({ line: null, banner: "Hele tabellen er sortert", what: "Alle nivåene er flettet sammen. Hver flettingen kostet lineær tid i størrelsen på segmentet.", why: "Det er lg n nivåer, og hvert nivå koster Θ(n). Totalt Θ(n lg n)." });
  return out;
}
export const MS_STEPS = msRun();

// ---- Merge-Sort: figuren bygges nedover (som i læreboka), og alle sammenligningene vises ----
// Hvert tall har en fast identitet (id). Figuren plasserer tallet etter nivå i treet og plass i delen.
export function msRun4() {
  // Læreboka-stil: hvert nivå er en rad med segmenter. Blå piler deler ned, grønne piler fletter opp.
  // Hvert steg lager NYE bokser (tallene flyttes ikke); gamle bokser blir stående.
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

  // Fletting: grønne piler fra de to halvdelene opp til det flettede segmentet, og ett nytt tall om gangen
  function merge(p, q, r, dep) {
    const Lid = [], Rid = [];
    for (let k = p; k <= q; k++) Lid.push(arr[k - 1]);
    for (let k = q + 1; k <= r; k++) Rid.push(arr[k - 1]);
    const Lv = Lid.map(id => MS_A[id]), Rv = Rid.map(id => MS_A[id]);
    let i = 0, j = 0;
    const tgtX = cX(dep, (p - 1) / segSize(dep)), tgtY = mergeY(dep);
    pushArrow(gCenter(Lid), gBottom(Lid), tgtX, tgtY, CL.grn, false);
    pushArrow(gCenter(Rid), gBottom(Rid), tgtX, tgtY, CL.grn, false);
    const aux = () => [
      { name: "L", color: CL.cmp, vals: [...Lv], ptr: i, ptrLabel: "i" },
      { name: "R", color: CL.mov, vals: [...Rv], ptr: j, ptrLabel: "j" }
    ];
    snap({ line: "5", banner: `MERGE(A, {{cur:${p}}}, {{ptr:${q}}}, {{sorted:${r}}}): flett sammen`, what: "Begge halvdelene er sortert. Nå setter vi dem sammen i riktig rekkefølge.", aux: aux() },
      [ring(Lid, CL.cmp), ring(Rid, CL.mov)]);
    snap({ line: "M3", banner: "Kopier halvdelene til L og R", what: `L = {{cmp:${Lv.join(", ")}}} og R = {{cmp:${Rv.join(", ")}}}. Vi skriver over A, så vi trenger kopiene.`, aux: aux() },
      [ring(Lid, CL.cmp), ring(Rid, CL.mov)]);
    for (let k = p; k <= r; k++) {
      const hasL = i < Lid.length, hasR = j < Rid.length;
      let takeL;
      if (hasL && hasR) {
        cmp++;
        takeL = Lv[i] <= Rv[j];
        const bL = boxes[rep[Lid[i]]], bR = boxes[rep[Rid[j]]], cL0 = bL.c, cR0 = bR.c, gL0 = bL.bg, gR0 = bR.bg;
        bL.c = CL.cmp; bR.c = CL.mov; bL.bg = "#cffafe"; bR.bg = "#fce7f3";   // både kant og fyll   // boksene får samme farge som tallene i teksten
        snap({ line: "M13", banner: `L[{{i:${i + 1}}}] = {{cmp:${Lv[i]}}} og R[{{j:${j + 1}}}] = {{moved:${Rv[j]}}}: er {{cmp:${Lv[i]}}} ≤ {{moved:${Rv[j]}}}?`, cond: `{{cmp:${Lv[i]}}} ≤ {{moved:${Rv[j]}}}? ${takeL ? "Ja" : "Nei"}`,
          nxt: takeL ? [{ n: "M14", c: "ja", tag: "sant → ta fra L" }] : [{ n: "M16", c: "nei", tag: "usant → ta fra R" }],
          then: takeL ? `{{cmp:${Lv[i]}}} er minst, så vi tar {{cmp:${Lv[i]}}} fra L.` : `{{moved:${Rv[j]}}} er minst, så vi tar {{moved:${Rv[j]}}} fra R.`,
          aux: aux() },
          [ring([Lid[i]], CL.cmp), ring([Rid[j]], CL.mov)]);
        bL.c = cL0; bR.c = cR0; bL.bg = gL0; bR.bg = gR0;
      } else {
        takeL = hasL;
      }
      const id = takeL ? Lid[i] : Rid[j];
      const val = takeL ? Lv[i] : Rv[j];
      const bb = Math.floor((k - 1) / segSize(dep)), t = (k - 1) % segSize(dep);
      const nb = addBox(val, eX(dep, bb, t), mergeY(dep), GOLD_C, GOLD_BG);
      extra.push({ x1: boxes[rep[id]].x, y1: boxes[rep[id]].y + BOX, x2: boxes[nb].x, y2: mergeY(dep), c: CL.out, dash: true });
      rep[id] = nb;
      if (takeL) i++; else j++;
      arr[k - 1] = id;
      boxes[nb].c = CL.out; boxes[nb].bg = "#dcfce7";   // grønn kant og fyll ("skrevet nå"), som i teksten
      const why = hasL && hasR ? "" : (takeL ? "Alle tallene i R er brukt, så vi tar resten fra L." : "Alle tallene i L er brukt, så vi tar resten fra R.");
      snap({ line: takeL ? "M14" : "M16", banner: `A[{{k:${k}}}] = {{out:${val}}}`, what: `{{out:${val}}} skrives til A[{{k:${k}}}] som en ny boks. Pilen viser hvor tallet kommer fra.`, why, aux: aux() },
        [ring(Lid.slice(i), CL.cmp), ring(Rid.slice(j), CL.mov)]);
      boxes[nb].c = GOLD_C; boxes[nb].bg = GOLD_BG;
    }
    snap({ line: "5", banner: `A[{{cur:${p}}}…{{sorted:${r}}}] er sortert`, what: "Hele segmentet er nå sortert. Vi går tilbake og fletter det med det neste segmentet." },
      [ring(arr.slice(p - 1, r), SEG_C)]);
  }

  function sort(p, r, dep) {
    const seg = arr.slice(p - 1, r);
    snap({ line: "1", banner: `MERGE-SORT(A, {{cur:${p}}}, {{sorted:${r}}}): er p < r?`, cond: `{{cur:${p}}} < {{sorted:${r}}}? ${p < r ? "Ja" : "Nei"}`,
      nxt: p < r ? [{ n: "2", c: "ja", tag: "sant → del i to" }] : [{ n: "1", c: "nei", tag: "usant → ferdig" }],
      then: p < r ? `Segmentet har flere enn ett tall, så vi deler det.` : `Bare ett tall. Det er allerede sortert.`,
      what: `Segmentet A[{{cur:${p}}}…{{sorted:${r}}}] har ${r - p + 1} tall.` }, [ring(seg, SEG_C)]);
    if (p >= r) return;
    const q = Math.floor((p + r) / 2);
    const Lseg = arr.slice(p - 1, q), Rseg = arr.slice(q, r);
    splitInto(p, q, r, dep);
    snap({ line: "2", banner: `q = ⌊({{cur:${p}}} + {{sorted:${r}}}) / 2⌋ = {{ptr:${q}}}`, what: `Vi deler i to: A[{{cur:${p}}}…{{ptr:${q}}}] og A[{{cur:${q + 1}}}…{{sorted:${r}}}]. Hvert tall får en ny boks på neste nivå.` }, [ring(seg, SEG_C)]);
    snap({ line: "3", banner: `Sorter venstre halvdel: A[{{cur:${p}}}…{{ptr:${q}}}]`, what: "Venstre halvdel sorteres først, med sitt eget kall." }, [ring(Lseg, SEG_C)]);
    sort(p, q, dep + 1);
    snap({ line: "4", banner: `Sorter høyre halvdel: A[{{cur:${q + 1}}}…{{sorted:${r}}}]`, what: "Nå sorterer vi høyre halvdel på samme måte." }, [ring(Rseg, SEG_C)]);
    sort(q + 1, r, dep + 1);
    merge(p, q, r, dep);
  }

  sort(1, n, 0);
  snap({ line: null, banner: "Hele tabellen er sortert", what: `A = ${MS_A.slice().sort((x, y) => x - y).map(v => "{{sorted:" + v + "}}").join(", ")}.`, why: "Hver fletting går gjennom tallene én gang." });
  return out;
}
export const MS_STEPS4 = msRun4();

export const GOLD_LEG = "#d97706";
export function SimMerge() {
  return (
    <AlgoPlayer title="Merge-Sort: deling nedover, sammenligning og fletting oppover" steps={MS_STEPS4} codeLines={MS_CODE} fit legend={[[CL.blu, "Deling: tall som ikke er flettet ennå"], [GOLD_LEG, "Flettet, sortert"], [CL.out, "Skrevet nå"], [CL.cmp, "L (venstre kopi)"], [CL.mov, "R (høyre kopi)"], ["#334155", "Segmentet vi jobber med (stiplet)"]]}
      intro={"Merge-Sort deler tabellen i to, sorterer hver halvdel med seg selv, og flettes sammen. Et segment med ett tall er allerede sortert. Figuren viser delingen nedover, og flettingen oppover."}
      varNotes={[["p, r", "start og slutt på segmentet (plassnummer)"], ["q", "midten: ⌊(p + r) / 2⌋"], ["L, R", "kopier av de to halvdelene, klare til flettingen"], ["i, j", "neste tall vi bruker i L og R"]]}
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
// ---------- Insertion-Sort (CLRS) ----------
export const IN_A = [3, 1, 4, 2];
export const IN_ROW = 80;
export const IN_CODE = [
  { hdr: true, t: "INSERTION-SORT(A, n)" },
  { n: "1", ln: 1, t: "for i = 2 to n", m: "Ytre løkke: [[blue:i]] går fra 2 til n. [[blue:i]] er plassen til elementet vi jobber med nå." },
  { n: "2", ln: 2, t: "  key = A[i]", m: "Løft elementet på plass [[blue:i]] ut og lagre det i [[purple:key]]. Plassen blir ledig (den stiplede ruten)." },
  { n: "3", ln: 3, t: "  j = i - 1", m: "Indre løkke: [[orange:j]] starter på plassen rett til venstre for [[blue:i]], altså det siste elementet i den sorterte delen." },
  { n: "4", ln: 4, t: "  while j > 0 and A[j] > key", m: "Er [[orange:j]] > 0, og er tallet på plass [[orange:j]] større enn [[purple:key]]? Bare da fortsetter løkken." },
  { n: "5", ln: 5, t: "    A[j + 1] = A[j]", m: "Flytt tallet på plass [[orange:j]] ett hakk til høyre, inn i det ledige rommet." },
  { n: "6", ln: 6, t: "    j = j - 1", m: "[[orange:j]] blir ett mindre, og vi sjekker neste element til venstre." },
  { n: "7", ln: 7, t: "  A[j + 1] = key", m: "Sett [[purple:key]] inn i det ledige rommet, rett til høyre for [[orange:j]]." }
];

export function insertionRun(A0) {
  const n = A0.length, out = [];
  const E = A0.map((v, k) => ({ id: "e" + k, v, col: k, lifted: false, c: CL.idle, glow: null, tag: null, tc: null }));
  let cmpN = 0, mvN = 0, hole = null, holeTag = null;
  const span = (p, r, y, c, t) => ({ a: spanX(p, r, n).a, b: spanX(p, r, n).b, y, c, t });
  // Verdien på plass k (1-basert) blant elementene som ikke er løftet ut.
  const valAt = k => { const e = E.find(x => x.col === k - 1 && !x.lifted); return e ? e.v : null; };
  const snap = (o, prefixEnd) => {
    const items = E.map(e => ({ id: e.id, v: e.v, x: colX(e.col, n), y: e.lifted ? 4 : IN_ROW, c: e.c, glow: e.glow, tag: e.tag, tc: e.tc }));
    if (hole !== null) items.push({ id: "hole", v: "", x: colX(hole, n), y: IN_ROW, c: CL.idle, dashed: true, tag: holeTag, tc: holeTag === "i" ? CL.piv : CL.idle });
    const brackets = prefixEnd >= 1 ? [span(1, prefixEnd, IN_ROW - 22, CL.ok, "sortert del A[1…i−1]")] : [];
    out.push(Object.assign({ sid: out.length, items, brackets, arrows: [], aux: null, vars: [], counters: [["Sammenligninger", cmpN], ["Flytt", mvN]], line: null, banner: null, what: "", why: "", cond: "", lexp: null }, o));
  };
  const reset = (prefixEnd) => E.forEach(e => { e.c = e.col <= prefixEnd - 1 && !e.lifted ? CL.ok : CL.idle; e.glow = null; e.tag = null; e.tc = null; });
  snap({ line: null, banner: "INSERTION-SORT: den sorterte delen vokser fra venstre", what: `Første element, {{sorted:${E[0].v}}}, er alene, så det er allerede sortert.`, why: "Ett element er alltid sortert. Vi begynner med [[blue:i]] = {{i:2}}." }, 1);
  for (let i = 2; i <= n; i++) {
    const key = E.find(e => e.col === i - 1);
    reset(i - 1);
    snap({ line: "1", banner: `Ytre løkke: i = {{i:${i}}}`, lexp: `Ytre løkke: [[blue:i]] = {{i:${i}}}. Elementet på plass {{i:${i}}} er {{plain:${key.v}}}, og det skal settes inn i den sorterte delen.`, what: `Plass {{i:${i}}} har verdien {{plain:${key.v}}}. Plassene til venstre er allerede sortert.`, why: "Vi skal sette dette elementet inn på riktig plass i den sorterte delen.", vars: [["i", i, "v-i"]] }, i - 1);
    key.lifted = true; key.c = CL.ptr; key.glow = CL.ptr; key.tag = "key"; key.tc = CL.ptr;
    hole = i - 1; holeTag = "i";
    snap({ line: "2", banner: `key = A[{{i:${i}}}] = {{key:${key.v}}}`, lexp: `[[purple:key]] = A[{{i:${i}}}] = {{key:${key.v}}}. Plassen {{i:${i}}} blir ledig, den stiplede ruten.`, what: `{{key:${key.v}}} løftes ut, og plass {{i:${i}}} står tom.`, why: "Det gir plass til at elementene til venstre kan flyttes.", vars: [["i", i, "v-i"], ["key", key.v, "v-key"]] }, i - 1);
    let j = i - 1;
    snap({ line: "3", banner: `j = i − 1 = {{j:${j}}}`, lexp: `[[orange:j]] = [[blue:i]] − 1 = {{j:${j}}}. Vi starter på plass {{j:${j}}}.`, what: `Vi begynner å sammenligne med elementet på plass {{j:${j}}}, som er {{j:${valAt(j)}}}.`, why: "Vi går mot venstre, fordi den sorterte delen er der.", vars: [["i", i, "v-i"], ["key", key.v, "v-key"], ["j", j, "v-j"]] }, i - 1);
    while (true) {
      const a = j > 0 ? E.find(e => e.col === j - 1 && !e.lifted) : null;
      reset(i - 1);
      key.lifted = true; key.c = CL.ptr; key.glow = CL.ptr; key.tag = "key"; key.tc = CL.ptr;
      if (a) { a.c = CL.cmp; a.tag = "j"; a.tc = CL.cmp; a.glow = CL.cmp; }
      if (j > 0) cmpN++;
      const bigger = a ? a.v > key.v : false;
      hole = j; holeTag = j === i - 1 ? "i" : "tomt";
      snap({ line: "4",
        banner: j > 0 ? `j > 0 og A[{{j:${j}}}] = {{j:${a.v}}} > {{key:${key.v}}}?` : `j = {{j:0}}: ingen flere elementer`,
        cond: j > 0 ? `{{j:${a.v}}} > {{key:${key.v}}}? ${bigger ? "Ja" : "Nei"}` : "j > 0? Nei",
        nxt: bigger ? [{ n: "5", c: "ja", tag: "sant → flytt nå" }] : [{ n: "7", c: "nei", tag: "usant → sett key inn her" }],
        then: j === 0 ? `Ingen plass til venstre. key settes inn på plass 1.` : bigger ? `{{j:${a.v}}} flyttes ett hakk til høyre, til plass ${j + 1}.` : `Stopp. key settes inn på plass ${j + 1}.`,
        what: j === 0 ? "Vi er helt til venstre, så key skal stå først." : bigger ? `{{j:${a.v}}} er større enn {{key:${key.v}}}, så {{j:${a.v}}} må flyttes ett hakk til høyre.` : `{{j:${a.v}}} er ikke større enn {{key:${key.v}}}. Da er riktig plass funnet.`,
        why: bigger ? "Den flyttes til høyre, slik at key kan komme lenger til venstre." : "Den sorterte delen er allerede i riktig orden for key.",
        vars: [["i", i, "v-i"], ["key", key.v, "v-key"], ["j", j, "v-j"]] }, i - 1);
      if (!bigger) break;
      const oldX = colX(j - 1, n), oldY = IN_ROW - 14;
      a.col = j; a.c = CL.mov; a.glow = CL.mov; a.tag = null; mvN++;
      hole = j - 1; holeTag = "tomt";
      snap({ line: "5", banner: `Flytt {{moved:${a.v}}} fra plass {{j:${j}}} til plass {{j:${j + 1}}}`, lexp: `Flytt {{moved:${a.v}}} fra plass {{j:${j}}} til plass {{j:${j + 1}}}. Plass {{j:${j}}} står nå tom.`, arrows: [{ x1: oldX, y1: oldY, x2: colX(j, n), y2: oldY, c: CL.mov, dash: true }], what: `{{moved:${a.v}}} flyttes ett hakk til høyre, og plass {{j:${j}}} står nå tom (stiplet).`, why: "Plassen til høyre er ledig, fordi key er løftet ut.", vars: [["i", i, "v-i"], ["key", key.v, "v-key"], ["j", j, "v-j"]] }, i - 1);
      j--;
      snap({ line: "6", banner: `j = {{j:${j}}}`, lexp: j > 0 ? `[[orange:j]] blir {{j:${j}}}. Vi sjekker plass {{j:${j}}} neste gang.` : `[[orange:j]] blir 0. Det finnes ingen plass til venstre å sjekke.`, what: j > 0 ? "Vi går ett steg lenger til venstre og sjekker neste element." : "Nå er j = 0, så det finnes ingen flere elementer til venstre å sammenligne med.", why: "Hvert element må sammenlignes med key, til vi finner riktig plass.", vars: [["i", i, "v-i"], ["key", key.v, "v-key"], ["j", j, "v-j"]] }, i - 1);
    }
    key.lifted = false; key.col = j; key.c = CL.ok; key.glow = null; key.tag = null;
    hole = null;
    E.forEach(e => { if (e.col <= i - 1 && e !== key && !e.lifted) e.c = CL.ok; });
    snap({ line: "7", banner: `A[{{j:${j + 1}}}] = key = {{key:${key.v}}}`, lexp: `Sett [[purple:key]] = {{key:${key.v}}} inn på plass {{j:${j + 1}}}, der det ledige rommet er.`, what: `{{key:${key.v}}} står nå på plass {{j:${j + 1}}}. Plassene 1 til {{i:${i}}} er sortert.`, why: "Den sorterte delen har nå ett element til.", vars: [["i", i, "v-i"]] }, i);
  }
  E.forEach(e => e.c = CL.ok);
  snap({ line: null, banner: "Hele tabellen er sortert", what: `Alle ${n} elementene står i sortert rekkefølge.`, why: "Hver innsetting bevarer at den sorterte delen er sortert. Det er løkkeinvarianten." }, n);
  return out;
}
export const IN_STEPS = insertionRun(IN_A);
// Én visualisering: fast rutenett med key-kolonne og én kolonne per element. Én ny rad per endret tabelltilstand.
// Kun den aktive raden har farger, og bare de som gjelder handlingen i gjeldende steg.
// Farger: key = lilla, j = oransje, i = blå, flytting = rosa, ferdig = grønn.
export const IN_BOX = 40;
export const IN_CELL = 44;
export const IN_TEGN = (() => {
  const n = IN_A.length;
  const xs = Array.from({ length: n }, (_, k) => colX(k, n));
  const info = st => {
    const cells = Array(n).fill(null); let kv = null, hole = null;
    st.items.forEach(it => {
      if (it.id === "hole") hole = xs.indexOf(it.x);
      else if (it.y === 4) kv = it.v;
      else cells[xs.indexOf(it.x)] = { v: it.v };
    });
    return { cells, kv, hole };
  };
  const sig = t => JSON.stringify([t.cells.map(c => (c ? c.v : "_")), t.kv, t.hole]);
  // Farger for gjeldende steg: { cells: [{b, t} | null], key, hole }. b = kant, t = tekst.
  const colsFor = (st, idx) => {
    const cells = Array(n).fill(null); let key = false, hole = null;
    const B = "var(--v-i)", J = "var(--v-j)", P = "var(--pink)", G = "var(--green)";
    const K = (() => { const m = (st.banner || "").match(/\{\{j:(\d+)\}\}/); return m ? +m[1] : 0; })();
    if (st.line === "2") { key = true; hole = B; }
    else if (st.line === "3") { key = true; hole = B; if (K > 0) cells[K - 1] = { b: J, t: J }; }
    else if (st.line === "4") { key = true; hole = B; if (K > 0) cells[K - 1] = { b: J, t: J }; }
    else if (st.line === "5") {
      key = true;
      const m = (st.banner || "").match(/fra plass \{\{j:(\d+)\}\} til plass \{\{j:(\d+)\}\}/);
      if (m) { hole = J; cells[(+m[2]) - 1] = { b: P, t: P }; }
    }
    else if (st.line === "6") { key = true; if (K > 0) cells[K - 1] = { b: J, t: J }; }
    else if (st.line === "7") {
      key = true;
      const m = (st.banner || "").match(/A\[\{\{j:(\d+)\}\}\]/);
      const N = m ? +m[1] : 0;
      if (N > 0) cells[N - 1] = { b: B, t: "var(--v-key)" };
    }
    else if (st.line == null && idx > 0) { for (let k = 0; k < n; k++) cells[k] = { b: G, t: G }; }
    return { cells, key, hole };
  };
  const rows = []; const frames = []; let prevSig = null;
  IN_STEPS.forEach((st, idx) => {
    const cur = info(st); const cs = sig(cur);
    if (idx === 0 || cs !== prevSig) rows.push({ cells: cur.cells, kv: cur.kv, hole: cur.hole });
    prevSig = cs;
    frames.push({ rowIdx: rows.length - 1, col: colsFor(st, idx) });
  });
  return { rows, frames };
})();
export function InsBox({ v, border, text, dashed }) {
  return (
    <span className="vb" style={{ width: IN_BOX, height: IN_BOX, minWidth: IN_BOX, fontSize: 18, fontWeight: 800, borderWidth: 2, borderStyle: dashed ? "dashed" : "solid", borderColor: border || "var(--line)", color: text || "var(--fg)", opacity: dashed && !border ? 0.5 : 1 }}>{v}</span>
  );
}
export function InsTegning({ sid }) {
  const boxRef = React.useRef(null);
  React.useEffect(() => {
    const box = boxRef.current; if (!box) return;
    const cur = box.querySelector('[data-cur="1"]'); if (!cur) return;
    box.scrollTop = Math.max(0, cur.offsetTop - 4);
  }, [sid]);
  const fr = IN_TEGN.frames[sid];
  const rows = IN_TEGN.rows.slice(0, fr.rowIdx + 1);
  const n = IN_A.length;
  const grid = { display: "grid", gridTemplateColumns: `repeat(${n + 1}, ${IN_CELL}px)`, justifyContent: "start", gap: 4, padding: "2px 6px", borderRadius: 8 };
  const slot = { width: IN_CELL, height: IN_CELL, display: "flex", alignItems: "center", justifyContent: "center" };
  return (
    <div ref={boxRef} aria-label="Tegning av fremgangsmåten" style={{ flex: "1 1 auto", minHeight: 0, overflowY: "auto", position: "relative", display: "flex", flexDirection: "column", gap: 2 }}>
      {rows.map((r, k) => {
        const cur = k === fr.rowIdx;
        const col = cur ? fr.col : null;
        return (
          <div key={k} data-cur={cur ? "1" : undefined} style={{ ...grid, background: cur ? "var(--surface)" : "transparent", boxShadow: cur ? "inset 0 0 0 1px var(--fg)" : "none" }}>
            <div style={slot}>{r.kv !== null && <InsBox v={r.kv} border={col && col.key ? "var(--v-key)" : null} text={col && col.key ? "var(--v-key)" : null} />}</div>
            {r.cells.map((c, j) => c === null
              ? <div key={j} style={slot}><InsBox v="" dashed border={col && col.hole && j === r.hole ? col.hole : null} /></div>
              : <div key={j} style={slot}><InsBox v={c.v} border={col && col.cells[j] ? col.cells[j].b : null} text={col && col.cells[j] ? col.cells[j].t : null} /></div>)}
          </div>
        );
      })}
    </div>
  );
}
export function SimInsertion() {
  return (
    <AlgoPlayer title="Insertion-Sort: sett inn hvert element på riktig plass" steps={IN_STEPS} codeLines={IN_CODE} fit legend={[["var(--v-key)", "key (lilla)"], ["var(--v-i)", "i (blå)"], ["var(--v-j)", "j (oransje)"], ["var(--pink)", "flytting (rosa)"], ["var(--green)", "ferdig (grønn)"]]}
      intro={"Insertion-Sort tar ett element av gangen, og setter det inn på riktig plass i den sorterte delen til venstre. Den sorterte delen starter med bare A[1], som alltid er sortert. Vi må huske at tabellen flyttes når vi setter inn."}
      why={"Insertion-Sort er den enkleste sorteringen, og den er grunnlaget for å lese løkkeinvarianter og beste/verste tilfelle. Eksemplet viser at algoritmen flytter tall bare så langt som nødvendig."}
      varNotes={[["i", "plassen til elementet vi tar ut nå (blå)"], ["key", "verdien som løftes ut av A[i] (lilla)"], ["j", "plassen vi sammenligner key med, fra høyre mot venstre (oransje)"], ["hull (stiplet)", "den ledige plassen der key skal settes inn; den flyttes mot venstre"], ["sortert del", "A[1…i−1], som vokser for hvert i (grønn)"]]}
      render={st => <InsTegning sid={st.sid} />} />
  );
}

// ---------- FIND-MAX (forelesning 1) ----------
export const FM_A = [4, 9, 2, 7];
export const FM_CODE = [
  { hdr: true, t: "FIND-MAX(A)" },
  { n: "1", ln: 1, t: "m = A[1]", m: "Anta at første tall er størst så langt." },
  { n: "2", ln: 2, t: "for i = 2 to A.length", m: "Gå gjennom resten av tallene, ett om gangen." },
  { n: "3", ln: 3, t: "  if A[i] > m", m: "Er det nye tallet større enn det største vi har sett?" },
  { n: "4", ln: 4, t: "    m = A[i]", m: "Ja: husk det nye største tallet." },
  { n: "5", ln: 5, t: "return m", m: "Når alle er sjekket, er m det største tallet." }
];
export function findMaxRun(A) {
  const n = A.length, out = [];
  const E = A.map((v, k) => ({ id: "e" + k, v, col: k, c: CL.idle, tag: null, tc: null, glow: null }));
  let cmpN = 0, m = 0;
  const loopBr = { a: spanX(2, n, n).a, b: spanX(2, n, n).b, y: 40, c: CL.out, t: `i = 2 til A.length (${n})` };
  const snap = (o) => out.push(Object.assign({ items: E.map(e => ({ id: e.id, v: e.v, x: colX(e.col, n), y: 66, c: e.c, tag: e.tag, tc: e.tc, glow: e.glow })), brackets: [], arrows: [], aux: null, vars: [["m", A[m], "v-m"]], counters: [["Sammenligninger", cmpN]], line: null, banner: null, what: "", why: "", cond: "", lexp: null }, o));
  const hl = () => E.forEach(e => { e.c = CL.idle; e.tag = null; e.tc = null; e.glow = null; });
  hl(); E[m].c = CL.mval; E[m].tag = "m"; E[m].tc = CL.mval;
  snap({ line: "1", banner: `m = A[1] = {{max:${A[0]}}}`, what: `Vi starter med det første tallet, {{max:${A[0]}}}, som største så langt.`, why: "Vi trenger et startpunkt for å kunne sammenligne resten." });
  for (let i = 2; i <= n; i++) {
    const e = E[i - 1];
    hl(); E[m].c = CL.mval; E[m].tag = "m"; E[m].tc = CL.mval;
    e.c = CL.cmp; e.tag = "i"; e.tc = CL.cmp; e.glow = CL.cmp;
    snap({ line: "2", brackets: [loopBr], banner: `for i = 2 til A.length (${n}): i = {{i:${i}}}`, what: `Vi ser på A[{{i:${i}}}] = {{cmp:${e.v}}}.`, why: "Løkken går gjennom alle tallene etter det første.", vars: [["i", i, "v-i"], ["m", A[m], "v-m"]] });
    cmpN++;
    const bigger = e.v > A[m];
    snap({ line: "3", brackets: [loopBr], banner: `A[{{i:${i}}}] = {{cmp:${e.v}}} > m = {{max:${A[m]}}}?`, cond: `{{cmp:${e.v}}} > {{max:${A[m]}}}? ${bigger ? "Ja" : "Nei"}`, nxt: bigger ? [{ n: "4", c: "ja", tag: "sant → gjøres nå" }] : [{ n: "4", c: "nei", tag: "usant → hoppes over" }, { n: "2", c: "nei", tag: i < n ? `i = ${i + 1}, neste tall` : "løkken er ferdig" }], then: bigger ? `m blir {{cmp:${e.v}}}. Det nye tallet er nå det største vi har sett.` : (i < n ? `m beholder {{max:${A[m]}}}. Vi hopper over linje 4, og i øker til ${i + 1}.` : `m beholder {{max:${A[m]}}}. Vi hopper over linje 4, og det er ingen flere tall.`), what: bigger ? `{{cmp:${e.v}}} er større enn {{max:${A[m]}}}, så det blir nytt største tall.` : `{{cmp:${e.v}}} er ikke større enn {{max:${A[m]}}}. m endres ikke.`, why: "Vi må sammenligne hvert tall med det største vi har sett så langt.", vars: [["i", i, "v-i"], ["m", A[m], "v-m"]] });
    if (bigger) {
      m = i - 1;
      hl(); E[m].c = CL.mval; E[m].tag = "m"; E[m].tc = CL.mval; E[m].glow = CL.mval;
      snap({ line: "4", brackets: [loopBr], banner: `m = A[{{i:${i}}}] = {{max:${e.v}}}`, what: `m flytter seg til {{max:${e.v}}}, som er det nye største tallet.`, why: "Så sammenligner vi resten med det nye m.", vars: [["i", i, "v-i"], ["m", A[m], "v-m"]] });
    }
  }
  hl(); E[m].c = CL.mval; E[m].glow = CL.mval; E[m].tag = "max";
  snap({ line: "5", banner: `return m = {{max:${A[m]}}}`, what: `Hele tabellen er gjennomgått. Det største tallet er {{max:${A[m]}}}.`, why: "Vi har sett hvert tall nøyaktig én gang, så dette er riktig.", vars: [["m", A[m], "v-m"]] });
  return out;
}
export const FM_STEPS = findMaxRun(FM_A);
export function SimFindMax() {
  return (
    <AlgoPlayer title="FIND-MAX: finn det største tallet" steps={FM_STEPS} codeLines={FM_CODE} legend={[[CL.mval, "m: største så langt"], [CL.cmp, "Sammenlignes nå"]]}
      intro={"En tabell A med n tall har plassene 1, 2, …, n. A[i] er tallet på plass i. Vi går fra venstre mot høyre, og husker det største tallet vi har sett så langt i variabelen m."}
      start={<StartArray values={FM_A} caption={`Tabellen A med ${FM_A.length} tall. Ingen er sjekket ennå, og m er ikke satt.`} />}
      why={"FIND-MAX er det enkleste eksemplet på en løkke der en variabel (m) er sann etter hvert steg. Det samme mønsteret kommer igjen i mange algoritmer."}
      varNotes={[["m", "det største tallet vi har sett så langt"], ["i", "plassen (indeksen) vi ser på nå"], ["A[i]", "tallet som står på plass i"], ["A.length", `antall tall i tabellen. Her er A.length = ${FM_A.length}`]]}
      render={st => <AlgoBoard h={176} items={st.items} brackets={st.brackets} />} />
  );
}

// ---------- Forelesning 2a: stakk, kø, lenket liste, hashtabell og tabelldobling ----------
// Fargene i disse simuleringene (samme bokser i figuren, i banneren og i forklaringene):
//   verdi som ligger i strukturen = slate, nyskrevet = turkis, fjernet = rød,
//   peker (top, head, tail, prev, T[i]) = himmelblå, søkt/innsatt nøkkel k = brun, teller = grønn.
export const CL2 = { val: "#334155", ptr: "#0284c7", k: "#b45309" };

// ---- Stakk (CLRS 10.1) ----
export const ST_CODE = [
  { hdr: true, t: "STACK-EMPTY(S)" },
  { n: "SE1", ln: 1, t: "if S.top == 0", m: "Er stakken tom? Det er tomt når [[ptr:S.top]] er 0." },
  { n: "SE2", ln: 2, t: "  return TRUE", m: "Ja, stakken er tom." },
  { n: "SE3", ln: 3, t: "else return FALSE", m: "Nei, stakken har minst ett element." },
  { hdr: true, t: "PUSH(S, x)" },
  { n: "PU1", ln: 1, t: "if S.top == S.size", m: "Er stakken full? Da er det ingen ledig plass til x." },
  { n: "PU2", ln: 2, t: "  error \"overflow\"", m: "Full stakk: feil. Ingenting legges inn." },
  { n: "PU3", ln: 3, t: "else S.top = S.top + 1", m: "Øk høyden: [[ptr:S.top]] får ett hakk mer, og stakken får ett element til." },
  { n: "PU4", ln: 4, t: "  S[S.top] = x", m: "Skriv [[out:x]] på den nye øverste plassen." },
  { hdr: true, t: "POP(S)" },
  { n: "PO1", ln: 1, t: "if STACK-EMPTY(S)", m: "Sjekk først at stakken ikke er tom." },
  { n: "PO2", ln: 2, t: "  error \"underflow\"", m: "Tom stakk: feil. Ingenting å ta ut." },
  { n: "PO3", ln: 3, t: "else S.top = S.top − 1", m: "Senk [[ptr:S.top]]. Elementet er nå utenfor stakken." },
  { n: "PO4", ln: 4, t: "  return S[S.top + 1]", m: "Returner [[bad:elementet]] som ble tatt ut." }
];
export function stackRun() {
  const out = [], stack = [];
  let cnt = 0;
  const base = 190, step = 80;
  const yOf = lvl => base - lvl * step;
  const snap = (o, extra) => {
    const items = stack.map((s, lvl) => ({ id: s.id, v: s.v, x: s.x || 50, y: s.y != null ? s.y : yOf(lvl), op: s.op == null ? 1 : s.op, c: s.c || CL2.val, tag: lvl === stack.length - 1 && !s.noTag ? "top" : null, tc: CL2.ptr, idx: lvl + 1, glow: s.glow || null }));
    const gone = (extra || []).map(g => ({ ...g, x: 50, op: 0, y: -70 }));
    out.push(Object.assign({ items: [...items, ...gone], arrows: [], brackets: [], aux: null, vars: [["S.top", stack.length, "v-ptr"]], counters: [["Størrelse", stack.length]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  const push = (x) => {
    cnt++; const id = "s" + cnt;
    const s = { id, v: x, c: CL.out, glow: CL.out, y: 0 };
    snap({ line: "PU1", banner: `if S.top == S.size? S.top = {{ptr:${stack.length}}}`, cond: "S.top == S.size? Nei", nxt: [{ n: "PU3", c: "nei", tag: "nei → legg inn" }], then: "Det er plass til x.", what: "Stakken har ledig plass, så PUSH kan fortsette.", why: "Ved full stakk ville PUSH gi overflow." }, []);
    stack.push(s);
    snap({ line: "PU3", banner: `PUSH(S, {{out:${x}}}): S.top = S.top + 1 = {{ptr:${stack.length}}}`, what: `{{out:${x}}} kommer inn fra toppen. S.top øker til {{ptr:${stack.length}}}.`, why: "Stakken er LIFO: det sist lagte elementet blir først tatt ut." }, []);
    s.y = null; s.glow = null;
    snap({ line: "PU4", banner: `S[{{ptr:${stack.length}}}] = {{out:${x}}}`, what: `{{out:${x}}} ligger nå på plass {{ptr:${stack.length}}}, og er den nye toppen.`, why: "S.top peker alltid på det øverste elementet." }, []);
    stack.forEach(t => { t.c = CL2.val; t.glow = null; });
    snap({ line: "PU4", banner: `Stakken har {{max:${stack.length}}} elementer`, what: "Tallene under er uendret. Bare toppen er endret.", why: "PUSH rører bare øverste plass, så det tar konstant tid." }, []);
  };
  const pop = () => {
    const top = stack[stack.length - 1];
    top.c = CL.bad; top.glow = CL.bad;
    snap({ line: "PO1", banner: "if STACK-EMPTY(S)", cond: `{{ptr:${stack.length}}} == 0? Nei`, nxt: [{ n: "PO3", c: "nei", tag: "usant → ta ut" }], then: `Stakken er ikke tom, så vi fortsetter med POP.`, what: `Stakken har {{max:${stack.length}}} elementer, så den er ikke tom.`, why: "Vi tar bare ut fra en stakk som har elementer." });
    snap({ line: "SE1", banner: `STACK-EMPTY: S.top = {{ptr:${stack.length}}} == 0?`, cond: `{{ptr:${stack.length}}} == 0? Nei`, nxt: [{ n: "SE3", c: "nei", tag: "usant → return FALSE" }], then: `S.top er ikke 0, så stakken har elementer.`, what: `S.top er {{ptr:${stack.length}}}, ikke 0, så stakken har elementer.`, why: "Derfor går vi til else-grenen." });
    snap({ line: "SE3", banner: "else return FALSE", what: "Svaret er FALSE, så POP fortsetter.", why: "Vi kan trygt ta ut det øverste elementet." });
    top.x = 86; top.y = null; top.noTag = true;
    snap({ line: "PO3", banner: `S.top = {{ptr:${stack.length - 1}}}`, vars: [["S.top", stack.length - 1, "v-ptr"]], what: `S.top senkes. {{bad:${top.v}}} er nå utenfor stakken.`, why: "Vi trenger ikke slette verdien. Det er nok å senke S.top." });
    stack.pop();
    snap({ line: "PO4", banner: `return S[{{ptr:${stack.length + 1}}}] = {{bad:${top.v}}}`, what: `{{bad:${top.v}}} er returnert. Det er elementet som ble tatt ut.`, why: "Elementet kan brukes av den som kalte POP." }, []);
  };
  snap({ line: null, banner: "En tom stakk", what: "Stakken har ingen elementer. S.top er {{ptr:0}}.", why: "Den enkleste stakken er tom. Her begynner vi." });
  push(4); push(9); push(2); pop(); push(6); pop(); push(1);
  return out;
}
export const ST_STEPS = stackRun();
export function SimStack() {
  return (
    <AlgoPlayer title="Stakk: PUSH og POP (LIFO)" steps={ST_STEPS} codeLines={ST_CODE} legend={[[CL.out, "Settes inn nå"], [CL.bad, "Tas ut"], [CL2.val, "I stakken"], [CL2.ptr, "top (S.top)"]]}
      intro={"En stakk (stack) er LIFO: sist inn, først ut. PUSH legger et tall øverst, og POP tar det øverste ut. S.top er høyden: hvor mange elementer det er i stakken."}
      start={<div className="small">Stakken S er tom, og S.top = 0. Vi gjør sju operasjoner i rekkefølge: PUSH 4, PUSH 9, PUSH 2, POP, PUSH 6, POP og PUSH 1.</div>}
      why={"Stakken er grunnlaget for rekursjon og for dybde-først-søk i grafer (forelesning 8). Vi må kunne at PUSH og POP tar konstant tid."}
      varNotes={[["S.top", "høyden: antall elementer, og plassen til toppen (blå)"], ["S[i]", "elementet på plass i"], ["x", "tallet som settes inn med PUSH"]]}
      render={st => <AlgoBoard h={250} items={st.items} />} />
  );
}

// ---- Sirkulær kø (CLRS 10.1, 1-basert) ----
export const QU_N = 4;
export const QU_CODE = [
  { hdr: true, t: "ENQUEUE(Q, x)" },
  { n: "EN1", ln: 1, t: "Q[Q.tail] = x", m: "Skriv [[out:x]] på plassen bak i køen, der [[ptr:tail]] peker." },
  { n: "EN2", ln: 2, t: "if Q.tail == Q.size", m: "Er [[ptr:tail]] på siste plass i tabellen?" },
  { n: "EN3", ln: 3, t: "  Q.tail = 1", m: "Ja: hopp tilbake til plass 1. Køen er sirkulær." },
  { n: "EN4", ln: 4, t: "else Q.tail = Q.tail + 1", m: "Nei: flytt [[ptr:tail]] ett hakk til høyre." },
  { hdr: true, t: "DEQUEUE(Q)" },
  { n: "DE1", ln: 1, t: "x = Q[Q.head]", m: "Les [[bad:elementet]] som står først i køen." },
  { n: "DE2", ln: 2, t: "if Q.head == Q.size", m: "Er [[ptr:head]] på siste plass i tabellen?" },
  { n: "DE3", ln: 3, t: "  Q.head = 1", m: "Ja: hopp tilbake til plass 1." },
  { n: "DE4", ln: 4, t: "else Q.head = Q.head + 1", m: "Nei: flytt [[ptr:head]] ett hakk til høyre. Plassen er nå ledig." },
  { n: "DE5", ln: 5, t: "return x", m: "Returner elementet som ble tatt ut." }
];
export function queueRun() {
  const out = [];
  const slots = Array(QU_N + 1).fill(null);   // slots[1..N]
  let head = 1, tail = 1, cnt = 0;
  const ROW = 78, TOP = 12;
  const snap = (o, flying) => {
    const items = [];
    for (let k = 1; k <= QU_N; k++) {
      const s = slots[k];
      const tg = (k === head && k === tail) ? "head/tail" : k === head ? "head" : k === tail ? "tail" : null;
      items.push({ id: "p" + k, v: "", x: colX(k - 1, QU_N), y: ROW, op: s ? 0 : 0.45, c: CL.idle, dashed: !s, idx: k, tag: s ? null : tg, tc: CL2.ptr });
      if (s) items.push({ id: s.id, v: s.v, x: colX(k - 1, QU_N), y: s.y == null ? ROW : s.y, c: s.c || CL2.val, glow: s.glow || null, op: s.op == null ? 1 : s.op, tag: tg, tc: CL2.ptr });
    }
    if (flying) items.push(flying);
    out.push(Object.assign({ items, arrows: [], brackets: [], aux: null, vars: [["head", head, "v-ptr"], ["tail", tail, "v-ptr"]], counters: [["Elementer i køen", slots.filter(Boolean).length]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  const enq = (x) => {
    cnt++;
    const id = "q" + cnt;
    const slot = tail;
    slots[slot] = { id, v: x, y: TOP, c: CL.out, glow: CL.out };
    snap({ line: "EN1", banner: `Q[{{ptr:${slot}}}] = {{out:${x}}}`, what: `{{out:${x}}} settes inn bakerst, på plass tail = {{ptr:${slot}}}.`, why: "Bakerst er der nye elementer legges inn." });
    slots[slot].y = null; slots[slot].c = CL2.val; slots[slot].glow = null;
    snap({ line: "EN2", banner: `tail == Q.size? {{ptr:${tail}}} == {{max:${QU_N}}}?`, cond: `{{ptr:${tail}}} == {{max:${QU_N}}}? ${tail === QU_N ? "Ja" : "Nei"}`, nxt: tail === QU_N ? [{ n: "EN3", c: "ja", tag: "sant → hopp til plass 1" }] : [{ n: "EN4", c: "nei", tag: "usant → flytt tail" }], then: tail === QU_N ? `tail står på siste plass, så den hopper tilbake til plass 1.` : `tail er ikke på siste plass, så den flyttes ett steg til høyre.`, what: tail === QU_N ? "tail står på siste plass, så den må hoppe tilbake." : "tail er ikke på siste plass.", why: "Vi sjekker det før vi flytter pekeren." });
    if (tail === QU_N) {
      tail = 1;
      snap({ line: "EN3", banner: "tail = {{ptr:1}}", what: "tail hopper tilbake til plass {{ptr:1}}.", why: "Køen er sirkulær: etter siste plass kommer første plass igjen." });
    } else {
      tail = tail + 1;
      snap({ line: "EN4", banner: `tail = {{ptr:${tail}}}`, what: `tail flyttes til plass {{ptr:${tail}}}.`, why: "Neste element skal legges på den plassen." });
    }
  };
  const deq = () => {
    const s = slots[head];
    s.c = CL.bad; s.glow = CL.bad;
    snap({ line: "DE1", banner: `x = Q[{{ptr:${head}}}] = {{bad:${s.v}}}`, what: `head peker på {{bad:${s.v}}}, som er først i køen. Det er det som tas ut nå.`, why: "FIFO: det første som kom inn, er det første som går ut." });
    snap({ line: "DE2", banner: `head == Q.size? {{ptr:${head}}} == {{max:${QU_N}}}?`, cond: `{{ptr:${head}}} == {{max:${QU_N}}}? ${head === QU_N ? "Ja" : "Nei"}`, nxt: head === QU_N ? [{ n: "DE3", c: "ja", tag: "sant → hopp til plass 1" }] : [{ n: "DE4", c: "nei", tag: "usant → flytt head" }], then: head === QU_N ? `head står på siste plass, så den hopper tilbake til plass 1.` : `head er ikke på siste plass, så den flyttes ett steg til høyre.`, what: head === QU_N ? "head står på siste plass, så den hopper tilbake." : "head er ikke på siste plass.", why: "Samme sjekk som for tail, bare for enden av køen." });
    const oldHead = head;
    const out_ = { id: s.id, v: s.v, x: colX(oldHead - 1, QU_N), y: TOP - 40, c: CL.bad, op: 0 };
    if (head === QU_N) {
      head = 1;
      snap({ line: "DE3", banner: "head = {{ptr:1}}", what: "head hopper tilbake til plass {{ptr:1}}.", why: "Køen er sirkulær." }, null);
    } else {
      head = head + 1;
      snap({ line: "DE4", banner: `head = {{ptr:${head}}}`, what: `head flyttes til plass {{ptr:${head}}}. Plass {{ptr:${oldHead}}} er ledig.`, why: "Den ledige plassen kan brukes igjen av neste ENQUEUE." }, null);
    }
    slots[oldHead] = null;
    snap({ line: "DE5", banner: `return x = {{bad:${s.v}}}`, what: `{{bad:${s.v}}} er returnert og tatt ut av køen.`, why: "Elementet er borte fra køen, og plassen er ledig." }, out_);
  };
  snap({ line: null, banner: "En tom kø med {{max:4}} plasser", what: "head og tail står begge på plass {{ptr:1}}. Køen er tom.", why: "Vi bruker en sirkulær tabell: når vi kommer til enden, starter vi igjen på plass 1." });
  enq(3); enq(5); deq(); enq(7); enq(9); deq(); enq(11);
  return out;
}
export const QU_STEPS = queueRun();
export function SimQueue() {
  return (
    <AlgoPlayer title="Sirkulær kø: ENQUEUE og DEQUEUE" steps={QU_STEPS} codeLines={QU_CODE} legend={[[CL.out, "Settes inn"], [CL.bad, "Tas ut"], [CL2.val, "I køen"], [CL2.ptr, "head og tail"]]}
      intro={"En kø er FIFO: først inn, først ut. Vi bruker en tabell på 4 plasser som en sirkulær kø. head peker på det eldste elementet, og tail peker på neste ledige plass. Når tail står på siste plass, hopper den tilbake til plass 1."}
      start={<div className="small">Køen har 4 plasser, Q[1…4], og alle er tomme. head = 1 og tail = 1. Vi legger inn 3 og 5, tar ut det første, legger inn 7 og 9, tar ut det neste, og legger til slutt inn 11.</div>}
      why={"Køen er grunnlaget for bredde-først-søk i grafer (forelesning 8). Den sirkulære tabellen viser hvordan vi bruker plassen om igjen uten å flytte elementer."}
      varNotes={[["head", "plassen til det eldste elementet (det som tas ut neste)"], ["tail", "plassen der neste element legges inn"], ["x", "elementet som settes inn eller tas ut"]]}
      render={st => <AlgoBoard h={170} items={st.items} />} />
  );
}

// ---- Dobbeltlenket liste (CLRS 10.2) ----
export const LI_CODE = [
  { hdr: true, t: "LIST-SEARCH(L, k)" },
  { n: "LS1", ln: 1, t: "x = L.head", m: "Start på første node." },
  { n: "LS2", ln: 2, t: "while x ≠ NIL and x.key ≠ k", m: "Så lenge vi ikke er forbi slutten og ikke har funnet [[k:k]] ..." },
  { n: "LS3", ln: 3, t: "  x = x.next", m: "... gå til neste node." },
  { n: "LS4", ln: 4, t: "return x", m: "Returner noden som har nøkkel [[k:k]], eller NIL." },
  { hdr: true, t: "LIST-PREPEND(L, x)" },
  { n: "LI1", ln: 1, t: "x.next = L.head", m: "Forrige hode kommer nå etter x." },
  { n: "LI2", ln: 2, t: "x.prev = NIL", m: "Det er ingen noder før x." },
  { n: "LI3", ln: 3, t: "if L.head ≠ NIL", m: "Finnes det en forrige node, som nå har x som forgjenger?" },
  { n: "LI4", ln: 4, t: "  L.head.prev = x", m: "Den forrige noden har x som forgjenger." },
  { n: "LI5", ln: 5, t: "L.head = x", m: "[[ptr:head]] peker nå på x. Kryssreferansene er på plass." },
  { hdr: true, t: "LIST-DELETE(L, x)" },
  { n: "LD1", ln: 1, t: "if x.prev ≠ NIL", m: "Har x en forgjenger?" },
  { n: "LD2", ln: 2, t: "  x.prev.next = x.next", m: "Forgjengeren peker forbi x, til x sin neste node." },
  { n: "LD3", ln: 3, t: "else L.head = x.next", m: "Hvis x er først, må [[ptr:head]] flyttes forbi x." },
  { n: "LD4", ln: 4, t: "if x.next ≠ NIL", m: "Har x en etterfølger?" },
  { n: "LD5", ln: 5, t: "  x.next.prev = x.prev", m: "Etterfølgeren peker tilbake på forgjengeren til x." }
];
export function listRun() {
  const out = [];
  let nodes = [];
  let cnt = 0;
  const ROW = 44;
  const snap = (o, extra, pts) => {
    const items = nodes.map((nd, k) => ({ id: nd.id, v: nd.key, x: colX(k, 5), y: ROW, c: nd.c || CL2.val, glow: nd.glow || null, op: 1, tag: nd.tag || (k === 0 ? "head" : null), tc: nd.tc || CL2.ptr }));
    const arrows = [];
    for (let k = 0; k < nodes.length - 1; k++) {
      arrows.push({ x1: colX(k, 5), x2: colX(k + 1, 5), dx1: 27, dx2: -27, y1: ROW + 16, y2: ROW + 16, c: CL.mov });
      arrows.push({ x1: colX(k + 1, 5), x2: colX(k, 5), dx1: -27, dx2: 27, y1: ROW + 34, y2: ROW + 34, c: CL2.ptr, dash: true });
    }
    out.push(Object.assign({ items: [...items, ...(extra || [])], arrows: [...arrows, ...(pts || [])], brackets: [], aux: null, vars: [["antall", nodes.length, "v-m"]], counters: [["Noder", nodes.length]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  const insert = (key) => {
    cnt++; const id = "n" + cnt;
    const x = { id, key, c: CL.out, glow: CL.out, tag: "x", tc: CL.out };
    const old = nodes.slice();
    nodes = [x, ...old];
    const oldTxt = old.length ? `{{val:${old[0].key}}}` : "NIL";
    snap({ line: "LI1", banner: `x.next = L.head: {{out:${key}}} peker på ${oldTxt}`, what: `Den nye noden {{out:${key}}} lages først. Den peker på den gamle første noden.`, why: "Vi kobler den nye noden til listen før vi endrer head." }, [], [{ x1: colX(0, 5), x2: colX(1, 5), dx1: 27, dx2: -27, y1: ROW - 14, y2: ROW - 14, c: CL.out }]);
    nodes[0].c = CL2.val; nodes[0].glow = null; nodes[0].tag = null;
    snap({ line: "LI2", banner: "x.prev = NIL", what: `{{out:${key}}} har ingen forgjenger, så prev er NIL.`, why: "Det er den første noden i listen." });
    if (old.length) {
      snap({ line: "LI3", banner: "if L.head ≠ NIL: ja", cond: "L.head ≠ NIL? Ja", nxt: [{ n: "LI4", c: "ja", tag: "sant → oppdater gammel første" }], then: `Det finnes en gammel første node, så den må peke tilbake på den nye.`, what: "Listen har en gammel første node, så vi må oppdatere den.", why: "Hvis listen var tom, ville det ikke finnes en gammel node å oppdatere." });
      snap({ line: "LI4", banner: `L.head.prev = {{out:${key}}}`, what: `Den gamle første noden ({{val:${old[0].key}}}) peker nå tilbake på {{out:${key}}}.`, why: "Dobbeltlenket liste: begge veier må stemme." }, [], [{ x1: colX(1, 5), x2: colX(0, 5), dx1: -27, dx2: 27, y1: ROW + 34, y2: ROW + 34, c: CL2.ptr, dash: true }]);
    }
    nodes[0].tag = "head"; nodes[0].tc = CL2.ptr;
    snap({ line: "LI5", banner: `L.head = {{out:${key}}}`, what: `head peker nå på {{out:${key}}}, som er den nye første noden.`, why: "Dette er den eneste endringen av head." });
    nodes.forEach(nd => { nd.c = CL2.val; nd.glow = null; });
  };
  const search = (key) => {
    snap({ line: "LS1", banner: `LIST-SEARCH(L, {{k:${key}}}): x = L.head`, what: `Vi leter etter {{k:${key}}}. Vi starter på den første noden og følger pekerne.`, why: "Vi kan ikke hoppe i en lenket liste. Vi må følge pekerne én node av gangen." });
    for (let k = 0; k < nodes.length; k++) {
      nodes.forEach(nd => { nd.glow = null; nd.c = CL2.val; nd.tag = k === 0 && nd === nodes[0] ? "head" : null; });
      nodes[k].c = CL.cur; nodes[k].glow = CL.cur; nodes[k].tag = "x"; nodes[k].tc = CL.cur;
      const cont = nodes[k].key !== key;
      snap({ line: "LS2", banner: `x.key = {{cur:${nodes[k].key}}} ≠ {{k:${key}}}?`, cond: `{{cur:${nodes[k].key}}} ≠ {{k:${key}}}? ${cont ? "Ja" : "Nei"}`, nxt: cont ? [{ n: "LS3", c: "ja", tag: "sant → gå til neste" }] : [{ n: "LS4", c: "nei", tag: "usant → return x" }], then: cont ? `Noden har ikke nøkkelen vi leter etter, så vi går videre til neste node.` : `Noden har nøkkelen vi leter etter. Vi returnerer den.`, what: cont ? `{{cur:${nodes[k].key}}} er ikke {{k:${key}}}. Løkken fortsetter.` : `{{cur:${nodes[k].key}}} er {{k:${key}}}, så løkken stopper.`, why: "Løkken sjekker hver node til vi finner nøkkelen, eller er forbi slutten.", vars: [["k", key, "v-k"]] });
      if (!cont) {
        nodes[k].c = CL.ok; nodes[k].glow = CL.ok; nodes[k].tag = "funnet"; nodes[k].tc = CL.ok;
        snap({ line: "LS4", banner: `return x ({{k:${key}}})`, what: `Vi fant {{k:${key}}}! Det tok {{max:${k + 1}}} steg.`, why: "Vi returnerer noden. I verste tilfelle må vi gå gjennom hele listen, altså Θ(n)." });
        return;
      }
      snap({ line: "LS3", banner: "x = x.next", what: "Pekeren følger neste-pekeren til neste node.", why: "Neste-pekeren er det eneste som kobler nodene sammen." });
    }
    snap({ line: "LS4", banner: "return NIL", what: "Vi er forbi slutten, og fant ikke nøkkelen.", why: "NIL betyr at søket ble resultatløst." });
  };
  const del = (key) => {
    const k = nodes.findIndex(nd => nd.key === key);
    const victim = nodes[k];
    const prev = k > 0 ? nodes[k - 1] : null, next = k < nodes.length - 1 ? nodes[k + 1] : null;
    victim.c = CL.bad; victim.glow = CL.bad; victim.tag = "x"; victim.tc = CL.bad;
    snap({ line: "LD1", banner: `LIST-DELETE(L, x): x = {{bad:${key}}}; x.prev ≠ NIL?`, cond: `x.prev ≠ NIL? ${prev ? "Ja" : "Nei"}`, nxt: prev ? [{ n: "LD2", c: "ja", tag: "sant → forbi x" }] : [{ n: "LD3", c: "nei", tag: "usant → head flyttes" }], then: prev ? `x har en forgjenger, så den må peke forbi x.` : `x er først i listen, så head må flyttes forbi x.`, what: `x er noden {{bad:${key}}}. Vi sjekker om den har en forgjenger.`, why: "Forgjengeren må peke forbi x, så vi trenger den." });
    if (prev) {
      snap({ line: "LD2", banner: `x.prev.next = x.next  ({{val:${prev.key}}}.next = ${next ? `{{val:${next.key}}}` : "NIL"})`, what: `{{val:${prev.key}}} peker nå forbi {{bad:${key}}}, direkte til ${next ? `{{val:${next.key}}}` : "NIL"}.`, why: "Dette er den ene av to peker-endringer som fjerner x." }, [], [{ x1: colX(k - 1, 5), x2: colX(k + 1 <= nodes.length - 1 ? k + 1 : k - 1, 5), dx1: 27, dx2: -27, y1: ROW + 4, y2: ROW + 4, c: CL.bad, dash: true }]);
    } else {
      snap({ line: "LD3", banner: `L.head = x.next`, what: `x er først, så head flyttes til ${next ? `{{val:${next.key}}}` : "NIL"}.`, why: "Hvis x er først, finnes ingen forgjenger å oppdatere." });
    }
    if (next) {
      snap({ line: "LD4", banner: "x.next ≠ NIL? Ja", cond: "x.next ≠ NIL? Ja", nxt: [{ n: "LD5", c: "ja", tag: "sant → tilbake på forgjengeren" }], then: `x har en etterfølger, som må peke tilbake på forgjengeren til x.`, what: `{{bad:${key}}} har en etterfølger, {{val:${next.key}}}.`, why: "Etterfølgeren må peke tilbake på forgjengeren." });
      snap({ line: "LD5", banner: `x.next.prev = x.prev  ({{val:${next.key}}}.prev = ${prev ? `{{val:${prev.key}}}` : "NIL"})`, what: `{{val:${next.key}}} peker nå tilbake på ${prev ? `{{val:${prev.key}}}` : "NIL"}. {{bad:${key}}} er ute av listen.`, why: "Nå er x helt koblet ut." }, [], [{ x1: colX(k + 1, 5), x2: colX(k - 1 >= 0 ? k - 1 : k + 1, 5), dx1: -27, dx2: 27, y1: ROW + 34, y2: ROW + 34, c: CL.ok, dash: true }]);
    } else {
      snap({ line: "LD4", banner: "x.next ≠ NIL? Nei", cond: "x.next ≠ NIL? Nei", nxt: [], then: `x er siste node, så det finnes ingen etterfølger å oppdatere.`, what: `{{bad:${key}}} er siste node, så ingen etterfølger å oppdatere.`, why: "Da er ingen peker bakover å endre." });
    }
    nodes = nodes.filter((_, idx) => idx !== k);
    snap({ line: "LD5", banner: `{{bad:${key}}} er fjernet fra listen`, what: `{{bad:${key}}} er ikke lenger koblet til listen. De andre nodene står på samme plass. Det er bare pekerne som er endret.`, why: "Ingen andre noder peker på x, så den kan bli ryddet bort." }, [{ id: victim.id, v: victim.key, x: colX(k, 5), y: ROW - 60, c: CL.bad, op: 0.4 }]);
  };
  snap({ line: null, banner: "En tom lenket liste", what: "head peker på NIL. Listen har ingen noder.", why: "NIL betyr 'ingenting'. Da er listen tom." });
  insert(7); insert(4); insert(9);
  search(7);
  del(4);
  return out;
}
export const LI_STEPS = listRun();
export function SimList() {
  return (
    <AlgoPlayer title="Dobbeltlenket liste: LIST-PREPEND, LIST-SEARCH og LIST-DELETE" steps={LI_STEPS} codeLines={LI_CODE} legend={[[CL.out, "Ny node"], [CL.cur, "x (søkepeker)"], [CL.ok, "Funnet"], [CL.bad, "Fjernes"], [CL.mov, "next →"], [CL2.ptr, "prev ←"]]}
      intro={"En dobbeltlenket liste har noder som peker både fremover (next) og bakover (prev). L.head peker på første node. NIL betyr at det ikke finnes noen node."}
      start={<div className="small">Listen L er tom: L.head = NIL. Vi setter inn 7, 4 og 9 med LIST-PREPENDT (ny node først), søker etter 7, og sletter 4.</div>}
      why={"Lenkede lister viser hvordan pekere kobles om, og hvorfor sletting er O(1) når vi har en peker til noden. Den samme tankegangen gjelder trær og grafer senere."}
      varNotes={[["L.head", "den første noden i listen"], ["x", "noden vi ser på nå"], ["x.next / x.prev", "pekere til neste og forrige node"], ["NIL", "ingen node"]]}
      render={st => <AlgoBoard h={140} items={st.items} arrows={st.arrows} />} />
  );
}

// ---- Hashtabell med kjeding (CLRS 11.2) ----
export const HA_CODE = [
  { t: "// h(k) = k mod m, der m = 5 er antall bøtter", m: "Hashfunksjonen velger bøtte. Det er en definisjon, ikke en linje i prosedyren." },
  { hdr: true, t: "CHAINED-HASH-SEARCH(T, k)" },
  { t: "  return LIST-SEARCH(T[h(k)], k)" },
  { hdr: true, t: "CHAINED-HASH-INSERT(T, x)" },
  { n: "H1", ln: 1, t: "  LIST-PREPEND(T[h(x.key)], x)", m: "Legg [[out:x]] først i kjeden i bøtta som h(x.key) peker på. Det gamle hodet blir nummer to." },
  { hdr: true, t: "CHAINED-HASH-DELETE(T, x)" },
  { t: "  LIST-DELETE(T[h(x.key)], x)" }
];
export function hashRun() {
  const out = [], M = 5;
  const chains = Array.from({ length: M }, () => []);
  const keys = [12, 22, 3, 9];
  const BKT = 50, CH = 124;
  const snap = (o, flying) => {
    const items = [];
    for (let b = 0; b < M; b++) {
      items.push({ id: "b" + b, v: "", x: colX(b, M), y: BKT, c: CL2.ptr, dashed: false, idx: b, tag: null, bg: "var(--surface)", op: 1 });
      chains[b].forEach((nd, pos) => items.push({ id: nd.id, v: nd.key, x: colX(b, M), y: CH + pos * 70, c: nd.c || CL2.val, glow: nd.glow || null }));
    }
    const arrows = [];
    for (let b = 0; b < M; b++) {
      const ch = chains[b];
      if (ch.length) arrows.push({ x1: colX(b, M), x2: colX(b, M), y1: BKT + 50, y2: CH, c: CL2.ptr });
      for (let p = 0; p < ch.length - 1; p++) arrows.push({ x1: colX(b, M), x2: colX(b, M), y1: CH + p * 70 + 50, y2: CH + (p + 1) * 70, c: CL.mov });
    }
    if (flying) items.push(flying);
    out.push(Object.assign({ items, arrows, brackets: [], aux: null, vars: [], counters: [["Nøkler", chains.reduce((s, c) => s + c.length, 0)]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  snap({ line: null, banner: "Hashtabell med {{max:5}} bøtter", what: "Hver bøtte T[i] peker på en kjede av noder. h(k) = k mod {{max:5}} velger bøtte.", why: "Kollisjoner, altså flere nøkler i samme bøtte, legges i kjeden." });
  keys.forEach(k => {
    const id = "k" + k, b = k % M;
    const fly = { id: id + "f", v: k, x: 50, y: 6, c: CL2.k, glow: CL2.k };
    snap({ line: "H1", banner: `h({{k:${k}}}) = {{k:${k}}} mod ${M} = {{ptr:${b}}}`, what: `{{k:${k}}} mod ${M} = {{ptr:${b}}}, så {{k:${k}}} skal i bøtte {{ptr:${b}}}.`, why: "Hashfunksjonen sier hvor nøkkelen skal ligge, så vi slipper å lete i hele tabellen." }, fly);
    const node = { id, key: k, c: CL.out, glow: CL.out };
    chains[b].unshift(node);
    snap({ line: "H1", banner: `Sett {{out:${k}}} først i T[{{ptr:${b}}}]`, what: `{{out:${k}}} settes først i kjeden i bøtte {{ptr:${b}}}. De gamle nodene skyves nedover.`, why: "Å sette inn først er konstant tid, siden vi ikke trenger å lete etter slutten av kjeden." });
    node.c = CL2.val; node.glow = null;
    const len = chains[b].length;
    snap({ line: "H1", banner: `T[{{ptr:${b}}}] peker nå på {{out:${k}}}`, what: `Bøtte {{ptr:${b}}} peker nå på {{out:${k}}}. Det er {{max:${len}}} nøkkel${len > 1 ? "er" : ""} i den.`, why: len > 1 ? "Det er en kollisjon: to nøkler har samme bøtte, og de ligger i en kjede." : "Ingen kollisjon ennå." });
  });
  return out;
}
export const HA_STEPS = hashRun();
export function SimHash() {
  return (
    <AlgoPlayer title="Hashtabell med kjeding: m = 5, h(k) = k mod 5" steps={HA_STEPS} codeLines={HA_CODE} legend={[[CL2.k, "Nøkkel k"], [CL.out, "Settes først i kjeden"], [CL2.val, "Nøkler i kjeden"], [CL2.ptr, "Bøtte T[i]"]]}
      intro={"En hashtabell har m = 5 bøtter, T[0…4]. Hashfunksjonen h(k) = k mod 5 forteller hvilken bøtte nøkkelen hører til. Nøkler i samme bøtte legges i en kjede, nyeste først."}
      start={<StartTable caption="Fem tomme bøtter T[0…4]. Vi setter inn nøklene 12, 22, 3 og 9, i denne rekkefølgen." colLabels={["T[0]", "T[1]", "T[2]", "T[3]", "T[4]"]} rowLabels={["tom"]} cells={[["", "", "", "", ""]]} />}
      why={"Hashing gir gjennomsnittlig O(1) søk, forutsatt at nøklene fordeles godt. Kjeding er den enkleste måten å håndtere kollisjoner på."}
      varNotes={[["m", "antall bøtter (5)"], ["h(k)", "k mod 5: bøtta k hører til"], ["k", "nøkkelen vi setter inn nå"], ["T[i]", "bøtte i, som peker på første node i kjeden"]]}
      render={st => <AlgoBoard h={290} items={st.items} arrows={st.arrows} />} />
  );
}

// ---- Tabelldobling (CLRS 17.4) ----
export const DY_CODE = [
  { hdr: true, t: "TABLE-INSERT(T, x)" },
  { n: "TI1", ln: 1, t: "if T.size == 0", m: "Er tabellen helt tom, uten plass? [[m:T.size]] er størrelsen." },
  { n: "TI2", ln: 2, t: "  alloc T.table[1 : 1]", m: "Lag en tabell med én plass." },
  { n: "TI3", ln: 3, t: "  T.size = 1", m: "Størrelsen er nå [[m:1]]." },
  { n: "TI4", ln: 4, t: "if T.num == T.size", m: "Er tabellen full? [[m:T.num]] plasser er brukt, av [[m:T.size]]." },
  { n: "TI5", ln: 5, t: "  alloc A[1 : 2 · T.size]", m: "Lag en ny tabell med dobbel størrelse." },
  { n: "TI6", ln: 6, t: "  copy T.table into A", m: "Kopier alle elementene over. Dette er den dyre delen." },
  { n: "TI7", ln: 7, t: "  free T.table", m: "Den gamle tabellen trengs ikke lenger." },
  { n: "TI8", ln: 8, t: "  T.table = A", m: "T peker nå på den nye, større tabellen." },
  { n: "TI9", ln: 9, t: "  T.size = 2 · T.size", m: "Oppdater størrelsen: [[m:T.size]]." },
  { n: "TI10", ln: 10, t: "insert x into T.table", m: "Legg [[out:x]] på den første ledige plassen." },
  { n: "TI11", ln: 11, t: "T.num = T.num + 1", m: "Det er [[m:T.num]] elementer i tabellen nå." }
];
export function dynRun() {
  const out = [];
  let size = 0, num = 0, copies = 0, cnt = 0;
  const elems = [];
  const snap = (o, newSize) => {
    const items = [];
    const sz = newSize || size;
    for (let k = 0; k < sz; k++) {
      if (k >= num) items.push({ id: "p" + k, v: "", x: colX(k, sz), y: 80, c: CL.idle, dashed: true, op: newSize ? 0.8 : 0.6, idx: k, sz: 34 });
    }
    elems.forEach((e, k) => items.push({ id: e.id, v: e.v, x: colX(k, sz), y: e.y == null ? 80 : e.y, c: e.c || CL2.val, glow: e.glow || null, idx: k, op: e.op == null ? 1 : e.op, sz: 34, fs: 14 }));
    out.push(Object.assign({ items, arrows: [], brackets: [], aux: null, vars: [["T.size", size, "v-m"], ["T.num", num, "v-m"]], counters: [["Størrelse", size], ["Kopieringer totalt", copies]], line: null, banner: null, what: "", why: "", cond: "" }, o));
  };
  const insert = (x) => {
    cnt++;
    snap({ line: "TI1", banner: `if T.size == 0? {{m:${size}}} == 0?`, cond: `{{m:${size}}} == 0? ${size === 0 ? "Ja" : "Nei"}`, nxt: size === 0 ? [{ n: "TI2", c: "ja", tag: "sant → lag tabell med 1 plass" }] : [{ n: "TI4", c: "nei", tag: "usant → sjekk om full" }], then: size === 0 ? `Tabellen har ingen plass ennå, så vi lager en tabell med én plass.` : `Tabellen har plass, så vi hopper over oppstarten.`, what: size === 0 ? "Tabellen har ingen plass ennå." : "Tabellen har plass, så vi hopper over oppstarten.", why: "Første innsetting trenger en tabell først." });
    if (size === 0) {
      snap({ line: "TI2", banner: "Lag tabellen T.table med én plass", what: "Vi lager en tabell med én plass.", why: "Det er minste størrelse." }, 1);
      size = 1;
      snap({ line: "TI3", banner: "T.size = {{m:1}}", what: "Størrelsen er nå {{m:1}}.", why: "Nå kan vi sette inn det første elementet." });
    }
    snap({ line: "TI4", banner: `if T.num == T.size? {{m:${num}}} == {{m:${size}}}?`, cond: `{{m:${num}}} == {{m:${size}}}? ${num === size ? "Ja" : "Nei"}`, nxt: num === size ? [{ n: "TI5", c: "ja", tag: "sant → lag en dobbelt så stor" }] : [{ n: "TI10", c: "nei", tag: "usant → sett inn x" }], then: num === size ? `Tabellen er full, så vi lager en ny tabell dobbelt så stor.` : `Det er ledig plass, så vi setter x inn med en gang.`, what: num === size ? `Tabellen er full: {{m:${num}}} av {{m:${size}}} plasser er brukt.` : `Det er ledig plass: {{m:${num}}} av {{m:${size}}} plasser er brukt.`, why: "Når tabellen er full, må vi lage en ny større." });
    if (num === size) {
      const newSize = 2 * size;
      snap({ line: "TI5", banner: `Lag en ny tabell med {{m:${newSize}}} plasser`, what: `Den nye tabellen har {{m:${newSize}}} plasser. Den gamle står fortsatt.`, why: "Vi trenger plass til alle elementene, og litt til." }, newSize);
      elems.forEach(e => { e.y = 80; });
      snap({ line: "TI6", banner: "Kopier alle elementene fra T.table til den nye tabellen", what: `{{m:${num}}} ${num === 1 ? "element" : "elementer"} flyttes over til den nye tabellen.`, why: "Dette er den dyre delen. Hvert element må kopieres." }, newSize);
      copies += num;
      size = newSize;
      snap({ line: "TI6", banner: `{{m:${num}}} ${num === 1 ? "element" : "elementer"} kopiert`, what: "Alle elementene er nå i den nye tabellen.", why: "Derfor er innsettinger dyre når tabellen dobles, men sjeldne." });
      snap({ line: "TI7", banner: "Frigi den gamle tabellen", what: "Den gamle tabellen er ikke i bruk lenger.", why: "Minnet kan frigjøres." });
      snap({ line: "TI8", banner: "T.table = newTable", what: "T peker nå på den nye tabellen.", why: "Alle videre innsettinger skjer i den nye." });
      snap({ line: "TI9", banner: `T.size = {{m:${size}}}`, what: `Størrelsen er nå {{m:${size}}}.`, why: "Størrelsen er dobbelt av den gamle." });
    }
    const e = { id: "d" + cnt, v: x, y: 4, c: CL.out, glow: CL.out };
    elems.push(e);
    snap({ line: "TI10", banner: `Sett inn {{out:${x}}} i T.table`, what: `{{out:${x}}} kommer inn ovenfra, og skal på den første ledige plassen.`, why: "Den første ledige plassen er etter alle de eksisterende elementene." });
    e.y = 80; e.c = CL2.val; e.glow = null;
    num++;
    snap({ line: "TI11", banner: `T.num = {{m:${num}}}`, what: `Det er {{m:${num}}} element${num > 1 ? "er" : ""} i tabellen nå.`, why: "Vi holder styr på hvor mange plasser som er brukt." });
  };
  snap({ line: null, banner: "Tom dynamisk tabell: T.size = {{m:0}}, T.num = {{m:0}}", what: "Vi setter inn ett element om gangen. Når tabellen er full, lages en dobbel så stor.", why: "Dette gir at vi sjelden må kopiere, og det gir amortisert O(1) per innsetting." });
  [10, 20, 30, 40, 50, 60, 70, 80, 90].forEach(insert);
  return out;
}
export const DY_STEPS = dynRun();
export function SimDyn() {
  return (
    <AlgoPlayer title="Tabelldobling: 9 innsettinger" steps={DY_STEPS} codeLines={DY_CODE} legend={[[CL.out, "Settes inn"], [CL2.val, "Elementer"], [CL.idle, "Ledig plass"]]}
      intro={"En dynamisk tabell har en fast størrelse. Når den er full, lager vi en ny tabell med dobbel størrelse og kopierer alle elementene over. T.size er størrelsen, og T.num er antall elementer."}
      start={<div className="small">Tabellen T er tom: T.size = 0 og T.num = 0. Vi setter inn 10, 20, 30, 40, 50, 60, 70, 80 og 90, ett og ett.</div>}
      why={"En tabell med fast størrelse må dobles når den er full. Eksemplet viser at dyre innsettinger er sjeldne, og at gjennomsnittet per innsetting likevel er O(1)."}
      varNotes={[["T.size", "hvor mange plasser tabellen har"], ["T.num", "hvor mange plasser som er brukt"], ["x", "elementet vi setter inn (10, 20, …)"], ["kopieringer", "hvor mange elementer som er flyttet til ny tabell (15 totalt)"]]}
      render={st => <AlgoBoard h={140} items={st.items} />} />
  );
}

