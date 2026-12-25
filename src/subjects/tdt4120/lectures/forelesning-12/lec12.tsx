// Forelesning 12: Maksimal flyt. Pensum: CLRS kap. 24 (hele kapitlet), pensumheftet 2026 og lysark forelesn12_kort.pdf.
// Læringsmålene L1–L13 står i oversikten (oversikt.tsx). Algoritmene og simuleringene ligger i fagbiblioteket.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { BipartiteMatchingSimulation } from "../../bibliotek/algoritmer/bipartite-matching/Simulering";
import { EdmondsKarpSimulation } from "../../bibliotek/algoritmer/edmonds-karp/Simulering";
import { FORD_FULKERSON_METHOD_CODE } from "../../bibliotek/algoritmer/ford-fulkerson/pseudokode";
import { FordFulkersonSimulation } from "../../bibliotek/algoritmer/ford-fulkerson/Simulering";
import { MinimumCutSimulation } from "../../bibliotek/algoritmer/minimum-cut/Simulering";
import { ResidualNetworkSimulation } from "../../bibliotek/algoritmer/residual-network/Simulering";
import { colourFormula, colourMath as c } from "../../bibliotek/maksimal-flyt/farger";
import { FlowSimulation } from "../../bibliotek/maksimal-flyt/FlytSimulering";
import { FlowCode } from "../../bibliotek/maksimal-flyt/Kodevindu";

// Kilden, sluket, flyten, kapasiteten og restkapasiteten har samme farge i teksten som i figurene.

function FlowNetworks() {
  return (
    <div>
      <p><b>Problem:</b> Hvor mye kan sendes fra kilden s til sluket t, når hver kant har en kapasitet?</p>
      <p><b>Input:</b> Et flytnett: en rettet graf med kapasitet c(u, v) på hver kant, og en kilde s og et sluk t.</p>
      <p><b>Resultat:</b> En flyt f med størst mulig verdi |f|.</p>
      <p>{rt(c("Kapasiteten $c(u, v)$ er et tak: det meste som kan gå gjennom kanten. Flyten $f(u, v)$ er det som faktisk går. På kanten skriver vi [[f12:flyt]]/[[c12:kapasitet]], for eksempel 2/5."))}</p>
      <LessonDefinitions definitions={[
        { term: "Kapasitetskravet", text: c("$0 \\le f(u, v) \\le c(u, v)$ for hver kant.") },
        { term: "Flytbevaring", text: c("I alle noder unntatt $s$ og $t$ er det like mye flyt inn som ut.") },
        { term: "Flytverdi", text: c("$|f|$ er det som går ut av $s$, minus det som går inn i $s$.") },
      ]} />
      <FlowSimulation />
      <h3>To spesialtilfeller</h3>
      <ul className="plain">
        <li><b>Antiparallelle kanter</b> {rt("($u \\to v$ og $v \\to u$): sett inn en ny node $v'$ på den ene kanten, med samme kapasitet på de to nye kantene.")}</li>
        <li><b>Flere kilder eller sluk:</b> {rt("legg til en superkilde med kant til hver kilde, og et supersluk med kant fra hvert sluk. Uten grense på kilden eller sluket bruker du $\\infty$.")}</li>
      </ul>
      <ExamSection ids={["e24a-12", "e23a-14"]} />
    </div>
  );
}

function ResidualNetworks() {
  return (
    <div>
      <p><b>Restnettet</b> {rt("svarer på to spørsmål for hver kant: hvor mye kan vi sende mer framover, og hvor mye kan vi angre? Angre er en [[back12:bakoverkant]], og den finnes bare fordi det allerede går flyt den andre veien.")}</p>
      <LessonFormulas formulas={[
        { latex: colourFormula("c_f(u, v) = c(u, v) - f(u, v)"), caption: "[[cf12:Framover]]: ledig kapasitet." },
        { latex: colourFormula("c_f(v, u) = f(u, v)"), caption: "[[back12:Bakover]], når det går flyt fra $u$ til $v$: flyten vi kan oppheve." },
      ]} />
      <ResidualNetworkSimulation />
      <h3>Forøkende sti</h3>
      <p>{rt(c("En forøkende sti er en sti fra $s$ til $t$ i restnettet. Flaskehalsen er den minste restkapasiteten på stien, og så mye kan flyten øke."))}</p>
      <p><b>Eksempel:</b> {rt(c("På stien $s \\to a \\to b \\to t$ er restkapasitetene $5$, $3$ og $4$. Flaskehalsen er $\\min(5, 3, 4) = 3$. Etter å ha sendt $3$ langs stien synker restkapasiteten med $3$ på hver kant i stien, og øker med $3$ i motsatt retning."))}</p>
      <ExamSection ids={["e22d-13", "e25d-8", "e19a-11", "e19n-13", "e24d-7"]} />
    </div>
  );
}

