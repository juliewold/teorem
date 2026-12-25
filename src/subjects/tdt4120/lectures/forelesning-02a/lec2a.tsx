// Forelesning 2a: Datastrukturer (støttestoff). Følger docs/standarder/tdt4120-pedagogisk-standard.md.
import { useState } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonFormula } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { CHAINED_HASH_CODE } from "../../bibliotek/algoritmer/chained-hash/pseudokode";
import { ChainedHashSimulation } from "../../bibliotek/algoritmer/chained-hash/Simulering";
import { DirectAddressTable } from "../../bibliotek/algoritmer/direct-address/Figur";
import { DIRECT_ADDRESS_CODE } from "../../bibliotek/algoritmer/direct-address/pseudokode";
import { ListDeleteSimulation } from "../../bibliotek/algoritmer/list-delete/Simulering";
import { ListInsertSimulation } from "../../bibliotek/algoritmer/list-insert/Simulering";
import { MULTIPOP_CODE } from "../../bibliotek/algoritmer/multipop/pseudokode";
import { QueueSimulation } from "../../bibliotek/algoritmer/queue/Simulering";
import { StackSimulation } from "../../bibliotek/algoritmer/stack/Simulering";
import { TableInsertSimulation } from "../../bibliotek/algoritmer/table-insert/Simulering";
import { ExamSection } from "../../exams/felles-eksamen";
import { LECTURE1_THEMES } from "../forelesning-01/lec1-temaer";
import { StaticArr, VizLegend } from "../shared/felles-algoritmevisualisering";
import { PseudoBlock, VB, colorPseudo } from "../shared/felles-komponenter";

// ---------- Forelesning 2a: Datastrukturer (støttestoff) ----------
// Pensumheftet 2026 (side 12): læringsmål B1–B5. Støttelitteratur: CLRS 10 (innledning, 10.1, 10.2), 11 (til 11.3.1) og 16 (s. 460–463).
// Pensumheftet sier at stoffet ikke testes direkte, utover det som dekkes av andre temaer. Likevel er B1–B5 pensum, og de undervises her.
// Lysarkene forelesn02a_kort.pdf er kilden for pseudokoden. Pseudokoden er lysarkets (pdf-sidene er kontrollert som bilder).

const MATRIX_ROWS = [[9, 4, 17], [32, 39, 67], [1, 8, 15]];
// Samme farge i matrisen og i boksene: rad 1 blå, rad 2 mørk oransje, rad 3 rosa.
// Hvit tekst skal ha minst 4,5:1 mot fyllet. Derfor er oransje mørkere enn en vanlig oransje.
const ROW_COLOURS = ["#2563eb", "#c2410c", "#be185d"];

function MatrixCells({ cells }: { cells: readonly { value: number; row: number }[] }) {
  return cells.map(({ value, row }) => (
    <span key={value} className="vb" style={{ minWidth: 40, height: 40, color: "#fff", background: ROW_COLOURS[row], borderColor: ROW_COLOURS[row], fontWeight: 600 }}>{value}</span>
  ));
}

function MatrixLinear() {
  const byRow = MATRIX_ROWS.flatMap((values, row) => values.map(value => ({ value, row })));
  const byColumn = [0, 1, 2].flatMap(column => MATRIX_ROWS.map((values, row) => ({ value: values[column], row })));
  return (
    <div className="viz-wrap">
      <div className="viz-title"><b>Samme matrise, to måter å lagre den på</b></div>
      <div className="grid2" style={{ alignItems: "center" }}>
        <div role="img" aria-label="Matrisen. Rad 1: 9, 4, 17. Rad 2: 32, 39, 67. Rad 3: 1, 8, 15." style={{ display: "grid", gridTemplateColumns: "repeat(3, max-content)", gap: 6 }}>
          <MatrixCells cells={byRow} />
        </div>
        <div>
          <p className="small"><b>Rad for rad (radvis):</b></p>
          <div className="ds-cells"><MatrixCells cells={byRow} /></div>
          <p className="small" style={{ marginTop: 10 }}><b>Kolonne for kolonne (kolonnevis):</b></p>
          <div className="ds-cells"><MatrixCells cells={byColumn} /></div>
        </div>
      </div>
      <VizLegend items={ROW_COLOURS.map((colour, row) => [colour, `Rad ${row + 1}`])} />
    </div>
  );
}

