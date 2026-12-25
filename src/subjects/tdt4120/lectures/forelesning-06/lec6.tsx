// Forelesning 6: Dynamisk programmering (ordinært eksamenspensum). Temainndelingen følger lysarkene
// (forelesn06_kort.pdf, side 4): 1 Mer om dekomponering, 2 Stavkapping, 3 Dyn. prog.: hva er det?, 4 LCS, 5 Ryggsekk.
// Temaene 6 og 7 er øving 6 og eksamensrepetisjon. Standarden: docs/standarder/tdt4120-pedagogisk-standard.md.
// Læringsmål F1–F9 og Z1–Z10 (pensumheftet s. 8).
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { LessonFormula, LessonFormulas } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { rt } from "../../../../components/lesson/teachingText";
import { BottomUpCutRodSimulation } from "../../bibliotek/algoritmer/bottom-up-cut-rod/Simulering";
import { KnapsackItemsSimulation } from "../../bibliotek/algoritmer/knapsack-items/Simulering";
import { RECURSIVE_KNAPSACK_CODE } from "../../bibliotek/algoritmer/knapsack-recursive/pseudokode";
import { KnapsackSimulation } from "../../bibliotek/algoritmer/knapsack/Simulering";
import { LcsLengthSimulation } from "../../bibliotek/algoritmer/lcs-length/Simulering";
import { CutRodComparison } from "../../bibliotek/algoritmer/memoized-cut-rod/Sammenligning";
import { EXTENDED_BOTTOM_UP_CUT_ROD_CODE } from "../../bibliotek/algoritmer/print-cut-rod-solution/pseudokode";
import { PrintCutRodSimulation } from "../../bibliotek/algoritmer/print-cut-rod-solution/Simulering";
import { PrintLcsSimulation } from "../../bibliotek/algoritmer/print-lcs/Simulering";
import { CODE_WINDOW, VARIABLE_COLOURS } from "../../bibliotek/dynamisk-programmering/farger";
import { ExamSection } from "../../exams/felles-eksamen";
import { Problem, TopicGoal } from "../shared/TopicIntro";
import { TrappFire } from "./lec6-intro";
import { DagFig, LengsteEnkelFig, OptDelFig, TrappDelFig, TreDagFig } from "./lec6-tema1";
import { DelgrafStavFig, RekMemoFig, SimStavValg } from "./lec6-tema2";
import { TopDownBottomUpT3, TreOgDag } from "./lec6-tema3";
import { DelsekvensFig, LcsRegelFig, LcsStrengFig } from "./lec6-tema4";
import { RyggsekkBitsFig, RyggsekkGradigFig, RyggsekkProblemFig, TaEllerLaFig } from "./lec6-tema5";

const STAV = "r[n] = \\max_{1 \\le i \\le n}\\bigl(p[i] + r[n - i]\\bigr)";
const LCS = "c[i,j] = \\begin{cases} 0 & \\text{hvis } i = 0 \\text{ eller } j = 0 \\\\ c[i-1,j-1] + 1 & \\text{hvis } x_i = y_j \\\\ \\max\\{c[i-1,j],\\, c[i,j-1]\\} & \\text{hvis } x_i \\ne y_j \\end{cases}";
const RYGGSEKK = "K[i,j] = \\begin{cases} K[i-1,j] & \\text{hvis } w_i > j \\\\ \\max\\{K[i-1,j],\\; v_i + K[i-1,j-w_i]\\} & \\text{ellers} \\end{cases}";