function FordFulkerson() {
  return (
    <div>
      <p><b>Problem:</b> Finn en flyt med størst mulig verdi, ved å øke flyten langs forøkende stier.</p>
      <p><b>Input:</b> Et flytnett G med kilde s og sluk t.</p>
      <p><b>Resultat:</b> En maks-flyt f.</p>
      <p><b>Metoden:</b> Så lenge det finnes en forøkende sti i restnettet, send flaskehalsen langs den. Når ingen sti finnes, er flyten maksimal. Metoden sier ikke hvilken sti vi skal velge, og valget avgjør antall runder.</p>
      <FlowCode lines={FORD_FULKERSON_METHOD_CODE} title="Pseudokode, lysark 159–163" />
      <h3>Ford-Fulkerson i detalj</h3>
      <p>Simuleringen bruker den offisielle pseudokoden fra lysarkene (lysark 164–175). Hver runde sender flaskehalsen, og oppdaterer flyten framover og bakover.</p>
      <FordFulkersonSimulation />
      <p>Stivalget avgjør hvor mange runder vi bruker. I nettverk A over gir de fire stiene bare 1 enhet per runde, mens Edmonds-Karp finner samme flyt på to runder.</p>
      <h3>Heltallsteoremet (L12)</h3>
      <p>Hvis alle kapasitetene er heltall, finnes det en maks-flyt der alle flytverdiene er heltall. Ford-Fulkerson med heltallskapasiteter gir en heltallig flyt, fordi hver flaskehals er et heltall.</p>
      <ExamSection ids={["e22d-12", "e26a-11", "e16d-15", "e21d-8"]} />
    </div>
  );
}

function EdmondsKarp() {
  return (
    <div>
      <p><b>Edmonds-Karp (L9)</b> er Ford-Fulkerson der stien velges med BFS, fra forelesning 8. BFS gir stien med færrest kanter i restnettet.</p>
      <p>Den eneste forskjellen er valget av sti. Lysarkene har ingen egen pseudokode for Edmonds-Karp. Simuleringen under bruker metodepseudokoden, og BFS velger stien på linje 2.</p>
      <LessonTable label="Ford-Fulkerson og Edmonds-Karp på nettverk A" rowNames columns={["Samme nettverk A", "Ford-Fulkerson (uheldige stier)", "Edmonds-Karp (BFS)"]} rows={[
        ["Antall runder", "4", "2"],
        ["Stier", c("$s a b t$, $s b a t$, $s a t$, $s b t$"), c("$s a t$, $s b t$")],
        ["Flaskehals per runde", "1, 1, 1, 1", "2, 2"],
        ["Maks-flyt", "4", "4"],
      ]} />
      <p>Med de uheldige stiene bruker Ford-Fulkerson en bakoverkant i runde 2. Edmonds-Karp finner ikke den stien, fordi BFS finner de korteste stiene først.</p>
      <h3>Et større eksempel: CLRS 24.1</h3>
      <p>Nettverket er CLRS figur 24.1. Edmonds-Karp finner tre forøkende stier, og maks-flyten er 23.</p>
      <EdmondsKarpSimulation />
      <ExamSection ids={["e22d-17", "e23d-6", "e25d-17"]} />
    </div>
  );
}

