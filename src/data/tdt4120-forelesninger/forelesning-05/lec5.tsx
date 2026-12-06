// @ts-nocheck
// Forelesning 5: Rotfestede trestrukturer (ordinært eksamenspensum). Standarden: docs/tdt4120-pedagogisk-standard.md.
// Pensum: Innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 (rotfestede trær), kap. 12 (binære søketrær).
// Læringsmål E1–E6 (pensumheftet s. 7), med Z1–Z10 som gjelder alle forelesninger.
//
// Oppbygging per tema: først problemet, så ideen og begrepene den trenger, så figuren eller simuleringen,
// så kjøretiden. Utregninger og bevis står i sammenleggbare bokser. Ingen tema tvinges inn i en punktliste.
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { SimBSTInsert, SimBSTSearch, SimBuildHeap, SimHeapsort, SimHeight, SimMaxHeapify, SimPriorityQueue } from "./lec5-simuleringer";
import { SimInorder, SimTreeSucc } from "./lec5-gjennomgang-sim";
import { TreeConcepts, PointerRepresentation, FirstChildNextSibling } from "./lec5-trebegreper";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";

// Et begrep som defineres før det brukes.
function Begrep({ navn, children }) {
  return <p style={{ margin: "10px 0" }}><b>{navn}:</b> {rt(children)}</p>;
}

// Et avsnitt i brødteksten, med matematikk i $...$.
function P({ children }) {
  return <p style={{ margin: "8px 0", lineHeight: 1.6 }}>{rt(children)}</p>;
}

// Kallet før simuleringen: hva algoritmen tar inn, hva den returnerer, og hva den endrer.
function Kall({ kall, input, retur, endrer }) {
  return (
    <div style={{ margin: "10px 0 4px", lineHeight: 1.6 }}>
      <p style={{ margin: "4px 0" }}><b>Kall:</b> {rt(kall)}. <b>Returnerer:</b> {rt(retur)}.</p>
      <p style={{ margin: "4px 0" }}><b>Input:</b> {rt(input)} <b>Endrer:</b> {rt(endrer)}</p>
    </div>
  );
}