function Decomposition() {
  return (
    <div>
      <TopicGoal goal="dele et problem i delinstanser, tegne delinstansgrafen, og forklare hva optimal delstruktur er (F1, F6)." why="Dynamisk programmering bygger svaret av delinstanser. Uten optimal delstruktur blir svaret feil." />
      <p>Vi vil telle hvor mange måter det finnes å gå opp en trapp med tre trinn, når vi kan ta ett eller to trinn om gangen.</p>
      <p>{rt("Vi kan telle direkte: $1+1+1$, $1+2$ og $2+1$. Det er $3$ måter. Dekomponering gjør det samme, men ved å dele problemet opp i mindre trappeproblemer.")}</p>
      <h3>Delinstanser og grunntilfeller</h3>
      <TrappDelFig />
      <LessonDefinitions definitions={[
        { term: "Hovedinstans", text: "Problemet vi vil løse." },
        { term: "Delinstans (delproblem)", text: "Et mindre tilfelle av samme problem, som hovedinstansen bruker for å finne sitt svar." },
        { term: "Grunntilfelle", text: "En delinstans vi kjenner svaret til uten å dele videre." },
      ]} />
      <p>{rt("I trappen er $f(3)$ hovedinstansen, altså antall måter å komme opp til trinn 3 på. $f(2)$ og $f(1)$ er delinstanser av $f(3)$. Grunntilfellene er $f(0) = 1$, siden vi står på bakken, og $f(1) = 1$, siden ett trinn er én måte.")}</p>
      <p>{rt("Samme deling gjelder for alle trinn over 1: $f(n) = f(n-1) + f(n-2)$, med grunntilfellene $f(0) = f(1) = 1$. Da blir $f(2) = f(1) + f(0) = 2$ og $f(3) = f(2) + f(1) = 3$.")}</p>
      <h3>Delinstansgraf (F1)</h3>
      <p>En delinstansgraf viser hvilke delinstanser hver delinstans trenger. Vi bruker den samme trappen.</p>
      <DagFig />
      <LessonDefinitions definitions={[
        { term: "DAG", text: "Rettet, asyklisk graf: rettede piler og ingen sykler." },
      ]} />
      <p>Delinstansgrafen i dynamisk programmering er alltid en DAG.</p>
      <h3>Tre eller DAG?</h3>
      <p>{rt("I splitt og hersk er delinstansene disjunkte, så grafen blir et tre. I dynamisk programmering kan en delinstans brukes flere ganger, så grafen blir en DAG. Her er $f(1)$ delt, og den er markert i rødt. Overlapp utdypes i tema 3.")}</p>
      <TreDagFig />
      <h3>Optimal delstruktur (F6)</h3>
      <LessonDefinitions definitions={[
        { term: "Optimal delstruktur", text: "Det finnes en optimal løsning som kan settes sammen av optimale delløsninger." },
      ]} />
      <p>Vi finner korteste vei fra 1 til 4 i grafen under. Alle kanter har lengde 1, og vi velger veien via 2.</p>
      <OptDelFig />
      <p><b>Hvorfor delveiene må være optimale:</b> Anta at delveien fra 1 til 2 i den optimale veien ikke er optimal. Da finnes det en kortere vei fra 1 til 2. Vi bytter den inn og får en kortere vei fra 1 til 4 enn den optimale. Det er en motsigelse, så delveien må være optimal. Det samme gjelder delveien fra 2 til 4.</p>
      <h3>Når samme dekomponering ikke fungerer</h3>
      <LessonDefinitions definitions={[
        { term: "Enkel vei", text: "En vei som ikke besøker noen node to ganger." },
      ]} />
      <p>{rt("Vi prøver samme dekomponering for lengste enkle vei fra 1 til 4, i samme graf. Lengste enkle vei fra 1 til 2 er $1 \\to 3 \\to 4 \\to 2$, og lengste enkle vei fra 2 til 4 er $2 \\to 1 \\to 3 \\to 4$.")}</p>
      <LengsteEnkelFig />
      <p>Delveiene bruker de samme nodene, så de kan ikke settes sammen til en enkel vei. Den lengste enkle veien fra 1 til 4 har lengde 2, ikke 6. Delinstansene kan derfor ikke løses uavhengig av hverandre med bare endepunktene som tilstand. Tilstanden må også si hvilke noder som allerede er brukt.</p>
      <p>Lengste enkle vei er NP-hardt (CLRS s. 386, kap. 34). Vi kjenner ingen effektiv algoritme for det, men ingen har bevist at det ikke finnes en.</p>
    </div>
  );
}

