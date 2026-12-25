// ---------- Forelesning 11: Korteste vei fra alle til alle ----------
// Pensum: CLRS 4. utgave, kap. 23 (innledning og 23.2), og pensumheftet 2026, forelesning 11. Læringsmål K1–K3 og Z1–Z10.
// Ikke pensum: matrisemultiplikasjon med min og + (kap. 23.1), og Johnsons algoritme (kap. 23.3).
// Visningsrekkefølgen følger lysarkene: trekantulikheten, transitiv lukning, Floyd-Warshall, så forgjengermatrisen.
// Tema-ID-ene er faste: de er adressen i URL-en (/f11/3 er alltid Floyd-Warshall), og progresjon, læringsmål og
// eksamenskort bruker dem. Nummeret som vises er plassen i rekkefølgen, så ID og nummer kan avvike.
// Pseudokodene er lysarkenes (forelesn11_kort): FLOYD-WARSHALL' (s. 407), PRINT-ALL-PAIRS-SHORTEST-PATH (s. 413–415)
// og TRANSITIVE-CLOSURE' (s. 65). Eksempelgrafene er lysarkenes egne.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonFormula } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { FloydSimulation } from "../../bibliotek/algoritmer/floyd-warshall/Simulering";
import { PrintAllPairsSimulation } from "../../bibliotek/algoritmer/print-all-pairs/Simulering";
import { TransitiveSimulation } from "../../bibliotek/algoritmer/transitive-closure/Simulering";
import { WeightMatrixFigure } from "../../bibliotek/korteste-vei-alle-par/Begrepsfigurer";
import { colourFormula, colourMath as c } from "../../bibliotek/korteste-vei-alle-par/farger";
import { KFig, NegSyklusFig, StiFig, TrekantFig } from "./lec11-figurer";

// i, j, k, d og π har samme farge i teksten som i figurene, matrisene og pseudokoden.
const FLOYD_WARSHALL = colourFormula("d_{ij}^{(k)} = \\min\\bigl(d_{ij}^{(k-1)},\\ d_{ik}^{(k-1)} + d_{kj}^{(k-1)}\\bigr)");

function ProblemAndMatrices() {
  return (
    <div>
      <p className="lead">Svaret fra Floyd-Warshall er en matrise, og den må du kunne lese.</p>
      <LessonTable label="Fra én til alle og fra alle til alle" rowNames columns={["", "Fra én til alle", "Fra alle til alle"]} rows={[
        ["Spørsmål", "Korteste vei fra én node til hver annen.", "Korteste vei fra hver node til hver annen."],
        ["Svar", c("En rad med $d$-verdier og et korteste-vei-tre (forelesning 10)."), c("En matrise $D$ med avstander, og en matrise $\\Pi$ med forgjengere.")],
        ["Kjøring", "Bellman-Ford eller Dijkstra én gang.", "Floyd-Warshall én gang."],
      ]} />
      <h3>Grafen blir til en matrise</h3>
      <p>{rt("Samme graf gjennom forelesningen (lysark s. 407). Til venstre grafen, til høyre vektmatrisen $W$.")}</p>
      <WeightMatrixFigure />
      <ul className="plain">
        <li><b>{rt(c("Rad $i$ og kolonne $j$"))}</b> {rt(c("er nodene. Cellen $(i, j)$ er vekten på kanten $i \\to j$."))}</li>
        <li><b>Diagonalen er 0.</b> En node er null unna seg selv, uten kant.</li>
        <li><b>∞ betyr ingen kant.</b></li>
        <li><b>Negative tall er røde.</b> Det går bra så lenge det ikke finnes negative sykler.</li>
      </ul>
      <h3>Direkte kant og korteste avstand</h3>
      <p>{rt("Den direkte kanten $1 \\to 2$ har vekt 3. Den korteste avstanden er 1, via 5, 4 og 3:")}</p>
      <StiFig />
      <Reminder>{c("Cellen $(i, j)$ i $D$ er korteste avstand fra $i$ til $j$. I ferdig $D$ betyr $\\infty$ at målet ikke kan nås.")}</Reminder>
      <CommonMistake>{c("Å lese svaret i $W$. I $W$ er $(1, 2)$ kantvekten 3. I $D$ er samme celle den korteste avstanden, 1.")}</CommonMistake>
      <ExamSection ids={["e23a-3"]} />
    </div>
  );
}

