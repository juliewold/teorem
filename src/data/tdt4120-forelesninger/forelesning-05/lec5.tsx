// Migrert fra TDT4120-artifacten (29-lec5.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { SimBSTInsert, SimBSTSearch, SimBuildHeap, SimHeapsort, SimHeight, SimMaxHeapify, SimPriorityQueue, SimTreeTerms } from "./lec5-simuleringer";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";

// ---------- Forelesning 5: Rotfestede trestrukturer (ordinært eksamenspensum) ----------
// Pensum: Innledningen til del III og V, kap. 6 (Heapsort), kap. 10.3 (rotfestede trær), kap. 12 (binære søketrær).
// Læringsmål E1–E6. Kilder: pensumheftet 2026, lysark forelesn05_kort, øving 5 med løsningsforslag (lf-05), eksamener 2022–2026.
// Rød-svarte og AVL-trær og Tree-Delete er ikke gjennomgått i detalj (pensum: Transplant og Tree-Delete krever ikke grundig forståelse).

export const LECTURE5 = {
  no: "5", title: "Rotfestede trestrukturer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Trær", C: function T5t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Max-Heapify, Build-Max-Heap og Heapsort med kjøretid (E1–E2). Tree-Search, Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Insert (E4). Forventet høyde Θ(lg n) (E5–E6).")}</div><div><b>Må forstå:</b> {rt("Haugegenskapen og rotfaste trær med pekere (E1, E3). Min-heap, som er den motsatte versjonen (se boksen under Andre prioritetskøer).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Transplant og Tree-Delete i detalj.")}</div></div>
            <div className="rule"><b>Node:</b> ett element. <b>Forelder</b> er noden over, <b>barn</b> er noden under. <b>Deltre:</b> alt under en node. <b>Nøkkel:</b> verdien vi søker etter.</div>
            <div className="rule"><b>Pekere:</b> i et binært tre har noden en peker til venstre barn og en til høyre. I et tre med flere barn bruker vi to pekere: første barn og neste søsken.</div>
            <ul className="plain">
              <li><b>Rot:</b> noden uten forelder. Det er toppen av treet.</li>
              <li><b>Løv:</b> node uten barn.</li>
              <li><b>Intern node:</b> node som ikke er løv, altså har minst ett barn.</li>
              <li><b>Dybde:</b> antall kanter fra roten ned til noden.</li>
              <li><b>Høyde:</b> største dybde i treet.</li>
            </ul>
            <SimTreeTerms />
            <div className="rule"><b>Fullt binærtre:</b> {rt("alle interne noder har to barn.")}</div>
            <div className="rule"><b>Komplett binærtre:</b> {rt("alle nivåene er fulle, bortsett fra det nederste, som er fylt fra venstre. Høyden blir $h = \\lfloor \\lg n \\rfloor$, altså $\\Theta(\\lg n)$.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("et tre med $n$ noder har $n - 1$ kanter, fordi hver node unntatt roten har én forelder.")}</div>
            <h3>Forskjellen på trestrukturene</h3>
            <div style={{ overflowX: "auto" }}>
            <table className="tab" style={{ minWidth: 520 }}>
              <thead><tr><th>Egenskap</th><th>Tre</th><th>Binærtre</th><th>Heap</th><th>Binært søketre</th></tr></thead>
              <tbody>
                <tr><td>Barn per node</td><td>{rt("ubegrenset")}</td><td>{rt("høyst 2")}</td><td>{rt("høyst 2")}</td><td>{rt("høyst 2")}</td></tr>
                <tr><td>Rekkefølge</td><td>{rt("ingen")}</td><td>{rt("ingen")}</td><td>{rt("forelder $\\ge$ barn")}</td><td>{rt("venstre $<$ node $<$ høyre")}</td></tr>
                <tr><td>Form</td><td>{rt("fritt")}</td><td>{rt("fritt")}</td><td>{rt("komplett: fylt fra venstre")}</td><td>{rt("fritt")}</td></tr>
                <tr><td>Finn et tall</td><td>{rt("ingen egen regel")}</td><td>{rt("ingen egen regel")}</td><td>{rt("$O(n)$, ikke effektivt")}</td><td>{rt("$O(h)$")}</td></tr>
              </tbody>
            </table>
            </div>
          </div>
        );
      }
    },
    {
      id: 2, title: "Binære søketrær", C: function T5t2() {
        return (
          <div>
            <div className="rule"><b>Binært søketre:</b> hver node har høyst to barn, et venstre og et høyre. Nøklene er ordnet slik at vi kan finne et tall ved å gå ned ett nivå om gangen.</div>
            <div className="rule"><b>Søketre-egenskapen:</b> alle nøkler i venstre deltre er mindre enn roten, og alle i høyre deltre er større. Det gjelder for alle deltrær.</div>
            <h3>Innsetting</h3>
            <p>Start i roten. Mindre nøkkel: gå til venstre. Større: gå til høyre. Gjenta til plassen er tom, og sett inn noden der.</p>
            <SimBSTInsert />
            <h3>Søk, og hvor mange steg det tar</h3>
            <div className="rule"><b>Input:</b> {rt("et binært søketre $T$ og en nøkkel $k$.")} <b>Output:</b> {rt("noden $x$ med $x.key = k$, eller NIL hvis $k$ ikke finnes i treet.")}</div>
            <div className="rule"><b>h</b> {rt("er høyden på treet. Hvert steg i søket går ett nivå ned, så vi gjør høyst $h$ steg.")}</div>
            <Eks tittel={"Utregning: kjøretid for ITERATIVE-TREE-SEARCH, linje for linje"}>
            <RuntimeDerivation title="ITERATIVE-TREE-SEARCH(x, k)" code={[["1", "while x ≠ NIL and k ≠ x.key"], ["2", "  if k < x.key"], ["3", "    x = x.left"], ["4", "  else x = x.right"], ["5", "return x"]]} cols={["Antall ganger (verste tilfelle)"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "teal", "5": "orange" }} rows={[{ line: "1", code: "while x ≠ NIL and k ≠ x.key", counts: ["$h + 2$"], why: "én test per nivå i søkeveien, pluss én test som stopper" }, { line: "2", code: "if k < x.key", counts: ["$h + 1$"], why: "én gang per nivå" }, { line: "3", code: "x = x.left", counts: ["høyst $h + 1$"], why: "bare når søket går til venstre" }, { line: "4", code: "else x = x.right", counts: ["høyst $h + 1$"], why: "bare når søket går til høyre. For hvert nivå kjøres én av linjene 3 og 4" }, { line: "5", code: "return x", counts: ["1"], why: "kjøres én gang" }]} sums={["[[blue:$(h + 2)$]] + [[purple:$(h + 1)$]] + [[teal:$(h + 1)$]] (linje 3 og 4 til sammen) + [[orange:$1$]] = [[green:$O(h)$]]"]} result="$O(h)$. Hvert steg går ett nivå ned, og søket kan ikke gå dypere enn høyden." />
            </Eks>
            <SimBSTSearch />
            <div className="rule"><b>Iterativt søk:</b> {rt("samme søk skrevet som en løkke, uten rekursjon. Kjøretiden er fortsatt $O(h)$.")}</div>
            <h3>Minimum, maksimum og neste nøkkel</h3>
            <ul className="plain">
              <li><b>Tree-Minimum:</b> {rt("gå til venstre så lenge det finnes et venstre barn. Den noden har minst nøkkel. $O(h)$.")}</li>
              <li><b>Tree-Maximum:</b> {rt("gå til høyre så lenge det finnes et høyre barn. Den noden har størst nøkkel. $O(h)$.")}</li>
              <li><b>Tree-Successor:</b> {rt("neste nøkkel i sortert rekkefølge. Har noden et høyre deltre, er svaret minimum i det deltreet. Ellers går vi opp til vi kommer fra et venstre barn. $O(h)$.")}</li>
            </ul>
            <h3>Gjennomgang i sortert rekkefølge</h3>
            <p><b>Inorder-Tree-Walk</b> {rt("besøker venstre deltre, deretter roten, og så høyre deltre. Da kommer nøklene ut i sortert rekkefølge, i $\\Theta(n)$.")}</p>
            <ExamSection ids={["e22d-8", "e24d-4"]} />
            <SimHeight />
            <ul className="plain">
              <li><b>Tilfeldig innsetting:</b> {rt("forventet høyde er $\\Theta(\\lg n)$, så søk tar $\\Theta(\\lg n)$.")}</li>
              <li><b>Sortert innsetting:</b> {rt("hver ny nøkkel blir høyre barn av den forrige, og treet blir en kjede med høyde $n - 1$. Søk tar da $\\Theta(n)$.")}</li>
              <li><b>Balanserte søketrær:</b> {rt("det finnes søketrær som holder høyden $\\Theta(\\lg n)$ uansett rekkefølge, for eksempel AVL-trær og rød-svarte trær. Her ser vi bare at de finnes.")}</li>
            </ul>
            <div className="rule"><b>Tree-Delete og Transplant:</b> {rt("trenger du ikke forstå i detalj til eksamen. Sletting tar likevel $O(h)$.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Hauger", C: function T5t3() {
        return (
          <div>
            <div className="rule"><b>Haugegenskapen (maks-heap):</b> hver forelder er minst like stor som barna sine. Det sier ikke noe om rekkefølgen mellom søsken, så en heap er ikke et søketre.</div>
            <div className="rule"><b>Input:</b> {rt("tabellen $A$ og en plass $i$.")} <b>Forutsetning:</b> {rt("deltrærne under $i$ er maks-heaper.")} <b>Output:</b> {rt("deltreet under $i$ er en maks-heap.")}</div>
            <h3>Hvor ligger barna?</h3>
            <ul className="plain">
              <li>Roten ligger på plass 1: A[1].</li>
              <li>{rt("Venstre barn til plass [[vi:$i$]] ligger på plass $2i$.")}</li>
              <li>{rt("Høyre barn ligger på plass $2i + 1$.")}</li>
              <li>{rt("Forelderen til plass $i$ ligger på plass $\\lfloor i/2 \\rfloor$.")}</li>
            </ul>
            <p>Eksempel: plass 2 har barna på plass 4 og 5, og forelderen på plass 1.</p>
            <SimMaxHeapify />
            <Eks tittel={"Utregning: MAX-HEAPIFY bruker O(lg n), linje for linje"}>
            <MSol steps={[
              { h: "Antall nivåer", goal: "$h$.", rows: [
                { lab: "Et kall flytter elementet én plass ned, og heapen har høyde $h$", m: "h = \\lfloor \\lg n \\rfloor" }
              ]},
              { h: "Arbeid per nivå", goal: "$T(\\text{ett kall})$.", rows: [
                { lab: "Sammenlign elementet med to barn, og bytt én gang hvis det trengs", m: "T_{\\text{nivå}} = \\Theta(1)" }
              ]},
              { h: "Sum", goal: "$T(n)$.", rows: [
                { lab: "Det blir høyst ett kall per nivå, så vi har $h + 1$ nivåer", m: "T(n) = (h + 1) \\cdot \\Theta(1) = O(\\lg n)" }
              ], res: "MAX-HEAPIFY er $O(\\lg n)$ i verste tilfelle." }
            ]} />
            </Eks>
            <ExamSection ids={["e23d-1e"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Hauger som prioritetskø", C: function T5t4() {
        return (
          <div>
            <div className="rule"><b>Prioritetskø</b> {rt("er en samling der du alltid kan ta ut det største elementet. Maks-prioritetskø bruker maks-heap, og min-prioritetskø bruker min-heap.")}</div>
            <h3>Operasjonene</h3>
            <div style={{ overflowX: "auto" }}><table className="tab" style={{ minWidth: 520 }}>
              <thead><tr><th>Operasjon</th><th>Hva skjer</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td>Max-Heap-Maximum</td><td>{rt("les ut toppen, A[1]")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td>Max-Heap-Extract-Max</td><td>{rt("ta ut toppen, flytt det siste elementet til toppen, og kjør MAX-HEAPIFY")}</td><td>{rt("$O(\\lg n)$")}</td></tr>
                <tr><td>Max-Heap-Increase-Key</td><td>{rt("øk nøkkelen til et element, og la det stige opp så lenge det er større enn forelderen")}</td><td>{rt("$O(\\lg n)$")}</td></tr>
                <tr><td>Max-Heap-Insert</td><td>{rt("legg nytt element nederst med nøkkel $-\\infty$, og bruk Increase-Key til ønsket verdi")}</td><td>{rt("$O(\\lg n)$")}</td></tr>
                <tr><td>Build-Max-Heap</td><td>{rt("gjør en vanlig tabell om til en heap")}</td><td>{rt("$\\Theta(n)$")}</td></tr>
              </tbody>
            </table></div>
            <div className="rule"><b>Min-heap:</b> {rt("er speilvendt: forelderen er minst. Min-Heap-Extract-Min og Min-Heap-Insert fungerer likt, med $O(\\lg n)$. Build-Min-Heap gjør en tabell om til en min-heap i $\\Theta(n)$.")}</div>
            <div className="rule"><b>Increase-Key:</b> {rt("elementet stiger høyst $\\Theta(\\lg n)$ nivåer. Vi må kjenne indeksen til elementet for å finne det i heapen.")}</div>
            <div className="rule"><b>Andre prioritetskøer:</b> {rt("en lenket liste eller en dynamisk tabell gir innsetting i $\\Theta(1)$, men å finne og ta ut maksimum tar $\\Theta(n)$.")}</div>
                        <Eks tittel={"Utregning: Build-Max-Heap er Θ(n), ikke Θ(n lg n)"}>
            <MSol steps={[
              { h: "Antall noder med høyde $h$", goal: "$N_h$.", rows: [
                { lab: "Halvparten av nodene er løv (høyde 0), en fjerdedel har høyde 1, og så videre", m: "N_h \\le \\frac{n}{2^{h+1}}" }
              ]},
              { h: "Arbeid per node", goal: "$T_h$.", rows: [
                { lab: "En node med høyde $h$ kan synke høyst $h$ nivåer i MAX-HEAPIFY", m: "T_h = O(h)" }
              ]},
              { h: "Summen", goal: "$T(n)$.", rows: [
                { lab: "Summer over alle høyder $h$", m: "T(n) \\le \\sum_{h=0}^{\\lfloor \\lg n \\rfloor} \\frac{n}{2^{h+1}} \\cdot O(h) = O\\!\\left(n \\sum_{h=0}^{\\infty} \\frac{h}{2^{h}}\\right)" },
                { lab: "Rekken $\\sum_{h\\ge 0} h/2^h$ er konstant, lik 2", m: "T(n) = O(n) = \\Theta(n)" }
              ], res: "Build-Max-Heap er $\\Theta(n)$." }
            ]} />
            </Eks>
            <div className="rule"><b>Korrekthet av BUILD-MAX-HEAP (invariant):</b> {rt("før hvert kall er deltrærne under $i$ heaper. Bladene er heaper av seg selv. MAX-HEAPIFY gjør deltreet under $i$ til en heap, og da holder invarianten for neste $i$.")}</div>
            <div className="rule"><b>Hvorfor ikke Θ(n lg n)?</b> {rt("Å sette inn n elementer én og én koster $\\Theta(n \\lg n)$. Build-Max-Heap er raskere: nesten alle nodene står lavt, og der går MAX-HEAPIFY bare kort.")}</div>
            <SimBuildHeap />
            <SimPriorityQueue />
            <ExamSection ids={["e25d-1", "e22d-11", "e24d-5", "e26a-15"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Heapsort", C: function T5t5() {
        return (
          <div>
            <ol>
              <li>{rt("Bygg en max-heap av hele tabellen A.")}</li>
              <li>{rt("Bytt $A[1]$ (det største) med det siste elementet i heapen.")}</li>
              <li>{rt("Gjør heapen én mindre, og kjør MAX-HEAPIFY på toppen.")}</li>
              <li>{rt("Gjenta steg 2 og 3 til heapen bare har ett element.")}</li>
            </ol>
            <div className="rule">{rt("Etter hver runde ligger det største elementet bakerst, der det hører hjemme. Heapen blir mindre, så de sorterte elementene er ikke med i heapen lenger.")}</div>
            <div className="rule"><b>In-place</b> betyr at den bare bruker tabellen selv, og ingen hjelpetabeller.</div>
            <div className="rule"><b>Input:</b> {rt("en tabell $A[1 : n]$ med $n$ tall.")} <b>Output:</b> {rt("den samme tabellen, sortert stigende.")}</div>
            <div className="rule"><b>Korrekthet (invariant):</b> {rt("etter hver runde ligger de $n - i + 1$ største elementene sortert i $A[i : n]$, og heapen er $A[1 : i - 1]$. Når heapen har ett element, er hele tabellen sortert.")}</div>
            <SimHeapsort />
            <h3>Sammenligning</h3>
            <ul className="plain">
              <li>{rt("Merge-Sort og Heapsort er $\\Theta(n \\lg n)$ i verste tilfelle. Heapsort er in-place, og Merge-Sort trenger en hjelpetabell.")}</li>
              <li>{rt("Quicksort er $\\Theta(n^2)$ i verste tilfelle, men raskere i praksis. Merge-Sort er stabil, og Heapsort er ikke.")}</li>
            </ul>
            <h3>Kjøretid</h3>
            <div className="rule"><b>Beste tilfelle:</b> {rt("er alle elementene like, gjør MAX-HEAPIFY ingen ombyttinger, og kjøretiden blir $\\Theta(n)$.")}</div>
            <Eks tittel={"Utregning: kjøretid for Heapsort, linje for linje"}>
            <RuntimeDerivation title="HEAPSORT(A, n)" code={[["1", "BUILD-MAX-HEAP(A, n)"], ["2", "for i = n downto 2"], ["3", "  exchange A[1] with A[i]"], ["4", "  A.size = A.size − 1"], ["5", "  MAX-HEAPIFY(A, 1)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "BUILD-MAX-HEAP(A, n)", counts: ["1 gang, $\\Theta(n)$"], why: "bygger heapen én gang" }, { line: "2", code: "for i = n downto 2", counts: ["$n - 1$"], why: "én runde per plass, bakfra" }, { line: "3", code: "exchange A[1] with A[i]", counts: ["$n - 1$"], why: "én bytte per runde" }, { line: "4", code: "A.size = A.size − 1", counts: ["$n - 1$"], why: "én gang per runde" }, { line: "5", code: "MAX-HEAPIFY(A, 1)", counts: ["$n - 1$, hver $O(\\lg n)$"], why: "én vei ned gjennom heapen per runde" }]} sums={["[[blue:$\\Theta(n)$]] + [[pink:$(n - 1) \\cdot O(\\lg n)$]] = [[green:$O(n \\lg n)$]]"]} result="Verste tilfelle er $\\Theta(n \\lg n)$, siden MAX-HEAPIFY kan gå hele veien ned i heapen. Beste tilfelle, når alle elementene er like, er $\\Theta(n)$. Heapsort er ikke stabil." />
            </Eks>
            <ExamSection ids={["e23a-13"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Øving 5", C: function T5t6Oving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("Oppgavene er fra øving 5 og hører til forelesning 5. Du øver på indekser i heapen, tabellrepresentasjon, binære søketrær og heapsort. Ikke tatt med her: oppgave 4, 5 og 18 (Python og strengsøk), 16 og 17 (fritekst og frempek), 20 og 23 (bygger på nedre grense og øving 3), 24 og 26 (andre datastrukturer), og 25 (lang analyse, tas i repetisjon).")}</div>
            <div className="rule"><b>Oppgave 21–22 fra øving 4:</b> {rt("hører til forelesning 5 fordi de handler om maks-heap. Løsningene følger lf-04.")}</div>
            <div className="rule"><b>Slik jobber du:</b> {rt("Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 5" ids={["o5-2", "o5-3", "o5-6", "o5-7", "o5-8", "o5-9", "o5-10", "o5-11", "o5-12", "o5-13", "o5-14", "o5-15", "o5-19", "o5-21", "o5-22", "o4-21", "o4-22"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T5t6() {
        const T = s => <TeX s={s} />;
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Haugegenskap</b><div className="small">{rt("Forelderen er minst like stor som barna (maks-heap).")}</div></Kort>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Søketre-egenskap</b><div className="small">{rt("Venstre deltre er mindre, høyre deltre er større.")}</div></Kort>
              <Kort c="#0d9488"><b style={{ color: "#0d9488" }}>Høyde</b><div className="small">{rt("Lengste sti fra roten ned til et løv: $h$.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>In-place</b><div className="small">Sorterer i tabellen selv, uten hjelpetabeller.</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Prioritetskø</b><div className="small">Henter ut det største elementet først.</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Stabil</b><div className="small">Like verdier beholder rekkefølgen fra input.</div></Kort>
            </div>

            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto" }}><table className="tab" style={{ minWidth: 520 }}>
              <thead><tr><th>Algoritme</th><th><span style={{ color: "#16a34a" }}>Beste</span></th><th><span style={{ color: "#7c3aed" }}>Gjennomsnittlig</span></th><th><span style={{ color: "#dc2626" }}>Verste</span></th></tr></thead>
              <tbody>
                <tr><td><b>Max-Heapify</b></td><td>{T("\\Theta(1)")}</td><td>{T("O(\\lg n)")}</td><td>{T("O(\\lg n)")}</td></tr>
                <tr><td><b>Build-Max-Heap</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>Heapsort</b></td><td>{T("\\Theta(n)^*")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td></tr>
                <tr><td><b>Tree-Search (BST)</b></td><td>{T("\\Theta(1)")}</td><td>{T("\\Theta(\\lg n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>Tree-Insert (BST)</b></td><td>{T("\\Theta(1)")}</td><td>{T("\\Theta(\\lg n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>Tree-Minimum / Successor</b></td><td>{T("\\Theta(1)")}</td><td>{T("\\Theta(\\lg n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>Inorder-Tree-Walk</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td></tr>
              </tbody>
            </table></div>
            <div className="small muted">* Heapsort er Θ(n) bare når alle elementene er like, så MAX-HEAPIFY ikke bytter noe. Ellers er den Θ(n lg n). Heap-operasjonene Extract-Max, Increase-Key og Insert er O(lg n) i verste tilfelle.</div>

            <h3>Formler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {T("\\text{forelder}(i) = \\lfloor i/2 \\rfloor,\\quad \\text{venstre} = 2i,\\quad \\text{høyre} = 2i + 1")}
              {T("2^h \\le \\text{antall noder i heap av høyde } h \\le 2^{h+1} - 1")}
              {T("h = \\lfloor \\lg n \\rfloor \\text{ (heap)}")}
            </div>

            <h3>Fremgangsmåter</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 8 }}>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Heapsort</b>
                <div className="small">1. Build-Max-Heap.</div>
                <div className="small">{rt("2. Bytt $A[1]$ og $A[i]$, og gjør heapen mindre.")}</div>
                <div className="small">3. MAX-HEAPIFY(A, 1). Gjenta.</div>
              </Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Increase-Key</b>
                <div className="small">1. Sett ny nøkkel.</div>
                <div className="small">2. Bytt med forelderen så lenge den er større.</div>
              </Kort>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>BST-søk</b>
                <div className="small">1. Mindre: gå til venstre. Større: gå til høyre.</div>
                <div className="small">2. Stopp ved treff eller tomt barn.</div>
              </Kort>
              <Kort c="#0d9488"><b style={{ color: "#0d9488" }}>Tree-Minimum</b>
                <div className="small">Gå til venstre så lenge det finnes venstre barn.</div>
              </Kort>
            </div>

            <h3>Huskeregler og feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>En heap er ikke et binært søketre. I en heap kan begge barna være mindre enn roten.</div>
              <div>En tabell sortert synkende er en maks-heap. Sortert stigende er en min-heap.</div>
              <div>{rt("*Heapsort: $\\Theta(n)$ når alle elementene er like.")}</div>
              <div>{rt("Build-Max-Heap er $\\Theta(n)$, ikke $\\Theta(n \\lg n)$.")}</div>
              <div>Heapsort er in-place, men ikke stabil.</div>
              <div>{rt("Sortert innsetting i et binært søketre gir høyde $n - 1$, altså $\\Theta(n)$ per søk.")}</div>
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_5 = LECTURE5;

