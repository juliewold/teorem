// @ts-nocheck
// Insertion-Sort (forelesning 1). Pseudokoden er identisk med lysarkene (slide 84–93 og 174–193).
// Visualiseringen skiller plass (indeks) fra verdi (element), se docs/tdt4120-kvalitetssikring.md, «Visuelle prinsipper».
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

// ---------- Stegene ----------
// Hvert steg er én linje i pseudokoden, eller ett steg i den kjøringen linjen gjør.
// Tom rute: key er kopiert ut, men A[i] er ikke skrevet over ennå. Den tomme ruten er en tegning, ikke en tilstand i arrayet.
// Feltene: cells (null = tom rute), key (lilla verdi), iPos og jPos (plasser, 1-basert), sorted (lengden av A[1 : s] som er sortert),
// arrow (pil for flytting), line (pseudokodelinje), eq (likning i gul boks), txt (forklaring i gul boks), cond (Ja/Nei), nxt (neste linje).
export function insertionSim(A0) {
  const n = A0.length;
  const c = A0.slice();
  const out = [];
  let key = null, iPos = null, jPos = null, sorted = 1, cmp = 0, mov = 0;
  const push = o => out.push(Object.assign({ cells: c.slice(), key, iPos, jPos, sorted, cmp, mov, line: null, eq: "", txt: "", cond: null, nxt: null, arrow: null }, o));

  push({ eq: "Første element er alltid sortert", txt: `{{A:${c[0]}}} står alene, så den sorterte delen er bare plass 1. Den grønne rammen viser den sorterte delen.` });

  for (let i = 2; i <= n; i++) {
    iPos = i; jPos = null; sorted = i - 1;
    const kv = c[i - 1];
    push({ line: "1", eq: `Ytre løkke: [[blue:i]] = {{i:${i}}}`, txt: `Plass {{i:${i}}} har verdien {{A:${kv}}}. Den skal settes inn i den sorterte delen til venstre.` });

    key = kv; c[i - 1] = null;
    push({ line: "2", eq: `[[purple:key]] = A[[[blue:i]]] = A[{{i:${i}}}] = {{key:${key}}}`, txt: i === 2 ? `{{key:${key}}} kopieres ut av plass {{i:${i}}}. Pseudokoden endrer ikke A[i] før noe skrives over den, så den tomme ruten er bare en tegning av ledig plass.` : `{{key:${key}}} kopieres ut av plass {{i:${i}}}. Den tomme ruten viser ledig plass.` });

    jPos = i - 1;
    push({ line: "3", eq: `[[orange:j]] = [[blue:i]] − 1 = {{i:${i}}} − 1 = {{j:${jPos}}}`, txt: `[[orange:j]] starter på plassen rett til venstre for [[blue:i]], altså plass {{j:${jPos}}}.` });

    while (true) {
      const ac = jPos > 0 ? c[jPos - 1] : null;
      if (jPos > 0) cmp++;
      const gt = jPos > 0 && ac > key;
      let txt;
      if (jPos === 0) txt = `Det finnes ingen plass til venstre. {{key:${key}}} settes inn først i tabellen.`;
      else if (gt) txt = `{{A:${ac}}} er større enn {{key:${key}}}, så {{A:${ac}}} må flyttes ett hakk til høyre.`;
      else txt = `{{A:${ac}}} er ikke større enn {{key:${key}}}. Riktig plass for {{key:${key}}} er funnet.`;
      push({
        line: "4",
        cond: gt ? "Ja" : "Nei",
        eq: jPos > 0 ? `[[orange:j]] > 0 og A[{{j:${jPos}}}] = {{A:${ac}}} > {{key:${key}}}?` : `[[orange:j]] > 0? Nei, [[orange:j]] er {{j:0}}`,
        txt,
        nxt: gt ? [{ n: "5", c: "ja", tag: "sant → flytt" }] : [{ n: "7", c: "nei", tag: jPos === 0 ? "stopp → sett key inn" : "usant → sett key inn" }]
      });
      if (!gt) break;

      c[jPos] = ac; c[jPos - 1] = null; mov++;
      push({
        line: "5",
        arrow: { from: jPos, to: jPos + 1 },
        eq: `A[{{j:${jPos}}} + 1] = A[{{j:${jPos}}}] = {{A:${ac}}}`,
        txt: `Flytt {{A:${ac}}} fra plass {{j:${jPos}}} til plass ${jPos + 1}. Plass {{j:${jPos}}} er nå tom.`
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
    push({ line: "7", keyPos: jPos + 1, eq: `A[{{j:${jPos}}} + 1] = [[purple:key]] = {{key:${kv2}}}`, txt: `{{key:${kv2}}} settes inn på plass ${jPos + 1}, der den tomme ruten er. Plass 1 til ${i} er nå sortert.` });
    jPos = null;
  }

  iPos = null; jPos = null; sorted = n;
  push({ eq: "Hele tabellen er sortert", txt: `Alle ${n} elementene står i sortert rekkefølge. Hver innsetting beholder at den sorterte delen er sortert. Det er løkkeinvarianten.` });
  return out;
}

export const IN_STEPS = insertionSim(IN_A);

// ---------- Figuren ----------
// Plass og verdi er tegnet hver for seg:
//   Indeks (plass): tall over ruten i grått, og en stiplet ytre ramme i variabelens farge (i blå, j oransje).
//   Verdi (element): heltrukket boks. Element i A er turkis, key er lilla.
//   Gruppe: grønn ramme rundt den sorterte delen A[1 : s]. Elementene inni beholder sine egne farger.
//   Flytting: pil fra gammel til ny plass. Pilen er ikke en farge, slik at rosa kan stå for n.
const CELL = 50, GAP = 9, KEYW = 62, ROW = 42, H = 146;
const colX = k => KEYW + k * (CELL + GAP);

export function InsFigur({ st }) {
  const n = st.cells.length;
  const W = colX(n - 1) + CELL + 10;
  const s = st.sorted || 0;
  const gl = colX(0) - 8, gr = colX(Math.max(s, 1) - 1) + CELL + 8;
  const tag = (x, col) => ({ position: "absolute", left: x, width: CELL, top: ROW + CELL + 6, textAlign: "center", fontSize: 14, fontWeight: 900, color: col });
  const fx = st.arrow ? colX(st.arrow.from - 1) + CELL / 2 : 0;
  const tx = st.arrow ? colX(st.arrow.to - 1) + CELL / 2 : 0;
  return (
    <div style={{ position: "relative", width: W, height: H, margin: "6px 0 2px" }}>
      <div style={{ position: "absolute", left: 0, width: KEYW - 8, top: 0, textAlign: "center", fontSize: 12, fontWeight: 800, color: "var(--v-key)" }}>key</div>
      {Array.from({ length: n }, (_, k) => (
        <div key={"ix" + k} style={{ position: "absolute", left: colX(k), width: CELL, top: 0, textAlign: "center", fontSize: 12, fontWeight: 700, color: "var(--muted)" }}>{k + 1}</div>
      ))}
      {st.arrow && (
        <svg width={W} height={ROW} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden="true">
          <defs>
            <marker id="ins-arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="var(--fg)" />
            </marker>
          </defs>
          <path d={`M ${fx} ${ROW - 6} Q ${(fx + tx) / 2} ${ROW - 34} ${tx} ${ROW - 6}`} fill="none" stroke="var(--fg)" strokeWidth="2.5" markerEnd="url(#ins-arrowhead)" />
        </svg>
      )}
      {s > 0 && <div style={{ position: "absolute", left: gl, top: ROW - 8, width: gr - gl, height: CELL + 16, boxSizing: "border-box", border: "2px solid var(--green)", borderRadius: 14 }} />}
      {s > 0 && <div style={{ position: "absolute", left: gl, top: ROW + CELL + 30, fontSize: 13, fontWeight: 800, color: "var(--green)", whiteSpace: "nowrap" }}>{s === n ? "hele tabellen er sortert" : `A[1 : ${s}] er sortert`}</div>}
      {st.key !== null && st.key !== undefined && (
        <div style={{ position: "absolute", left: 7, top: ROW + 5, width: CELL - 10, height: CELL - 10, boxSizing: "border-box", borderRadius: 8, border: "3px solid var(--v-key)", background: "var(--purple-soft)", color: "var(--v-key)", fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>{st.key}</div>
      )}
      {st.cells.map((v, k) => {
        const x = colX(k);
        const isI = st.iPos === k + 1;
        const isJ = st.jPos !== null && st.jPos === k + 1;
        const isKeyCell = st.keyPos === k + 1;
        return (
          <React.Fragment key={"c" + k}>
            {(isI || isJ) && <div style={{ position: "absolute", left: x + 2, top: ROW + 2, width: CELL - 4, height: CELL - 4, boxSizing: "border-box", border: `2px dashed ${isI ? "var(--v-i)" : "var(--v-j)"}`, borderRadius: 10 }} />}
            <div style={{ position: "absolute", left: x + 5, top: ROW + 5, width: CELL - 10, height: CELL - 10, boxSizing: "border-box", borderRadius: 8, border: v === null ? "2px dashed var(--muted)" : `3px solid ${isKeyCell ? "var(--v-key)" : "var(--v-A)"}`, background: v === null ? "transparent" : isKeyCell ? "var(--purple-soft)" : "var(--surface)", color: isKeyCell ? "var(--v-key)" : "var(--v-A)", fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {v === null ? <span style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>tom</span> : v}
            </div>
            {isI && <div style={tag(x, "var(--v-i)")}>i</div>}
            {isJ && <div style={tag(x, "var(--v-j)")}>j</div>}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// Forklaring til markeringene. Den gjelder hele simuleringen.
export function InsLegend() {
  const box = { display: "inline-block", width: 16, height: 16, borderRadius: 4, verticalAlign: "middle", marginRight: 4, boxSizing: "border-box" };
  const item = (shape, text) => <span key={text} style={{ marginRight: 12, whiteSpace: "nowrap" }}>{shape}{text}</span>;
  return (
    <div className="small" style={{ margin: "4px 0", lineHeight: 1.9 }}>
      {item(<i style={{ ...box, border: "2px dashed var(--v-i)" }} />, "plass i peker på (i)")}
      {item(<i style={{ ...box, border: "2px dashed var(--v-j)" }} />, "plass j peker på (j)")}
      {item(<i style={{ ...box, border: "3px solid var(--v-A)", background: "var(--surface)" }} />, "verdi i A")}
      {item(<i style={{ ...box, border: "3px solid var(--v-key)", background: "var(--purple-soft)" }} />, "key (verdien vi setter inn)")}
      {item(<i style={{ ...box, border: "2px solid var(--green)", borderRadius: 6 }} />, "sortert del")}
      {item(<i style={{ ...box, border: "2px dashed var(--muted)", background: "transparent" }} />, "tom rute (tegning)")}
      {item(<b style={{ marginRight: 4 }}>→</b>, "pil = flytting")}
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
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>Insertion-Sort: sett inn hvert element på riktig plass</b>
        <span className="counter">Steg {cur + 1}/{IN_STEPS.length}</span>
      </div>
      <InsLegend />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: "3 1 340px", minWidth: 0 }}>
          <div style={{ padding: "8px 12px", borderRadius: 12, background: "#fef3c7", border: "1px solid #f59e0b", minHeight: 74 }} aria-live="polite">
            <div style={{ fontSize: 18, fontWeight: 800 }}>{rt(st.eq)}</div>
            {!bare && st.txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.5 }}>{rt(st.txt)}</div>}
            {st.cond && <div className="small" style={{ marginTop: 4, fontWeight: 800 }}>Svar: {st.cond}</div>}
          </div>
          <InsFigur st={st} />
          <div className="row" style={{ marginTop: 8, flexWrap: "wrap", gap: 6 }}>
            <button onClick={S.reset} style={{ minHeight: 34 }}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={{ minHeight: 34 }}>◀ Forrige steg</button>
            <button onClick={() => S.setPlay(!S.play)} style={{ minHeight: 34 }}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= IN_STEPS.length - 1} style={{ minHeight: 34 }}>Neste steg ▶</button>
            <button onClick={S.end} style={{ minHeight: 34 }}>⏭ Siste steg</button>
          </div>
        </div>
        <div style={{ flex: "2 1 240px", minWidth: 0 }}>
          <CodePanel lines={IN_CODE} active={active} next={st.nxt} />
          <Vars items={[["i", st.iPos, "v-i"], ["key", st.key, "v-key"], ["j", st.jPos, "v-j"]]} />
          <div className="counters" style={{ marginTop: 4, fontSize: 13 }}>
            <span style={{ marginRight: 10 }}>Sammenligninger <b>{st.cmp}</b></span>
            <span>Flytt <b>{st.mov}</b></span>
          </div>
        </div>
      </div>
    </section>
  );
}
