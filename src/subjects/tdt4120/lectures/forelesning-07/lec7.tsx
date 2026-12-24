// Forelesning 7: Grådige algoritmer. Pensum: kap. 15 i CLRS 4. utgave (innledning og 15.1–15.3). Læringsmål G1–G4
// (pensumheftet, side 9). Temainndelingen følger lysarkene (forelesn07_kort, side 4): 1 Grådighet, 2 Fraksjonell ryggsekk,
// 3 Aktivitetsutvelgelse, 4 Huffman. Øving 7 og eksamensrepetisjon er tema 5 og 6.
// Pseudokoden for Greedy-Activity-Selector, Rec-Act-Sel, Huffman og Decode-PFC er lysarkenes. Den fraksjonelle ryggsekken
// har ingen pseudokode på lysarkene. Stabil matching (Gale–Shapley) er ikke i G1–G4, og er utelatt.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCalculation } from "../../../../components/lesson/LessonCalculation/LessonCalculation";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { LessonFormula } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { Problem, TopicGoal } from "../shared/TopicIntro";
import { SimDecode } from "./lec7-decode";
import { SimDrink } from "./lec7-drink";
import { VCODE7, WIN7 } from "./lec7-farger";
import { ActCounterFig, AntenneFig, CoinFig, ExchangeFig, HuffBytteFig, HuffProblemFig, RyggsekkForskjellFig } from "./lec7-figurer";
import { SimFraksjonell } from "./lec7-simuleringer";
import { SimActivitySelector, SimHuffman } from "./lec7-slide-sim";

// Lysarkets pseudokode for Rec-Act-Sel (lysark 90–99).
export const REC_ACT_CODE: CodeLine[] = [
  { hdr: true, t: "Rec-Act-Sel(s, f, k, n)" },
  { n: "1", ln: 1, t: "m = k + 1" },
  { n: "2", ln: 2, t: "while m ≤ n and s[m] < f[k]" },
  { n: "3", ln: 3, t: "  m = m + 1" },
  { n: "4", ln: 4, t: "if m ≤ n" },
  { n: "5", ln: 5, t: "  S = Rec-Act-Sel(s, f, m, n)" },
  { n: "6", ln: 6, t: "  return {a_m} ∪ S" },
  { n: "7", ln: 7, t: "else return ∅" }
];

function Greedy() {
  return (
    <div>
      <TopicGoal goal="forklare hva en grådig algoritme er, hva grådighetsegenskapen sier, og hvorfor vi også trenger optimal delstruktur (G1, G2)." why="En grådig regel kan se riktig ut og likevel gi feil svar. Bevisene skiller de riktige reglene fra de gale." />
      <h3>Hva er en grådig algoritme?</h3>
      <p>En grådig algoritme gjør <b>ett valg om gangen</b>. Den tar det som ser best ut akkurat nå, og løser resten på samme måte. Den ser aldri tilbake.</p>
      <h3>Lokalt beste og totalt beste</h3>
      <p>Betal 65 kr med så få mynter som mulig. Mynter: 1, 15, 30, 45, 50, 60 og 100 kr, ubegrenset antall av hver.</p>
      <CoinFig />
      <p>Det lokalt beste valget er 60 kr, fordi det er størst under 65. Da står vi igjen med 5 kr, som krever fem mynter. <b>Det lokalt beste valget var ikke det globalt beste.</b></p>
      <h3>Når fungerer det?</h3>
      <p>Ett motseksempel er nok til å avvise en grådig regel. Grådig fungerer der bevisene holder, for eksempel for fraksjonell ryggsekk (tema 2) og aktivitetsutvelgelse (tema 3).</p>
      <LessonDefinitions definitions={[
        { term: "Grådighetsegenskapen (G2)", text: "Det finnes alltid en optimal løsning som tar det grådige valget." },
        { term: "Optimal delstruktur", text: "En optimal løsning på delproblemet gir en optimal løsning totalt." },
      ]} />
      <h3>Designmetoden (G1)</h3>
      <ol className="plain">
        <li>Formuler problemet slik at ett valg gir ett mindre delproblem.</li>
        <li>Vis grådighetsegenskapen.</li>
        <li>Vis optimal delstruktur.</li>
      </ol>
      <p>Grådighetsegenskapen alene sier bare at det første valget er trygt. Steg 3 er det som gjør at vi kan fortsette å velge grådig.</p>
      <h3>Korrekthet: bytteargumentet</h3>
      <p>Anta en optimal løsning som ikke tar det grådige valget. Bytt ut ett element i den med det grådige valget. Løsningen blir ikke dårligere, og nå tar den det grådige valget. Dermed finnes det en optimal løsning med det grådige valget. Tema 3 viser argumentet i detalj for aktivitetsutvelgelse.</p>
      <h3>Grådig eller dynamisk programmering?</h3>
      <LessonTable label="Grådig og dynamisk programmering" rowNames columns={["", "Grådig", "Dynamisk programmering"]} rows={[
        ["Valg", "Ett valg, tatt med én gang", "Prøv alle valg, og velg det beste"],
        ["Delproblemer", "Én rest", "Flere, og de overlapper ofte"],
        ["Tabell", "Ingen", "Svar lagres og gjenbrukes"],
      ]} />
      <p>Kan vi bevise at det grådige valget er trygt? Da trenger vi bare én rest. Hvis ikke, må vi sammenligne alternativene, og dynamisk programmering er riktig.</p>
      <ExamSection ids={["e18a-4", "e26a-19", "o7-2", "o7-3"]} />
    </div>
  );
}

