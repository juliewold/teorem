// Forelesning 9: Minimale spenntrær. Pensum: kap. 19 (innledningen, 19.1 og 19.3) og kap. 21. Læringsmål I1–I6 og Z1–Z10.
// Rekkefølgen: problemet, snitt og trygge kanter (Generic-MST), disjunkte mengder som verktøy, og så Kruskal og Prim.
// Pseudokodene og kjøretidsargumentene følger lysarkene. Definisjonene og argumentene følger CLRS 19.1, 19.3, 21.1 og 21.2.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonDefinitions, LessonTheorem } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ConnectedComponentsSimulation } from "../../bibliotek/algoritmer/connected-components/Simulering";
import { DisjointSetsSimulation } from "../../bibliotek/algoritmer/disjoint-sets/Simulering";
import { GenericMstSimulation } from "../../bibliotek/algoritmer/generic-mst/Simulering";
import { KruskalSimulation } from "../../bibliotek/algoritmer/kruskal/Simulering";
import { PrimSimulation } from "../../bibliotek/algoritmer/prim/Simulering";
import { SpanningTreeExamples } from "../../bibliotek/spenntraer/Begrepsfigurer";
import { ExamSection } from "../../exams/felles-eksamen";
import { Problem, TopicGoal } from "../shared/TopicIntro";
import { BytteFig, DSKomprimering, KortVsMinFig, SammenlignFig } from "./lec9-figurer";

function SpanningTrees() {
  return (
    <div>
      <TopicGoal goal="forklare spenntre, minimalt spenntre og forskjellen mellom et minimalt spenntre og et korteste-vei-tre (I2)." why="Alle algoritmene i forelesningen leter etter et minimalt spenntre." />
      <Problem problem="Koble sammen alle nodene med minst mulig total vekt, for eksempel kabler, veier eller ledninger." input="En sammenhengende, urettet graf $G$ med en vekt på hver kant. Eksempelet er grafen A–E med 5 noder og 7 kanter." result="Et minimalt spenntre: kanter som kobler alle nodene uten sykler, med lavest total vekt." />
      <LessonDefinitions definitions={[
        { term: "Spenngraf", text: "En delgraf med alle nodene i $G$." },
        { term: "Spennskog", text: "En asyklisk spenngraf, altså en skog." },
        { term: "Spenntre", text: "En sammenhengende spennskog. Et spenntre over $|V|$ noder har $|V| - 1$ kanter." },
        { term: "Minimalt spenntre", text: "Et spenntre $T$ med lavest mulig vekt $w(T) = \\sum_{(u, v) \\in T} w(u, v)$, altså summen av vektene på kantene i treet." },
      ]} />
      <SpanningTreeExamples />
      <p>Når alle vektene er ulike, finnes det nøyaktig ett minimalt spenntre. Er noen vekter like, kan det finnes flere.</p>
      <h3>Minimalt spenntre er ikke korteste vei</h3>
      <KortVsMinFig />
      <LessonTable label="Korteste-vei-tre og minimalt spenntre på samme graf" rowNames columns={["", "Korteste-vei-tre fra A", "Minimalt spenntre"]} rows={[
        ["Minimerer", "avstanden fra A til hver node", "den totale vekten av kantene"],
        ["Total vekt", "$2 + 3 + 5 + 8 = 18$", "$2 + 3 + 4 + 7 = 16$"],
        ["Avstand fra A til E", "$2 + 3 + 8 = 13$", "$2 + 3 + 4 + 7 = 16$"],
      ]} />
      <CommonMistake>Å blande total vekt og avstand. De er ulike mål. Avstanden fra A til E er 16 i det minimale spenntreet bare fordi treet er en kjede fra A til E.</CommonMistake>
    </div>
  );
}

