// Forelesning 4: Rangering i lineær tid. Pensum: kap. 8 (Sorting in linear time) og kap. 9 (Medians and order statistics) i CLRS.
// Læringsmål D1–D7 (pensumheftet). Pseudokoden og simuleringene følger lysarkene (forelesn04_kort) og øving 4 (lf-04).
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { LessonFormula } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { colorPseudo } from "../../../../components/lesson/pseudocode";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { Problem, TopicGoal } from "../shared/TopicIntro";
import { DecisionTree } from "./lec4-beslutningstre";
import { SelectFigure } from "../../bibliotek/algoritmer/select/Figur";
import { StableSortFigure } from "../../bibliotek/sortering/StabilFigur";
import { BucketSortSimulation } from "../../bibliotek/algoritmer/bucket-sort/Simulering";
import { CountingSortSimulation } from "../../bibliotek/algoritmer/counting-sort/Simulering";
import { RadixSortSimulation } from "../../bibliotek/algoritmer/radix-sort/Simulering";
import { RandomizedSelectSimulation } from "../../bibliotek/algoritmer/randomized-select/Simulering";
import { SELECT_CODE } from "../../bibliotek/algoritmer/select/pseudokode";

function SortingBound() {
  return (
    <div>
      <TopicGoal goal="forklare hvorfor sammenligningsbasert sortering bruker $\Omega(n\lg n)$ i verste tilfelle (D1), og hva en stabil sortering er (D2)." why="Grensen gjelder alle slike algoritmer, også de som ikke er funnet opp ennå. Skal vi sortere raskere, må vi vite mer om tallene enn at de kan sammenlignes." />
      <h3>Sorteringsgrensen</h3>
      <LessonDefinitions definitions={[
        { term: "Sammenligningsbasert sortering", text: "En sortering som bare bruker ja/nei-sammenligninger mellom to tall." },
        { term: "Beslutningstre", text: "Et tre der hver indre node er én sammenligning, og hvert løv er én mulig rekkefølge. Ja går til venstre, nei til høyre." },
      ]} />
      <DecisionTree />
      <p>{rt("Eksempel med $\\langle 4, 9, 2\\rangle$: ja, nei, nei. Løvet gir rekkefølgen 2, 4, 9.")}</p>
      <h3>Hvorfor trengs så mange sammenligninger?</h3>
      <LessonCalculation lines={[
        { result: "Treet har minst $n!$ løv", reason: "Det finnes $n!$ mulige rekkefølger, og hver av dem må ha et løv." },
        { result: "Treet har høyst $2^h$ løv", reason: "Hver sammenligning har to svar, og $h$ er høyden på treet." },
        { result: "$2^h \\ge n!$", reason: "Sett de to sammen." },
        { result: "$h \\ge \\lg n!$", reason: "Ta $\\lg$ på begge sider. Høyden er antall sammenligninger i verste tilfelle." },
        { result: "$h = \\Omega(n\\lg n)$", reason: "$\\lg n! = \\Omega(n\\lg n)$." },
      ]} />
      <LectureFold title={rt("Slik finner du at $\\lg n! = \\Omega(n\\lg n)$")}>
        <LessonCalculation lines={[
          { result: "$n! \\ge (\\frac{n}{2})^{n/2}$", reason: "Minst halvparten av faktorene i $n!$ er minst $\\frac{n}{2}$." },
          { result: "$\\lg n! \\ge \\frac{n}{2}\\lg\\frac{n}{2}$", reason: "Ta $\\lg$ på begge sider." },
          { result: "$\\lg n! \\ge \\frac{n}{4}\\lg n$", reason: "For $n \\ge 4$ er $\\lg\\frac{n}{2} \\ge \\frac{1}{2}\\lg n$." },
        ]} />
        <LessonTable label="Hvordan lg n! vokser sammenlignet med n lg n" columns={["$n$", "$n!$", "$\\lg n!$", "$n\\lg n$"]} rows={[
          ["3", "6", "2,58", "4,75"],
          ["4", "24", "4,58", "8,00"],
          ["5", "120", "6,91", "11,61"],
          ["6", "720", "9,49", "15,51"],
        ]} />
      </LectureFold>
      <p><b>Overføring til andre problemer:</b> {rt("Kan vi sortere ved hjelp av et annet problem, med bare $o(n\\lg n)$ ekstra arbeid, har det problemet samme nedre grense.")}</p>
      <h3>Stabil sortering</h3>
      <LessonDefinitions definitions={[{ term: "Stabil", text: "Like verdier beholder rekkefølgen de hadde i input." }]} />
      <StableSortFigure />
      <ExamSection ids={["e24d-10"]} />
    </div>
  );
}

