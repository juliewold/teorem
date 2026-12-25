// ---------- Forelesning 10: Korteste vei fra én til alle ----------
// Pensum: CLRS 4. utgave kap. 22 (innledning og 22.1–22.3) og pensumheftet. Læringsmål J1–J11 og Z1–Z10.
// Temarekkefølgen er lysarkenes (agendaen på lysark 21): problemet, RELAX, DAG-Shortest-Paths, Bellman-Ford, Dijkstra, sammenligning.
// Tema-ID-ene følger rekkefølgen (1–8). DAG har ID 3 og Bellman-Ford ID 4, men progresjon er lagret under de gamle nøklene
// (DAG 4, Bellman-Ford 3), så de beholdes som progressId. Læringsmål og eksamenskort bruker de nye ID-ene.
// Pseudokodene følger lysarkene for forelesning 10. Algoritmene og simuleringene ligger i fagbiblioteket.
// Samme moteksempel for negative kanter i Dijkstra gjennom hele forelesningen: s → a (3), s → b (2), a → b (−2), b → c (1).
import { DijkstraTopic } from "./lec10-dijkstra";
import { ExamSection } from "../../exams/felles-eksamen";
import { NegKantFig, BfRundeFig, PrimDijkstraGrafFig, MstSpFig, BfsDjFig, DecisionFig, TopoFig, BensinFig } from "./lec10-figurer";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { NEGATIVE_CYCLE_EXAMPLE } from "../../bibliotek/algoritmer/bellman-ford/eksempler";
import { BellmanFordSimulation } from "../../bibliotek/algoritmer/bellman-ford/Simulering";
import { DagSimulation } from "../../bibliotek/algoritmer/dag-shortest-paths/Simulering";
import { DIJKSTRA_FACTS } from "../../bibliotek/algoritmer/dijkstra/fakta";
import { INITIALIZE_CODE } from "../../bibliotek/algoritmer/initialize-single-source/pseudokode";
import { RelaxSimulation } from "../../bibliotek/algoritmer/relax/Simulering";
import { FastestWayFigure, MinimumFigure, NegativeCyclesFigure, ShortestPathTreeFigure } from "../../bibliotek/korteste-vei/Begrepsfigurer";
import { pathText } from "../../bibliotek/korteste-vei/formler";
import { markedText } from "../../bibliotek/korteste-vei/tekst";
import { Problem, TopicGoal } from "../shared/TopicIntro";

const DIJKSTRA_TIME = `${DIJKSTRA_FACTS.runtimes[0].time} med binærhaug. ${DIJKSTRA_FACTS.runtimes[1].time} med Fibonacci-haug`;

