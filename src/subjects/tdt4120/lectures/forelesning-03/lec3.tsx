// Forelesning 3: Splitt og hersk. Pensum: innledning del II, kap. 2.3, 4 (innledningen og 4.3–4.5) og 7, appendiks C, D og G i CLRS.
// Læringsmål C1–C7 (pensumheftet). Tema 2 ligger i lec3-rekurrenser.tsx, og tema 6 i lec3-masterteoremet.tsx.
// Pseudokoden og simuleringene følger lysarkene (forelesn03). Øving 3 og eksamensrepetisjon er tema 7 og 8.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { LessonFormula, LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { colorPseudo } from "../../../../components/lesson/pseudocode";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { Problem, TopicGoal } from "../shared/TopicIntro";
import { BISECT_ITERATIVE_CODE } from "../../bibliotek/algoritmer/binary-search/pseudokode";
import { BinarySearchSimulation } from "../../bibliotek/algoritmer/binary-search/Simulering";
import { ExpectedTimeFig, QuicksortCases } from "./lec3-figurer";
import { MasterTheorem } from "./lec3-masterteoremet";
import { MergeSortSimulation } from "../../bibliotek/algoritmer/merge-sort/Simulering";
import { PartitionSimulation, QuicksortSimulation } from "../../bibliotek/algoritmer/quicksort/Simulering";
import { RandomizedQuicksortSimulation } from "../../bibliotek/algoritmer/randomized-quicksort/Simulering";
import { RecursionAndIteration } from "./lec3-rekursjon-og-iterasjon";
import { Recurrences } from "./lec3-rekurrenser";
import { mc } from "./lec3-splitt-og-hersk-farger";

function DivideAndConquer() {
  return (
    <div>
      <TopicGoal goal="forklare rekursiv dekomponering og induksjon over delinstanser (C1), og hvorfor splitt og hersk ofte gir raskere algoritmer (C2)." why="Merge-Sort, Quicksort og Bisect bygger alle på denne ideen, og beviset for at de er riktige har samme form." />
      <h3>Ideen</h3>
      <p>Vi løser en stor instans ved å løse mindre instanser av samme type.</p>
      <ol className="plain">
        <li><b>Del</b> instansen i mindre delinstanser, ofte to like store.</li>
        <li><b>Løs</b> hver delinstans rekursivt. Når den er liten nok, løser vi den direkte.</li>
        <li><b>Kombiner</b> løsningene til en løsning for hele instansen.</li>
      </ol>
      <p>{rt("Det kan være flere enn to delinstanser. Vi skriver $a$ for antallet, og hver har størrelse $\\frac{n}{b}$. Delinstansene er uavhengige og overlapper ikke.")}</p>
      <h3>Begrepene</h3>
      <LessonDefinitions definitions={[
        { term: "Rekursjon", text: "En metode som kaller seg selv på et mindre problem." },
        { term: "Grunntilfelle", text: "Det minste problemet, som vi svarer direkte på." },
        { term: "$T(n)$", text: "Antall steg for et problem med $n$ tall." },
        { term: "Rekurrens", text: "En oppskrift for $T(n)$ med $T$ for mindre problemer." },
      ]} />
      <p>{rt("Et eksempel på en rekurrens er $T(n) = 2\\,T(\\frac{n}{2}) + n$. Tema 2 viser hvordan du løser den.")}</p>
      <h3>Hvorfor er det riktig?</h3>
      <p>Beviset er induksjon. Vi reduserer til mindre instanser helt til vi treffer grunntilfellet, og bygger oppover igjen derfra.</p>
      <ol className="plain">
        <li><b>Grunntilfellet:</b> vis at metoden er riktig for den minste instansen.</li>
        <li><b>Antakelsen:</b> anta at den er riktig for alle mindre instanser.</li>
        <li><b>Neste instans:</b> vis at de riktige delløsningene kombineres til en riktig løsning for hele instansen.</li>
      </ol>
      <h3>Hvorfor blir det raskere?</h3>
      <p>{rt("Arbeidet deles opp, og nivåene i rekursjonen blir få når delene er like store. Derfor sorterer Merge-Sort på $\\Theta(n\\lg n)$, mens Insertion-Sort bruker $\\Theta(n^2)$ i verste tilfelle.")}</p>
    </div>
  );
}