function RodCutting() {
  return (
    <div>
      <TopicGoal goal="sette opp rekurrensen for stavkapping, løse den med memoisering og bottom-up, og hente ut kuttene (F3, F4, F5, F8)." why="Stavkapping viser hele metoden på ett lite eksempel. LCS og ryggsekk følger samme oppskrift." />
      <Problem problem="Kutte en stav slik at bitene kan selges for høyest mulig pris." input="Lengden $n$, og en pris $p[i]$ for hver lengde $i$. Eksempelet er en stav på 4 cm." result="Den høyeste prisen $r[n]$, og hvilke biter som gir den." />
      <p>Staven kan selges hel, eller kuttes i biter. Prisen for hver lengde står øverst. Velg første kutt under.</p>
      <SimStavValg />
      <p>{rt("Resten kan kappes videre. Best er $2 + 2$ cm, med pris $10$.")}</p>
      <h3>Rekurrensen</h3>
      <p>{rt("$r[n]$ er beste pris for en stav på $n$ cm. Første bit $i$ gir pris $p[i]$, og resten $n - i$ cm gir $r[n-i]$.")}</p>
      <LessonFormula latex={STAV} caption="Grunntilfellet er $r[0] = 0$." />
      <p>{rt("Eksempel: $r[4] = \\max(1 + 8,\\; 5 + 5,\\; 8 + 1,\\; 9 + 0) = 10$.")}</p>
      <p>Vi prøver alle første biter. Resten løses optimalt, så hele løsningen blir optimal for den første biten.</p>
      <LectureFold title="Fordypning: hvorfor rekurrensen er riktig">
        <p>{rt("Induksjon over $n$. Grunntilfelle: $r[0] = 0$ er riktig. Steg: Anta at $r[k]$ er riktig for $k < n$. Med første bit $i$ er beste pris $p[i] + r[n - i]$. Maksimum over alle $i$ er da $r[n]$.")}</p>
      </LectureFold>
      <h3>Delinstansgrafen</h3>
      <p>{rt("Pilen fra $r[j]$ til $r[j - i]$ betyr at $r[j]$ trenger $r[j - i]$ når første bit er $i$ cm.")}</p>
      <DelgrafStavFig />
      <h3>Rekursjon og memoisering</h3>
      <p>Vanlig rekursjon regner samme lengde flere ganger. Memoisering lagrer svaret første gang, og slår det opp senere.</p>
      <RekMemoFig />
      <p>Velg algoritme under, og følg steg for steg.</p>
      <CutRodComparison />
      <p><b>Kjøretid, vanlig rekursjon:</b> {rt("$\\Theta(2^n)$. Hvert kall gjør ett kall per kuttlengde, så antall kall dobles for hver cm. For $n = 4$ blir det $2^4 = 16$ kall.")}</p>
      <p><b>Kjøretid, memoisering:</b> {rt("$\\Theta(n^2)$. Hver av de $n + 1$ lengdene regnes ut én gang, med opptil $n$ steg.")}</p>
      <h3>Bottom-up</h3>
      <p>{rt("Fyll $r$ fra lengde 1 og oppover. Hver celle bruker bare celler som allerede er fylt ut.")}</p>
      <BottomUpCutRodSimulation />
      <p><b>Kjøretid:</b> {rt("$\\Theta(n^2)$. Den indre løkken kjører $j$ ganger for hver $j$, så arbeidet er $1 + 2 + \\cdots + n = n(n+1)/2$.")}</p>
      <h3>Rekonstruksjon (F5)</h3>
      <p>{rt("$r[j]$ er en pris. $s[j]$ er første bit i en beste løsning for $j$ cm. Følg $s$ fra $n$ ned til 0 for å finne kuttene.")}</p>
      <PseudocodeWindow lines={EXTENDED_BOTTOM_UP_CUT_ROD_CODE} title="EXTENDED-BOTTOM-UP-CUT-ROD(p, n)" colors={VARIABLE_COLOURS} colorVars={CODE_WINDOW} fontSize="clamp(12px, 2.4vw, 15px)" />
      <PrintCutRodSimulation />
      <h3>Metodene sammenlignet</h3>
      <LessonTable label="Metodene for stavkapping" rowNames columns={["Metode", "Kjøretid", "Hvert delproblem"]} rows={[
        ["Vanlig rekursjon", "$\\Theta(2^n)$", "Regnes ut flere ganger"],
        ["Memoisering", "$\\Theta(n^2)$", "Regnes ut én gang, og slås opp senere"],
        ["Bottom-up", "$\\Theta(n^2)$", "Regnes ut én gang, i stigende rekkefølge"],
      ]} />
      <ExamSection ids={["e26a-10"]} />
    </div>
  );
}

