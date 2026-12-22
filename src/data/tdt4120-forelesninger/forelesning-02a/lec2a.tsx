// Forelesning 2a: Datastrukturer (støttestoff). Følger docs/standarder/tdt4120-pedagogisk-standard.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import * as React from "react";
import { RuntimeDerivation, VB, Why, rt } from "../shared/felles-komponenter";
import { ExamSection } from "../../../subjects/tdt4120/exams/felles-eksamen";
import { medNotasjon } from "../shared/felles-tekst";
import { StaticArr } from "../shared/felles-algoritmevisualisering";
import { DirectFig, SimDynV, SimHashV, SimListInsV, SimListV, SimQueueV, SimStackV } from "./lec2a-sim";
import { LECTURE1_THEMES } from "../forelesning-01/lec1-temaer";

// ---------- Forelesning 2a: Datastrukturer (støttestoff) ----------
// Pensumheftet 2026 (side 12): læringsmål B1–B5. Støttelitteratur: CLRS 10 (innledning, 10.1, 10.2), 11 (til 11.3.1) og 16 (s. 460–463).
// Pensumheftet sier at stoffet ikke testes direkte, utover det som dekkes av andre temaer. Likevel er B1–B5 pensum, og de undervises her.
// Lysarkene forelesn02a_kort.pdf er kilden for pseudokoden. Pseudokoden er lysarkets (pdf-sidene er kontrollert som bilder).

export const MATRIX_ROWS = [[9, 4, 17], [32, 39, 67], [1, 8, 15]];

