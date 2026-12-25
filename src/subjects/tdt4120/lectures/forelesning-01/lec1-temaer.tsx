// Se docs/fag/tdt4120-forelesninger.md.
// Temaene følger lysarkene: problem, telle steg, induksjon, Insertion-Sort, asymptotisk notasjon, øving og repetisjon.
import { useState, type CSSProperties } from "react";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonFormula, LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { INSERTION_SORT_FACTS } from "../../bibliotek/algoritmer/insertion-sort/fakta";
import { ExamSection } from "../../exams/felles-eksamen";
import { FL_BASE } from "../routes";
import { VizLegend } from "../shared/felles-algoritmevisualisering";
import { AsymFig, AsymGrid } from "../shared/felles-asymptotisk-figur";
import { TemaPlan, colorPseudo } from "../shared/felles-komponenter";
import { AsymptoticDefinitions, MengdeFigur, OgrensFigur } from "./lec1-asymptotikk";
import { Tema4 } from "./lec1-insertion-sort";
import { BruteFigur, StigeFigur } from "./lec1-intro";
import { EnLokkeFigur, KonstantFigur, NFigur, TellSteg, ToLokkerFigur } from "./lec1-kjoretid";
import { OvT11 } from "./lec1-ov1-steg";

// Vekstklassene, i rekkefølge fra tregest til raskest vekst. Fargene er kurvene i grafen.
const GROWTH: readonly { name: string; latex: string; f: (n: number) => number; colour: string }[] = [
  { name: "1", latex: "1", f: () => 1, colour: "#2563eb" },
  { name: "lg n", latex: "\\lg n", f: n => Math.log2(n), colour: "#7c3aed" },
  { name: "n", latex: "n", f: n => n, colour: "#0f9488" },
  { name: "n lg n", latex: "n \\lg n", f: n => n * Math.log2(n), colour: "#ea6a0c" },
  { name: "n²", latex: "n^2", f: n => n * n, colour: "#db2777" },
  { name: "n³", latex: "n^3", f: n => n * n * n, colour: "#15803d" },
  { name: "2ⁿ", latex: "2^n", f: n => Math.pow(2, n), colour: "#b45309" },
  { name: "n!", latex: "n!", f: n => { let r = 1; for (let q = 2; q <= n; q++) r *= q; return r; }, colour: "#64748b" },
];
const GROWTH_ORDER = GROWTH.map(({ latex }) => latex).join(" \\ll ");

function LineChart({ xs, series, yMax, xTicks }: {
  xs: readonly number[]; series: readonly { color: string; ys: readonly number[] }[]; yMax: number; xTicks: readonly number[];
}) {
  const w = 480, h = 240;
  const pad = { l: 56, r: 14, t: 14, b: 38 };
  const sx = (x: number) => pad.l + ((x - xs[0]) / (xs[xs.length - 1] - xs[0])) * (w - pad.l - pad.r);
  const sy = (y: number) => pad.t + (1 - Math.min(Math.max(y, 0), yMax) / yMax) * (h - pad.t - pad.b);
  return (
    <div className="svgwrap">
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Graf over funksjoner">
        {Array.from({ length: yMax + 1 }, (_, v) => (
          <g key={v}>
            <line className="grid" x1={pad.l} x2={w - pad.r} y1={sy(v)} y2={sy(v)} />
            <text x={pad.l - 6} y={sy(v) + 4} textAnchor="end">{"10^" + v}</text>
          </g>
        ))}
        {xTicks.map(t => <text key={t} x={sx(t)} y={h - pad.b + 16} textAnchor="middle">{t}</text>)}
        <line className="axis" x1={pad.l} y1={pad.t} x2={pad.l} y2={h - pad.b} />
        <line className="axis" x1={pad.l} y1={h - pad.b} x2={w - pad.r} y2={h - pad.b} />
        {series.map((s, k) => (
          <polyline key={k} fill="none" stroke={s.color} strokeWidth="3" strokeLinejoin="round"
            points={xs.map((x, i) => sx(x) + "," + sy(s.ys[i])).join(" ")} />
        ))}
        <text x={w / 2} y={h - 4} textAnchor="middle">n</text>
      </svg>
    </div>
  );
}

function fmtNum(v: number) {
  if (v >= 1e6) {
    const [digits, exponent] = v.toExponential(2).split("e+");
    return `$${digits} \\cdot 10^{${exponent}}$`;
  }
  return (Math.round(v * 100) / 100).toString();
}