function DynamicProgramming() {
  return (
    <div>
      <TopicGoal goal="forklare når dynamisk programmering fungerer, skille top-down og bottom-up, og bruke designmetoden i fire steg (F1–F4, F7)." why="Eksamen spør om begrepene, og om å lage en egen algoritme for et nytt problem." />
      <p>Dynamisk programmering løser hver delinstans én gang, lagrer svaret, og bruker det igjen. Trappen fra tema 1 viser idéen.</p>
      <TrappFire />
      <h3>Når fungerer det?</h3>
      <LessonDefinitions definitions={[
        { term: "Overlappende delinstanser (F7)", text: "Samme delinstans trengs flere ganger." },
        { term: "Optimal delstruktur (F6)", text: "En optimal løsning er satt sammen av optimale delløsninger." },
      ]} />
      <p>Overlapp gjør dynamisk programmering raskere, fordi det er noe å spare ved å lagre svaret. Optimal delstruktur gjør svaret riktig. Trappen har begge. Hvis optimal delstruktur ikke gjelder, se tema 1.</p>
      <h3>Tre eller DAG</h3>
      <p>Splitt og hersk deler problemet i delinstanser som ikke overlapper, så grafen blir et tre. Dynamisk programmering bruker de samme delinstansene flere ganger, så grafen blir en DAG.</p>
      <p>En pil fra A til B betyr at A trenger svaret til B. Pilene viser avhengighet. Beregningen går motsatt vei.</p>
      <TreOgDag />
      <h3>Top-down og bottom-up (F3, F4)</h3>
      <p>Top-down starter fra hovedinstansen og kaller seg selv. Med memoisering regnes hver delinstans ut én gang. Bottom-up starter fra grunntilfellene og fyller tabellen i avhengighetsrekkefølge.</p>
      <TopDownBottomUpT3 />
      <h3>Omvendt topologisk rekkefølge</h3>
      <LessonDefinitions definitions={[
        { term: "Topologisk rekkefølge", text: "En rekkefølge av nodene i en DAG der A kommer før B for hver pil fra A til B." },
        { term: "Omvendt topologisk rekkefølge", text: "Den motsatte rekkefølgen. I delinstansgrafen kommer hver delinstans da etter alle delinstansene den trenger." },
      ]} />
      <p>{rt("Pilene går fra en delinstans til dem den trenger. Derfor må bottom-up bruke en omvendt topologisk rekkefølge. Trappen har flere gyldige rekkefølger, for eksempel kan $f(1)$ og $f(0)$ bytte plass. Tallene i bottom-up-figuren over er én av dem.")}</p>
      <h3>Designmetoden i fire steg (F2)</h3>
      <ol className="plain">
        <li>Karakteriser en optimal løsning. Trappen: siste steg er 1 eller 2.</li>
        <li>{rt("Definer rekurrensen. Trappen: $f(n) = f(n-1) + f(n-2)$, med $f(0) = f(1) = 1$.")}</li>
        <li>Beregn verdien, top-down med memoisering eller bottom-up.</li>
        <li>Konstruer en optimal løsning (F5). Lagre valget i hver delinstans, slik at du kan hente ut selve løsningen.</li>
      </ol>
      <h3>Korrekthet, kjøretid og minne</h3>
      <p><b>Korrekthet, cut-and-paste (Z4):</b> Anta at delløsningen i en optimal løsning ikke er optimal. Bytt den med en bedre, og få en bedre totalløsning. Det er en motsigelse.</p>
      <p><b>Kjøretid (Z6):</b> {rt("Antall delinstanser ganger arbeid per delinstans. Trappen har $n$ delinstanser med konstant arbeid, så kjøretiden er $\\Theta(n)$.")}</p>
      <p><b>Minne:</b> Tabellen bruker plass for å spare tid. Det lønner seg bare når delinstanser brukes flere ganger.</p>
      <ExamSection ids={["e22d-3", "e17a-4", "e17d-1b", "e21a-4", "e23a-15", "e23a-19", "e25a-12", "e26a-18"]} />
    </div>
  );
}