function FractionalKnapsack() {
  return (
    <div>
      <TopicGoal goal="løse det fraksjonelle ryggsekkproblemet, og vise med et bytteargument hvorfor regelen er riktig (G2, G3)." why="Den samme regelen feiler når gjenstandene ikke kan deles. Eksamen spør om begge variantene." />
      <Problem problem="Fylle sekken slik at totalverdien blir størst mulig. Vi kan ta en brøkdel av en gjenstand." input="Gjenstander med verdi $v$ og vekt $w$, og en kapasitet $W$." result="Hvor mye vi tar av hver gjenstand, og den største totalverdien." />
      <h3>Drinkproblemet</h3>
      <p>Glasset er sekken, og litrene er brøkdeler av flaskene. Hvilken drikke gir mest verdi når glasset rommer 6 l?</p>
      <SimDrink />
      <h3>Hel gjenstand eller brøkdel?</h3>
      <p>Med 0–1 må vi ta hele gjenstander, og den grådige regelen gir da ikke nødvendigvis den beste løsningen. Med brøkdeler gir den grådige regelen alltid den beste løsningen.</p>
      <RyggsekkForskjellFig />
      <h3>Hvorfor etter verdi per kilo?</h3>
      <p>Hvert kilo i sekken bør være så verdifullt som mulig. Hvis vi har et kilo med lav verdi per kilo, kan vi bytte det mot et kilo med høyere verdi. Vekten er den samme, og verdien går ikke ned.</p>
      <h3>Slik løser du oppgaven</h3>
      <ol className="plain">
        <li>{rt("Regn ut $v/w$ for hver gjenstand.")}</li>
        <li>Sorter synkende.</li>
        <li>Ta hele gjenstander til neste ikke får plass.</li>
        <li>Ta akkurat det som får plass, eller stopp hvis alle gjenstander er brukt.</li>
      </ol>
      <SimFraksjonell />
      <LectureFold title="Fordypning: bytteargumentet formelt">
        <p>{rt("La $g$ ha størst verdi per kilo. Målet er å ta $\\min(w_g,W)$ kilo av den. Start med en optimal sekk: fyll eventuell ledig plass med $g$, og bytt deretter like mye vekt fra andre gjenstander til $g$ til målet er nådd. Ved lik kilopris er byttet også trygt.")}</p>
        <p>Etter valget må resten være optimal for den ledige kapasiteten. Ellers kunne vi byttet inn en bedre rest og økt totalverdien.</p>
      </LectureFold>
      <p><b>Kjøretid:</b> {rt("Med flettesortering tar det $\\Theta(n\\lg n)$. Gjennomgangen tar høyst $O(n)$.")}</p>
      <LectureFold title="Slik finner du kjøretiden til fraksjonell ryggsekk">
        <LessonTable label="Hvor mye hver linje koster" columns={["Linje", "Hva som skjer", "Kostnad", "Hvorfor"]} rows={[
          ["1", "sorter etter $v_i / w_i$, synkende", "$\\Theta(n \\lg n)$", "med flettesortering"],
          ["2", "$\\mathit{rest} = W$", "$1$", "konstant"],
          ["3", "for hver gjenstand i sortert rekkefølge", "$n$", "én runde per gjenstand"],
          ["4", "ta med $\\min(w_i, \\mathit{rest})$ av gjenstand $i$", "$n$", "konstant arbeid per runde"],
          ["5", "trekk det vi tok, fra $\\mathit{rest}$", "$n$", "konstant arbeid per runde"],
        ]} />
        <LessonCalculation lines={[
          { result: "$\\Theta(n \\lg n) + 1 + n + n + n$", reason: "Legg sammen linjene." },
          { result: "$\\Theta(n \\lg n)$", reason: "Sorteringen er det største leddet." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e26a-9"]} />
    </div>
  );
}

function ActivitySelection() {
  return (
    <div>
      <TopicGoal goal="velge flest mulig aktiviteter med Greedy-Activity-Selector, og forklare hvorfor vi tar den som slutter tidligst (G2, G3)." why="Mange eksamensoppgaver er det samme problemet i en ny drakt, for eksempel konserter eller kanaler." />
      <Problem problem="Velge flest mulig aktiviteter uten overlapp. Neste aktivitet kan starte akkurat ved forrige sluttid." input="Aktiviteter med start $s$ og slutt $f > s$." result="En størst mulig mengde aktiviteter der ingen overlapper." />
      <SimActivitySelector />
      <h3>Hvorfor den som slutter tidligst?</h3>
      <p>Den aktiviteten som slutter tidligst, etterlater mest tid til de andre. Når vi har valgt den, står bare aktiviteter som starter etter den igjen.</p>
      <h3>Andre grådige regler feiler</h3>
      <p>Korteste aktivitet eller tidligste start kan blokkere flere andre. Ett motseksempel er nok til å avvise regelen.</p>
      <ActCounterFig />
      <h3>Hvorfor er det riktig? Bytteargumentet</h3>
      <p>{rt("Anta en optimal løsning som ikke tar den første aktiviteten $a_1$. Bytt den første aktiviteten i løsningen med $a_1$. Siden $a_1$ slutter ikke senere enn aktiviteten den erstatter, starter alt som kommer etter også etter $a_1$ sin slutt, og det blir ingen nye overlapp. Løsningen har like mange aktiviteter, så den er fortsatt optimal.")}</p>
      <ExchangeFig />
      <LectureFold title="Fordypning: den rekursive versjonen (lysark 90–99)">
        <p>{rt("Rec-Act-Sel velger den første lovlige aktiviteten etter $a_k$, og løser resten rekursivt. Ved start kan $a_k$ være en fiktiv aktivitet som slutter før alle andre starter. Den iterative versjonen tar de samme valgene. I simuleringen velger begge $a_1$, $a_4$, $a_8$ og $a_{11}$.")}</p>
        <PseudocodeWindow lines={REC_ACT_CODE} title="Rec-Act-Sel(s, f, k, n)" colors={VCODE7} colorVars={WIN7} fontSize="clamp(12px, 2.4vw, 15px)" />
      </LectureFold>
      <h3>Kjøretid</h3>
      <LessonTable label="Kjøretiden til aktivitetsutvelgelse" rowNames columns={["Del", "Kjøretid", "Merknad"]} rows={[
        ["Sortering på sluttid", "$\\Theta(n\\lg n)$", "flettesortering"],
        ["Skanning, iterativ", "$\\Theta(n)$", "gitt sortering"],
        ["Skanning, rekursiv", "$\\Theta(n)$", "hvert intervall sjekkes én gang"],
        ["Totalt", "$\\Theta(n\\lg n)$", "sorteringen dominerer"],
      ]} />
      <LectureFold title="Slik finner du kjøretiden til Greedy-Activity-Selector">
        <LessonTable label="Hvor mange ganger hver linje kjøres" columns={["Linje", "Antall ganger", "Hvorfor"]} rows={[
          ["1–2", "$1$", "konstant"],
          ["3", "$n - 1$", "én runde per aktivitet"],
          ["4", "$n - 1$", "én sjekk per runde"],
          ["5–6", "$\\le n - 1$", "høyst én gang per aktivitet"],
          ["7", "$1$", "konstant"],
        ]} />
        <p>Linje 3 og 4 gir den nedre grensen, og linje 5 og 6 kjører aldri oftere enn dem.</p>
        <LessonCalculation lines={[
          { result: "$(n - 1) + (n - 1) + 2(n - 1) + 3$", reason: "Det meste linjene kan bli til sammen." },
          { result: "$\\Theta(n)$", reason: "Gitt at aktivitetene er sortert." },
        ]} />
      </LectureFold>
      <h3>Samme idé på avstander: antenner (eksamen 2026, oppgave 19)</h3>
      <p>{rt("Vi har $n$ punkter i en tunnel, og skal velge $k$ for antenner. Den minste avstanden mellom to antenner skal være så stor som mulig. Det er ikke en aktivitetsoppgave, men målet har samme form: velg så mye som mulig, med en avstandsregel.")}</p>
      <p>{rt("Gjør det om til ja/nei: kan vi få $k$ antenner med avstand minst $d$? Testen er grådig: ta første punkt, og deretter det første punktet som er minst $d$ lenger fram. Vi taper aldri på å ta det første punktet.")}</p>
      <AntenneFig />
      <p>{rt("Svaret på ja/nei-spørsmålet er monotont i $d$: er $d$ mulig, er også mindre $d$ mulig. Da kan vi søke binært over $d$ i $1 \\ldots m$, og få $\\Theta(n \\lg m)$ totalt, som oppgaven krever.")}</p>
      <ExamSection ids={["e23d-11", "e19a-9", "e22a-9", "o7-5", "o7-6"]} />
    </div>
  );
}

function HuffmanCodes() {
  return (
    <div>
      <TopicGoal goal="bygge et Huffman-tre, lese kodene ut av det, dekode en bitstreng og regne ut antall bit (G4)." why="Eksamen ber ofte om et kodeord, en kodelengde eller et gyldig tre for gitte frekvenser." />
      <Problem problem="Kode tegn som bit, og få teksten så kort som mulig." input="Et alfabet $C$ med $n$ tegn, og en frekvens $f(c)$ for hvert tegn." result="Et prefiksfritt kodetre som gir minst mulig antall bit, $\sum f(c) \cdot \text{dybde}(c)$ (Z9–Z10)." />
      <p>Med fast lengde trenger fire tegn to bit hver. Men D er mye vanligere enn A, så D bør få en kort kode. Det kalles variabel lengde.</p>
      <HuffProblemFig />
      <LessonDefinitions definitions={[
        { term: "Prefiksfri kode", text: "Ingen kode er begynnelsen på en annen." },
      ]} />
      <p>Derfor kan bitene leses uten skilletegn. I treet er <b>venstre kant 0</b> og <b>høyre kant 1</b>. Koden for et tegn er bitene fra roten ned til bladet.</p>
      <h3>Bygg treet: slå sammen de to minste</h3>
      <p>Grådig regel: slå sammen de to letteste trærne i køen under en ny node. Den nye noden har summen av frekvensene, og settes tilbake i køen som om den var ett tegn.</p>
      <SimHuffman />
      <h3>Dekoding: les koden fra treet</h3>
      <SimDecode />
      <h3>Hvor mange bit?</h3>
      <p>Kodelengden er dybden i treet. Antall bit i en fil er summen av frekvens · kodelengde over alle tegn.</p>
      <LessonTable label="Antall bit for hvert tegn" rowNames columns={["Tegn", "Frekvens", "Kode", "Kodelengde", "Bit totalt"]} rows={[
        ["A", "5", "010", "3", "$5 \\cdot 3 = 15$"],
        ["B", "9", "011", "3", "$9 \\cdot 3 = 27$"],
        ["C", "12", "00", "2", "$12 \\cdot 2 = 24$"],
        ["D", "35", "1", "1", "$35 \\cdot 1 = 35$"],
      ]} />
      <LessonFormula latex="15 + 27 + 24 + 35 = 101 \text{ bit}" />
      <h3>Hvorfor er det riktig? Den vanlige skal stå grunt</h3>
      <p>Et optimalt tre kan velges fullt: en node med ett barn kan trekkes sammen. Da har et dypeste blad et søsken på samme dybde. Vi kan bytte inn de to sjeldneste på disse plassene uten å øke kostnaden.</p>
      <HuffBytteFig />
      <p><b>Resten av treet er også riktig.</b> Når de to sjeldneste er slått sammen til ett tegn, står vi igjen med et mindre problem. Løser vi det riktig, og deler den nye noden opp igjen, får vi et optimalt tre for hele alfabetet. Det er optimal delstruktur, og den gir at den grådige regelen kan gjentas trinn for trinn.</p>
      <LectureFold title="Fordypning: de formelle bevisene (lysark 258–281)">
        <ul className="plain">
          <li><b>Grådighetsegenskapen:</b> {rt("Det finnes en optimal kode der de to sjeldneste tegnene $X$ og $Y$ står som søsken lengst nede. Ved hvert bytte får den sjeldnere av to symboler den lengre koden. Kostnaden vi sparer, er frekvensforskjellen ganger dybdeforskjellen.")}</li>
          <li><b>Optimal delstruktur:</b> {rt("Behandle $X$ og $Y$ som ett tegn med frekvens $X.f + Y.f$. Løs det mindre problemet optimalt, og del opp igjen. Kostnaden for hele treet er kostnaden for det mindre treet pluss $X.f + Y.f$. Hadde et bedre mindre tre eksistert, ville vi fått et bedre helt tre ved å utvide det.")}</li>
          <li><b>Bare ett tegn:</b> Koden blir tom. Lengden må derfor lagres separat (lysark 281).</li>
        </ul>
      </LectureFold>
      <p><b>Kjøretid:</b> {rt("$O(n\\lg n)$. $Q$ er en min-haug, slik at Extract-Min og Insert tar $O(\\lg n)$, og det er $n - 1$ runder. $n$ er antall ulike symboler.")}</p>
      <LectureFold title="Slik finner du kjøretiden til Huffman">
        <LessonTable label="Hvor mye hver linje i Huffman koster" columns={["Linje", "Hva som skjer", "Antall ganger", "Kostnad hver", "Hvorfor"]} rows={[
          ["2", "$Q = C$", "$1$", "$\\Theta(n)$", "haugen bygges én gang"],
          ["3", "løkken", "$n - 1$", "konstant", "én runde per sammenslåing"],
          ["4, 7 og 8", "ny node $z$", "$n - 1$", "konstant", "én ny node per runde"],
          ["5", "Extract-Min", "$n - 1$", "$O(\\lg n)$", "uttak fra haugen"],
          ["6", "Extract-Min", "$n - 1$", "$O(\\lg n)$", "uttak fra haugen"],
          ["9", "Insert", "$n - 1$", "$O(\\lg n)$", "innsetting i haugen"],
        ]} />
        <LessonCalculation lines={[
          { result: "$\\Theta(n) + (n - 1) \\cdot 3 \\cdot O(\\lg n)$", reason: "Bygg haugen, og gjør tre operasjoner på den i hver runde." },
          { result: "$O(n \\lg n)$", reason: "Rundene er det største leddet." },
        ]} />
      </LectureFold>
      <ExamSection ids={["e20n-1", "e17a-5", "e18d-2", "e23d-4", "e24d-8", "o7-13", "o7-14", "o7-15"]} />
    </div>
  );
}

function Exercise() {
  return (
    <div>
      <p>Prøv først uten å se på svaret, og les løsningen etterpå. Oppgavene er fra øving 7.</p>
      <p>Disse er ikke med som kort: refleksjonen (oppgave 1), oppgave 19, som peker frem til forelesning 9 og er utenfor pensum, og oppgave 22 (lenkeliste). Kodeoppgavene 11, 12 og 16 er med som spørsmål om ideen, ikke som innlevering.</p>
      <ExamSection ids={["o7-2", "o7-3", "o7-4", "o7-5", "o7-6", "o7-7", "o7-8", "o7-9", "o7-10", "o7-11", "o7-12", "o7-13", "o7-14", "o7-15", "o7-16", "o7-17", "o7-18", "o7-20", "o7-21"]} title="Øving 7" />
    </div>
  );
}

function Review() {
  return (
    <div>
      <h3>Begreper og egenskaper</h3>
      <LessonTable label="Begrepene i forelesningen" rowNames columns={["Begrep", "Hva det betyr"]} rows={[
        ["Designmetoden", "Finn et grådig valg, vis at det er trygt, og vis optimal delstruktur. Da kan du løse én mindre instans (tema 1)."],
        ["Grådig valg", "Det beste lokale valget nå, tatt uten å se tilbake."],
        ["Grådighetsegenskapen", "Det finnes en optimal løsning som tar det grådige valget."],
        ["Optimal delstruktur", "Resten er optimal for delinstansen."],
        ["Bytteargument", "Bytt inn det grådige valget i en optimal løsning, og vis at den ikke blir dårligere."],
        ["Prefiksfri kode", "Ingen kode er begynnelsen på en annen, så bitene kan leses uten skilletegn."],
      ]} />
      <h3>Grådig eller dynamisk programmering?</h3>
      <LessonTable label="Når du bruker grådig og dynamisk programmering" rowNames columns={["", "Grådig", "Dynamisk programmering"]} rows={[
        ["Valg", "Ett, tatt med én gang", "Prøv alle, velg det beste"],
        ["Når", "Grådighetsegenskapen og optimal delstruktur", "Optimal delstruktur og overlappende delinstanser"],
        ["Eksempel", "Fraksjonell ryggsekk, aktivitetsutvelgelse, Huffman", "0-1 ryggsekk, stavkapping, LCS"],
      ]} />
      <h3>Algoritmer og kjøretid</h3>
      <LessonTable label="Algoritmene i forelesningen" rowNames columns={["Algoritme", "Grådig regel", "Kjøretid"]} rows={[
        ["Aktivitetsutvelgelse", "Tidligst sluttid", "$\\Theta(n\\lg n)$, sorteringen dominerer"],
        ["Fraksjonell ryggsekk", "Best verdi per kilo", "$\\Theta(n\\lg n)$, sorteringen dominerer"],
        ["Huffman", "Slå sammen de to minste", "$O(n\\lg n)$ med min-haug"],
        ["Decode-PFC", "Følg bitene fra roten", "$\\Theta(n)$, der $n$ er antall bit"],
      ]} />
      <Reminder>Sjekk alltid et lite motseksempel før du beviser en grådig regel.</Reminder>
      <CommonMistake several>
        <ul>
          <li>Å tro at grådighetsegenskapen alene gir korrekthet. Du må også vise optimal delstruktur (tema 1).</li>
          <li>Å bruke sluttid-regelen når aktivitetene har verdi. Regelen er for antall. Med verdi kan den feile, og et motseksempel viser det (øving 7, oppgave 7).</li>
          <li>Å lese kodelengden i Huffman som antall siffer i teksten. Kodelengden er dybden i treet. Antall bit i filen er summen av frekvens · kodelengde (tema 4).</li>
          <li>{rt("Å tro at Huffman alltid gir et balansert tre. Treet kan bli skjevt, med høyde opptil $n - 1$ (øving 7, oppgave 15).")}</li>
          <li>Å bruke den grådige regelen på 0-1 ryggsekk. Den gjelder bare den fraksjonelle varianten. 0-1 krever dynamisk programmering (tema 2).</li>
          <li>{rt("Å glemme sorteringen i kjøretiden. Ofte er den dominerende: $\\Theta(n\\lg n)$ (tema 3).")}</li>
        </ul>
      </CommonMistake>
      <ExamSection ids={["e26a-19", "e22a-9", "e24d-8", "e26a-9", "e18a-4"]} />
    </div>
  );
}

export const LECTURE_ENTRY_7 = {
  no: "7", title: "Grådige algoritmer (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Grådighet: hva er det?", C: Greedy },
    { id: 2, title: "Fraksjonell ryggsekk", C: FractionalKnapsack },
    { id: 3, title: "Aktivitetsutvelgelse", C: ActivitySelection },
    { id: 4, title: "Huffman-koder", C: HuffmanCodes },
    { id: 5, title: "Øving 7", C: Exercise },
    { id: 6, title: "Eksamensrepetisjon", C: Review },
  ],
};