// Pseudokoden fra fagbiblioteket, med hver prosedyre for seg.
function Procedures({ code }: { code: readonly CodeLine[] }) {
  const starts = code.flatMap((line, i) => (line.hdr ? [i] : []));
  return starts.map((start, k) => <PseudoBlock key={start} title={code[start].t} lines={code.slice(start + 1, starts[k + 1]).map(line => line.t)} />);
}

// Tema 1: Tabeller og matriser (B1)
function ArraysAndMatrices() {
  const [i, setI] = useState(3);
  const A = [7, 2, 9, 4, 8, 1];
  const start = 1000, size = 4;
  return (
    <div>
      <p><b>Hva:</b> {rt("En tabell er elementer som ligger etter hverandre i minnet. Vi kan regne ut adressen til $A[i]$ direkte.")}</p>
      <p><b>Hvorfor:</b> Da kan vi hoppe rett til et element, uten å gå gjennom de andre. Det er grunnen til at oppslag er raskt.</p>
      <p><b>Input og output:</b> {rt("Input er tabellen $A$ og indeksen $i$. Output er verdien $A[i]$.")}</p>

      <h3>Tabell: adressen regnes ut</h3>
      <div className="viz-wrap">
        <div className="viz-head"><b className="viz-title">Hvor ligger A[i]?</b><span className="counter">i = <VB role="i">{i}</VB></span></div>
        <div className="stage-scroll">
          <StaticArr values={A} ptr={{ i: i, j: null }} sortedTo={0} />
        </div>
        <div className="slider"><label htmlFor="d1i">Velg <span className="c-blue">i</span> = <b>{i}</b></label>
          <input id="d1i" type="range" min="1" max="6" value={i} onChange={e => setI(Number(e.target.value))} /></div>
        <div className="math">{rt(`$\\text{adresse}(A[${i}]) = ${start} + (${i} - 1) \\cdot ${size} = ${start + (i - 1) * size}$`)}</div>
        <p className="small muted">Eksempel: startadresse 1000, og hvert tall tar 4 byte.</p>
      </div>
      <p><b>Oppslag er {rt("$\\Theta(1)$")}</b> {rt("fordi adressen regnes ut med én formel, uansett hvilket $i$ vi velger.")}</p>

      <h3>Matrise</h3>
      <p>En matrise (todimensjonal tabell) lagres også i én lang tabell, enten rad for rad eller kolonne for kolonne.</p>
      <MatrixLinear />
      <p><b>Radvis lagring:</b> {rt("$M[i, j]$ ligger på plass $k(i - 1) + j$, der $k$ er antall kolonner.")}</p>
      <p><b>Kolonnevis lagring:</b> {rt("$M[i, j]$ ligger på plass $r(j - 1) + i$, der $r$ er antall rader.")}</p>
      <p><b>På eksamen:</b> {rt("Hvis oppgaven spør hvor $M[i, j]$ havner i tabellen, sjekk om den er radvis eller kolonnevis, og bruk formelen som hører til.")}</p>
      <ExamSection ids={["e23d-1b"]} />
    </div>
  );
}