export const LECTURE10 = {
  no: "10", title: "Korteste vei fra én til alle (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Problemet og korteste-vei-tre", C: function T10t1() {
        return (
          <div>
            <TopicGoal goal={pathText("forklare korteste vei, avstanden $\\delta(s, v)$ og de fire variantene av problemet (J1, J2). Forklare korteste-vei-tre (J5), og når negative kanter eller sykler gjør problemet vanskelig (J3, J4).")} why={pathText("Algoritmene i forelesningen løser samme problem. På eksamen avgjøres valget av algoritme ofte av forutsetningene.")} />
            <Problem problem={markedText("Finn korteste vei fra én startnode s til alle andre noder i en rettet graf med vekter.")} input={markedText("En rettet graf G = (V, E), vekter w og startnoden s. Eksemplet er raskeste vei fra hjem (s) til skolen (t).")} result={markedText("For hver node v: avstanden δ(s, v) og forgjengeren v.π. Forgjengerne danner et korteste-vei-tre.")} />
            <FastestWayFigure />
            <p><b>Avstand:</b> {pathText("$\\delta(s, v)$ er summen av kantvektene på den letteste veien fra $s$ til $v$. Det er vekt som teller, ikke antall kanter.")}</p>
            <h3>Varianter av problemet (J1)</h3>
            <LessonTable label="Varianter av korteste vei-problemet" rowNames columns={["Variant", "Spørsmål", "Hvor i forelesningen"]} rows={[
              ["Én til alle", "Fra én node til alle andre", "Denne forelesningen"],
              ["Alle til én", "Fra alle noder til én", "Snu alle kantene (øving 10)"],
              ["Én til én", "Fra én node til én annen", "Dijkstra kan stoppe når målet tas ut"],
              ["Alle til alle", "Fra alle noder til alle", "Forelesning 11"],
            ]} />
            <h3>Negative kanter og sykler (J3, J4)</h3>
            <NegKantFig />
            <p><b>En negativ kant alene gir ikke −∞.</b> {pathText("Avstanden er endelig så lenge ingen negativ sykel kan nås fra $s$ og derfra nå målet.")}</p>
            <NegativeCyclesFigure />
            <p><b>Nåbar negativ sykel:</b> {pathText("$\\delta(s, v) = -\\infty$ for noder som kan nås fra $s$ via sykelen. Unåbare noder har $\\delta(s, v) = \\infty$.")}</p>
            <p><b>Korteste enkel vei (J3):</b> {pathText("Kan finnes selv om grafen har en negativ sykel, for eksempel når sykelen ikke ligger på en sti til målet. Generelt er problemet NP-hardt.")}</p>
            <p><b>Reduksjon (J4):</b> {pathText("Gang alle vekter med $-1$. De enkle stiene er de samme, men rekkefølgen etter vekt snus. En korteste enkel sti blir en lengste enkel sti.")}</p>
            <p><b>Optimal delstruktur:</b> {pathText("En delsti av en korteste vei er selv korteste. Dette gjelder når korteste vei er definert, altså når ingen nåbar negativ sykel finnes.")}</p>
            <h3>Korteste-vei-tre (J5, Z8)</h3>
            <p>{pathText("$v.\\pi$ er forelderen til $v$. Når algoritmen er ferdig, danner $\\pi$-pilene et tre over nodene som kan nås fra $s$. Grafen lagres med nabolister, og $d$ og $\\pi$ er attributter på hver node.")}</p>
            <ShortestPathTreeFigure />
            <Reminder>{pathText("Korteste-vei-treet er ikke minimalt spenntre. Det minimerer avstander fra $s$, ikke total vekt.")}</Reminder>
          </div>
        );
      }
    },
    {
      id: 2, title: "RELAX", C: function T10t2() {
        return (
          <div>
            <TopicGoal goal={pathText("forklare RELAX$(u, v, w)$: sammenligningen, og hva som endres av $v.d$ og $v.\\pi$ (J6). Kjenne egenskapene ved korteste veier og relaksering (J7).")} why={pathText("Alle tre algoritmene består av RELAX. Forstår du RELAX, forstår du mye av forelesningen.")} />
            <p><b>Bensinpriser:</b> {pathText("$d$ er billigste pris vi kjenner så langt, og $w$ er transportkostnaden langs en kant. Kan vi komme billigere til $v$ via $u$, bytter vi.")}</p>
            <BensinFig />
            <p><b>Initialize-Single-Source:</b> {pathText("Sett alle $d$ til $\\infty$ og alle $\\pi$ til NIL, og sett så $s.d = 0$.")}</p>
            <PseudocodeWindow lines={INITIALIZE_CODE} title="Initialize-Single-Source (CLRS, kap. 22 innledning)" />
            <p className="small muted">Initialisering tar Θ(V). Ett RELAX-kall tar konstant tid.</p>
            <p>{pathText("Tallet i noden er $d$. Tallet ved pilen er kantvekten. $\\pi$ er forelderen.")}</p>
            <p><b>Regnestykke:</b> {pathText("$u.d = 3$, $w(u, v) = 3$ og $v.d = 7$. Den nye veien gir $3 + 3 = 6$. Siden $6 < 7$, blir $v.d = 6$ og $v.\\pi = u$. Hadde $v.d$ vært 5, ville ingenting endret seg.")}</p>
            <RelaxSimulation />
            <Reminder>{pathText("RELAX spør: gir veien via $u$ en kortere vei til $v$? Hvis ja, bytt. Hvis nei, skjer ingenting.")}</Reminder>
            <h3>Egenskaper ved korteste veier (J7)</h3>
            <ul className="plain">
              <li>{pathText("Trekantulikhet: $\\delta(s, v) \\le \\delta(s, u) + w(u, v)$ for hver kant.")}</li>
              <li>{pathText("Øvre grense: $v.d \\ge \\delta(s, v)$ hele tiden.")}</li>
              <li>{pathText("Ingen sti: er $v$ unåbar fra $s$, er $v.d = \\infty$ hele tiden.")}</li>
              <li>{pathText("Konvergens: er $u.d = \\delta(s, u)$ før RELAX$(u, v)$ og $(u, v)$ ligger på en korteste vei, er $v.d = \\delta(s, v)$ etterpå, og verdien endres ikke senere.")}</li>
              <li>{pathText("Stirelaksering: relakser kantene på en korteste vei i rekkefølge, så blir endenoden riktig.")}</li>
              <li>{pathText("Forgjengersubgraf: når alle $d$ er riktige og ingen negativ sykel kan nås, danner $\\pi$ et korteste-vei-tre.")}</li>
            </ul>
            <LectureFold title="Fordypning: bevis for egenskapene (CLRS 22)">
              <p>{pathText("Trekantulikheten og øvre grense følger av at et endelig estimat alltid kommer fra en konkret rute. Konvergens og stirelaksering følger av å bruke øvre grense og Relax på hver kant i en korteste sti, fra $s$ og fremover.")}</p>
              <p>{pathText("Forgjengersubgraf: en forgjengerkant $(u, v)$ med riktige estimater oppfyller $v.d = u.d + w(u, v)$. Følger vi pekerne bakover, går vi til stadig tidligere oppdateringer, og ender i $s$.")}</p>
            </LectureFold>
            <ExamSection ids={["e16d-5"]} />
          </div>
        );
      }
    },
    {
      id: 3, progressId: 4, title: "DAG-Shortest-Paths", C: function T10t4() {
        return (
          <div>
            <TopicGoal goal={pathText("forklare hvordan topologisk rekkefølge gjør at hver kant relakseres én gang, etter at $u.d$ er riktig (J9). Koble algoritmen til dynamisk programmering (J10).")} why={pathText("Når rekkefølgen er kjent, trenger vi ingen kø og ingen gjentak. Det er dynamisk programmering der delproblemene er nodene.")} />
            <TopoFig />
            <p><b>Topologisk sortering</b> (forelesning 8): {pathText("Alle kanter peker framover i rekkefølgen. Da er alle inn-kanter til en node behandlet før noden selv.")}</p>
            <MinimumFigure />
            <p><b>DP-koblingen (J10):</b> {pathText("For $v \\ne s$ er $\\delta(s, v) = \\min\\{\\delta(s, u) + w(u, v)\\}$ over inn-naboene $u$. Topologisk rekkefølge sørger for at alle $\\delta(s, u)$ er kjent når $v$ behandles.")}</p>
            <Problem problem={markedText("Finn korteste vei fra s når grafen er en DAG (ingen sykler).")} input={markedText("En DAG med seks noder i topologisk rekkefølge. Kantene c → d (−1) og d → e (−2) er negative. Noden a kan ikke nås fra s.")} result={markedText("d = δ(s, v) for alle v, og π-pilene viser veiene. Nodene som ikke kan nås, har d = ∞.")} />
            <DagSimulation />
            <CommonMistake>{pathText("Å relaksere ut-kantene fra $u$ før $u.d$ er riktig. Vent til alle inn-kantene til $u$ er behandlet. Topologisk rekkefølge sikrer det.")}</CommonMistake>
            <p><b>Negative kanter går bra her:</b> {pathText("Hver node behandles én gang, og en DAG har ingen sykler. En negativ kant kan derfor ikke gjøre en ferdig node kortere.")}</p>
            <h3>Kjøretid</h3>
            <LessonFormulas formulas={[{ latex: "\\Theta(V + E)", caption: "med nabolister (CLRS 4, avsnitt 22.2)" }]} />
            <p>Topologisk sortering med DFS, og én RELAX per kant. Forutsetning: grafen er en DAG.</p>
            <LectureFold title="Fordypning: korrekthet for DAG-Shortest-Paths (Z4)">
              <ol>
                <li>{pathText("Når $u$ behandles, er $u.d = \\delta(s, u)$, og verdien endres ikke senere.")}</li>
                <li>{pathText("Er $u$ før $s$ i rekkefølgen, kan $u$ ikke nås fra $s$, og $u.d = \\infty$ er riktig.")}</li>
                <li>{pathText("Hvis $u = s$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{pathText("Ellers har en korteste vei til $u$ en siste kant $(x, u)$. Siden $x$ er behandlet før $u$, er $x.d = \\delta(s, x)$, og RELAX gir $u.d \\le \\delta(s, x) + w(x, u) = \\delta(s, u)$.")}</li>
                <li>{pathText("Hver kant RELAX-es én gang, etter at tallet er riktig. Sykler finnes ikke i en DAG, så negative vekter er ikke et problem.")}</li>
              </ol>
            </LectureFold>
          </div>
        );
      }
    },
    {
      id: 4, progressId: 3, title: "Bellman-Ford", C: function T10t3() {
        return (
          <div>
            <TopicGoal goal={pathText("forklare Bellman-Ford: initialisering, $|V| - 1$ runder over alle kanter, kontrollrunden og hva FALSE betyr (J8). Kunne begge kjøretidene: med kantliste og med nabolister.")} why={pathText("Den tåler negative kanter, og den oppdager negative sykler som kan nås fra s. Den gir korrekte avstander når ingen nåbar negativ sykel finnes.")} />
            <Problem problem={markedText("Finn korteste vei fra s når kantene kan være negative.")} input={markedText("En rettet graf G med vekter, og startnoden s. Eksemplet i CLRS figur 22.4 har tre negative kanter og ingen negativ sykel.")} result={markedText("d = δ(s, v) for alle v, eller svaret FALSE hvis en negativ sykel kan nås fra s.")} />
            <p><b>Idé:</b> {pathText("Runde $i$ relakserer alle kanter. Etter runde $i$ er alle noder med en korteste sti på høyst $i$ kanter riktige.")}</p>
            <BfRundeFig />
            <BellmanFordSimulation />
            <p><b>{pathText("Hvorfor $|V| - 1$ runder:")}</b> {pathText("En korteste enkel sti har høyst $|V| - 1$ kanter, og hver runde gir minst én kant til.")}</p>
            <CommonMistake>{pathText("Å stoppe etter første runde. I eksempelet får $z$ riktig verdi først i runde 4.")}</CommonMistake>
            <h3>Negativ sykel som kan nås</h3>
            <BellmanFordSimulation example={NEGATIVE_CYCLE_EXAMPLE} />
            <p><b>Kontrollrunden:</b> {pathText("Hvis en kant fortsatt kan relakseres etter $|V| - 1$ runder, finnes en nåbar negativ sykel. Algoritmen returnerer FALSE.")}</p>
            <h3>Kjøretid</h3>
            <LessonFormulas formulas={[
              { latex: "\\Theta(VE)", caption: "med kantliste, når $E \\ge 1$" },
              { latex: "O(V^2 + VE)", caption: "med nabolister (CLRS 4, avsnitt 22.1)" },
            ]} />
            <ul className="plain">
              <li><b>Kantliste:</b> {pathText("$\\Theta(V)$ for initialisering og $|V| - 1$ runder med $|E|$ kanter. Kontrollrunden koster $O(E)$.")}</li>
              <li><b>Nabolister:</b> {pathText("hver runde besøker alle $V$ nodene og deres lister. Når $E = \\Omega(V)$, er det $O(VE)$.")}</li>
            </ul>
            <LectureFold title="Fordypning: korrekthet for Bellman-Ford (Z4)">
              <p><b>{pathText("Lemma.")}</b> {pathText("Etter $i$ runder er $v.d = \\delta(s, v)$ for alle $v$ med en korteste vei på høyst $i$ kanter.")}</p>
              <ol>
                <li>{pathText("Grunntilfelle $i = 0$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{pathText("Induksjon: la $s = v_0, \\dots, v_k = v$ være en korteste vei med $k \\le i$ kanter. Etter $i - 1$ runder er $v_{k-1}.d = \\delta(s, v_{k-1})$. I runde $i$ RELAX-es $(v_{k-1}, v_k)$, så $v_k.d \\le \\delta(s, v_k)$.")}</li>
                <li>{pathText("Med $v.d \\ge \\delta(s, v)$ gir dette likhet. En korteste enkel vei har høyst $|V| - 1$ kanter, så alle $d$ er riktige etter $|V| - 1$ runder.")}</li>
              </ol>
              <p><b>{pathText("Negativ sykel.")}</b> {pathText("Anta at en negativ sykel $c = (v_0, \\dots, v_k = v_0)$ kan nås fra $s$, og at kontrollrunden ikke finner noen forbedring. Alle nodene på sykelen har endelige estimater, og $v_i.d \\le v_{i-1}.d + w(v_{i-1}, v_i)$ for alle kanter i $c$. Summen gir $0 \\le \\sum w(c) < 0$, en motsigelse. Altså må kontrollrunden returnere FALSE.")}</p>
              <p>{pathText("Omvendt: uten nåbar negativ sykel finnes ingen kant som kan forbedres, så kontrollrunden returnerer TRUE.")}</p>
            </LectureFold>
            <ExamSection ids={["e22d-10", "e17d-1e", "e25d-16"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Dijkstras algoritme", C: DijkstraTopic
    },
    {
      id: 6, title: "Sammenligning", C: function T10t6() {
        return (
          <div>
            <TopicGoal goal={pathText("velge riktig algoritme ut fra forutsetningene: negative kanter, sykler og krav (J9, J11). Skille BFS, Dijkstra og Prim, og minimalt spenntre fra korteste-vei-tre (Z5).")} why={pathText("På eksamen velges ofte feil algoritme, eller to algoritmer blandes sammen fordi pseudokodene ligner.")} />
            <h3>Hvilken algoritme?</h3>
            <DecisionFig />
            <h3>Forutsetninger og kjøretider</h3>
            <LessonTable label="Forutsetninger og kjøretider" rowNames columns={["Algoritme", "Forutsetning", "Negative kanter", "Negative sykler", "Kjøretid"]} rows={[
              ["DAG-Shortest-Paths", "Grafen er en DAG", "Ja", "Finnes ikke", "$\\Theta(V + E)$ med nabolister"],
              ["Bellman-Ford", "Rettet, vektet graf", "Ja", "Oppdager nåbare, gir FALSE", "$\\Theta(VE)$ med kantliste. $O(V^2+VE)$ med nabolister"],
              ["Dijkstra", "Ikke-negative kanter", "Nei", "Håndteres ikke", DIJKSTRA_TIME],
              ["BFS", "Uvektet graf, eller alle kanter like", "—", "—", "$\\Theta(V + E)$"],
            ]} />
            <h3>BFS og Dijkstra (J11)</h3>
            <p>{pathText("BFS er Dijkstra med like kantvekter og en FIFO-kø i stedet for en prioritetskø.")}</p>
            <BfsDjFig />
            <h3>Prim og Dijkstra</h3>
            <p>{pathText("Pseudokoden ligner, men verdiene er ulike: $\\text{key}(v)$ er én kant inn til treet, og $d(v)$ er hele veien fra $s$.")}</p>
            <PrimDijkstraGrafFig />
            <h3>Minimalt spenntre og korteste-vei-tre</h3>
            <MstSpFig />
            <ExamSection ids={["e20a-4", "e17d-1f", "e19n-6", "e21a-2"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 10", numbered: false, beskrivelse: "Oppgavene fra øving 10 med løsningsforslag. Refleksjonsoppgaven og kodeoppgavene 14 og 15 er ikke med.", C: function T10t7() {
        return (
          <div>
            <p className="small muted">{pathText("Oppgave 1 er en refleksjonsoppgave. Oppgave 10 vises her som et konseptuelt spørsmål, og oppgave 14 og 15 er kodeoppgaver som ikke er med som kort.")}</p>
            <ExamSection ids={["o10-2", "o10-3", "o10-4", "o10-5", "o10-6", "o10-7", "o10-8", "o10-9", "o10-10", "o10-11", "o10-12", "o10-13"]} title="Øving 10" />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, forutsetninger, kjøretider, vanlige feil og eksamensoppgaver.", C: function T10t8() {
        return (
          <div>
            <h3>Begreper</h3>
            <LessonTable label="Begreper" rowNames columns={["Begrep", "Kort sagt"]} rows={[
              ["RELAX", pathText("Hvis $u.d + w(u, v) < v.d$: oppdater $v.d$ og $v.\\pi$.")],
              ["Negativ sykel", pathText("Nåbar fra $s$: avstanden blir −∞. Bellman-Ford returnerer FALSE.")],
              ["Trekantulikhet", pathText("$\\delta(s, v) \\le \\delta(s, u) + w(u, v)$")],
              ["Korteste-vei-tre", pathText("Pilene $v.\\pi$ danner treet av korteste veier fra $s$.")],
            ]} />
            <h3>Algoritmer: forutsetninger og kjøretider</h3>
            <LessonTable label="Forutsetninger og kjøretider" rowNames columns={["Algoritme", "Forutsetning", "Kjøretid"]} rows={[
              ["DAG-SP", "Grafen er en DAG", "$\\Theta(V+E)$"],
              ["Bellman-Ford", "Ingen nåbar negativ sykel gir riktig avstand", "$\\Theta(VE)$ med kantliste. $O(V^2+VE)$ med nabolister"],
              ["Dijkstra", "Ikke-negative kanter", DIJKSTRA_TIME],
            ]} />
            <p><b>Hva skal jeg velge?</b> {pathText("DAG-SP for en DAG. Dijkstra for ikke-negative kanter. Bellman-Ford for negative kanter, eller når du skal finne negative sykler.")}</p>
            <CommonMistake several>
              <ul>
                <li><b>Dijkstra med negative kanter:</b> {pathText("bruk moteksemplet i tema 5. Der gir Dijkstra $c.d = 3$, men riktig verdi er 2.")}</li>
                <li><b>{pathText("Negativ sykel som ikke kan nås fra $s$:")}</b> {pathText("påvirker ikke svaret, og Bellman-Ford returnerer TRUE.")}</li>
                <li><b>Bellman-Ford uten kontrollrunde:</b> {pathText("du svarer ikke på om det finnes negative sykler.")}</li>
                <li><b>Tidlig stopp i Bellman-Ford:</b> {pathText("en variant kan stoppe etter en hel runde uten endringer. Standardkoden kjører alle $|V| - 1$ runder.")}</li>
                <li><b>{pathText("Forveksle $v.d$ og $v.\\pi$:")}</b> {pathText("$d$ er avstanden, $\\pi$ er forelderen.")}</li>
                <li><b>BFS på vektede grafer, og glemt topologisk sortering:</b> {pathText("BFS løser bare uvektede grafer, og DAG-SP må ha nodene i topologisk rekkefølge.")}</li>
              </ul>
            </CommonMistake>
            <ExamSection ids={["e22d-10", "e17d-1e", "e25d-11", "e22d-1", "e26a-8", "e19n-6", "e21a-2", "e17d-1f"]} title="Relevante eksamensoppgaver" />
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_10 = LECTURE10;
