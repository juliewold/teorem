// @ts-nocheck
// Insertion-Sort (forelesning 1). Pseudokoden er identisk med lysarkene (slide 84–93 og 174–193).
// Figuren er horisontal: arrayet ligger på én rad, og elementene glir ett steg om gangen.
// Markeringene (indeks, verdi, gruppe, pil) er forklart i docs/standarder/visuell-standard-simulering.md, avsnitt 5.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { Vars, rt } from "../shared/felles-komponenter";
import { SimBare } from "../shared/felles-simuleringer-clrs";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { ValueBox, TB_ROLE } from "../shared/felles-tallboks";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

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
  let key = null, iPos = null, jPos = null, sorted = 1, cmp = 0, wt = 0, mov = 0;
  const addRow = (caption, extra) => rows.push(Object.assign({ cells: c.slice(), key, keyPos: null, arrow: null, caption }, extra || {}));
  const push = o => steps.push(Object.assign({ row: rows.length - 1, key, iPos, jPos, sorted, cmp, wt, mov, line: null, eq: "", txt: "", cond: null, nxt: null }, o));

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
      wt++; // while-testen i linje 4 evalueres én gang per gjennomgang, også den som stopper når j = 0
      const ac = jPos > 0 ? c[jPos - 1] : null;
      if (jPos > 0) cmp++; // A[j] leses, og sammenlignes med key, bare når j > 0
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
// Horisontal figur: arrayet ligger på én rad. Verdier er firkanter, indekser er piller.
// Elementene har samme nøkkel (verdien) i alle steg, så de glir ett steg om gangen. Hullet er stiplet.
const HC = 96;      // størrelse på en verdi-boks
const HGAP = 12;    // luft mellom boksene
const KEY_W = 150;  // plass til key til venstre
const ROW_TOP = 90; // y-posisjonen til raden. Gir plass over raden til buen og teksten «flytt».
const FIG_PAD = 16; // luft til høyre, så rammer og markører ikke kuttes
const figW = n => KEY_W + n * (HC + HGAP) - HGAP + FIG_PAD;

// Markup i forklaringene: indekser (i, j) er piller, verdier er firkanter med samme farge som i figuren.
function toRich(s) {
  if (typeof s !== "string") return s;
  return s
    .replace(/\{\{i:([^}]+)\}\}/g, "[[vbi:$1]]")
    .replace(/\{\{j:([^}]+)\}\}/g, "[[vbj:$1]]")
    .replace(/\{\{key:([^}]+)\}\}/g, "[[vbkey:$1]]")
    .replace(/\{\{Aact:([^}]+)\}\}/g, "[[vbo:$1]]")
    .replace(/\{\{A:([^}]+)\}\}/g, "[[vbn:$1]]")
    .replace(/(^|[^\w\]])A\[/g, "$1[[teal:A]][");
}
export function rich(s) {
  const parts = toRich(s).split(/(\[\[vb(?:i|j|key|o|n|g):[^\]]+\]\])/);
  return parts.map((p, i) => {
    const m = p.match(/^\[\[vb(i|j|key|o|n|g):([^\]]+)\]\]$/);
    if (!m) return <React.Fragment key={i}>{rt(p)}</React.Fragment>;
    const kind = m[1], val = m[2];
    if (kind === "i") return <ValueBox key={i} role="i" shape="index" size={30} inline>{val}</ValueBox>;
    if (kind === "j") return <ValueBox key={i} role="j" shape="index" size={30} inline>{val}</ValueBox>;
    if (kind === "key") return <ValueBox key={i} role="key" size={30} inline>{val}</ValueBox>;
    if (kind === "o") return <ValueBox key={i} role="j" size={30} inline>{val}</ValueBox>;
    if (kind === "g") return <ValueBox key={i} role="sorted" size={30} inline>{val}</ValueBox>;
    return <ValueBox key={i} role="neutral" size={30} inline>{val}</ValueBox>;
  });
}

// Variabelpanelet: kompakt og horisontalt. Samme bokser som i figuren.
function InsVars({ st }) {
  const item = (label, role, val, asIndex) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontWeight: 600, fontSize: 16, color: TB_ROLE[role].fg }}>{label}</span>
      <ValueBox role={role} shape={asIndex ? "index" : "square"} size={40}>{val === null || val === undefined ? "–" : val}</ValueBox>
    </div>
  );
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", marginTop: 8, padding: "8px 12px", border: "1px solid var(--line)", borderRadius: 12 }}>
      {item("key", "key", st.key, false)}
      {item("i", "i", st.iPos, true)}
      {item("j", "j", st.jPos, true)}
    </div>
  );
}

