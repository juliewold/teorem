// Migrert fra TDT4120-artifacten (24-lec1-temaer.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { ExamSection, RuntimeDerivation, TemaPlan, VB, Why, rt } from "../shared/felles-komponenter";
import { StaticArr, VizLegend, insertionSteps } from "../shared/felles-algoritmevisualisering";
import { SimInsertion } from "./lec1-insertion-sim";
import { AsymFig, AsymGrid } from "../shared/felles-asymptotisk-figur";
import { SimNested } from "../shared/felles-algoritmefigurer";
import { FL_BASE } from "../routes";
import { OvT11 } from "./lec1-ov1-steg";

// ---------- Diagram og graf ----------
// series: [{name, color, ys}] ; vlines: [{x, color, label}] ; band: {from, color}
export function LineChart({ xs, series, yMin, yMax, yTicks, xTicks, W, H, xLabel, vlines, band }) {
  const w = W || 640, h = H || 300;
  const pad = { l: 56, r: 14, t: 14, b: 38 };
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const x0 = xs[0], x1 = xs[xs.length - 1];
  const sx = x => pad.l + ((x - x0) / ((x1 - x0) || 1)) * iw;
  const sy = y => {
    const v = Math.min(Math.max(y, yMin), yMax);
    return pad.t + (1 - (v - yMin) / ((yMax - yMin) || 1)) * ih;
  };
  return (
    <div className="svgwrap">
      <svg viewBox={"0 0 " + w + " " + h} width="100%" role="img" aria-label="Graf over funksjoner">
        {band && <rect x={sx(band.from)} y={pad.t} width={w - pad.r - sx(band.from)} height={ih} fill={band.color} opacity="0.12" />}
        {yTicks.map((t, k) => (
          <g key={"y" + k}>
            <line className="grid" x1={pad.l} x2={w - pad.r} y1={sy(t.v)} y2={sy(t.v)} />
            <text x={pad.l - 6} y={sy(t.v) + 4} textAnchor="end">{t.label}</text>
          </g>
        ))}
        {(xTicks || []).map((t, k) => (
          <text key={"x" + k} x={sx(t)} y={h - pad.b + 16} textAnchor="middle">{t}</text>
        ))}
        <line className="axis" x1={pad.l} y1={pad.t} x2={pad.l} y2={h - pad.b} />
        <line className="axis" x1={pad.l} y1={h - pad.b} x2={w - pad.r} y2={h - pad.b} />
        {(vlines || []).map((v, k) => (
          <g key={"v" + k}>
            <line x1={sx(v.x)} x2={sx(v.x)} y1={pad.t} y2={h - pad.b} stroke={v.color} strokeWidth="2" strokeDasharray="6 4" />
            {v.label && <text x={sx(v.x) + 5} y={pad.t + 14} fill={v.color} style={{ fontWeight: 800 }}>{v.label}</text>}
          </g>
        ))}
        {series.map((s, k) => (
          <polyline key={k} fill="none" stroke={s.color} strokeWidth="3" strokeLinejoin="round"
            points={xs.map((x, i) => sx(x) + "," + sy(s.ys[i])).join(" ")} />
        ))}
        {xLabel && <text x={w / 2} y={h - 4} textAnchor="middle">{xLabel}</text>}
      </svg>
    </div>
  );
}

export const T_COLORS = ["#2563eb", "#7c3aed", "#0f9488", "#ea6a0c", "#db2777", "#15803d", "#b45309", "#64748b"];

export function fmtNum(v) {
  if (!isFinite(v)) return "∞";
  if (v >= 1e6) return v.toExponential(2).replace("e+", " · 10^");
  return (Math.round(v * 100) / 100).toString();
}


// ---------- Tema 1: Hva er en algoritme? ----------
export function T1({ P = true } = {}) {
  return (
    <div>
      {P && <TemaPlan hva="forstå hva problem, instans og n er." eks="sorter 5, 2, 4, 6, 1, 3." hvorfor="læringsmål A3: problem, instans og størrelse spørres ofte om." />}

      <div className="flow" aria-label="Input, algoritme, output">
        <div className="box" style={{ borderColor: "var(--blue)", background: "var(--blue-soft)" }}>Input<br /><span className="small">5, 2, 4, 6, 1, 3</span></div>
        <div className="arrow">→</div>
        <div className="box" style={{ borderColor: "var(--purple)", background: "var(--purple-soft)" }}>Algoritme<br /><span className="small">sorter</span></div>
        <div className="arrow">→</div>
        <div className="box" style={{ borderColor: "var(--green)", background: "var(--green-soft)" }}>Output<br /><span className="small">1, 2, 3, 4, 5, 6</span></div>
      </div>
      <ul className="plain">
        <li><b className="c-blue">Problem:</b> den generelle oppgaven, «sorter tall».</li>
        <li><b className="c-purple">Instans:</b> ett konkret input, her 5, 2, 4, 6, 1, 3.</li>
        <li><b className="c-teal">n:</b> antall tall. Her er {rt("$n = 6$")}.</li>
        <li><b className="c-green">Output:</b> må være en omorganisering av input, og den må være sortert: {rt("$A[1] \\le A[2] \\le \\dots \\le A[n]$.")}</li>
      </ul>

      <div className="rule"><b>Hvorfor ikke prøve alle rekkefølger?</b> {rt("Med $n = 20$ tall finnes over $2 \\cdot 10^{18}$ rekkefølger. Det tar for lang tid.")}</div>
      <div className="rule"><b>Huskeregel:</b> en algoritme må gi riktig svar for alt input. Derfor må vi bevise at den er riktig, og måle hvor raskt den er.</div>

      <h3>Hvorfor ikke bare prøve alle?</h3>
      <p>Ta matching av donorer og mottakere. Brute force prøver alle mulige par. Ford-Fulkerson er en smartere metode, som vi lærer i forelesning 12. Her er den bare et eksempel.</p>
      <table className="tab">
        <thead><tr><th>n</th><th>Brute force</th><th>Ford-Fulkerson</th></tr></thead>
        <tbody>
          <tr><td><b>4</b></td><td>24 permutasjoner</td><td>36 operasjoner</td></tr>
          <tr><td><b>8</b></td><td>40 320 permutasjoner</td><td>ca. 70 operasjoner</td></tr>
        </tbody>
      </table>
      <p className="small muted">Å doble n gir ca. dobbel tid for Ford-Fulkerson. For brute force stopper alt nesten opp.</p>

      <h3>Hvorfor sortering?</h3>
      <p>Sortering er en enkel modell for algoritmisk tenking. Mange andre algoritmer bruker sortering som et steg, for eksempel matching og Kruskal.</p>
    </div>
  );
}

