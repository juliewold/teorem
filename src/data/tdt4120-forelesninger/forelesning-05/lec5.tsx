// @ts-nocheck
// Forelesning 5: Rotfestede trestrukturer (ordinært eksamenspensum). Følger standarden
// i docs/tdt4120-pedagogisk-standard.md. Pensumkontroll: docs/tdt4120-pensumkontroll-forelesning-5.md.
// Pensum: Innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 (rotfestede trær), kap. 12 (binære søketrær).
// Læringsmål E1–E6 (pensumheftet s. 7), med Z1–Z10 som gjelder alle forelesninger.
// Algoritmeintroduksjonen står på temasiden, rett før simuleringen. Simuleringen viser figur, pseudokode og variabler.
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { lt } from "./lec5-farger";
import { SimBSTInsert, SimBSTSearch, SimBuildHeap, SimHeapsort, SimHeight, SimMaxHeapify, SimPriorityQueue } from "./lec5-simuleringer";
import { SimInorder, SimTreeSucc } from "./lec5-gjennomgang-sim";
import { TreeConcepts, PointerRepresentation, FirstChildNextSibling } from "./lec5-trebegreper";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";

// Algoritmeintroduksjonen: vanlig tekst før simuleringen, med konkrete verdier og samme fargekoding som i simuleringen.
// Returnerer skilles fra endrer: TREE-INSERT endrer treet, men returnerer ikke noe.
function AlgIntro({ hva, hvorfor, input, parametre, returnerer, endrer }) {
  return (
    <div style={{ margin: "10px 0 2px", lineHeight: 1.6 }}>
      <p style={{ margin: "4px 0" }}><b>Hva den gjør:</b> {lt(hva)}</p>
      <p style={{ margin: "4px 0" }}><b>Hvorfor vi bruker den:</b> {lt(hvorfor)}</p>
      <p style={{ margin: "4px 0" }}><b>Input:</b> {lt(input)}</p>
      <p style={{ margin: "4px 0" }}><b>Parametrene:</b> {lt(parametre)}</p>
      <p style={{ margin: "4px 0" }}><b>Returnerer:</b> {lt(returnerer)}</p>
      <p style={{ margin: "4px 0" }}><b>Endrer:</b> {lt(endrer)}</p>
    </div>
  );
}