// Tema 2: Stakk og kø (B1)
function StackAndQueue() {
  return (
    <div>
      <h3>Stakk: sist inn, først ut (LIFO)</h3>
      <p><b>Hva:</b> {rt("En stakk er en tabell der vi bare bruker toppen. $S.top$ er indeksen til det øverste elementet, og den er også antall elementer.")}</p>
      <p><b>Hvorfor:</b> Stakken er naturlig når det siste vi la inn skal tas ut først. DFS i forelesning 8 gjør det samme: den sist oppdagede noden besøkes først.</p>
      <p><b>Input og output:</b> {rt("PUSH får stakken $S$ og elementet $x$, og legger $x$ øverst. POP tar ut det øverste og returnerer det.")}</p>
      <StackSimulation />
      <p><b>Kjøretid:</b> {rt("PUSH og POP gjør et fast antall sjekker og tilordninger, så de tar $\\Theta(1)$. Ingen elementer flyttes.")}</p>
      <p><b>Eksempel:</b> {rt("En stakk med plass til 4 tall er full når $S.top = 4$. PUSH(S, x) gir ERROR: overflow, og ingenting legges inn.")}</p>

      <h3>Kø: først inn, først ut (FIFO)</h3>
      <p><b>Hva:</b> {rt("ENQUEUE legger til bakerst, og DEQUEUE tar ut fremst. $Q.head$ peker på det første elementet, og $Q.tail$ på den første ledige plassen bakerst.")}</p>
      <p><b>Hvorfor:</b> Køen er naturlig når rekkefølgen skal bevares. BFS i forelesning 8 bruker en kø: nodene besøkes etter hvor langt de er fra start.</p>
      <p><b>Sirkulær tabell:</b> {rt("Når $Q.tail$ er på siste plass, hopper den tilbake til plass 1. Plassene som er tatt ut, kan brukes igjen.")}</p>
      <QueueSimulation />
      <p><b>Kjøretid:</b> {rt("ENQUEUE og DEQUEUE gjør et fast antall steg, så de tar $\\Theta(1)$.")}</p>
      <p><b>Tom eller full:</b> {rt("Når $Q.head = Q.tail$, kan køen være tom eller full. Lysarkets kø har ingen egen full-sjekk. Oppgaver som spør om full kø, må si det.")}</p>
      <p><b>På eksamen:</b> {rt("Hvis oppgaven viser en tabell og spør hva ENQUEUE eller DEQUEUE gjør, følg $head$ og $tail$ steg for steg, og husk hoppet tilbake til plass 1.")}</p>
      <ExamSection ids={["e16d-4", "e22d-2", "e24a-1", "e18d-11"]} />
    </div>
  );
}

// Tema 3: Lenkede lister (B2)
function LinkedLists() {
  return (
    <div>
      <h3>Node og peker</h3>
      <p><b>Hva:</b> {rt("En lenket liste er noder der hver node har en nøkkel og en peker til neste node. En dobbelt lenket liste har også en peker til forrige. $\\text{NIL}$ betyr at det ikke finnes noen node.")}</p>
      <p><b>Hvorfor:</b> Innsetting og sletting endrer bare noen få pekere. Søk må gå gjennom listen fra start.</p>
      <p><b>Input og output:</b> {rt("LIST-PREPEND får listen $L$ og noden $x$. LIST-INSERT får noden $x$ og noden $y$ som $x$ skal settes etter.")}</p>

      <h3>Innsetting: vi har pekeren</h3>
      <ListInsertSimulation />
      <p><b>Kjøretid:</b> {rt("LIST-PREPEND og LIST-INSERT endrer et fast antall pekere, så de tar $\\Theta(1)$. Forutsetningen er at vi allerede har $y$, eller at vi setter inn først.")}</p>
      <CommonMistake>{"Tro at innsetting alltid er konstant. Hvis vi bare har nøkkelen $k$, og ikke pekeren til $y$, må vi søke først. Det tar $\\Theta(n)$."}</CommonMistake>

      <h3>Søk og sletting</h3>
      <ListDeleteSimulation />
      <p><b>Søk:</b> {rt("LIST-SEARCH følger pekerne fra $L.head$ til nøkkelen finnes eller listen er slutt. Det tar $\\Theta(n)$ i verste tilfelle.")}</p>
      <h4>Slik finner du kjøretiden til LIST-SEARCH</h4>
      <LessonTable label="Hvor mange ganger hver linje i LIST-SEARCH kjøres i verste tilfelle" columns={["Linje", "Kode", "Antall ganger (verste tilfelle)", "Hvorfor"]} rows={[
        ["LS1", <code>{colorPseudo("x = L.head")}</code>, "$1$", "starter på første node"],
        ["LS2", <code>{colorPseudo("while x ≠ NIL and x.key ≠ k")}</code>, "$n + 1$", "én test per node, pluss én test ved NIL"],
        ["LS3", <code>{colorPseudo("  x = x.next")}</code>, "$n$", "én gang per node"],
        ["LS4", <code>{colorPseudo("return x")}</code>, "$1$", "én gang"],
      ]} />
      <LessonCalculation lines={[
        { result: "$1 + (n + 1) + n + 1$", reason: "legg sammen linjene" },
        { result: "$= 2n + 3$", reason: "samle leddene" },
        { result: "$= \\Theta(n)$", reason: "vi må gå gjennom listen node for node" },
      ]} />
      <p><b>Sletting:</b> {rt("LIST-DELETE(L, x) trenger noden $x$. I en dobbelt lenket liste har vi $x.prev$, så vi kan hoppe over $x$ direkte. Det er $\\Theta(1)$.")}</p>
      <p><b>Enkelt lenket liste:</b> {rt("Vi har ikke $x.prev$, så vi må søke etter forgjengeren. Det gir $\\Theta(n)$.")}</p>
      <p><b>På eksamen:</b> {rt("Har oppgaven en peker til noden, er sletting $\\Theta(1)$. Må vi finne noden først, er det $\\Theta(n)$ til.")}</p>
      <ExamSection ids={["e25a-1"]} />
    </div>
  );
}