function LongestCommonSubsequence() {
  return (
    <div>
      <TopicGoal goal="sette opp rekurrensen for LCS, fylle tabellen, og lese ut en lengste felles delsekvens (F5, F8)." why="LCS viser dynamisk programmering med to indekser, og hvordan pilene i tabellen gir selve løsningen." />
      <Problem problem="Finne den lengste teksten som er en delsekvens av begge." input="To tekster, X og Y, med $m$ og $n$ tegn." result="Lengden av en lengste felles delsekvens (LCS), og selve delsekvensen." />
      <p>I en <b>delsekvens</b> står tegnene i samme rekkefølge, men kan ha hull.</p>
      <DelsekvensFig />
      <h3>Eksempel</h3>
      <LcsStrengFig />
      <h3>Rekurrensen</h3>
      <p>{rt("$c[i,j]$ er lengden av LCS for $X[1..i]$ og $Y[1..j]$. Celle $(i,j)$ bruker bare celler over, til venstre og diagonalt over til venstre.")}</p>
      <LessonFormula latex={LCS} />
      <LcsRegelFig />
      <LectureFold title="Fordypning: hvorfor rekurrensen er riktig (Z4)">
        <p>Hvis X[i] = Y[j], finnes det en LCS som slutter med dette paret. Ellers kan vi legge det til og få en lengre felles delsekvens. Resten er da en LCS av X[1..i−1] og Y[1..j−1].</p>
        <p>Hvis X[i] ≠ Y[j], kan en LCS ikke bruke begge som siste tegn. Den bruker enten ikke X[i], og er da en LCS av X[1..i−1] og Y[1..j]. Eller den bruker ikke Y[j], og er da en LCS av X[1..i] og Y[1..j−1]. Vi tar den største av de to. Dette er optimal delstruktur (CLRS, teorem 14.1).</p>
      </LectureFold>
      <h3>Tabellen</h3>
      <p><b>LCS-LENGTH</b> fyller c og b rad for rad. Lengden står til slutt i c[m, n].</p>
      <LcsLengthSimulation />
      <h3>Hent ut løsningen</h3>
      <p><b>PRINT-LCS</b> følger pilene b fra nederst til høyre. Hver ↖ gir et tegn i løsningen.</p>
      <PrintLcsSimulation />
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretidene for LCS" rowNames columns={["Algoritme", "Kjøretid"]} rows={[
        ["LCS-LENGTH", "$\\Theta(mn)$"],
        ["PRINT-LCS", "$O(m + n)$"],
      ]} />
      <ExamSection ids={["e25d-5", "e24d-20"]} />
    </div>
  );
}

