// Forelesning 8: Traversering av grafer. Pensum: innledningen til del VI, kap. 20 (CLRS) og appendiks F.
// Læringsmål H1–H9 står i oversikten. Én graf går gjennom forelesningen: A–F. Pseudokodene er lysarkenes.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonDefinitions, LessonTheorem } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { BfsSimulation } from "../../bibliotek/algoritmer/bfs/Simulering";
import { BfsPrintPathSimulation } from "../../bibliotek/algoritmer/bfs-print-path/Simulering";
import { DfsSimulation } from "../../bibliotek/algoritmer/dfs/Simulering";
import { PriorityTraversalSimulation } from "../../bibliotek/algoritmer/priority-traversal/Simulering";
import { SccSimulation } from "../../bibliotek/algoritmer/strongly-connected-components/Simulering";
import { TopologicalSortSimulation } from "../../bibliotek/algoritmer/topological-sort/Simulering";
import { GraphRepresentations } from "../../bibliotek/algoritmer/graph-representations/Figur";
import { pageText as rt } from "../../bibliotek/graftraversering/tekst";
import { ExamSection } from "../../exams/felles-eksamen";
import { TopicGoal } from "../shared/TopicIntro";
import { AvstandMotTid, Kanttyper, RettetUrettet, SterkKomponent, TreKoer } from "./lec8-figurer";
import { SimSCCFeil } from "./lec8-scc-feil";

function Representations() {
  return (
    <div>
      <TopicGoal goal="skille rettet og urettet graf, og lese en graf som nabolister og nabomatrise." why="alle traverseringene i forelesningen går gjennom én av disse to representasjonene." />
      <RettetUrettet />
      <p><b>Sti:</b> kanter etter hverandre.</p>
      <p><b>Sykel:</b> en lukket sti med minst én kant, der start- og sluttnoden er den eneste gjentatte noden. I en urettet graf må kantene være ulike.</p>
      <h3>Samme graf, to representasjoner</h3>
      <GraphRepresentations />
      <p>Nabolister lagrer bare kantene. Nabomatrisen har en celle for hvert par av noder, også der det ikke finnes kant.</p>
      <LessonTable label="Nabolister og nabomatrise" rowNames columns={["", "Nabolister", "Nabomatrise"]} rows={[
        ["Minnebruk", "$\\Theta(V + E)$", "$\\Theta(V^2)$"],
        ["Finn alle kantene", "$\\Theta(V + E)$", "$\\Theta(V^2)$"],
        ["Finnes kanten $(u, v)$?", "$O(V)$ i verste fall", "$\\Theta(1)$"],
      ]} />
      <p>{rt("Traversering leser nabolisten $\\mathrm{Adj}[u]$. Én bestemt kant sjekkes med $A[u, v]$.")}</p>
      <ExamSection ids={["e24a-10", "o8-10", "o8-11"]} />
    </div>
  );
}

