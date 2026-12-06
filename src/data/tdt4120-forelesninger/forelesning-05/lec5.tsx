// @ts-nocheck
// Forelesning 5: Rotfestede trestrukturer (ordinært eksamenspensum). Følger standarden
// i docs/tdt4120-pedagogisk-standard.md. Pensumkontroll: docs/tdt4120-pensumkontroll-forelesning-5.md.
// Pensum: Innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 (rotfestede trær), kap. 12 (binære søketrær).
// Læringsmål E1–E6 (pensumheftet s. 7), med Z1–Z10 som gjelder alle forelesninger.
//
// Oppbygging per tema, samme rekkefølge overalt (som forelesning 4):
//   1. Oversikt: det viktigste i tre punkter. Skumlesing stopper her.
//   2. Figur eller simulering, med kallet og pseudokoden i simuleringen.
//   3. Kjøretider og egenskaper i én tabell.
//   4. Utregninger og bevis i sammenleggbare bokser, og eksamen.
// Turkise bokser brukes ikke. Begreper defineres i teksten før de brukes.
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { lt } from "./lec5-farger";
import { SimBSTInsert, SimBSTSearch, SimBuildHeap, SimHeapsort, SimHeight, SimMaxHeapify, SimPriorityQueue } from "./lec5-simuleringer";
import { SimInorder, SimTreeSucc } from "./lec5-gjennomgang-sim";
import { TreeConcepts, PointerRepresentation, FirstChildNextSibling } from "./lec5-trebegreper";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";

// Oversikten: tre punkter med venstrestrek, uten bakgrunnsboks. Den er det første studenten skal lese.
function Oversikt({ children }) {
  return <div style={{ borderLeft: "4px solid var(--accent)", padding: "2px 0 2px 14px", margin: "14px 0", fontSize: 16, lineHeight: 1.55 }}>{children}</div>;
}

// Et begrep som defineres før det brukes.
function Begrep({ navn, children }) {
  return <p style={{ margin: "10px 0" }}><b>{navn}:</b> {rt(children)}</p>;
}

// Kallet før simuleringen: hva algoritmen tar inn, hva den returnerer, og hva den endrer.
function Kall({ kall, input, retur, endrer }) {
  return (
    <div style={{ margin: "10px 0 4px", lineHeight: 1.6 }}>
      <p style={{ margin: "4px 0" }}><b>Kall:</b> {rt(kall)}. <b>Returnerer:</b> {rt(retur)}.</p>
      <p style={{ margin: "4px 0" }}><b>Input:</b> {lt(input)} <b>Endrer:</b> {lt(endrer)}</p>
    </div>
  );
}