function Knapsack() {
  return (
    <div>
      <TopicGoal goal="sette opp rekurrensen for 0-1 ryggsekk, fylle tabellen i Knapsack′, hente ut gjenstandene, og forklare hvorfor kjøretiden er pseudopolynomisk (F5, F9)." why="Den grådige regelen gir ikke alltid riktig svar her, så vi må sammenligne valgene." />
      <Problem problem="Velge gjenstander med størst mulig total verdi, uten at sekken blir for tung. Hver gjenstand kan tas med eller la ligge, og ingen kan tas med flere ganger." input="Gjenstander med verdi $v$ og vekt $w$, og en kapasitet $W$. I eksempelet tåler sekken vekt $5$." result="Den største verdien $K[n,W]$, og hvilke gjenstander som gir den." />
      <RyggsekkProblemFig />
      <h3>Å ta med eller ikke</h3>
      <p>For hver gjenstand sammenligner vi to valg: la den ligge, eller ta den med og bruke av kapasiteten. Verdien blir størst av de to.</p>
      <TaEllerLaFig />
      <h3>Rekurrensen</h3>
      <p>{rt("$K[i,j]$ er størst verdi med gjenstandene $1$ til $i$ og kapasitet $j$. Svaret er $K[n,W]$.")}</p>
      <LessonFormula latex={RYGGSEKK} caption="Grunntilfellene er $K[0,j] = 0$ og $K[i,0] = 0$." />
      <LectureFold title="Fordypning: hvorfor rekurrensen er riktig">
        <p>{rt("Induksjon over $i$. Grunntilfellet $K[0,j] = 0$ er riktig, fordi uten gjenstander er verdien 0. Anta at $K[i-1,j']$ er riktig for alle $j'$.")}</p>
        <p>{rt("En optimal løsning for $i$ og $j$ har enten gjenstand $i$ med, eller uten. Uten gjenstand $i$ er verdien høyst $K[i-1,j]$, og den kan oppnås. Med gjenstand $i$ er resten en løsning for gjenstandene $1$ til $i-1$ med kapasitet $j-w_i$, så verdien er høyst $v_i + K[i-1,j-w_i]$, og den kan oppnås. Den største av de to er optimal.")}</p>
      </LectureFold>
      <h3>Den rekursive formuleringen</h3>
      <p>{rt("Knapsack(n, W) regner ut de samme delinstansene rekursivt, og mange av dem regnes om igjen og igjen. Knapsack′ går i stedet gjennom alle delinstansene rad for rad, og lagrer svarene i $K$.")}</p>
      <PseudocodeWindow lines={RECURSIVE_KNAPSACK_CODE} title="Knapsack(n, W)" colors={VARIABLE_COLOURS} colorVars={CODE_WINDOW} fontSize="clamp(12px, 2.4vw, 15px)" />
      <h3>Tabellen</h3>
      <KnapsackSimulation />
      <h3>Hent ut gjenstandene (F5)</h3>
      <p>{rt("Start nederst til høyre. Er verdien lik raden over, er gjenstanden ikke med. Ellers er den med, og vi går til kapasitet $j - w_i$. Pensum lagrer valgene underveis, som pilene i LCS. HENT-UT er vår egen prosedyre.")}</p>
      <KnapsackItemsSimulation />
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretidene for ryggsekk" rowNames columns={["Algoritme", "Kjøretid", "Det den gjør"]} rows={[
        ["Knapsack, uten lagring", "eksponentiell", "to kall per gjenstand, og like kall gjentas"],
        ["Knapsack′", "$\\Theta(nW)$", "fyller $n \\cdot (W+1)$ celler"],
        ["HENT-UT", "$\\Theta(n)$", "én rad opp per steg"],
      ]} />
      <p>{rt("$\\Theta(nW)$ er pseudopolynomisk. $W$ er et tall i input, og bitlengden er $m \\approx \\lg W$. Når $W$ kan være $2^m$, er tiden eksponentiell i $m$. Hvis $W$ er polynomisk i $n$, er tiden polynomisk. Ryggsekkproblemet er NP-hardt.")}</p>
      <RyggsekkBitsFig />
      <h3>Hvorfor ikke grådig?</h3>
      <p>{rt("Grådig etter verdi per vekt fungerer for den kontinuerlige varianten (appendiks E), men ikke for 0-1. Med $W = 4$ og de samme gjenstandene tar den gjenstand 1, og da får ikke de andre plass.")}</p>
      <RyggsekkGradigFig />
      <ExamSection ids={["e22d-19", "e23d-9", "e18d-8"]} />
    </div>
  );
}

function Exercise() {
  return (
    <div>
      <p>Oppgavene er fra øving 6, og løsningene følger lf-06.</p>
      <p>Disse er ikke med som kort: refleksjonen (oppgave 1), kodeoppgavene som krever innlevering (7, 15, 16, 23), oppgave 24, som viser til eksamensløsninger og CLRS, og oppgavene 20–22. Oppgave 20 er grådig (forelesning 7). Oppgave 21 og 22 gjelder ubegrenset og begrenset ryggsekk, som ikke er en del av F9.</p>
      <ExamSection ids={["o6-2", "o6-3", "o6-4", "o6-5", "o6-6", "o6-8", "o6-9", "o6-10", "o6-11", "o6-12", "o6-13", "o6-14", "o6-17", "o6-18", "o6-19"]} title="Øving 6" />
    </div>
  );
}

