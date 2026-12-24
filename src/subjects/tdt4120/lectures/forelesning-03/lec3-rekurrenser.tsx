// Tema 2 i forelesning 3: Rekurrenser. Rekkefølgen er hva en rekurrens er, hva det vil si å løse den, og så de fire metodene,
// med konkrete tall før generelle formler.
import { LessonFormula } from "../../../../components/lesson/LessonFormula/LessonFormula";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { TopicGoal } from "../shared/TopicIntro";
import { RekurrensTreEnDel, RekurrensTreMinusEn, RekurrensTreToDeler } from "./lec3-rectree";
import { WorkedExample } from "./WorkedExample";

export function Recurrences() {
  return (
    <div>
      <TopicGoal goal="sette opp rekurrensen til en algoritme, og løse den med rekursjonstre, iterasjon, substitusjon eller masterteoremet (C6, C7)." why="Kjøretiden til en rekursiv algoritme er definert ved seg selv. Først når rekurrensen er løst, kan vi sammenligne algoritmen med andre." />

      <h3>Hva er en rekurrens?</h3>
      <p>{rt("$T(n)$ er antall steg algoritmen bruker på et input med $n$ tall. En algoritme som gjør ett steg og så kaller seg selv på et problem som er én mindre, har denne rekurrensen:")}</p>
      <LessonFormula latex={"T(n) = T(n-1) + 1 \\quad\\text{for } n > 1, \\qquad T(1) = 1"} />
      <p>{rt("Den har et ledd med $T$ for et mindre problem, og et grunntilfelle $T(1) = 1$ som stopper rekursjonen. Ledd uten $T$, her $+1$, er arbeidet algoritmen gjør selv.")}</p>
      <LessonDefinitions definitions={[
        { term: "Algoritmisk rekurrens", text: "Grunntilfellet har konstant størrelse, og rekursjonen stopper etter et endelig antall kall." },
      ]} />
      <p>Om ikke annet er sagt, antar vi at rekurrensene er algoritmiske. For små verdier kan vi sette inn én gang om gangen:</p>
      <LessonTable label="T(n) for små n" columns={["$n$", "Regnestykke", "$T(n)$"]} rows={[
        ["1", "grunntilfellet", "1"],
        ["2", "$T(1) + 1 = 1 + 1$", "2"],
        ["3", "$T(2) + 1 = 2 + 1$", "3"],
        ["4", "$T(3) + 1 = 3 + 1$", "4"],
      ]} />
      <p>{rt("Vi ser at $T(n) = n$ for disse verdiene, men bare fordi vi telte. For $n = 1\\,000\\,000$ må vi finne en formel.")}</p>

      <h3>Hva er det å løse en rekurrens?</h3>
      <p>{rt("Å løse en rekurrens er å gå fra en ligning med $T$ på begge sider til et svar der $T$ bare står på venstre side. Svaret kan være på tre nivåer, her for $T(n) = T(n-1) + 1$ med $T(1) = 1$:")}</p>
      <LessonTable label="Tre nivåer av svar" rowNames columns={["Nivå", "Hva det er", "Eksempel"]} rows={[
        ["Konkret verdi", "tallet for ett bestemt $n$", "$T(4) = 4$"],
        ["Eksakt generell løsning", "en formel for alle $n$, uten $T$ på høyre side", "$T(n) = n$"],
        ["Asymptotisk kjøretid", "vekstordenen, med $\\Theta$, $O$ eller $\\Omega$, og uten konstanter", "$T(n) = \\Theta(n)$"],
      ]} />

      <h3>Hva spør oppgaven etter?</h3>
      <LessonTable label="Hva oppgaven spør etter" columns={["Det oppgaven skriver", "Det du skal gjøre"]} rows={[
        ["«Løs eksakt», «uten asymptotisk notasjon»", "Finn en formel for $T(n)$ uten $\\Theta$, $O$ og $\\Omega$, for eksempel $n^2/2$."],
        ["«Oppgi i $\\Theta$-notasjon», «asymptotisk kjøretid»", "Finn vekstordenen. Dropp konstanter og lavere ledd."],
        ["«Vis at $T(n) = O(\\ldots)$», «bevis»", "Bruk substitusjon med induksjon, og finn en konstant $c$ som gjør at ulikheten holder."],
        ["«Finn kjøretiden» til en algoritme", "Sett først opp rekurrensen fra koden, og løs den etterpå."],
      ]} />
      <p><b>Du er ferdig når:</b></p>
      <ol className="plain">
        <li>{rt("$T$ bare står på venstre side.")}</li>
        <li>{rt("Formelen gir riktig verdi for grunntilfellet, for eksempel $T(1) = 1$.")}</li>
        <li>{rt("Svaret har den formen oppgaven spør etter: eksakt eller $\\Theta$.")}</li>
      </ol>

      <h3>Fra kode til rekurrens</h3>
      <p>Se på én kjøring av algoritmen, og svar på tre spørsmål. Svarene går rett inn i rekurrensen.</p>
      <ol className="plain">
        <li>{rt("Hvor mange rekursive kall gjøres? Det er $a$.")}</li>
        <li>{rt("Hvor store er kallene? Er hvert kall $\\frac{n}{b}$, er $b$ tallet som deler. Går størrelsen ned med noe annet, for eksempel $n - 1$, skriver du det direkte.")}</li>
        <li>{rt("Hva koster arbeidet utenfor kallene? Det er $f(n)$. Konstant arbeid skriver vi som $\\Theta(1)$.")}</li>
      </ol>
      <LessonTable label="Rekurrensene til Bisect, Merge-Sort og Quicksort" rowNames columns={["Algoritme", "Kall", "Størrelse", "Arbeid utenfor kallene", "Rekurrens"]} rows={[
        ["Bisect", "1", "$\\frac{n}{2}$", "konstant, $1$", "$T(n) = T(\\frac{n}{2}) + 1$"],
        ["Merge-Sort", "2", "$\\frac{n}{2}$ hver", "flettingen, $n$", "$T(n) = 2\\,T(\\frac{n}{2}) + n$"],
        ["Quicksort, verste tilfelle", "1, den andre er tom", "$n - 1$ (pivot ytterst)", "partisjonen, $n$", "$T(n) = T(n - 1) + n$"],
      ]} />
      <p>{rt("Konstanten $1$ kan like gjerne være 2 sammenligninger. Det endrer ikke svaret i $\\Theta$-notasjon.")}</p>

      <h3>De fire metodene</h3>
      <LessonTable label="De fire metodene" rowNames columns={["Metode", "Bruk den når", "Slik går du frem", "Svaret"]} rows={[
        ["Rekursjonstre", "du vil se mønsteret, eller gjette svaret", "Tegn treet for et konkret $n$, summer hvert nivå, tell nivåene, og summer alt.", "en formel for totalen, og $\\Theta$"],
        ["Iterasjon", "du vil regne ut en eksakt formel direkte, for eksempel med en teleskopsum", "Sett rekurrensen inn i seg selv til argumentet når grunntilfellet, og tell.", "en eksakt formel"],
        ["Substitusjon", "du har en gjetning og vil bevise den", "Anta gjetningen for mindre $n$, sett inn, forenkle, og sjekk grunntilfellet.", "gjetningen, bevist"],
        ["Masterteoremet", "rekurrensen har formen $a\\,T(n/b) + f(n)$, med like store delinstanser", "Finn $a$, $b$, $f(n)$ og $c = \\log_b a$, og sammenlign $f(n)$ med $n^c$ (tema 6).", "$\\Theta$ etter tilfelle 1, 2 eller 3"],
      ]} />

      <h3>Metode: rekursjonstre</h3>
      <p>Ett nivå i treet er alle kallene med samme avstand fra roten. Vi ser på konkrete tall først, og så på den generelle formelen.</p>
      <WorkedExample
        figure={<RekurrensTreMinusEn />}
        title="Rekursjonstre for $T(n) = T(n-1) + 1$, med $n = 5$"
        task="$T(n) = T(n-1) + 1$, med $T(1) = 1$. Tegn treet for $n = 5$."
        find="kostnaden per nivå, antall nivåer og total kostnad, og så den generelle formelen."
        steps={[
          { title: "Det første kallet", lines: [
            { result: "T(5) = 1 + T(4)", reason: "Rot-noden har størrelse 5. Den kaller seg selv med størrelse 4, og legger til 1 steg." }
          ]},
          { title: "Tegn treet for n = 5", lines: [
            { result: "5 \\to 4 \\to 3 \\to 2 \\to 1", reason: "Hvert kall har ett barn, med størrelse én mindre. Vi stopper ved størrelse 1." },
            { result: "\\text{nivå 0 til nivå 4: } 1 + 1 + 1 + 1 + 1 = 5", reason: "Kostnaden per kall er 1. Hvert nivå har ett kall, så kostnaden per nivå er 1." }
          ]},
          { title: "Generelt", lines: [
            { result: "\\text{nivå } i:\\quad 1 \\text{ kall},\\quad \\text{størrelse } n - i,\\quad 1 \\text{ per nivå}", reason: "Antall kall per nivå $i$: $1$. Størrelsen på nivå $i$ er $n - i$. Kostnaden per kall er $1$, og per nivå også $1$." },
            { result: "n \\text{ nivåer}", reason: "Antall nivåer: størrelsen er 1 på nivå $n - 1$, så det er $n$ nivåer, fra $i = 0$ til $i = n - 1$." },
            { result: "T(n) = \\sum_{i=0}^{n-1} 1 = n", reason: "Total kostnad: summen av ett steg per nivå." }
          ]}
        ]}
        answer="$T(n) = n = \Theta(n)$."
        done="$T$ står ikke på høyre side, grunntilfellet gir $T(1) = 1$, og summen er tellet over alle nivåene."
      />
      <WorkedExample
        title="Quicksort i verste tilfelle, $T(n) = T(n-1) + n$, med $n = 5$"
        task="Quicksort i verste tilfelle: $T(n) = T(n-1) + n$, med $T(1) = 1$. Tegn treet for $n = 5$."
        find="kostnaden per nivå, og den eksakte summen for alle $n$."
        steps={[
          { title: "Tegn treet for n = 5", lines: [
            { result: "5 \\to 4 \\to 3 \\to 2 \\to 1", reason: "Pivoten står ytterst, så den ene delen har størrelse $n - 1$ og den andre er tom. Kostnaden per kall er størrelsen, fordi partisjonen går over alle tallene." },
            { result: "5 + 4 + 3 + 2 + 1 = 15", reason: "Kostnad per nivå: 5, 4, 3, 2 og 1. Summen er til høyre." }
          ]},
          { title: "Generelt", lines: [
            { result: "\\text{nivå } i:\\quad \\text{størrelse } n - i,\\quad \\text{kostnad } n - i", reason: "Størrelsen på nivå $i$ er $n - i$, og kostnaden er $n - i$. Her er størrelsen minus $i$, ikke delt på $b^i$. Halvering $\\frac{n}{b^i}$ gjelder ikke her." },
            { result: "T(n) = \\sum_{i=0}^{n-1} (n - i) = \\sum_{k=1}^{n} k", reason: "Antall nivåer er $n$, fra $i = 0$ til $i = n - 1$. Total kostnad er summen av $n - i$ over alle nivåene. Vi kan skrive om summen som $1 + 2 + \\ldots + n$." },
            { result: "T(n) = \\frac{n(n+1)}{2} = \\frac{n^2 + n}{2}", reason: "Gauss-summen: for $n = 4$ er $4 + 3 + 2 + 1 = 10 = \\frac{4 \\cdot 5}{2}$. Generelt er $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$." }
          ]}
        ]}
        answer="$T(n) = \frac{n(n+1)}{2} = \Theta(n^2)$."
        done="Summen er over alle $n$ nivåer, og Gauss-summen gir den eksakte formelen. Den har ingen $T$ igjen."
      />
      <WorkedExample
        figure={
          <>
            <RekurrensTreToDeler />
            <p>{rt("Nivå 0 har ett kall, nivå 1 har to kall, og så videre. Lag en tabell med én rad per nivå, slik at du ser mønsteret:")}</p>
            <LessonTable label="Kostnaden på hvert nivå" columns={["Nivå", "Kall", "Størrelse", "Kostnad per kall", "Kostnad per nivå"]} rows={[
              ["0", "1", "8", "8", "8"],
              ["1", "2", "4", "4", "8"],
              ["2", "4", "2", "2", "8"],
              ["3 (bladene)", "8", "1", "1", "8"]
            ]} />
          </>
        }
        title="Merge-Sort, $T(n) = 2\,T(n/2) + n$, med $n = 8$"
        task="$T(n) = 2\,T(n/2) + n$, med $T(1) = 1$, og $n = 2^k$."
        find="kostnaden per nivå, antall nivåer, total kostnad, og så den generelle formelen."
        steps={[
          { title: "Generelt: antall kall, størrelse og kostnad", lines: [
            { result: "2^i \\text{ kall}", reason: "Antall kall på nivå $i$: hvert kall gir to barn, så $2^i$ kall." },
            { result: "\\frac{n}{2^i}", reason: "Størrelse hvert kall: $n$ deles i to, $i$ ganger." },
            { result: "2^i \\cdot \\frac{n}{2^i} = n", reason: "Kostnad per kall: $f$ av størrelsen, altså størrelsen selv. Kostnad per nivå: antall kall ganger kostnad per kall." }
          ]},
          { title: "Antall nivåer", lines: [
            { result: "\\frac{n}{2^i} = 1 \\quad\\Rightarrow\\quad i = \\lg n", reason: "Bladene har størrelse 1, så vi vil ha $\\frac{n}{2^i} = 1$, altså $2^i = n$. Da er $i = \\lg n$, fordi $\\lg$ er den inverse av $2^x$." },
            { result: "\\lg n + 1 \\text{ nivåer}", reason: "Nivåene går fra $i = 0$ til $i = \\lg n$, og det er $\\lg n + 1$ nivåer. For $n = 8$: $\\lg 8 + 1 = 4$." }
          ]},
          { title: "Total kostnad", lines: [
            { result: "T(n) = n(\\lg n + 1) = n\\lg n + n", reason: "Hvert nivå koster $n$, og det er $\\lg n + 1$ nivåer. Bladene er med: de er nivå $\\lg n$." },
            { result: "T(8) = 8 \\lg 8 + 8 = 24 + 8 = 32", reason: "Kontroll for $n = 8$: $8 \\cdot 4 = 32$, og tabellen gir $8 + 8 + 8 + 8 = 32$." }
          ]}
        ]}
        answer="$T(n) = n\lg n + n = \Theta(n\lg n)$."
        done="Vi har summert alle nivåene, med bladene med, og de lg n + 1 nivåene dekker hele treet. Formelen stemmer med $n = 8$."
      />
      <WorkedExample
        figure={<RekurrensTreEnDel />}
        title="Bisect, $T(n) = T(n/2) + 1$, med $n = 8$"
        task="$T(n) = T(\frac{n}{2}) + 1$, med $T(1) = 1$, og $n = 2^k$."
        find="antall nivåer, kostnad per nivå, og den eksakte formelen."
        steps={[
          { title: "Generelt", lines: [
            { result: "1 \\text{ kall},\\quad \\frac{n}{2^i},\\quad 1 \\text{ per nivå}", reason: "Ett kall per nivå, størrelse $\\frac{n}{2^i}$, og kostnad 1 per kall. Kostnad per nivå er derfor 1." }
          ]},
          { title: "Antall nivåer", lines: [
            { result: "\\lg n + 1 \\text{ nivåer}", reason: "Bladet har størrelse 1, så $\\frac{n}{2^i} = 1$, altså $i = \\lg n$. Det er $\\lg n + 1$ nivåer." },
            { result: "T(8) = 4", reason: "For $n = 8$: $\\lg 8 + 1 = 4$ nivåer, med kostnad 1 hver. Totalt $4$." }
          ]},
          { title: "Total kostnad", lines: [
            { result: "T(n) = (\\lg n + 1) \\cdot 1 = \\lg n + 1", reason: "Summen av $\\lg n + 1$ nivåer med 1 hver." }
          ]}
        ]}
        answer="$T(n) = \lg n + 1 = \Theta(\lg n)$."
        done="Vi har telt alle nivåene fra roten til bladet, og $\lg n + 1$ er det eksakte antallet."
      />
      <h4>Formelen for et nivå</h4>
      <p>{rt("Når hver deling gir $a$ kall av størrelse $\\frac{n}{b}$, har nivå $i$ til sammen $a^i$ kall, hver med størrelse $\\frac{n}{b^i}$. Nivået koster $a^i\\,f(\\frac{n}{b^i})$. Treet har $\\log_b n + 1$ nivåer, fordi bladet har størrelse 1 når $\\frac{n}{b^i} = 1$. Summen over nivåene gir $T(n)$.")}</p>
      <CommonMistake>{"Å bruke $\\frac{n}{b^i}$ når delingen ikke gir størrelse $\\frac{n}{b}$. Quicksort i verste tilfelle deler i $n - 1$ og $0$, så størrelsen på nivå $i$ er $n - i$."}</CommonMistake>

      <h3>Metode: iterasjon</h3>
      <p>Iterasjon er samme idé som rekursjonstreet, men du jobber direkte på ligningen: sett rekurrensen inn i seg selv, og tell hvor mange ganger du gjorde det. Pensum er appendiks C.</p>
      <WorkedExample
        title="Iterasjon for $T(n) = T(n-1) + 1$, med $T(0) = 0$"
        task="$T(n) = T(n-1) + 1$, med $T(0) = 0$."
        find="en formel for $T(n)$ uten $T$ på høyre side."
        steps={[
          { title: "Ekspander ett og ett trinn", lines: [
            { result: "T(n) = T(n-2) + 2", reason: "Første innsetting: sett $T(n-1) = T(n-2) + 1$ inn i $T(n)$." },
            { result: "T(n) = T(n-3) + 3", reason: "Andre innsetting: sett $T(n-2) = T(n-3) + 1$ inn." },
            { result: "T(n) = T(n-i) + i", reason: "Etter $i$ innsettinger er mønsteret." }
          ]},
          { title: "Stopp ved grunntilfellet", lines: [
            { result: "T(n) = T(n-n) + n = T(0) + n", reason: "Argumentet $n - i$ skal være $0$, så $i = n$." },
            { result: "T(n) = n", reason: "Grunntilfellet er $T(0) = 0$." }
          ]}
        ]}
        answer="$T(n) = n = \Theta(n)$."
        done="Argumentet er nådd grunntilfellet $T(0) = 0$, så det finnes ikke flere $T$ på høyre side. Substitusjon bekrefter svaret i metode 3."
      />
      <WorkedExample
        title="Iterasjon for Bisect, $T(n) = T(n/2) + 1$, med $n = 2^k$"
        task="Bisect: $T(n) = T(\frac{n}{2}) + 1$, med $T(1) = 1$ og $n = 2^k$."
        find="en formel for $T(n)$, og hvor mange ekspansjoner som trengs."
        steps={[
          { title: "Ekspander", lines: [
            { result: "T(n) = T(\\frac{n}{4}) + 2", reason: "Første innsetting: $T(n) = T(\\frac{n}{2}) + 1$. Andre: $T(\\frac{n}{2}) = T(\\frac{n}{4}) + 1$." },
            { result: "T(n) = T(\\frac{n}{2^i}) + i", reason: "Etter $i$ innsettinger." }
          ]},
          { title: "Stopp ved grunntilfellet", lines: [
            { result: "i = \\lg n", reason: "Vi vil ha $\\frac{n}{2^i} = 1$, altså $2^i = n$, så $i = \\lg n$." },
            { result: "T(n) = T(1) + \\lg n = 1 + \\lg n", reason: "Setter vi inn." }
          ]}
        ]}
        answer="$T(n) = \lg n + 1 = \Theta(\lg n)$."
        done="Argumentet har nådd $1$, som er grunntilfellet. Antall ekspansjoner er $\lg n$, og vi regnet ut $T(1)$ til slutt."
      />
      <WorkedExample
        title="Iterasjon for $T(n) = T(n-1) + 2n - 1$, med $T(0) = 0$"
        task="$T(n) = T(n-1) + 2n - 1$, med $T(0) = 0$."
        find="den eksakte formelen. Bruk konkrete tall først."
        steps={[
          { title: "Konkrete tall", lines: [
            { result: "T(1) = 1,\\quad T(2) = 4,\\quad T(3) = 9", reason: "$T(1) = T(0) + 1 = 1$. $T(2) = T(1) + 3 = 4$. $T(3) = T(2) + 5 = 9$." },
            { result: "T(n) = n^2?", reason: "Verdiene er kvadrattall. Vi må bevise det generelt." }
          ]},
          { title: "Ekspander generelt", lines: [
            { result: "T(n) = T(n-i) + \\sum_{k=n-i+1}^{n} (2k - 1)", reason: "Etter $i$ ekspansjoner." },
            { result: "T(n) = \\sum_{k=1}^{n} (2k - 1)", reason: "Sett $i = n$. Da er $T(n - n) = T(0) = 0$, og summen er over alle $k$ fra $1$ til $n$." },
            { result: "T(n) = n^2", reason: "Summen av de $n$ første oddetallene er $n^2$. For $n = 3$: $1 + 3 + 5 = 9 = 3^2$." }
          ]}
        ]}
        answer="$T(n) = n^2 = \Theta(n^2)$."
        done="Vi har ekspandert til grunntilfellet $T(0) = 0$, og summen er tellet over alle $k$. Tallene 1, 4, 9 stemmer med formelen."
      />
      <p><b>Teleskopsum:</b> {rt("Er leddet $g(n) - g(n-1)$, forkorter summen seg. For $T(n) = T(n-1) + n^2 - (n-1)^2$ er $T(n) = T(0) + n^2 - 0^2 = T(0) + n^2$, fordi alle midtleddene opphever hverandre. Det samme gjelder for logaritmer: $\\lg\\frac{n}{n-1} = \\lg n - \\lg(n-1)$.")}</p>
      <WorkedExample
        title="Multiplikativ rekurrens, $T(n) = T(n-1)\cdot 2^{2^n}$, med $T(0) = 2$"
        task="Multiplikativ rekurrens: $T(n) = T(n-1)\cdot 2^{2^n}$, med $T(0) = 2$."
        find="en eksakt formel for $T(n)$. Skriv $T(n) = 2^{e(n)}$, og finn en formel for eksponenten $e(n)$."
        steps={[
          { title: "Konkrete tall", lines: [
            { result: "e(0) = 1,\\quad e(1) = 3,\\quad e(2) = 7", reason: "$T(0) = 2 = 2^{1}$, så $e(0) = 1$. $T(1) = 2 \\cdot 2^{2} = 8 = 2^{3}$, så $e(1) = 3$. $T(2) = 8 \\cdot 2^{4} = 2^{7}$, så $e(2) = 7$." }
          ]},
          { title: "Eksponenten blir en sum", lines: [
            { result: "e(n) = e(n-1) + 2^n", reason: "Når vi ganger, legges eksponentene sammen. Faktoren $2^{2^n}$ har eksponent $2^n$, så $e(n) = e(n-1) + 2^n$." },
            { result: "e(n) = 1 + 2^1 + 2^2 + \\ldots + 2^n", reason: "Ekspander til grunntilfellet $e(0) = 1$." }
          ]},
          { title: "Summen av toerpotenser", lines: [
            { result: "\\sum_{k=1}^{n} 2^k = 2^{n+1} - 2", reason: "Sjekk for $n = 1, 2, 3$: $2$, $2 + 4 = 6$, $2 + 4 + 8 = 14$. Det er $2^{n+1} - 2$." },
            { result: "T(n) = 2^{2^{n+1} - 1}", reason: "Da er $e(n) = 1 + 2^{n+1} - 2 = 2^{n+1} - 1$, og $T(n) = 2^{e(n)}$." }
          ]}
        ]}
        answer="$T(n) = 2^{2^{n+1} - 1}$."
        done="Eksponenten har et grunntilfelle $e(0) = 1$, og vi har ekspandert til det. Konkrete verdier $e(1) = 3$ og $e(2) = 7$ stemmer med formelen."
      />
      <h4>Kvadratrot i argumentet: høyden på rekursjonstreet</h4>
      <p>{rt("Her spør oppgaven ikke etter summen, bare etter hvor mange nivåer treet har. Kvadratroten halverer eksponenten: $\\sqrt{n} = n^{1/2}$, og $\\sqrt{n^{1/2}} = n^{1/4}$. Vi må altså finne hvor mange ganger vi må ta kvadratroten før vi når grunntilfellet.")}</p>
      <WorkedExample
        title="Høyden på rekursjonstreet, $T(n) = 4\,T(\sqrt{n}) + n^3$, med $T(2) = 1$"
        task="$T(n) = 4\,T(\sqrt{n}) + n^3$, med $T(2) = 1$. Hva er høyden på rekursjonstreet?"
        find="antall nivåer, altså hvor mange ganger vi kan ta kvadratroten før argumentet er $2$ eller mindre."
        steps={[
          { title: "Ekspander, og følg argumentet", lines: [
            { result: "T(n) = 4\\,T(n^{1/2}) + n^3", reason: "Første innsetting: $T(n) = 4\\,T(n^{1/2}) + n^3$. Argumentet er nå $n^{1/2}$." },
            { result: "T(n) = 4\\,T(n^{1/4}) + \\ldots", reason: "Andre innsetting: $T(n^{1/2}) = 4\\,T(n^{1/4}) + (n^{1/2})^3$. Argumentet er nå $n^{1/4}$." },
            { result: "T(n) = \\ldots + T\\!\\left(n^{1/2^k}\\right)", reason: "Etter $k$ innsettinger er argumentet $n^{1/2^k}$." }
          ]},
          { title: "Stopp ved grunntilfellet", lines: [
            { result: "\\frac{\\lg n}{2^k} = 1", reason: "Vi vil ha $n^{1/2^k} = 2$. Ta $\\lg$ på begge sider: $\\frac{1}{2^k}\\lg n = 1$." },
            { result: "2^k = \\lg n \\quad\\Rightarrow\\quad k = \\lg\\lg n", reason: "Så er $2^k = \\lg n$. Ta $\\lg$ en gang til." }
          ], answer: "$k = \\lg\\lg n$ nivåer." },
          { title: "Sjekk med et tall", lines: [
            { result: "\\lg\\lg 2^{16} = \\lg 16 = 4", reason: "La $n = 2^{16}$. Da blir argumentet $2^{8}$, $2^{4}$, $2^{2}$, og til slutt $2$. Det er $4$ nivåer." }
          ]}
        ]}
        answer="Høyden er $\lg\lg n$, altså $\Theta(\lg\lg n)$."
        done="Grunntilfellet $T(2)$ er nådd når argumentet er $2$. Vi har regnet ut det $k$ som gjør det, og tallsjekken gir samme svar. Konstantene og avrundingen er ikke med i $\Theta$-svaret."
      />

      <h3>Metode: substitusjon</h3>
      <p>{rt("Substitusjon er induksjon. Du gjetter svaret, og viser at gjetningen holder for alle $n$. Gjetningen kan komme fra et rekursjonstre.")}</p>
      <WorkedExample
        title="Substitusjon for $T(n) = T(n-1) + 1$, med gjetningen $T(n) = n$"
        task="$T(n) = T(n-1) + 1$, med $T(1) = 1$. Gjetning: $T(n) = n$."
        find="at gjetningen holder for alle $n \ge 1$, ved induksjon."
        steps={[
          { title: "Grunntilfellet", lines: [
            { result: "T(1) = 1 = 1", reason: "$T(1) = 1$, og gjetningen gir $1$." }
          ]},
          { title: "Induksjonshypotese og induksjonssteg", lines: [
            { result: "T(n) = T(n-1) + 1 = (n-1) + 1", reason: "Anta at $T(n-1) = n - 1$. Sett inn i rekurrensen." },
            { result: "T(n) = n", reason: "Forenkle." }
          ]}
        ]}
        answer="$T(n) = n$, bevist ved induksjon."
        done="Grunntilfellet stemmer, og induksjonssteget viser at gjetningen for $n - 1$ gir gjetningen for $n$. Da gjelder den for alle $n \ge 1$."
      />
      <WorkedExample
        title="Substitusjon for Merge-Sort, $T(n) = 2\,T(n/2) + n$, med gjetningen $T(n) = n\lg n + n$"
        task="Merge-Sort: $T(n) = 2\,T(n/2) + n$, med $T(1) = 1$ og $n = 2^k$. Gjetning: $T(n) = n\lg n + n$."
        find="at gjetningen holder for alle $n$ som er potenser av 2."
        steps={[
          { title: "Grunntilfellet", lines: [
            { result: "T(1) = 1 = 1\\lg 1 + 1", reason: "$T(1) = 1$. Gjetningen gir $1 \\lg 1 + 1 = 0 + 1 = 1$." }
          ]},
          { title: "Induksjonshypotese", lines: [
            { result: "T(\\frac{n}{2}) = \\frac{n}{2}\\lg\\frac{n}{2} + \\frac{n}{2}", reason: "Anta at gjetningen holder for $\\frac{n}{2}$." }
          ]},
          { title: "Sett inn i rekurrensen", lines: [
            { result: "T(n) = 2\\left(\\frac{n}{2}\\lg\\frac{n}{2} + \\frac{n}{2}\\right) + n", reason: "Rekurrensen: $T(n) = 2\\,T(\\frac{n}{2}) + n$" }
          ]},
          { title: "Forenkle", lines: [
            { result: "T(n) = n(\\lg n - 1) + n + n", reason: "Bruk $\\lg\\frac{n}{2} = \\lg n - 1$, fordi $\\lg \\frac{n}{2} = \\lg n - \\lg 2$ og $\\lg 2 = 1$." },
            { result: "T(n) = n\\lg n - n + 2n = n\\lg n + n", reason: "Regn ut." }
          ]}
        ]}
        answer="$T(n) = n\lg n + n$, bevist ved induksjon. Derfor er $T(n) = \Theta(n\lg n)$."
        done="Grunntilfellet holder, og induksjonssteget gir gjetningen tilbake. Da holder den for alle $n = 2^k$."
      />
      <h4>{rt("Asymptotisk bevis med induksjon: $T(n) = O(n\\lg n)$")}</h4>
      <p>{rt("Noen ganger trenger vi bare en øvre grense. Da velger vi en konstant $c$, og viser at $T(n) \\le c\\,n\\lg n$. Konstanten må være den samme i hypotesen og i induksjonssteget.")}</p>
      <WorkedExample
        title="Øvre grense med konstanten $c$, $T(n) = 2\,T(n/2) + n$"
        task="$T(n) = 2\,T(n/2) + n$, med $T(1) = 1$ og $n = 2^k$. Vis at $T(n) \le c\,n\lg n$ for en konstant $c$."
        find="en konstant $c$, og et bevis med induksjon for alle $n \ge 2$."
        steps={[
          { title: "Grunntilfellet, $n = 2$", lines: [
            { result: "4 \\le 2c \\quad\\Rightarrow\\quad c \\ge 2", reason: "$T(2) = 2\\,T(1) + 2 = 4$. Ulikheten gir $c \\cdot 2 \\cdot \\lg 2 = 2c$, så vi trenger $4 \\le 2c$, altså $c \\ge 2$." }
          ]},
          { title: "Induksjonshypotese", lines: [
            { result: "T(\\frac{n}{2}) \\le c\\,\\frac{n}{2}\\lg\\frac{n}{2}", reason: "Anta at $T(k) \\le c\\,k\\lg k$ for $2 \\le k < n$, og bruk $k = \\frac{n}{2}$." }
          ]},
          { title: "Induksjonssteget", lines: [
            { result: "T(n) \\le 2\\cdot c\\,\\frac{n}{2}\\lg\\frac{n}{2} + n = c\\,n(\\lg n - 1) + n", reason: "Sett inn i rekurrensen." },
            { result: "T(n) \\le c\\,n\\lg n - cn + n", reason: "Forenkle." },
            { result: "-cn + n \\le 0 \\quad\\text{når } c \\ge 1", reason: "Leddet $-cn + n$ er $\\le 0$ når $c \\ge 1$, så det er $\\le c\\,n\\lg n$." }
          ]}
        ]}
        answer="$T(n) = O(n\lg n)$, med $c = 2$."
        done="Grunntilfellet holder med $c = 2$, og induksjonssteget holder for alle $c \ge 1$. Da holder ulikheten for alle $n$, og $O$-grensen er bevist."
      />
      <CommonMistake>{"«Gitt $T(n-1) = O(1)$, da er $T(n) = O(1)$» er feil for $T(n) = T(n-1) + 1$. Da får vi $T(n) \\le c + 1$, og konstanten vokser for hvert steg. Riktig er å vise $T(n) \\le c\\,n$. Induksjonssteget blir $T(n) \\le c(n-1) + 1 = cn - (c - 1) \\le cn$ når $c \\ge 1$."}</CommonMistake>

      <h3>Ulike størrelser på delproblemene</h3>
      <p>{rt("Masterteoremet krever like store delinstanser. Her deler algoritmen i to ulike størrelser, så vi bruker rekursjonstreet:")}</p>
      <LessonFormula latex={"T(n) = T\\!\\left(\\frac{n}{5}\\right) + T\\!\\left(\\frac{4n}{5}\\right) + n"} />
      <WorkedExample
        title="Ulike delproblemstørrelser, $T(n) = T(n/5) + T(4n/5) + n$"
        task="$T(n) = T(\frac{n}{5}) + T(\frac{4n}{5}) + n$. Tegn de første nivåene for $n = 25$, og finn kostnaden per nivå."
        find="kostnaden per nivå, dybden til bladene, og $\Theta$-svaret."
        steps={[
          { title: "De første nivåene for n = 25", lines: [
            { result: "25 \\quad\\Rightarrow\\quad \\text{sum } 25", reason: "Nivå 0: ett kall, størrelse 25, kostnad 25." },
            { result: "5 + 20 = 25", reason: "Nivå 1: to kall, størrelse $\\frac{25}{5} = 5$ og $\\frac{4 \\cdot 25}{5} = 20$. Kostnad per kall er størrelsen, så summen er $5 + 20$." },
            { result: "1 + 4 + 4 + 16 = 25", reason: "Nivå 2: fra 5 får vi $1$ og $4$, og fra 20 får vi $4$ og $16$. Summen er $1 + 4 + 4 + 16 = 25$." }
          ]},
          { title: "Hvorfor blir hvert nivå $n$?", lines: [
            { result: "\\frac{s}{5} + \\frac{4s}{5} = s", reason: "Delene av et kall av størrelse $s$ har størrelsene $\\frac{s}{5}$ og $\\frac{4s}{5}$. Sammen er de $s$. Derfor summerer hvert nivå seg til $n$, så lenge alle nodene deles videre." }
          ]},
          { title: "Hvor dypt går treet?", lines: [
            { result: "\\log_5 n", reason: "Korteste vei: deler alltid med 5. Blad når $\\frac{n}{5^i} = 1$, så $i = \\log_5 n$." },
            { result: "\\log_{5/4} n", reason: "Lengste vei: den største delen, $\\frac{4}{5}$, deles hver gang. Blad når $(\\frac{4}{5})^i n = 1$, så $i = \\log_{5/4} n$." },
            { result: "\\Theta(\\lg n)", reason: "Begge er $\\Theta(\\lg n)$, siden $\\log_b n = \\frac{\\lg n}{\\lg b}$ og $b$ er konstant." }
          ]},
          { title: "Totalen", lines: [
            { result: "T(n) = \\Theta(n\\lg n)", reason: "Hvert nivå koster $n$, og det er mellom $\\log_5 n$ og $\\log_{5/4} n$ nivåer. Begge er $\\Theta(\\lg n)$, så totalen er $\\Theta(n\\lg n)$." }
          ]}
        ]}
        answer="$T(n) = \Theta(n\lg n)$."
        done="Alle nivåene summerer seg til $n$, og dybden er $\Theta(\lg n)$ uansett hvilken vei vi går. Det er $\Theta(n \lg n)$."
      />
      <WorkedExample
        title="Substitusjon for ulike delproblemer, $T(n) = T(n/5) + T(4n/5) + n$"
        task="$T(n) = T(\frac{n}{5}) + T(\frac{4n}{5}) + n$. Vis at $T(n) \le c\,n\lg n$ for en konstant $c$."
        find="en konstant $c$ som gjør at induksjonssteget holder."
        steps={[
          { title: "Induksjonshypotese", lines: [
            { result: "T(\\frac{n}{5}) + T(\\frac{4n}{5}) \\le c\\,\\frac{n}{5}\\lg\\frac{n}{5} + c\\,\\frac{4n}{5}\\lg\\frac{4n}{5}", reason: "Anta at $T(k) \\le c\\,k\\lg k$ for mindre $k$. Bruk $k = \\frac{n}{5}$ og $k = \\frac{4n}{5}$." }
          ]},
          { title: "Regn ut og samle", lines: [
            { result: "\\lg\\frac{n}{5} = \\lg n - \\lg 5,\\qquad \\lg\\frac{4n}{5} = \\lg n - \\lg\\frac{5}{4}", reason: "Skriv $\\lg\\frac{n}{5} = \\lg n - \\lg 5$ og $\\lg\\frac{4n}{5} = \\lg n - \\lg\\frac{5}{4}$." },
            { result: "c\\,n\\lg n - c\\,n\\left(\\lg 5 - \\tfrac{8}{5}\\right) + n", reason: "Sett inn, og samle leddene med $\\lg n$. Konstanten er $\\frac{1}{5}\\lg 5 + \\frac{4}{5}\\lg\\frac{5}{4} = \\lg 5 - \\frac{8}{5} \\approx 0{,}72$." }
          ]},
          { title: "Velg c", lines: [
            { result: "c = 2", reason: "Vi trenger $c(\\lg 5 - \\frac{8}{5}) \\ge 1$, altså $c \\ge \\frac{1}{0{,}72} \\approx 1{,}39$. Velg $c = 2$: $2 \\cdot 0{,}72 \\approx 1{,}44 \\ge 1$." }
          ]}
        ]}
        answer="$T(n) = O(n\lg n)$, med $c = 2$. Den nedre grensen med $c = 1$ gir $T(n) = \Omega(n\lg n)$, så $T(n) = \Theta(n\lg n)$."
        done="Øvre grense: induksjonssteget holder når $c \ge 1{,}39$. Nedre grense: med $c = 1$ er $-0{,}72\,n + n \ge 0$, så ulikheten går den andre veien. Forutsetningen er at vi later som om $\frac{n}{5}$ er heltall, slik lysarkene gjør."
      />

      <ExamSection ids={["e25d-14", "e24a-14", "e23d-3a", "e26a-14", "e21a-6", "e23a-12", "e21d-7"]} />
    </div>
  );
}