// Kjøretider og egenskaper i én tabell. Cellene er vanlig tekst med eventuell matematikk i $...$.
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
            <Oversikt>
              <p style={{ margin: "4px 0" }}>Et rotfast tre har én rot. Alle andre noder har én <b>forelder</b>, og nodene under en node er dens <b>barn</b>.</p>
              <p style={{ margin: "4px 0" }}>Et <b>binærtre</b> har høyst to barn per node, et venstre og et høyre. En node uten barn er et <b>løv</b>.</p>
              <p style={{ margin: "4px 0" }}>Høyden er lengste vei fra roten ned til et løv. Den avgjør hvor lang en søkevei kan bli.</p>
            </Oversikt>
            <TreeConcepts />
            <Begrep navn="Deltre" children="alt under én node, med noden selv som rot. Et binærtre har et venstre og et høyre deltre." />
            <Begrep navn="Komplett binærtre" children="alle nivåene er fulle, bortsett fra det nederste, som er fylt fra venstre. Høyden er $\lfloor \lg n \rfloor$, altså $\Theta(\lg n)$." />
            <h3>Lagring med pekere (E3)</h3>
            <Begrep navn="Peker" children="adressen til en annen node. NIL betyr at pekeren ikke peker på noe, for eksempel når noden ikke har et venstre barn." />
            <PointerRepresentation />
            <Tabell
              head={["Representasjon", "Det som lagres per node", "Merknad"]}
              rows={[
                ["Med pekere", "nøkkel, venstre og høyre barn (og forelder)", "Brukes for søketrær i tema 2"],
                ["Første barn og neste søsken", "nøkkel, første barn og neste søsken", "Bare i lysarkene, for trær med mange barn"],
                ["Haug i tabell", "bare nøkkelen. Forelder og barn beregnes", "Brukes for hauger i tema 3, uten pekere"]
              ]}
            />
            <FirstChildNextSibling />
          </div>
        );
      }
    },
    {
      id: 2, title: "Binære søketrær", C: function T5t2() {
        return (
          <div>
            <Oversikt>
              <p style={{ margin: "4px 0" }}><b>Søketre-egenskapen:</b> nøklene i venstre deltre er høyst like store som noden, og nøklene i høyre deltre er minst like store. Det gjelder for alle deltrær.</p>
              <p style={{ margin: "4px 0" }}>Innsetting, søk og etterfølger følger én vei i treet, og tar <b>O(h)</b>.</p>
              <p style={{ margin: "4px 0" }}>Inorder-Tree-Walk (venstre, node, høyre) skriver ut nøklene i sortert rekkefølge på <b>Θ(n)</b>.</p>
            </Oversikt>
            <h3>Innsetting</h3>
            <Kall
              kall="TREE-INSERT(T, z)"
              retur="ingenting"
              input="treet T og den nye noden z med nøkkelen z.key. Vi setter inn ⟨5, 3, 8, 1, 4⟩ i den rekkefølgen"
              endrer="T. Noden z blir et nytt blad, og ingen andre noder flyttes"
            />
            <SimBSTInsert />
            <h3>Søk</h3>
            <p>TREE-SEARCH (rekursiv) og ITERATIVE-TREE-SEARCH gjør det samme: velg venstre eller høyre etter hver sammenligning. Den iterative versjonen bruker en løkke.</p>
            <Kall
              kall="ITERATIVE-TREE-SEARCH(x, k)"
              retur="en peker til noden med nøkkel k, eller NIL hvis k ikke finnes"
              input="roten x og nøkkelen k. Vi leter etter 4 (finnes) og 6 (finnes ikke)"
              endrer="ingenting"
            />
            <SimBSTSearch />
            <h3>Inorder-Tree-Walk</h3>
            <Kall
              kall="INORDER-TREE-WALK(x)"
              retur="ingenting. Nøklene skrives ut"
              input="roten x. Treet er 4, 2, 1, 3, 6, 5, 7 i figuren"
              endrer="ingenting"
            />
            <SimInorder />
            <h3>Tree-Minimum og Tree-Successor</h3>
            <Begrep navn="Tree-Minimum" children="gå til venstre så lenge det finnes et venstre barn. Tree-Maximum er det samme til høyre." />
            <Begrep navn="Tree-Successor" children="den neste nøkkelen i sortert rekkefølge. Har noden et høyre deltre, er svaret minimum i det deltreet. Ellers går vi opp til vi kommer fra et venstre barn. Tree-Predecessor er speilbildet." />
            <SimTreeSucc />
            <Tabell
              head={["Operasjon", "Kjøretid", "Merknad"]}
              rows={[
                ["Tree-Search og Iterative-Tree-Search", "$O(h)$", "Forventet $\\Theta(\\lg n)$ i et tilfeldig tre (E5)"],
                ["Tree-Minimum og Tree-Maximum", "$O(h)$", "Følger venstre eller høyre barn"],
                ["Tree-Successor og Tree-Predecessor", "$O(h)$", "Kan gå opp til roten"],
                ["Tree-Insert", "$O(h)$", "Legger til et blad"],
                ["Tree-Delete", "$O(h)$", "Bare hovedideen: Transplant bytter deltrær. Ikke krevd i grundig forståelse"],
                ["Inorder-Tree-Walk", "$\\Theta(n)$", "Besøker hver node én gang"]
              ]}
            />
            <Eks tittel={"Utregning: kjøretid for ITERATIVE-TREE-SEARCH, linje for linje"}>
            <RuntimeDerivation title="ITERATIVE-TREE-SEARCH(x, k)" code={[["1", "while x ≠ NIL and k ≠ x.key"], ["2", "  if k < x.key"], ["3", "    x = x.left"], ["4", "  else x = x.right"], ["5", "return x"]]} cols={["Antall ganger (verste tilfelle)"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "teal", "5": "orange" }} rows={[{ line: "1", code: "while x ≠ NIL and k ≠ x.key", counts: ["$h + 2$"], why: "én test per nivå i søkeveien, pluss én test som stopper" }, { line: "2", code: "if k < x.key", counts: ["$h + 1$"], why: "én gang per nivå" }, { line: "3", code: "x = x.left", counts: ["høyst $h + 1$"], why: "bare når søket går til venstre" }, { line: "4", code: "else x = x.right", counts: ["høyst $h + 1$"], why: "bare når søket går til høyre. For hvert nivå kjøres én av linjene 3 og 4" }, { line: "5", code: "return x", counts: ["1"], why: "kjøres én gang" }]} sums={["[[blue:$(h + 2)$]] + [[purple:$(h + 1)$]] + [[teal:$(h + 1)$]] (linje 3 og 4 til sammen) + [[orange:$1$]] = [[green:$O(h)$]]"]} result="$O(h)$. Hvert steg går ett nivå ned, og søket kan ikke gå dypere enn høyden." />
            </Eks>
            <h3>Høyde</h3>
            <p>Figuren sammenligner to trær med de samme fem nøklene. Forskjellen kommer av rekkefølgen de settes inn i.</p>
            <SimHeight />
            <Begrep navn="Forventet høyde (E5)" children="en uniformt tilfeldig innsettingsrekkefølge av ulike nøkler gir forventet høyde $\Theta(\lg n)$. Søk tar da forventet $O(\lg n)$." />
            <Begrep navn="Garantert høyde (E6)" children="det finnes søketrær som alltid har høyde $\Theta(\lg n)$, for eksempel AVL- og rød-svarte trær. De gjennomgås ikke her. Vi kjenner bare resultatet." />
            <ExamSection ids={["e22d-8", "e24d-4", "e25a-4"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Hauger", C: function T5t3() {
        return (
          <div>
            <Oversikt>
              <p style={{ margin: "4px 0" }}><b>Maks-heap:</b> et komplett binærtre der hver forelder er minst like stor som barna sine. Haugegenskapen gjelder bare mellom forelder og barn, så en heap er ikke et søketre.</p>
              <p style={{ margin: "4px 0" }}><b>Tabell:</b> heapen lagres i en tabell uten pekere. Forelderen til plass i er ⌊i/2⌋, og barna står på 2i og 2i + 1.</p>
              <p style={{ margin: "4px 0" }}><b>MAX-HEAPIFY</b> reparerer én forelder som er mindre enn et av barna, i O(lg n).</p>
            </Oversikt>
            <Tabell
              head={["Funksjon", "Gir", "Kjøretid"]}
              rows={[
                ["PARENT(i)", "$\\lfloor i/2 \\rfloor$", "$\\Theta(1)$"],
                ["LEFT(i)", "$2i$", "$\\Theta(1)$"],
                ["RIGHT(i)", "$2i + 1$", "$\\Theta(1)$"],
                ["MAX-HEAPIFY(A, i)", "heapen under i, etter reparasjon", "$O(\\lg n)$"]
              ]}
            />
            <h3>MAX-HEAPIFY</h3>
            <Kall
              kall="MAX-HEAPIFY(A, i)"
              retur="ingenting"
              input="tabellen A og plassen i. Delene under i må allerede være heaper"
              endrer="A: forelderen flyttes nedover til riktig plass"
            />
            <SimMaxHeapify />
            <Eks tittel={"Utregning: MAX-HEAPIFY bruker O(lg n), linje for linje"}>
            <MSol steps={[
              { h: "Antall nivåer", goal: "$h$.", rows: [
                { lab: "Et kall kan flytte elementet ett nivå ned. Haugen har høyde $h$", m: "h = \\lfloor \\lg n \\rfloor" }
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
            <Oversikt>
              <p style={{ margin: "4px 0" }}><b>BUILD-MAX-HEAP</b> gjør en vilkårlig tabell om til en maks-heap. Den kaller MAX-HEAPIFY på hver forelder, fra den siste til roten. Kjøretid $\Theta(n)$.</p>
              <p style={{ margin: "4px 0" }}>En <b>prioritetskø</b> henter ut elementet med høyest prioritet, og kan sette inn nye elementer. En maks-heap kan brukes som prioritetskø.</p>
              <p style={{ margin: "4px 0" }}>Build-Max-Heap er ikke det samme som n innsettinger, som i verste tilfelle koster $\Theta(n \lg n)$.</p>
            </Oversikt>
            <h3>BUILD-MAX-HEAP</h3>
            <Kall
              kall="BUILD-MAX-HEAP(A, n)"
              retur="ingenting"
              input="tabellen A med n tall. Her er ⟨4, 1, 3, 14, 7⟩, med n = 5"
              endrer="A, som blir en maks-heap. Verdiene flyttes, men ingen nye legges til"
            />
            <SimBuildHeap />
            <Eks tittel={"Utregning: BUILD-MAX-HEAP er Θ(n), ikke Θ(n lg n)"}>
            <MSol steps={[
              { h: "Antall noder med høyde $h$", goal: "$N_h$.", rows: [
                { lab: "Omtrent halvparten av nodene er løv, omtrent en fjerdedel har høyde 1, og så videre", m: "N_h \\le \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil" }
              ]},
              { h: "Arbeid per node", goal: "$T_h$.", rows: [
                { lab: "En node med høyde $h$ kan synke høyst $h$ nivåer i MAX-HEAPIFY", m: "T_h = O(h)" }
              ]},
              { h: "Summen", goal: "$T(n)$.", rows: [
                { lab: "Summer over de indre nodenes høyder. Avrunding gir høyst $O((\\lg n)^2)$ ekstra arbeid.", m: "T(n) = O\\!\\left(n \\sum_{h=1}^{\\infty} \\frac{h}{2^h} + (\\lg n)^2\\right) = O(n)" },
                { lab: "Rekken er lik 2. Løkka utfører dessuten minst ett steg for hver av de indre nodene.", m: "T(n) = \\Omega(\\lfloor n/2\\rfloor) \\quad\\Rightarrow\\quad T(n) = \\Theta(n)" }
              ], res: "Build-Max-Heap er $\\Theta(n)$." }
            ]} />
            </Eks>
            <h3>Prioritetskø</h3>
            <Kall
              kall="MAX-HEAP-INSERT(A, x, n) og MAX-HEAP-EXTRACT-MAX(A)"
              retur="Insert returnerer ingenting. Extract-Max returnerer det største elementet"
              input="heapen A = ⟨9, 4, 7, 2, 1⟩ med kapasitet n = 6. Vi setter inn 8, og henter så ut det største"
              endrer="A. Insert legger til x nederst og lar det stige opp. Extract-Max fjerner det største og reparerer heapen"
            />
            <SimPriorityQueue />
            <Tabell
              head={["Operasjon", "Kjøretid", "Merknad"]}
              rows={[
                ["BUILD-MAX-HEAP", "$\\Theta(n)$", "Ikke det samme som n innsettinger"],
                ["MAX-HEAP-MAXIMUM", "$\\Theta(1)$", "Leser A[1]"],
                ["MAX-HEAP-EXTRACT-MAX", "$O(\\lg n)$", "Flytter siste element til roten, og lar det synke"],
                ["MAX-HEAP-INCREASE-KEY", "$O(\\lg n)$", "Elementet stiger opptil $\\Theta(\\lg n)$ nivåer. Plassen til x må være kjent"],
                ["MAX-HEAP-INSERT", "$O(\\lg n)$", "Krever ledig plass, og bruker INCREASE-KEY"],
                ["BUILD-MIN-HEAP (min-heap)", "$\\Theta(n)$", "Samme idé, med ≥ og ≤ byttet om"],
                ["MIN-HEAP-MINIMUM (min-heap)", "$\\Theta(1)$", "Leser roten"],
                ["MIN-HEAP-EXTRACT-MIN (min-heap)", "$O(\\lg n)$", "Synker mot minste barn"]
              ]}
            />
            <Begrep navn="Min-heap (E1)" children="har den minste verdien på toppen. Forelderen er minst like liten som barna. Det er samme prinsipp som maks-heapen, speilvendt." />
            <ExamSection title="Eksamensoppgaver: heap som prioritetskø" ids={["e22d-11", "e24d-5", "e25d-1"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Heapsort", C: function T5t5() {
        return (
          <div>
            <Oversikt>
              <p style={{ margin: "4px 0" }}>HEAPSORT bygger en maks-heap, og henter ut det største elementet én gang for hver plass, bakfra.</p>
              <p style={{ margin: "4px 0" }}>Kjøretiden er <b>Θ(n lg n)</b> i verste tilfelle. Heapsort er <b>in-place</b>, men <b>ikke stabil</b>.</p>
              <p style={{ margin: "4px 0" }}>Etter hver runde ligger de største elementene sortert bakerst, og heapen blir mindre.</p>
            </Oversikt>
            <Kall
              kall="HEAPSORT(A, n)"
              retur="ingenting"
              input="tabellen A med n tall. Her er maks-heapen ⟨14, 7, 3, 1, 4⟩ fra BUILD-MAX-HEAP, med n = 5"
              endrer="A, som er sortert stigende etter sorteringen"
            />
            <SimHeapsort />
            <Tabell
              head={["Egenskap", "Heapsort"]}
              rows={[
                ["Beste tilfelle", "$\\Theta(n)$ når alle verdiene er like (like nøkler er tillatt)"],
                ["Gjennomsnitt", "$\\Theta(n \\lg n)$ over uniforme permutasjoner av ulike nøkler"],
                ["Verste tilfelle", "$\\Theta(n \\lg n)$"],
                ["In-place", "ja. Ingen hjelpetabell"],
                ["Stabil", "nei. Bytter kan endre rekkefølgen av like nøkler"]
              ]}
            />
            <Eks tittel={"Utregning og korrekthet"}>
              <p><b>Korrekthet:</b> {rt("etter hver runde er $A[i : n]$ de $n - i + 1$ største elementene, sortert. Heapen er $A[1 : i - 1]$. Når heapen har ett element, er hele tabellen sortert.")}</p>
              <p><b>Kjøretid:</b> {rt("BUILD-MAX-HEAP er $\\Theta(n)$, og de $n - 1$ kallene til MAX-HEAPIFY er $O(\\lg n)$ hver. Det gir $O(n\\lg n)$. Sammenligningstreet gir $\\Omega(n\\lg n)$ i verste tilfelle, og det samme gjelder snittet over uniforme permutasjoner av ulike nøkler. Begge tidene er da $\\Theta(n\\lg n)$.")}</p>
              <p><b>Beste tilfelle:</b> {rt("er alle elementene like, gjør MAX-HEAPIFY ingen rekursive kall. Da tar hver runde konstant tid, og det blir $\\Theta(n)$ totalt.")}</p>
              <p><b>In-place:</b> {rt("sorteringen trenger ingen hjelpetabell. Rekursiv Max-Heapify bruker $O(\\lg n)$ stakkplass.")}</p>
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
            <Oversikt>
              <p style={{ margin: "4px 0" }}>Øvingen handler om indekser i heapen, tabellrepresentasjon, binære søketrær og Heapsort.</p>
              <p style={{ margin: "4px 0" }}>Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.</p>
              <p style={{ margin: "4px 0" }}>Ikke med: oppgave 4, 5 og 18 (Python), 16 og 20 (sorteringsgrensen, forelesning 4), 17 (dynamisk programmering), 23 (øving 3) og 24–27.</p>
            </Oversikt>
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
