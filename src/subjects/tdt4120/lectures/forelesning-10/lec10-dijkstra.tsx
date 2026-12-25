// Forelesning 10, tema 5: Dijkstra. Fakta, moteksempel og simulering hentes fra fagbiblioteket.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { NEGATIVE_EDGE_EXAMPLE } from "../../bibliotek/algoritmer/dijkstra/eksempler";
import { DIJKSTRA_FACTS } from "../../bibliotek/algoritmer/dijkstra/fakta";
import { DijkstraSimulation } from "../../bibliotek/algoritmer/dijkstra/Simulering";
import { pathText } from "../../bibliotek/korteste-vei/formler";
import { markedText } from "../../bibliotek/korteste-vei/tekst";
import { ExamSection } from "../../exams/felles-eksamen";

const QUEUES = { "Binær haug": "med binærhaug og nabolister", "Fibonacci-haug": "med Fibonacci-haug", "Lineært valg": "med en enkel tabell som kø" };

export function DijkstraTopic() {
  return (
    <div>
      <p><b>Må kunne:</b> {pathText("forklare Dijkstra: $S$ og $Q$, Extract-Min, RELAX med Decr-Key (J11). Bruke operasjonene Insert, Extract-Min og Decr-Key i en prioritetskø (Z7). Kjøretiden med binærhaug og Fibonacci-haug.")}</p>
      <p><b>Hvorfor:</b> Med ikke-negative kanter trenger vi ikke gå gjennom kantene flere ganger, slik Bellman-Ford gjør. Dijkstra er raskere når kantene er ikke-negative.</p>
      <h3>Slik virker algoritmen</h3>
      <p><b>Problem:</b> {markedText("Finn korteste vei fra s når alle kantene er ikke-negative.")}</p>
      <p><b>Input:</b> {markedText("En rettet graf med ikke-negative vekter, og startnoden s. Eksemplet er graf C (CLRS 22.6).")}</p>
      <p><b>Resultat:</b> {markedText("d = δ(s, v) for alle v, og π-pilene danner korteste-vei-treet.")}</p>
      <DijkstraSimulation />
      <p><b>Hvorfor velger Dijkstra neste node?</b> {pathText("$Q$ er en prioritetskø med lavest $d$ først. Noden med lavest $d$ kan ikke få lavere $d$ senere: De andre nodene i $Q$ har minst like høy $d$, og kantene er ikke negative, så en vei via dem blir ikke kortere. Derfor er $d$ riktig for den noden nå. De andre nodene i $Q$ kan fortsatt få lavere $d$.")}</p>
      <h3>Negative kanter ødelegger det</h3>
      <p>{pathText("Her er moteksemplet som brukes i hele forelesningen: $s \\to a$ (3), $s \\to b$ (2), $a \\to b$ (−2) og $b \\to c$ (1). Riktig avstand til $c$ er 2, via $a$ og $b$.")}</p>
      <p>{pathText("Dijkstra tar ut $b$ med $d = 2$ før $a$. Så gir $a \\to b$ verdien $3 - 2 = 1$, men $b$ er allerede i $S$. $c$ har fått 3 fra $b$ og blir stående. Det endelige estimatet $c.d = 3$ er feil.")}</p>
      <DijkstraSimulation example={NEGATIVE_EDGE_EXAMPLE} />
      <CommonMistake>{pathText("Å bruke Dijkstra når grafen har negative kanter. Dijkstra forutsetter ikke-negative kanter. Med en negativ kant kan en node i $S$ få lavere $d$ senere, og da kan svaret bli feil. Bruk Bellman-Ford.")}</CommonMistake>
      <h3>Kjøretid</h3>
      <LessonFormulas formulas={DIJKSTRA_FACTS.runtimes.map(({ case: queue, time }) => ({ latex: time.replaceAll("$", ""), caption: QUEUES[queue] }))} />
      <p>Mekanikken i Fibonacci-hauger trenger du ikke kunne.</p>
      <LectureFold title="Fordypning: korrekthet for Dijkstra (Z4)">
        <p>{pathText(DIJKSTRA_FACTS.correctness.claim)}</p>
        <ol>
          {DIJKSTRA_FACTS.correctness.steps.map(({ text }) => <li key={text}>{pathText(text)}</li>)}
        </ol>
        <p>{pathText("Steg 4 bruker at kantene er ikke-negative. Med negative kanter svikter argumentet.")}</p>
      </LectureFold>
      <ExamSection ids={["e25d-11", "e19n-1", "e22d-1", "e23a-4", "e17a-7", "e26a-8"]} />
    </div>
  );
}
