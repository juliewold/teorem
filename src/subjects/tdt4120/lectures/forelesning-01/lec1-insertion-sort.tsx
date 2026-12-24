// Forelesning 1, tema 4: Insertion-Sort. Fakta, kjøring og simulering hentes fra fagbiblioteket.
import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { rt } from "../../../../components/lesson/teachingText";
import { INSERTION_SORT_FACTS } from "../../bibliotek/algoritmer/insertion-sort/fakta";
import { runInsertionSort } from "../../bibliotek/algoritmer/insertion-sort/kjoring";
import { InsertionSortSimulation } from "../../bibliotek/algoritmer/insertion-sort/Simulering";
import { ExamSection } from "../../exams/felles-eksamen";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { TemaPlan, colorPseudo } from "../shared/felles-komponenter";

// Symbolene har samme farge som i simuleringen. Oransje og grønn er blandet litt med tekstfargen, så teksten er lesbar på lys bakgrunn.
const SYMBOL_COLOURS = {
  sorted: "color-mix(in srgb, var(--green) 90%, var(--fg))",
  i: "var(--blue)",
  j: "color-mix(in srgb, var(--orange) 70%, var(--fg))",
  key: "var(--purple)",
};
function Sym({ role, children = role }: { role: keyof typeof SYMBOL_COLOURS; children?: ReactNode }) {
  return <b style={{ color: SYMBOL_COLOURS[role] }}>{children}</b>;
}

// Kortversjonen av Insertion-Sort: bare flytt og innsettinger, med antall flytt og while-tester så langt.
// Etter et flytt står verdien to steder i tabellen, fordi plassen den kom fra ikke er skrevet over ennå.
function kortSteg(start: readonly number[]) {
  return runInsertionSort(start).flatMap(({ action, cells, active, inserted, sorted, moves, whileTests }) => {
    const tekst = action === "start" ? "Start"
      : action === "shift" ? "Flytt " + cells[active! - 1]
      : action === "insert-key" ? "Kort " + cells[inserted! - 1] + " står på riktig plass" : null;
    return tekst === null ? [] : [{ arr: cells.map(v => v ?? cells[active! - 1]), flytt: moves, sjekk: whileTests, sorted, tekst }];
  });
}

// Rad med elementer: svarte kvadratiske bokser, og én grønn ramme rundt den sorterte delen.
function ArrRow({ values, sortedTo = 0 }: { values: readonly ReactNode[]; sortedTo?: number }) {
  const cell: CSSProperties = { width: 40, height: 40, boxSizing: "border-box", border: "2px solid var(--fg)", borderRadius: 8, background: "var(--surface)", color: "var(--fg)", fontWeight: 600, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" };
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", margin: "8px 0" }}>
      <div style={{ display: "flex", gap: 12, border: sortedTo > 0 ? "3px solid var(--green)" : "3px solid transparent", borderRadius: 14, padding: "6px 8px" }}>
        {values.slice(0, sortedTo).map((v, k) => <div key={"s" + k} style={cell}>{v}</div>)}
      </div>
      {values.slice(sortedTo).map((v, k) => <div key={"u" + k} style={cell}>{v}</div>)}
    </div>
  );
}

function KortVisning({ start, label, svar }: { start: readonly number[]; label: string; svar: string }) {
  const startKey = start.join(",");
  // start er en innlinjert liste fra forelderen og får ny identitet ved hver render. Nøkkelen er innholdet, og det styrer når stegene beregnes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const steps = useMemo(() => kortSteg(start), [startKey]);
  const [k, setK] = useState(0);
  const s = steps[k];
  return (
    <div className="viz-wrap">
      <div className="viz-head">
        <b className="viz-title">{label}</b>
        <span className="counter">Steg {k}/{steps.length - 1}</span>
      </div>
      <ArrRow values={s.arr} sortedTo={s.sorted} />
      <ReservertHoyde steg={steps} st={s} vis={x => (
        <div style={{ padding: "6px 10px", borderRadius: 10, ...GUL_BOKS, boxSizing: "border-box" }}>
          <div style={{ fontWeight: 600 }}>{x.tekst}</div>
          <div style={{ marginTop: 2 }}>Flytt: {x.flytt} &nbsp; While-tester: {x.sjekk}</div>
          {steps.indexOf(x) === steps.length - 1 && <div style={{ marginTop: 2 }}><b>Kjøretid:</b> {svar}</div>}
        </div>
      )} />
      <div className="row">
        <button onClick={() => setK(Math.max(0, k - 1))} disabled={k === 0}>◀ Forrige</button>
        <button onClick={() => setK(0)}>Start på nytt</button>
        <button onClick={() => setK(Math.min(steps.length - 1, k + 1))} disabled={k >= steps.length - 1}>Neste ▶</button>
      </div>
    </div>
  );
}