// Tema 4: Hashtabeller (B3 og B4)
function HashTables() {
  return (
    <div>
      <h3>Fra nøkkel til plass</h3>
      <p><b>Hva:</b> {rt("En hashfunksjon $h$ regner ut en indeks av nøkkelen $k$. Indeksen $h(k)$ forteller hvilken bøtte i tabellen $k$ hører til.")}</p>
      <p><b>Hvorfor:</b> {rt("Nøklene kan være store eller ikke heltall. Med hashing trenger vi bare en tabell med $m$ plasser, ikke en plass for hver mulige nøkkel.")}</p>
      <p><b>Input og output:</b> {rt("Input er nøkkelen $k$ og tabellen $T$. Output er elementet med nøkkel $k$, eller NIL.")}</p>
      <ChainedHashSimulation />
      <p><b>Kollisjon:</b> {rt("To nøkler med samme $h$-verdi havner i samme bøtte. I figuren kolliderer 12 og 22, fordi $12 \\bmod 5 = 22 \\bmod 5 = 2$.")}</p>

      <h3>Direkte adressering: utgangspunktet</h3>
      <p><b>Idé:</b> {rt("Nøkkelen er indeksen. $T[k]$ inneholder elementet med nøkkel $k$, eller ingenting. Det gir $\\Theta(1)$, men tabellen må ha plass til alle mulige nøkler.")}</p>
      <DirectAddressTable />
      <Procedures code={DIRECT_ADDRESS_CODE} />

      <h3>Divisjonsmetoden</h3>
      <LessonFormula latex="h(k) = k \bmod m" caption="Velg gjerne et primtall $m$ som ikke ligger nær en toerpotens. Er $m = 2^p$, bestemmes resten bare av de $p$ laveste bitene." />

      <h3>Kjeding (chaining)</h3>
      <p><b>Kjeding:</b> {rt("Hver bøtte er en lenket liste. Søk, innsetting og sletting skjer i kjeden til bøtta nøkkelen hører til. CHAINED-HASH-INSERT bruker LIST-PREPEND, så innsetting er $\\Theta(1)$.")}</p>
      <Procedures code={CHAINED_HASH_CODE.slice(0, 2)} />
      <p><b>Kjøretid:</b> {rt("I verste tilfelle havner alle nøkler i samme bøtte, og søket er $\\Theta(n)$. Med uniform hashing er forventet søketid $O(1 + \\alpha)$, der $\\alpha = n/m$. Det er en forventning, ikke en garanti.")}</p>
      <p><b>Forutsetning:</b> Uniform hashing: hver nøkkel er like sannsynlig i hver bøtte, uavhengig av de andre nøklene. Uten den kan alle nøklene havne i samme bøtte.</p>
      <p><b>Korrekthet:</b> {rt("Nøkkelen $k$ ligger i bøtta $h(k)$ hvis den finnes. Søket går gjennom hele bøtta, så vi finner den.")}</p>
      <p><b>På eksamen:</b> En god hashfunksjon fordeler nøklene jevnt. En dårlig hashfunksjon sender mange nøkler til samme bøtte, som i oppgaven fra desember 2024 under.</p>

      <h3>Perfekt hashing</h3>
      <p>{rt("Hvis nøklene er et fast sett som er kjent på forhånd, kan vi velge en hashfunksjon uten kollisjoner. Da er søk $O(1)$ også i verste tilfelle.")}</p>
      <Reminder>Ved innsetting og sletting i et sett som endres, må tabellen bygges på nytt.</Reminder>
      <ExamSection ids={["e24a-5", "e24d-3", "e22d-4"]} />
    </div>
  );
}