function GeneralTraversal() {
  return (
    <div>
      <TopicGoal goal="forklare hvordan kø, stakk og nøkkel påvirker rekkefølgen." why="valg av uttaksregel endrer hvilken node som behandles først, og dermed traverseringstreet." />
      <p><b>Idé:</b> {rt("hold en mengde [[Q:$Q$]] med noder som er oppdaget, men ikke behandlet. Ta ut én, sjekk naboene, og legg til de nye.")}</p>
      <p><b>Traverseringstre (H8):</b> {rt("kantene der en node først oppdages, altså [[pi:$\\pi$]]-pekerne. BFS gir ett tre fra startnoden. DFS gir en skog, fordi den starter et nytt tre i hver hvit node.")}</p>
      <h3>Tre måter å velge neste node</h3>
      <TreKoer />
      <ul className="plain">
        <li><b>FIFO (kø):</b> den eldste tas ut først. Gir BFS.</li>
        <li><b>LIFO (stakk):</b> den nyeste tas ut først. Gir DFS.</li>
        <li><b>Nøkkel (prioritetskø):</b> den med lavest nøkkel tas ut først, uavhengig av når den kom inn. Gir H9, Prim og Dijkstra.</li>
      </ul>
      <h3>Vilkårlig prioritetskø (H9)</h3>
      <p>Her tas noden med lavest tall ut først. Appendiks F beskriver varianten uten pseudokode. Simuleringen bruker tallene som prioritet.</p>
      <PriorityTraversalSimulation />
      <p>{rt("I appendiks F setter MST-Prim og Dijkstra alle noder i $Q$ først og velger neste node etter nøkkel. Dette tas opp i forelesning 9 og 10.")}</p>
      <LectureFold title="Fordypning: Hvorfor finner vi alle nåbare noder?">
        <p>Hvis en sti fra start ender i en uoppdaget node, må den ha en første kant fra en oppdaget node til en uoppdaget node. Når alle oppdagede noder er behandlet, må den kanten være undersøkt, og målnoden oppdaget.</p>
      </LectureFold>
      <LectureFold title="Fordypning: Kjøretid med prioritetskø">
        <p>{rt("En binærhaug lagres i en tabell. Innsetting og uttak reparerer haugordenen langs én sti i treet. Med faste prioriteter settes hver nådd node inn og tas ut én gang. Inkludert initialisering og skanning av nabolister er en øvre grense $O(E + V\\lg(V+1))$. Hvis en variant også oppdaterer prioritet høyst én gang per undersøkte kant, kommer det opptil $O(E\\lg(V+1))$ i tillegg.")}</p>
      </LectureFold>
      <ExamSection ids={["e25d-6", "e18a-6", "e22a-5", "o8-7", "o8-8"]} />
    </div>
  );
}