// Figur for verste tilfelle: de n/3 største først, og de må forbi den midterste tredelen (CLRS 3.1, figur 3.1).
function N3Figur() {
  const box: CSSProperties = { flex: 1, border: "2px solid var(--line)", padding: "12px 0", textAlign: "center", background: "var(--surface)", fontWeight: 600 };
  return (
    <div className="viz-wrap" style={{ padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, marginBottom: 6 }}>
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
        <span style={{ flex: 1, textAlign: "center", fontWeight: 600 }}>må forbi disse</span>
        <span style={{ flex: 1 }} />
      </div>
      <p className="small" style={{ marginTop: 8 }}>{rt("Hvert av de $n/3$ største må flyttes minst $n/3$ plasser: $\\frac{n}{3} \\cdot \\frac{n}{3} = \\Omega(n^2)$.")}</p>
    </div>
  );
}
function Notation() {
  return (
    <>
      <h3>Les pseudokoden</h3>
      <p className="small muted">Pseudokoden er den samme som i lysarkene. Innrykk viser blokkene.</p>
      <LessonTable label="Symbolene i pseudokoden" rowNames columns={["Symbol", "Betyr"]} rows={[
        [<Sym role="sorted">A[1 : i − 1]</Sym>, "plassene 1 til i − 1, altså den sorterte delen"],
        [<Sym role="i" />, "plassen til kortet vi tar nå"],
        [<Sym role="j" />, "går mot venstre, og sjekker kortene i den sorterte delen"],
        [<Sym role="key" />, "kortet som løftes ut og settes inn"],
      ]} />
      <ul className="plain small">
        <li>Innrykk viser blokkene. Det finnes ingen <b>end</b>.</li>
        <li>Et prosedyrekall kopierer parameterverdiene. For en tabell eller et objekt kopieres pekeren, så prosedyren kan endre innholdet som kalleren ser. Å tilordne en ny peker til den lokale parameteren endrer bare den lokale variabelen.</li>
        <li>{rt("Tabeller starter på indeks 1. $A[i : j]$ tar med begge ender, og er tom hvis $i > j$.")}</li>
        <li>{rt("Løkketelleren lever videre etter løkka: etter «for i = 2 to n» er $i = n + 1$.")}</li>
        <li>{rt("«and» kortslutter: $A[j]$ leses bare hvis $j > 0$, så $A[0]$ aldri leses.")}</li>
      </ul>
    </>
  );
}

const CASES = [
  { name: "Beste: sortert", values: [1, 2, 3, 4, 5, 6] },
  { name: "Verste: snudd", values: [6, 5, 4, 3, 2, 1] },
  { name: "Gjennomsnitt: tilfeldig", values: [3, 1, 5, 2, 6, 4] },
];

// Samme størrelse n, men ulik rekkefølge gir ulikt arbeid.
function Cases() {
  return (
    <>
      <h3>Beste, verste og gjennomsnitt</h3>
      <div className="grid2">
        {CASES.map(({ name, values }) => {
          const { comparisons, whileTests, moves } = runInsertionSort(values).at(-1)!;
          return (
            <div key={name}>
              <b>{name}</b>
              <ArrRow values={values} />
              <p className="small">Sammenligninger A[j] &gt; key <b>{comparisons}</b> · While-tester <b>{whileTests}</b> · Flytt <b>{moves}</b></p>
            </div>
          );
        })}
      </div>
      <p className="small">Sammenligningene teller bare når j &gt; 0. While-testene teller også testen som stopper når j = 0, og da leses ikke A[j]. I verste tilfelle blir derfor while-testene flere enn sammenligningene.</p>
      <LessonTable label="Antall flytt og kjøretid i hvert tilfelle" rowNames columns={["Tilfelle", "Antall flytt", "Kjøretid"]} rows={[
        ["Beste", "0", "$\\Theta(n)$"],
        ["Verste", "$\\frac{n(n-1)}{2}$", "$\\Theta(n^2)$"],
        ["Gjennomsnitt", "$\\frac{n(n-1)}{4}$", "$\\Theta(n^2)$"],
      ]} />
      <p className="small">{rt("Beste og verste: $\\min$ og $\\max$ av $T(I)$ over alle input $I$ av størrelse $n$. Gjennomsnitt: $E[T(I)]$ over en gitt fordeling av input.")}</p>
      <Reminder>O og Ω kan settes på alle tre tilfellene. Beste og verste tilfelle er minimum og maksimum over inndata av en gitt størrelse. Gjennomsnittet krever en sannsynlighetsfordeling over disse inndataene.</Reminder>
      <p><b>Vanligvis bruker vi worst-case.</b> Den gir en garanti: algoritmen blir aldri verre enn dette. Average-case krever en antagelse om hvordan input er fordelt.</p>
    </>
  );
}

