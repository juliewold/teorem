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
      <div className="rule"><b>Tabell per rad:</b> hver rad er en egen tabell med en peker til den. Radene kan da ha ulik lengde, og det kalles en jagged array.</div>
      <ExamSection ids={["e23d-1b"]} />
    </div>
  );
}

// Tema 2: Stakk og kø
export function D2() {
  return (
    <div>
      <h3>Stakk: sist inn, først ut</h3>
      <SimStack />
      <RuntimeDerivation title="PUSH og POP på en stakk" code={[["PU1", "S.top = S.top + 1"], ["PU2", "S[S.top] = x"], ["PO1", "if STACK-EMPTY(S)"], ["PO3", "else S.top = S.top − 1"], ["PO4", "return S[S.top + 1]"]]} cols={["Antall ganger"]} rows={[{ line: "PU1", code: "S.top = S.top + 1", counts: ["$1$"], why: "én tilordning" }, { line: "PU2", code: "S[S.top] = x", counts: ["$1$"], why: "én tilordning" }, { line: "PO1", code: "if STACK-EMPTY(S)", counts: ["$1$"], why: "én sjekk" }, { line: "PO3", code: "else S.top = S.top − 1", counts: ["$1$"], why: "én tilordning" }, { line: "PO4", code: "return S[S.top + 1]", counts: ["$1$"], why: "én henting" }]} lineColors={{ "PU1": "blue", "PU2": "purple", "PO1": "teal", "PO3": "orange", "PO4": "pink" }} sums={["PUSH: [[blue:$1$]] + [[purple:$1$]] = [[green:$2$]] steg", "POP: [[teal:$1$]] + [[orange:$1$]] + [[pink:$1$]] = [[green:$3$]] steg"]} result="$O(1)$. Ingen løkke, så hver operasjon tar et fast antall steg." />

      <div className="rule"><b>Feil:</b> PUSH på en full stakk gir «overflow». POP på en tom stakk gir «underflow».</div>
      <div className="rule"><b>Eksempel:</b> {rt("en stakk med plass til $7$ tall er full når $S.top = 7$. PUSH(9) gir ERROR: overflow, og ingenting legges inn. Dette vises ikke i simuleringen over.")}</div>

      <h3>Kø: først inn, først ut</h3>
      <SimQueue />
      <RuntimeDerivation title="ENQUEUE i en kø" code={[["EN1", "Q[Q.tail] = x"], ["EN2", "if Q.tail == Q.length"], ["EN3", "  Q.tail = 1"], ["EN4", "else Q.tail = Q.tail + 1"]]} cols={["Antall ganger"]} rows={[{ line: "EN1", code: "Q[Q.tail] = x", counts: ["$1$"], why: "én tilordning" }, { line: "EN2", code: "if Q.tail == Q.length", counts: ["$1$"], why: "én sjekk" }, { line: "EN3", code: "Q.tail = 1", counts: ["0 eller 1"], why: "bare når tail står på siste plass" }, { line: "EN4", code: "else Q.tail = Q.tail + 1", counts: ["0 eller 1"], why: "det motsatte av EN3" }]} lineColors={{ "EN1": "blue", "EN2": "purple", "EN3": "orange", "EN4": "teal" }} sums={["Høyst [[blue:$1$]] + [[purple:$1$]] + [[orange:$1$]] = [[green:$3$]] steg"]} result="$O(1)$. DEQUEUE er også $O(1)$." />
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
      <div className="rule"><b>Søk:</b> {rt("med jevn fordeling er søk $O(1)$ i gjennomsnitt. I verste tilfelle, når alle nøkler er i samme bøtte, er det $\\Theta(n)$.")}</div>
      <div className="rule"><b>Dårlig hashfunksjon:</b> {rt("$h(k) = 0$ legger alle nøkler i samme bøtte.")}</div>

      <h3>Direkte adressering</h3>
      <div className="rule"><b>Idé:</b> {rt("nøkkelen er indeksen. $T[k]$ inneholder elementet med nøkkel $k$, eller ingenting.")}</div>
      <div className="rule"><b>Problem:</b> {rt("hvis nøklene er store, trenger vi en veldig stor tabell. Hashing deler nøklene inn i $m$ bøtter i stedet.")}</div>

      <h3>Hashfunksjoner</h3>
      <div className="rule"><b>Divisjonsmetoden:</b> {rt("$h(k) = k \\bmod m$.")}</div>
      <div className="rule"><b>Multiplikasjonsmetoden:</b> {rt("$h(k) = \\lfloor m \\cdot (kA \\bmod 1) \\rfloor$, der $0 < A < 1$ er et valgt tall.")}</div>
      <div className="rule"><b>Strenger:</b> {rt("tegnene gjøres om til tall, og vi regner $\\sum_{i=1}^{n} A[i] \\cdot p^{i-1} \\bmod m$. Dette er et eksempel fra forelesningen, ikke en pensumalgoritme.")}</div>

      <h3>Kjeding og gjennomsnitt</h3>
      <div className="rule"><b>Kjeding:</b> {rt("hver bøtte er en lenket liste. Søk, innsetting og sletting i kjeden fungerer som i en lenket liste.")}</div>
      <div className="rule"><b>Uniform hashing:</b> {rt("hver nøkkel er like sannsynlig i hver bøtte. Da er forventet søketid $O(1 + \\alpha)$, der $\\alpha = n/m$ er hvor fulle bøttene er i snitt.")}</div>

      <h3>Perfekt hashing</h3>
      <div className="rule"><b>Perfekt hashing</b> {rt("gir ingen kollisjoner for et fast sett nøkler, med $O(1)$ søk i verste tilfelle.")}</div>
      <ol className="plain">
        <li>{rt("Hash nøklene inn i $n$ bøtter.")}</li>
        <li>{rt("Hver bøtte med $n_i$ nøkler får en egen tabell med $n_i^2$ plasser.")}</li>
        <li>{rt("Prøv tilfeldige hashfunksjoner til det ikke er noen kollisjoner. Sjansen for kollisjon er under $\\frac{1}{2}$, så det tar sjelden lang tid.")}</li>
      </ol>
      <div className="rule"><b>Huskeregel:</b> nøklene må være faste. Ved innsetting og sletting må tabellen bygges på nytt.</div>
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
      <div className="rule"><b>Amortisert eller gjennomsnitt?</b> {rt("Amortisert er snitt over operasjonene i en følge, uten sannsynlighet. Gjennomsnitt (average-case) er snitt over tilfeldige input. Ikke forveksle dem.")}</div>
      <div className="rule"><b>Aggregert analyse (Multipop):</b> {rt("hvert element kan bare fjernes én gang etter at det er lagt inn. Med $n$ operasjoner er det høyst $n$ fjerninger totalt, altså $O(1)$ i snitt per operasjon.")}</div>
      <ExamSection ids={["e24a-6", "o2a-21"]} />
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
          <tr><td className="c-green"><b>LIST-INSERT og LIST-DELETE</b> (når vi har pekeren)</td><td>{rt("$O(1)$")}</td></tr>
          <tr><td className="c-purple"><b>Hash-søk</b>, forventet</td><td>{rt("$O(1 + \\alpha)$")}</td></tr>
          <tr><td className="c-red"><b>Hash-søk</b>, verste tilfelle</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td className="c-orange"><b>TABLE-INSERT</b>, amortisert</td><td>{rt("$O(1)$")}</td></tr>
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
      { id: 6, title: "Eksamensrepetisjon", C: D8 }
    ]
  }
};