// Rollen til en verdi i arrayet, i det aktuelle steget.
function cellRole(st, k) {
  if (st.actPos === k + 1) return "j";            // elementet som sammenlignes eller flyttes
  if (st.keyPos === k + 1) return "key";          // key som nettopp er satt inn
  if (k + 1 <= st.sorted) return "sorted";        // ferdigsortert del
  return "neutral";
}

function InsFigurRaw({ st, rows }) {
  const n = IN_A.length;
  const row = rows[st.row] || rows[0];
  const cells = row.cells;
  const left = x => KEY_W + x * (HC + HGAP);
  const width = figW(n);
  const mv = row.arrow;
  const hasI = st.iPos !== null && st.iPos !== undefined;
  const hasJ = st.jPos !== null && st.jPos !== undefined && st.jPos > 0;
  const pos = x => ({ position: "absolute", top: ROW_TOP, left: x });
  return (
    <div aria-label="Arrayet på én rad" style={{ position: "relative", width, maxWidth: "100%", height: ROW_TOP + HC + 44 }}>
      {/* key: elementet som er løftet ut, til venstre */}
      <div style={{ position: "absolute", left: 0, top: 10, width: HC, textAlign: "center", fontSize: 18, fontWeight: 600, color: TB_ROLE.key.fg }}>key</div>
      {row.key !== null && row.key !== undefined && <ValueBox role="key" size={HC} style={pos(0)}>{row.key}</ValueBox>}

      {/* Ferdigsortert del A[1 : s] omsluttes av en grønn ramme */}
      {st.sorted > 0 && <div style={{ position: "absolute", left: left(0) - 8, top: ROW_TOP - 8, width: st.sorted * (HC + HGAP) - HGAP + 16, height: HC + 16, boxSizing: "border-box", border: "4px solid var(--green)", borderRadius: 18, transition: "all .45s ease" }} />}

      {/* i og j: stiplet blå ramme rundt plassen, og en pille over plassen */}
      {hasI && <div style={{ position: "absolute", left: left(st.iPos - 1) - 6, top: ROW_TOP - 6, width: HC + 12, height: HC + 12, boxSizing: "border-box", border: "3px dashed var(--blue)", borderRadius: 16, transition: "left .45s ease" }} />}
      {hasI && <div style={{ position: "absolute", left: left(st.iPos - 1), top: 8, width: HC, display: "flex", justifyContent: "center", transition: "left .45s ease" }}><ValueBox role="i" shape="index" size={40}>i</ValueBox></div>}
      {hasJ && <div style={{ position: "absolute", left: left(st.jPos - 1), top: 8, width: HC, display: "flex", justifyContent: "center", transition: "left .45s ease" }}><ValueBox role="j" shape="index" size={40}>j</ValueBox></div>}

      {/* Verdiene. Hullet er stiplet, og fylles blått når det er der i står. */}
      {cells.map((v, k) => v === null
        ? <ValueBox key="hull" role={st.iPos === k + 1 ? "i" : "muted"} dashed={st.iPos !== k + 1} size={HC} style={pos(left(k))} aria-label="tomt hull" />
        : <ValueBox key={"e" + v} role={cellRole(st, k)} size={HC} style={pos(left(k))}>{v}</ValueBox>)}

      {/* Flytting: en tydelig bue over raden, fra der elementet sto til der det går */}
      {mv && (
        <svg width={width} height={ROW_TOP} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} aria-hidden="true">
          <defs>
            <marker id="ins-h-arrow" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L12,6 L0,12 z" fill="var(--fg)" />
            </marker>
          </defs>
          <path d={`M ${left(mv.from - 1) + HC / 2} ${ROW_TOP - 10} Q ${(left(mv.from - 1) + left(mv.to - 1)) / 2 + HC / 2} ${ROW_TOP - 60} ${left(mv.to - 1) + HC / 2} ${ROW_TOP - 12}`} fill="none" stroke="var(--fg)" strokeWidth="5" strokeLinecap="round" markerEnd="url(#ins-h-arrow)" />
          <text x={(left(mv.from - 1) + left(mv.to - 1)) / 2 + HC / 2} y={ROW_TOP - 66} textAnchor="middle" fontSize="18" fontWeight="600" fill="var(--fg)">flytt</text>
        </svg>
      )}

      {/* Indekser under raden: små grå tall, skilt fra verdiene som står i bokser */}
      {Array.from({ length: n }, (_, k) => <div key={"ix" + k} style={{ position: "absolute", top: ROW_TOP + HC + 10, left: left(k), width: HC, textAlign: "center", fontSize: 20, fontWeight: 600, color: "var(--muted)" }}>{k + 1}</div>)}
    </div>
  );
}