function BreadthFirstSearch() {
  return (
    <div>
      <TopicGoal goal={rt("kjøre BFS for hånd, og bruke $d$ og $\\pi$ til å finne korteste vei i antall kanter.")} why="BFS er den enkleste måten å finne korteste vei i en graf uten vekter." />
      <p>{rt("BFS finner antall kanter i korteste sti fra $s$ til hver nåbar node, og lagrer én forgjenger per node.")}</p>
      <BfsSimulation />
      <p><b>Korteste vei:</b> {rt("[[d:$d$]] er antall kanter fra $A$. Følg [[pi:$\\pi$]] bakover: $\\pi[D] = C$ og $\\pi[C] = A$, så stien er $A \\to C \\to D$. En unåbar node beholder $\\infty$ og har ingen forgjenger.")}</p>
      <h3>Skriv ut stien (PRINT-PATH)</h3>
      <p>{rt("Kallene går bakover $D, C, A$. $A$ skrives ut i basistilfellet, og $C$ og $D$ skrives ut på vei tilbake.")}</p>
      <BfsPrintPathSimulation />
      <CommonMistake>Å bruke BFS når kantene har ulike vekter. BFS minimerer antall kanter. Med like vekter gir det også korteste vei i vekt, men med ulike vekter må vi bruke Dijkstra (forelesning 10).</CommonMistake>
      <LectureFold title={rt("Fordypning: Hvorfor er $d$ lik korteste avstand?")}>
        <ol className="plain">
          <li>{rt("Køen har $d$-verdier i ikke-synkende rekkefølge, og forskjellen mellom første og siste er høyst 1.")}</li>
          <li>{rt("Når [[v:$v$]] oppdages fra [[u:$u$]], settes $v.d = u.d + 1$.")}</li>
          <li>{rt("Hvis en kortere sti til $v$ fantes, ville forgjengeren på den stien vært tatt ut tidligere. Da ville $v$ allerede blitt oppdaget med den kortere avstanden.")}</li>
        </ol>
      </LectureFold>
      <h3>Kjøretid</h3>
      <p>{rt("Med nabolister $\\Theta(V + E)$. Med nabomatrise $\\Theta(V^2)$, fordi hver nådd node skanner en rad med $V$ plasser.")}</p>
      <LectureFold title="Slik finner du kjøretiden til BFS">
        <p>Vi antar at alle noder nås. Linjenumrene er de samme som i simuleringen.</p>
        <LessonTable label="Hvor mange ganger hver del av BFS kjøres" columns={["Linje", "Hva som skjer", "Antall ganger", "Hvorfor"]} rows={[
          ["1–4", "Hver node unntatt $s$ blir hvit, med $d = \\infty$ og $\\pi = \\text{NIL}$", "$|V| - 1$", "én gang per node"],
          ["10", "Testen $Q \\neq \\emptyset$", "$|V| + 1$", "én test per node som køes, pluss én som stopper"],
          ["11", "Ta $u$ ut av køen", "$|V|$", "hver node køes og tas ut høyst én gang"],
          ["12", "Gå gjennom naboene til $u$", "$\\Theta(E)$", "summen av gradtallene er $\\Theta(E)$"],
          ["13–17", "Er $v$ hvit, oppdages den og legges i køen", "$\\Theta(E)$", "én test per kant. Oppdagelsen skjer høyst $|V|$ ganger"],
          ["18", "$u$ blir svart", "$|V|$", "én gang per node"],
        ]} />
        <LessonCalculation lines={[
          { result: "$(|V| - 1) + (|V| + 1) + |V| + |V| + \\Theta(E) + \\Theta(E)$", reason: "Linje 1–4, 10, 11 og 18, og så linje 12 og 13–17." },
          { result: "$4|V| + \\Theta(E)$", reason: "Legg sammen leddene for nodene." },
          { result: "$\\Theta(V + E)$", reason: "Konstanter teller ikke." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e24a-7", "e26a-1", "e17d-1a", "o8-12", "o8-15", "o8-5"]} />
    </div>
  );
}

function DepthFirstSearch() {
  return (
    <div>
      <TopicGoal goal={rt("utføre DFS for hånd: sette $d$- og $f$-tider og bygge DFS-skogen.")} why="DFS ligger bak kantklassifisering, topologisk sortering og sterke komponenter." />
      <p>Full DFS prøver alle noder som røtter og gir en skog med forgjengere, oppdagelsestider og sluttider.</p>
      <DfsSimulation />
      <h3>Avstand mot tidspunkt</h3>
      <p>{rt("I BFS er [[d:$d$]] antall kanter fra $A$. I DFS er [[d:$d$]] og [[f:$f$]] klokkeslett. $A$ får $d = 1$ og $f = 10$.")}</p>
      <AvstandMotTid />
      <LessonTheorem name="Parentesteoremet" text="For to noder $u$ og $v$ er tidsintervallene fra $d$ til $f$ enten helt atskilt, eller så ligger det ene helt inne i det andre. Ligger intervallet til $v$ inne i intervallet til $u$, er $v$ en etterkommer av $u$." />
      <p>{rt("$B$ (2–7) inneholder $C$ (3–6), så $C$ er etterkommer av $B$. $E$ (8–9) er atskilt fra $B$.")}</p>
      <p><code>(A (B (C (D D) C) B) (E E) A) (F F)</code></p>
      <h3>DFS med stakk</h3>
      <p>Hver ramme på stakken husker noden og neste nabo. Stakken erstatter rekursjonen, og kjøretiden er uendret.</p>
      <LectureFold title="Slik erstatter en stakk rekursjonen">
        <ol className="plain">
          <li>Legg en ramme for hver ny hvit rot på stakken. Registrer oppdagelsestid og farge.</li>
          <li>Les neste nabo fra rammen øverst og flytt nabopekeren fram. Hvis naboen er hvit, sett forgjengeren og legg en ny ramme for naboen øverst.</li>
          <li>Når rammen øverst er ferdig med alle naboene, registrer sluttid, farg noden svart og ta av rammen. Når stakken er tom, fortsetter den ytre løkken.</li>
        </ol>
        <p>{rt("Stakken bruker $O(V)$ plass, og kjøretiden er $\\Theta(V + E)$ med nabolister.")}</p>
      </LectureFold>
      <LectureFold title="Fordypning: Hvit-sti-teoremet">
        <LessonTheorem name="Hvit-sti-teoremet" text="I DFS-skogen er $v$ en etterkommer av $u$ hvis og bare hvis det finnes en sti fra $u$ til $v$ med bare hvite noder rett før $u$ blir grå." />
        <p>{rt("I eksemplet er $B$, $C$ og $D$ hvite når $B$ blir grå, og $B \\to C \\to D$ viser at $D$ er etterkommer av $B$.")}</p>
      </LectureFold>
      <h3>Kjøretid</h3>
      <p>{rt("$\\Theta(V + E)$ med nabolister. Full DFS besøker alle noder og skanner hver liste én gang. Med nabomatrise blir det $\\Theta(V^2)$.")}</p>
      <LectureFold title="Slik finner du kjøretiden til DFS">
        <p>Linjenumrene er de samme som i simuleringen. V1 til V10 er linjene i DFS-Visit.</p>
        <LessonTable label="Hvor mange ganger hver del av DFS kjøres" columns={["Linje", "Hva som skjer", "Antall ganger", "Hvorfor"]} rows={[
          ["1–3", "Hver node blir hvit, med $\\pi = \\text{NIL}$", "$|V|$", "én gang per node"],
          ["4", "Klokken settes til 0", "$1$", "kjøres én gang"],
          ["5–7", "Er $u$ hvit, kalles DFS-Visit", "$|V|$", "én test per node"],
          ["V1–V3", "$u$ får starttid og blir grå", "$|V|$", "DFS-Visit kalles én gang per node"],
          ["V4–V7", "Gå gjennom naboene, og besøk de hvite", "$\\Theta(E)$", "summen av gradtallene er $\\Theta(E)$"],
          ["V8–V10", "$u$ får sluttid og blir svart", "$|V|$", "én gang per node"],
        ]} />
        <LessonCalculation lines={[
          { result: "$|V| + 1 + |V| + |V| + |V| + \\Theta(E)$", reason: "Linje 1–3, 4, 5–7, V1–V3 og V8–V10, og så V4–V7." },
          { result: "$4|V| + 1 + \\Theta(E)$", reason: "Legg sammen leddene for nodene." },
          { result: "$\\Theta(V + E)$", reason: "Konstanter teller ikke." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e16d-2", "e24d-6", "o8-14", "o8-16"]} />
    </div>
  );
}

function EdgeTypes() {
  return (
    <div>
      <TopicGoal goal="klassifisere en kant i DFS som tre-kant, bakoverkant, forover-kant eller kryss-kant." why="en rettet graf har en sykel akkurat når DFS finner en bakoverkant." />
      <p>{rt("Når DFS sjekker kanten $u \\to v$, avgjør fargen til [[v:$v$]] typen. Fargene er de samme som i simuleringen av DFS.")}</p>
      <Kanttyper />
      <Reminder>{rt("En rettet graf er en DAG akkurat når DFS ikke finner noen bakoverkanter. En løkke $u \\to u$ er en bakoverkant.")}</Reminder>
      <LectureFold title="Fordypning: Hvorfor avslører DFS enhver rettet sykel?">
        <p>{rt("Velg den første noden $v$ på en sykel som oppdages. Resten av sykelen er hvit da, så hvit-sti-teoremet gjør forgjengeren til $v$ på sykelen til en etterkommer. Kanten tilbake til $v$ blir derfor en bakoverkant.")}</p>
      </LectureFold>
      <ExamSection ids={["e18d-10", "o8-23", "o8-24"]} />
    </div>
  );
}

function TopologicalSorting() {
  return (
    <div>
      <TopicGoal goal="forklare hva en DAG er, og sortere en DAG topologisk med DFS." why="en topologisk rekkefølge respekterer avhengigheter, for eksempel når pakker må installeres i riktig rekkefølge." />
      <LessonDefinitions definitions={[
        { term: "DAG", text: "En rettet graf uten sykler." },
        { term: "Topologisk sortering", text: "En rekkefølge av nodene i en DAG der alle piler peker framover." },
      ]} />
      <p>{rt("I eksemplet betyr pilen skjorte $\\to$ slips at skjorten må tas på før slipset. Flere rekkefølger kan være gyldige.")}</p>
      <TopologicalSortSimulation />
      <p><b>Hvordan listen bygges:</b> {rt("Hver gang en node blir ferdig ([[f:$f$]]), settes den først i listen. Den som ble ferdig sist, står først.")}</p>
      <p><b>Hvorfor virker det?</b> {rt("En pil $u \\to v$ gir $v.f < u.f$, fordi $v$ må bli ferdig før $u$. En grå $v$ ville gitt en bakoverkant, altså en sykel.")}</p>
      <p><b>Kjøretid:</b> {rt("$\\Theta(V + E)$ med nabolister, siden hver innsetting først i den lenkede listen tar konstant tid.")}</p>
      <CommonMistake>Å prøve å sortere en graf med en sykel. Den kan ikke sorteres, fordi den første noden i sykelen må komme før seg selv.</CommonMistake>
      <ExamSection ids={["e26a-17", "e19n-4", "e21d-2", "o8-13", "o8-4"]} />
    </div>
  );
}

function StrongComponents() {
  return (
    <div>
      <TopicGoal goal="forklare forskjellen på sammenheng og sterk sammenheng, og finne sterke komponenter med to DFS." why="sterke komponenter samler noder som kan nå hverandre begge veier. Komponentgrafen er asyklisk." />
      <p><b>Intuisjon:</b> {rt("$a$, $b$ og $c$ kan nå hverandre i ring, så de er én sterk komponent. Fra $c$ kan vi gå til $d$, men det er ingen vei tilbake. Derfor er $d$ en egen komponent.")}</p>
      <SterkKomponent />
      <p><b>Snudd graf:</b> {rt("$G^T$ har de samme nodene som $G$, men alle kantene er snudd. Komponentene er de samme i $G$ og $G^T$.")}</p>
      <SccSimulation />
      <h3>Hvorfor trengs første DFS?</h3>
      <p>{rt("Start den andre DFS-en på node $8$ i stedet for på den med størst [[f:$f$]], og se hva som skjer.")}</p>
      <SimSCCFeil />
      <LectureFold title="Fordypning: Hvorfor virker det?">
        <p>{rt("Noden med størst $f$ ligger i en komponent uten innkommende kanter fra andre komponenter. I $G^T$ peker den ikke ut, så DFS fra den finner nøyaktig sin komponent.")}</p>
      </LectureFold>
      <p><b>Kjøretid:</b> {rt("$\\Theta(V + E)$ med nabolister: to DFS, og én gjennomgang for å snu kantene.")}</p>
      <ExamSection ids={["e25d-10", "o8-17", "o8-18", "o8-19", "o8-20"]} />
    </div>
  );
}

function Exercise() {
  return (
    <div>
      <p>Øvingen handler om nabolister og nabomatriser, BFS og DFS, topologisk sortering, sterke komponenter og kantklassifisering.</p>
      <p>Disse er ikke med som kort: refleksjon (1), kodeoppgaver (6, 9, 22), anvendelser (21, 25) og diskusjoner (26, 27). Oppgave 2 og 3 er utelatt, fordi figurene i den arkiverte øvingen ikke stemmer entydig med fasiten.</p>
      <ExamSection ids={["o8-4", "o8-5", "o8-7", "o8-8", "o8-10", "o8-11", "o8-12", "o8-13", "o8-14", "o8-15", "o8-16", "o8-17", "o8-18", "o8-19", "o8-20", "o8-23", "o8-24"]} title="Øving 8" />
    </div>
  );
}

function Review() {
  return (
    <div>
      <h3>Kanttyper i DFS</h3>
      <LessonTable label="Kanttyper i DFS" rowNames columns={["Kanttype", "Naboen $v$ er"]} rows={[
        ["Tre-kant", "hvit"],
        ["Bakoverkant", "grå"],
        ["Forover-kant", "svart, og $d[v] > d[u]$"],
        ["Kryss-kant", "svart, og $d[v] < d[u]$"],
      ]} />
      <h3>Kjøretid og nøkkelidé</h3>
      <LessonTable label="Algoritmene i forelesningen" rowNames columns={["Algoritme", "Kjøretid", "Nøkkelidé"]} rows={[
        ["BFS", "$\\Theta(V + E)$", "FIFO-kø. Korteste vei uten vekter."],
        ["DFS", "$\\Theta(V + E)$", "LIFO-stakk. $d$- og $f$-tider."],
        ["Print-Path", "$\\Theta(k)$", "Følg $\\pi$ bakover fra målnoden. $k$ er antall noder på stien."],
        ["Topologisk sortering", "$\\Theta(V + E)$", "DFS, og sett hver ferdig node først."],
        ["Sterke komponenter", "$\\Theta(V + E)$", "DFS på $G$, snu kantene, og DFS etter synkende $f$."],
      ]} />
      <Reminder>{rt("Med nabolister har BFS og DFS samme kjøretid. Forskjellen er køen eller stakken, og resultatet: avstander, eller $d$- og $f$-tider.")}</Reminder>
      <CommonMistake several>
        <ul>
          <li>Å bruke BFS til korteste vei med ulike vekter. BFS gir korteste vei bare uten vekter, eller med like vekter.</li>
          <li>{rt("Å lese $d$ i DFS som en avstand. Det er et klokkeslett.")}</li>
          <li>{rt("Å glemme å sammenligne $d$ når naboen er svart. Hvit nabo gir tre-kant, og grå gir bakoverkant (sykel). Svart kan være begge de to andre.")}</li>
          <li>{rt("Å sortere topologisk etter synkende $d$. Det skal være synkende $f$ (28. november 2019, oppgave 4).")}</li>
          <li>Å svare «kø» på DFS uten rekursjon. Skriv stakk (17. desember 2016, oppgave 2).</li>
          <li>Å tro at BFS alltid besøker alle noder. I en urettet graf besøker den bare nodene i startnodens komponent (15. august 2018, oppgave 6).</li>
          <li>Å tro at en DAG med en hamiltonsti har flere topologiske sorteringer. Den har bare én (3. august 2026, oppgave 17).</li>
          <li>Å tro at en ny kant kan gi flere sterke komponenter. Antallet kan gå ned, men aldri opp (15. desember 2025, oppgave 10).</li>
        </ul>
      </CommonMistake>
      <ExamSection ids={["e17d-1a", "e18a-6", "e16d-2", "e18d-10", "e19n-4", "e24d-6", "e25d-6", "e25d-10", "e26a-1", "e26a-17"]} title="Eksamensoppgaver" />
    </div>
  );
}

export const LECTURE_ENTRY_8 = {
  no: "8", title: "Traversering av grafer (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Grafer og representasjoner", C: Representations },
    { id: 2, title: "Generell traversering", C: GeneralTraversal },
    { id: 3, title: "Bredde-først-søk (BFS)", C: BreadthFirstSearch },
    { id: 4, title: "Dybde-først-søk (DFS)", C: DepthFirstSearch },
    { id: 5, title: "Kantklassifisering", C: EdgeTypes },
    { id: 6, title: "Topologisk sortering", C: TopologicalSorting },
    { id: 7, title: "Sterke komponenter", C: StrongComponents },
    { id: 8, title: "Øving 8", C: Exercise },
    { id: 9, title: "Eksamensrepetisjon", C: Review },
  ],
};