function SafeEdges() {
  return (
    <div>
      <TopicGoal goal="definere snitt, lett kant, trygg kant og når et snitt respekterer $A$. Bruke dette i Generic-MST til å finne en trygg kant (I3, I4)." why="Kruskal og Prim er begge Generic-MST: Hvert steg legger til en trygg kant, og det er grunnen til at de er korrekte." />
      <Problem problem="Bygge et minimalt spenntre én kant om gangen, uten å angre noe som er valgt." input="Den samme grafen A–E. [[vA:$A$]] er kantene vi har valgt så langt, og starter tom." result="[[vA:$A$]] er et minimalt spenntre når den har $|V| - 1$ kanter. Hver kant som legges til, er trygg." />
      <LessonDefinitions definitions={[
        { term: "Snitt", text: "En deling av nodene i $S$ og $V - S$. En kant krysser snittet hvis endene er på hver sin side." },
        { term: "Respekterer", text: "Snittet respekterer [[vA:$A$]] når ingen kant i [[vA:$A$]] krysser snittet." },
        { term: "Lett kant", text: "En kant med lavest vekt blant kantene som krysser snittet." },
        { term: "Trygg kant", text: "En kant som kan legges til [[vA:$A$]], slik at [[vA:$A$]] fortsatt er del av et minimalt spenntre." },
      ]} />
      <LessonTheorem name="Trygge kanter" text="Når [[vA:$A$]] er del av et minimalt spenntre, og snittet respekterer [[vA:$A$]], er en lett kant over snittet trygg." />
      <h3>Generic-MST</h3>
      <p>{rt("Generic-MST er ikke en konkret algoritme. Den finner en trygg kant og legger den til, helt til [[vA:$A$]] er et spenntre.")}</p>
      <GenericMstSimulation />
      <CommonMistake>{rt("Å kalle en lett kant trygg uten å sjekke snittet. Den er garantert trygg bare når snittet respekterer [[vA:$A$]], altså når det ikke krysser noen kant du allerede har valgt.")}</CommonMistake>
      <h3>Hvorfor er den lette kanten trygg? Bytteargumentet</h3>
      <p>{rt("Anta at [[vA:$A$]] er en del av et minimalt spenntre $T$, og at $e = (u, v)$ er en lett kant over snittet.")}</p>
      <ol className="plain">
        <li>{rt("Hvis $e \\in T$, er $e$ trygg. Ellers lager $e$ en sykel sammen med stien i $T$ fra $u$ til $v$.")}</li>
        <li>{rt("Stien krysser snittet i en kant $f \\neq e$. Snittet respekterer [[vA:$A$]], så $f$ er ikke i [[vA:$A$]].")}</li>
        <li>{rt("Bytt $f$ med $e$. Da er $w(e) \\le w(f)$, så det nye treet er ikke tyngre enn $T$. Dermed er $e$ med i et minimalt spenntre.")}</li>
      </ol>
      <BytteFig />
      <ExamSection ids={["e24d-12", "e21d-3", "e19n-5"]} />
    </div>
  );
}

