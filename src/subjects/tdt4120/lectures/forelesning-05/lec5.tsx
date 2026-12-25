// Forelesning 5: Rotfestede trestrukturer. Pensum: innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 (rotfestede trær)
// og kap. 12 (binære søketrær) i CLRS. Læringsmål E1–E6 (pensumheftet s. 7). Pseudokoden følger lysarkene (forelesn05).
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { colorPseudo } from "../../../../components/lesson/pseudocode";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { Problem, TopicGoal } from "../shared/TopicIntro";
import { BuildMaxHeapSimulation } from "../../bibliotek/algoritmer/build-max-heap/Simulering";
import { PriorityQueueSimulation } from "../../bibliotek/algoritmer/heap-priority-queue/Simulering";
import { HeapsortSimulation } from "../../bibliotek/algoritmer/heapsort/Simulering";
import { InorderSimulation } from "../../bibliotek/algoritmer/inorder-tree-walk/Simulering";
import { MaxHeapifySimulation } from "../../bibliotek/algoritmer/max-heapify/Simulering";
import { FirstChildNextSibling } from "../../bibliotek/algoritmer/rooted-trees/Figur";
import { TreeInsertSimulation } from "../../bibliotek/algoritmer/tree-insert/Simulering";
import { TreeNeighboursSimulation } from "../../bibliotek/algoritmer/tree-neighbours/Simulering";
import { TreeSearchSimulation } from "../../bibliotek/algoritmer/tree-search/Simulering";
import { TreeConcepts } from "../../bibliotek/trestrukturer/Begrepsfigurer";
import { HeightSimulation } from "../../bibliotek/trestrukturer/HoydeSimulering";
import { HeapPar } from "./lec5-heapvisuelt";
import { BinaryCompare, BstProperty, PointerRepresentation } from "./lec5-trebegreper";

function Trees() {
  return (
    <div>
      <TopicGoal goal="bruke begrepene for trær, og forklare hvordan rotfaste trær lagres med noder og pekere (E3)." why="Søketrær og hauger bygger på disse begrepene, og kjøretidene deres følger av høyden." />
      <p>Et tre beskriver data med en hierarkisk form. Begrepene under brukes i resten av forelesningen.</p>
      <TreeConcepts />
      <h3>Binærtre og komplett binærtre</h3>
      <p>I et binærtre har hver node høyst to barn, og vi skiller mellom venstre og høyre barn.</p>
      <BinaryCompare />
      <p><b>Høyden i et komplett tre:</b> {rt("Med $n$ noder er høyden $\\lfloor \\lg n \\rfloor$, altså $\\Theta(\\lg n)$. Heapen i tema 3 bruker dette.")}</p>
      <h3>Lagring med pekere</h3>
      <LessonDefinitions definitions={[{ term: "Peker", text: "Adressen til en annen node. NIL betyr at pekeren ikke peker på noe." }]} />
      <PointerRepresentation />
      <h3>Første barn og neste søsken</h3>
      <p>Med pekere til første barn og neste søsken kan en node ha så mange barn den vil, og hver node trenger likevel bare to pekere. Læreboka (CLRS 10.3) kaller dem <i>left-child</i> og <i>right-sibling</i>.</p>
      <FirstChildNextSibling />
    </div>
  );
}