export function MatrixLinear() {
  // Samme farge i tabellen og i boksene: rad 1 blå, rad 2 mørk oransje, rad 3 rosa.
  // Hvit tekst skal ha minst 4,5:1 mot fyllet. Derfor er oransje mørkere enn en vanlig oransje.
  const ROWCOL = ["#2563eb", "#c2410c", "#be185d"];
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
        <div style={{ overflowX: "auto" }}><table className="tab" style={{ maxWidth: 260 }} aria-label="Matrisen">
          <tbody>
            {MATRIX_ROWS.map((r, a) => (
              <tr key={a}>{r.map((v, b) => <td key={b} style={{ textAlign: "center", fontWeight: 800, color: ROWCOL[a] }}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table></div>
        <div>
          <p className="small"><b>Rad for rad (radvis):</b></p>
          <div className="ds-cells">{row.map((v, k) => box(v, rowOfRow[k], k))}</div>
          <p className="small" style={{ marginTop: 10 }}><b>Kolonne for kolonne (kolonnevis):</b></p>
          <div className="ds-cells">{col.map((v, k) => box(v, rowOfCol[k], k))}</div>
        </div>
      </div>
      <p className="small"><b style={{ color: "#2563eb" }}>Blå = rad 1</b> · <b style={{ color: "#c2410c" }}>Oransje = rad 2</b> · <b style={{ color: "#be185d" }}>Rosa = rad 3</b></p>
    </div>
  );
}

// Tema 1: Tabeller og matriser (B1)
export function D1() {
  const [i, setI] = React.useState(3);
  const A = [7, 2, 9, 4, 8, 1];
  const start = 1000, size = 4;
  return (
    <div>
      <div className="rule"><b>Hva:</b> {rt("en tabell er elementer som ligger etter hverandre i minnet. Vi kan regne ut adressen til $A[i]$ direkte.")}</div>
      <div className="rule"><b>Hvorfor:</b> {rt("da kan vi hoppe rett til et element, uten å gå gjennom de andre. Det er grunnen til at oppslag er raskt.")}</div>
      <div className="rule"><b>Input og output:</b> {rt("input er tabellen $A$ og indeksen $i$. Output er verdien $A[i]$.")}</div>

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
      <div className="rule"><b>Oppslag er Θ(1)</b> {rt("fordi adressen regnes ut med én formel, uansett hvilket $i$ vi velger.")}</div>

      <h3>Matrise</h3>
      <div className="rule"><b>Hvorfor:</b> {rt("en matrise (todimensjonal tabell) lagres også i én lang tabell, enten rad for rad eller kolonne for kolonne.")}</div>
      <MatrixLinear />
      <div className="rule"><b>Radvis lagring:</b> {rt("$M[i, j]$ ligger på plass $k(i - 1) + j$, der $k$ er antall kolonner.")}</div>
      <div className="rule"><b>Kolonnevis lagring:</b> {rt("$M[i, j]$ ligger på plass $r(j - 1) + i$, der $r$ er antall rader.")}</div>
      <div className="warn"><b>Eksamenstrikset:</b> {rt("hvis oppgaven spør hvor $M[i, j]$ havner i tabellen, sjekk om den er radvis eller kolonnevis, og bruk formelen som hører til.")}</div>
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
        <span key={k} className="ln"><span className="num">{k + 1}</span>{medNotasjon(t)}</span>
      ))}
    </div>
  );
}

// Tema 2: Stakk og kø (B1)
export function D2() {
  return (
    <div>
      <h3>Stakk: sist inn, først ut (LIFO)</h3>
      <div className="rule"><b>Hva:</b> {rt("en stakk er en tabell der vi bare bruker toppen. $S.top$ er indeksen til det øverste elementet, og den er også antall elementer.")}</div>
      <div className="rule"><b>Hvorfor:</b> {rt("stakken er naturlig når det siste vi la inn skal tas ut først. DFS i forelesning 8 gjør det samme: den sist oppdagede noden besøkes først.")}</div>
      <div className="rule"><b>Input og output:</b> {rt("PUSH får stakken $S$ og elementet $x$, og legger $x$ øverst. POP tar ut det øverste og returnerer det.")}</div>
      <SimStackV />
      <div className="rule"><b>Kjøretid:</b> {rt("PUSH og POP gjør et fast antall sjekker og tilordninger, så de tar $\\Theta(1)$. Ingen elementer flyttes.")}</div>
      <div className="rule"><b>Eksempel:</b> {rt("en stakk med plass til 4 tall er full når $S.top = 4$. PUSH(S, x) gir ERROR: overflow, og ingenting legges inn.")}</div>

      <h3>Kø: først inn, først ut (FIFO)</h3>
      <div className="rule"><b>Hva:</b> {rt("ENQUEUE legger til bakerst, og DEQUEUE tar ut fremst. $Q.head$ peker på det første elementet, og $Q.tail$ på den første ledige plassen bakerst.")}</div>
      <div className="rule"><b>Hvorfor:</b> {rt("køen er naturlig når rekkefølgen skal bevares. BFS i forelesning 8 bruker en kø: nodene besøkes etter hvor langt de er fra start.")}</div>
      <div className="rule"><b>Sirkulær tabell:</b> {rt("når $Q.tail$ er på siste plass, hopper den tilbake til plass 1. Plassene som er tatt ut, kan brukes igjen.")}</div>
      <SimQueueV />
      <div className="rule"><b>Kjøretid:</b> {rt("ENQUEUE og DEQUEUE gjør et fast antall steg, så de tar $\\Theta(1)$.")}</div>
      <div className="warn"><b>Merk:</b> {rt("når $Q.head = Q.tail$, kan køen være tom eller full. Lysarkets kø har ingen egen full-sjekk. Oppgaver som spør om full kø, må si det.")}</div>
      <div className="rule"><b>Eksamenstrikset:</b> {rt("hvis oppgaven viser en tabell og spør hva ENQUEUE eller DEQUEUE gjør, følg $head$ og $tail$ steg for steg, og husk hoppet tilbake til plass 1.")}</div>
      <ExamSection ids={["e16d-4", "e22d-2", "e24a-1", "e18d-11"]} />
    </div>
  );
}

// Tema 3: Lenkede lister (B2)
export function D4() {
  return (
    <div>
      <h3>Node og peker</h3>
      <div className="rule"><b>Hva:</b> {rt("en lenket liste er noder der hver node har en nøkkel og en peker til neste node. En dobbelt lenket liste har også en peker til forrige. $\\text{NIL}$ betyr at det ikke finnes noen node.")}</div>
      <div className="rule"><b>Hvorfor:</b> {rt("innsetting og sletting endrer bare noen få pekere. Søk må gå gjennom listen fra start.")}</div>
      <div className="rule"><b>Input og output:</b> {rt("LIST-PREPEND får listen $L$ og noden $x$. LIST-INSERT får noden $x$ og noden $y$ som $x$ skal settes etter.")}</div>

      <h3>Innsetting: vi har pekeren</h3>
      <SimListInsV />
      <div className="rule"><b>Kjøretid:</b> {rt("LIST-PREPEND og LIST-INSERT endrer et fast antall pekere, så de tar $\\Theta(1)$. Forutsetningen er at vi allerede har $y$, eller at vi setter inn først.")}</div>
      <div className="warn"><b>Viktig:</b> {rt("hvis vi bare har nøkkelen $k$, og ikke pekeren til $y$, må vi søke først. Det tar $\\Theta(n)$, og da er innsettingen ikke konstant.")}</div>

      <h3>Søk og sletting</h3>
      <SimListV />
      <div className="rule"><b>Søk:</b> {rt("LIST-SEARCH følger pekerne fra $L.head$ til nøkkelen finnes eller listen er slutt. Det tar $\\Theta(n)$ i verste tilfelle.")}</div>
      <div style={{ overflowX: "auto" }}>
      <RuntimeDerivation title="LIST-SEARCH i en lenket liste" code={[["LS1", "x = L.head"], ["LS2", "while x ≠ NIL and x.key ≠ k"], ["LS3", "  x = x.next"], ["LS4", "return x"]]} cols={["Antall ganger (verste tilfelle)"]} rows={[{ line: "LS1", code: "x = L.head", counts: ["$1$"], why: "starter på første node" }, { line: "LS2", code: "while x ≠ NIL and x.key ≠ k", counts: ["$n + 1$"], why: "én test per node, pluss én test ved NIL" }, { line: "LS3", code: "x = x.next", counts: ["$n$"], why: "én gang per node" }, { line: "LS4", code: "return x", counts: ["$1$"], why: "én gang" }]} lineColors={{ "LS1": "blue", "LS2": "purple", "LS3": "teal", "LS4": "orange" }} sums={["[[blue:$1$]] + [[purple:$(n + 1)$]] + [[teal:$n$]] + [[orange:$1$]] = [[green:$2n + 3$]] steg"]} result="$\\Theta(n)$. Vi må gå gjennom listen node for node." />
      </div>
      <div className="rule"><b>Sletting:</b> {rt("LIST-DELETE(L, x) trenger noden $x$. I en dobbelt lenket liste har vi $x.prev$, så vi kan hoppe over $x$ direkte. Det er $\\Theta(1)$.")}</div>
      <div className="rule"><b>Enkelt lenket liste:</b> {rt("vi har ikke $x.prev$, så vi må søke etter forgjengeren. Det gir $\\Theta(n)$.")}</div>
      <div className="rule"><b>Eksamenstrikset:</b> {rt("har oppgaven en peker til noden, er sletting $\\Theta(1)$. Må vi finne noden først, er det $\\Theta(n)$ til.")}</div>
      <ExamSection ids={["e25a-1"]} />
    </div>
  );
}

// Tema 4: Hashtabeller (B3 og B4)
export function D5() {
  return (
    <div>
      <h3>Fra nøkkel til plass</h3>
      <div className="rule"><b>Hva:</b> {rt("en hashfunksjon $h$ regner ut en indeks av nøkkelen $k$. Indeksen $h(k)$ forteller hvilken bøtte i tabellen $k$ hører til.")}</div>
      <div className="rule"><b>Hvorfor:</b> {rt("nøklene kan være store eller ikke heltall. Med hashing trenger vi bare en tabell med $m$ plasser, ikke en plass for hver mulige nøkkel.")}</div>
      <div className="rule"><b>Input og output:</b> {rt("input er nøkkelen $k$ og tabellen $T$. Output er elementet med nøkkel $k$, eller NIL.")}</div>
      <SimHashV />
      <div className="rule"><b>Kollisjon:</b> {rt("to nøkler med samme $h$-verdi havner i samme bøtte. I figuren kolliderer 12 og 22, fordi $12 \\bmod 5 = 22 \\bmod 5 = 2$.")}</div>

      <h3>Direkte adressering: utgangspunktet</h3>
      <div className="rule"><b>Idé:</b> {rt("nøkkelen er indeksen. $T[k]$ inneholder elementet med nøkkel $k$, eller ingenting. Det gir $\\Theta(1)$, men tabellen må ha plass til alle mulige nøkler.")}</div>
      <DirectFig />
      <PseudoBlock title="DIRECT-ADDRESS-SEARCH(T, k)" lines={["return T[k]"]} />
      <PseudoBlock title="DIRECT-ADDRESS-INSERT(T, x)" lines={["T[x.key] = x"]} />
      <PseudoBlock title="DIRECT-ADDRESS-DELETE(T, x)" lines={["T[x.key] = NIL"]} />

      <h3>Divisjonsmetoden</h3>
      <div className="rule"><b>Hashfunksjon:</b> {rt("$h(k) = k \\bmod m$. Velg gjerne et primtall $m$ som ikke ligger nær en toerpotens. Er $m=2^p$, bestemmes resten bare av de $p$ laveste bitene.")}</div>

      <h3>Kjeding (chaining)</h3>
      <div className="rule"><b>Kjeding:</b> {rt("hver bøtte er en lenket liste. Søk, innsetting og sletting skjer i kjeden til bøtta nøkkelen hører til. CHAINED-HASH-INSERT bruker LIST-PREPEND, så innsetting er $\\Theta(1)$.")}</div>
      <PseudoBlock title="CHAINED-HASH-SEARCH(T, k)" lines={["return LIST-SEARCH(T[h(k)], k)"]} />
      <div className="rule"><b>Kjøretid:</b> {rt("i verste tilfelle havner alle nøkler i samme bøtte, og søket er $\\Theta(n)$. Med uniform hashing er forventet søketid $O(1 + \\alpha)$, der $\\alpha = n/m$. Det er en forventning, ikke en garanti.")}</div>
      <div className="rule"><b>Forutsetning:</b> {rt("uniform hashing: hver nøkkel er like sannsynlig i hver bøtte, uavhengig av de andre nøklene. Uten den kan alle nøklene havne i samme bøtte.")}</div>
      <div className="rule"><b>Korrekthet:</b> {rt("nøkkelen $k$ ligger i bøtta $h(k)$ hvis den finnes. Søket går gjennom hele bøtta, så vi finner den.")}</div>
      <div className="warn"><b>Eksamenstrikset:</b> {rt("en god hashfunksjon fordeler nøklene jevnt. En dårlig hashfunksjon sender mange nøkler til samme bøtte, som i e24d-3.")}</div>

      <h3>Perfekt hashing</h3>
      <div className="rule"><b>Perfekt hashing:</b> {rt("hvis nøklene er et fast sett som er kjent på forhånd, kan vi velge en hashfunksjon uten kollisjoner. Da er søk $O(1)$ også i verste tilfelle.")}</div>
      <div className="rule"><b>Huskeregel:</b> ved innsetting og sletting i et sett som endres, må tabellen bygges på nytt.</div>
      <ExamSection ids={["e24a-5", "e24d-3", "e22d-4"]} />
    </div>
  );
}

// Tema 5: Dynamiske tabeller og amortisert analyse (B5)
export function D7() {
  return (
    <div>
      <h3>Tabelldobling</h3>
      <div className="rule"><b>Hva:</b> {rt("en dynamisk tabell har en kapasitet $T.size$ og en teller $T.num$ for hvor mange elementer som er inne. Når den er full, lager vi en ny tabell med dobbel størrelse og kopierer alt over.")}</div>
      <div className="rule"><b>Hvorfor:</b> {rt("da slipper vi å sette en øvre grense på antall elementer. Prisen er at noen innsettinger er dyre.")}</div>
      <div className="rule"><b>Input og output:</b> {rt("TABLE-INSERT får tabellen $T$ og elementet $x$, og legger $x$ inn. Ingen output.")}</div>
      <SimDynV />

      <h3>Regning: 9 innsettinger</h3>
      <div style={{ overflowX: "auto" }}><table className="tab">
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
      </table></div>
      <div className="math">{rt("$1 + 2 + 3 + 1 + 5 + 1 + 1 + 1 + 9 = 24$")}</div>
      <div className="math">{rt("$\\frac{24}{9} \\approx 2{,}7$ per innsetting")}</div>
      <div className="rule"><b>Resultat:</b> {rt("for 9 innsettinger er snittet under 3 per innsetting. Den dyreste innsettingen koster 9, men den skjer bare når tabellen er full.")}</div>

      <h3>Hvorfor summene blir slik</h3>
      <div style={{ overflowX: "auto" }}><table className="tab">
        <thead><tr><th>Summe</th><th>Svar</th></tr></thead>
        <tbody>
          <tr><td>{rt("$1 + 2 + 4 + \\cdots + n/2$, med $n = 2^h$")}</td><td>{rt("$n - 1$")}</td></tr>
          <tr><td>{rt("$1 + 2 + 3 + \\cdots + n$")}</td><td>{rt("$\\frac{n(n+1)}{2}$")}</td></tr>
        </tbody>
      </table></div>
      <div className="rule"><b>Generelt:</b> {rt("ved $n$ innsettinger kopieres høyst dette antallet elementer:")}</div>
      <div className="math">{rt("$1 + 2 + 4 + \\cdots + n/2 = n - 1$")}</div>
      <div className="rule">{rt("Innsettingene koster $n$ selv, så totalt er kostnaden under $2n$, og snittet er under $2$ per innsetting.")}</div>

      <h3>Verstefall, amortisert og gjennomsnitt</h3>
      <div style={{ overflowX: "auto" }}><table className="tab">
        <thead><tr><th>Begrep</th><th>Hva tar vi snitt over?</th><th>Svar for tabelldobling</th></tr></thead>
        <tbody>
          <tr><td><b>Verstefall</b></td><td>Den dyreste enkeltoperasjonen</td><td>{rt("$\\Theta(n)$ for den innsettingen som dobler")}</td></tr>
          <tr><td><b>Amortisert</b></td><td>Snitt over en følge av operasjoner, uten sannsynlighet</td><td>{rt("$\\Theta(1)$ per innsetting")}</td></tr>
          <tr><td><b>Gjennomsnitt</b> (average-case)</td><td>Snitt over tilfeldige input</td><td>Brukes for hashing, ikke for tabelldobling</td></tr>
        </tbody>
      </table></div>
      <div className="rule"><b>Forutsetning:</b> {rt("vi setter bare inn elementer. Analysen gjelder en følge av $n$ innsettinger, ikke hver enkelt innsetting.")}</div>

      <h3>Aggregert analyse: MULTIPOP</h3>
      <PseudoBlock title="MULTIPOP(S, k)" lines={["while not STACK-EMPTY(S) and k > 0", "  POP(S)", "  k = k − 1"]} />
      <div className="rule"><b>Hvorfor:</b> {rt("én MULTIPOP kan koste $\\Theta(n)$. Men hvert element kan bare tas ut én gang etter at det er lagt inn. Med $n$ operasjoner er det høyst $n$ fjerninger totalt, altså $O(1)$ i snitt per operasjon.")}</div>
      <ExamSection ids={["e24a-6"]} />
    </div>
  );
}

// Tema 6: Øving 2a. Oppgavene er kontrollert mot løsningsforslaget lf-2a.pdf, og er ikke legges i temaene over.
export function D6() {
  return (
    <div>
      <Why>Øving 2a trener matriser, stakk, kø, lenkede lister, hashing og amortisert analyse. Oppgavene 19, 20 og 22 krever Python-kode eller er frempek, og er ikke med her.</Why>
      <ExamSection ids={["o2a-5", "o2a-6", "o2a-7", "o2a-9", "o2a-13", "o2a-14", "o2a-16", "o2a-21"]} title="Øvingsoppgaver til forelesning 2a" />
    </div>
  );
}

// Tema 7: Eksamensrepetisjon. Det viktigste fra forelesningen, på ett sted.
export function D8() {
  return (
    <div>
      <Why>Her er det viktigste fra forelesningen, på ett sted.</Why>

      <h3>Begrepene</h3>
      <div style={{ overflowX: "auto" }}><table className="tab">
        <thead><tr><th>Begrep</th><th>Betydning</th></tr></thead>
        <tbody>
          <tr><td><b className="c-blue">Tabell</b></td><td>Adressen regnes ut, så oppslag er Θ(1)</td></tr>
          <tr><td><b className="c-purple">Stakk</b></td><td>Sist inn, først ut (LIFO)</td></tr>
          <tr><td><b className="c-teal">Kø</b></td><td>Først inn, først ut (FIFO), i en sirkulær tabell</td></tr>
          <tr><td><b className="c-orange">Lenket liste</b></td><td>Noder som peker på neste (og forrige)</td></tr>
          <tr><td><b className="c-pink">Hashtabell</b></td><td>Hashfunksjon velger bøtte. Kollisjoner legges i kjeder.</td></tr>
          <tr><td><b className="c-pink">Perfekt hashing</b></td><td>Ingen kollisjoner for et fast sett nøkler, så søk er O(1) også i verste tilfelle.</td></tr>
          <tr><td><b className="c-green">Dynamisk tabell</b></td><td>Dobler størrelsen når den er full. Amortisert Θ(1) per innsetting.</td></tr>
        </tbody>
      </table></div>

      <h3>Hvilken datastruktur?</h3>
      <p className="small muted">Kjøretidene gjelder for det som er vanlig å gjøre med hver struktur. Forutsetningene står i kolonnen til høyre.</p>
      <div style={{ overflowX: "auto" }}><table className="tab">
        <thead><tr><th>Struktur</th><th>Søk etter nøkkel</th><th>Innsetting</th><th>Sletting</th><th>Forutsetning</th></tr></thead>
        <tbody>
          <tr><td>Tabell, usortert</td><td>{rt("$\\Theta(n)$")}</td><td>{rt("$\\Theta(1)$ bakerst, hvis det er plass")}</td><td>{rt("$\\Theta(1)$ hvis vi har indeksen og flytter siste element hit")}</td><td>{rt("Tilgang med indeks er $\\Theta(1)$")}</td></tr>
          <tr><td>Tabell, sortert</td><td>{rt("$\\Theta(\\lg n)$ med binærsøk")}</td><td>{rt("$\\Theta(n)$, fordi elementer må flyttes")}</td><td>{rt("$\\Theta(n)$")}</td><td>Binærsøk er forelesning 3</td></tr>
          <tr><td>Dobbelt lenket liste</td><td>{rt("$\\Theta(n)$")}</td><td>{rt("$\\Theta(1)$ først, eller etter $y$ når vi har $y$")}</td><td>{rt("$\\Theta(1)$ når vi har $x$")}</td><td>{rt("Uten søk først. Med søk etter nøkkel er det $\\Theta(n)$ til")}</td></tr>
          <tr><td>Stakk og kø</td><td>Ikke aktuelt</td><td>{rt("$\\Theta(1)$ (PUSH, ENQUEUE)")}</td><td>{rt("$\\Theta(1)$ (POP, DEQUEUE)")}</td><td>Bare toppen eller forenden er tilgjengelig</td></tr>
          <tr><td>Hashtabell med kjeding</td><td>{rt("forventet $O(1 + \\alpha)$, verste $\\Theta(n)$")}</td><td>{rt("$\\Theta(1)$ (LIST-PREPEND)")}</td><td>{rt("som søk, pluss $\\Theta(1)$ når vi har pekeren")}</td><td>Uniform hashing for forventningen</td></tr>
        </tbody>
      </table></div>

      <h3>Kjøretid å huske</h3>
      <div style={{ overflowX: "auto" }}><table className="tab">
        <thead><tr><th>Operasjon</th><th>Kjøretid</th></tr></thead>
        <tbody>
          <tr><td className="c-green"><b>Oppslag i tabell</b></td><td>{rt("$\\Theta(1)$")}</td></tr>
          <tr><td className="c-green"><b>PUSH, POP, ENQUEUE, DEQUEUE</b></td><td>{rt("$\\Theta(1)$")}</td></tr>
          <tr><td className="c-red"><b>LIST-SEARCH</b></td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td className="c-green"><b>LIST-PREPEND og LIST-INSERT</b>{rt(" (når vi har $y$)")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
          <tr><td className="c-green"><b>LIST-DELETE</b>{rt(" (når vi har $x$)")}</td><td>{rt("$\\Theta(1)$ i dobbelt lenket liste")}</td></tr>
          <tr><td className="c-purple"><b>Hash-søk</b>, forventet</td><td>{rt("$O(1 + \\alpha)$")}</td></tr>
          <tr><td className="c-red"><b>Hash-søk</b>, verste tilfelle</td><td>{rt("$\\Theta(n)$")}</td></tr>
          <tr><td className="c-orange"><b>TABLE-INSERT</b>, amortisert</td><td>{rt("$\\Theta(1)$")}</td></tr>
        </tbody>
      </table></div>

      <h3>Vanlige feil</h3>
      <ul className="plain">
        <li>Lenkede lister har ikke konstant søk. Vi må gå node for node.</li>
        <li>Innsetting etter nøkkel er ikke konstant. Vi må søke først, med mindre vi har pekeren.</li>
        <li>Amortisert Θ(1) betyr ikke at hver innsetting er Θ(1). Enkelte kan koste Θ(n).</li>
        <li>{rt("Med kjeding, uniform hashing og begrenset lastfaktor tar søk forventet $O(1)$. Perfekt hashing gir $O(1)$ i verste tilfelle for et fast sett.")}</li>
        <li>Radvis og kolonnevis lagring gir forskjellig plassering av samme matrise.</li>
      </ul>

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
      { id: 1, title: "Tabeller og matriser", C: D1 },
      { id: 2, title: "Stakk og kø", C: D2 },
      { id: 3, title: "Lenkede lister", C: D4 },
      { id: 4, title: "Hashtabeller", C: D5 },
      { id: 5, title: "Dynamiske tabeller", C: D7 },
      { id: 6, title: "Øving 2a", C: D6 },
      { id: 7, title: "Eksamensrepetisjon", C: D8 }
    ]
  }
};