function DisjointSets() {
  return (
    <div>
      <TopicGoal goal="Make-Set, Find-Set og Union i skogen, forklare hvorfor $\text{Find-Set}(u) \neq \text{Find-Set}(v)$ betyr at kanten $(u, v)$ ikke lager en sykel, og hva rang og stikomprimering gjør (I1, Z7, Z8)." why="Kruskal må raskt vite om to noder allerede er koblet sammen. Det er det disjunkte mengder gjør." />
      <Problem problem="Holde styr på hvilke noder som allerede er koblet sammen, uten å lete gjennom hele treet hver gang." input="Noder uten kanter. Operasjonene er Make-Set($x$), Union($x, y$) og Find-Set($x$)." result="Find-Set($x$) gir roten til treet der $x$ ligger. Noder med samme rot er i samme mengde." />
      <p>{rt("Hver mengde er et tre, og roten er representanten. Hver node har en forelderpeker $x.p$ og et rangfelt $x.rank$. Find-Set følger pekerne opp til roten. Derfor er $\\text{Find-Set}(u) = \\text{Find-Set}(v)$ det samme som at $u$ og $v$ er i samme tre.")}</p>
      <LessonTable label="Operasjonene på disjunkte mengder" rowNames columns={["Operasjon", "Gjør", "Kjøretid"]} rows={[
        ["Make-Set($x$)", "ny mengde $\\{x\\}$, med $x$ som rot", "$\\Theta(1)$"],
        ["Find-Set($x$)", "gir roten til treet der $x$ ligger", "$O(\\alpha(n))$ amortisert"],
        ["Link($x, y$)", "kobler to ulike røtter etter rang", "$\\Theta(1)$"],
        ["Union($x, y$)", "Link av røttene til $x$ og $y$", "$O(\\alpha(n))$ amortisert"],
      ]} />
      <DisjointSetsSimulation />
      <h3>Rang: hvilket tre som havner under hvilket</h3>
      <p>Rang er en øvre grense for høyden til noden. Union henger treet med lavest rang under roten til treet med høyest rang. Er rangene like, øker rangen til den nye roten med 1. Intuisjonen er at det lave treet ikke kan gjøre det høye treet høyere.</p>
      <CommonMistake>Å lese rangen som høyden. Find-Set endrer pekerne, men ikke rangene, så rangen kan være større enn høyden.</CommonMistake>
      <h3>Stikomprimering: hopp direkte til roten</h3>
      <p>Find-Set peker alle nodene på stien direkte til roten. Neste Find-Set på en av dem blir kort.</p>
      <DSKomprimering />
      <h3>Connected-Components: finn komponentene</h3>
      <p>Connected-Components gjør hver node til en egen mengde, og slår sammen mengdene for hver kant som binder sammen to ulike mengder. Når den er ferdig, er hver mengde en komponent. Same-Component sjekker om to noder er i samme mengde.</p>
      <ConnectedComponentsSimulation />
      <p>Underveis svarer Same-Component bare for kantene som er behandlet. Etter siste kant svarer den for hele grafen.</p>
      <LectureFold title="Fordypning: Kjøretid for skogen">
        <p>{rt("Med union etter rang og stikomprimering er $m$ operasjoner på $n$ elementer $O(m\\,\\alpha(n))$, og kostnaden per operasjon er amortisert $O(\\alpha(n))$. Connected-Components bruker $O(V + E\\,\\alpha(V))$. Når grafen er fast og vi bare vil finne komponentene, kan DFS gjøre det i $\\Theta(V + E)$. Skogen er nyttig når nye kanter legges til over tid.")}</p>
        <p><b>Ikke pensum:</b> {rt("Analysen bak $O(m\\,\\alpha(n))$. Kjøretiden er det vi bruker.")}</p>
      </LectureFold>
      <ExamSection ids={["e25d-7", "e23d-5"]} />
    </div>
  );
}