function MinimumCut() {
  return (
    <div>
      <LessonDefinitions definitions={[
        { term: "Snitt (L6)", text: c("$(S, T)$ deler nodene i to mengder, med $s$ i $S$ og $t$ i $T$.") },
        { term: "Kapasiteten til et snitt", text: c("$c(S, T)$ er summen av kapasitetene på kantene fra $S$ til $T$.") },
      ]} />
      <h3>Maks-flyt/min-snitt-teoremet (L7)</h3>
      <p>Maks-flyten er lik den minste kapasiteten av alle snitt.</p>
      <MinimumCutSimulation />
      <h3>Hvorfor er det sant?</h3>
      <ul className="plain">
        <li>{rt(c("Flytbevaring gjør at flyten over snittet er lik $|f|$. Den er høyst $c(S, T)$, så maks-flyt $\\leq$ min-snitt."))}</li>
        <li>{rt(c("Når Ford-Fulkerson stopper, er nodene som kan nås fra $s$ i restnettet en mengde $S$. Alle kanter fra $S$ til $T$ er fulle, og ingen flyt går fra $T$ til $S$. Da er flyten lik kapasiteten."))}</li>
        <li>{rt(c("Ford-Fulkerson finner dermed også et minimalt snitt (L10): nodene som kan nås fra $s$ i det siste restnettet."))}</li>
      </ul>
      <CommonMistake>{c("Å ta med kanter fra $T$ til $S$ i kapasiteten. Kapasiteten teller bare kanter fra $S$ til $T$. Når flyten er maksimal og snittet er minimalt, er flyten fra $T$ til $S$ null.")}</CommonMistake>
      <ExamSection ids={["e22d-20", "e17d-5b", "e17a-9"]} />
    </div>
  );
}

function BipartiteMatching() {
  return (
    <div>
      <LessonDefinitions definitions={[
        { term: "Bipartitt graf", text: "Nodene deles i to grupper, $L$ og $R$, og alle kanter går mellom $L$ og $R$." },
        { term: "Matching", text: "En mengde kanter der hver node er med høyst én gang. En maksimum matching har flest mulig kanter." },
      ]} />
      <h3>Reduksjon til maks-flyt (L11, L13)</h3>
      <ol className="plain">
        <li>{rt(c("Rett alle kanter fra $L$ til $R$. Legg til en kilde $s$ med kant til hver node i $L$, og et sluk $t$ med kant fra hver node i $R$."))}</li>
        <li>Gi alle kanter kapasitet 1. Da kan hver node bare brukes én gang.</li>
        <li>Løs maks-flyt. Maks-flyten er antall par.</li>
        <li>{rt("Kantene mellom $L$ og $R$ med flyt 1 er matchingen. Heltallsteoremet gir at flyten er 0 eller 1 på hver kant.")}</li>
      </ol>
      <BipartiteMatchingSimulation />
      <CommonMistake>Å svare med summen av kapasitetene. Antall par er maks-flyten. Alle kantene har kapasitet 1, så summen av kapasitetene er bare antall kanter.</CommonMistake>
      <h3>Flere reduksjoner</h3>
      <p>Samme metode brukes i andre problemer. Spør først: hva er kilden og sluket, hva er kapasitetene, og hva tilsvarer flyten?</p>
      <p><b>Ferieplan:</b> {rt(c("Hver ferie skal ha én lege, og hver lege kan jobbe $c$ dager i alt og høyst én dag per ferie. Kilden gir 1 til hver ferie, og kant med kapasitet 1 går fra ferien til hver lege som kan jobbe den. Legen har kant til sluket med kapasitet $c$."))}</p>
      <p><b>Bildesegmentering:</b> {rt(c("Hver piksel er en node. Kanten fra $s$ er forgrunnsaktighet, kanten til $t$ er bakgrunnsaktighet, og kanter mellom naboer har høy kapasitet når pikslene ligner hverandre. Et minimalt snitt skiller forgrunn fra bakgrunn."))}</p>
      <ExamSection ids={["e23a-17", "e17d-5c", "e18a-18"]} />
    </div>
  );
}

