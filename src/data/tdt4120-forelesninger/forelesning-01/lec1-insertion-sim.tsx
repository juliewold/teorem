// @ts-nocheck
// Insertion-Sort (forelesning 1). Pseudokoden er identisk med lysarkene (slide 84–93 og 174–193).
// Figuren er vertikal: hver endring i arrayet får en ny rad, og tidligere rader blir stående.
// Markeringene (indeks, verdi, gruppe, pil) er forklart i docs/tdt4120-kvalitetssikring.md, «Visuelle prinsipper for simuleringer».
import * as React from "react";
import { Vars, rt } from "../shared/felles-komponenter";
import { CodePanel, SimBare } from "../shared/felles-simuleringer-clrs";
import { useSteps } from "../shared/felles-algoritmefigurer";

export const IN_A = [3, 1, 4, 2];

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

// ---------- Stegene og radene ----------
// Rader: en ny rad når arrayet endres (key løftes ut, et tall flyttes, key settes inn).
// Tilordninger til i og j gir ingen ny rad. De vises på den aktive raden, som er raden steget hører til.
// Steg: én linje i pseudokoden, og ett steg per flytt.
export function insertionSim(A0) {
  const n = A0.length;
  const c = A0.slice();
  const rows = [];
  const steps = [];
  let key = null, iPos = null, jPos = null, sorted = 1, cmp = 0, mov = 0;
  const addRow = (caption, extra) => rows.push(Object.assign({ cells: c.slice(), key, keyPos: null, arrow: null, caption }, extra || {}));
  const push = o => steps.push(Object.assign({ row: rows.length - 1, key, iPos, jPos, sorted, cmp, mov, line: null, eq: "", txt: "", cond: null, nxt: null }, o));

  addRow("Start: det opprinnelige arrayet");
  push({ eq: "Første element er alltid sortert", txt: `{{A:${c[0]}}} står alene, så den sorterte delen er bare plass 1. Den grønne rammen viser den sorterte delen.` });

  for (let i = 2; i <= n; i++) {
    iPos = i; jPos = null; sorted = i - 1;
    const kv = c[i - 1];
    push({ line: "1", eq: `Ytre løkke: [[blue:i]] = {{i:${i}}}`, txt: `Plass {{i:${i}}} har verdien {{A:${kv}}}. Den skal settes inn i den sorterte delen til venstre.` });

    key = kv; c[i - 1] = null;
    addRow(`[[blue:i]] = [[blue:${i}]]: [[sqkey:${key}]] løftes ut, og plass [[blue:${i}]] blir tom`);
    push({ line: "2", eq: `[[purple:key]] = A[[[blue:i]]] = A[{{i:${i}}}] = {{key:${key}}}`, txt: i === 2 ? `{{key:${key}}} kopieres ut av plass {{i:${i}}}. Pseudokoden endrer ikke A[i] før noe skrives over den, så den tomme ruten er bare en tegning av ledig plass.` : `{{key:${key}}} kopieres ut av plass {{i:${i}}}. Den tomme ruten viser ledig plass.` });

    jPos = i - 1;
    push({ line: "3", eq: `[[orange:j]] = [[blue:i]] − 1 = {{i:${i}}} − 1 = {{j:${jPos}}}`, txt: `[[orange:j]] starter på plassen rett til venstre for [[blue:i]], altså plass {{j:${jPos}}}.` });

    while (true) {
      const ac = jPos > 0 ? c[jPos - 1] : null;
      if (jPos > 0) cmp++;
      const gt = jPos > 0 && ac > key;
      let txt;
      if (jPos === 0) txt = `Det finnes ingen plass til venstre. {{key:${key}}} settes inn først i tabellen.`;
      else if (gt) txt = `{{Aact:${ac}}} er større enn {{key:${key}}}, så {{Aact:${ac}}} må flyttes ett hakk til høyre.`;
      else txt = `{{Aact:${ac}}} er ikke større enn {{key:${key}}}. Riktig plass for {{key:${key}}} er funnet.`;
      push({
        line: "4",
        cond: gt ? "Ja" : "Nei",
        actPos: jPos > 0 ? jPos : null,
        eq: jPos > 0 ? `[[orange:j]] > 0 og A[{{j:${jPos}}}] = {{Aact:${ac}}} > {{key:${key}}}?` : `[[orange:j]] > 0? Nei, [[orange:j]] er {{j:0}}`,
        txt,
        nxt: gt ? [{ n: "5", c: "ja", tag: "sant → flytt" }] : [{ n: "7", c: "nei", tag: jPos === 0 ? "stopp → sett key inn" : "usant → sett key inn" }]
      });
      if (!gt) break;

      c[jPos] = ac; c[jPos - 1] = null; mov++;
      addRow(`[[blue:i]] = [[blue:${i}]]: [[sqo:${ac}]] flyttes ett hakk til høyre`, { arrow: { from: jPos, to: jPos + 1 } });
      push({
        line: "5",
        actPos: jPos + 1,
        eq: `A[{{j:${jPos}}} + 1] = A[{{j:${jPos}}}] = {{Aact:${ac}}}`,
        txt: `Flytt {{Aact:${ac}}} fra plass {{j:${jPos}}} til plass ${jPos + 1}. Plass {{j:${jPos}}} er nå tom.`
      });

      jPos--;
      push({
        line: "6",
        eq: `[[orange:j]] = [[orange:j]] − 1 = {{j:${jPos}}}`,
        txt: jPos > 0 ? `[[orange:j]] går ett hakk til venstre, til plass ${jPos}.` : `[[orange:j]] er nå {{j:0}}. Det finnes ingen plass til venstre.`
      });
    }

    const kv2 = key;
    c[jPos] = kv2; key = null; sorted = i;
    addRow(i === n ? "Ferdig: hele tabellen er sortert" : `[[blue:i]] = [[blue:${i}]]: [[sqkey:${kv2}]] settes inn der hullet er`, { keyPos: jPos + 1 });
    push({ line: "7", keyPos: jPos + 1, eq: `A[{{j:${jPos}}} + 1] = [[purple:key]] = {{key:${kv2}}}`, txt: `{{key:${kv2}}} settes inn på plass ${jPos + 1}, der den tomme ruten er. Plass 1 til ${i} er nå sortert.` });
    jPos = null;
  }

  iPos = null; jPos = null; sorted = n;
  push({ eq: "Hele tabellen er sortert", txt: `Alle ${n} elementene står i sortert rekkefølge. Hver innsetting beholder at den sorterte delen er sortert. Det er løkkeinvarianten.` });
  return { steps, rows };
}