function TriangleInequality() {
  return (
    <div>
      <p className="lead">Det er regelen som gjør at Floyd-Warshall kan oppdatere avstander én mellomnode om gangen.</p>
      <TrekantFig />
      <Reminder>{c("Korteste avstand fra $i$ til $j$ er høyst lengden av en omvei via $k$. Er omveien kortere enn avstanden vi har, er den en snarvei, og avstanden oppdateres.")}</Reminder>
      <h3>Tillatte mellomnoder</h3>
      <ul className="plain">
        <li>{rt(c("$i$ er startnoden (rad), $j$ er målnoden (kolonne), og $k$ er mellomnoden vi vurderer nå."))}</li>
        <li>{rt(c("$d_{ij}^{(k)}$ er korteste vei fra $i$ til $j$ der mellomnodene er fra $\\{1, \\dots, k\\}$. For $k = 0$ finnes ingen mellomnoder."))}</li>
      </ul>
      <KFig />
      <h3>Når blir 1 → 2 riktig?</h3>
      <p>{rt(c("Den korteste veien $1 \\to 5 \\to 4 \\to 3 \\to 2$ har mellomnodene 5, 4 og 3. Derfor blir $d_{12}$ riktig først når $k = 5$:"))}</p>
      <LessonTable label="Avstanden fra 1 til 2 for hver k" columns={[c("$k$"), "Tillatte mellomnoder", c("$d_{12}^{(k)}$")]} activeRow={5} rows={[
        ["0", "ingen", "3"],
        ["1", "1", "3"],
        ["2", "1, 2", "3"],
        ["3", "1, 2, 3", "3"],
        ["4", "1, 2, 3, 4", "3"],
        ["5", "1, 2, 3, 4, 5", <b>1</b>],
      ]} />
    </div>
  );
}

function TransitiveClosure() {
  return (
    <div>
      <p className="lead">{rt(c("Samme $i$, $j$ og $k$ som i tema 2, men vi svarer ja eller nei, ikke med en avstand."))}</p>
      <LessonTable label="Korteste avstand og transitiv lukning" rowNames columns={["", "Korteste avstand", "Transitiv lukning"]} rows={[
        ["Spørsmål", c("Hvor langt er det fra $i$ til $j$?"), c("Finnes det en vei fra $i$ til $j$?")],
        ["Verdi", "Et tall, eller ∞.", "0 eller 1."],
        ["Regel", "$\\min$ og $+$", "$\\vee$ (eller) og $\\wedge$ (og)"],
      ]} />
      <p><b>Problem:</b> Finn ut om det finnes en vei mellom hvert par av noder, uten å bry seg om lengden.</p>
      <p><b>Input:</b> Grafen på lysark s. 65, med 5 noder og 7 kanter. Startmatrisen T(0) er 1 på diagonalen og der det er kant.</p>
      <p><b>Resultat:</b> Den transitive lukningen T*, med 1 der det finnes en vei.</p>
      <TransitiveSimulation />
      <LessonFormula latex={colourFormula("t_{ij} = t_{ij} \\vee (t_{ik} \\wedge t_{kj})")}
        caption={c("Det finnes en vei fra $i$ til $j$ hvis den allerede finnes, eller hvis det finnes en vei via $k$.")} />
      <p>{rt(c("Én tabell er nok. Rad og kolonne $k$ endres ikke i runde $k$, fordi diagonalen er 1."))}</p>
      <ExamSection ids={["e17d-4", "e24a-15", "e18a-12"]} />
    </div>
  );
}

function FloydWarshall() {
  return (
    <div>
      <p className="lead">Det er algoritmen for alle-til-alle i pensum: én tabell og tre løkker.</p>
      <LessonFormula latex={FLOYD_WARSHALL}
        caption={c("Startverdien er $d_{ij}^{(0)} = w_{ij}$. Veien bruker ikke $k$, eller den deles i $i \\to k$ og $k \\to j$ fra forrige runde.")} />
      <p><b>Forutsetning:</b> Rekurrensen gir korteste avstander når det ikke finnes negative sykler.</p>
      <p><b>Problem:</b> {rt(c("Finn korteste vei mellom alle par. I runde $k$ er $i$ startnoden (rad), $j$ målnoden (kolonne), og $k$ den nye tillatte mellomnoden."))}</p>
      <p><b>Input:</b> {rt("Vektmatrisen $W$ for grafen på lysark s. 407, med 5 noder og to negative kanter (ingen negativ sykel).")}</p>
      <p><b>Resultat:</b> {rt(c("Matrisen $D$ med korteste avstander, og forgjengermatrisen $\\Pi$."))}</p>
      <FloydSimulation />
      <h3>Hvorfor én matrise er nok</h3>
      <p>{rt(c("Rad og kolonne $k$ endres ikke i runde $k$, fordi $d_{kk} = 0$. Derfor kan vi oppdatere tabellen på stedet."))}</p>
      <h3>Kjøretid og plass</h3>
      <p>{rt("Hver av $n$ runder oppdaterer $n^2$ celler med konstant arbeid per celle, altså $\\Theta(n^3)$ tid. Avstands- og forgjengermatrisen bruker $\\Theta(n^2)$ plass.")}</p>
      <LectureFold title="Fordypning: hvorfor dynamisk programmering virker her (forelesning 6)">
        <p>{rt(c("Start med direkte kanter og tomme stier. Uten negative sykler kan en korteste sti velges uten gjentatte noder. Hvis den bruker $k$ som mellomnode, deler $k$ den i to korteste delstier fra forrige runde. Den minste av de to mulighetene, uten $k$ og via $k$, gir riktig svar i hver runde."))}</p>
      </LectureFold>
      <ExamSection ids={["e16d-16", "e17a-8", "e19a-3", "e24d-18"]} />
    </div>
  );
}