// ---------- Tema 2: Pseudokode ----------
export function T2({ P = true } = {}) {
  return (
    <div>
      {P && <TemaPlan hva="lese pseudokode linje for linje." eks="Insertion-Sort, på neste tema." hvorfor="læringsmål A1: pseudokoden i slidene bruker disse konvensjonene." />}
      <table className="tab">
        <thead><tr><th>Skriver</th><th>Betyr</th></tr></thead>
        <tbody>
          <tr><td><span className="c-blue">i = 2</span></td><td>Tilordning: i får verdien 2.</td></tr>
          <tr><td><b>for i = 2 to n</b></td><td>Gjenta for i = 2, 3, …, n.</td></tr>
          <tr><td><b>while</b> j &gt; 0 …</td><td>Gjenta så lenge betingelsen er sann.</td></tr>
          <tr><td><span className="c-teal">A[3]</span></td><td>Elementet på plass 3. Tabellen starter på plass 1.</td></tr>
          <tr><td><span className="c-orange">A[j + 1]</span></td><td>Plassen rett til høyre for j.</td></tr>
          <tr><td><span className="c-teal">A[1 : i − 1]</span></td><td>Hele delen fra plass 1 til plass i − 1. Brukes i løkkeinvarianter.</td></tr>
        </tbody>
      </table>
      <div className="rule"><b>Slik leser du:</b> gå linje for linje, og skriv ned verdiene etter hver linje.</div>
    </div>
  );
}

// Steg-for-steg-figur for Insertion-Sort: viser raden etter hvert steg, med antall flytt og sjekk.
export function kortSteg(start) {
  const arr = start.slice();
  let flytt = 0, sjekk = 0;
  const steps = [{ arr: arr.slice(), flytt, sjekk, sorted: 1, tekst: "Start" }];
  for (let j = 1; j < arr.length; j++) {
    const key = arr[j];
    let i = j - 1;
    while (true) {
      sjekk++;
      if (i >= 0 && arr[i] > key) {
        arr[i + 1] = arr[i];
        flytt++;
        i--;
        steps.push({ arr: arr.slice(), flytt, sjekk, sorted: j, tekst: "Flytt " + arr[i + 2] });
      } else break;
    }
    arr[i + 1] = key;
    steps.push({ arr: arr.slice(), flytt, sjekk, sorted: j + 1, tekst: "Kort " + key + " står på riktig plass" });
  }
  return steps;
}

// Rad med elementer etter prinsippene: svarte kvadratiske bokser, og én grønn ramme rundt den sorterte delen.
export function ArrRow({ values, sortedTo = 0 }) {
  const cell = { width: 40, height: 40, boxSizing: "border-box", border: "2px solid var(--fg)", borderRadius: 8, background: "var(--surface)", color: "var(--fg)", fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" };
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", margin: "8px 0" }}>
      <div style={{ display: "flex", gap: 12, border: sortedTo > 0 ? "3px solid var(--green)" : "3px solid transparent", borderRadius: 14, padding: "6px 8px" }}>
        {values.slice(0, sortedTo).map((v, k) => <div key={"s" + k} style={cell}>{v}</div>)}
      </div>
      {values.slice(sortedTo).map((v, k) => <div key={"u" + k} style={cell}>{v}</div>)}
    </div>
  );
}

export function KortVisning({ start, label, svar }) {
  const steps = React.useMemo(() => kortSteg(start), [start.join(",")]);
  const [k, setK] = React.useState(0);
  const s = steps[k];
  return (
    <div className="viz-wrap">
      <div className="viz-head">
        <b className="viz-title">{label}</b>
        <span className="counter">Steg {k}/{steps.length - 1}</span>
      </div>
      <ArrRow values={s.arr} sortedTo={s.sorted} />
      <div style={{ padding: "6px 10px", borderRadius: 10, background: "#fef3c7", border: "1px solid #f59e0b", boxSizing: "border-box" }}>
        <div style={{ fontWeight: 800 }}>{s.tekst}</div>
        <div style={{ marginTop: 2 }}><span className="c-orange">Flytt: {s.flytt}</span> &nbsp; <span className="c-teal">Sjekk: {s.sjekk}</span></div>
        {k === steps.length - 1 && <div style={{ marginTop: 2 }}><b>Kjøretid:</b> {svar}</div>}
      </div>
      <div className="row">
        <button onClick={() => setK(Math.max(0, k - 1))} disabled={k === 0}>◀ Forrige</button>
        <button onClick={() => setK(0)}>Start på nytt</button>
        <button onClick={() => setK(Math.min(steps.length - 1, k + 1))} disabled={k >= steps.length - 1}>Neste ▶</button>
      </div>
    </div>
  );
}