function RunningTime() {
  return (
    <div>
      <LessonTable label="Kjøretidene i forelesningen" rowNames columns={["Algoritme", "Kjøretid", "Merknad"]} rows={[
        ["Ford-Fulkerson (vilkårlig sti)", "$O(E \\cdot \\lvert f^* \\rvert)$", "heltall, positiv maks-flyt og $V=O(E)$ med nabolister"],
        ["Edmonds-Karp (BFS)", "$O(VE^2)$", "med nabolister og $V=O(E)$, uavhengig av kapasitetene"],
        ["Bipartitt matching med flyt", "$O(VE)$", "flytverdien er høyst $V$. Bruk nabolister og se bort fra isolerte noder ved bygging av flytnettet, slik at det får $O(E)$ kanter"],
      ]} />
      <h3>Slik finner du kjøretiden til Edmonds-Karp</h3>
      <LessonTable label="Hvor mye hver del av Edmonds-Karp koster" columns={["Linje", "Hva som skjer", "Antall ganger", "Kostnad per gang", "Hvorfor"]} rows={[
        ["1–2", c("$f = 0$ på alle kanter"), "$|E|$", "$O(1)$", "én gang per kant"],
        ["3", c("BFS finner en sti $p$ i $G_f$"), "$O(VE)$", "$O(V + E)$", "høyst $O(VE)$ forøkende stier, og hver BFS koster $O(V + E)$"],
        ["4", c("$c_f(p)$ er minimum over stien"), "$O(VE)$", "$O(E)$", "én gang per sti, og stien har høyst $|E|$ kanter"],
        ["5–8", c("øk eller reduser $f$ på stien"), "$O(VE)$", "$O(E)$", "én gang per sti, og stien har høyst $|E|$ kanter"],
      ]} />
      <p>{rt(c("Først forenkler vi $V + E$. Bare noder som kan nås fra $s$ og som kan nå $t$, er med. Hver av dem, unntatt $s$, har minst én kant inn, så $V - 1 \\le E$. Da er $V + E \\le 2E + 1$, og $O(V + E) = O(E)$."))}</p>
      <LessonCalculation lines={[
        { result: "$O(E) + O(VE) \\cdot \\bigl(O(E) + O(E) + O(E)\\bigr)$", reason: "Linje 1–2, og så linje 3, 4 og 5–8 for hver sti." },
        { result: "$O(E) + O(VE^2) + O(VE^2) + O(VE^2)$", reason: "Gang ut hvert ledd." },
        { result: "$O(VE^2)$", reason: "Største ledd, fordi $E \\le VE^2$. Hver BFS bruker nabolister for restnettet." },
      ]} />
      <LectureFold title={rt("Fordypning: Hvorfor bare $O(VE)$ runder")}>
        <p>{rt("Avstandene i restnettet kan ikke synke. Hver runde metter minst én restkant, og for å mette den samme kanten på nytt må en senere sti gå i motsatt retning. Da har avstanden til kantens start økt med minst 2. Derfor kan hver kant være flaskehals høyst $|V|/2$ ganger, og det gir $O(VE)$ runder.")}</p>
      </LectureFold>
      <h3>Korrekthet</h3>
      <ul className="plain">
        <li>Når stien ikke finnes lenger, er flyten maksimal. Det følger av maks-flyt/min-snitt-teoremet.</li>
        <li>Med heltallskapasiteter øker hver runde flyten med et heltall, og flyten blir heltallig (L12).</li>
        <li>Med rasjonale kapasiteter terminerer Ford-Fulkerson også. Gang alle kapasitetene med en fellesnevner for å få heltall.</li>
        <li>Med irrasjonale kapasiteter kan Ford-Fulkerson fortsette uten å bli ferdig. Edmonds-Karp har ikke dette problemet, siden antall runder er {rt("$O(VE)$")} uansett kapasiteter.</li>
      </ul>
      <p><b>Forskjellen:</b> Ford-Fulkerson er en metode der stien kan velges fritt. Edmonds-Karp er en konkret valgregel (BFS), og den gir en garantert kjøretid.</p>
      <ExamSection ids={["e20n-8"]} />
    </div>
  );
}

function Exercise() {
  return (
    <div>
      <p>Flervalgsoppgavene fra øving 12 er her, med figurene gjenskapt med samme tall. Oppgave 16, 19 og 20 er trening uten automatisk retting, og de har kort her. Oppgave 1 (refleksjon), 17 (programmering) og 21 (ekstraoppgaver) er ikke med.</p>
      <ExamSection ids={["o12-2", "o12-3", "o12-4", "o12-5", "o12-6", "o12-7", "o12-8", "o12-9", "o12-10", "o12-11", "o12-12", "o12-13", "o12-14", "o12-15", "o12-16", "o12-18", "o12-19", "o12-20"]} title="Øving 12" />
    </div>
  );
}