function Predecessors() {
  return (
    <div>
      <p className="lead">{rt(c("En avstand sier ikke hvilke noder som ligger på veien. $\\Pi$ gir stien."))}</p>
      <p>{rt(c("$\\pi_{ij}$ er noden før $j$ på en korteste vei fra $i$ til $j$. Slik fylles tabellen ut:"))}</p>
      <ul className="plain">
        <li><b>Startverdi:</b> {rt(c("$\\pi_{ij} = i$ for en direkte kant med $i \\ne j$, ellers NIL."))}</li>
        <li><b>{rt(c("Veien via $k$ er kortere:"))}</b> {rt(c("vi overtar forgjengeren fra den siste delstien, $\\pi_{ij} = \\pi_{kj}$."))}</li>
        <li><b>Lik avstand:</b> forgjengeren beholdes.</li>
      </ul>
      <Reminder>{c("Den siste delstien går fra $k$ til $j$. Derfor er det $\\pi_{kj}$ vi overtar, ikke $\\pi_{ik}$ og ikke $k$ selv.")}</Reminder>
      <p><b>Problem:</b> {rt(c("Skriv ut en korteste sti fra $i$ til $j$ ved å følge forgjengerne $\\pi$ baklengs fra $j$."))}</p>
      <p><b>Input:</b> {rt(c("Forgjengermatrisen $\\Pi$ etter Floyd-Warshall på grafen i lysark s. 407, med $i = 1$ og $j = 2$."))}</p>
      <p><b>Resultat:</b> Stien 1 → 5 → 4 → 3 → 2, skrevet ut i riktig rekkefølge.</p>
      <PrintAllPairsSimulation />
      <h3>{rt(c("Et lite eksempel: følg $\\Pi$ baklengs"))}</h3>
      <p>{rt("Noder A–D, med kantene $A \\to B$ (2), $A \\to C$ (8), $B \\to C$ (−1), $B \\to D$ (7) og $C \\to D$ (2). Vi vil ha veien fra $A$ til $D$:")}</p>
      <LessonTable label="Å følge forgjengerne fra D til A" columns={["Steg", "Les", "Verdi", "Betyr"]} rows={[
        ["1", c("$\\pi_{AD}$"), "C", "Noden før D er C"],
        ["2", c("$\\pi_{AC}$"), "B", "Noden før C er B"],
        ["3", c("$\\pi_{AB}$"), "A", "Noden før B er A, så vi er ved starten"],
      ]} />
      <p>{rt("Stien forfra er $A \\to B \\to C \\to D$, med lengde $2 + (-1) + 2 = 3$.")}</p>
      <ExamSection ids={["e21a-7", "e19n-14", "e18d-5"]} />
    </div>
  );
}

function NegativeCycles() {
  return (
    <div>
      <p className="lead">Negative kanter går bra. Hvis kilden kan nå en negativ sykel og derfra nå målet, finnes ingen endelig korteste avstand for paret.</p>
      <p>{rt(c("To noder: $1 \\to 2$ har vekt 1, og $2 \\to 1$ har vekt −3. Sykelen har vekt −2, og etter runde 1 er $d_{22} = -2$."))}</p>
      <NegSyklusFig />
      <Reminder>{c("Er $d_{ii} < 0$ for en node $i$ når algoritmen er ferdig, har grafen en negativ sykel.")}</Reminder>
      <p>Diagonalen starter på 0, og verdiene kan bare synke. Derfor kan den ikke bli positiv.</p>
      <h3>Kjøretid og valg av algoritme</h3>
      <LessonTable label="Metoder for korteste vei mellom alle par" rowNames columns={["Metode for alle par", "Kjøretid", "Forutsetning"]} rows={[
        ["Dijkstra fra hver node, med tabell", "$\\Theta(V^3)$", "enkel graf med ikke-negative kanter"],
        ["Dijkstra fra hver node, med binærhaug", "$O(V(V+E)\\lg V)$", "ikke-negative kanter"],
        ["Bellman-Ford fra hver node", "$\\Theta(V^2 E)$ med minst én kant", "kantliste, ingen negative sykler"],
        ["Floyd-Warshall", "$\\Theta(V^3)$ tid. $\\Theta(V^2)$ plass når tabellene oppdateres på stedet.", "ingen negative sykler"],
      ]} />
      <p><b>Valget:</b> Har grafen negative kanter, er Dijkstra utelukket. Floyd-Warshall er da det enkleste valget, og er raskere enn Bellman-Ford fra hver node når grafen er tett.</p>
      <ExamSection ids={["e26a-3", "e23d-12"]} />
    </div>
  );
}