// Figur for verste tilfelle: de n/3 største først, og de må forbi den midterste tredelen.
export function N3Figur() {
  const box = { flex: 1, border: "2px solid var(--line)", padding: "12px 0", textAlign: "center", background: "var(--surface)", fontWeight: 700 };
  return (
    <div className="viz-wrap" style={{ padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, marginBottom: 6 }}>
        <span>de n/3 største</span>
        <span>for å komme hit</span>
      </div>
      <div style={{ display: "flex" }}>
        <div style={box}>n/3</div>
        <div style={box}>n/3</div>
        <div style={box}>n/3</div>
      </div>
      <div style={{ display: "flex", marginTop: 6 }}>
        <span style={{ flex: 1 }} />
        <span style={{ flex: 1, textAlign: "center", fontWeight: 700 }}>må forbi disse</span>
        <span style={{ flex: 1 }} />
      </div>
      <p className="small" style={{ marginTop: 8 }}>{rt("Hvert av de $n/3$ største må flyttes minst $n/3$ plasser: $\\frac{n}{3} \\cdot \\frac{n}{3} = \\Omega(n^2)$.")}</p>
    </div>
  );
}

// ---------- Tema 3: Insertion Sort ----------
export function T3({ P = true } = {}) {
  return (
    <div>
      {P && <TemaPlan hva="se hvordan Insertion-Sort arbeider, og hvor mange steg det tar." eks="sorter 4, 2, 1, 3." hvorfor="læringsmål A8 og A6: Insertion-Sort er eksamensstoff, og du må kunne både beste og verste tilfelle." />}

      <h3>Simulering</h3>
      <SimInsertion />

      <h3>Beste og verste tilfelle</h3>
      <div className="grid2">
        <div className="card" style={{ borderTop: "6px solid var(--green)" }}>
          <b className="c-green">Beste: allerede sortert</b>
          <p>Hvert kort sjekkes én gang. Ingen flytt.</p>
          <p>{rt("Kjøretid: $\\Theta(n)$")}</p>
        </div>
        <div className="card" style={{ borderTop: "6px solid var(--red)" }}>
          <b className="c-red">Verste: snudd</b>
          <p>Hvert kort må flyttes forbi alle kortene foran.</p>
          <p>{rt("Kjøretid: $\\Theta(n^2)$")}</p>
        </div>
      </div>

      <KortVisning start={[4, 3, 2, 1]} label="Verste: helt snudd" svar="Flytt 6 og sjekk 9, altså Θ(n²)." />

      <h3>Hvorfor er verste tilfelle Ω(n²)?</h3>
      <N3Figur />
      <ol className="plain">
        <li>{rt("Del tabellen i tre deler, med $n/3$ tall i hver.")}</li>
        <li>{rt("De $n/3$ største ligger først. Hvert av dem må flyttes forbi den midterste tredelen, altså minst $n/3$ plasser.")}</li>
        <li>{rt("Det gir minst $\\frac{n}{3} \\cdot \\frac{n}{3} = \\Omega(n^2)$ flytt.")}</li>
      </ol>

      <h3>Ω, O og Θ</h3>
      <table className="tab">
        <thead><tr><th>Tilfelle</th><th>Ω</th><th>O</th><th>Θ</th></tr></thead>
        <tbody>
          <tr><td className="c-green"><b>B</b> (beste)</td><td>{rt("$n$")}</td><td>{rt("$n$")}</td><td>{rt("$n$")}</td></tr>
          <tr><td className="c-purple"><b>A</b> (gjennomsnitt)</td><td>{rt("$n^2$")}</td><td>{rt("$n^2$")}</td><td>{rt("$n^2$")}</td></tr>
          <tr><td className="c-red"><b>W</b> (verste)</td><td>{rt("$n^2$")}</td><td>{rt("$n^2$")}</td><td>{rt("$n^2$")}</td></tr>
          <tr><td className="c-blue"><b>?</b> (ukjent input)</td><td>{rt("$n$")}</td><td>{rt("$n^2$")}</td><td>–</td></tr>
        </tbody>
      </table>
      <div className="warn"><b>Viktig:</b> Θ kan ikke brukes når input er ukjent, fordi den øvre og nedre grensen da ikke er like.</div>

      <div className="rule"><b>Er det bedre enn brute force?</b> {rt("Brute force prøver alle $n!$ rekkefølger. For $n = 8$ er det 40 320. Insertion-Sort bruker $\\Theta(n^2)$ i verste tilfelle, altså i størrelsesorden 64 for $n = 8$. Det er en kosmisk forbedring.")}</div>

      <h3>Tell arbeidet linje for linje</h3>
      <RuntimeDerivation title="Insertion-Sort" code={[]} cols={["Beste (sortert)", "Verste (snudd)"]} rows={[{ line: "1", code: "for i = 2 to n", counts: ["$n$", "$n$"], why: "i = 2, 3, …, n, pluss én gang til når løkken stopper" }, { line: "2", code: "key = A[i]", counts: ["$n - 1$", "$n - 1$"], why: "én gang for hvert kort" }, { line: "3", code: "j = i − 1", counts: ["$n - 1$", "$n - 1$"], why: "én gang for hvert kort" }, { line: "4", code: "while j > 0 and A[j] > key", counts: ["$n - 1$", "$\\frac{n(n+1)}{2} - 1$"], why: "beste: én sjekk per kort. Verste: flytt + 1 sjekk per kort (9 for n = 4)" }, { line: "5", code: "A[j + 1] = A[j]", counts: ["$0$", "$\\frac{n(n-1)}{2}$"], why: "beste: ingen flytt. Verste: kort nr. i flyttes i − 1 ganger" }, { line: "6", code: "j = j − 1", counts: ["$0$", "$\\frac{n(n-1)}{2}$"], why: "én gang per flytt" }, { line: "7", code: "A[j + 1] = key", counts: ["$n - 1$", "$n - 1$"], why: "én gang per kort" }]} lineColors={{ "1": "blue", "2": "purple", "3": "orange", "4": "teal", "5": "pink", "6": "green", "7": "amber" }} sums={["Beste: [[blue:$n$]] + [[purple:$(n - 1)$]] + [[orange:$(n - 1)$]] + [[teal:$(n - 1)$]] + [[amber:$(n - 1)$]] $= 5n - 4$. Største ledd: $n$. Svar: [[green:$\\Theta(n)$]]", "Verste: [[blue:$n$]] + [[purple:$(n - 1)$]] + [[orange:$(n - 1)$]] + [[teal:$(\\frac{n(n+1)}{2} - 1)$]] + [[pink:$\\frac{n(n-1)}{2}$]] + [[green:$\\frac{n(n-1)}{2}$]] + [[amber:$(n - 1)$]] $= \\frac{3n^2 + 7n - 8}{2}$. Største ledd: $n^2$. Svar: [[green:$\\Theta(n^2)$]]"]} result="Vi tar det største leddet og dropper resten. Beste: $\Theta(n)$. Verste: $\Theta(n^2)$." />

      <div className="rule"><b>Huskeregel:</b> <span className="c-blue">i</span> peker på kortet du tar. <span className="c-orange">j</span> går mot venstre. Når <span className="c-orange">j</span> stopper, settes <span className="c-purple">key</span> inn rett til høyre for <span className="c-orange">j</span>.</div>
    </div>
  );
}