// Skalerer figuren ned når kolonnen er smalere enn figuren, slik at ingenting kuttes. På brede skjermer er den full størrelse.
export function InsFigur({ st, rows }) {
  const n = IN_A.length;
  const natural = figW(n);
  const naturalH = ROW_TOP + HC + 44;
  const outerRef = React.useRef(null);
  const [sc, setSc] = React.useState(1);
  React.useLayoutEffect(() => {
    const el = outerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => setSc(Math.min(1, el.clientWidth / natural)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [natural]);
  return (
    <div ref={outerRef} style={{ width: "100%", height: naturalH * sc, display: "flex", justifyContent: "center", overflow: "hidden" }}>
      <div style={{ flex: "0 0 auto", width: natural, transform: `scale(${sc})`, transformOrigin: "top center" }}>
        <InsFigurRaw st={st} rows={rows} />
      </div>
    </div>
  );
}

// Høyden på den gule boksen settes til den lengste forklaringen, slik at boksen ikke hopper mellom stegene.
const MIN_EXPL = 134;
// Pseudokodepanelet har fast høyde (den lengste versjonen med «→»-hint).
const CODE_H = 264;

export function InsertionCode({ active = [], next = [], maxH = 300 }: { active?: string[]; next?: unknown[]; maxH?: number }) {
  return <PseudocodeWindow lines={IN_CODE} active={active} next={next} title="Insertion-Sort" maxHeight={maxH} />;
}

export function SimInsertion({ order, showCode = true, showExplanation = true }: {
  order?: "ascending" | "descending";
  showCode?: boolean;
  showExplanation?: boolean;
} = {}) {
  const data = React.useMemo(() => {
    if (!order) return DATA;
    const values = IN_A.toSorted((a, b) => order === "ascending" ? a - b : b - a);
    return insertionSim(values);
  }, [order]);
  const { steps, rows } = data;
  const bare = React.useContext(SimBare);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line ? [st.line] : [];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>Insertion-Sort: sett inn hvert element på riktig plass</b>
        <span className="counter">Steg {cur + 1}/{steps.length}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "stretch", marginTop: 6 }}>
        {/* Venstre kolonne: kun den vertikale illustrasjonen, helt øverst */}
        <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "8px 0" }}>
          <InsFigur st={st} rows={rows} />
        </div>
        {/* Høyre kolonne, ovenfra og ned: knapper, pseudokode, variabelpanel, gul forklaringsboks, tellere */}
        <div style={{ flex: "0 1 340px", minWidth: "min(100%, 280px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {showCode && (
            <div style={{ marginTop: 8, height: CODE_H }}>
              <InsertionCode active={active} next={st.nxt} maxH={CODE_H - 44} />
            </div>
          )}
          <ReservertHoyde steg={steps} st={st} vis={s => <InsVars st={s} />} />
          {showExplanation && (
            <ReservertHoyde steg={steps} st={st} vis={s => (
              <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, ...GUL_BOKS, minHeight: MIN_EXPL, boxSizing: "border-box" }} aria-live="polite">
                <div style={{ fontSize: 17, fontWeight: 600 }}>{rich(s.eq)}</div>
                {!bare && s.txt && <div style={{ fontSize: 15, marginTop: 2, lineHeight: 1.4 }}>{rich(s.txt)}</div>}
                {s.cond && <div className="small" style={{ marginTop: 2, fontWeight: 600 }}>Svar: {s.cond}</div>}
              </div>
            )} />
          )}
          <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
            <span style={{ marginRight: 10 }}>Sammenligninger A[j] &gt; key <b>{st.cmp}</b></span>
            <span style={{ marginRight: 10 }}>While-tester (linje 4) <b>{st.wt}</b></span>
            <span>Flytt <b>{st.mov}</b></span>
          </div>
          {!bare && <p className="small muted" style={{ margin: "2px 0 0" }}>Sammenligningene teller bare når j &gt; 0. While-testene teller også testen som stopper når j = 0, og da leses ikke A[j].</p>}
        </div>
      </div>
    </section>
  );
}