export const LECTURE5 = {
  no: "5", title: "Rotfestede trestrukturer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Trær", C: function T5t1() {
        return (
          <div>
            <p>Et rotfast tre har én rot, og hver annen node har én forelder. Figurene viser begrepene på samme lille tre. Hver figur fremhever ett begrep.</p>
            <TreeConcepts />
            <h3>Representasjon med pekere (E3)</h3>
            <p>Et tre lagres i minnet som noder. Hver node er en post med en nøkkel og pekere. En <b>peker</b> er adressen til en annen node. <b>NIL</b> betyr at pekeren ikke peker på noe, for eksempel når noden ikke har et venstre barn.</p>
            <PointerRepresentation />
            <p>Vi kan også representere et tre der en node kan ha mange barn: en peker til <b>første barn</b>, og en peker til <b>neste søsken</b>. Denne representasjonen står bare i lysarkene.</p>
            <FirstChildNextSibling />
            <div className="rule"><b>Komplett binærtre:</b> {rt("alle nivåene er fulle, bortsett fra det nederste, som er fylt fra venstre. Høyden er $\\lfloor \\lg n \\rfloor$, altså $\\Theta(\\lg n)$.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "Binære søketrær", C: function T5t2() {
        return (
          <div>
            <p>I et binært søketre er alle nøkler i venstre deltre høyst like store som nodens nøkkel, og alle i høyre deltre minst like store. Det gjelder for alle deltrær.</p>
            <h3>Innsetting</h3>
            <AlgIntro
              hva="Setter inn en ny node z i et binært søketre, slik at søketre-egenskapen fortsatt gjelder."
              hvorfor="Så kan vi bygge et søketre av en rekke tall, og finne dem igjen senere."
              input="Et søketre T og en ny node z med nøkkelen z.key. Vi setter inn ⟨5, 3, 8, 1, 4⟩ i den rekkefølgen."
              parametre="[[i:z]] er noden som settes inn. [[key:x]] er noden vi står på nå. [[p:y]] er forelderen til x."
              returnerer="Ingenting. TREE-INSERT returnerer ikke et tre."
              endrer="Treet T. Noden z blir et nytt blad, og ingen andre noder flyttes."
            />
            <SimBSTInsert />
            <h3>Søk</h3>
            <p>TREE-SEARCH (rekursiv) og ITERATIVE-TREE-SEARCH gjør det samme: velg venstre eller høyre etter hver sammenligning. Den rekursive versjonen kaller seg selv i det valgte deltreet, mens den iterative bruker en løkke.</p>
            <AlgIntro
              hva="Finner noden med nøkkel k i et søketre, eller NIL hvis k ikke finnes."
              hvorfor="Søket følger én vei nedover, så vi trenger høyst h + 1 sammenligninger."
              input="Roten T.root og nøkkelen k. Vi leter etter 4 (finnes) og 6 (finnes ikke)."
              parametre="[[key:x]] er noden vi står på nå. [[k:k]] er nøkkelen vi leter etter."
              returnerer="En peker til noden med nøkkel k, eller NIL."
              endrer="Ingenting. Søket endrer ikke treet."
            />
            <SimBSTSearch />
            <Eks tittel={"Utregning: kjøretid for ITERATIVE-TREE-SEARCH, linje for linje"}>
            <RuntimeDerivation title="ITERATIVE-TREE-SEARCH(x, k)" code={[["1", "while x ≠ NIL and k ≠ x.key"], ["2", "  if k < x.key"], ["3", "    x = x.left"], ["4", "  else x = x.right"], ["5", "return x"]]} cols={["Antall ganger (verste tilfelle)"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "teal", "5": "orange" }} rows={[{ line: "1", code: "while x ≠ NIL and k ≠ x.key", counts: ["$h + 2$"], why: "én test per nivå i søkeveien, pluss én test som stopper" }, { line: "2", code: "if k < x.key", counts: ["$h + 1$"], why: "én gang per nivå" }, { line: "3", code: "x = x.left", counts: ["høyst $h + 1$"], why: "bare når søket går til venstre" }, { line: "4", code: "else x = x.right", counts: ["høyst $h + 1$"], why: "bare når søket går til høyre. For hvert nivå kjøres én av linjene 3 og 4" }, { line: "5", code: "return x", counts: ["1"], why: "kjøres én gang" }]} sums={["[[blue:$(h + 2)$]] + [[purple:$(h + 1)$]] + [[teal:$(h + 1)$]] (linje 3 og 4 til sammen) + [[orange:$1$]] = [[green:$O(h)$]]"]} result="$O(h)$. Hvert steg går ett nivå ned, og søket kan ikke gå dypere enn høyden." />
            </Eks>
            <h3>Minimum, maksimum og neste nøkkel</h3>
            <div className="rule"><b>Tree-Minimum:</b> {rt("gå til venstre så lenge det finnes et venstre barn. Tree-Maximum er det samme til høyre.")}</div>
            <div className="rule"><b>Tree-Successor:</b> {rt("har noden et høyre deltre, er svaret minimum i det deltreet. Ellers går vi opp til vi kommer fra et venstre barn. Tree-Predecessor er speilbildet. Alle er $O(h)$.")}</div>
            <div className="rule"><b>Inorder-Tree-Walk:</b> {rt("besøker venstre deltre, deretter noden, og så høyre deltre. Nøklene kommer ut i sortert rekkefølge i $\\Theta(n)$.")}</div>
            <h3>Inorder-Tree-Walk: skriv ut i sortert rekkefølge</h3>
            <SimInorder />
            <h3>Tree-Minimum og Tree-Successor</h3>
            <SimTreeSucc />
            <Eks tittel={"Transplant og Tree-Delete (trenger ikke forståelse i detalj)"}>
              <p>{rt("Tree-Delete har tre tilfeller: noden har ingen barn, ett barn, eller to barn. Ved to barn erstattes noden av sin etterfølger. Transplant kobler et erstatningsdeltre eller NIL til den gamle forelderen, eller oppdaterer rotpekeren. Sletting tar $O(h)$.")}</p>
            </Eks>
            <ExamSection ids={["e22d-8", "e24d-4", "e25a-4"]} />
            <h3>Høyde</h3>
            <p>Høyden er lengste vei fra roten ned til et løv. Den bestemmer hvor lang en søkevei kan bli. Figuren sammenligner to trær med de samme fem nøklene.</p>
            <SimHeight />
            <div className="rule"><b>Forventet høyde:</b> {rt("En uniformt tilfeldig innsettingsrekkefølge av ulike nøkler gir forventet høyde $\\Theta(\\lg n)$. Søk følger høyst én sti og tar derfor forventet $O(\\lg n)$.")}</div>
            <div className="rule"><b>Garantert høyde:</b> {rt("det finnes søketrær som alltid har høyde $\\Theta(\\lg n)$, for eksempel AVL- og rød-svarte trær. De er ikke gjennomgått her.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Hauger", C: function T5t3() {
        return (
          <div>
            <p>{rt("En maks-heap er et binærtre der hver forelder er minst like stor som barna sine. Den lagres i en tabell, slik at treet ikke trenger pekere: roten er plass 1, forelderen til $i>1$ står på $\\lfloor i/2\\rfloor$, og barna står på $2i$ og $2i + 1$ når indeksene er innenfor haugstørrelsen.")}</p>
            <AlgIntro
              hva="Reparerer én forelder når bare den bryter heapegenskapen: forelderen er mindre enn et av barna."
              hvorfor="Alle heap-algoritmene bygger på denne operasjonen."
              input="Tabellen A og plassen [[i:i]]. Delene under i må allerede være heaper."
              parametre="[[l:l]] og [[r:r]] er barna, på plass 2i og 2i + 1. [[k:m]] er plassen til det største av i, l og r. [[i:A.size]] er antall plasser i heapen."
              returnerer="Ingenting."
              endrer="Tabellen A: forelderen flyttes nedover til riktig plass."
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
            <div className="rule"><b>Haugegenskapen gjelder mellom foreldre og barn.</b> {rt("To barn kan være begge mindre enn forelderen, uten at den ene er mindre enn den andre. En heap er derfor ikke et søketre.")}</div>
            <ExamSection ids={["e23d-1e", "e26a-15"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Build-Max-Heap og prioritetskø", C: function T5t4() {
        return (
          <div>
            <p>BUILD-MAX-HEAP gjør en vilkårlig tabell om til en heap. Den går fra midten og bakover, og kaller MAX-HEAPIFY på hver forelder.</p>
            <AlgIntro
              hva="Gjør en vilkårlig tabell om til en maks-heap."
              hvorfor="Heapsort og prioritetskøer krever at tabellen er en heap først."
              input="Tabellen A med n tall. Her er ⟨4, 1, 3, 14, 7⟩, med n = 5."
              parametre="[[n:n]] er antall elementer. Løkken går fra ⌊n/2⌋ ned til 1, og [[i:i]] er plassen vi reparerer nå."
              returnerer="Ingenting."
              endrer="Tabellen A, slik at den blir en maks-heap. Verdiene flyttes, men ingen nye elementer legges til."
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
            <div className="rule">{rt("Med gjentatt Max-Heap-Insert kan hver ny nøkkel stige til roten, for eksempel ved stigende input. Det gir $\\Theta(n\\lg n)$ i verste tilfelle.")}</div>
            <h3>Prioritetskø</h3>
            <AlgIntro
              hva="En prioritetskø henter ut elementet med høyest prioritet, og kan sette inn nye elementer. En maks-haug kan implementere en prioritetskø."
              hvorfor="Den brukes når vi alltid vil jobbe med det viktigste elementet som er igjen."
              input="Heapen A = ⟨9, 4, 7, 2, 1⟩ med kapasitet n = 6. Vi setter inn [[key:8]], og henter så ut det største."
              parametre="[[n:n]] er kapasiteten. [[key:x]] er elementet som settes inn. [[max:max]] er elementet vi henter ut."
              returnerer="MAX-HEAP-EXTRACT-MAX returnerer det største elementet. MAX-HEAP-INSERT returnerer ingenting."
              endrer="Heapen A. Insert legger til x og lar det stige opp. Extract-Max fjerner det største og reparerer heapen."
            />
            <SimPriorityQueue />
            <div className="rule"><b>Heap-Maximum</b> {rt("leser A[1]: $\\Theta(1)$. Extract-Max, Increase-Key og Insert er $O(\\lg n)$, fordi elementet flyttes langs én vei i treet. Insert krever ledig plass, og Increase-Key krever at indeksen er kjent eller kan slås opp i konstant tid.")}</div>
            <div className="rule"><b>Min-heap</b> {rt("har foreldre med nøkkel høyst lik barnas. Minimum leser roten. Extract-Min synker mot minste barn, Decrease-Key stiger ved behov, og Insert bruker Decrease-Key. Build-Min-Heap reparerer nedenfra.")}</div>
            <ExamSection title="Eksamensoppgaver: heap som prioritetskø" ids={["e22d-11", "e24d-5", "e25d-1"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Heapsort", C: function T5t5() {
        return (
          <div>
            <p>Heapsort bygger en maks-heap, og henter ut det største elementet én gang for hver plass. Heapen blir mindre for hver runde, og den sorterte delen vokser bakerst i tabellen.</p>
            <AlgIntro
              hva="Sorterer tabellen ved å hente ut det største elementet én gang for hver plass, bakfra."
              hvorfor="Den bruker O(n lg n) tid og trenger ingen hjelpetabell."
              input="Tabellen A med n tall. Her er maks-heapen ⟨14, 7, 3, 1, 4⟩ fra BUILD-MAX-HEAP, med n = 5."
              parametre="[[n:n]] er lengden. [[n:A.size]] er antall plasser som fortsatt er i heapen. [[i:i]] er plassen det største hentes til."
              returnerer="Ingenting."
              endrer="Tabellen A, som er sortert stigende etter sorteringen."
            />
            <SimHeapsort />
            <div className="rule"><b>Korrekthet:</b> {rt("etter hver runde er $A[i : n]$ de $n - i + 1$ største elementene, sortert. Heapen er $A[1 : i - 1]$. Når heapen har ett element, er hele tabellen sortert.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("BUILD-MAX-HEAP er $\\Theta(n)$, og de $n - 1$ kallene til MAX-HEAPIFY er $O(\\lg n)$ hver. Det gir $O(n\\lg n)$. Sammenligningstreet gir $\\Omega(n\\lg n)$ i verste tilfelle og i snitt over uniforme permutasjoner av ulike nøkler. Begge tidene er da $\\Theta(n\\lg n)$.")}</div>
            <div className="rule"><b>Beste tilfelle:</b> {rt("er alle elementene like, gjør MAX-HEAPIFY ingen rekursive kall. Da tar hver runde konstant tid. Løkka har $n-1$ runder, så beste tilfelle er $\\Theta(n)$ når like nøkler er tillatt.")}</div>
            <div className="rule"><b>In-place:</b> {rt("sorteringen trenger ingen hjelpetabell. Rekursiv Max-Heapify kan bruke $O(\\lg n)$ stakkplass. Byttene kan endre rekkefølgen til like nøkler.")}</div>
            <ExamSection ids={["e23a-13"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Øving 5", C: function T5t6Oving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("indekser i heapen, tabellrepresentasjon, binære søketrær og Heapsort. Ikke tatt med: oppgave 4, 5 og 18 (Python), 16 og 20 (sorteringsgrensen og lg n!, fra forelesning 4), 17 (dynamisk programmering), 23 (Θ(lg lg n), øving 3) og 24–27 (hashing, dynamiske tabeller og andre algoritmer).")}</div>
            <div className="rule"><b>Slik jobber du:</b> {rt("prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.")}</div>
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