function BinarySearch() {
  return (
    <div>
      <TopicGoal goal="kjøre Bisect på et eksempel, forklare hvorfor den er riktig, og finne kjøretiden (C3)." why="Den viser hvor mye vi tjener på at tabellen er sortert: vi kan kaste halvparten i hver runde." />
      <Problem problem="Finne plassen til et bestemt tall uten å sjekke ett og ett." input="En sortert tabell $A$ og et tall $v$." result="Plassen til $v$, eller NIL hvis $v$ ikke finnes." />
      <h3>Slik gjør vi det</h3>
      <ol className="plain">
        <li>{rt("Finn midten: $q = \\lfloor \\frac{p + r}{2} \\rfloor$. $p$ er første plass, og $r$ er siste. Vi runder ned.")}</li>
        <li>{rt("Sammenlign $v$ med tallet på midten.")}</li>
        <li>Er de like, er vi ferdige. Er tallet mindre, ser vi på venstre halvdel. Er det større, ser vi på høyre halvdel.</li>
        <li>Gjenta med halvdelen som er igjen, til tallet er funnet eller området er tomt.</li>
      </ol>
      <BinarySearchSimulation />
      <h3>Hvorfor er det riktig?</h3>
      <p>{rt("Vi bruker induksjon over lengden på $A[p..r]$. Er $p > r$, finnes ikke $v$ der, og vi svarer NIL. Ellers er $q$ midten. Er $v = A[q]$, svarer vi $q$. Er $v < A[q]$, kan $v$ bare ligge i $A[p..q-1]$, fordi $A$ er sortert. Ellers kan den bare ligge i $A[q+1..r]$. Det rekursive kallet er riktig etter induksjonshypotesen.")}</p>
      <h3>Iterativ versjon: Bisect′</h3>
      <p>Den samme ideen kan skrives uten rekursjon. Det er vanligvis raskere, fordi vi slipper kostnaden ved funksjonskall.</p>
      <PseudocodeWindow title="BISECT′(A, p, r, v)" lines={BISECT_ITERATIVE_CODE.slice(1)} fontSize={14} />
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til Bisect og Bisect′" rowNames columns={["Tilfelle", "Kjøretid", "Når"]} rows={[
        ["Beste", "$\\Theta(1)$", "$v$ står midt i tabellen, så første sjekk treffer"],
        ["Verste", "$\\Theta(\\lg n)$", "vi må halvere til ett tall er igjen"],
      ]} />
      <p>{rt("Tabellen må være sortert. Er den ikke det, må vi sortere først, og det koster $\\Theta(n\\lg n)$ med Merge-Sort.")}</p>
      <LectureFold title="Slik finner du kjøretiden til Bisect">
        <LessonSteps steps={[
          { title: "Rekurrensen", lines: [
            { result: "T(n) = T\\!\\left(\\frac{n}{2}\\right) + 1", reason: "Ved bom gjør hvert kall konstant arbeid og halverer området." },
          ] },
          { title: "Størrelsen etter k runder", lines: [
            { result: "\\frac{n}{2^k}", reason: "Hver runde halverer området: $n \\to \\frac{n}{2} \\to \\frac{n}{4} \\to \\ldots$" },
          ] },
          { title: "Antall runder", lines: [
            { result: "\\frac{n}{2^k} = 1 \\quad\\Rightarrow\\quad 2^k = n", reason: "Vi er ferdige når området har 1 tall." },
            { result: "k = \\lg n", reason: "$\\lg$ er den inverse av $2^k$, så $2^{\\lg n} = n$." },
          ] },
          { title: "Kontroll med n = 7", lines: [
            { result: "2^2 = 4 < 7 < 8 = 2^3 \\quad\\Rightarrow\\quad 2 < \\lg 7 < 3", reason: "Vi finner $\\lg 7$ ved å sammenligne med potenser av 2." },
            { result: "\\lg 7 \\approx 2{,}81 \\quad\\Rightarrow\\quad 3 \\text{ runder}", reason: "Vi runder opp, siden en runde til trengs for å nå 1 tall." },
          ] },
          { title: "Svar", lines: [{ result: "T(n) = \\Theta(\\lg n)", reason: "Området halveres hver runde, uansett hvor stor $n$ er." }] },
        ]} />
      </LectureFold>
      <RecursionAndIteration />
      <ExamSection ids={["e19a-5"]} />
    </div>
  );
}