// Invariantfigur: viser tilstanden før runden med i. Ren illustrasjon, som i simuleringen:
// svarte elementbokser, grønn ramme rundt den sorterte delen (en vanlig omslutning, ingen koordinater),
// og stiplet blå ramme rundt plassen i. Variabelverdien står som blå tekst uten boks.
export function InvariantFigure() {
  const A = [5, 2, 4, 6, 1, 3];
  const [i, setI] = React.useState(4);
  const pre = A.slice(0, i - 1).slice().sort((a, b) => a - b);
  const arr = pre.concat(A.slice(i - 1));
  const cell = { width: 40, height: 40, boxSizing: "border-box", border: "2px solid var(--fg)", borderRadius: 8, background: "var(--surface)", color: "var(--fg)", fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" };
  const ix = { width: 40, textAlign: "center", fontSize: 12, fontWeight: 700, color: "var(--muted)" };
  return (
    <div className="viz-wrap">
      <div className="viz-head">
        <b className="viz-title">Før runden med <span className="c-blue">i</span> = <span className="c-blue">{i}</span></b>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap", margin: "8px 0" }}>
        {/* Sortert del A[1 : i−1] omsluttes av én grønn ramme */}
        <div style={{ display: "flex", gap: 12, border: "3px solid var(--green)", borderRadius: 14, padding: "6px 8px" }}>
          {arr.slice(0, i - 1).map((v, k) => (
            <div key={"s" + k}>
              <div style={ix}>{k + 1}</div>
              <div style={cell}>{v}</div>
            </div>
          ))}
        </div>
        {/* Plassen i er stiplet blå; resten er ikke sett inn ennå */}
        {arr.slice(i - 1).map((v, k) => (
          <div key={"u" + k}>
            <div style={ix}>{i + k}</div>
            <div style={k === 0 ? { ...cell, border: "2px dashed var(--v-i)", background: "transparent", color: "var(--fg)" } : cell}>{v}</div>
          </div>
        ))}
      </div>
      <div className="slider">
        <label htmlFor="inv-i"><span className="c-blue">i</span> = <span className="c-blue">{i}</span></label>
        <input id="inv-i" type="range" min="2" max="6" value={i} onChange={e => setI(Number(e.target.value))} />
      </div>
      <div className="inv">Løkkeinvariant: <b>A[1 : <span className="c-blue">i</span> − 1] er sortert</b> ✓</div>
    </div>
  );
}

// ---------- Tema 4: Hvorfor fungerer algoritmen? ----------
export function T4({ P = true } = {}) {
  return (
    <div>
      {P && <TemaPlan hva="bevise at algoritmen er riktig." eks="løkkeinvarianten A[1..i−1] er sortert, med i = 4." hvorfor="læringsmål A7: løkkeinvarianter og induksjon brukes i korrekthetsbevis." />}

      <h3>Løkkeinvariant</h3>
      <p>En påstand som er sann før hver runde. For Insertion-Sort: {rt("$A[1 : i-1]$ er sortert.")}</p>
      <InvariantFigure />

      <h3>Tre steg</h3>
      <ol className="plain">
        <li><b className="c-blue">Initialisering:</b> {rt("før første runde er $A[1 : 1]$ sortert. Ett element er alltid sortert.")}</li>
        <li><b className="c-purple">Vedlikehold:</b> {rt("hvis $A[1 : i-1]$ er sortert før runden, er $A[1 : i]$ sortert etter at key er satt inn.")}</li>
        <li><b className="c-green">Terminering:</b> {rt("løkken stopper med $i = n + 1$. Da gir invarianten at hele tabellen er sortert.")}</li>
      </ol>
      <h3>Induksjon: som en stige</h3>
      <ol className="plain">
        <li><b className="c-blue">Grunntilfelle:</b> {rt("vis at $P(0)$ er sann. Det er det første trinnet.")}</li>
        <li><b className="c-purple">Induksjonssteg:</b> {rt("anta at $P(n-1)$ er sann (induksjonshypotesen), og vis at $P(n)$ da også er sann.")}</li>
      </ol>
      <p className="small"><b>Sterk induksjon:</b> {rt("anta at $P(k)$ er sann for alle $k < n$, og vis $P(n)$. Samme metode, bare med mer å anta.")}</p>
      <p className="small muted">Vi trenger ikke å sjekke hvert trinn. Grunntilfellet og steget gjør det for alle n.</p>
    </div>
  );
}

// ---------- Tema 3, del 2: RAM-modellen ----------
export function T5() {
  return (
    <div>
      <h3>RAM-modellen: slik teller vi steg</h3>
      <p>Vi later som om datamaskinen er enkel. Da kan vi telle steg:</p>
      <ul className="plain">
        <li><b>Enkle operasjoner</b> tar konstant tid: regning, sammenligning som <span className="c-teal">A[i] &gt; key</span>, flytting av data og styring av programmet.</li>
        <li><b>Tabeller:</b> å lese eller skrive ett element tar like lang tid, uansett plass. A[1] og A[100] koster det samme.</li>
        <li><b>Tall:</b> heltall har høyst {rt("$c \\cdot \\lg n$")} bits, for en konstant {rt("$c \\geq 1$")}. Tallene er store nok til å indeksere input.</li>
      </ul>
      <div className="rule"><b>Hvorfor:</b> da kan vi telle steg og få et tall for kjøretiden. Veldig store tall, for eksempel i kryptografi, følger ikke denne regelen.</div>
    </div>
  );
}

// ---------- Tema 4 (del): Vekstfunksjoner ----------
export const FIG6_XS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export function T6({ P = true } = {}) {
  const FN = [
    { name: "1", f: n => 1 }, { name: "lg n", f: n => Math.log2(n) }, { name: "n", f: n => n },
    { name: "n lg n", f: n => n * Math.log2(n) }, { name: "n²", f: n => n * n }, { name: "n³", f: n => n * n * n },
    { name: "2ⁿ", f: n => Math.pow(2, n) }, { name: "n!", f: n => { let r = 1; for (let q = 2; q <= n; q++) r *= q; return r; } }
  ];
  const table = [1, 2, 4, 8, 16, 32];
  return (
    <div>
      {P && <TemaPlan hva="se hvilken funksjon som vokser raskest." eks="tabellen under." hvorfor="læringsmål A4: du må kunne avgjøre hvilken vekst som dominerer." />}

      <p>{rt("$\\lg n$: hvor mange ganger må du halvere $n$ for å komme til 1? Eksempel: $\\lg 8 = 3$, fordi $8 \\to 4 \\to 2 \\to 1$.")}</p>

      <table className="tab">
        <thead><tr><th>n</th>{FN.map((F, k) => <th key={k} style={{ color: T_COLORS[k] }}>{F.name}</th>)}</tr></thead>
        <tbody>
          {table.map(n => (
            <tr key={n}><td><b>{n}</b></td>{FN.map((F, k) => <td key={k} style={{ color: T_COLORS[k], fontWeight: 700 }}>{fmtNum(F.f(n))}</td>)}</tr>
          ))}
        </tbody>
      </table>

      <div className="warn">{rt("$1 \\ll \\lg n \\ll n \\ll n \\lg n \\ll n^2 \\ll n^3 \\ll 2^n \\ll n!$")}</div>
      <div className="rule"><b>Tommelfingerregel:</b> {rt("store tall vinner. Konstanter og lavere ledd kan kastes: $3n^2 + 100n + 500 = \\Theta(n^2)$.")}</div>

      <LineChart xs={FIG6_XS} W={480} H={240} series={FN.map((F, k) => ({ name: F.name, color: T_COLORS[k], ys: FIG6_XS.map(n => Math.log10(Math.max(F.f(n), 1))) }))} yMin={0} yMax={7} yTicks={[0, 1, 2, 3, 4, 5, 6, 7].map(v => ({ v, label: "10^" + v }))} xTicks={[1, 5, 10]} xLabel="n" />
      <VizLegend items={FN.map((F, k) => [T_COLORS[k], F.name])} />
      <p className="small muted">Y-aksen er logaritmisk: jo høyere kurven, desto raskere vokser den.</p>
    </div>
  );
}

// ---------- Tema 7: Asymptotisk notasjon O, Ω og Θ ----------
export function T7({ P = true } = {}) {
  return (
    <div>
      {P && <TemaPlan hva="finne c og n₀ som viser at grensen holder." eks="3n + 10 ≤ 4n for n ≥ 10." hvorfor="læringsmål A4 og A6: O, Ω og Θ brukes i nesten alle analyseoppgaver." />}

      <table className="tab">
        <thead><tr><th>Notasjon</th><th>Betyr</th></tr></thead>
        <tbody>
          <tr><td className="c-O">{rt("$O(g)$")}</td><td>{rt("øvre grense: $f(n) \\le c \\cdot g(n)$")}</td></tr>
          <tr><td className="c-Omega">{rt("$\\Omega(g)$")}</td><td>{rt("nedre grense: $c \\cdot g(n) \\le f(n)$")}</td></tr>
          <tr><td className="c-Theta">{rt("$\\Theta(g)$")}</td><td>begge grensene: vokser like raskt</td></tr>
        </tbody>
      </table>
      <p className="small muted">Grensen må holde fra et tall n₀ og oppover. c er en fast faktor.</p>

      <h3>Forenkle: behold det raskeste leddet</h3>
      <table className="tab">
        <thead><tr><th>Uttrykk</th><th>Forenklet</th></tr></thead>
        <tbody>
          <tr><td>{rt("$42$")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
          <tr><td>{rt("$2n + 5$")}</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td>{rt("$4n^2 + 100n$")}</td><td>{rt("$\\Theta(n^2)$")}</td></tr>
          <tr><td>{rt("$an^3 + bn^2$")}</td><td>{rt("$\\Theta(n^3)$")}</td></tr>
          <tr><td>{rt("$n^k + n^{k-1}$")}</td><td>{rt("$\\Theta(n^k)$")}</td></tr>
          <tr><td>{rt("$n + \\lg n$")}</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td>{rt("$n^2 + n \\lg n$")}</td><td>{rt("$\\Theta(n^2)$")}</td></tr>
          <tr><td>{rt("$2^n + n^k$")}</td><td>{rt("$\\Theta(2^n)$")}</td></tr>
          <tr><td>{rt("$n! + 2^n$")}</td><td>{rt("$\\Theta(n!)$")}</td></tr>
        </tbody>
      </table>
      <div className="rule"><b>Ett ledd i O-uttrykk:</b> {rt("$n^2 + O(n) = O(n^2)$. Samme hva O(n) skjuler, blir resultatet $O(n^2)$. Likheten gjelder bare én vei: vi kan skrive $n^2 + O(n) = O(n^2)$, men ikke omvendt.")}</div>

      <AsymGrid>
        <AsymFig f="3n+10" title="O(n): under en øvre grense" bands={[{ type: "O", g: "n", c: 4 }]} xMax={20} math="$3n + 10 \le 4n$ for $n \ge 10$" />
        <AsymFig f="3n+10" title="Ω(n): over en nedre grense" bands={[{ type: "Omega", g: "n", c: 1 }]} xMax={20} math="$n \le 3n + 10$ for alle $n \ge 1$" />
        <AsymFig f="n2h" title="Θ(n²): mellom to grenser" bands={[{ type: "Theta", g: "n2", c: 0.25, c2: 0.5 }]} xMax={12} math="$\frac{1}{4}n^2 \le \frac{n^2}{2} - \frac{n}{2} \le \frac{1}{2}n^2$ for $n \ge 2$" />
      </AsymGrid>

      <h3>Eksempel: vis at 3n + 10 = O(n)</h3>
      <div className="math">{rt("1. Vi vil ha $3n + 10 \\le c \\cdot n$.")}</div>
      <div className="math">{rt("2. Velg $c = 4$: $3n + 10 \\le 4n$.")}</div>
      <div className="math">{rt("3. Trekk fra $3n$: $10 \\le n$.")}</div>
      <div className="math">{rt("4. Svar: $c = 4$ og $n_0 = 10$.")}</div>

      <ExamSection ids={["e23a-9", "e26a-5", "e26a-6"]} />
    </div>
  );
}

// ---------- Tema 8: Asymptotisk notasjon: o og ω ----------
export function T8({ P = true } = {}) {
  return (
    <div>
      {P && <TemaPlan hva="se forskjellen mellom O og o." eks="n er o(n²)." hvorfor="læringsmål A4: eksamen skiller mellom O og o, og mellom Ω og ω." />}

      <table className="tab">
        <thead><tr><th>Notasjon</th><th>Krav</th></tr></thead>
        <tbody>
          <tr><td>{rt("$O$, $\\Omega$")}</td><td>Det finnes <b>ett</b> {rt("$c$")} som gjør at ulikheten holder.</td></tr>
          <tr><td>{rt("$o$, $\\omega$")}</td><td>Ulikheten må holde for <b>alle</b> {rt("$c$")}.</td></tr>
        </tbody>
      </table>

      <AsymGrid>
        <AsymFig f="n" title="o(n²)" bands={[{ type: "o", g: "n2", c: 1 }]} xMax={12} math="$n < c \cdot n^2$ for store $n$" />
        <AsymFig f="n2" title="ω(n)" bands={[{ type: "omega", g: "n", c: 1 }]} xMax={12} math="$c \cdot n < n^2$ for store $n$" />
      </AsymGrid>

      <div className="rule"><b>Huskeregel:</b> {rt("hvis $f(n) / g(n)$ går mot 0, er $f \\in o(g)$.")}</div>
      <ExamSection ids={["e25d-2"]} />
    </div>
  );
}

// ---------- Tema 9: Best, worst og average case ----------
export function T9({ P = true } = {}) {
  const cases = [
    { name: "Beste: sortert", a: [1, 2, 3, 4, 5, 6], c: "var(--green)" },
    { name: "Verste: snudd", a: [6, 5, 4, 3, 2, 1], c: "var(--red)" },
    { name: "Gjennomsnitt: tilfeldig", a: [3, 1, 5, 2, 6, 4], c: "var(--purple)" }
  ];
  return (
    <div>
      {P && <TemaPlan hva="se at samme størrelse n kan gi ulik kjøretid." eks="Insertion-Sort med n = 6." hvorfor="læringsmål A5 og A6: beste, verste og gjennomsnitt er typer input." />}

      <p>Samme størrelse <b>n</b>, men ulik rekkefølge, gir ulikt arbeid.</p>
      <div className="grid2">
        {cases.map((c, k) => {
          const last = insertionSteps(c.a).slice(-1)[0];
          return (
            <div key={k} className="card" style={{ borderTop: "6px solid var(--line)" }}>
              <b>{c.name}</b>
              <ArrRow values={c.a} />
              <p className="small">Sammenligninger <b>{last.cmp}</b> · Flytt <b>{last.mov}</b></p>
            </div>
          );
        })}
      </div>

      <table className="tab">
        <thead><tr><th>Tilfelle</th><th>Antall flytt</th><th>Kjøretid</th></tr></thead>
        <tbody>
          <tr><td className="c-green">Beste</td><td>0</td><td className="c-green">{rt("$\\Theta(n)$")}</td></tr>
          <tr><td className="c-red">Verste</td><td>{rt("$\\frac{n(n-1)}{2}$")}</td><td className="c-red">{rt("$\\Theta(n^2)$")}</td></tr>
          <tr><td className="c-purple">Gjennomsnitt</td><td>{rt("$\\frac{n(n-1)}{4}$")}</td><td className="c-purple">{rt("$\\Theta(n^2)$")}</td></tr>
        </tbody>
      </table>
      <div className="rule"><b>Husk:</b> O og Ω kan settes på alle tre tilfellene. Beste, verste og gjennomsnitt er bare typer input.</div>
      <p><b>Vanligvis bruker vi worst-case.</b> Den gir en garanti: algoritmen blir aldri verre enn dette. Average-case krever en antagelse om hvordan input er fordelt.</p>

      <ExamSection ids={["e25a-5", "e23d-1a", "e24a-4", "e25d-4", "e26a-2"]} />
    </div>
  );
}

// ---------- Tema 10: Beregne og forenkle kjøretid ----------
export function T10({ P = true } = {}) {
  return (
    <div>
      {P && <TemaPlan hva="telle arbeid i nøstede løkker." eks="to løkker med n = 3." hvorfor="læringsmål A4: mange eksamensoppgaver er løkker og summer." />}

      <SimNested />

      <RuntimeDerivation title="nøstede løkker" code={[[1, "for i = 1 to n"], [2, "  for j = 1 to n"], [3, "    m = m + 1"]]} cols={["Antall ganger"]} rows={[{ line: "1", code: "for i = 1 to n", counts: ["n"], why: "den ytre løkken går n runder" }, { line: "2", code: "for j = 1 to n", counts: ["$n \\cdot n = n^2$"], why: "den indre løkken kjører n ganger for hver ytre runde" }, { line: "3", code: "m = m + 1", counts: ["$n^2$"], why: "én gang for hvert par (i, j)" }]} sums={["Totalt: $n + n^2 + n^2 = 2n^2 + n$"]} result="$\Theta(n^2)$." />

      <div className="rule"><b>Nøstet:</b> {rt("gang, $n \\cdot n = n^2$.")} <b>Etter hverandre:</b> {rt("legg sammen, $n + n^2 = \\Theta(n^2)$.")}</div>

      <h3>Tre summer du må kunne bruke</h3>
      <div className="math">{rt("[[teal:$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$]] (trekanttall)")}</div>
      <div className="math">{rt("[[blue:$\\sum_{i=1}^{n} (2i - 1) = n^2$]] (oddetall)")}</div>
      <div className="math">{rt("[[green:$\\sum_{i=0}^{n-1} 2^i = 2^n - 1$]] (toerpotenser)")}</div>

      <div className="rule"><b>Forenkling:</b> {rt("behold det raskest voksende leddet: $n + n^2 + n^3 = \\Theta(n^3)$.")}</div>
      <ExamSection ids={["e23a-1", "e25d-12", "e25d-13", "e24d-9", "e22d-5", "e22d-6"]} />
    </div>
  );
}

// ---------- Eksamensrepetisjon: hele forelesningen på én side ----------
// Repetisjonssiden. Den gjentar bevisst innhold fra temaene over, slik at alt er samlet før eksamen.
export function T11({ P = true } = {}) {
  return (
    <div>
      <Why>Hele forelesning 1 på én side. Gå tilbake til temaene for forklaringene.</Why>

      <h3>Begreper</h3>
      <table className="tab">
        <thead><tr><th>Begrep</th><th>Betydning</th></tr></thead>
        <tbody>
          <tr><td><b className="c-blue">Algoritme</b></td><td>Oppskrift som gir riktig svar for alt input</td></tr>
          <tr><td><b className="c-teal">Problem, instans, n</b></td><td>Problemet er oppgaven. Instansen er ett konkret input. n er størrelsen på input.</td></tr>
          <tr><td><b className="c-purple">{rt("$O$, $\\Omega$, $\\Theta$")}</b></td><td>Øvre, nedre og stram grense. Θ krever at både øvre og nedre grense gjelder.</td></tr>
          <tr><td><b className="c-pink">{rt("$o$, $\\omega$")}</b></td><td>Streng grense: må gjelde for alle {rt("$c > 0$")}</td></tr>
          <tr><td><b className="c-green">Beste / verste / gjennomsnitt</b></td><td>Typer input av samme størrelse. Verste tilfelle brukes vanligvis.</td></tr>
          <tr><td><b className="c-orange">Løkkeinvariant</b></td><td>Påstand som er sann før hver runde. Tre steg: initialisering, vedlikehold, terminering.</td></tr>
          <tr><td><b className="c-amber">Induksjon</b></td><td>Grunntilfelle {rt("$P(0)$")}, og induksjonssteg: anta {rt("$P(n-1)$")}, vis {rt("$P(n)$")}.</td></tr>
        </tbody>
      </table>

      <h3>Formler og kjøretider</h3>
      <table className="tab">
        <thead><tr><th>Insertion-Sort</th><th>Antall flytt</th><th>Kjøretid</th></tr></thead>
        <tbody>
          <tr><td className="c-green">Beste (sortert)</td><td>0</td><td className="c-green">{rt("$\\Theta(n)$, $T(n) = 5n - 4$")}</td></tr>
          <tr><td className="c-red">Verste (snudd)</td><td>{rt("$\\frac{n(n-1)}{2}$")}</td><td className="c-red">{rt("$\\Theta(n^2)$, $T(n) = \\frac{3n^2 + 7n - 8}{2}$")}</td></tr>
          <tr><td className="c-purple">Gjennomsnitt</td><td>{rt("$\\frac{n(n-1)}{4}$")}</td><td className="c-purple">{rt("$\\Theta(n^2)$")}</td></tr>
        </tbody>
      </table>
      <p className="small muted">Ω og O for alle tre tilfellene: beste Ω(n) og O(n). Verste og gjennomsnitt Ω(n²) og O(n²). Input ukjent: Ω(n) og O(n²).</p>

      <h3>Vekst og regler</h3>
      <div className="warn">{rt("$1 \\ll \\lg n \\ll n \\ll n \\lg n \\ll n^2 \\ll n^3 \\ll 2^n \\ll n!$")}</div>
      <table className="tab">
        <thead><tr><th>Uttrykk</th><th>Forenklet</th></tr></thead>
        <tbody>
          <tr><td>{rt("$2n + 5$")}</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td>{rt("$n^2 + n \\lg n$")}</td><td>{rt("$\\Theta(n^2)$")}</td></tr>
          <tr><td>{rt("$n^k + n^{k-1}$")}</td><td>{rt("$\\Theta(n^k)$")}</td></tr>
          <tr><td>{rt("$2^n + n^k$")}</td><td>{rt("$\\Theta(2^n)$")}</td></tr>
          <tr><td>{rt("$n^2 + O(n)$")}</td><td>{rt("$O(n^2)$")}</td></tr>
        </tbody>
      </table>
      <table className="tab">
        <thead><tr><th>Summe</th><th>Verdi</th></tr></thead>
        <tbody>
          <tr><td>{rt("$\\sum_{i=1}^{n} i$")}</td><td>{rt("$\\frac{n(n+1)}{2}$ (trekanttall)")}</td></tr>
          <tr><td>{rt("$\\sum_{i=1}^{n} (2i - 1)$")}</td><td>{rt("$n^2$")}</td></tr>
          <tr><td>{rt("$\\sum_{i=0}^{n-1} 2^i$")}</td><td>{rt("$2^n - 1$")}</td></tr>
        </tbody>
      </table>

      <h3>Huskeregler</h3>
      <ul className="plain">
        <li>{rt("Behold det raskeste leddet og dropp konstanter: $3n^2 + 100n + 500 = \\Theta(n^2)$.")}</li>
        <li>{rt("$n^2 + O(n) = O(n^2)$ gjelder bare én vei. Vi kan ikke skrive $O(n^2) = n^2 + O(n)$.")}</li>
        <li>{rt("Når du har bare nedre grenser (Ω), kan du ikke si noe om øvre grense.")}</li>
      </ul>

      <h3>Vanlige feil</h3>
      <ul className="plain">
        <li>O er ikke verste tilfelle. O er en øvre grense, og den kan brukes for alle tilfellene.</li>
        <li>Bruker Θ når input er ukjent. Θ gjelder bare når øvre og nedre grense er like.</li>
        <li>Glemmer −1 eller +1 i summer. Sjekk med n = 1 og n = 2.</li>
        <li>Svarer med en svak grense (O) når en stram grense (Θ) er mulig.</li>
        <li>Forenkler {rt("$\\Omega(n + \\Theta(n^2) + O(n^3))$")} til {rt("$\\Omega(n^3)$")}. Riktig er {rt("$\\Omega(n^2)$")}, fordi O(n³) bare gir øvre grense.</li>
      </ul>

      <h3>Du må kunne gjøre dette selv</h3>
      <ul className="plain">
        <li>Følge Insertion-Sort linje for linje, og gi beste, verste og gjennomsnitt.</li>
        <li>Telle operasjoner i nøstede løkker, og bruke summene over.</li>
        <li>Finne {rt("$c$")} og {rt("$n_0$")} fra definisjonen av O.</li>
        <li>Forklare korrekthet med en løkkeinvariant og et induksjonsbevis.</li>
      </ul>

      <div className="hero-btns">
        <a className="navbtn next" href={FL_BASE + "/bank"}>Åpne eksamensbanken</a>
      </div>
    </div>
  );
}

// Fire hovedtemaer, som i lysarket. Øving og repetisjon er egne temaer.
export function Tema1() { return (<div><div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Lese pseudokode (A1), definere problem, instans og størrelse n (A3), bruke O, Ω, Θ, o og ω (A4), skille beste, verste og gjennomsnittlig tilfelle (A5), og analysere Insertion-Sort (A8).")}</div><div><b>Må forstå:</b> {rt("Løkkeinvarianter og korrekthet (A7). RAM-modellen (A2).")}</div></div><T1 /><T2 P={false} /><T5 /></div>); }
export function Tema2() { return <T4 />; }
export function Tema3() { return (<div><T3 /></div>); }
export function Tema4() { return (<div><T6 /><T7 P={false} /><T8 P={false} /><T9 P={false} /><T10 P={false} /></div>); }

export function Tema5() { return (<div><OvT11 /></div>); }

export const LECTURE1_THEMES = [
  { id: 1, title: "Hva og hvorfor?", C: Tema1 },
  { id: 2, title: "Induksjon og invarianter", C: Tema2 },
  { id: 3, title: "Insertion-sort", C: Tema3 },
  { id: 4, title: "Asymptotisk notasjon", C: Tema4 },
  { id: 5, title: "Øving 1", C: Tema5 },
  { id: 6, title: "Eksamensrepetisjon", C: T11 }
];