// Invariantfigur: viser tilstanden før runden med i. Ren illustrasjon, som i simuleringen:
// svarte elementbokser, grønn ramme rundt den sorterte delen, og stiplet ramme rundt plassen i.
function InvariantFigure() {
  const A = [5, 2, 4, 6, 1, 3];
  const [i, setI] = useState(4);
  const pre = A.slice(0, i - 1).slice().sort((a, b) => a - b);
  const arr = pre.concat(A.slice(i - 1));
  const cell: CSSProperties = { width: 40, height: 40, boxSizing: "border-box", border: "2px solid var(--fg)", borderRadius: 8, background: "var(--surface)", color: "var(--fg)", fontWeight: 600, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" };
  const ix: CSSProperties = { width: 40, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--muted)" };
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
function T1() {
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
        <li><b>Problem:</b> en relasjon som sier hvilket output som er riktig for hvert input. Her: «sorter tall».</li>
        <li><b>Input:</b> en tabell A[1 : n] med n elementer som kan sammenlignes med ≤. Ingen andre antagelser om input.</li>
        <li><b>Output:</b> en sortert permutasjon av input. Her 1, 2, 3, 4, 5, 6.</li>
        <li><b>Instans:</b> ett konkret input, her 5, 2, 4, 6, 1, 3.</li>
        <li><b>n:</b> størrelsen på input. Her er {rt("$n = 6$")}.</li>
      </ul>
      <Reminder>En algoritme må gi riktig svar for alt input. Derfor må vi bevise at den er riktig, og måle hvor raskt den er.</Reminder>
      <h3>Hvorfor ikke bare prøve alle?</h3>
      <BruteFigur />
      <p>{rt("Med $n = 20$ tall finnes over $2 \\cdot 10^{18}$ rekkefølger. Sortering er også en god modell for algoritmisk tenking, og den brukes i andre algoritmer, for eksempel Kruskal.")}</p>
      <p><b>Matching:</b> En mengde kanter der ingen to kanter deler endepunkt, for eksempel å pare organdonorer med mottakere (forelesning 12).</p>
    </div>
  );
}

// ---------- Tema 2: Å telle steg ----------
function CountedOperations() {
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

function Tema2() {
  return (
    <div>
      <TemaPlan hva="telle operasjoner, og se hva som skjer når n øker." />
      <NFigur />
      <TellSteg />
      <CountedOperations />
      <EnLokkeFigur />
      <ToLokkerFigur />
      <h3>Hvorfor dropper vi konstanter?</h3>
      <KonstantFigur />
      <h3>Nøstede løkker og summer</h3>
      <p>Vi teller hvor mange ganger hver linje kjøres.</p>
      <LessonTable label="Hvor mange ganger hver linje i de nøstede løkkene kjøres" columns={["Linje", "Kode", "Antall ganger", "Hvorfor"]} rows={[
        ["1", <code>{colorPseudo("for i = 1 to n")}</code>, "$n$", "den ytre løkken går n runder"],
        ["2", <code>{colorPseudo("  for j = 1 to n")}</code>, "$n \\cdot n = n^2$", "den indre løkken kjører n ganger for hver ytre runde"],
        ["3", <code>{colorPseudo("    m = m + 1")}</code>, "$n^2$", "én gang for hvert par (i, j)"],
      ]} />
      <LessonCalculation lines={[
        { result: "$n + n^2 + n^2$", reason: "legg sammen linjene" },
        { result: "$= 2n^2 + n$", reason: "samle leddene" },
        { result: "$= \\Theta(n^2)$", reason: "behold det største leddet, og dropp konstanten" },
      ]} />
      <Reminder>{"Nøstede løkker ganges: $n \\cdot n = n^2$. Løkker etter hverandre legges sammen: $n + n^2 = \\Theta(n^2)$."}</Reminder>
      <LessonFormulas formulas={[
        { latex: "\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}", caption: "trekanttall" },
        { latex: "\\sum_{i=1}^{n} (2i - 1) = n^2", caption: "oddetall" },
        { latex: "\\sum_{i=0}^{n-1} 2^i = 2^n - 1", caption: "toerpotenser" },
      ]} />
      <ExamSection ids={["e23a-1", "e25d-12", "e25d-13", "e24d-9", "e22d-5", "e22d-6"]} />
    </div>
  );
}

// ---------- Tema 3: Induksjon og invarianter ----------
function Tema3() {
  return (
    <div>
      <TemaPlan hva="bevise at algoritmen er riktig." />
      <StigeFigur />
      <h3>Løkkeinvariant</h3>
      <p>En påstand som er sann før hver runde. For Insertion-Sort: {rt("$A[1 : i-1]$ er sortert.")}</p>
      <InvariantFigure />
      <ol className="plain">
        {INSERTION_SORT_FACTS.correctness.steps.map(({ label, text }) => (
          <li key={label}><b>{label}:</b> {rt(text)}</li>
        ))}
      </ol>
      <p className="small"><b>Sterk induksjon:</b> {rt("anta at $P(k)$ er sann for alle $k < n$, og vis $P(n)$. Samme metode, bare med mer å anta.")}</p>
    </div>
  );
}

// ---------- Tema 5: Asymptotisk notasjon ----------
function GrowthComparison() {
  const xs = Array.from({ length: 10 }, (_, k) => k + 1);
  return (
    <div>
      <TemaPlan hva="se hvilken funksjon som vokser raskest." />
      <LessonTable label="Verdien av hver funksjon når n øker" rowNames columns={["$n$", ...GROWTH.map(({ latex }) => `$${latex}$`)]}
        rows={[1, 2, 4, 8, 16, 32].map(n => [n, ...GROWTH.map(({ f }) => fmtNum(f(n)))])} />
      <LessonFormula latex={GROWTH_ORDER} />
      <LineChart xs={xs} series={GROWTH.map(({ f, colour }) => ({ color: colour, ys: xs.map(x => Math.log10(Math.max(f(x), 1))) }))} yMax={7} xTicks={[1, 5, 10]} />
      <VizLegend items={GROWTH.map(({ name, colour }) => [colour, name])} />
      <p className="small muted">Y-aksen er logaritmisk: jo høyere kurven, desto raskere vokser den.</p>
    </div>
  );
}

// Figurer først, og formelle definisjoner til slutt som oppsummering.
function Tema5() {
  return (
    <div>
      <h3>Hvilken funksjon vokser raskest?</h3>
      <GrowthComparison />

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

      <h3>Eksempel: 3n + 10 = O(n)</h3>
      <p>{rt("Velg $c = 4$ og $n_0 = 10$.")}</p>
      <LessonFormula latex={"3n + 10 \\le 4n \\quad \\text{når } n \\ge 10"} />
      <p><b>Ett ledd i O-uttrykk:</b> {rt("$n^2 + O(n) = O(n^2)$. Likheten gjelder bare én vei.")}</p>

      <h3>Forenkling</h3>
      <LessonTable label="Uttrykk og forenklet uttrykk" columns={["Uttrykk", "Forenklet"]} rows={[
        ["$42$", "$\\Theta(1)$"],
        ["$2n + 5$", "$\\Theta(n)$"],
        ["$4n^2 + 100n$", "$\\Theta(n^2)$"],
        ["$n^k + n^{k-1}$", "$\\Theta(n^k)$"],
        ["$2^n + n^k$", "$\\Theta(2^n)$"],
        ["$n! + 2^n$", "$\\Theta(n!)$"],
      ]} />

      <h3>Oppsummering: de formelle definisjonene</h3>
      <AsymptoticDefinitions />
      <h4>Egenskaper</h4>
      <ul className="plain">
        <li><b>Transitivitet:</b> gjelder for alle fem.</li>
        <li><b>Refleksivitet:</b> {rt("gjelder for $O$, $\\Omega$ og $\\Theta$.")}</li>
        <li><b>Symmetri:</b> {rt("gjelder bare for $\\Theta$.")}</li>
        <li><b>Transponering:</b> {rt("$f = O(g)$ hvis og bare hvis $g = \\Omega(f)$, og $f = o(g)$ hvis og bare hvis $g = \\omega(f)$.")}</li>
      </ul>
      <p>Ikke alle funksjoner kan sammenlignes.</p>
      <ExamSection ids={["e23a-9", "e26a-5", "e26a-6", "e25d-2"]} />
    </div>
  );
}

// ---------- Tema 7: Eksamensrepetisjon: hele forelesningen på én side ----------
// Repetisjonssiden. Den gjentar bevisst innhold fra temaene over, slik at alt er samlet før eksamen.
function Review() {
  return (
    <div>
      <p>Hele forelesning 1 på én side. Gå tilbake til temaene for forklaringene.</p>

      <h3>Begreper</h3>
      <LessonTable label="Begreper" rowNames columns={["Begrep", "Betydning"]} rows={[
        ["Algoritme", "Oppskrift som gir riktig svar for alt input"],
        ["Problem, instans, n", "Problemet er oppgaven. Instansen er ett konkret input. n er størrelsen på input."],
        ["$O$, $\\Omega$, $\\Theta$", "Øvre, nedre og stram grense. Θ krever at både øvre og nedre grense gjelder."],
        ["$o$, $\\omega$", "Streng grense: må gjelde for alle $c > 0$"],
        ["Beste / verste / gjennomsnitt", "Minimum, maksimum og gjennomsnitt over inndata av samme størrelse."],
        ["Løkkeinvariant", "Påstand som er sann før hver runde. Tre steg: initialisering, vedlikehold, terminering."],
        ["Induksjon", "Grunntilfelle $P(0)$, og induksjonssteg: anta $P(n-1)$, vis $P(n)$."],
      ]} />

      <h3>Formler og kjøretider</h3>
      <LessonTable label="Antall flytt og kjøretid for Insertion-Sort" rowNames columns={["Insertion-Sort", "Antall flytt", "Kjøretid"]} rows={[
        ["Beste (sortert)", "0", "$\\Theta(n)$, $T(n) = 5n - 4$"],
        ["Verste (snudd)", "$\\frac{n(n-1)}{2}$", "$\\Theta(n^2)$, $T(n) = \\frac{3n^2 + 7n - 8}{2}$"],
        ["Gjennomsnitt", "$\\frac{n(n-1)}{4}$", "$\\Theta(n^2)$"],
      ]} />
      <p className="small muted">Ω og O for alle tre tilfellene: beste Ω(n) og O(n). Verste og gjennomsnitt Ω(n²) og O(n²), med uniforme permutasjoner av ulike nøkler for gjennomsnittet. For alle inndata: Ω(n) og O(n²).</p>

      <h3>Vekst og regler</h3>
      <LessonFormula latex={GROWTH_ORDER} />
      <LessonTable label="Uttrykk og forenklet uttrykk" columns={["Uttrykk", "Forenklet"]} rows={[
        ["$2n + 5$", "$\\Theta(n)$"],
        ["$n^2 + n \\lg n$", "$\\Theta(n^2)$"],
        ["$n^k + n^{k-1}$", "$\\Theta(n^k)$"],
        ["$2^n + n^k$", "$\\Theta(2^n)$"],
        ["$n^2 + O(n)$", "$O(n^2)$"],
      ]} />
      <LessonTable label="Summer og verdiene deres" columns={["Sum", "Verdi"]} rows={[
        ["$\\sum_{i=1}^{n} i$", "$\\frac{n(n+1)}{2}$ (trekanttall)"],
        ["$\\sum_{i=1}^{n} (2i - 1)$", "$n^2$"],
        ["$\\sum_{i=0}^{n-1} 2^i$", "$2^n - 1$"],
      ]} />

      <Reminder>
        <ul>
          <li>{rt("Behold det raskeste leddet og dropp konstanter: $3n^2 + 100n + 500 = \\Theta(n^2)$.")}</li>
          <li>{rt("$n^2 + O(n) = O(n^2)$ gjelder bare én vei. Vi kan ikke skrive $O(n^2) = n^2 + O(n)$.")}</li>
          <li>{rt("Når du har bare nedre grenser (Ω), kan du ikke si noe om øvre grense.")}</li>
        </ul>
      </Reminder>

      <CommonMistake several>
        <ul>
          <li>Tro at O betyr verste tilfelle. O er en øvre grense, og den kan brukes for alle tilfellene.</li>
          <li>Bruke Θ når input er ukjent. Θ gjelder bare når øvre og nedre grense er like.</li>
          <li>Glemme −1 eller +1 i summer. Sjekk med n = 1 og n = 2.</li>
          <li>Svare med en svak grense (O) når en stram grense (Θ) er mulig.</li>
          <li>Forenkle {rt("$\\Omega(n + \\Theta(n^2) + O(n^3))$")} til {rt("$\\Omega(n^3)$")}. Riktig er {rt("$\\Omega(n^2)$")}, fordi O(n³) bare gir øvre grense.</li>
        </ul>
      </CommonMistake>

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
  { id: 6, title: "Øving 1", C: OvT11 },
  { id: 7, title: "Eksamensrepetisjon", C: Review }
];