function Review() {
  return (
    <div>
      <h3>Begrepene</h3>
      <LessonTable label="Begrepene i forelesningen" rowNames columns={["Begrep", "Hva det betyr"]} rows={[
        [c("$s$, $t$"), "kilden der flyten starter, og sluket der den ender."],
        [c("$c(u, v)$, $f(u, v)$"), c("kapasitet og flyt på kanten. Alltid $0 \\leq f \\leq c$.")],
        [c("$c_f(u, v)$, $G_f$"), c("restkapasitet og restnett. Framover er $c - f$, bakover er $f$.")],
        ["Forøkende sti", c("sti fra $s$ til $t$ i restnettet. Flaskehalsen er den minste restkapasiteten.")],
        [c("Snitt $(S, T)$"), c("deling med $s$ i $S$ og $t$ i $T$. Kapasiteten er kanter fra $S$ til $T$.")],
        ["Matching", "kanter der hver node er med høyst én gang."],
      ]} />
      <h3>Algoritmer og kjøretid</h3>
      <LessonTable label="Algoritmene i forelesningen" rowNames columns={["Algoritme", "Kjøretid", "Nøkkelidé"]} rows={[
        ["Ford-Fulkerson", "$O(E \\cdot \\lvert f^* \\rvert)$", "send flaskehalsen langs en vilkårlig forøkende sti"],
        ["Edmonds-Karp", "$O(VE^2)$", "BFS gir $O(VE)$ runder à $O(E)$ når $V=O(E)$"],
        ["Bipartitt matching (flyt)", "$O(VE)$", "høyst $V$ runder, alle kapasiteter 1"],
      ]} />
      <Reminder>{c("Finn en forøkende sti i restnettet, send flaskehalsen, og gjenta. Når ingen sti finnes, er flyten maksimal, og nodene som kan nås fra $s$ gir et minimalt snitt.")}</Reminder>
      <CommonMistake several>
        <ul>
          <li>Å lete etter forøkende stier i flytnettet. De finnes i restnettet, og bakoverkantene er med.</li>
          <li>{rt(c("Å glemme flyten inn i $s$. $|f|$ er utgående minus inngående flyt ved $s$."))}</li>
          <li>{rt(c("Å ta med kanter fra $T$ til $S$ i kapasiteten til et snitt. Bare kanter fra $S$ til $T$ teller."))}</li>
          <li>Å svare med summen av kapasitetene i en matching. Antall par er maks-flyten.</li>
          <li>{rt("Å tro at pseudopolynomisk betyr NP-hard. Ford-Fulkerson er polynomisk i verdien $|f^*|$, men eksponentiell i antall bits som trengs for å skrive den. Maks-flyt kan løses i polynomisk tid med Edmonds-Karp.")}</li>
        </ul>
      </CommonMistake>
      <h3>Eksamenskort</h3>
      <p className="small muted">Kortene er de samme som i temaene, og progresjonen deles.</p>
      <ExamSection ids={["e16d-15", "e17a-9", "e17d-5b", "e17d-5c", "e18a-18", "e19a-11", "e19n-13", "e20n-8", "e21d-8", "e22d-12", "e22d-13", "e22d-17", "e22d-20", "e23a-14", "e23a-17", "e23d-6", "e24a-12", "e24d-7", "e25d-8", "e25d-17", "e26a-11"]} />
    </div>
  );
}

export const LECTURE_ENTRY_12 = {
  no: "12", title: "Maksimal flyt (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Flytnett og flyt", C: FlowNetworks },
    { id: 2, title: "Restnett og bakoverkanter", C: ResidualNetworks },
    { id: 3, title: "Ford-Fulkerson", C: FordFulkerson },
    { id: 4, title: "Edmonds-Karp", C: EdmondsKarp },
    { id: 5, title: "Snitt og minimalt snitt", C: MinimumCut },
    { id: 6, title: "Bipartitt matching og reduksjoner", C: BipartiteMatching },
    { id: 7, title: "Kjøretid, korrekthet og forskjeller", C: RunningTime },
    { id: 8, title: "Øving 12", C: Exercise },
    { id: 9, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, kjøretider, vanlige feil og eksamenskort.", C: Review },
  ],
};