const LINES: [code: string, best: string, worst: string, why: string][] = [
  ["for i = 2 to n", "$n$", "$n$", "i = 2, 3, …, n, pluss én gang til når løkken stopper"],
  ["key = A[i]", "$n - 1$", "$n - 1$", "én gang for hvert kort"],
  ["j = i − 1", "$n - 1$", "$n - 1$", "én gang for hvert kort"],
  ["while j > 0 and A[j] > key", "$n - 1$", "$\\frac{n(n+1)}{2} - 1$", "beste: én while-test per kort. Verste: én per flytt, pluss én til som stopper løkka (9 for n = 4)"],
  ["A[j + 1] = A[j]", "$0$", "$\\frac{n(n-1)}{2}$", "beste: ingen flytt. Verste: kort nr. i flyttes i − 1 ganger"],
  ["j = j − 1", "$0$", "$\\frac{n(n-1)}{2}$", "én gang per flytt"],
  ["A[j + 1] = key", "$n - 1$", "$n - 1$", "én gang per kort"],
];

function Runtime() {
  return (
    <>
      <h3>Tell arbeidet linje for linje</h3>
      <LessonTable label="Hvor mange ganger hver linje kjøres" columns={["Linje", "Kode", "Beste (sortert)", "Verste (snudd)", "Hvorfor"]}
        rows={LINES.map(([code, best, worst, why], k) => [k + 1, <code>{colorPseudo(code)}</code>, best, worst, why])} />
      <p>Så legger vi sammen linjene, tar det største leddet og dropper resten.</p>
      <h4>Beste tilfelle</h4>
      <LessonCalculation lines={[
        { result: "$n + (n - 1) + (n - 1) + (n - 1) + (n - 1)$", reason: "Linje 1, 2, 3, 4 og 7. Linje 5 og 6 kjøres ikke." },
        { result: "$5n - 4$", reason: "Største ledd: $n$." },
        { result: "$\\Theta(n)$", reason: "Svaret." },
      ]} />
      <h4>Verste tilfelle</h4>
      <LessonCalculation lines={[
        { result: "$n + (n - 1) + (n - 1) + (\\frac{n(n+1)}{2} - 1) + \\frac{n(n-1)}{2} + \\frac{n(n-1)}{2} + (n - 1)$", reason: "Linje 1 til 7, i rekkefølge." },
        { result: "$\\frac{3n^2 + 7n - 8}{2}$", reason: "Største ledd: $n^2$." },
        { result: "$\\Theta(n^2)$", reason: "Svaret." },
      ]} />
    </>
  );
}

export function Tema4() {
  return (
    <div>
      <TemaPlan hva="se hvordan Insertion-Sort arbeider, og hvor mange steg det tar." />
      <Notation />
      <h3>Simulering</h3>
      <InsertionSortSimulation />
      <Reminder><Sym role="i" /> peker på kortet du tar. <Sym role="j" /> går mot venstre. Når <Sym role="j" /> stopper, settes <Sym role="key" /> inn rett til høyre for <Sym role="j" />.</Reminder>
      <h3>Verste tilfelle: snudd</h3>
      <KortVisning start={[4, 3, 2, 1]} label="Verste: helt snudd" svar="Flytt 6 og 9 while-tester, altså Θ(n²)." />
      <Cases />
      <h3>Hvorfor er verste tilfelle Ω(n²)?</h3>
      <N3Figur />
      <Runtime />
      <h3>Egenskaper (Z2 og Z5)</h3>
      <ul className="plain">
        <li><b>Krav:</b> {rt(INSERTION_SORT_FACTS.requirements[0])}</li>
        {INSERTION_SORT_FACTS.properties.map(({ label, text }) => (
          <li key={label}><b>{label}:</b> {rt(text)}{label === "Svakhet" && " Se forelesning 3."}</li>
        ))}
      </ul>
      <ExamSection ids={["e25a-5", "e23d-1a", "e24a-4", "e25d-4", "e26a-2"]} />
    </div>
  );
}