// Tema 5: Dynamiske tabeller og amortisert analyse (B5)
function DynamicTables() {
  return (
    <div>
      <h3>Tabelldobling</h3>
      <p><b>Hva:</b> {rt("En dynamisk tabell har en kapasitet $T.size$ og en teller $T.num$ for hvor mange elementer som er inne. Når den er full, lager vi en ny tabell med dobbel størrelse og kopierer alt over.")}</p>
      <p><b>Hvorfor:</b> Da slipper vi å sette en øvre grense på antall elementer. Prisen er at noen innsettinger er dyre.</p>
      <p><b>Input og output:</b> {rt("TABLE-INSERT får tabellen $T$ og elementet $x$, og legger $x$ inn. Ingen output.")}</p>
      <TableInsertSimulation />

      <h3>Regning: 9 innsettinger</h3>
      <LessonTable label="Kostnaden for hver av de 9 innsettingene" columns={["Innsetting nr.", "Kostnad", "Hva skjer?"]} rows={[
        ["1", "1", "første plass"],
        ["2", "2", "full: kopier 1, sett inn 1"],
        ["3", "3", "full: kopier 2, sett inn 1"],
        ["4", "1", "ledig plass"],
        ["5", "5", "full: kopier 4, sett inn 1"],
        ["6–8", "1 hver", "ledig plass"],
        ["9", "9", "full: kopier 8, sett inn 1"],
      ]} />
      <LessonCalculation lines={[
        { result: "$1 + 2 + 3 + 1 + 5 + 1 + 1 + 1 + 9 = 24$", reason: "legg sammen kostnadene" },
        { result: "$\\frac{24}{9} \\approx 2{,}7$", reason: "del på antall innsettinger" },
      ]} />
      <p><b>Resultat:</b> For 9 innsettinger er snittet under 3 per innsetting. Den dyreste innsettingen koster 9, men den skjer bare når tabellen er full.</p>

      <h3>Hvorfor summene blir slik</h3>
      <LessonTable label="Summer og svarene deres" columns={["Sum", "Svar"]} rows={[
        ["$1 + 2 + 4 + \\cdots + n/2$, med $n = 2^h$", "$n - 1$"],
        ["$1 + 2 + 3 + \\cdots + n$", "$\\frac{n(n+1)}{2}$"],
      ]} />
      <p><b>{rt("Når $n$ er en toerpotens:")}</b> {rt("Tabellen blir full ved størrelsene $1, 2, 4, \\ldots, n/2$. Antall kopierte elementer er da:")}</p>
      <LessonFormula latex="1 + 2 + 4 + \cdots + n/2 = n - 1" />
      <p>{rt("Innsettingene koster $n$ selv. Totalt er kostnaden $2n - 1$, og snittet er under $2$ per innsetting.")}</p>
      <p><b>{rt("For alle $n$:")}</b> {rt("Den siste kopieringen flytter færre enn $n$ elementer, og de tidligere kopieringene flytter til sammen færre enn den siste. Derfor kopierer vi under $2n$ elementer.")}</p>
      <LessonFormula latex="\underbrace{n}_{\text{innsettinger}} + \underbrace{\text{under } 2n}_{\text{kopieringer}} < 3n" caption="Snittet er under $3$ per innsetting, altså amortisert $\Theta(1)$. Med $n = 9$ kopierer vi $1 + 2 + 4 + 8 = 15$ elementer, og kostnaden er $9 + 15 = 24$." />

      <h3>Verstefall, amortisert og gjennomsnitt</h3>
      <LessonTable label="Forskjellen på verstefall, amortisert og gjennomsnitt" rowNames columns={["Begrep", "Hva tar vi snitt over?", "Svar for tabelldobling"]} rows={[
        ["Verstefall", "Den dyreste enkeltoperasjonen", "$\\Theta(n)$ for den innsettingen som dobler"],
        ["Amortisert", "Snitt over en følge av operasjoner, uten sannsynlighet", "$\\Theta(1)$ per innsetting"],
        ["Gjennomsnitt (average-case)", "Snitt over tilfeldige input", "Brukes for hashing, ikke for tabelldobling"],
      ]} />
      <p><b>Forutsetning:</b> {rt("Vi setter bare inn elementer. Analysen gjelder en følge av $n$ innsettinger, ikke hver enkelt innsetting.")}</p>

      <h3>Aggregert analyse: MULTIPOP</h3>
      <Procedures code={MULTIPOP_CODE} />
      <p>{rt("Én MULTIPOP kan koste $\\Theta(n)$. Men hvert element kan bare tas ut én gang etter at det er lagt inn. Med $n$ operasjoner er det høyst $n$ fjerninger totalt, altså $O(1)$ i snitt per operasjon.")}</p>
      <ExamSection ids={["e24a-6"]} />
    </div>
  );
}

