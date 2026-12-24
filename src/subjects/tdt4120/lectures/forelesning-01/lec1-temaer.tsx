// Se docs/fag/tdt4120-forelesninger.md.
// Temaene følger lysarkene: problem, telle steg, induksjon, Insertion-Sort, asymptotisk notasjon, øving og repetisjon.
// @ts-nocheck: Fjernes når modulen er typesatt.
import * as React from "react";
import { RuntimeDerivation, TemaPlan, Why, rt } from "../shared/felles-komponenter";
import { ExamSection } from "../../exams/felles-eksamen";
import { StaticArr, VizLegend } from "../shared/felles-algoritmevisualisering";
import { INSERTION_SORT_FACTS } from "../../bibliotek/algoritmer/insertion-sort/fakta";
import { Tema4 } from "./lec1-insertion-sort";
import { FL_BASE } from "../routes";
import { OvT11 } from "./lec1-ov1-steg";
import { NFigur, TellSteg, EnLokkeFigur, ToLokkerFigur, KonstantFigur } from "./lec1-kjoretid";
import { OgrensFigur, MengdeFigur, DefinisjonerTabell } from "./lec1-asymptotikk";
import { BruteFigur, StigeFigur } from "./lec1-intro";
import { AsymFig, AsymGrid } from "../shared/felles-asymptotisk-figur";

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
            {v.label && <text x={sx(v.x) + 5} y={pad.t + 14} fill={v.color} style={{ fontWeight: 600 }}>{v.label}</text>}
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