function MergeSort() {
  return (
    <div>
      <TopicGoal goal="kjøre Merge og Merge-Sort på et eksempel, forklare hvorfor de er riktige, og finne kjøretiden (C4)." why="Merge-Sort bruker $\Theta(n\lg n)$ uansett input, og er forbildet for hvordan vi analyserer splitt og hersk." />
      <Problem problem="Sortere en tabell." input="En tabell $A[p..r]$ med tall som kan sammenlignes." result="De samme tallene i stigende rekkefølge." />
      <h3>Ideen</h3>
      <p>Del i to på midten, sorter hver halvdel rekursivt, og flett de sorterte halvdelene til én. <b>Å flette</b> betyr å slå sammen to sorterte lister ved å ta det minste av de to første tallene hele tiden.</p>
      <MergeSortSimulation />
      <h3>Merge</h3>
      <p>{rt("Merge krever at $A[p..q]$ og $A[q+1..r]$ er sortert hver for seg. Etterpå er hele $A[p..r]$ sortert.")}</p>
      <p><b>Vaktpost:</b> {rt("$\\infty$ sist i $L$ og $R$ gjør at vi slipper å sjekke om en halvdel er tom. Er den ene tom, står $\\infty$ øverst der, og den andre halvdelen velges.")}</p>
      <LectureFold title={rt("Eksempel: Merge for hånd med $A[3..7] = 3, 4, 1, 2, 7$")}>
        <p>{rt("Med $p = 3$, $q = 4$ og $r = 7$ er venstre halvdel $3, 4$ og høyre halvdel $1, 2, 7$. Vi sammenligner de to fremste tallene, og skriver det minste til plass $k$, som starter på $p = 3$.")}</p>
        <LessonCalculation lines={[
          { result: "$1 < 3$", reason: "Skriv 1." },
          { result: "$2 < 3$", reason: "Skriv 2." },
          { result: "$3 \\le 7$", reason: "Skriv 3." },
          { result: "$4 \\le 7$", reason: "Skriv 4. Venstre halvdel er nå tom." },
          { result: "$A[3..7] = 1, 2, 3, 4, 7$", reason: "Kopier resten, som er 7." },
        ]} />
        <p>{rt("Hele tabellen blir $\\langle 1, 8, 1, 2, 3, 4, 7, 6, 8\\rangle$, fordi bare $A[3..7]$ endres.")}</p>
      </LectureFold>
      <h3>Hvorfor er det riktig?</h3>
      <p><b>Løkkeinvarianten i Merge:</b> {rt("Ved starten av hver runde inneholder $A[p..k-1]$ de $k - p$ minste tallene, sortert. Hver runde setter det minste av de to fremste tallene inn på plass $k$, så invarianten holder. Når løkken er ferdig, er hele $A[p..r]$ sortert.")}</p>
      <p><b>Merge-Sort:</b> {rt("Vi bruker induksjon over lengden. Er $p \\ge r$, er delen allerede sortert. Ellers er $A[p..q]$ og $A[q+1..r]$ sortert etter induksjonshypotesen, og Merge gjør $A[p..r]$ sortert.")}</p>
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til Merge og Merge-Sort" rowNames columns={["Algoritme", "Kjøretid", "Hvorfor"]} rows={[
        ["Merge", "$\\Theta(n)$", "hvert tall kopieres til en hjelpetabell én gang, og skrives tilbake én gang"],
        ["Merge-Sort", "$\\Theta(n\\lg n)$ i alle tilfeller", "$\\lg n$ nivåer med fletting, og hvert nivå koster $n$"],
      ]} />
      <p>{rt("Svakheten er at flettingen trenger en ekstra tabell med $n$ plasser, så Merge-Sort sorterer ikke på stedet.")}</p>
      <LectureFold title="Slik finner du kjøretiden til Merge-Sort">
        <p>Tema 2 løser rekurrensen. Her ser vi hvor kostnaden kommer fra, linje for linje.</p>
        <LessonTable label="Hvor mange ganger hver linje kjøres" columns={["Linje", "Kode", "Generelt", "Med $n = 4$", "Hvorfor"]} rows={[
          ["1", <code>{colorPseudo("if p ≥ r")}</code>, "$2n - 1$", "7", "alle kall sjekker linje 1, også bunnkallene"],
          ["2", <code>{colorPseudo("return")}</code>, "$n$", "4", "bare bunnkallene, med ett element"],
          ["3", <code>{colorPseudo("q = ⌊(p + r)/2⌋")}</code>, "$n - 1$", "3", "bare kall som deler"],
          ["4", <code>{colorPseudo("MERGE-SORT(A, p, q)")}</code>, "$n - 1$", "3", "ett kall for hver deling, venstre"],
          ["5", <code>{colorPseudo("MERGE-SORT(A, q + 1, r)")}</code>, "$n - 1$", "3", "ett kall for hver deling, høyre"],
          ["6", <code>{colorPseudo("MERGE(A, p, q, r)")}</code>, "$n \\lg n$", "8", "flettingen koster $n$ per nivå, og det er $\\lg n$ nivåer"],
        ]} />
        <LessonCalculation lines={[
          { result: "$(2n - 1) + n + (n - 1) + 2(n - 1) + n \\lg n$", reason: "Legg sammen linjene." },
          { result: "$n\\lg n + 6n - 4$", reason: "Med $n = 4$ er det $7 + 4 + 3 + 6 + 8 = 28$." },
          { result: "$\\Theta(n \\lg n)$", reason: "Flettingen dominerer i alle tilfeller." },
        ]} />
      </LectureFold>
    </div>
  );
}

