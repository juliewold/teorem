// Migrert fra TDT4120-artifacten (26-lec2a.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { ExamSection, RuntimeDerivation, VB, Why, rt } from "../shared/felles-komponenter";
import { StaticArr } from "../shared/felles-algoritmevisualisering";
import { SimDyn, SimHash, SimList, SimQueue, SimStack } from "../shared/felles-simuleringer-clrs";
import { LECTURE1_THEMES } from "../forelesning-01/lec1-temaer";

// ---------- Forelesning 2a: Datastrukturer (støttestoff) ----------
// Fem temaer, som i lysarket: tabeller, stakk og kø, lenkede lister, hashtabeller og dynamiske tabeller.
// Pensum: læringsmål B1–B5 i pensumheftet.

export const MATRIX_ROWS = [[9, 4, 17], [32, 39, 67], [1, 8, 15]];

export function MatrixLinear() {
  // Samme farge i tabellen og i boksene: rad 1 blå, rad 2 oransje, rad 3 rosa.
  const ROWCOL = ["#2563eb", "#ea6a0c", "#db2777"];
  const row = MATRIX_ROWS.flat();                                 // rad for rad
  const rowOfRow = row.map((v, k) => Math.floor(k / 3));          // rad-nummer for hver celle
  const col = [0, 1, 2].flatMap(c => MATRIX_ROWS.map(r => r[c])); // kolonne for kolonne
  const rowOfCol = col.map((v, k) => k % 3);
  const box = (v, r, k) => (
    <span key={k} className="vb" style={{ minWidth: 40, height: 40, color: "#fff", background: ROWCOL[r], borderColor: ROWCOL[r], fontWeight: 800 }}>{v}</span>
  );
  return (
    <div className="viz-wrap">
      <div className="viz-title"><b>Samme matrise, to måter å lagre den på</b></div>
      <div className="grid2" style={{ alignItems: "center" }}>
        <table className="tab" style={{ maxWidth: 260 }} aria-label="Matrisen">
          <tbody>
            {MATRIX_ROWS.map((r, a) => (
              <tr key={a}>{r.map((v, b) => <td key={b} style={{ textAlign: "center", fontWeight: 800, color: ROWCOL[a] }}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table>
        <div>
          <p className="small"><b>Rad for rad:</b></p>
          <div className="ds-cells">{row.map((v, k) => box(v, rowOfRow[k], k))}</div>
          <p className="small" style={{ marginTop: 10 }}><b>Kolonne for kolonne:</b></p>
          <div className="ds-cells">{col.map((v, k) => box(v, rowOfCol[k], k))}</div>
        </div>
      </div>
      <p className="small"><b style={{ color: "#2563eb" }}>Blå = rad 1</b> · <b style={{ color: "#ea6a0c" }}>Oransje = rad 2</b> · <b style={{ color: "#db2777" }}>Rosa = rad 3</b></p>
    </div>
  );
}

// Tema 1: Tabeller og matriser
export function D1() {
  const [i, setI] = React.useState(3);
  const A = [7, 2, 9, 4, 8, 1];
  const start = 1000, size = 4;
  return (
    <div>

      <h3>Tabell: adressen regnes ut</h3>
      <div className="viz-wrap">
        <div className="viz-head"><b className="viz-title">Hvor ligger A[i]?</b><span className="counter">i = <VB role="i">{i}</VB></span></div>
        <div className="stage-scroll">
          <StaticArr values={A} ptr={{ i: i, j: null }} sortedTo={0} />
        </div>
        <div className="slider"><label htmlFor="d1i">Velg <span className="c-blue">i</span> = <b>{i}</b></label>
          <input id="d1i" type="range" min="1" max="6" value={i} onChange={e => setI(Number(e.target.value))} /></div>
        <div className="math">{rt(`$\\text{adresse}(A[${i}]) = ${start} + (${i} - 1) \\cdot ${size} = ${start + (i - 1) * size}$`)}</div>
      </div>
      <div className="rule"><b>Oppslag er O(1)</b> {rt("fordi adressen regnes ut med én formel, uansett hvilket $i$ vi velger.")}</div>

      <h3>Matrise</h3>
      <MatrixLinear />
      <div className="rule"><b>Radvis lagring:</b> {rt("$M[i, j]$ ligger på plass $k(i - 1) + j$, der $k$ er antall kolonner.")}</div>
      <ExamSection ids={["e23d-1b"]} />
    </div>
  );
}

// Pseudokode som i forelesningsslidene: navn, linjenummer og betingelser som på lysarket.
export function PseudoBlock({ title, lines }) {
  return (
    <div className="pseudo" style={{ marginBottom: 10 }} aria-label={title}>
      <div style={{ fontWeight: 800, marginBottom: 4 }}>{title}</div>
      {lines.map((t, k) => (
        <span key={k} className="ln"><span className="num">{k + 1}</span>{t}</span>
      ))}
    </div>
  );
}

// Tema 2: Stakk og kø
export function D2() {
  return (
    <div>
      <h3>Stakk: sist inn, først ut</h3>
      <div className="rule"><b>Stakk:</b> {rt("PUSH legger et element øverst, og POP tar ut det øverste. Vi holder styr på $S.top$, som er øverste indeks.")}</div>
      <SimStack />
      <PseudoBlock title="STACK-EMPTY(S)" lines={["if S.top == 0", "  return TRUE", "else return FALSE"]} />
      <PseudoBlock title="PUSH(S, x)" lines={["if S.top == S.size", "  error \"overflow\"", "else S.top = S.top + 1", "  S[S.top] = x"]} />
      <PseudoBlock title="POP(S)" lines={["if STACK-EMPTY(S)", "  error \"underflow\"", "else S.top = S.top − 1", "  return S[S.top + 1]"]} />
      <div className="rule"><b>Kostnad:</b> {rt("PUSH og POP gjør et fast antall sjekker og tilordninger, så de tar $\\Theta(1)$.")}</div>
      <div className="rule"><b>Eksempel:</b> {rt("en stakk med plass til 7 tall er full når $S.top = 7$. PUSH(9) gir ERROR: overflow, og ingenting legges inn.")}</div>

      <h3>Kø: først inn, først ut</h3>
      <div className="rule"><b>Ringbuffer:</b> {rt("køen ligger i en tabell. Når halen (tail) er på slutten av tabellen, hopper den tilbake til plass 1. Hodet (head) peker på første element.")}</div>
      <SimQueue />
      <PseudoBlock title="ENQUEUE(Q, x)" lines={["Q[Q.tail] = x", "if Q.tail == Q.size", "  Q.tail = 1", "else Q.tail = Q.tail + 1"]} />
      <PseudoBlock title="DEQUEUE(Q)" lines={["x = Q[Q.head]", "if Q.head == Q.size", "  Q.head = 1", "else Q.head = Q.head + 1", "return x"]} />
      <div className="rule"><b>Kostnad:</b> {rt("ENQUEUE og DEQUEUE gjør et fast antall steg, så de tar $\\Theta(1)$.")}</div>
      <ExamSection ids={["e22d-2", "e24a-1", "o2a-7", "o2a-9"]} />
    </div>
  );
}

// Tema 3: Lenkede lister
export function D4() {
  return (
    <div>
      <h3>Dynamiske mengder</h3>
      <div className="rule"><b>Dynamisk mengde:</b> {rt("en samling objekter med en nøkkel. Vi kan søke, sette inn og slette. Når nøklene har en ordning, kan vi også finne $\\text{Minimum}$, $\\text{Maximum}$, $\\text{Successor}$ og $\\text{Predecessor}$.")}</div>
      <div className="rule"><b>Input og output:</b> {rt("input er en mengde $S$ og en nøkkel $k$ (eller et element $x$). Output er elementet med nøkkel $k$, eller NIL. Ved innsetting og sletting er output den endrede mengden.")}</div>
      <table className="tab">
        <thead><tr><th>Lagring</th><th>Søk</th><th>Innsetting og sletting</th><th>Minimum og successor</th></tr></thead>
        <tbody>
          <tr><td>Usortert tabell</td><td>{rt("$\\Theta(n)$")}</td><td>{rt("$\\Theta(1)$")}</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td>Sortert tabell</td><td>{rt("$\\Theta(\\lg n)$")}</td><td>{rt("$\\Theta(n)$")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
          <tr><td>Lenket liste</td><td>{rt("$\\Theta(n)$")}</td><td>{rt("$\\Theta(1)$")}</td><td>{rt("$\\Theta(n)$")}</td></tr>
        </tbody>
      </table>
      <div className="rule"><b>Huskeregel:</b> {rt("søk i sortert tabell er logaritmisk, og det tar vi i forelesning 3 med binærsøk.")}</div>

      <h3>Node og peker</h3>
      <div className="rule"><b>Node:</b> en boks med en nøkkel og en peker til neste node. <b>NIL</b> betyr slutten av listen.</div>
      <SimList />
      <PseudoBlock title="LIST-INSERT(x, y)" lines={["x.next = y.next", "x.prev = y", "if y.next ≠ NIL", "  y.next.prev = x", "y.next = x"]} />
      <RuntimeDerivation title="LIST-SEARCH i en lenket liste" code={[["LS1", "x = L.head"], ["LS2", "while x ≠ NIL and x.key ≠ k"], ["LS3", "  x = x.next"], ["LS4", "return x"]]} cols={["Antall ganger (verste tilfelle)"]} rows={[{ line: "LS1", code: "x = L.head", counts: ["$1$"], why: "starter på første node" }, { line: "LS2", code: "while x ≠ NIL and x.key ≠ k", counts: ["$n + 1$"], why: "én test per node, pluss én test ved NIL" }, { line: "LS3", code: "x = x.next", counts: ["$n$"], why: "én gang per node" }, { line: "LS4", code: "return x", counts: ["$1$"], why: "én gang" }]} lineColors={{ "LS1": "blue", "LS2": "purple", "LS3": "teal", "LS4": "orange" }} sums={["[[blue:$1$]] + [[purple:$(n + 1)$]] + [[teal:$n$]] + [[orange:$1$]] = [[green:$2n + 3$]] steg"]} result="$\Theta(n)$. Vi må gå gjennom listen node for node." />
      <div className="warn"><b>Viktig:</b> {rt("å slette en node med en peker til den er $O(1)$ bare i en dobbeltlenket liste, fordi vi har $x.prev$.")}</div>
      <ExamSection ids={["e25a-1", "o2a-13"]} />
    </div>
  );
}

// Tema 4: Hashtabeller og perfekt hashing
export function D5() {
  return (
    <div>
      <h3>Hashtabell</h3>
      <SimHash />
      <div className="rule"><b>Hashfunksjon h(k):</b> {rt("regner ut hvilken bøtte nøkkelen $k$ skal i.")}</div>
      <div className="rule"><b>Kollisjon:</b> {rt("to nøkler havner i samme bøtte. De legges i en kjede.")}</div>
      <div className="rule"><b>Dårlig hashfunksjon:</b> {rt("$h(k) = 0$ legger alle nøkler i samme bøtte, så tabellen blir en vanlig lenket liste.")}</div>

      <h3>Direkte adressering</h3>
      <div className="rule"><b>Idé:</b> {rt("nøkkelen er indeksen. $T[k]$ inneholder elementet med nøkkel $k$, eller ingenting.")}</div>
      <PseudoBlock title="DIRECT-ADDRESS-SEARCH(T, k)" lines={["return T[k]"]} />
      <PseudoBlock title="DIRECT-ADDRESS-INSERT(T, x)" lines={["T[x.key] = x"]} />
      <PseudoBlock title="DIRECT-ADDRESS-DELETE(T, x)" lines={["T[x.key] = NIL"]} />
      <div className="rule"><b>Problem:</b> {rt("hvis nøklene er store, trenger vi en veldig stor tabell. Hashing deler nøklene inn i $m$ bøtter i stedet.")}</div>

      <h3>Divisjonsmetoden</h3>
      <div className="rule"><b>Hashfunksjon:</b> {rt("$h(k) = k \\bmod m$. Velg $m$ slik at den ikke er nær en toerpotens, ellers blir bare de lave bitene brukt.")}</div>

      <h3>Kjeding (chaining)</h3>
      <div className="rule"><b>Kjeding:</b> {rt("hver bøtte er en lenket liste. Søk, innsetting og sletting skjer i kjeden til bøtta nøkkelen hører til.")}</div>
      <PseudoBlock title="CHAINED-HASH-SEARCH(T, k)" lines={["return LIST-SEARCH(T[h(k)], k)"]} />
      <PseudoBlock title="CHAINED-HASH-INSERT(T, x)" lines={["LIST-PREPEND(T[h(x.key)], x)"]} />
      <PseudoBlock title="CHAINED-HASH-DELETE(T, x)" lines={["LIST-DELETE(T[h(x.key)], x)"]} />
      <div className="rule"><b>Gjennomsnitt:</b> {rt("med uniform hashing er forventet søketid $O(1 + \\alpha)$, der $\\alpha = n/m$ er hvor fulle bøttene er i snitt. I verste tilfelle er søket $\\Theta(n)$.")}</div>
      <div className="rule"><b>Forutsetning:</b> {rt("uniform hashing: hver nøkkel er like sannsynlig i hver bøtte, uavhengig av de andre. Uten den kan alle nøklene havne i samme bøtte.")}</div>
      <div className="rule"><b>Korrekthet:</b> {rt("nøkkelen $k$ ligger i bøtta $h(k)$ hvis den finnes. Søket går gjennom hele bøtta, så vi finner den.")}</div>

      <h3>Perfekt hashing</h3>
      <div className="rule"><b>Perfekt hashing</b> {rt("gir ingen kollisjoner for et fast sett nøkler, med $O(1)$ søk i verste tilfelle. Det brukes når nøklene er statiske.")}</div>
      <div className="rule"><b>Huskeregel:</b> ved innsetting og sletting må tabellen bygges på nytt.</div>
      <ExamSection ids={["e24a-5", "e24d-3", "e22d-4", "o2a-14", "o2a-16"]} />
    </div>
  );
}

// Tema 5: Dynamiske tabeller
export function D7() {
  return (
    <div>
      <h3>Summer du må kunne</h3>
      <table className="tab">
        <thead><tr><th>Summe</th><th>Svar</th></tr></thead>
        <tbody>
          <tr><td>{rt("$1 + 2 + 3 + \\cdots + n$")}</td><td>{rt("$\\frac{n(n+1)}{2}$")}</td></tr>
          <tr><td>{rt("$1 + 2 + 4 + \\cdots + n$")}</td><td>{rt("$2n - 1$")}</td></tr>
        </tbody>
      </table>

      <h3>Tabelldobling</h3>
      <div className="rule"><b>Idé:</b> {rt("når tabellen er full, lager vi en ny tabell med dobbel størrelse, og kopierer alt over.")}</div>
      <SimDyn />

      <h3>Regning: 9 innsettinger</h3>
      <table className="tab">
        <thead><tr><th>Innsetting nr.</th><th>Kostnad</th><th>Hva skjer?</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>1</td><td>første plass</td></tr>
          <tr><td>2</td><td>2</td><td>full: kopier 1, sett inn 1</td></tr>
          <tr><td>3</td><td>3</td><td>full: kopier 2, sett inn 1</td></tr>
          <tr><td>4</td><td>1</td><td>ledig plass</td></tr>
          <tr><td>5</td><td>5</td><td>full: kopier 4, sett inn 1</td></tr>
          <tr><td>6–8</td><td>1 hver</td><td>ledig plass</td></tr>
          <tr><td>9</td><td>9</td><td>full: kopier 8, sett inn 1</td></tr>
        </tbody>
      </table>
      <div className="math">{rt("$1 + 2 + 3 + 1 + 5 + 1 + 1 + 1 + 9 = 24$")}</div>
      <div className="math">{rt("$\\frac{24}{9} \\approx 2{,}7$ per innsetting")}</div>
      <div className="rule"><b>Resultat:</b> {rt("gjennomsnittet per innsetting er konstant, så innsetting er $O(1)$ amortisert.")}</div>
      <div className="rule"><b>Forutsetning:</b> {rt("vi setter bare inn elementer. Analysen gjelder en følge av $n$ innsettinger, ikke hver enkelt innsetting.")}</div>
      <div className="rule"><b>Amortisert eller gjennomsnitt?</b> {rt("Amortisert er snitt over operasjonene i en følge, uten sannsynlighet. Gjennomsnitt (average-case) er snitt over tilfeldige input. Ikke forveksle dem.")}</div>
      <PseudoBlock title="MULTIPOP(S, k)" lines={["while not STACK-EMPTY(S) and k > 0", "  POP(S)", "  k = k − 1"]} />
      <div className="rule"><b>Aggregert analyse (Multipop):</b> {rt("hvert element kan bare fjernes én gang etter at det er lagt inn. Med $n$ operasjoner er det høyst $n$ fjerninger totalt, altså $O(1)$ i snitt per operasjon.")}</div>
      <ExamSection ids={["e24a-6", "o2a-21"]} />
    </div>
  );
}

// Øving 2a: oppgavene som er relevante for pensum og eksamen. Løsningsforslag: lf-2a.pdf.
export function D6() {
  return (
    <div>
      <Why>Øvingen trener stakk, kø, lenkede lister, hashing og amortisert analyse. Oppgavene med Python-kode (19 og 20) og grafoppgaven (22) er utenfor pensum, og er ikke med her.</Why>
      <ExamSection ids={["o2a-7", "o2a-9", "o2a-13", "o2a-14", "o2a-16", "o2a-21"]} />
    </div>
  );
}

// Eksamensrepetisjon: det viktigste fra forelesningen, på ett sted.
export function D8() {
  return (
    <div>
      <Why>Her er det viktigste fra forelesningen, på ett sted.</Why>

      <h3>Begrepene</h3>
      <table className="tab">
        <thead><tr><th>Begrep</th><th>Betydning</th></tr></thead>
        <tbody>
          <tr><td><b className="c-blue">Tabell</b></td><td>Adressen regnes ut, så oppslag er O(1)</td></tr>
          <tr><td><b className="c-purple">Stakk</b></td><td>Sist inn, først ut (LIFO)</td></tr>
          <tr><td><b className="c-teal">Kø</b></td><td>Først inn, først ut (FIFO), i en sirkulær tabell</td></tr>
          <tr><td><b className="c-orange">Lenket liste</b></td><td>Noder som peker på neste (og forrige)</td></tr>
          <tr><td><b className="c-pink">Hashtabell</b></td><td>Hashfunksjon velger bøtte. Kollisjoner legges i kjeder.</td></tr>
          <tr><td><b className="c-green">Dynamisk tabell</b></td><td>Dobler størrelsen når den er full</td></tr>
        </tbody>
      </table>

      <h3>Kjøretid å huske</h3>
      <table className="tab">
        <thead><tr><th>Operasjon</th><th>Kjøretid</th></tr></thead>
        <tbody>
          <tr><td className="c-green"><b>Oppslag i tabell</b></td><td>{rt("$\\Theta(1)$")}</td></tr>
          <tr><td className="c-green"><b>PUSH, POP, ENQUEUE, DEQUEUE</b></td><td>{rt("$O(1)$")}</td></tr>
          <tr><td className="c-red"><b>LIST-SEARCH</b></td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td className="c-green"><b>LIST-PREPEND og LIST-DELETE</b> (når vi har pekeren)</td><td>{rt("$O(1)$")}</td></tr>
          <tr><td className="c-purple"><b>Hash-søk</b>, forventet</td><td>{rt("$O(1 + \\alpha)$")}</td></tr>
          <tr><td className="c-red"><b>Hash-søk</b>, verste tilfelle</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td className="c-orange"><b>TABLE-INSERT</b>, amortisert</td><td>{rt("$O(1)$")}</td></tr>
        </tbody>
      </table>

      <h3>Styrker og svakheter</h3>
      <table className="tab">
        <thead><tr><th>Struktur</th><th>Styrke</th><th>Svakhet</th></tr></thead>
        <tbody>
          <tr><td>Tabell</td><td>{rt("$\\Theta(1)$ oppslag med indeks")}</td><td>Fast størrelse</td></tr>
          <tr><td>Stakk og kø</td><td>{rt("$O(1)$ for PUSH, POP, ENQUEUE og DEQUEUE")}</td><td>Bare én ende er tilgjengelig</td></tr>
          <tr><td>Lenket liste</td><td>Dynamisk størrelse, $O(1)$ innsetting først</td><td>{rt("$\\Theta(n)$ søk, og ingen tilgang med indeks")}</td></tr>
          <tr><td>Hashtabell</td><td>{rt("forventet $O(1)$ søk")}</td><td>{rt("verste tilfelle $\\Theta(n)$, og krever god hashfunksjon")}</td></tr>
          <tr><td>Dynamisk tabell</td><td>Ingen fast størrelse, amortisert $O(1)$ innsetting</td><td>{rt("enkelte innsettinger koster $\\Theta(n)$")}</td></tr>
        </tbody>
      </table>

      <h3>Vanlige feil</h3>
      <ul className="plain">
        <li>Lenkede lister har ikke konstant oppslag. Vi må gå node for node.</li>
        <li>Amortisert O(1) betyr ikke at hver innsetting er O(1). Enkelte kan koste O(n).</li>
        <li>Hashing gir O(1) i forventet tid. Bare perfekt hashing gir garantert O(1).</li>
      </ul>

      <h3>Du må kunne gjøre dette selv</h3>
      <ul className="plain">
        <li>Regne ut adressen til {rt("$A[i]$")} i en tabell.</li>
        <li>Følge PUSH, POP, ENQUEUE og DEQUEUE steg for steg.</li>
        <li>Regne ut {rt("$h(k)$")} for en gitt hashfunksjon.</li>
        <li>Regne ut kostnaden for {rt("$n$")} innsettinger i en dynamisk tabell.</li>
      </ul>
    </div>
  );
}

export const LECTURES_BLOCK_26 = {
  "1": { no: "1", title: "Algoritmer og kompleksitet", themes: LECTURE1_THEMES },
  "2a": {
    no: "2a", title: "Datastrukturer (støttestoff)", themes: [
      { id: 1, title: "Tabeller og matriser", C: function T2a1() { return (<div><div className="rule"><div><b>Støttestoff, ikke direkte eksamenspensum.</b></div><div><b>Må forstå:</b> {rt("tabeller, matriser, stakk, kø, lenkede lister og hashtabeller (B1–B3), og ideen bak tabelldobling (B5).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("detaljene i implementasjonene, og perfekt hashing (B4) utover at det finnes.")}</div></div><D1 /></div>); } },
      { id: 2, title: "Stakk og kø", C: D2 },
      { id: 3, title: "Lenkede lister", C: D4 },
      { id: 4, title: "Hashtabeller", C: D5 },
      { id: 5, title: "Dynamiske tabeller", C: D7 },
      { id: 6, title: "Øving 2a", C: D6 },
      { id: 7, title: "Eksamensrepetisjon", C: D8 }
    ]
  }
};