const DATA = insertionSim(IN_A);
export const IN_STEPS = DATA.steps;
export const IN_ROWS = DATA.rows;

// ---------- Figuren ----------
// Plass og verdi er tegnet hver for seg:
//   Indeks (plass): tall over kolonnen i grått, og en stiplet ytre ramme i variabelens farge (i blå, j oransje) på den aktive raden.
//   Verdi (element): heltrukket boks. Element i A er turkis, key er lilla.
//   Gruppe: grønn ramme rundt den sorterte delen A[1 : s] på den aktive raden.
//   Flytting: pil over den raden der flyttingen skjer.
// Tidligere rader står stille, slik at utviklingen kan følges nedover.
const CELL_H = 86;

// Markup i forklaringene (gul boks, bildetekster, variabelpanel).
// Variabler, indekser og deres verdier er farget tekst uten boks.
// Bokser brukes bare for konkrete elementer i illustrasjonen: [[sq:3]] svart boks, [[sqkey:1]] lilla boks (key).
function toRich(s) {
  if (typeof s !== "string") return s;
  return s
    .replace(/\{\{i:([^}]+)\}\}/g, "[[blue:$1]]")
    .replace(/\{\{j:([^}]+)\}\}/g, "[[orange:$1]]")
    .replace(/\{\{key:([^}]+)\}\}/g, "[[sqkey:$1]]")
    .replace(/\{\{Aact:([^}]+)\}\}/g, "[[sqo:$1]]")
    .replace(/\{\{A:([^}]+)\}\}/g, "[[sq:$1]]")
    .replace(/(^|[^\w\]])A\[/g, "$1[[teal:A]][");
}
export function rich(s) {
  const parts = toRich(s).split(/(\[\[(?:sqkey|sqo|sq):[^\]]+\]\])/);
  return parts.map((p, i) => {
    const m = p.match(/^\[\[(sqkey|sqo|sq):([^\]]+)\]\]$/);
    if (m) return <span key={i} className={"sqel" + (m[1] === "sqkey" ? " sqkey" : m[1] === "sqo" ? " sqo" : "")}>{m[2]}</span>;
    return <React.Fragment key={i}>{rt(p)}</React.Fragment>;
  });
}
// Variabelpanelet: navn og verdi i farge, uten bokser.
function InsVars({ st }) {
  const line = (name, val, col) => <div style={{ fontSize: 16, fontWeight: 800, color: col }}>{name} = {val === null || val === undefined ? "–" : val}</div>;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10 }}>
      {line("i", st.iPos, "var(--v-i)")}
      {line("key", st.key, "var(--v-key)")}
      {line("j", st.jPos, "var(--v-j)")}
    </div>
  );
}

