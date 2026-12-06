// @ts-nocheck
// Forelesning 6: Dynamisk programmering (ordinært eksamenspensum). Temainndelingen følger lysarkene
// (forelesn06_kort.pdf, side 4): 1 Mer om dekomponering, 2 Stavkapping, 3 Dyn. prog.: hva er det?, 4 LCS, 5 Ryggsekk.
// Temaene 6 og 7 er øving 6 og eksamensrepetisjon. Standarden: docs/tdt4120-pedagogisk-standard.md.
// Pensumkontroll: docs/tdt4120-pensumkontroll-forelesning-6.md. Læringsmål F1–F9 og Z1–Z10 (pensumheftet s. 8).
import { ExamSection, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { Eks } from "../shared/felles-losning";
import { lt6 } from "./lec6-farger";
import { BitsFig } from "./lec6-figurer";
import { TrappFire, DelGraf, OverlappTre, TopDownBottomUp } from "./lec6-intro";
import { RyggsekkProblemFig } from "./lec6-problem";
import { Def, TrappDelFig, DagFig, TreDagFig, OptDelFig, LengsteEnkelFig } from "./lec6-tema1";
import { ProblemFig, DelgrafStavFig } from "./lec6-tema2";
import { SimRodRekMemo, SimRodBottomUp, SimRodPrint, RekMemoFig } from "./lec6-rod";
import { DelsekvensFig, SimLCSLength, SimPrintLCS } from "./lec6-lcs";
import { KN_RECURSIVE_LINES, SimKnapsackFill, SimKnapsackTrace, TaEllerLaFig } from "./lec6-ryggsekk";

// Algoritmeintroduksjonen: kort, med konkrete verdier. Samme farger som i simuleringen.
function AlgIntro({ hva, hvorfor, input, parametre, returnerer, endrer }) {
  return (
    <div style={{ margin: "8px 0 2px", lineHeight: 1.7 }}>
      <p style={{ margin: "3px 0" }}><b>Gjør:</b> {lt6(hva)} {lt6(hvorfor)}</p>
      <p style={{ margin: "3px 0" }}><b>Input:</b> {lt6(input)} {lt6(parametre)}</p>
      <p style={{ margin: "3px 0" }}><b>Returnerer:</b> {lt6(returnerer)} <b>Endrer:</b> {lt6(endrer)}</p>
    </div>
  );
}

// Farger som i stavfiguren: brun er første bit og p[i], grønn er resten og r.
function Brun({ children }) { return <span style={{ color: "var(--v-p)", fontWeight: 800 }}>{children}</span>; }
function Gron({ children }) { return <span style={{ color: "var(--v-r)", fontWeight: 800 }}>{children}</span>; }

export const LECTURE6 = {
  no: "6", title: "Dynamisk programmering (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Mer om dekomponering", C: function T6t1() {
        return (
          <div>
            <p>{rt("Vi vil telle hvor mange måter det finnes å gå opp en trapp med tre trinn, når vi kan ta ett eller to trinn om gangen.")}</p>
            <p>{rt("Vi kan telle direkte: $1+1+1$, $1+2$ og $2+1$. Det er $3$ måter. Dekomponering gjør det samme, men ved å dele problemet opp i mindre trappeproblemer.")}</p>
            <h3>Delinstanser og grunntilfeller</h3>
            <TrappDelFig />
            <Def navn="Hovedinstans">Problemet vi vil løse. Her er det $f(3)$, antall måter å komme opp til trinn 3 på.</Def>
            <Def navn="Delinstans (delproblem)">Et mindre tilfelle av samme problem, som hovedinstansen bruker for å finne sitt svar. Her er $f(2)$ og $f(1)$ delinstanser av $f(3)$.</Def>
            <Def navn="Grunntilfelle">En delinstans vi kjenner svaret til uten å dele videre. Her er $f(0) = 1$, siden vi står på bakken, og $f(1) = 1$, siden ett trinn er én måte.</Def>
            <p>{rt("Samme deling gjelder for alle trinn over 1: $f(n) = f(n-1) + f(n-2)$, med grunntilfellene $f(0) = f(1) = 1$. Da blir $f(2) = f(1) + f(0) = 2$ og $f(3) = f(2) + f(1) = 3$.")}</p>
            <h3>Delinstansgraf (F1)</h3>
            <p>{rt("En delinstansgraf viser hvilke delinstanser hver delinstans trenger. Vi bruker den samme trappen.")}</p>
            <DagFig />
            <Def navn="DAG">Rettet, asyklisk graf: rettede piler og ingen sykler. Delinstansgrafen i dynamisk programmering er alltid en DAG.</Def>
            <h3>Tre eller DAG?</h3>
            <p>{rt("I splitt og hersk er delinstansene disjunkte, så grafen blir et tre. I dynamisk programmering kan en delinstans brukes flere ganger, så grafen blir en DAG. Her er $f(1)$ delt, og den er markert i rødt. Overlapp utdypes i tema 3.")}</p>
            <TreDagFig />
            <h3>Optimal delstruktur (F6)</h3>
            <Def navn="Optimal delstruktur">Det finnes en optimal løsning som kan settes sammen av optimale delløsninger.</Def>
            <p>{rt("Vi finner korteste vei fra 1 til 4 i grafen under. Alle kanter har lengde 1, og vi velger veien via 2.")}</p>
            <OptDelFig />
            <p>{rt("Korrekthetsargument: anta at delveien fra 1 til 2 i den optimale veien ikke er optimal. Da finnes det en kortere vei fra 1 til 2. Vi bytter den inn og får en kortere vei fra 1 til 4 enn den optimale. Det er en motsigelse, så delveien må være optimal. Det samme gjelder delveien fra 2 til 4.")}</p>
            <h3>Når samme dekomponering ikke fungerer</h3>
            <Def navn="Enkel vei">En vei som ikke besøker noen node to ganger.</Def>
            <p>{rt("Vi prøver samme dekomponering for lengste enkle vei fra 1 til 4, i samme graf. Lengste enkle vei fra 1 til 2 er $1 \\to 3 \\to 4 \\to 2$, og lengste enkle vei fra 2 til 4 er $2 \\to 1 \\to 3 \\to 4$.")}</p>
            <LengsteEnkelFig />
            <p>{rt("Delveiene bruker de samme nodene, så de kan ikke settes sammen til en enkel vei. Den lengste enkle veien fra 1 til 4 har lengde 2, ikke 6. Delinstansene kan derfor ikke løses uavhengig av hverandre med bare endepunktene som tilstand. Tilstanden må også si hvilke noder som allerede er brukt.")}</p>
            <p>{rt("Merknad: lengste enkle vei er NP-hardt (CLRS s. 386, kap. 34). Vi kjenner ingen effektiv algoritme for det, men ingen har bevist at det ikke finnes en.")}</p>
          </div>
        );
      }
    },
    {
      id: 2, title: "Stavkapping", C: function T6t2() {
        return (
          <div>
            <h3>Problemet</h3>
            <p>En stav på 4 cm kan selges som den er, eller kuttes i biter. Prisen for hver bitlengde står i tabellen.</p>
            <table className="tab">
              <thead><tr><th>Lengde i</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
              <tbody><tr><td><b>Pris p[i]</b></td><td>1</td><td>5</td><td>8</td><td>9</td></tr></tbody>
            </table>
            <ProblemFig />
            <p>Resten kan kappes videre. Den grønne delen får derfor sin egen beste pris. Beste løsning er {rt("$2 + 2$")} cm, med total pris {rt("$10$")}.</p>
            <h3>Rekurrensen</h3>
            <Def navn="Stavkapping">
              <p>{rt("Den brune delen er første bit, med pris ")}<Brun>{rt("$p[i]$")}</Brun>{rt(". Den grønne resten er en stav på $n - i$ cm, med beste pris ")}<Gron>{rt("$r[n-i]$")}</Gron>{rt(".")}</p>
              <p>{rt("$r[n]$ er beste totale pris for en stav på $n$ cm, og $r[0] = 0$.")}</p>
              <p className="rule">{rt("$r[n] = \\max_{1 \\le i \\le n}\\bigl(p[i] + r[n - i]\\bigr)$")}</p>
              <p>{rt("Eksempel: $r[4] = \\max(1 + 8,\\; 5 + 5,\\; 8 + 1,\\; 9 + 0) = 10$.")}</p>
            </Def>
            <p>Hver løsning starter med én bit, og resten er en mindre stav. Hvis resten er løst optimalt, er hele løsningen optimal, fordi vi prøver alle første biter.</p>
            <Eks tittel="Induksjonsbevis">
              <p>{rt("Grunntilfellet: $r[0] = 0$ er riktig, siden en stav uten lengde er verdt 0. Induksjonssteg: anta at $r[k]$ er riktig for alle $k < n$. En løsning for en stav på $n$ cm har en første bit $i$. Den beste løsningen med første bit $i$ er $p[i] + r[n - i]$, siden resten er optimal etter induksjonshypotesen. Maksimum over alle $i$ er da $r[n]$.")}</p>
            </Eks>
            <h3>Delinstansgrafen (F1)</h3>
            <p>{rt("Pilen fra $r[j]$ til $r[j - i]$ betyr at $r[j]$ trenger $r[j - i]$ når første bit er $i$ cm.")}</p>
            <DelgrafStavFig />
            <h3>Rekursjon og memoisering (F3, F7)</h3>
            <p>Vanlig rekursjon regner ut samme lengde flere ganger. Memoisering lagrer svaret første gang, og slår det opp senere.</p>
            <RekMemoFig />
            <AlgIntro
              hva="CUT-ROD finner størst pris for en stav av lengde n ved å prøve alle første kutt. MEMOIZED-CUT-ROD gjør det samme, men lagrer svaret for hver lengde."
              hvorfor="Det er den direkte formuleringen av rekurrensen."
              input="Prisene p og lengden n."
              parametre="n: staven vi har igjen, 4 cm til å begynne med."
              returnerer="Den største prisen q."
              endrer="CUT-ROD endrer ingenting. MEMOIZED-CUT-ROD fyller cachen r."
            />
            <SimRodRekMemo />
            <h3>Bottom-up (F4)</h3>
            <p>{rt("Bottom-up fyller $r$ fra lengde 1 og oppover. Hver celle bruker bare celler som allerede er fylt ut, og pristabellen er synlig hele tiden.")}</p>
            <SimRodBottomUp />
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(n^2)$. Den indre løkken kjører $j$ ganger for hver $j$, så arbeidet er $1 + 2 + \\cdots + n = n(n+1)/2$.")}</div>
            <h3>Rekonstruksjon (F5)</h3>
            <p>{rt("$r[j]$ er en pris. $s[j]$ er en lengde: første bit i en beste løsning for $j$ cm. Med $s$ kan vi følge kuttene fra $n$ ned til 0.")}</p>
            <SimRodPrint />
            <h3>Oppsummering</h3>
            <table className="tab">
              <thead><tr><th>Metode</th><th>Kjøretid</th><th>Hvert delproblem</th></tr></thead>
              <tbody>
                <tr><td><b>Vanlig rekursjon</b></td><td>{rt("$\\Theta(2^n)$")}</td><td>Regnes ut flere ganger</td></tr>
                <tr><td><b>Memoisering</b></td><td>{rt("$\\Theta(n^2)$")}</td><td>Regnes ut én gang, og slås opp senere</td></tr>
                <tr><td><b>Bottom-up</b></td><td>{rt("$\\Theta(n^2)$")}</td><td>Regnes ut én gang, i stigende rekkefølge</td></tr>
              </tbody>
            </table>
            <ExamSection ids={["e26a-10"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Dyn. prog.: hva er det?", C: function T6t3() {
        return (
          <div>
            <p><b>Dynamisk programmering</b> løser et problem ved å løse hver delinstans én gang, lagre svaret, og bruke det igjen. Stavkapping er et eksempel. Her er et enda enklere eksempel, med samme struktur.</p>
            <h3>Et konkret eksempel: trappen</h3>
            <p>Du står på trinn 0 og kan ta ett eller to steg av gangen. Hvor mange veier finnes det opp til trinn 4?</p>
            <TrappFire />
            <h3>Rekurrensen</h3>
            <p>Veiene til trinn 4 er veiene til trinn 3 med ett steg, og veiene til trinn 2 med to steg. Altså er <b>f(4) = f(3) + f(2) = 3 + 2 = 5</b>.</p>
            <ol className="plain">
              <li><b>Tilstand:</b> f(n) er antall veier opp til trinn n.</li>
              <li><b>Grunntilfelle:</b> f(0) = 1 og f(1) = 1.</li>
              <li><b>Rekurrens:</b> f(n) = f(n − 1) + f(n − 2) for n ≥ 2.</li>
              <li><b>Svar:</b> f(n). Med lagring er kjøretiden Θ(n), når vi teller addisjonene.</li>
            </ol>
            <h3>Når kan vi bruke DP?</h3>
            <p>To egenskaper må være til stede:</p>
            <ul>
              <li><b>Optimal delstruktur (F6):</b> en optimal løsning består av optimale delløsninger. For stavkapping gjelder det, siden r[n] bygges av r[j] for mindre j.</li>
              <li><b>Overlappende delproblemer (F7):</b> samme delinstans dukker opp flere ganger i rekursjonen. Hvis hver delinstans er unik, gir ikke lagring noe.</li>
            </ul>
            <h3>Delproblem (F1)</h3>
            <DelGraf />
            <p><b>Slik finner du delproblemene:</b> spør hva det siste valget er. For trappen er det siste steget 1 eller 2, så delproblemene er f(n − 1) og f(n − 2).</p>
            <h3>Overlappende delproblemer (F7)</h3>
            <OverlappTre />
            <p>Uten lagring regnes f(2) ut to ganger. Med lagring regnes hvert delproblem ut én gang.</p>
            <h3>Top-down og bottom-up (F3, F4)</h3>
            <p>Figuren under viser f(4) på tre måter. Til venstre regnes alle kallene. I midten slås lagrede svar opp. Til høyre fylles tabellen fra venstre, og hver celle bruker de to foregående.</p>
            <TopDownBottomUp />
            <ul>
              <li><b>Top-down</b> starter fra det store problemet og kaller seg selv på mindre delinstanser. Med memoisering regnes bare de delinstansene som faktisk trengs ut.</li>
              <li><b>Bottom-up</b> starter fra grunntilfellene og fyller tabellen i avhengighetsrekkefølge. Det trengs ingen rekursjon, og det er ofte enklere å analysere kjøretiden.</li>
            </ul>
            <h3>Designmetoden (F2)</h3>
            <ol className="plain">
              <li>{rt("Karakteriser strukturen i en optimal løsning, og vis at den har optimal delstruktur.")}</li>
              <li>{rt("Definer rekurrensen med delinstansene.")}</li>
              <li>{rt("Beregn verdien, bottom-up eller memoisert.")}</li>
              <li>{rt("Konstruer en optimal løsning fra det du har lagret.")}</li>
              <li>{rt("Regn ut kjøretiden: summer arbeidet per delinstans og ta med kostnaden for å bygge løsningen.")}</li>
            </ol>
            <h3>Kjenne igjen DP på eksamen</h3>
            <p>Kan problemet deles i mindre av samme type? Kan svaret skrives med svarene for de mindre? Dukker de samme mindre problemene opp flere ganger? Ord som «antall måter», «størst» eller «minst» er vanlige tegn.</p>
            <ExamSection ids={["e22d-3", "e17a-4", "e17d-1b", "e21a-4", "e23a-15", "e23a-16", "e25a-12", "e23a-19", "e25d-19", "e26a-18"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "LCS: lengste felles delsekvens", C: function T6t4() {
        return (
          <div>
            <h3>Problemet</h3>
            <p>Vi har to tekster, X og Y, og vil finne lengste tekst som finnes i begge. Den skal være en <b>delsekvens</b>: tegnene står i samme rekkefølge, men kan ha hull.</p>
            <DelsekvensFig />
            <p>En <b>delstreng</b> er sammenhengende, uten hull. Delsekvenser er et mer generelt begrep. Alle delstrenger er også delsekvenser, men ikke omvendt.</p>
            <h3>Et lite eksempel: X = ABCB og Y = BDCAB</h3>
            <p>Vi bruker X = ABCB og Y = BDCAB. Den lengste felles delsekvensen er BCB, med lengde 3.</p>
            <ul>
              <li><b>Rader</b> i = 1 … 4 er prefikser av X. Rad i står for X[1..i].</li>
              <li><b>Kolonner</b> j = 1 … 5 er prefikser av Y. Kolonne j står for Y[1..j].</li>
              <li><b>Celle (i, j)</b> er lengden av den lengste felles delsekvensen av X[1..i] og Y[1..j].</li>
            </ul>
            <h3>Rekurrensen</h3>
            <ol className="plain">
              <li><b>Grunntilfelle:</b> c[0, j] = 0 og c[i, 0] = 0. Et tomt prefiks har ingen felles tegn.</li>
              <li><b>Like tegn:</b> hvis X[i] = Y[j], er c[i, j] = c[i − 1, j − 1] + 1. Det felles tegnet teller, og vi har én mindre instans bak oss.</li>
              <li><b>Ulike tegn:</b> da må minst ett av tegnene utelates. c[i, j] = max(c[i − 1, j], c[i, j − 1]).</li>
              <li><b>Rekkefølge:</b> rad for rad, og innen raden kolonne for kolonne. Hver celle bruker bare celler over eller til venstre.</li>
              <li><b>Svar:</b> c[m, n]. Kjøretiden er Θ(mn).</li>
            </ol>
            <h3>Tabellen (F8)</h3>
            <AlgIntro
              hva="LCS-LENGTH fyller tabellen c, og b viser hvilken vei verdien kom fra."
              hvorfor="Den finner LCS i tid proporsjonal med m · n."
              input="To tekster X og Y, med lengdene m = 4 og n = 5."
              parametre="i og j er rad og kolonne."
              returnerer="Tabellene c og b. Lengden står i c[m, n] = 3."
              endrer="Ingen av inputsekvensene."
            />
            <SimLCSLength />
            <h3>Hent ut løsningen (F5)</h3>
            <p>Pilene b peker tilbake til cellen verdien kom fra. Følg pilene fra nederst til høyre. Når pilen er ↖, er tegnet med i løsningen. Pilene ↑ og ← hopper bare over en rad eller kolonne.</p>
            <SimPrintLCS />
            <ExamSection ids={["e25d-5", "e24d-20"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "0-1 ryggsekk", C: function T6t5() {
        return (
          <div>
            <h3>Problemet</h3>
            <p>En ryggsekk tåler vekt 5. Tre gjenstander har vekt og verdi som vist under. Vi vil ha størst mulig total verdi, men total vekt må være høyst 5. Hver gjenstand kan tas én gang, eller ikke.</p>
            <RyggsekkProblemFig />
            <h3>Å ta med eller ikke</h3>
            <p>For hver gjenstand har vi to valg: vi tar den med, eller vi lar den ligge. Det som er igjen av kapasitet, avgjør hva vi kan gjøre med de andre gjenstandene.</p>
            <TaEllerLaFig />
            <p>Hver gjenstand kan velges høyst én gang fordi rekurrensen bare går til raden over. Den gjenstanden vi vurderer nå, er ikke med i noen av de delinstansene vi slår opp.</p>
            <h3>Tilstand og rekurrens</h3>
            <ol className="plain">
              <li><b>Tilstand:</b> K[i, j] er største verdi med de i første gjenstandene og kapasitet j.</li>
              <li><b>Grunntilfelle:</b> K[0, j] = 0 og K[i, 0] = 0. Uten gjenstander, eller uten plass, er verdien 0.</li>
              <li><b>Rekurrens:</b> hvis w<sub>i</sub> &gt; j, er K[i, j] = K[i − 1, j]. Ellers er K[i, j] størst av K[i − 1, j] og v<sub>i</sub> + K[i − 1, j − w<sub>i</sub>].</li>
              <li><b>Rekkefølge:</b> rad for rad, og innen raden j = 0 til W. Svaret er K[n, W].</li>
            </ol>
            <p>Et konkret tall først: i rad 2 med kapasitet 5 er «utelat» verdien K[1, 5] = 3. «Ta med» gir v<sub>2</sub> + K[1, 5 − 3] = 4 + K[1, 2] = 4 + 3 = 7. Største verdi er 7, og det er verdien i K[2, 5].</p>
            <h3>Den rekursive formuleringen (appendiks E)</h3>
            <PseudoBlock title="KNAPSACK(n, W)" lines={KN_RECURSIVE_LINES} />
            <p>Den rekursive formuleringen gjør to kall for hver gjenstand som får plass. Mange av kallene er like, så vi memoiserer per par av gjenstandsindeks og kapasitet. KNAPSACK′ fyller hele tabellen i stedet.</p>
            <h3>Tabellen (F9)</h3>
            <SimKnapsackFill />
            <h3>Hent ut gjenstandene (F5)</h3>
            <p>Start nederst til høyre. Hvis verdien i K[i, j] er den samme som i raden over, lar vi gjenstanden ligge og beholder kapasiteten. Ellers tar vi med gjenstand i og går til kapasitet j − w<sub>i</sub>. I begge tilfeller går vi én rad opp.</p>
            <SimKnapsackTrace />
            <h3>Kjøretid (F9)</h3>
            <p>Etter basisraden fyller vi n · (W + 1) celler. Med konstant arbeid per celle og positiv W tar det Θ(nW). W kan vokse eksponentielt med bitlengden sin, så kjøretiden kalles pseudopolynomisk.</p>
            <BitsFig />
            <ExamSection ids={["e22d-19", "e23d-9", "e18d-8"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Øving 6", C: function T6t6() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("Oppgavene er fra øving 6, og hører til forelesning 6. Løsningene følger lf-06.")}</div>
            <div className="warn"><b>Ikke med her:</b> {rt("refleksjon (oppgave 1), kodeoppgaver som krever innlevering (7, 15, 16, 23), og oppgavene 20–22 og 24. De er grådige algoritmer, eller de krever utledning som hører til andre forelesninger.")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 6" ids={["o6-2", "o6-3", "o6-4", "o6-5", "o6-6", "o6-8", "o6-9", "o6-10", "o6-11", "o6-12", "o6-13", "o6-14", "o6-17", "o6-18", "o6-19"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T6t7() {
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Betydning</th></tr></thead>
              <tbody>
                <tr><td><b>Delinstansgraf</b></td><td>{rt("En node per delinstans, og piler til delinstansene den bruker. Ingen sykler.")}</td></tr>
                <tr><td><b>Optimal delstruktur</b></td><td>{rt("Den beste løsningen består av de beste løsningene for delinstansene.")}</td></tr>
                <tr><td><b>Overlappende delinstanser</b></td><td>{rt("Samme delinstans dukker opp flere ganger i rekursjonen.")}</td></tr>
                <tr><td><b>Memoisering</b></td><td>{rt("Rekursjon som lagrer svar, og slår opp i stedet for å regne på nytt.")}</td></tr>
                <tr><td><b>Bottom-up</b></td><td>{rt("Fyll tabellen fra de minste delinstansene. Ingen rekursjon.")}</td></tr>
                <tr><td><b>Delsekvens</b></td><td>{rt("Tegn i samme rekkefølge, men ikke nødvendigvis etter hverandre.")}</td></tr>
              </tbody>
            </table>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Problem</th><th>Kjøretid</th><th>Celle</th></tr></thead>
              <tbody>
                <tr><td><b>Stavkapping, med lagring</b></td><td>{rt("$\\Theta(n^2)$")}</td><td>{rt("$r[j] = \\max_i(p_i + r[j - i])$")}</td></tr>
                <tr><td><b>LCS-LENGTH</b></td><td>{rt("$\\Theta(mn)$")}</td><td>{rt("$c[i, j]$: prefiks av X og Y")}</td></tr>
                <tr><td><b>Knapsack′</b></td><td>{rt("$\\Theta(nW)$")}</td><td>{rt("$K[i, j]$: de $i$ første gjenstandene og kapasitet $j$")}</td></tr>
              </tbody>
            </table>
            <div className="small muted">{rt("$\\Theta(nW)$ er pseudopolynomisk. Ryggsekkproblemet er NP-hardt.")}</div>
            <p>{rt("Med ferdige tabeller: stavbiter med $s$ i $O(n)$, LCS med pilene i $O(m+n)$ og gjenstander fra $K$ i $\\Theta(n)$.")}</p>
            <p>Fremgangsmåten for å løse en DP-oppgave står i tema 3 under designmetoden (F2).</p>
            <h3>Feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>{rt("For lengste enkle vei er endepunktene alene ikke nok: delløsningene kan bruke de samme nodene.")}</div>
              <div>{rt("LCS handler om delsekvenser, ikke delstrenger.")}</div>
              <div>{rt("Memoisering sparer arbeid når flere grener når samme delinstans.")}</div>
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_6 = LECTURE6;