// Tema 6: Øving 2a. Oppgavene er kontrollert mot løsningsforslaget lf-2a.pdf, og legges ikke i temaene over.
function Exercise2a() {
  return (
    <div>
      <p>Øving 2a trener matriser, stakk, kø, lenkede lister, hashing og amortisert analyse. Oppgavene 19, 20 og 22 krever Python-kode eller er frempek, og er ikke med her.</p>
      <ExamSection ids={["o2a-5", "o2a-6", "o2a-7", "o2a-9", "o2a-13", "o2a-14", "o2a-16", "o2a-21"]} title="Øving 2a" />
    </div>
  );
}

// Tema 7: Eksamensrepetisjon. Det viktigste fra forelesningen, på ett sted.
function Review() {
  return (
    <div>
      <p>Her er det viktigste fra forelesningen, på ett sted.</p>

      <h3>Begrepene</h3>
      <LessonTable label="Begreper" rowNames columns={["Begrep", "Betydning"]} rows={[
        ["Tabell", "Adressen regnes ut, så oppslag er $\\Theta(1)$"],
        ["Stakk", "Sist inn, først ut (LIFO)"],
        ["Kø", "Først inn, først ut (FIFO), i en sirkulær tabell"],
        ["Lenket liste", "Noder som peker på neste (og forrige)"],
        ["Hashtabell", "Hashfunksjon velger bøtte. Kollisjoner legges i kjeder."],
        ["Perfekt hashing", "Ingen kollisjoner for et fast sett nøkler, så søk er $O(1)$ også i verste tilfelle."],
        ["Dynamisk tabell", "Dobler størrelsen når den er full. Amortisert $\\Theta(1)$ per innsetting."],
      ]} />

      <h3>Hvilken datastruktur?</h3>
      <p className="small muted">Kjøretidene gjelder for det som er vanlig å gjøre med hver struktur. Forutsetningene står i kolonnen til høyre.</p>
      <LessonTable label="Kjøretid for søk, innsetting og sletting i hver datastruktur" rowNames columns={["Struktur", "Søk etter nøkkel", "Innsetting", "Sletting", "Forutsetning"]} rows={[
        ["Tabell, usortert", "$\\Theta(n)$", "$\\Theta(1)$ bakerst, hvis det er plass", "$\\Theta(1)$ hvis vi har indeksen og flytter siste element hit", "Tilgang med indeks er $\\Theta(1)$"],
        ["Tabell, sortert", "$\\Theta(\\lg n)$ med binærsøk", "$\\Theta(n)$, fordi elementer må flyttes", "$\\Theta(n)$", "Binærsøk er forelesning 3"],
        ["Dobbelt lenket liste", "$\\Theta(n)$", "$\\Theta(1)$ først, eller etter $y$ når vi har $y$", "$\\Theta(1)$ når vi har $x$", "Uten søk først. Med søk etter nøkkel er det $\\Theta(n)$ til"],
        ["Stakk og kø", "Ikke aktuelt", "$\\Theta(1)$ (PUSH, ENQUEUE)", "$\\Theta(1)$ (POP, DEQUEUE)", "Bare toppen eller forenden er tilgjengelig"],
        ["Hashtabell med kjeding", "forventet $O(1 + \\alpha)$, verste $\\Theta(n)$", "$\\Theta(1)$ (LIST-PREPEND)", "som søk, pluss $\\Theta(1)$ når vi har pekeren", "Uniform hashing for forventningen"],
      ]} />

      <h3>Kjøretid å huske</h3>
      <LessonTable label="Kjøretid for hver operasjon" rowNames columns={["Operasjon", "Kjøretid"]} rows={[
        ["Oppslag i tabell", "$\\Theta(1)$"],
        ["PUSH, POP, ENQUEUE, DEQUEUE", "$\\Theta(1)$"],
        ["LIST-SEARCH", "$\\Theta(n)$"],
        ["LIST-PREPEND og LIST-INSERT (når vi har $y$)", "$\\Theta(1)$"],
        ["LIST-DELETE (når vi har $x$)", "$\\Theta(1)$ i dobbelt lenket liste"],
        ["Hash-søk, forventet", "$O(1 + \\alpha)$"],
        ["Hash-søk, verste tilfelle", "$\\Theta(n)$"],
        ["TABLE-INSERT, amortisert", "$\\Theta(1)$"],
      ]} />

      <CommonMistake several>
        <ul>
          <li>Tro at lenkede lister har konstant søk. Vi må gå node for node.</li>
          <li>Tro at innsetting etter nøkkel er konstant. Vi må søke først, med mindre vi har pekeren.</li>
          <li>{rt("Tro at amortisert $\\Theta(1)$ betyr at hver innsetting er $\\Theta(1)$. Enkelte kan koste $\\Theta(n)$.")}</li>
          <li>{rt("Blande kjeding og perfekt hashing. Med kjeding, uniform hashing og begrenset lastfaktor tar søk forventet $O(1)$. Perfekt hashing gir $O(1)$ i verste tilfelle for et fast sett.")}</li>
          <li>Blande radvis og kolonnevis lagring. De gir forskjellig plassering av samme matrise.</li>
        </ul>
      </CommonMistake>

      <h3>Du må kunne gjøre dette selv</h3>
      <ul className="plain">
        <li>Regne ut adressen til {rt("$A[i]$")} i en tabell, og plassen til {rt("$M[i, j]$")} i en radvis lagret matrise.</li>
        <li>Følge PUSH, POP, ENQUEUE og DEQUEUE steg for steg, også når head eller tail hopper tilbake.</li>
        <li>Følge LIST-INSERT og LIST-DELETE, og si hvilke pekere som endres.</li>
        <li>Regne ut {rt("$h(k)$")} for en gitt hashfunksjon, og finne kollisjoner.</li>
        <li>Regne ut kostnaden for {rt("$n$")} innsettinger i en dynamisk tabell, og si hva som er amortisert.</li>
      </ul>
    </div>
  );
}

export const LECTURES_BLOCK_26 = {
  "1": { no: "1", title: "Algoritmer og kompleksitet (ordinært eksamenspensum)", themes: LECTURE1_THEMES },
  "2a": {
    no: "2a", title: "Datastrukturer (støttestoff)", themes: [
      { id: 1, title: "Tabeller og matriser", C: ArraysAndMatrices },
      { id: 2, title: "Stakk og kø", C: StackAndQueue },
      { id: 3, title: "Lenkede lister", C: LinkedLists },
      { id: 4, title: "Hashtabeller", C: HashTables },
      { id: 5, title: "Dynamiske tabeller", C: DynamicTables },
      { id: 6, title: "Øving 2a", C: Exercise2a },
      { id: 7, title: "Eksamensrepetisjon", C: Review }
    ]
  }
};