export function InsFigur({ st, rows }) {
  const n = IN_A.length;
  const cols = n + 1;
  const colPct = 100 / cols;
  // Den nyeste raden (den aktive) ligger nederst. Figuren ruller dit, så det nye vises der det skjer.
  const scroller = React.useRef(null);
  React.useEffect(() => {
    const box = scroller.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [st.row]);
  const grid = { position: "relative", display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, height: CELL_H };
  // Kvadratiske elementbokser, alle 44 × 44 px og sentrert i kolonnen. Stiplet ytre ramme for plass, 52 × 52 px.
  const frame = col => ({ position: "absolute", left: "50%", marginLeft: -26, top: 12, width: 52, height: 52, boxSizing: "border-box", border: `2px dashed ${col}`, borderRadius: 12 });
  const box = (fg, bg, dashed) => ({ position: "absolute", left: "50%", marginLeft: -22, top: 16, width: 44, height: 44, boxSizing: "border-box", borderRadius: 8, border: dashed ? "2px dashed var(--muted)" : `2px solid ${fg}`, background: dashed ? "transparent" : bg, color: fg, fontWeight: 800, fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" });
  const tag = col => ({ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontSize: 14, fontWeight: 900, color: col });
  return (
    <div ref={scroller} aria-label="Utvikling av arrayet nedover" style={{ maxHeight: 460, overflowY: "auto", border: "1px solid var(--line)", borderRadius: 12, padding: "6px 10px 10px", background: "var(--surface)", boxSizing: "border-box" }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, fontSize: 13, fontWeight: 800, color: "var(--muted)" }}>
        <div style={{ textAlign: "center", color: "var(--v-key)" }}>key</div>
        {Array.from({ length: n }, (_, k) => <div key={k} style={{ textAlign: "center" }}>{k + 1}</div>)}
      </div>
      {rows.slice(0, st.row + 1).map((r, idx) => {
        const on = idx === st.row;
        const s = on ? st.sorted : 0;
        return (
          <div key={idx} data-active={on ? "1" : undefined} style={{ marginTop: 8, padding: "4px 6px 6px", borderRadius: 10, background: on ? "var(--bg)" : "transparent", border: on ? "1px solid var(--line)" : "1px solid transparent" }}>
            <div style={{ fontSize: 13, fontWeight: on ? 800 : 600, color: on ? "var(--fg)" : "var(--muted)", display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
              <span>{rich(r.caption)}</span>
              {on && s > 0 && s < n && <span style={{ color: "var(--green)" }}>{`A[1 : ${s}] er sortert`}</span>}
            </div>
            <div style={{ position: "relative", marginTop: r.arrow && on ? 26 : 4 }}>
              {on && r.arrow && (
                <svg viewBox={`0 0 ${cols * 100} 24`} preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: -24, width: "100%", height: 24, overflow: "visible" }} aria-hidden="true">
                  <defs>
                    <marker id="ins-arrowhead" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
                      <path d="M0,0 L10,5 L0,10 z" fill="var(--fg)" />
                    </marker>
                  </defs>
                  <path d={`M ${r.arrow.from * 100 + 50} 22 Q ${(r.arrow.from + r.arrow.to) * 50 + 50} -2 ${r.arrow.to * 100 + 50} 22`} fill="none" stroke="var(--fg)" strokeWidth="5" markerEnd="url(#ins-arrowhead)" />
                </svg>
              )}
              {on && s > 0 && <div style={{ position: "absolute", left: `${colPct}%`, width: `${s * colPct}%`, top: 6, height: 62, boxSizing: "border-box", border: "3px solid var(--green)", borderRadius: 14, pointerEvents: "none" }} />}
              <div style={grid}>
                <div style={{ position: "relative" }}>
                  {r.key !== null && r.key !== undefined && <div style={box("var(--v-key)", "var(--purple-soft)")}>{r.key}</div>}
                </div>
                {r.cells.map((v, k) => {
                  const isI = on && st.iPos === k + 1;
                  const isJ = on && st.jPos !== null && st.jPos === k + 1;
                  const isKeyCell = on && st.keyPos === k + 1;
                  // Elementet algoritmen aktivt behandler (sammenligning og flytting) får farge. Resten er svart.
                  const isAct = on && st.actPos === k + 1;
                  return (
                    <div key={k} style={{ position: "relative" }}>
                      {isI && <div style={frame("var(--v-i)")} />}
                      {isJ && <div style={frame("var(--v-j)")} />}
                      {v === null
                        ? <div style={box("var(--muted)", "transparent", true)}><span style={{ fontSize: 12, fontWeight: 700 }}>tom</span></div>
                        : <div style={isKeyCell ? box("var(--v-key)", "var(--purple-soft)") : isAct ? box("var(--v-j)", "var(--orange-soft)") : box("var(--fg)", "var(--surface)")}>{v}</div>}
                      {isI && <div style={tag("var(--v-i)")}>i</div>}
                      {isJ && <div style={tag("var(--v-j)")}>j</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Forklaring til markeringene. Den gjelder hele simuleringen.
export function InsLegend() {
  const sw = { display: "inline-block", width: 16, height: 16, borderRadius: 4, verticalAlign: "middle", marginRight: 4, boxSizing: "border-box" };
  const item = (shape, text) => <span key={text} style={{ marginRight: 12, display: "inline-block" }}>{shape}{text}</span>;
  return (
    <div className="small" style={{ margin: "4px 0", lineHeight: 1.9 }}>
      {item(<i style={{ ...sw, border: "2px dashed var(--v-i)" }} />, "plass i peker på (i)")}
      {item(<i style={{ ...sw, border: "2px dashed var(--v-j)" }} />, "plass j peker på (j)")}
      {item(<i style={{ ...sw, border: "2px solid var(--fg)", background: "var(--surface)" }} />, "element (svart boks)")}
      {item(<i style={{ ...sw, border: "2px solid var(--v-j)", background: "var(--orange-soft)" }} />, "aktivt element (oransje boks)")}
      {item(<i style={{ ...sw, border: "2px solid var(--v-key)", background: "var(--purple-soft)" }} />, "key (lilla boks)")}
      {item(<i style={{ ...sw, border: "3px solid var(--green)", borderRadius: 6 }} />, "sortert del (grønn ramme)")}
      {item(<i style={{ ...sw, border: "2px dashed var(--muted)", background: "transparent" }} />, "tom rute (tegning)")}
      {item(<b style={{ marginRight: 4 }}>→</b>, "pil = flytting")}
      {item(<b style={{ color: "var(--v-i)", marginRight: 4 }}>i</b>, "farget tekst = variabel eller indeks, uten boks")}
    </div>
  );
}

// ---------- Simuleringen ----------
export function SimInsertion() {
  const bare = React.useContext(SimBare);
  const S = useSteps(IN_STEPS.length);
  const cur = Math.min(S.i, IN_STEPS.length - 1);
  const st = IN_STEPS[cur];
  const active = st.line ? [st.line] : [];
  const btn = { minHeight: 36, padding: "6px 12px" };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>Insertion-Sort: sett inn hvert element på riktig plass</b>
        <span className="counter">Steg {cur + 1}/{IN_STEPS.length}</span>
      </div>
      <InsLegend />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: "3 1 380px", minWidth: 0 }}>
          <div style={{ padding: "8px 12px", borderRadius: 12, background: "#fef3c7", border: "1px solid #f59e0b", minHeight: 138, boxSizing: "border-box" }} aria-live="polite">
            <div style={{ fontSize: 18, fontWeight: 800 }}>{rich(st.eq)}</div>
            {!bare && st.txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.5 }}>{rich(st.txt)}</div>}
            {st.cond && <div className="small" style={{ marginTop: 4, fontWeight: 800 }}>Svar: {st.cond}</div>}
          </div>
          <div style={{ marginTop: 8 }}>
            <InsFigur st={st} rows={IN_ROWS} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige steg</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= IN_STEPS.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste steg</button>
          </div>
        </div>
        <div style={{ flex: "2 1 260px", minWidth: 0 }}>
          <CodePanel lines={IN_CODE} active={active} next={st.nxt} />
          <InsVars st={st} />
          <div className="counters" style={{ marginTop: 4, fontSize: 13 }}>
            <span style={{ marginRight: 10 }}>Sammenligninger <b>{st.cmp}</b></span>
            <span>Flytt <b>{st.mov}</b></span>
          </div>
        </div>
      </div>
    </section>
  );
}