function RandomizedSelect() {
  return (
    <div>
      <TopicGoal goal="kjøre Randomized-Select på et eksempel, og finne kjøretiden i forventet og verste tilfelle (D6)." why="Skal vi bare ha ett bestemt tall, for eksempel medianen, trenger vi ikke å betale for en hel sortering." />
      <Problem problem="Finne det $i$-te minste tallet uten å sortere alt." input="En tabell $A[p..r]$ og et tall $i$." result="Det $i$-te minste tallet i $A[p..r]$." />
      <h3>Ideen</h3>
      <p>{rt("Pivoten er tallet vi deler rundt. Velg den tilfeldig, og del som i Quicksort: mindre eller like tall til venstre, større tall til høyre. Pivoten har nå plassen $q$. Enten er den svaret, eller så ligger svaret i én av delene. Den andre delen kastes.")}</p>
      <RandomizedSelectSimulation />
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til Randomized-Select" rowNames columns={["Tilfelle", "Kjøretid", "Når"]} rows={[
        ["Beste", "$\\Theta(n)$", "den første pivoten er svaret, men hele tabellen må deles én gang"],
        ["Forventet", "$\\Theta(n)$", "området krymper raskt nok i snitt"],
        ["Verste", "$\\Theta(n^2)$", "pivoten er alltid minst eller størst, så området krymper med ett tall per kall"],
      ]} />
      <LectureFold title="Slik finner du forventet kjøretid">
        <p>{rt("Anta først at pivoten alltid er i midten. Hver runde koster like mye som det er tall i området, og området halveres. Med $n = 8$ blir det:")}</p>
        <LessonTable label="Kostnaden per runde når området halveres" columns={["Runde", "Tall i området", "Kostnad"]} rows={[
          ["1", "8", "$8$"],
          ["2", "4", "$4$"],
          ["3", "2", "$2$"],
          ["4", "1", "$1$"],
        ]} />
        <p>{rt("Summen er $8 + 4 + 2 + 1 = 15 = 2 \\cdot 8 - 1$, altså under $2n$.")}</p>
        <p>Pivoten er ikke alltid i midten, men den er ofte god nok:</p>
        <LessonCalculation lines={[
          { result: "Sannsynlighet minst $\\frac{1}{2}$", reason: "for en pivot som etterlater høyst $\\frac{3}{4}$ av området." },
          { result: "Høyst 2 forsøk i snitt", reason: "før området har krympet til høyst $\\frac{3}{4}$." },
          { result: "$O(n + \\frac{3}{4}n + (\\frac{3}{4})^2 n + \\cdots)$", reason: "Samlet forventet arbeid." },
          { result: "$O(n)$", reason: "Summen er geometrisk og avtagende." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e22d-15", "e23d-8"]} />
    </div>
  );
}

function Select() {
  return (
    <div>
      <p><b>Kjenn til:</b> {rt("At Select finner det $i$-te minste tallet i $O(n)$ også i verste tilfelle, og at den kan brukes til å finne de $k$ minste elementene i $O(n)$ (D7). Du trenger ikke kunne virkemåten i detalj.")}</p>
      <p><b>Hvorfor:</b> {rt("Randomized-Select kan være uheldig og bruke $\\Theta(n^2)$. Select garanterer lineær tid.")}</p>
      <Problem problem="Finne det $i$-te minste tallet i lineær tid, uansett input." input="En tabell $A[p..r]$ og et tall $i$." result="Det $i$-te minste tallet i $A[p..r]$." />
      <h3>Ideen</h3>
      <p>Del tallene i grupper på fem, og bruk medianen av gruppemedianene som pivot. Da vet vi at begge delene blir store nok til at området krymper mye hver gang.</p>
      <SelectFigure />
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til Select" rowNames columns={["Tilfelle", "Kjøretid"]} rows={[
        ["Beste", "$O(n)$"],
        ["Forventet", "$O(n)$"],
        ["Verste", "$O(n)$"],
      ]} />
      <LectureFold title="Slik finner du kjøretiden til Select">
        <LessonCalculation lines={[
          { result: "Minst $\\frac{3n}{10}$ tall på hver side", reason: "Pivoten er større enn minst $\\frac{3n}{10}$ av tallene, og mindre enn minst $\\frac{3n}{10}$." },
          { result: "Høyst $\\frac{7n}{10}$ tall i neste kall", reason: "Den andre siden kastes." },
          { result: "$T(n) \\le T(\\frac{n}{5}) + T(\\frac{7n}{10}) + O(n)$", reason: "Med fem tall i hver gruppe er det $\\frac{n}{5}$ gruppemedianer." },
          { result: "$T(n) = O(n)$", reason: "$\\frac{1}{5} + \\frac{7}{10} < 1$, så arbeidet krymper for hvert nivå." },
        ]} />
      </LectureFold>
      <LectureFold title="Pseudokoden til Select">
        <PseudocodeWindow title="SELECT(A, p, r, i)" lines={SELECT_CODE.slice(1)} fontSize={14} />
      </LectureFold>
      <ExamSection ids={["e20a-1"]} />
    </div>
  );
}

