// @ts-nocheck
// Forelesning 6: Dynamisk programmering (ordinært eksamenspensum). Temainndelingen følger lysarkene
// (forelesn06_kort.pdf, side 4): 1 Mer om dekomponering, 2 Stavkapping, 3 Dyn. prog.: hva er det?, 4 LCS, 5 Ryggsekk.
// Temaene 6 og 7 er øving 6 og eksamensrepetisjon. Standarden: docs/tdt4120-pedagogisk-standard.md.
// Pensumkontroll: docs/tdt4120-pensumkontroll-forelesning-6.md. Læringsmål F1–F9 og Z1–Z10 (pensumheftet s. 8).
import { ExamSection, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { Eks } from "../shared/felles-losning";
import { lt6 } from "./lec6-farger";
import { BitsFig, DelinstansFig } from "./lec6-figurer";
import { TrappFire, DelGraf, RekursjonOgLager, BottomUpRegning, KortesteVei, OverlappTre } from "./lec6-intro";
import { AvhengighetFig, RyggsekkProblemFig, SimOptDel, SimLCSProblem } from "./lec6-problem";
import { SimStavValg, SimLCSValg, SimKnapsackValg } from "./lec6-valg";
import { SimRodRecursion, SimRodBottomUp, SimRodPrint } from "./lec6-rod";
import { SimLCSLength, SimPrintLCS } from "./lec6-lcs";
import { KN_RECURSIVE_LINES, SimKnapsackFill, SimKnapsackTrace } from "./lec6-ryggsekk";

// Algoritmeintroduksjonen: kort, med konkrete verdier. Samme farger som i simuleringen.
function AlgIntro({ hva, hvorfor, input, parametre, returnerer, endrer }) {
  return (
    <div style={{ margin: "8px 0 2px", lineHeight: 1.5 }}>
      <p style={{ margin: "3px 0" }}><b>Gjør:</b> {lt6(hva)} {lt6(hvorfor)}</p>
      <p style={{ margin: "3px 0" }}><b>Input:</b> {lt6(input)} {lt6(parametre)}</p>
      <p style={{ margin: "3px 0" }}><b>Returnerer:</b> {lt6(returnerer)} <b>Endrer:</b> {lt6(endrer)}</p>
    </div>
  );
}

export const LECTURE6 = {
  no: "6", title: "Dynamisk programmering (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Mer om dekomponering", C: function T6t1() {
        return (
          <div>
            <p>Dynamisk programmering deler et problem i mindre delproblemer av samme type. Pilene viser hvilke delproblemer et svar bruker.</p>
            <AvhengighetFig />
            <p>Kjeden ender i et grunntilfelle, så vi kan regne nedenfra. Sykelen har ingen start.</p>
            <h3>Optimal delstruktur (F6)</h3>
            <p>Den korteste veien fra 1 til 4 går innom 2. Den består av den korteste veien 1 → 2 og 2 → 4. Den beste løsningen settes sammen av de beste delløsningene.</p>
            <KortesteVei />
            <h3>Når gjelder det ikke?</h3>
            <p>Lengste enkle vei: den lengste veien 1 → 2 kan gå innom 3 og 4, og da kan den ikke settes sammen med den lengste veien 2 → 4. Dermed kan vi ikke bruke bare endepunktene som tilstand: vi må også vite hvilke noder veien allerede har brukt.</p>
            <SimOptDel />
            <ExamSection ids={["e22d-3"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Stavkapping", C: function T6t2() {
        return (
          <div>
            <h3>Problemet</h3>
            <p>En stav på 4 cm kuttes i biter med priser. Første bit er 1, 2, 3 eller 4 cm, og resten er samme problem, bare mindre.</p>
            <SimStavValg />
            <h3>Delinstansene</h3>
            <DelinstansFig />
            <p>Pilene går fra en delinstans til de den bruker. Delinstansen for 4 cm bruker 3, 2, 1 og 0 cm.</p>
            <h3>Rekursjon og memoisering (F3)</h3>
            <AlgIntro
              hva="CUT-ROD finner størst pris for en stav av lengde n ved å prøve alle første kutt."
              hvorfor="Den direkte formuleringen av problemet."
              input="Prisene p og lengden n."
              parametre="n: staven vi har igjen, 4 cm til å begynne med."
              returnerer="Den største prisen q."
              endrer="Ingenting. Med cache legges hvert svar i cachen."
            />
            <SimRodRecursion />
            <p>Uten cache regnes samme lengde ut flere ganger. Med cache slås svaret opp.</p>
            <h3>Bottom-up: verdien (F4)</h3>
            <ol className="plain">
              <li><b>Tilstand:</b> r[j] er beste pris for en stav på j cm.</li>
              <li><b>Grunntilfelle:</b> r[0] = 0.</li>
              <li><b>Rekurrens:</b> r[j] = størst av p[i] + r[j − i], for i = 1 til j.</li>
              <li><b>Rekkefølge:</b> j = 1, 2, … n. r[j] bruker bare mindre j.</li>
            </ol>
            <Eks tittel="Bottom-up for stav 4 cm, steg for steg">
              <SimRodBottomUp />
            </Eks>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(n^2)$. Den indre løkken går $j$ ganger for hver $j$.")}</div>
            <h3>Hent ut bitene (F5)</h3>
            <p>Når et kutt gir ny beste pris, lagrer vi også lengden på første bit i s[j]. For 4 cm gir 2 + 2 verdien 5 + 5 = 10. Les s[4] = 2, og les så s[2] = 2 for resten.</p>
            <Eks tittel="Utskrift av bitene for stav 4 cm">
              <SimRodPrint />
            </Eks>
            <ExamSection ids={["e26a-10"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Dyn. prog.: hva er det?", C: function T6t3() {
        return (
          <div>
            <p><b>Dynamisk programmering</b> løser et problem ved å løse mindre utgaver av samme problem, én gang hver. Svarene lagres og brukes igjen.</p>
            <h3>Veiene opp trappen</h3>
            <TrappFire />
            <p>Stav og trapp har samme struktur: delproblemene er mindre utgaver av samme problem.</p>
            <h3>Rekurrensen</h3>
            <p>Veiene som ender med ett steg er veiene til trinn 3. Veiene som ender med hopp er veiene til trinn 2. Derfor er <b>f(4) = f(3) + f(2) = 3 + 2 = 5</b>.</p>
            <ol className="plain">
              <li><b>Tilstand:</b> f(n) er antall veier opp til trinn n.</li>
              <li><b>Grunntilfelle:</b> f(0) = 1 og f(1) = 1.</li>
              <li><b>Rekkefølge:</b> n = 2, 3, 4 … Hver f(n) bruker bare de to foregående.</li>
              <li><b>Svar:</b> f(n). Kjøretiden er Θ(n) når vi teller addisjonene.</li>
            </ol>
            <h3>Delproblem (F1)</h3>
            <DelGraf />
            <p><b>Slik finner du delproblemene:</b> spør hva det siste valget er. For trappen er det siste steget 1 eller 2, så delproblemene er f(n − 1) og f(n − 2).</p>
            <h3>Overlappende delproblemer (F7)</h3>
            <OverlappTre />
            <p>Uten lagring regnes f(2) ut to ganger. Med lagring regnes hvert delproblem ut én gang.</p>
            <h3>Memoisering og bottom-up (F3, F4)</h3>
            <RekursjonOgLager />
            <BottomUpRegning />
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
            <p><b>Tre mønstre:</b> Ved segmentering (ord i en tekst) er delproblemet et suffiks, og vi prøver alle ord som kan stå først. Ved ring (boder) tar vi med første bod eller ikke, og løser resten som en kjede. Ved splitting har delproblemet to indekser, et intervall [i, j], og vi prøver alle splittpunkter k og tar det beste.</p>
            <ExamSection ids={["e17a-4", "e17d-1b", "e21a-4", "e23a-15", "e23a-16", "e25a-12", "e23a-19", "e25d-19", "e26a-18"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "LCS: lengste felles delsekvens", C: function T6t4() {
        return (
          <div>
            <h3>Problemet</h3>
            <p>En <b>delsekvens</b> er tegn fra en tekst i samme rekkefølge, men ikke nødvendigvis etter hverandre. Vi vil finne den lengste som finnes i begge tekstene.</p>
            <SimLCSProblem />
            <p>Lysarkene bruker fotfeste og tresteg. Vi bruker et mindre eksempel: X = abc og Y = acb. LCS har lengde 2: «ac» eller «ab».</p>
            <h3>Valget i hver celle</h3>
            <SimLCSValg />
            <h3>Rekurrensen</h3>
            <ol className="plain">
              <li><b>Tilstand:</b> c[i, j] er LCS-lengden for prefiksene X[1..i] og Y[1..j].</li>
              <li><b>Grunntilfelle:</b> c[0, j] = 0 og c[i, 0] = 0.</li>
              <li><b>Rekurrens:</b> Ved likt siste tegn legger vi 1 til diagonalcellen. Ellers må minst ett slutt-tegn utelates, så vi tar maksimum av cellen over og til venstre. For abc og acb gir siste celle maks(2, 2) = 2.</li>
              <li><b>Rekkefølge:</b> rad for rad, i = 1 til m, og innen raden j = 1 til n.</li>
              <li><b>Svar:</b> c[m, n]. Kjøretiden er Θ(mn).</li>
            </ol>
            <h3>Tabellen (F8)</h3>
            <AlgIntro
              hva="LCS-LENGTH fyller tabellen c, og b viser hvilken vei verdien kom fra."
              hvorfor="Den finner LCS i tid proporsjonal med m · n."
              input="To tekster X og Y, med lengdene m = 3 og n = 3."
              parametre="i og j er rad og kolonne."
              returnerer="Tabellene c og b. Lengden står i c[m, n] = 2."
              endrer="Ingen av inputsekvensene."
            />
            <Eks tittel="LCS-LENGTH for abc og acb, steg for steg">
              <SimLCSLength />
            </Eks>
            <h3>Hent ut løsningen (F5)</h3>
            <Eks tittel="PRINT-LCS: hent ut ac fra tabellen">
              <SimPrintLCS />
            </Eks>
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
            <p>Tre gjenstander har positive heltall som vekt og verdi. Ryggsekken tåler 5. Hver gjenstand tas én gang, eller ikke. Vi vil ha størst mulig verdi, men total vekt må være høyst 5.</p>
            <RyggsekkProblemFig />
            <h3>Å ta med eller ikke</h3>
            <SimKnapsackValg />
            <ol className="plain">
              <li><b>Tilstand:</b> K[i, j] er største verdi med de i første gjenstandene og kapasitet j.</li>
              <li><b>Grunntilfelle:</b> K[0, j] = 0 og K[i, 0] = 0.</li>
              <li><b>Rekurrens:</b> hvis w<sub>i</sub> &gt; j, er K[i, j] = K[i − 1, j]. Ellers er K[i, j] størst av K[i − 1, j] og v<sub>i</sub> + K[i − 1, j − w<sub>i</sub>].</li>
              <li><b>Rekkefølge:</b> rad for rad, i = 1 til n, og innen raden j = 0 til W. Svaret er K[n, W].</li>
            </ol>
            <p>For de to første gjenstandene med kapasitet 5 gir «utelat» verdien 3. «Ta med» gir verdi 4 og kapasitet 2 til den første gjenstanden, altså 4 + 3 = 7. Begge valgene går til forrige rad.</p>
            <Eks tittel="Knapsack, den rekursive varianten">
              <PseudoBlock title="KNAPSACK(n, W)" lines={KN_RECURSIVE_LINES} />
              <p>Med plass til alle gjenstandene får hvert valg to grener. Memoisering lagrer svaret per par av gjenstandsindeks og kapasitet. Knapsack′ fyller hele tabellen i stedet.</p>
            </Eks>
            <h3>Tabellen (F9)</h3>
            <Eks tittel="Fyll tabellen K for ryggsekken">
              <SimKnapsackFill />
            </Eks>
            <h3>Hent ut gjenstandene (F5)</h3>
            <p>Ved lik verdi som i cellen over kan vi utelate gjenstanden og beholde kapasiteten. Ellers tar vi gjenstand i og går til kapasitet j − w<sub>i</sub>. I begge tilfeller går vi én rad opp.</p>
            <Eks tittel="Hent ut gjenstandene fra K">
              <SimKnapsackTrace />
            </Eks>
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
            <h3>Fremgangsmåten</h3>
            <ol className="plain">
              <li>{rt("Karakteriser strukturen i en optimal løsning.")}</li>
              <li>{rt("Definer rekurrensen med delinstansene.")}</li>
              <li>{rt("Beregn verdien, bottom-up eller memoisert.")}</li>
              <li>{rt("Konstruer en optimal løsning fra det du har lagret.")}</li>
              <li>{rt("Regn ut kjøretiden: summer arbeidet per delinstans og ta med kostnaden for å bygge løsningen.")}</li>
            </ol>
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