// Invariantfigur: viser tilstanden før runden med i. Ren illustrasjon, som i simuleringen:
// svarte elementbokser, grønn ramme rundt den sorterte delen, og stiplet ramme rundt plassen i.
export function InvariantFigure() {
  const A = [5, 2, 4, 6, 1, 3];
  const [i, setI] = React.useState(4);
  const pre = A.slice(0, i - 1).slice().sort((a, b) => a - b);
  const arr = pre.concat(A.slice(i - 1));
  const cell = { width: 40, height: 40, boxSizing: "border-box", border: "2px solid var(--fg)", borderRadius: 8, background: "var(--surface)", color: "var(--fg)", fontWeight: 600, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" };
  const ix = { width: 40, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--muted)" };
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

// ---------- Tema 1: Hva og hvorfor? ----------
export function T1() {
  return (
    <div>
      <TemaPlan hva="forstå problem, instans og n." />
      <div className="flow" aria-label="Input, algoritme, output">
        <div className="box" style={{ borderColor: "var(--blue)", background: "var(--blue-soft)" }}>Input<br /><span className="small">5, 2, 4, 6, 1, 3</span></div>
        <div className="arrow">→</div>
        <div className="box" style={{ borderColor: "var(--purple)", background: "var(--purple-soft)" }}>Algoritme<br /><span className="small">sorter</span></div>
        <div className="arrow">→</div>
        <div className="box" style={{ borderColor: "var(--green)", background: "var(--green-soft)" }}>Output<br /><span className="small">1, 2, 3, 4, 5, 6</span></div>
      </div>
      <ul className="plain">
        <li><b className="c-blue">Problem:</b> en relasjon som sier hvilket output som er riktig for hvert input. Her: «sorter tall».</li>
        <li><b className="c-purple">Input:</b> en tabell A[1 : n] med n elementer som kan sammenlignes med ≤. Ingen andre antagelser om input.</li>
        <li><b className="c-teal">Output:</b> en sortert permutasjon av input. Her 1, 2, 3, 4, 5, 6.</li>
        <li><b className="c-purple">Instans:</b> ett konkret input, her 5, 2, 4, 6, 1, 3.</li>
        <li><b className="c-pink">n:</b> størrelsen på input. Her er {rt("$n = 6$")}.</li>
      </ul>
      <div className="rule"><b>Huskeregel:</b> en algoritme må gi riktig svar for alt input. Derfor må vi bevise at den er riktig, og måle hvor raskt den er.</div>
      <h3>Hvorfor ikke bare prøve alle?</h3>
      <BruteFigur />
      <p>{rt("Med $n = 20$ tall finnes over $2 \\cdot 10^{18}$ rekkefølger. Sortering er også en god modell for algoritmisk tenking, og den brukes i andre algoritmer, for eksempel Kruskal.")}</p>
      <div className="rule"><b>Matching:</b> en mengde kanter der ingen to kanter deler endepunkt, for eksempel å pare organdonorer med mottakere (forelesning 12).</div>
    </div>
  );
}

// ---------- Tema 2: Å telle steg ----------
export function T5() {
  return (
    <div>
      <h3>Hva er en operasjon?</h3>
      <p>RAM-modellen: hver enkel handling tar like lang tid. Vi teller operasjonene, og da får vi et tall for kjøretiden.</p>
      <ul className="plain small">
        <li><b>Enkle operasjoner</b> som regning, sammenligning, tilordning og styring tar konstant tid.</li>
        <li><b>Tabeller:</b> å lese eller skrive ett element tar like lang tid, uansett plass. A[1] og A[100] koster det samme.</li>
        <li><b>Tall:</b> heltall har høyst {rt("$c \\cdot \\lg n$")} bits, for en konstant {rt("$c \\geq 1$")}.</li>
      </ul>
    </div>
  );
}

export function Tema2() {
  return (
    <div>
      <TemaPlan hva="telle operasjoner, og se hva som skjer når n øker." />
      <NFigur />
      <TellSteg />
      <T5 />
      <EnLokkeFigur />
      <ToLokkerFigur />
      <h3>Hvorfor dropper vi konstanter?</h3>
      <KonstantFigur />
      <h3>Nøstede løkker og summer</h3>
      <RuntimeDerivation title="nøstede løkker" code={[[1, "for i = 1 to n"], [2, "  for j = 1 to n"], [3, "    m = m + 1"]]} cols={["Antall ganger"]} rows={[{ line: "1", code: "for i = 1 to n", counts: ["n"], why: "den ytre løkken går n runder" }, { line: "2", code: "for j = 1 to n", counts: ["$n \\cdot n = n^2$"], why: "den indre løkken kjører n ganger for hver ytre runde" }, { line: "3", code: "m = m + 1", counts: ["$n^2$"], why: "én gang for hvert par (i, j)" }]} sums={["Totalt: $n + n^2 + n^2 = 2n^2 + n$"]} result="$\Theta(n^2)$." />
      <div className="rule"><b>Nøstet:</b> {rt("gang, $n \\cdot n = n^2$.")} <b>Etter hverandre:</b> {rt("legg sammen, $n + n^2 = \\Theta(n^2)$.")}</div>
      <div className="math">{rt("[[teal:$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$]] (trekanttall)")}</div>
      <div className="math">{rt("[[blue:$\\sum_{i=1}^{n} (2i - 1) = n^2$]] (oddetall)")}</div>
      <div className="math">{rt("[[green:$\\sum_{i=0}^{n-1} 2^i = 2^n - 1$]] (toerpotenser)")}</div>
      <ExamSection ids={["e23a-1", "e25d-12", "e25d-13", "e24d-9", "e22d-5", "e22d-6"]} />
    </div>
  );
}

// ---------- Tema 3: Induksjon og invarianter ----------
export function Tema3() {
  return (
    <div>
      <TemaPlan hva="bevise at algoritmen er riktig." />
      <StigeFigur />
      <h3>Løkkeinvariant</h3>
      <p>En påstand som er sann før hver runde. For Insertion-Sort: {rt("$A[1 : i-1]$ er sortert.")}</p>
      <InvariantFigure />
      <ol className="plain">
        {INSERTION_SORT_FACTS.correctness.steps.map(({ label, text }, k) => (
          <li key={label}><b className={["c-blue", "c-purple", "c-green"][k]}>{label}:</b> {rt(text)}</li>
        ))}
      </ol>
      <p className="small"><b>Sterk induksjon:</b> {rt("anta at $P(k)$ er sann for alle $k < n$, og vis $P(n)$. Samme metode, bare med mer å anta.")}</p>
    </div>
  );
}

// ---------- Tema 5: Asymptotisk notasjon ----------
export function T6({ P = true } = {}) {
  const FN = [
    { name: "1", f: n => 1 }, { name: "lg n", f: n => Math.log2(n) }, { name: "n", f: n => n },
    { name: "n lg n", f: n => n * Math.log2(n) }, { name: "n²", f: n => n * n }, { name: "n³", f: n => n * n * n },
    { name: "2ⁿ", f: n => Math.pow(2, n) }, { name: "n!", f: n => { let r = 1; for (let q = 2; q <= n; q++) r *= q; return r; } }
  ];
  const table = [1, 2, 4, 8, 16, 32];
  return (
    <div>
      {P && <TemaPlan hva="se hvilken funksjon som vokser raskest." />}
      <table className="tab">
        <thead><tr><th>n</th>{FN.map((F, k) => <th key={k} style={{ color: T_COLORS[k] }}>{F.name}</th>)}</tr></thead>
        <tbody>
          {table.map(n => (
            <tr key={n}><td><b>{n}</b></td>{FN.map((F, k) => <td key={k} style={{ color: T_COLORS[k], fontWeight: 600 }}>{fmtNum(F.f(n))}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div className="warn">{rt("$1 \\ll \\lg n \\ll n \\ll n \\lg n \\ll n^2 \\ll n^3 \\ll 2^n \\ll n!$")}</div>
      <LineChart xs={Array.from({ length: 10 }, (_, k) => k + 1)} W={480} H={240} series={FN.map((F, k) => ({ name: F.name, color: T_COLORS[k], ys: Array.from({ length: 10 }, (_, q) => Math.log10(Math.max(F.f(q + 1), 1))) }))} yMin={0} yMax={7} yTicks={[0, 1, 2, 3, 4, 5, 6, 7].map(v => ({ v, label: "10^" + v }))} xTicks={[1, 5, 10]} xLabel="n" />
      <VizLegend items={FN.map((F, k) => [T_COLORS[k], F.name])} />
      <p className="small muted">Y-aksen er logaritmisk: jo høyere kurven, desto raskere vokser den.</p>
    </div>
  );
}

// ---------- Tema 5: Asymptotisk notasjon ----------
// Figurer først, og formelle definisjoner til slutt som oppsummering.
export function Tema5() {
  return (
    <div>
      <h3>Hvilken funksjon vokser raskest?</h3>
      <T6 />

      <h3>Hva betyr O, Ω og Θ?</h3>
      <AsymGrid>
        <AsymFig f="3n+10" title="O(n): under en øvre grense" bands={[{ type: "O", g: "n", c: 4 }]} xMax={20} />
        <AsymFig f="3n+10" title="Ω(n): over en nedre grense" bands={[{ type: "Omega", g: "n", c: 1 }]} xMax={20} />
        <AsymFig f="n2h" title="Θ(n²): mellom to grenser" bands={[{ type: "Theta", g: "n2", c: 0.25, c2: 0.5 }]} xMax={12} />
      </AsymGrid>

      <h3>Når holder ulikheten?</h3>
      <OgrensFigur />

      <h3>Hvilke funksjoner er med?</h3>
      <MengdeFigur />

      <h3>Hva betyr o og ω?</h3>
      <AsymGrid>
        <AsymFig f="n" title="o(n²)" bands={[{ type: "o", g: "n2", c: 1 }]} xMax={12} />
        <AsymFig f="n2" title="ω(n)" bands={[{ type: "omega", g: "n", c: 1 }]} xMax={12} />
      </AsymGrid>
      <p className="small"><b>O og Ω:</b> det finnes <b>ett</b> c som gjør at ulikheten holder. <b>o og ω:</b> ulikheten må holde for <b>alle</b> c.</p>

      <h3>Eksempler</h3>
      <div className="math">{rt("Eksempel: $3n + 10 = O(n)$. Velg $c = 4$ og $n_0 = 10$: $3n + 10 \\le 4n$ når $n \\ge 10$.")}</div>
      <div className="rule"><b>Ett ledd i O-uttrykk:</b> {rt("$n^2 + O(n) = O(n^2)$. Likheten gjelder bare én vei.")}</div>
      <ExamSection ids={["e23a-9", "e26a-5", "e26a-6", "e25d-2"]} />

      <h3>Forenkling</h3>
      <table className="tab">
        <thead><tr><th>Uttrykk</th><th>Forenklet</th></tr></thead>
        <tbody>
          <tr><td>{rt("$42$")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
          <tr><td>{rt("$2n + 5$")}</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td>{rt("$4n^2 + 100n$")}</td><td>{rt("$\\Theta(n^2)$")}</td></tr>
          <tr><td>{rt("$n^k + n^{k-1}$")}</td><td>{rt("$\\Theta(n^k)$")}</td></tr>
          <tr><td>{rt("$2^n + n^k$")}</td><td>{rt("$\\Theta(2^n)$")}</td></tr>
          <tr><td>{rt("$n! + 2^n$")}</td><td>{rt("$\\Theta(n!)$")}</td></tr>
        </tbody>
      </table>

      <h3>Oppsummering: de formelle definisjonene</h3>
      <DefinisjonerTabell />
      <div className="rule"><b>Egenskaper:</b> {rt("transitivitet gjelder for alle fem. Refleksivitet for $O$, $\\Omega$ og $\\Theta$. Symmetri bare for $\\Theta$. Transponering: $f = O(g)$ hvis og bare hvis $g = \\Omega(f)$, og $f = o(g)$ hvis og bare hvis $g = \\omega(f)$. Ikke alle funksjoner kan sammenlignes.")}</div>
    </div>
  );
}

// ---------- Tema 6: Øving 1 og repetisjon ----------
export function Tema6() { return (<div><OvT11 /></div>); }

// ---------- Tema 7: Eksamensrepetisjon: hele forelesningen på én side ----------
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
          <tr><td><b className="c-green">Beste / verste / gjennomsnitt</b></td><td>Minimum, maksimum og gjennomsnitt over inndata av samme størrelse.</td></tr>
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
      <p className="small muted">Ω og O for alle tre tilfellene: beste Ω(n) og O(n). Verste og gjennomsnitt Ω(n²) og O(n²), med uniforme permutasjoner av ulike nøkler for gjennomsnittet. For alle inndata: Ω(n) og O(n²).</p>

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

// Syv temaer. Rekkefølgen følger lysarkene, med telling av steg før induksjon og Insertion-Sort.
export const LECTURE1_THEMES = [
  { id: 1, title: "Hva og hvorfor?", C: T1 },
  { id: 2, title: "Å telle steg", C: Tema2 },
  { id: 3, title: "Induksjon og invarianter", C: Tema3 },
  { id: 4, title: "Insertion-sort", C: Tema4 },
  { id: 5, title: "Asymptotisk notasjon", C: Tema5 },
  { id: 6, title: "Øving 1", C: Tema6 },
  { id: 7, title: "Eksamensrepetisjon", C: T11 }
];