function Exercise() {
  return <ExamSection ids={["o11-2", "o11-3", "o11-4", "o11-5", "o11-6", "o11-7", "o11-8", "o11-10", "o11-11", "o11-12"]} title="Øving 11" />;
}

function Review() {
  return (
    <div>
      <h3>Begrepene</h3>
      <LessonTable label="Begrepene i forelesningen" rowNames columns={["Begrep", "Hva det betyr"]} rows={[
        ["$W$", "Vektmatrisen: 0 på diagonalen, kantvekten der det finnes kant, ∞ ellers."],
        [c("$d_{ij}^{(k)}$"), c("Korteste vei fra $i$ til $j$ med mellomnoder fra $\\{1, \\dots, k\\}$.")],
        [c("$\\Pi$"), "Forgjengermatrisen. Den gir stien baklengs."],
        ["Transitiv lukning", "1 der det finnes en vei, 0 ellers. Bruker ∨ og ∧."],
      ]} />
      <h3>Rekurrensene</h3>
      <LessonFormula latex={FLOYD_WARSHALL} caption={c("Floyd-Warshall, med $d_{ij}^{(0)} = w_{ij}$.")} />
      <LessonFormula latex={colourFormula("t_{ij}^{(k)} = t_{ij}^{(k-1)} \\vee \\bigl(t_{ik}^{(k-1)} \\wedge t_{kj}^{(k-1)}\\bigr)")} caption="Transitiv lukning." />
      <h3>Algoritmer og kjøretid</h3>
      <LessonTable label="Algoritmene i forelesningen" rowNames columns={["Algoritme", "Kjøretid", "Nøkkelidé"]} rows={[
        ["Floyd-Warshall", "$\\Theta(n^3)$", "legg til én mellomnode om gangen"],
        ["PRINT-ALL-PAIRS-SHORTEST-PATH", "$\\Theta(n)$ i verste fall per par", c("følg $\\Pi$ bakover, og skriv ut forfra")],
        ["Transitiv lukning", "$\\Theta(n^3)$", "∨ og ∧ i stedet for min og +"],
      ]} />
      <Reminder>Floyd-Warshall er dynamisk programmering over mellomnoder. Hver runde legger til én mellomnode.</Reminder>
      <CommonMistake several>
        <ul>
          <li>{rt(c("Å tro at $d_{12} = 3$ fordi kanten er 3. Avstanden er 1, via 5, 4 og 3."))}</li>
          <li>Å glemme negative sykler. Finnes det en, er ikke svaret gyldig for alle par.</li>
          <li>{rt(c("Å lese $\\pi_{ij}$ som forgjengeren til $i$. Den er noden før $j$."))}</li>
        </ul>
      </CommonMistake>
      <h3>Eksamenskort</h3>
      <p className="small muted">Kortene er de samme som i temaene, og progresjonen deles.</p>
      <ExamSection ids={["e23a-3", "e16d-16", "e17a-8", "e19a-3", "e24d-18", "e17d-4", "e24a-15", "e18a-12", "e21a-7", "e19n-14", "e18d-5", "e26a-3", "e23d-12"]} />
    </div>
  );
}

export const LECTURE_ENTRY_11 = {
  no: "11", title: "Korteste vei fra alle til alle (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Problemet og matrisene", C: ProblemAndMatrices },
    { id: 2, title: "Trekantulikheten og tillatte mellomnoder", C: TriangleInequality },
    { id: 5, title: "Transitiv lukning", nummer: 3, C: TransitiveClosure },
    { id: 3, title: "Floyd-Warshall", nummer: 4, C: FloydWarshall },
    { id: 4, title: "Forgjengermatrisen og utskrift", nummer: 5, C: Predecessors },
    { id: 6, title: "Negative kanter, sykler og kjøretid", C: NegativeCycles },
    { id: 7, title: "Øving 11", numbered: false, beskrivelse: "Flervalgsoppgavene fra øving 11, med løsningsforslaget som fasit. Refleksjon, kodeoppgaver 9 og 14, og korteste-vei-tre (13) er ikke med.", C: Exercise },
    { id: 8, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, rekurrenser, kjøretider, vanlige feil og eksamenskort.", C: Review },
  ],
};