// Kjøretider i én tabell. Første kolonne er fet. Cellene kan ha $...$.
function Tabell({ head, rows }) {
  return (
    <div style={{ overflowX: "auto", maxWidth: "100%", margin: "12px 0" }}>
      <table className="tab" style={{ maxWidth: 680 }}>
        <thead><tr>{head.map((h, k) => <th key={k}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{j === 0 ? <b>{rt(c)}</b> : rt(c)}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export const LECTURE5 = {
  no: "5", title: "Rotfestede trestrukturer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Trær", C: function T5t1() {
        return (
          <div>
            <P>Mange data har en hierarkisk form: en oppdeling av et problem i delproblemer, eller mapper inni mapper. Et <b>rotfast tre</b> viser dette: én øverste node, og under den flere noder, der hver node igjen kan ha noder under seg.</P>
            <P>Figurene under viser de vanligste begrepene. Lær dem én gang nå, for de brukes i alle temaene som kommer.</P>
            <TreeConcepts />
            <Begrep navn="Binærtre" children="et tre der hver node har høyst to barn: et venstre og et høyre. Deltrærne under venstre og høyre barn er også binærtrær." />
            <Begrep navn="Komplett binærtre" children="alle nivåene er fulle, bortsett fra det nederste, som er fylt fra venstre. Et slikt tre med $n$ noder har høyde $\lfloor \lg n \rfloor$, altså $\Theta(\lg n)$." />

            <h3>Hvordan lagrer vi et tre?</h3>
            <P>Vi må kunne følge fra en node til barna. Den vanligste løsningen er at hver node har en <b>peker</b> til hvert barn og til forelderen. En peker er adressen til en annen node. <b>NIL</b> betyr at pekeren ikke peker på noe, for eksempel når noden mangler venstre barn.</P>
            <PointerRepresentation />
            <P>Et binærtre trenger to barnepekere per node. Har en node mange barn, blir det fort mange pekere, og da kan vi bruke <b>første barn</b> og <b>neste søsken</b> i stedet. Da har hver node to pekere uansett hvor mange barn den har.</P>
            <FirstChildNextSibling />
            <p className="small" style={{ margin: "4px 0" }}>Første barn og neste søsken står bare i lysarkene, og er ikke i læreboka. Det er ikke nødvendig for å løse oppgavene i emnet, men det er bra å kjenne til.</p>
          </div>
        );
      }
    },
    {
      id: 2, title: "Binære søketrær", C: function T5t2() {
        return (
          <div>
            <P>Problemet er å finne én nøkkel i et stort sett uten å lese alle nøklene. Et binært søketre løser det ved å ordne nøklene i treet. Eksempelet i denne delen bruker nøklene ⟨5, 3, 8, 1, 4⟩, satt inn i den rekkefølgen.</P>
            <Begrep navn="Binært søketre-egenskap" children="for hver node $x$ gjelder det at alle nøklene i venstre deltre er høyst $x$.key, og alle nøklene i høyre deltre er minst $x$.key. Egenskapen gjelder for alle deltrær, ikke bare barna." />
            <P>I eksempelet er 3 venstre barn av 5, fordi $3 &lt; 5$. Under 3 ligger 1 til venstre og 4 til høyre. Alle nøklene i venstre deltre av 5 er mindre enn 5, og alle nøklene i høyre deltre er større.</P>

            <h3>Søk</h3>
            <P>Vi starter i roten. Er nøkkelen vi leter etter lik nøkkelen i noden, er vi ferdige. Er den mindre, må den ligge i venstre deltre, så vi går til venstre barn. Er den større, går vi til høyre. Kommer vi til NIL, finnes ikke nøkkelen. Hvert steg går ett nivå ned.</P>
            <Kall
              kall="ITERATIVE-TREE-SEARCH(x, k)"
              retur="en peker til noden med nøkkel $k$, eller NIL hvis $k$ ikke finnes"
              input="roten $x$ og nøkkelen $k$. Vi leter etter 4 (finnes) og 6 (finnes ikke)"
              endrer="ingenting"
            />
            <SimBSTSearch />
            <p className="small" style={{ margin: "4px 0" }}>TREE-SEARCH er den rekursive versjonen, og gjør det samme. ITERATIVE-TREE-SEARCH bruker en løkke i stedet, og er lettere å kjøre på en datamaskin.</p>

            <h3>Innsetting</h3>
            <P>Ny nøkkel skal settes der søket ville endt. Vi følger søkeveien til vi kommer til et NIL, og setter den nye noden der. Den blir da et blad, og ingen andre noder flytter seg.</P>
            <Kall
              kall="TREE-INSERT(T, z)"
              retur="ingenting"
              input="treet $T$ og den nye noden $z$ med nøkkelen $z$.key. Vi setter inn ⟨5, 3, 8, 1, 4⟩ i den rekkefølgen"
              endrer="$T$. Noden $z$ blir et nytt blad"
            />
            <SimBSTInsert />

            <h3>Nøklene i sortert rekkefølge</h3>
            <P>Inorder-Tree-Walk besøker venstre deltre, deretter noden selv, og til slutt høyre deltre. Ved å bruke søketre-egenskapen skriver den ut nøklene i sortert rekkefølge.</P>
            <Kall
              kall="INORDER-TREE-WALK(x)"
              retur="ingenting. Nøklene skrives ut"
              input="roten $x$. Treet er 4, 2, 1, 3, 6, 5, 7 i figuren"
              endrer="ingenting"
            />
            <SimInorder />

            <h3>Minste og neste nøkkel</h3>
            <Begrep navn="Tree-Minimum" children="gå til venstre så lenge det finnes et venstre barn. Den siste noden er minimum. Tree-Maximum er det samme, men til høyre." />
            <Begrep navn="Tree-Successor" children="den neste nøkkelen i sortert rekkefølge. Har $x$ et høyre deltre, er svaret minimum i det deltreet. Ellers går vi opp til vi kommer fra et venstre barn. Tree-Predecessor er speilbildet." />
            <SimTreeSucc />

            <Tabell
              head={["Operasjon", "Kjøretid", "Merknad"]}
              rows={[
                ["Tree-Search og Iterative-Tree-Search", "$O(h)$", "Følger én vei nedover"],
                ["Tree-Minimum og Tree-Maximum", "$O(h)$", "Følger venstre eller høyre barn"],
                ["Tree-Successor og Tree-Predecessor", "$O(h)$", "Kan gå opp til roten"],
                ["Tree-Insert", "$O(h)$", "Følger én vei, og legger til et blad"],
                ["Tree-Delete", "$O(h)$", "Pensum krever ikke grundig forståelse av Transplant og Tree-Delete"],
                ["Inorder-Tree-Walk", "$\\Theta(n)$", "Besøker hver node én gang"]
              ]}
            />
            <Eks tittel={"Bevis: Inorder-Tree-Walk er Θ(n)"}>
              <P>La $T(n)$ være tiden for å kjøre INORDER-TREE-WALK på et tre med $n$ noder. Hvis $n = 0$, er tiden en konstant $c$. Ellers finnes et $k$, slik at venstre deltre har $k$ noder og høyre deltre har $n - k - 1$ noder. Den lokale arbeidstiden er en konstant $d$, så $T(n) = T(k) + T(n - k - 1) + d$.</P>
              <P>Med substitusjon ser vi at $T(n) = (c + d)n + c$ fungerer. Det gir $T(n) = \Theta(n)$.</P>
            </Eks>
            <Eks tittel={"Utregning: ITERATIVE-TREE-SEARCH er O(h), linje for linje"}>
              <RuntimeDerivation title="ITERATIVE-TREE-SEARCH(x, k)" code={[["1", "while x ≠ NIL and k ≠ x.key"], ["2", "  if k < x.key"], ["3", "    x = x.left"], ["4", "  else x = x.right"], ["5", "return x"]]} cols={["Antall ganger (verste tilfelle)"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "teal", "5": "orange" }} rows={[{ line: "1", code: "while x ≠ NIL and k ≠ x.key", counts: ["$h + 2$"], why: "én test per nivå i søkeveien, pluss én test som stopper" }, { line: "2", code: "if k < x.key", counts: ["$h + 1$"], why: "én gang per nivå" }, { line: "3", code: "x = x.left", counts: ["høyst $h + 1$"], why: "bare når søket går til venstre" }, { line: "4", code: "else x = x.right", counts: ["høyst $h + 1$"], why: "bare når søket går til høyre. For hvert nivå kjøres én av linjene 3 og 4" }, { line: "5", code: "return x", counts: ["1"], why: "kjøres én gang" }]} sums={["[[blue:$(h + 2)$]] + [[purple:$(h + 1)$]] + [[teal:$(h + 1)$]] (linje 3 og 4 til sammen) + [[orange:$1$]] = [[green:$O(h)$]]"]} result="$O(h)$. Hvert steg går ett nivå ned, og søket kan ikke gå dypere enn høyden." />
            </Eks>

            <h3>Høyde avgjør kjøretiden</h3>
            <P>Søk, innsetting og etterfølger er alle $O(h)$, der $h$ er høyden. Høyden avhenger av rekkefølgen nøklene settes inn i. Figuren har de samme fem nøklene, satt inn i to ulike rekkefølger.</P>
            <SimHeight />
            <Begrep navn="Forventet høyde (E5)" children="hvis nøklene settes inn i en tilfeldig rekkefølge, er forventet høyde $\Theta(\lg n)$. Da tar søk forventet $O(\lg n)$." />
            <Begrep navn="Garantert høyde (E6)" children="det finnes søketrær som alltid har høyde $\Theta(\lg n)$, for eksempel AVL-trær og rød-svarte trær. Vi kjenner bare resultatet, og gjennomgår ikke konstruksjonen." />
            <ExamSection ids={["e22d-8", "e24d-4", "e25a-4"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Hauger", C: function T5t3() {
        return (
          <div>
            <P>Vi vil ofte bare vite det største elementet, og vi vil hente det raskt. Et binærtre med søketre-egenskapen kan gjøre det, men det er mer arbeid enn nødvendig. En <b>maks-heap</b> er enklere, og er nok for å finne og fjerne det største.</P>
            <Begrep navn="Maks-heap" children="et komplett binærtre der hver forelder er minst like stor som sine barn. Det er bare forelder og barn som sammenlignes. Søsken sammenlignes ikke." />
            <P>En heap er ikke et søketre. I heapen <b>⟨9, 4, 7⟩</b> er 4 venstre barn av 9, og 7 høyre barn. Det er riktig for en heap, men ikke for et søketre, siden 7 er mindre enn 9 og likevel ligger til høyre for den.</P>

            <h3>Lagring i en tabell</h3>
            <P>Fordi treet er komplett, kan vi lagre det i en tabell uten pekere. Roten står på plass 1. Barna til plass $i$ står på plass $2i$ og $2i + 1$, og forelderen står på plass $\lfloor i/2 \rfloor$. Det gir en tabell der vi finner forelder og barn med regning.</P>
            <Tabell
              head={["Funksjon", "Gir", "Kjøretid"]}
              rows={[
                ["PARENT(i)", "$\\lfloor i/2 \\rfloor$", "$\\Theta(1)$"],
                ["LEFT(i)", "$2i$", "$\\Theta(1)$"],
                ["RIGHT(i)", "$2i + 1$", "$\\Theta(1)$"]
              ]}
            />
            <P>Eksempel: forelderen til plass 5 er plass 2, og barna til plass 2 er plassene 4 og 5. Samme regning gir alt vi trenger for å gå gjennom treet.</P>

            <h3>MAX-HEAPIFY: reparer én forelder</h3>
            <P>Anta at delene under $i$ allerede er heaper, men at $A[i]$ er mindre enn ett av barna. Da er ikke heapen hel. MAX-HEAPIFY flytter $A[i]$ nedover, ved å bytte med det største barnet, til den er større enn barna eller er et løv. Bytter den, må vi fortsette i den nye posisjonen.</P>
            <Kall
              kall="MAX-HEAPIFY(A, i)"
              retur="ingenting"
              input="tabellen $A$ og plassen $i$. Delene under $i$ må allerede være heaper"
              endrer="$A$. Verdien i plass $i$ flyttes nedover til riktig plass"
            />
            <SimMaxHeapify />
            <Eks tittel={"Utregning: MAX-HEAPIFY er O(lg n), linje for linje"}>
              <MSol steps={[
                { h: "Antall nivåer", goal: "$h$.", rows: [
                  { lab: "Ett kall kan flytte elementet ett nivå ned. Heapen har høyde $h$", m: "h = \\lfloor \\lg n \\rfloor" }
                ]},
                { h: "Arbeid per nivå", goal: "$T(\\text{ett kall})$.", rows: [
                  { lab: "Sammenlign elementet med to barn, og bytt én gang hvis det trengs", m: "T_{\\text{nivå}} = \\Theta(1)" }
                ]},
                { h: "Sum", goal: "$T(n)$.", rows: [
                  { lab: "Det blir høyst ett kall per nivå, så vi besøker høyst $h + 1$ nivåer", m: "T(n) = O(h + 1) = O(\\lg n)" }
                ], res: "MAX-HEAPIFY er $O(\\lg n)$ i verste tilfelle." }
              ]} />
            </Eks>
            <ExamSection ids={["e23d-1e", "e26a-15"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Build-Max-Heap og prioritetskø", C: function T5t4() {
        return (
          <div>
            <P>En tilfeldig tabell er ikke en heap. Vi kan gjøre den om med ett kall til MAX-HEAPIFY for hver forelder. Vi går fra den siste forelderen til roten. Hvert løv er allerede en heap med ett element, så vi trenger ikke gjøre noe med dem.</P>
            <h3>BUILD-MAX-HEAP</h3>
            <Kall
              kall="BUILD-MAX-HEAP(A, n)"
              retur="ingenting"
              input="tabellen $A$ med $n$ tall. Her er ⟨4, 1, 3, 14, 7⟩, med $n = 5$"
              endrer="$A$, som blir en maks-heap. Verdiene flyttes, men ingen nye legges til"
            />
            <SimBuildHeap />
            <P>Det er snublesteinen i temaet: å sette inn $n$ elementer én for én med MAX-HEAP-INSERT koster $O(n \lg n)$. BUILD-MAX-HEAP bruker $\Theta(n)$ fordi de fleste nodene er nær bunnen, og de koster lite.</P>
            <Eks tittel={"Utregning: BUILD-MAX-HEAP er Θ(n)"}>
              <P>En node har <b>høyde</b> $h$ hvis den lengste veien ned til et løv har $h$ kanter. Et løv har høyde 0. Vi trenger to fakta: en $n$-noders heap har høyde $\lfloor \lg n \rfloor$, og antall noder av høyde $h$ er høyst $\lceil n / 2^&#123;h+1&#125; \rceil$.</P>
              <P>MAX-HEAPIFY på en node av høyde $h$ bruker $O(h)$. Summen over alle nodene blir da</P>
              <TeX s={"T(n) = \\sum_{h=0}^{\\lfloor \\lg n \\rfloor} \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil O(h) = O\\!\\left(n \\sum_{h=0}^{\\infty} \\frac{h}{2^{h}}\\right) = O(n)"} />
              <P>Her bruker vi at $\lceil x \rceil \le 2x$ når $x \ge 1/2$, og at $\sum_&#123;h \ge 0&#125; h/2^h = 2$. Siden hver forelder må behandles, er $T(n) = \Omega(n)$, og derfor er BUILD-MAX-HEAP $\Theta(n)$.</P>
            </Eks>

            <h3>Prioritetskø</h3>
            <Begrep navn="Prioritetskø" children="en datastruktur som holder en mengde elementer med nøkler. Den kan sette inn et element, og hente ut elementet med størst nøkkel. Brukes for eksempel til å planlegge oppgaver med prioritet." />
            <P>En maks-heap er en prioritetskø: det største elementet står på toppen, og det er raskt å hente ut. Når vi henter ut toppen, flytter vi det siste elementet dit, og kjører MAX-HEAPIFY. Når vi setter inn, legger vi det nederst, og lar det stige opp.</P>
            <Kall
              kall="MAX-HEAP-INSERT(A, x) og MAX-HEAP-EXTRACT-MAX(A)"
              retur="Insert returnerer ingenting. Extract-Max returnerer det største elementet"
              input="heapen $A = ⟨9, 4, 7, 2, 1⟩$ med kapasitet 6. Vi setter inn 8, og henter så ut det største"
              endrer="$A$. Insert legger til $x$ nederst og lar det stige opp. Extract-Max fjerner det største og reparerer heapen"
            />
            <SimPriorityQueue />
            <Tabell
              head={["Operasjon", "Kjøretid", "Merknad"]}
              rows={[
                ["BUILD-MAX-HEAP", "$\\Theta(n)$", "Ikke det samme som $n$ innsettinger"],
                ["MAX-HEAP-MAXIMUM", "$\\Theta(1)$", "Leser $A[1]$"],
                ["MAX-HEAP-EXTRACT-MAX", "$O(\\lg n)$", "Flytter siste element til roten, og kjører MAX-HEAPIFY"],
                ["MAX-HEAP-INCREASE-KEY", "$O(\\lg n)$", "Elementet stiger opptil $\\lfloor \\lg n \\rfloor$ nivåer"],
                ["MAX-HEAP-INSERT", "$O(\\lg n)$", "Legger til nederst og kaller INCREASE-KEY"]
              ]}
            />
            <Begrep navn="Min-heap (E1)" children="samme idé speilvendt: forelderen er minst like liten som barna, og minimum står på toppen. Build-Min-Heap bruker samme løkke som Build-Max-Heap. Min-Heap-Extract-Min tar ut toppen og kjører Min-Heapify, akkurat som Extract-Max." />
            <ExamSection title="Eksamensoppgaver: heap som prioritetskø" ids={["e22d-11", "e24d-5", "e25d-1"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Heapsort", C: function T5t5() {
        return (
          <div>
            <P>Heapsort sorterer en tabell ved hjelp av en maks-heap. Første steg er å gjøre tabellen om til en heap. Deretter flytter vi det største elementet, som står på toppen, bakerst. Så gjentar vi med det som er igjen.</P>
            <Kall
              kall="HEAPSORT(A, n)"
              retur="ingenting"
              input="tabellen $A$ med $n$ tall. Her er ⟨4, 1, 3, 14, 7⟩ etter BUILD-MAX-HEAP, med $n = 5$"
              endrer="$A$, som er sortert stigende"
            />
            <SimHeapsort />
            <Eks tittel={"Korrekthet og kjøretid"}>
              <P><b>Invariant:</b> før hver runde er $A[1 : i]$ en maks-heap med de $i$ minste elementene, og $A[i + 1 : n]$ er de $n - i$ største, sortert. Etter en runde er den største av heapen bakerst i den sorterte delen. Når heapen har ett element, er hele tabellen sortert.</P>
              <P><b>Kjøretid:</b> BUILD-MAX-HEAP er $\Theta(n)$. Hver av de $n - 1$ rundene bruker MAX-HEAPIFY, som er $O(\lg n)$. Det gir $O(n \lg n)$ totalt. Verste tilfelle er $\Theta(n \lg n)$: $O(n \lg n)$ over, og $\Omega(n \lg n)$ under, for heapsort (CLRS 6.4-4).</P>
            </Eks>
            <Tabell
              head={["Egenskap", "Heapsort"]}
              rows={[
                ["Verste tilfelle", "$\\Theta(n \\lg n)$"],
                ["Med like nøkler", "$\\Theta(n)$, fordi MAX-HEAPIFY aldri bytter. Det endrer ikke verste tilfelle"],
                ["In-place", "ja. Ingen hjelpetabell, bare noen få variabler"],
                ["Stabil", "nei. Bytter kan endre rekkefølgen av like nøkler"]
              ]}
            />
            <ExamSection ids={["e23a-13"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Øving 5", C: function T5t6Oving() {
        return (
          <div>
            <P>Øvingen handler om indekser i heapen, tabellrepresentasjon, binære søketrær og Heapsort. Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.</P>
            <P>Ikke med her: oppgave 4, 5 og 18 (Python), 16 og 20 (sorteringsgrensen, forelesning 4), 17 (dynamisk programmering), 23 (øving 3) og 24–27.</P>
            <ExamSection title="Øvingsoppgaver til forelesning 5" ids={["o5-2", "o5-3", "o5-6", "o5-7", "o5-8", "o5-9", "o5-10", "o5-11", "o5-12", "o5-13", "o5-14", "o5-15", "o5-19", "o5-21", "o5-22", "o4-21"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T5t7() {
        const T = s => <TeX s={s} />;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto" }}><table className="tab" style={{ minWidth: 520 }}>
              <thead><tr><th>Algoritme</th><th>Beste</th><th>Gjennomsnittlig</th><th>Verste</th></tr></thead>
              <tbody>
                <tr><td><b>MAX-HEAPIFY</b></td><td>{T("\\Theta(1)")}</td><td>—</td><td>{T("\\Theta(\\lg n)")}</td></tr>
                <tr><td><b>BUILD-MAX-HEAP</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>HEAPSORT</b></td><td>{T("\\Theta(n)^*")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td></tr>
                <tr><td><b>MAX-HEAP-INSERT og EXTRACT-MAX</b></td><td>{T("\\Theta(1)")}</td><td>—</td><td>{T("\\Theta(\\lg n)")}</td></tr>
                <tr><td><b>TREE-SEARCH (BST)</b></td><td>{T("\\Theta(1)")}</td><td>{T("\\Theta(\\lg n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>Inorder-Tree-Walk</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td></tr>
              </tbody>
            </table></div>
            <p className="small">{rt("Snittet for BST-søk forutsetter både uniformt tilfeldig innsetting av ulike nøkler og en uniformt valgt lagret nøkkel. Snittet for Heapsort gjelder uniforme permutasjoner av ulike nøkler. *Beste tilfelle for Heapsort tillater like nøkler. Innsetting i haugen forutsetter ledig kapasitet. Tree-Insert følger også én sti, med $O(h)$ tid i et tre med høyde $h$.")}</p>
            <h3>Formler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {T("\\text{forelder}(i) = \\lfloor i/2 \\rfloor,\\quad \\text{venstre} = 2i,\\quad \\text{høyre} = 2i + 1")}
              {T("h = \\lfloor \\lg n \\rfloor \\text{ (heap)}")}
            </div>
            <h3>Feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>En heap er ikke et binært søketre. I en heap kan begge barna være mindre enn roten.</div>
              <div>{rt("BUILD-MAX-HEAP er $\\Theta(n)$, ikke $\\Theta(n \\lg n)$.")}</div>
              <div>{rt("Sortert innsetting i et binært søketre gir høyde $n - 1$, så et søk kan ta $\\Theta(n)$.")}</div>
              <div>* For Heapsort gjelder bestegrensen når like nøkler er tillatt. Snittet gjelder uniforme permutasjoner av ulike nøkler.</div>
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_5 = LECTURE5;