function Review() {
  return (
    <div>
      <h3>Begreper og forskjeller</h3>
      <LessonTable label="Begrepene i forelesningen" rowNames columns={["Begrep", "Hva det betyr"]} rows={[
        ["Delinstansgraf", "En node per delinstans, og piler til delinstansene den trenger. En DAG, uten sykler."],
        ["Optimal delstruktur", "Den beste løsningen settes sammen av de beste løsningene for delinstansene."],
        ["Overlappende delinstanser", "Samme delinstans trengs flere ganger, så svaret lagres og slås opp."],
        ["Memoisering (top-down)", "Rekursjon med cache. Bare delinstanser som nås, regnes ut."],
        ["Bottom-up", "Fyll tabellen i rekkefølge, uten rekursjon. Alle delinstanser regnes ut."],
        ["Splitt og hersk mot dynamisk programmering", "Splitt og hersk har disjunkte delinstanser, så grafen er et tre. Dynamisk programmering har overlapp, så grafen er en DAG."],
        ["Delstreng mot delsekvens", "Delstreng: tegnene står rett etter hverandre. Delsekvens: samme rekkefølge, men hull er tillatt."],
        ["Rekonstruksjon", "Lagre valget i hver celle ($s$, pilene $b$ eller $K$), og følg dem tilbake for å hente ut løsningen."],
        ["Knapsack mot Knapsack′", "Knapsack regner rekursivt, og tar eksponentiell tid uten lagring. Knapsack′ fyller $K$ én gang, i $\\Theta(nW)$."],
      ]} />
      <h3>Rekurrensene</h3>
      <LessonFormulas formulas={[
        { latex: STAV, caption: "Stavkapping, med $r[0] = 0$" },
        { latex: LCS, caption: "LCS" },
        { latex: RYGGSEKK, caption: "Ryggsekk, med $K[0,j] = K[i,0] = 0$" },
      ]} />
      <h3>Algoritmer og kjøretid</h3>
      <LessonTable label="Algoritmene i forelesningen" rowNames columns={["Algoritme", "Tabell", "Kjøretid", "Utskrift"]} rows={[
        ["Stavkapping, rekursiv", "ingen", "$\\Theta(2^n)$", "–"],
        ["Stavkapping, med memoisering", "$r[j]$", "$\\Theta(n^2)$", "–"],
        ["Stavkapping, bottom-up", "$r[j]$ og $s[j]$", "$\\Theta(n^2)$", "PRINT-CUT-ROD-SOLUTION, $\\Theta(n)$"],
        ["LCS-LENGTH", "$c[i,j]$ og $b[i,j]$", "$\\Theta(mn)$", "PRINT-LCS, $O(m+n)$"],
        ["Knapsack′", "$K[i,j]$", "$\\Theta(nW)$", "HENT-UT, $\\Theta(n)$"],
      ]} />
      <Reminder>{rt("$\\Theta(nW)$ er pseudopolynomisk, fordi $W$ er et tall i input. Ryggsekkproblemet er NP-hardt.")}</Reminder>
      <CommonMistake several>
        <ul>
          <li>Å tro at endepunktene er nok for lengste enkle vei. Delveiene kan bruke de samme nodene, så tilstanden må si hvilke som er brukt (tema 1).</li>
          <li>Å tro at LCS handler om delstrenger. LCS handler om delsekvenser: tegnene står i rekkefølge, men kan ha hull (tema 4).</li>
          <li>Å bruke memoisering i splitt og hersk. Gevinsten uteblir når delinstansene ikke overlapper. Hver løses bare én gang, så det er ingenting å spare (tema 3).</li>
          <li>Å tro at memoisering alltid er raskere. Den sparer bare arbeid når delinstanser gjentas (tema 3, øving 6 oppgave 10–11).</li>
          <li>Å bruke en grådig regel på 0-1 ryggsekk. Den gjelder bare den kontinuerlige varianten. For 0-1 må vi bruke dynamisk programmering (tema 5).</li>
        </ul>
      </CommonMistake>
      <p className="small muted">De øvrige eksamensoppgavene står under temaene 2–5.</p>
      <ExamSection ids={["e23a-16", "e25d-19"]} />
    </div>
  );
}

export const LECTURE_ENTRY_6 = {
  no: "6", title: "Dynamisk programmering (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Mer om dekomponering", C: Decomposition },
    { id: 2, title: "Stavkapping", C: RodCutting },
    { id: 3, title: "Dyn. prog.: hva er det?", C: DynamicProgramming },
    { id: 4, title: "LCS: lengste felles delsekvens", C: LongestCommonSubsequence },
    { id: 5, title: "0-1 ryggsekk", C: Knapsack },
    { id: 6, title: "Øving 6", C: Exercise },
    { id: 7, title: "Eksamensrepetisjon", C: Review },
  ],
};