function Quicksort() {
  return (
    <div>
      <TopicGoal goal="kjøre Partition og Quicksort på et eksempel, forklare hvorfor de er riktige, og finne kjøretiden i beste, verste og forventet tilfelle (C5)." why="Quicksort er ofte raskest i praksis, men verste tilfelle er $\Theta(n^2)$. Eksamen spør hva som utløser det." />
      <Problem problem="Sortere en tabell på stedet." input="En tabell $A[p..r]$ med tall som kan sammenlignes." result="$A[p..r]$ sortert stigende." />
      <h3>Ideen</h3>
      <p>Velg et tall, pivoten. Flytt små tall til venstre for den og store tall til høyre. Sorter så hver del på samme måte.</p>
      <h3>Partition</h3>
      <p>{rt("Partition deler $A[p..r]$ rundt pivoten $x$, som er tallet helt til høyre. $i$ er grensen for den lille delen, og $j$ leser gjennom tallene. Til slutt står pivoten på sin endelige plass $q$.")}</p>
      <PartitionSimulation />
      <p><b>Løkkeinvarianten i Partition:</b> {rt("Til enhver tid er $A[p..i] \\le x$, $A[i+1..j-1] > x$ og $A[r] = x$. Når løkken er ferdig, står pivoten på plass $q = i + 1$, med alt til venstre $\\le x$ og alt til høyre $> x$ (CLRS 7.1, s. 184–185).")}</p>
      <p><b>Kjøretid:</b> {rt("$\\Theta(n)$. Løkken går gjennom de $n - 1$ andre tallene én gang, og hver runde koster konstant tid. Partition jobber på stedet, med konstant ekstra plass.")}</p>
      <h3>Quicksort</h3>
      <QuicksortSimulation />
      <p><b>Hvorfor er det riktig?</b> {rt("Etter Partition står pivoten på sin endelige plass. Quicksort sorterer så begge delene rekursivt, og da er hele $A[p..r]$ sortert.")}</p>
      <h3>Randomized-Quicksort</h3>
      <p>Pivoten er et tilfeldig valgt tall i delen. Det byttes bakerst, og så partisjonerer vi som vanlig. Begrunnelsen for at det er riktig, er derfor den samme.</p>
      <RandomizedQuicksortSimulation />
      <h3>Kjøretid</h3>
      <QuicksortCases />
      <CommonMistake>{"Å tro at tilfeldig pivot fjerner verste tilfelle. Er alle tallene like, er ingen større enn pivoten. Delene blir $n - 1$ og $0$ uansett hvilket tall som velges, og kjøretiden blir $\\Theta(n^2)$."}</CommonMistake>
      <p>{rt("Vanlig Quicksort har et fast verste input, for eksempel en sortert tabell. Der er pivoten alltid det største tallet, og det gir $\\Theta(n^2)$ hver gang. Med ulike nøkler har Randomized-Quicksort forventet tid $\\Theta(n\\lg n)$, men uheldige pivotvalg kan fortsatt gi $\\Theta(n^2)$.")}</p>
      <LectureFold title="Slik finner du kjøretiden i verste og beste tilfelle">
        <h4>Verste tilfelle: én del er tom</h4>
        <LessonCalculation lines={[
          { result: "$T(n) = T(n-1) + n, \\quad T(0) = 0$", reason: "Pivoten gir delene $n-1$ og $0$, og delingen koster $n$." },
          { result: "$T(n) = n + (n-1) + \\ldots + 1$", reason: "Sett rekurrensen inn i seg selv." },
          { result: "$T(n) = \\frac{n(n+1)}{2}$", reason: "Gauss-summen. Med $n = 4$ er $4 + 3 + 2 + 1 = 10 = \\frac{4 \\cdot 5}{2}$." },
          { result: "$T(n) = \\Theta(n^2)$", reason: "Behold det største leddet." },
        ]} />
        <h4>Beste tilfelle: pivoten deler omtrent likt</h4>
        <LessonCalculation lines={[
          { result: "$T(n) = 2\\,T(\\frac{n}{2}) + \\Theta(n)$", reason: "To deler med størrelse $\\frac{n}{2}$." },
          { result: "$T(n) = \\Theta(n\\lg n)$", reason: "Samme rekurrens som Merge-Sort." },
        ]} />
      </LectureFold>
      <h3>{rt("Hvorfor blir forventet tid $n\\lg n$?")}</h3>
      <ExpectedTimeFig />
      <LectureFold title="Slik finner du forventet antall sammenligninger (CLRS 7.4.2)">
        <p>Dette er pensum. Vi ser på hvert par av elementer for seg, og finner sannsynligheten for at de sammenlignes. Da slipper vi å følge alle delingene.</p>
        <LessonSteps steps={[
          { title: "Antall sammenligninger som en sum", lines: [
            { result: "X = \\sum_{i<j} X_{ij}", reason: "Gi elementene navnene $z_1 < z_2 < \\ldots < z_n$ etter størrelse. $X_{ij} = 1$ hvis $z_i$ og $z_j$ sammenlignes, ellers $0$." },
            { result: "E[X] = \\sum_{i<j} \\Pr[X_{ij} = 1]", reason: "Legg sammen forventningene. Det kalles linearitet." },
          ] },
          { title: "Sannsynligheten for at to elementer sammenlignes", lines: [
            { result: "\\Pr[X_{ij} = 1] = \\frac{2}{j - i + 1}", reason: "Fra og med $z_i$ til og med $z_j$ er det $j - i + 1$ elementer. Den første pivoten som velges blant dem, avgjør. De sammenlignes bare hvis den er $z_i$ eller $z_j$." },
          ] },
          { title: "Summen over alle par", lines: [
            { result: "E[X] = \\sum_{k=1}^{n-1} (n - k)\\,\\frac{2}{k + 1}", reason: "Sett inn sannsynlighetene. Det er $n - k$ par med avstand $k = j - i$." },
            { result: "E[X] \\le 2n\\,H_n", reason: "Hvert ledd er høyst $\\frac{2n}{k+1}$, og $\\sum_{k=1}^{n-1} \\frac{1}{k+1} = H_n - 1 \\le H_n$ (harmonisk tall)." },
            { result: "E[X] = O(n\\lg n)", reason: "$H_n = \\Theta(\\lg n)$." },
            { result: "E[X] = \\Omega(n\\lg n)", reason: "Nedre grense: for $k \\le n/2$ er $n - k \\ge n/2$, så hvert ledd er minst $\\frac{n}{k+1}$. Summen over disse gir $\\Omega(n\\lg n)$." },
          ] },
          { title: "Kontroll med n = 4", lines: [
            { result: "E[X] = 3 \\cdot 1 + 2 \\cdot \\tfrac{2}{3} + \\tfrac{2}{4} = 4{,}83", reason: "Avstand 1: $(1,2), (2,3), (3,4)$, hver gir $\\frac{2}{2} = 1$. Avstand 2: $(1,3), (2,4)$, hver gir $\\frac{2}{3}$. Avstand 3: $(1,4)$ gir $\\frac{2}{4}$." },
            { result: "4{,}83 \\le 16{,}7", reason: "Øvre grense: $2nH_n = 2 \\cdot 4 \\cdot (1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4}) \\approx 16{,}7$." },
          ], answer: "Forventet tid er $\\Theta(n\\lg n)$ for tabeller med ulike nøkler og uniformt tilfeldig pivot." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e26a-4", "e24d-16"]} />
    </div>
  );
}

function Exercise3() {
  return (
    <div>
      <p>{rt("Du øver på sorteringsbegrepene, Partition og Merge på konkrete tall, og på rekurrenser med masterteoremet, rekursjonstrær og substitusjon. Løsningene følger løsningsforslaget lf-03.")}</p>
      <p>Prøv først uten å se på svaret. Bruker du masterteoremet, følger du de fem stegene i tema 6.</p>
      <p>Kodeoppgavene 9 og 11 (Python), som testes i INGInious, er utelatt. Det er også oppgave 23 og 24. I oppgave 20 bruker løsningsforslaget variabelskifte, som ikke er pensum, så løsningen her klarer seg uten.</p>
      <ExamSection ids={["o3-2", "o3-3", "o3-4", "o3-5", "o3-6", "o3-7", "o3-8", "o3-10", "o3-12", "o3-13", "o3-14", "o3-15", "o3-16", "o3-17", "o3-18", "o3-19", "o3-20", "o3-21", "o3-22"]} title="Øvingsoppgaver til forelesning 3" />
    </div>
  );
}

const [a, b, f, cc, d, k] = [mc("a", "a"), mc("b", "b"), mc("f", "f(n)"), mc("c", "c"), mc("d", "d"), mc("k", "k")];

function ExamReview() {
  return (
    <div>
      <h3>Begrepene</h3>
      <LessonTable label="Begrepene i forelesning 3" rowNames columns={["Begrep", "Betyr"]} rows={[
        ["Splitt og hersk", "Del, løs delene, kombiner."],
        ["Rekurrens", "$T(n)$ med $T$ for mindre instanser."],
        ["Grunntilfelle", "Minste instans. $T(1)$ er kjent."],
        ["Pivot", "Tallet vi deler rundt. Står på sin endelige plass etterpå."],
        ["Partition", "Tall som er mindre enn eller lik pivoten til venstre, større til høyre."],
        ["$\\lg$", "$\\lg n = \\log_2 n$."],
      ]} />

      <h3>Algoritmene</h3>
      <LessonTable label="Input og forutsetninger" rowNames columns={["Algoritme", "Input og output", "Forutsetning"]} rows={[
        ["Bisect", "tabell $A$ og verdi $v$. Output: plassen til $v$, eller NIL", "$A$ må være sortert"],
        ["Merge-Sort", "tabell $A$ med $n$ tall. Output: $A$ sortert stigende", "ingen"],
        ["Quicksort", "tabell $A$ med $n$ tall. Output: $A$ sortert stigende", "ingen"],
        ["Randomized-Quicksort", "samme som Quicksort", "uniformt tilfeldig pivot, og ulike nøkler for forventet tid"],
      ]} />
      <LessonTable label="Kjøretidene" rowNames columns={["Algoritme", "Beste", "Gjennomsnittlig / forventet", "Verste"]} rows={[
        ["Bisect", "$\\Theta(1)$", "$\\Theta(\\lg n)$", "$\\Theta(\\lg n)$"],
        ["Merge-Sort", "$\\Theta(n\\lg n)$", "$\\Theta(n\\lg n)$", "$\\Theta(n\\lg n)$"],
        ["Quicksort", "$\\Theta(n\\lg n)$", "$\\Theta(n\\lg n)$", "$\\Theta(n^2)$"],
        ["Randomized-Quicksort", "$\\Theta(n\\lg n)$", "$\\Theta(n\\lg n)$, med ulike nøkler", "$\\Theta(n^2)$"],
      ]} />
      <LessonTable label="Hvorfor de er riktige, og styrker og svakheter" rowNames columns={["Algoritme", "Hvorfor den er riktig", "Styrker og svakheter"]} rows={[
        ["Bisect", "hver sammenligning halverer intervallet, og $v$ er i det som er igjen hvis den finnes", "rask, men krever sortert input"],
        ["Merge-Sort", "flettingen tar alltid det minste av de gjenværende, så etter flettingen er delen sortert", "stabil, og like rask på alle input, men trenger $\\Theta(n)$ hjelpeplass"],
        ["Quicksort", "etter partisjonen står pivoten på sin endelige plass", "på stedet og rask i praksis, men ikke stabil"],
        ["Randomized-Quicksort", "samme som Quicksort", "ingen fast input er verst når nøklene er ulike. Med bare like nøkler tar alle kjøringer $\\Theta(n^2)$"],
      ]} />

      <h3>Formler</h3>
      <LessonFormula latex={"T(n) = " + a + "\\,T(n/" + b + ") + " + f + " \\quad\\text{med}\\quad " + cc + " = \\log_{" + b + "} " + a} caption="Masterteoremet" />
      <LessonFormulas formulas={[
        { latex: d + " < " + cc + " \\Rightarrow \\Theta(n^{" + cc + "})", caption: "Tilfelle 1" },
        { latex: d + " = " + cc + " \\Rightarrow \\Theta(n^{" + cc + "}\\lg^{" + k + "+1} n)", caption: "Tilfelle 2, med $k \\ge 0$" },
        { latex: d + " > " + cc + " \\Rightarrow \\Theta(" + f + ")", caption: "Tilfelle 3, når regulariteten holder" },
      ]} />
      <LessonFormulas formulas={[
        { latex: "\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}" },
        { latex: "\\sum_{k=1}^{n}(2k-1) = n^2" },
        { latex: "b^{\\log_b a} = a" },
      ]} />

      <h3>Fremgangsmåtene</h3>
      <LessonTable label="Fremgangsmåtene" rowNames columns={["Metode", "Steg"]} rows={[
        ["Masterteoremet", "Finn $a$, $b$ og $f(n)$. Regn ut $c$. Sammenlign $d$ med $c$. I tilfelle 3 sjekker du regulariteten."],
        ["Substitusjon", "Gjett løsningen. Sett inn og vis at den holder. Sjekk grunntilfellet."],
        ["Rekursjonstre", "Finn kostnaden per nivå og antall nivåer, og summer."],
        ["Bisect", "$n/2^k = 1$, så $k = \\lg n$."],
      ]} />

      <Reminder>
        <ul>
          <li>{rt("Tilfelle 2 gir ett ekstra lg: $\\lg^{k+1}$.")}</li>
          <li>{rt("Quicksort er $\\Theta(n^2)$ på sortert input og på like elementer.")}</li>
          <li>{rt("$\\log_2 3 \\approx 1{,}585$.")}</li>
        </ul>
      </Reminder>
      <CommonMistake several>
        <ul>
          <li>{rt("Å bruke masterteoremet på $T(n-1)$. Det gjelder bare $T(n) = aT(n/b) + f(n)$.")}</li>
          <li>Å tro at randomisering fjerner verste tilfelle. Det blir bare usannsynlig når nøklene er ulike.</li>
        </ul>
      </CommonMistake>
    </div>
  );
}

export const LECTURE_ENTRY_3 = {
  no: "3", title: "Splitt og hersk (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Hva er splitt og hersk?", C: DivideAndConquer },
    { id: 2, title: "Rekurrenser", C: Recurrences },
    { id: 3, title: "Binærsøk", C: BinarySearch },
    { id: 4, title: "Merge sort", C: MergeSort },
    { id: 5, title: "Quicksort", C: Quicksort },
    { id: 6, title: "Masterteoremet", C: MasterTheorem },
    { id: 7, title: "Øving 3", C: Exercise3 },
    { id: 8, title: "Eksamensrepetisjon", C: ExamReview },
  ],
};