function CountingSort() {
  return (
    <div>
      <TopicGoal goal="kjøre Counting-Sort på et eksempel, finne kjøretiden, og forklare hvorfor den er stabil (D3)." why="Den sammenligner aldri to tall, så sorteringsgrensen gjelder ikke. Radix-Sort bruker den som byggestein." />
      <Problem problem="Sortere heltall fra et lite område." input="En tabell $A$ med $n$ heltall mellom $0$ og $k$." result="En ny tabell $B$ med de samme tallene i stigende rekkefølge." />
      <h3>Ideen</h3>
      <p>Tell hvor mange ganger hver verdi finnes. Summer tellingene, så vi vet hvor mange tall som er mindre enn eller lik hver verdi. Da vet vi også plassen til hvert tall, og kan sette det rett inn.</p>
      <CountingSortSimulation />
      <h3>Hvorfor er den stabil?</h3>
      <p>{rt("Etter summeringen er $C[v]$ den siste ledige plassen for verdien $v$. Den siste løkken går baklengs gjennom $A$, så det siste av like tall får den siste plassen, og det nest siste plassen foran. Like tall beholder derfor rekkefølgen.")}</p>
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til Counting-Sort" rowNames columns={["Tilfelle", "Kjøretid"]} rows={[
        ["Beste", "$\\Theta(n+k)$"],
        ["Forventet", "$\\Theta(n+k)$"],
        ["Verste", "$\\Theta(n+k)$"],
      ]} />
      <p>{rt("Når $k = O(n)$, er det $\\Theta(n)$. Når $k$ er mye større enn $n$, dominerer $k$.")}</p>
      <LectureFold title="Slik finner du kjøretiden til Counting-Sort">
        <LessonTable label="Hvor mange ganger hver linje kjøres" columns={["Linje", "Kode", "Antall ganger", "Hvorfor"]} rows={[
          ["3", <code>{colorPseudo("C[i] = 0")}</code>, "$k + 1$", "én gang for hver verdi 0…k"],
          ["5", <code>{colorPseudo("C[A[j]] = C[A[j]] + 1")}</code>, "$n$", "én gang per tall i A"],
          ["7", <code>{colorPseudo("C[i] = C[i] + C[i − 1]")}</code>, "$k$", "én gang for hver verdi 1…k"],
          ["9", <code>{colorPseudo("B[C[A[j]]] = A[j]")}</code>, "$n$", "én gang per tall i A"],
          ["10", <code>{colorPseudo("C[A[j]] = C[A[j]] − 1")}</code>, "$n$", "én gang per tall i A"],
        ]} />
        <LessonCalculation lines={[
          { result: "$(k + 1) + n + k + n + n$", reason: "Legg sammen linjene." },
          { result: "$3n + 2k + 1$", reason: "Samle like ledd." },
          { result: "$\\Theta(n + k)$", reason: "Fjern konstantene." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e25d-3", "e24a-3"]} />
    </div>
  );
}

function RadixSort() {
  return (
    <div>
      <TopicGoal goal="kjøre Radix-Sort på et eksempel, finne kjøretiden, og forklare hvorfor subrutinen må være stabil (D4)." why="Den sorterer tall med store verdier i lineær tid, så lenge antall siffer er lite. Eksamen spør ofte om tabellen etter en bestemt runde." />
      <Problem problem="Sortere tall med flere siffer." input="En tabell $A$ med $n$ tall. Hvert tall har $d$ siffer, og hvert siffer har $k$ mulige verdier." result="$A$ i stigende rekkefølge." />
      <h3>Ideen</h3>
      <p>Sorter hele tallene på ett siffer om gangen, fra det minst til det mest signifikante. I 457 er 7 enerne, 5 tierne og 4 hundrerne, så vi starter med 7.</p>
      <RadixSortSimulation />
      <h3>Hvorfor må hver runde være stabil?</h3>
      <p>Når to tall har likt siffer i en runde, er det de lavere sifrene som avgjør. De er allerede sortert, og en stabil sortering beholder den rekkefølgen. En ustabil sortering kan ødelegge den.</p>
      <CommonMistake>Å starte med det mest signifikante sifferet. Da overstyrer de lave sifrene de høye til slutt, og svaret blir feil.</CommonMistake>
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til Radix-Sort" rowNames columns={["Tilfelle", "Kjøretid"]} rows={[
        ["Beste", "$\\Theta(d(n+k))$"],
        ["Forventet", "$\\Theta(d(n+k))$"],
        ["Verste", "$\\Theta(d(n+k))$"],
      ]} />
      <p>{rt("Med konstant $d$ og $k = O(n)$ er tiden $\\Theta(n)$.")}</p>
      <LectureFold title="Slik finner du kjøretiden til Radix-Sort">
        <LessonCalculation lines={[
          { result: "$d$ runder", reason: "Linje 1: én runde per siffer." },
          { result: "$\\Theta(n + k)$ per runde", reason: "Linje 2: hver runde er en Counting-Sort med $k$ mulige verdier." },
          { result: "$\\Theta(d(n + k))$", reason: "Gang sammen." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e26a-7"]} />
    </div>
  );
}

function BucketSort() {
  return (
    <div>
      <TopicGoal goal="kjøre Bucket-Sort på et eksempel, si hva vi antar om input, og finne kjøretiden i forventet og verste tilfelle (D5)." why="Den er lineær i forventning, men bare når antakelsen om input holder. Eksamen spør om nettopp den." />
      <Problem problem="Sortere tall som er jevnt spredt." input="En tabell $A$ med $n$ tall i $[0, 1)$." result="De samme tallene i stigende rekkefølge." />
      <h3>Hva vi antar om input</h3>
      <LessonDefinitions definitions={[
        { term: "Uniform", text: "Alle verdier i $[0, 1)$ er like sannsynlige." },
        { term: "Uavhengig", text: "Ett tall sier ingenting om de andre." },
      ]} />
      <h3>Ideen</h3>
      <p>{rt("Fordel tallene i $n$ bøtter etter verdi. Sorter hver bøtte, og les ut bøttene i rekkefølge. Er tallene jevnt spredt, blir hver bøtte liten.")}</p>
      <BucketSortSimulation />
      <p><b>Stabil?</b> Ja, hvis tallene legges i bøttene i samme rekkefølge som i input, og hver bøtte sorteres stabilt.</p>
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til Bucket-Sort" rowNames columns={["Tilfelle", "Kjøretid", "Når"]} rows={[
        ["Beste", "$\\Theta(n)$", "tallene er spredt med få i hver bøtte"],
        ["Forventet", "$\\Theta(n)$", "input er uniform og uavhengig"],
        ["Verste", "$\\Theta(n^2)$", "alle tallene havner i én bøtte"],
      ]} />
      <LectureFold title="Slik finner du kjøretiden til Bucket-Sort">
        <LessonTable label="Forventet arbeid i hver linje" columns={["Linje", "Hva som skjer", "Forventet arbeid", "Hvorfor"]} rows={[
          ["3", "lag $n$ tomme bøtter", "$n$", "én bøtte per tall"],
          ["5", "legg hvert $A[i]$ i riktig bøtte", "$n$", "én gang per tall"],
          ["7", "sorter hver bøtte", "$O(n)$ totalt", "utregningen under"],
          ["8", "les ut bøttene", "$n$", "én gang per tall"],
        ]} />
        <p>{rt("Til sammen er det $\\Theta(n)$ i forventning. Linje 7 krever litt mer. La $n_i$ være antall tall i bøtte $i$.")}</p>
        <LessonCalculation lines={[
          { result: "$E[n_i] = n \\cdot \\frac{1}{n} = 1$", reason: "Hvert tall havner i bøtte $i$ med sannsynlighet $\\frac{1}{n}$." },
          { result: "$O(1 + n_i^2)$ per bøtte", reason: "Insertion-Sort på bøtte $i$." },
          { result: "$E[n_i^2] = \\operatorname{Var}(n_i) + E[n_i]^2$", reason: "Sammenhengen mellom varians og forventning." },
          { result: "$E[n_i^2] = (1 - \\frac{1}{n}) + 1 = 2 - \\frac{1}{n}$", reason: "$n_i$ er binomisk, med varians $1 - \\frac{1}{n}$." },
          { result: "$n \\cdot O(2 - \\frac{1}{n}) = O(n)$", reason: "Summen over $n$ bøtter." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e24d-2", "e16d-8"]} />
    </div>
  );
}

function Exercise4() {
  return (
    <div>
      <p>Du øver på sorteringsgrensen, stabilitet og valg av algoritme. Løsningene følger løsningsforslaget lf-04.</p>
      <p>Kodeoppgavene 11, 17 og 19 (Python) er utelatt, og det er også oppgave 23. Oppgave 21 og 22 handler om hauger, og ligger i øvingen til forelesning 5.</p>
      <ExamSection ids={["o4-2", "o4-3", "o4-4", "o4-5", "o4-6", "o4-7", "o4-8", "o4-9", "o4-10", "o4-12", "o4-13", "o4-14", "o4-15", "o4-16", "o4-18", "o4-20"]} title="Øvingsoppgaver til forelesning 4" />
    </div>
  );
}

function ExamReview() {
  return (
    <div>
      <h3>Algoritmene</h3>
      <LessonTable label="Kjøretider og stabilitet" rowNames columns={["Algoritme", "Beste", "Gjennomsnittlig / forventet", "Verste", "Stabil"]} rows={[
        ["Counting-Sort", "$\\Theta(n+k)$", "$\\Theta(n+k)$", "$\\Theta(n+k)$", "ja"],
        ["Radix-Sort", "$\\Theta(d(n+k))$", "$\\Theta(d(n+k))$", "$\\Theta(d(n+k))$", "ja, med stabil subrutine"],
        ["Bucket-Sort", "$\\Theta(n)$", "$\\Theta(n)$", "$\\Theta(n^2)$", "ja, med stabil subrutine"],
        ["Quicksort", "$\\Theta(n\\lg n)$", "$\\Theta(n\\lg n)$", "$\\Theta(n^2)$", "nei"],
        ["Randomized-Select", "$\\Theta(n)$", "$\\Theta(n)$", "$\\Theta(n^2)$", "–"],
        ["Select", "$O(n)$", "$O(n)$", "$O(n)$", "–"],
      ]} />
      <LessonTable label="Hva algoritmene forutsetter" rowNames columns={["Algoritme", "Forutsetning"]} rows={[
        ["Counting-Sort", "heltall mellom $0$ og $k$"],
        ["Radix-Sort", "tall med $d$ siffer, og en stabil sortering per siffer"],
        ["Bucket-Sort", "uniform, uavhengig input i $[0, 1)$ for forventet tid. Den er stabil når tallene også legges i bøttene i inputrekkefølge"],
        ["Quicksort", "ulike nøkler i tilfeldig rekkefølge for forventet tid"],
        ["Randomized-Select", "ulike nøkler for forventet tid. Snittet er over pivotvalgene"],
      ]} />

      <h3>Sorteringsgrensen</h3>
      <LessonFormula latex="2^h \ge n! \;\Rightarrow\; h \ge \lg n! = \Omega(n\lg n)" caption="Verste tilfelle for enhver sammenligningsbasert sortering" />

      <Reminder>
        <ul>
          <li>{rt("Counting-Sort er $\\Theta(n)$ bare når $k = O(n)$.")}</li>
          <li>Radix-Sort går fra minst til mest signifikante siffer, og hver runde må være stabil.</li>
          <li>{rt("Select finner de $k$ minste elementene i $O(n)$.")}</li>
        </ul>
      </Reminder>
    </div>
  );
}

export const LECTURE_ENTRY_4 = {
  no: "4", title: "Rangering i lineær tid (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Sorteringsgrensen", C: SortingBound },
    { id: 2, title: "Randomisert seleksjon", C: RandomizedSelect },
    { id: 3, title: "Select (median av medianer)", C: Select },
    { id: 4, title: "Tellesortering (Counting-Sort)", C: CountingSort },
    { id: 5, title: "Radikssortering (Radix-Sort)", C: RadixSort },
    { id: 6, title: "Bøttesortering (Bucket-Sort)", C: BucketSort },
    { id: 7, title: "Øving 4", C: Exercise4 },
    { id: 8, title: "Eksamensrepetisjon", C: ExamReview },
  ],
};