function SearchTrees() {
  return (
    <div>
      <TopicGoal goal="kjøre søk, innsetting, gjennomgang, minimum og etterfølger i et binært søketre (E4), og forklare hvorfor kjøretiden følger høyden (E5, E6)." why="Treet holder nøklene i orden mens vi setter inn og fjerner. Eksamen spør om hva operasjonene gjør, og hvor lang tid de tar." />
      <Problem problem="Finne en nøkkel uten å lese alle nøklene." input="Et binært søketre $T$ og en nøkkel $k$." result="Noden med nøkkel $k$, eller NIL hvis den ikke finnes." />
      <h3>Binær-søketre-egenskapen</h3>
      <p>{rt("For hver node $x$ er nøklene i venstre deltre høyst $x$.key, og nøklene i høyre deltre minst $x$.key. Da vet vi alltid hvor vi skal lete.")}</p>
      <BstProperty />

      <h3>Søk</h3>
      <LessonTable label="Hva søket gjør i hver node" columns={["Sammenligning i node $x$", "Gjør"]} rows={[
        ["$k = x$.key", "funnet. Returner $x$"],
        ["$k < x$.key", "gå til venstre barn"],
        ["$k > x$.key", "gå til høyre barn"],
        ["$x = $ NIL", "finnes ikke. Returner NIL"],
      ]} />
      <TreeSearchSimulation />
      <p><b>Hvorfor er det riktig?</b> {rt("Er $k < x$.key, kan $k$ ikke ligge i høyre deltre, fordi alt der er minst $x$.key. Er $k > x$.key, kan den ikke ligge i venstre deltre. Finnes $k$, ligger den derfor alltid i det deltreet søket går til. Når søket når NIL, er det ingen plass igjen der $k$ kan ligge.")}</p>

      <h3>Innsetting</h3>
      <p>{rt("Tree-Insert går nedover på samme måte som et søk, til den finner en ledig plass. Den nye noden $z$ blir et løv der. Her setter vi inn $\\langle 5, 3, 8, 1, 4\\rangle$ i den rekkefølgen.")}</p>
      <TreeInsertSimulation />

      <h3>Inorder-Tree-Walk</h3>
      <p>Skriv ut venstre deltre, så noden selv, og til slutt høyre deltre. Da kommer nøklene ut i sortert rekkefølge.</p>
      <InorderSimulation />

      <h3>Minimum, maksimum og etterfølger</h3>
      <LessonDefinitions definitions={[
        { term: "Tree-Minimum", text: "Gå til venstre så lenge det finnes et venstre barn. Tree-Maximum går til høyre." },
        { term: "Tree-Successor", text: "Har $x$ et høyre deltre, er svaret minimum der. Ellers går vi opp til vi kommer fra et venstre barn. Tree-Predecessor er speilbildet." },
      ]} />
      <TreeNeighboursSimulation />

      <h3>Sletting</h3>
      <p>{rt("Pensum krever ikke grundig forståelse av Tree-Delete og Transplant. Det holder å kjenne de tre tilfellene, etter hvor mange barn noden $z$ har.")}</p>
      <LessonTable label="De tre tilfellene i Tree-Delete" rowNames columns={["Tilfelle", "Gjør"]} rows={[
        ["Ingen barn", "fjern $z$, og sett NIL inn i forelderen"],
        ["Ett barn", "barnet tar plassen til $z$"],
        ["To barn", "finn etterfølgeren $y$, som er minimum i høyre deltre. $y$ tar plassen til $z$, og får deltrærne til $z$"],
      ]} />
      <p>{rt("Transplant$(T, u, v)$ setter deltreet $v$ inn på plassen til deltreet $u$. Det er byggesteinen i sletting.")}</p>

      <h3>Høyden avgjør kjøretiden</h3>
      <p>De samme nøklene kan gi et høyt eller et lavt tre. Det kommer an på rekkefølgen de settes inn i.</p>
      <HeightSimulation />
      <LessonDefinitions definitions={[
        { term: "Forventet høyde", text: "Setter vi inn nøklene i tilfeldig rekkefølge, er forventet høyde $\\Theta(\\lg n)$. Søk tar da forventet $O(\\lg n)$ (E5)." },
        { term: "Garantert høyde", text: "Det finnes søketrær der høyden alltid er $\\Theta(\\lg n)$, for eksempel AVL-trær og rød-svarte trær. Du trenger bare å kjenne resultatet (E6)." },
      ]} />

      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretidene i et binært søketre med høyde h" rowNames columns={["Operasjon", "Kjøretid", "Hvorfor"]} rows={[
        ["Tree-Search og Iterative-Tree-Search", "$O(h)$", "går ett nivå ned i hvert steg"],
        ["Tree-Minimum og Tree-Maximum", "$O(h)$", "følger venstre eller høyre barn"],
        ["Tree-Successor og Tree-Predecessor", "$O(h)$", "går enten ned til et løv eller opp mot roten"],
        ["Tree-Insert og Tree-Delete", "$O(h)$", "følger én vei i treet"],
        ["Inorder-Tree-Walk", "$\\Theta(n)$", "besøker hver node én gang"],
      ]} />
      <LectureFold title="Slik finner du kjøretiden til Iterative-Tree-Search">
        <LessonTable label="Hvor mange ganger hver linje kjøres i verste tilfelle" columns={["Linje", "Kode", "Antall ganger", "Hvorfor"]} rows={[
          ["1", <code>{colorPseudo("while x ≠ NIL and k ≠ x.key")}</code>, "$h + 2$", "én test per nivå, pluss testen som stopper"],
          ["2", <code>{colorPseudo("if k < x.key")}</code>, "$h + 1$", "én gang per nivå"],
          ["3 eller 4", <><code>{colorPseudo("x = x.left")}</code> eller <code>{colorPseudo("x = x.right")}</code></>, "$h + 1$", "én av linjene kjøres på hvert nivå"],
          ["5", <code>{colorPseudo("return x")}</code>, "$1$", "kjøres én gang"],
        ]} />
        <LessonCalculation lines={[
          { result: "$(h + 2) + (h + 1) + (h + 1) + 1$", reason: "Legg sammen linjene." },
          { result: "$3h + 5$", reason: "Samle like ledd." },
          { result: "$O(h)$", reason: "Søket kan stoppe før, men aldri gå dypere enn høyden." },
        ]} />
      </LectureFold>
      <LectureFold title="Slik finner du kjøretiden til Inorder-Tree-Walk">
        <LessonCalculation lines={[
          { result: "$T(0) = c$", reason: "Et tomt tre tar konstant tid." },
          { result: "$T(n) = T(k) + T(n - k - 1) + d$", reason: "Venstre deltre har $k$ noder, og høyre har resten uten roten. $d$ er arbeidet i selve noden." },
          { result: "Gjett $T(n) = (c + d)n + c$", reason: "Substitusjonsmetoden." },
          { result: "$(c + d)k + c + (c + d)(n - k - 1) + c + d$", reason: "Sett gjetningen inn for de to deltrærne." },
          { result: "$(c + d)n + c$", reason: "Leddene med $k$ opphever hverandre, og $-(c + d) + c + d = 0$. Gjetningen holder." },
          { result: "$T(n) = \\Theta(n)$", reason: "Behold det største leddet." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e22d-8", "e24d-4", "e25a-4"]} />
    </div>
  );
}

function Heaps() {
  return (
    <div>
      <TopicGoal goal="forklare heap-egenskapen, finne forelder og barn i tabellen, og kjøre Max-Heapify (E1)." why="Max-Heapify er byggesteinen i Build-Max-Heap, Heapsort og prioritetskøer." />
      <Problem problem="Finne og fjerne det største elementet raskt, uten å sortere alt og uten pekere." input="En tabell $A$ med tall." result="En maks-heap, der det største elementet alltid står på plass 1." />
      <h3>Heap-egenskapen</h3>
      <LessonDefinitions definitions={[{ term: "Maks-heap", text: "Et komplett binærtre der hver forelder er minst like stor som barna sine." }]} />
      <HeapPar />
      <CommonMistake>{"Å tro at en heap er et søketre. Heap-egenskapen gjelder bare mellom forelder og barn, ikke mellom søsken. I $\\langle 9, 4, 7\\rangle$ er begge barna mindre enn roten."}</CommonMistake>
      <h3>Lagring i en tabell</h3>
      <p>Treet er komplett, så vi kan lagre det i en tabell uten pekere. Roten står på plass 1.</p>
      <LessonTable label="Plassen til forelder og barn" rowNames columns={["Funksjon", "Gir", "Eksempel med plass 5"]} rows={[
        ["Parent(i)", "$\\lfloor i/2 \\rfloor$", "plass 2"],
        ["Left(i)", "$2i$", "plass 10"],
        ["Right(i)", "$2i + 1$", "plass 11"],
      ]} />
      <p>{rt("Alle tre tar $\\Theta(1)$.")}</p>
      <h3>Max-Heapify: reparer én forelder</h3>
      <p>{rt("Delene under plass $i$ må allerede være heaper. Er $A[i]$ mindre enn et av barna, bytter vi med det største barnet, og fortsetter nedover til den står riktig.")}</p>
      <MaxHeapifySimulation />
      <h3>Hvorfor er det riktig?</h3>
      <p>{rt("Er $A[i]$ størst av $i$, $l$ og $r$, er hele delen under $i$ en heap, og vi er ferdige. Ellers bytter vi $A[i]$ med det største barnet $m$. Nå har plass $i$ den største av de tre verdiene, så bare delen under $m$ kan være feil. Kallet på $m$ retter den på samme måte. Rekursjonen stopper senest i et løv.")}</p>
      <h3>Kjøretid</h3>
      <p>{rt("Max-Heapify er $O(\\lg n)$. Elementet synker høyst ett nivå per kall, og heapen har bare $\\lfloor \\lg n \\rfloor$ nivåer under roten.")}</p>
      <LectureFold title="Slik finner du kjøretiden til Max-Heapify">
        <LessonCalculation lines={[
          { result: "$h = \\lfloor \\lg n \\rfloor$", reason: "Høyden på en heap med $n$ elementer." },
          { result: "$\\Theta(1)$ per nivå", reason: "Sammenlign med to barn, og bytt høyst én gang." },
          { result: "Høyst $h + 1$ nivåer", reason: "Høyst ett kall per nivå." },
          { result: "$T(n) = O(h + 1) = O(\\lg n)$", reason: "Gang sammen, og sett inn høyden." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e23d-1e", "e26a-15"]} />
    </div>
  );
}

function BuildAndPriorityQueue() {
  return (
    <div>
      <TopicGoal goal="kjøre Build-Max-Heap, forklare hvorfor den er $\Theta(n)$, og bruke en heap som prioritetskø (E1)." why="Mange tror at Build-Max-Heap koster $\Theta(n\lg n)$, og eksamen spør om det. Prioritetskøer brukes i Huffman, Prim og Dijkstra." />
      <h3>Build-Max-Heap</h3>
      <Problem problem="Gjøre en vilkårlig tabell om til en heap." input="En tabell $A$ med $n$ tall." result="$A$ er en maks-heap med de samme tallene." />
      <p>Løvene er allerede heaper. Vi kaller derfor Max-Heapify bare på foreldrene, fra den siste til roten.</p>
      <BuildMaxHeapSimulation />
      <p><b>Løkkeinvarianten:</b> {rt("Før hver runde er plassene $i + 1, \\ldots, n$ røtter i maks-heaper. Ved start gjelder det fordi de alle er løv. Barna til $i$ har høyere nummer enn $i$, så Max-Heapify gjør $i$ til rot i en maks-heap, og invarianten holder i neste runde. Når løkken er ferdig, er også plass 1 rot i en maks-heap.")}</p>
      <LectureFold title={rt("Slik finner du at Build-Max-Heap er $\\Theta(n)$")}>
        <p>{rt("En node har høyde $h$ hvis den lengste veien ned til et løv har $h$ kanter. De fleste nodene står lavt, og der er arbeidet lite.")}</p>
        <LessonTable label="Antall noder og arbeid for hver høyde" columns={["Høyde $h$", "Høyst så mange noder", "Arbeid per node"]} rows={[
          ["0 (løv)", "$\\lceil n/2 \\rceil$", "$O(0)$"],
          ["1", "$\\lceil n/4 \\rceil$", "$O(1)$"],
          ["2", "$\\lceil n/8 \\rceil$", "$O(2)$"],
          ["…", "…", "…"],
          ["$\\lfloor \\lg n \\rfloor$", "$\\lceil n/2^{\\lfloor \\lg n \\rfloor + 1} \\rceil$", "$O(\\lg n)$"],
        ]} />
        <LessonCalculation lines={[
          { result: "$T(n) = \\sum_{h=0}^{\\lfloor \\lg n \\rfloor} \\lceil \\frac{n}{2^{h+1}} \\rceil \\, O(h)$", reason: "Antall noder ganger arbeidet, summert over høydene." },
          { result: "$T(n) = O(n \\sum_{h=0}^{\\infty} \\frac{h}{2^h})$", reason: "$\\lceil x \\rceil \\le 2x$ når $x \\ge \\frac{1}{2}$." },
          { result: "$T(n) = O(n)$", reason: "$\\sum_{h \\ge 0} \\frac{h}{2^h} = 2$." },
          { result: "$T(n) = \\Omega(n)$", reason: "Alle foreldrene må behandles." },
          { result: "$T(n) = \\Theta(n)$", reason: "Øvre og nedre grense er like." },
        ]} />
      </LectureFold>
      <h3>Prioritetskø</h3>
      <LessonDefinitions definitions={[{ term: "Prioritetskø", text: "En mengde elementer med nøkler, der vi kan sette inn et element, og hente ut det med størst nøkkel. En maks-heap kan brukes som prioritetskø." }]} />
      <p>{rt("Insert legger det nye elementet nederst og lar det stige opp. Extract-Max henter ut roten, flytter det siste elementet til toppen og reparerer nedover. Her er $A = \\langle 9, 4, 7, 2, 1\\rangle$. Vi setter inn 8, og henter så ut det største.")}</p>
      <PriorityQueueSimulation />
      <p><b>Hvorfor er Increase-Key riktig?</b> {rt("Heapen er gyldig hele veien, bortsett fra at $A[i]$ kan være større enn forelderen. Bytter vi med en mindre forelder, er $A[i]$ større enn begge barna sine, for forelderen var minst like stor som dem. Løkken stopper når forelderen er stor nok, eller i roten, og da er hele heapen gyldig.")}</p>
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretidene til heap-operasjonene" rowNames columns={["Operasjon", "Kjøretid", "Hvorfor"]} rows={[
        ["Build-Max-Heap", "$\\Theta(n)$", "de fleste nodene står lavt"],
        ["Max-Heap-Maximum", "$\\Theta(1)$", "leser $A[1]$"],
        ["Max-Heap-Extract-Max", "$O(\\lg n)$", "flytter siste element til roten, og kjører Max-Heapify"],
        ["Max-Heap-Increase-Key", "$O(\\lg n)$", "stiger høyst $\\lfloor \\lg n \\rfloor$ nivåer"],
        ["Max-Heap-Insert", "$O(\\lg n)$", "legger til nederst, og kaller Increase-Key"],
      ]} />
      <p>{rt("En min-heap har samme operasjoner og kjøretider, med ≥ og ≤ byttet om. Build-Min-Heap er $\\Theta(n)$, Min-Heap-Minimum er $\\Theta(1)$, og Min-Heap-Extract-Min er $O(\\lg n)$.")}</p>
      <CommonMistake>{"Å tro at Build-Max-Heap er $\\Theta(n\\lg n)$. Det er grensen for å sette inn $n$ elementer ett for ett. Build-Max-Heap er $\\Theta(n)$."}</CommonMistake>
      <ExamSection ids={["e22d-11", "e24d-5", "e25d-1"]} />
    </div>
  );
}

function Heapsort() {
  return (
    <div>
      <TopicGoal goal="kjøre Heapsort på et eksempel, forklare hvorfor den er riktig, og finne kjøretiden (E2)." why="Den sorterer på stedet og er aldri verre enn $\Theta(n\lg n)$. Eksamen spør om tabellen etter en runde." />
      <Problem problem="Sortere en tabell på stedet." input="En tabell $A$ med $n$ tall." result="$A$ sortert stigende." />
      <h3>Ideen</h3>
      <p>Gjør tabellen om til en maks-heap. Bytt det største tallet, som står først, med det siste i heapen. Gjør heapen én plass mindre, reparer den fra roten, og gjenta.</p>
      <HeapsortSimulation />
      <h3>Hvorfor er det riktig?</h3>
      <p><b>Løkkeinvarianten:</b> {rt("Før hver runde er $A[1..i]$ en maks-heap med de $i$ minste tallene, og $A[i+1..n]$ er de $n - i$ største, sortert. Byttet setter det største i heapen på plass $i$, så invarianten gjelder for $i - 1$. Når heapen har ett tall, er hele tabellen sortert.")}</p>
      <h3>Kjøretid</h3>
      <LessonTable label="Egenskapene til Heapsort" rowNames columns={["Egenskap", "Heapsort"]} rows={[
        ["Verste tilfelle", "$\\Theta(n \\lg n)$"],
        ["Med bare like nøkler", "$\\Theta(n)$, fordi Max-Heapify aldri bytter"],
        ["På stedet", "ja. Den trenger ingen hjelpetabell"],
        ["Stabil", "nei. Byttene kan endre rekkefølgen av like nøkler"],
      ]} />
      <LectureFold title="Slik finner du kjøretiden til Heapsort">
        <LessonCalculation lines={[
          { result: "$\\Theta(n)$", reason: "Build-Max-Heap kjøres én gang." },
          { result: "$(n - 1) \\cdot O(\\lg n)$", reason: "Hver av de $n - 1$ rundene kaller Max-Heapify." },
          { result: "$O(n \\lg n)$", reason: "Rundene dominerer." },
          { result: "$\\Theta(n \\lg n)$ i verste tilfelle", reason: "Det finnes input som krever så mye arbeid (CLRS 6.4-4)." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e23a-13"]} />
    </div>
  );
}

function Exercise5() {
  return (
    <div>
      <p>Du øver på indekser og egenskaper i en heap, binære søketrær og høyde. Prøv først uten å se på svaret.</p>
      <p>Utelatt er oppgave 4, 5 og 18 (Python), 16 og 20 (sorteringsgrensen, forelesning 4), 17 (dynamisk programmering), 23 (øving 3) og 24–27. Til slutt kommer oppgave 21 og 22 fra øving 4, som handler om hauger.</p>
      <ExamSection ids={["o5-2", "o5-3", "o5-6", "o5-7", "o5-8", "o5-9", "o5-10", "o5-11", "o5-12", "o5-13", "o5-14", "o5-15", "o5-19", "o5-21", "o5-22", "o4-21", "o4-22"]} title="Øvingsoppgaver til forelesning 5" />
    </div>
  );
}

function ExamReview() {
  return (
    <div>
      <h3>Hva passer til hva?</h3>
      <LessonTable label="Heap, binært søketre og Heapsort sammenlignet" rowNames columns={["Oppgave", "Heap", "Binært søketre", "Heapsort"]} rows={[
        ["Hent største", "$\\Theta(1)$", "$O(h)$ med Tree-Maximum", "–"],
        ["Innsetting", "$O(\\lg n)$", "$O(h)$", "–"],
        ["Søk etter en vilkårlig nøkkel", "ikke laget for det", "$O(h)$", "–"],
        ["Skriv ut sortert", "–", "$\\Theta(n)$ med Inorder-Tree-Walk", "$\\Theta(n \\lg n)$"],
        ["Plass", "tabell uten pekere", "pekere i hver node", "på stedet"],
      ]} />

      <h3>Algoritmene</h3>
      <LessonTable label="Kjøretidene" rowNames columns={["Algoritme", "Beste", "Gjennomsnittlig", "Verste"]} rows={[
        ["Max-Heapify", "$\\Theta(1)$", "–", "$\\Theta(\\lg n)$"],
        ["Build-Max-Heap", "$\\Theta(n)$", "$\\Theta(n)$", "$\\Theta(n)$"],
        ["Heapsort", "$\\Theta(n)$ med like nøkler", "$\\Theta(n\\lg n)$", "$\\Theta(n\\lg n)$"],
        ["Max-Heap-Insert og Max-Heap-Extract-Max", "$\\Theta(1)$", "–", "$\\Theta(\\lg n)$"],
        ["Tree-Search", "$\\Theta(1)$", "$\\Theta(\\lg n)$", "$\\Theta(n)$"],
        ["Inorder-Tree-Walk", "$\\Theta(n)$", "$\\Theta(n)$", "$\\Theta(n)$"],
      ]} />
      <p>Snittet for Tree-Search forutsetter ulike nøkler satt inn i tilfeldig rekkefølge, og at vi søker etter en tilfeldig nøkkel i treet. Snittet for Heapsort gjelder ulike nøkler i tilfeldig rekkefølge.</p>

      <h3>Formler</h3>
      <LessonFormulas formulas={[
        { latex: "\\lfloor i/2 \\rfloor", caption: "Forelderen til plass $i$" },
        { latex: "2i \\text{ og } 2i + 1", caption: "Barna til plass $i$" },
        { latex: "h = \\lfloor \\lg n \\rfloor", caption: "Høyden på en heap" },
      ]} />

      <CommonMistake several>
        <ul>
          <li>Å tro at en heap er et binært søketre. I en heap kan begge barna være mindre enn roten.</li>
          <li>{rt("Å tro at Build-Max-Heap er $\\Theta(n \\lg n)$. Den er $\\Theta(n)$.")}</li>
          <li>{rt("Å tro at søk i et binært søketre alltid er $O(\\lg n)$. Sortert innsetting gir høyde $n - 1$, så et søk kan ta $\\Theta(n)$.")}</li>
        </ul>
      </CommonMistake>
    </div>
  );
}

export const LECTURE_ENTRY_5 = {
  no: "5", title: "Rotfestede trestrukturer (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Trær", C: Trees },
    { id: 2, title: "Binære søketrær", C: SearchTrees },
    { id: 3, title: "Hauger", C: Heaps },
    { id: 4, title: "Build-Max-Heap og prioritetskø", C: BuildAndPriorityQueue },
    { id: 5, title: "Heapsort", C: Heapsort },
    { id: 6, title: "Øving 5", C: Exercise5 },
    { id: 7, title: "Eksamensrepetisjon", C: ExamReview },
  ],
};