function Kruskal() {
  return (
    <div>
      <TopicGoal goal="utføre MST-Kruskal for hånd: sortere kantene, sjekke $\text{Find-Set}(u) \neq \text{Find-Set}(v)$ og slå sammen. Forklare kjøretiden $O(E \lg V)$ på en sammenhengende, enkel graf (I5, Z3, Z6)." why="Hver kant må sjekkes, og skogen fra tema 3 gjør sjekken billig." />
      <Problem problem="Finne et minimalt spenntre ved å ta den letteste kanten som ikke lager en sykel, til vi har et tre." input="Den sammenhengende, urettede grafen A–E med vekter. Kantene sorteres først." result="Kantene i [[vA:$A$]], som er et minimalt spenntre med vekt 16." />
      <p><b>Idé:</b> Gå gjennom kantene fra den letteste. Ta kanten hvis den binder sammen to ulike trær. Hopp over den hvis den lager en sykel.</p>
      <p><b>Sammenhengen med skogen:</b> Hver sjekk er to Find-Set, og hver valgt kant er en Union. Skogen under grafen viser hvilke noder som er i samme tre.</p>
      <KruskalSimulation />
      <h3>Hvorfor er kanten trygg?</h3>
      <p>{rt("La $S$ være treet som $u$ ligger i. Snittet $(S, V - S)$ respekterer [[vA:$A$]], fordi ingen valgt kant går ut av treet. Hadde det funnes en lettere kant over snittet, ville den blitt behandlet før. Da lå endene i ulike trær, så den ville blitt valgt, og endene ville vært i samme tre nå. Derfor er $(u, v)$ en lett kant over snittet, og den er trygg.")}</p>
      <h3>Kjøretid</h3>
      <p>{rt("$O(E \\lg V)$ på en sammenhengende, enkel graf. Sorteringen koster mest.")}</p>
      <LectureFold title="Slik finner du kjøretiden til MST-Kruskal">
        <LessonTable label="Hvor mye hver del av MST-Kruskal koster" columns={["Linje", "Hva som skjer", "Kostnad", "Hvorfor"]} rows={[
          ["1–3", "Make-Set på hver node", "$O(V)$", "$|V|$ operasjoner med konstant tid"],
          ["4–5", "Lag listen, og sorter kantene", "$O(E \\lg E)$", "sortering av $|E|$ kanter"],
          ["6–9", "To Find-Set per kant, og Union for de valgte", "$O(E\\,\\alpha(V))$", "et konstant antall skogoperasjoner per kant"],
        ]} />
        <LessonCalculation lines={[
          { result: "$O(V) + O(E \\lg E) + O(E\\,\\alpha(V))$", reason: "Legg sammen de tre delene." },
          { result: "$O(E \\lg E)$", reason: "Største ledd. Grafen er sammenhengende, så $|V| \\le |E| + 1$." },
          { result: "$O(E \\lg V)$", reason: "En enkel graf har færre enn $|V|^2$ kanter, så $\\lg E = O(\\lg V)$." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e16d-14", "e19a-6", "e24d-1"]} lecture="9" title="Oppgaver som bruker Kruskal" />
    </div>
  );
}

function Prim() {
  return (
    <div>
      <TopicGoal goal="utføre MST-Prim: $\mathit{key}$, $\pi$, køen $Q$ og Extract-Min. Forklare kjøretiden $O(E \lg V)$ med binærhaug og $O(E + V \lg V)$ med Fibonacci-haug, og hvorfor $V$ innsettinger og Build-Min-Heap gir samme totale kjøretid (I6, Z3, Z6)." why="Køen finner den letteste kanten ut fra det voksende treet." />
      <Problem problem="Finne et minimalt spenntre ved å la ett tre vokse fra startnoden $r$." input="Den sammenhengende, urettede grafen med vekter og startnoden $r = A$." result="Kantene $(v, v.\pi)$ for alle noder utenom roten utgjør treet. Rotens forgjenger er NIL. I eksemplet er vekten 16." />
      <p><b>Idé:</b> {rt("Ett tre vokser fra startnoden. Hver gang tar vi ut noden i køen med lavest [[vkey:$\\mathit{key}$]], og legger til den letteste kanten fra treet til den noden.")}</p>
      <PrimSimulation />
      <h3>Tre tall som ikke må forveksles</h3>
      <ul className="plain">
        <li>{rt("[[vm:$w(u, v)$]] er vekten på én kant.")}</li>
        <li>{rt("[[vkey:$v.\\mathit{key}$]] er vekten på den letteste kanten fra treet til $v$.")}</li>
        <li>Totalvekten er summen av vektene på alle kantene i treet.</li>
      </ul>
      <CommonMistake>Å tro at Prim finner korteste vei fra startnoden. Prim velger den letteste kanten ut fra treet, uansett hvor langt unna startnoden den er.</CommonMistake>
      <LectureFold title="Hvorfor er Prim korrekt?">
        <p>{rt("La $S$ være treet, og $u$ noden som tas ut. Kanten $(u.\\pi, u)$ krysser snittet $(S, V - S)$. Den er en lett kant over snittet: En lettere kant $(x, y)$ med $x \\in S$ og $y \\notin S$ ville gitt $y$ lavere key enn $u$, og $y$ ville blitt tatt ut før $u$. Snittet respekterer [[vA:$A$]], siden ingen kant i [[vA:$A$]] går ut av $S$. Dermed er $(u.\\pi, u)$ trygg.")}</p>
      </LectureFold>
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til MST-Prim med ulike køer" rowNames columns={["Kø", "Extract-Min, $V$ ganger", "Decrease-Key, høyst $E$ ganger", "Totalt"]} rows={[
        ["Binærhaug", "$O(V \\lg V)$", "$O(E \\lg V)$", "$O(E \\lg V)$"],
        ["Fibonacci-haug", "$O(V \\lg V)$ amortisert", "$O(E)$ amortisert", "$O(E + V \\lg V)$"],
        ["Tabell, med nabomatrise", "$\\Theta(V^2)$", "$\\Theta(V^2)$, fordi hele raden leses", "$\\Theta(V^2)$"],
      ]} />
      <p>{rt("Med nabomatrise og lineært søk leser hver av de $V$ rundene én matriserad og søker etter minste key.")}</p>
      <LectureFold title={rt("Slik finner du kjøretiden, og hvorfor $V$ innsettinger er like bra som Build-Min-Heap")}>
        <p>{rt("Linje 6–7 fyller køen med alle $V$ nodene. Lysarkene gjør det med $V$ Min-Heap-Insert, og hver koster $O(\\lg V)$, altså $O(V \\lg V)$ totalt. Build-Min-Heap bygger den samme køen i $O(V)$. Det er en raskere oppbygging, men den endrer ikke totalen.")}</p>
        <p><b>Binærhaug:</b> {rt("Extract-Min kjøres $V$ ganger, og koster $O(V \\lg V)$. Decrease-Key kjøres høyst én gang per kant, når den første av endene tas ut, og koster $O(E \\lg V)$. Fordi grafen er sammenhengende, er $V \\le E + 1$, så $O(V \\lg V)$ er høyst $O(E \\lg V)$. Totalen er $O(E \\lg V)$, både med $V$ innsettinger og med Build-Min-Heap.")}</p>
        <p><b>Fibonacci-haug:</b> {rt("Extract-Min tar amortisert $O(\\lg V)$, og Decrease-Key tar amortisert $O(1)$. Totalen blir $O(V \\lg V + E) = O(E + V \\lg V)$.")}</p>
        <p><b>Ikke pensum:</b> Hvordan en Fibonacci-haug virker inni.</p>
      </LectureFold>
      <ExamSection ids={["e26a-16", "e17a-6", "e22a-4"]} />
    </div>
  );
}

function Comparison() {
  return (
    <div>
      <TopicGoal goal="forklare forskjellen i grådige valg, datastruktur og kjøretid for Prim og Kruskal på samme graf (I5, I6, Z5)." why="Eksamensoppgaver spør ofte hvilken algoritme som passer, og hva den bruker." />
      <SammenlignFig />
      <p><b>Intuitivt:</b> Kruskal tar kanter fra hele grafen og slår sammen små trær. Prim bygger ett tre som vokser fra startnoden, og tar alltid den letteste kanten ut fra treet.</p>
      <LessonTable label="MST-Kruskal og MST-Prim" rowNames columns={["", "MST-Kruskal", "MST-Prim"]} rows={[
        ["Grådig valg", "letteste kant i hele grafen som ikke lager en sykel", "letteste kant ut fra treet"],
        ["Starter med", "alle kantene, sortert", "én startnode"],
        ["Datastruktur", "disjunkte mengder (skog)", "prioritetskø (binærhaug)"],
        ["Kjøretid", "$O(E \\lg V)$", "$O(E \\lg V)$ med binærhaug"],
        ["Passer best", "når alle kantene er gitt på forhånd", "når en startnode er gitt, og når grafen er tett: Nabomatrise gir $\\Theta(V^2)$"],
        ["Usammenhengende graf", "gir en minimal spennskog", "dekker bare komponenten til startnoden"],
      ]} />
      <CommonMistake>Å regne med at Prim dekker en usammenhengende graf. Ett tre fra startnoden når bare startnodens komponent. Kruskal gir en minimal spennskog.</CommonMistake>
      <ExamSection ids={["e24a-2", "e23d-10"]} />
    </div>
  );
}

function Exercise() {
  return (
    <div>
      <p>Øvingen handler om disjunkte mengder, minimale spenntrær, Generic-MST, Kruskal, Prim og en splitt-og-hersk-oppgave om minimale spenntrær. Kortene følger løsningsforslaget lf-09.</p>
      <p>Disse er ikke med som kort: refleksjonen (oppgave 1), kodeoppgavene (9, 10, 14, 15) og tekstsvarene (13, 17, 19, 20). Tekstsvarene løses med temaene over.</p>
      <ExamSection ids={["o9-2", "o9-3", "o9-4", "o9-5", "o9-6", "o9-7", "o9-8", "o9-11", "o9-12", "o9-16", "o9-18"]} title="Øving 9" />
    </div>
  );
}

function Review() {
  return (
    <div>
      <h3>Begreper</h3>
      <LessonTable label="Begrepene i forelesningen" rowNames columns={["Begrep", "Hva det betyr"]} rows={[
        ["Spenntre", "sammenhengende spennskog med $|V| - 1$ kanter"],
        ["Snitt", "deling av nodene i $S$ og $V - S$. En kant krysser snittet når endene er på hver sin side"],
        ["Lett kant", "kant med lavest vekt over et snitt"],
        ["Trygg kant", "kant som kan legges til [[vA:$A$]] uten at [[vA:$A$]] slutter å være del av et minimalt spenntre"],
        ["Rot", "noden som peker på seg selv i skogen, og som Find-Set gir"],
      ]} />
      <h3>Kjøretider</h3>
      <LessonTable label="Kjøretidene i forelesningen" rowNames columns={["Algoritme", "Kjøretid"]} rows={[
        ["Make-Set og Link", "$\\Theta(1)$"],
        ["Find-Set og Union", "$O(\\alpha(n))$ amortisert, og $O(m\\,\\alpha(n))$ for $m$ operasjoner"],
        ["Connected-Components", "$O(V + E\\,\\alpha(V))$"],
        ["MST-Kruskal", "$O(E \\lg V)$"],
        ["MST-Prim, binærhaug", "$O(E \\lg V)$"],
        ["MST-Prim, Fibonacci-haug", "$O(E + V \\lg V)$"],
        ["MST-Prim, nabomatrise", "$\\Theta(V^2)$"],
      ]} />
      <Reminder>{rt("En lett kant over et snitt som respekterer [[vA:$A$]], er trygg. Kruskal og Prim velger snittet på hver sin måte.")}</Reminder>
      <Reminder>Skal du finne et maksimalt spenntre, bytter du fortegn på vektene eller sorterer kantene synkende.</Reminder>
      <CommonMistake several>
        <ul>
          <li>{rt("Å kalle enhver lett kant trygg. Snittet må respektere [[vA:$A$]].")}</li>
          <li>Å bruke Prim på en usammenhengende graf og vente et tre for hver komponent. Prim dekker bare startnodens komponent, mens Kruskal gir en skog.</li>
          <li>Å lese rangen som høyden. Rangen er bare en øvre grense for høyden.</li>
          <li>{rt("Å lese $v.\\mathit{key}$ som total vekt. Den gjelder én kant, og total vekt er summen av alle kantene i treet.")}</li>
          <li>Å bruke et minimalt spenntre til å finne korteste vei. Avstand fra A og total vekt måles ulikt.</li>
        </ul>
      </CommonMistake>
      <p className="small muted">Eksamensoppgavene står under temaene 2–6.</p>
    </div>
  );
}

export const LECTURE_ENTRY_9 = {
  no: "9", title: "Minimale spenntrær (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Spenntre og minimalt spenntre", C: SpanningTrees },
    { id: 2, title: "Snitt, lette kanter og trygge kanter", C: SafeEdges },
    { id: 3, title: "Disjunkte mengder", C: DisjointSets },
    { id: 4, title: "Kruskal", C: Kruskal },
    { id: 5, title: "Prim", C: Prim },
    { id: 6, title: "Kruskal og Prim sammenlignet", C: Comparison },
    { id: 7, title: "Øving 9", C: Exercise },
    { id: 8, title: "Eksamensrepetisjon", C: Review },
  ],
};
