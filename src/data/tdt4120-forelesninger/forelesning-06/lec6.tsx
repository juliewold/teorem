// @ts-nocheck
// Forelesning 6: Dynamisk programmering (ordinært eksamenspensum). Temainndelingen følger lysarkene
// (forelesn06_kort.pdf, side 4): 1 Mer om dekomponering, 2 Stavkapping, 3 Dyn. prog.: hva er det?, 4 LCS, 5 Ryggsekk.
// Temaene 6 og 7 er øving 6 og eksamensrepetisjon. Standarden: docs/tdt4120-pedagogisk-standard.md.
// Pensumkontroll: docs/tdt4120-pensumkontroll-forelesning-6.md. Læringsmål F1–F9 og Z1–Z10 (pensumheftet s. 8).
import { ExamSection, rt } from "../shared/felles-komponenter";
import { lt6 } from "./lec6-farger";
import { BitsFig, DelinstansFig } from "./lec6-figurer";
import { TrappFire, DelGraf, RekursjonOgLager, BottomUpRegning, KortesteVei } from "./lec6-intro";
import { StavValgFig, AvhengighetFig, RyggsekkProblemFig, SimOptDel, SimLCSProblem, SimLCSValg } from "./lec6-problem";
import { SimRodRecursion, SimRodBottomUp, SimRodPrint } from "./lec6-rod";
import { SimLCSLength, SimPrintLCS } from "./lec6-lcs";
import { SimKnapsackFill, SimKnapsackTrace, SimKnapsackValg } from "./lec6-ryggsekk";

// Algoritmeintroduksjonen: vanlig tekst før simuleringen, med konkrete verdier og samme fargekoding som i simuleringen.
function AlgIntro({ hva, hvorfor, input, parametre, returnerer, endrer }) {
  return (
    <div style={{ margin: "10px 0 2px", lineHeight: 1.6 }}>
      <p style={{ margin: "4px 0" }}><b>Hva den gjør:</b> {lt6(hva)}</p>
      <p style={{ margin: "4px 0" }}><b>Hvorfor vi bruker den:</b> {lt6(hvorfor)}</p>
      <p style={{ margin: "4px 0" }}><b>Input:</b> {lt6(input)}</p>
      <p style={{ margin: "4px 0" }}><b>Parametrene:</b> {lt6(parametre)}</p>
      <p style={{ margin: "4px 0" }}><b>Returnerer:</b> {lt6(returnerer)}</p>
      <p style={{ margin: "4px 0" }}><b>Endrer:</b> {lt6(endrer)}</p>
    </div>
  );
}

export const LECTURE6 = {
  no: "6", title: "Dynamisk programmering (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Mer om dekomponering", C: function T6t1() {
        return (
          <div>
            <p>Dynamisk programmering bygger på dekomponering: et problem deles i mindre delproblemer av samme type. Delproblemene kan bruke hverandre, og det er poenget med metoden.</p>
            <h3>Avhengighetene må ha en start</h3>
            <p>Pilene viser hvilke delproblemer et svar bruker. Kjeden til venstre ender i et grunntilfelle, så vi kan regne nedenfra. Sykelen til høyre har ingen start. Der vil en rekursiv løsning aldri stoppe, og en iterativ løsning har ikke noe sted å begynne.</p>
            <AvhengighetFig />
            <h3>Optimal delstruktur (F6)</h3>
            <p>Den korteste veien fra 1 til 4 går innom 2. Da består den av den korteste veien fra 1 til 2 og den korteste veien fra 2 til 4. Det er <b>optimal delstruktur</b>: den beste løsningen består av de beste delløsningene. Vi finner de optimale delløsningene først, og setter dem sammen til slutt.</p>
            <KortesteVei />
            <h3>Når gjelder det ikke?</h3>
            <p>Lengste enkle vei har ikke optimal delstruktur. Den lengste veien fra 1 til 2 kan gå innom både 3 og 4, og da kan den ikke settes sammen med den lengste veien fra 2 til 4. Derfor finnes det ingen kjent effektiv algoritme for lengste enkle vei. Mer om dette i forelesning 13.</p>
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
            <p>En stav på 4 cm kan kuttes i biter. Hver lengde har en pris, som vist i figuren. Vi vil ha størst mulig totalpris. Første bit kan være 1, 2, 3 eller 4 cm, og resten er en kortere stav: samme problem, bare mindre.</p>
            <StavValgFig />
            <h3>Delinstansene</h3>
            <p>Hver lengde gir en delinstans. Pilene går fra en delinstans til de den bruker. Delinstansen for 4 cm bruker delinstansene for 3, 2, 1 og 0 cm.</p>
            <DelinstansFig />
            <h3>Rekursjon og memoisering (F3)</h3>
            <AlgIntro
              hva="CUT-ROD finner den største prisen for en stav av lengde n ved å prøve alle første kutt, og løse resten rekursivt."
              hvorfor="Det er den direkte formuleringen av problemet. Den viser også hvorfor vi trenger lagring."
              input="Prisene p[1..n] og lengden n."
              parametre="p: prisene. n: lengden vi har igjen, 4 cm til å begynne med."
              returnerer="Den største totalprisen q for staven."
              endrer="Ingenting uten lagring. Med lagring legges hvert svar i cachen."
            />
            <p>Simuleringen viser begge varianter. Bytt mellom «uten lagring» og «med lagring». Samme tall og samme kode.</p>
            <SimRodRecursion />
            <p>Uten lagring kalles samme lengde flere ganger. Med lagring regnes hvert svar ut én gang, og resten slås opp i cachen. Fire utregninger og tre oppslag gir samme pris, 10.</p>
            <h3>Bottom-up: verdien (F4)</h3>
            <AlgIntro
              hva="BOTTOM-UP-CUT-ROD fyller tabellen r fra lengde 0 til n, og bruker bare svar som allerede er regnet ut."
              hvorfor="Ingen rekursjon, og hvert svar regnes ut bare én gang."
              input="Prisene p[1..n] og den totale lengden n."
              parametre="p: prisene. n: den totale lengden, 4 cm."
              returnerer="Verdien r[n], og tabellen s som brukes i rekonstruksjonen."
              endrer="Tabellene r og s."
            />
            <p>Bottom-up fyller tabellen r fra venstre. <b>r[j]</b> er beste pris for j cm. Hver celle bruker bare celler til venstre, og de er ferdige.</p>
            <SimRodBottomUp />
            <p>r[4] = 10 kommer fra kandidaten i = 2: p[2] + r[2] = 5 + 5. Tabellen gir verdien, men ikke bitene. Det hentes ut i neste avsnitt.</p>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(n^2)$. Den indre løkken går $j$ ganger for hver $j$.")}</div>
            <h3>Hent ut bitene (F5)</h3>
            <p>Tabellen r gir prisen, men ikke bitene. Derfor lagrer vi også <b>s[j]</b>: første bit i beste kutt av j cm. Vi starter med 4 cm, og følger s: s[4] = 2, så tar vi av 2 cm og er igjen med 2 cm. Så er s[2] = 2, og da er vi ferdige. Bitene er 2 cm og 2 cm, til sammen 10 kr.</p>
            <SimRodPrint />
            <ExamSection ids={["e26a-10"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Dyn. prog.: hva er det?", C: function T6t3() {
        return (
          <div>
            <p>Stavkapping er ett eksempel. Trappen viser ideen på en enklere måte: hvor mange måter kan vi gå opp n trinn på, med steg på 1 eller 2 trinn?</p>
            <h3>Veiene opp trappen</h3>
            <p>Grunntilfellene er f(0) = 1 (stå på bakken) og f(1) = 1. Trinn 2 har to veier: 1 + 1 og 2. Trinn 4 har fem veier. Hver vei ender med ett steg fra trinn 3 (blå) eller et hopp fra trinn 2 (oransje).</p>
            <TrappFire />
            <h3>Rekurrensen</h3>
            <p>Veiene som ender med ett steg, er de tre veiene til trinn 3 med ett steg til. Veiene som ender med hopp, er de to veiene til trinn 2 med hopp. Derfor er <b>f(4) = f(3) + f(2) = 3 + 2 = 5</b>. For alle n: <b>f(n) = f(n − 1) + f(n − 2)</b>.</p>
            <h3>Delproblem (F1)</h3>
            <p><b>f(3)</b> er et delproblem for f(4): samme spørsmål, for en lavere trapp. Pilene viser hvilke delproblemer hver f(n) bruker.</p>
            <DelGraf />
            <h3>Overlappende delproblemer (F7)</h3>
            <p>Uten lagring regner vi f(2) ut to ganger. Med lagring regnes hvert delproblem ut én gang, og det andre kallet slås opp. Treet og tabellen står sammen.</p>
            <h3>Memoisering: top-down (F3)</h3>
            <RekursjonOgLager />
            <h3>Bottom-up: fyll tabellen fra venstre (F4)</h3>
            <p>Bottom-up starter med grunntilfellene og regner ut hver verdi fra de to foregående. Ingen rekursjon.</p>
            <BottomUpRegning />
            <h3>Designmetoden (F2)</h3>
            <ol className="plain">
              <li>{rt("Karakteriser strukturen i en optimal løsning, og vis at den har optimal delstruktur.")}</li>
              <li>{rt("Definer rekurrensen med delinstansene.")}</li>
              <li>{rt("Beregn verdien, bottom-up eller memoisert.")}</li>
              <li>{rt("Konstruer en optimal løsning fra det du har lagret.")}</li>
              <li>{rt("Regn ut kjøretiden: antall celler ganger arbeid per celle.")}</li>
            </ol>
            <h3>Kjenne igjen DP på eksamen</h3>
            <p>Ja på tre spørsmål: kan problemet deles i mindre av samme type? Kan svaret skrives med svarene for de mindre? Dukker de samme mindre problemene opp flere ganger? Ord som «antall måter», «størst» eller «minst» er vanlige tegn.</p>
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
            <p>Lysarkene viser et lengre eksempel: fotfeste og tresteg. LCS er «teste», og alignmentet viser hvilke tegn som står på samme plass.</p>
            <SimLCSProblem />
            <p>Vi bruker et mindre eksempel videre: X = abc og Y = acb.</p>
            <h3>Rekurrensen</h3>
            <p>c(i, j) er lengden på LCS av de første i tegnene i X og de første j tegnene i Y. Er de siste tegnene like, legger vi til ett. Ellers tar vi det beste av å droppe ett av dem.</p>
            <SimLCSValg />
            <h3>Tabellen (F8)</h3>
            <AlgIntro
              hva="LCS-LENGTH fyller tabellen c, og b viser hvilken vei vi kom fra."
              hvorfor="Den finner den lengste felles delsekvensen, og den tar bare tid proporsjonal med m · n."
              input="To tekster X og Y, med lengdene m og n."
              parametre="X = abc (m = 3) og Y = acb (n = 3). i og j er rad og kolonne i tabellen."
              returnerer="Lengden av LCS, som står i c[m, n] = 2."
              endrer="Tabellene c og b. PRINT-LCS endrer ikke tabellene, den skriver ut tegnene."
            />
            <SimLCSLength />
            <h3>Hent ut løsningen (F5)</h3>
            <p>Vi starter nederst til høyre og følger pilene. ↖ betyr at tegnet er med. ↑ og ← betyr at vi dropper et tegn. Utskriften til slutt er «ac».</p>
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
            <p>Tre gjenstander har vekt og verdi. Ryggsekken tåler 5. Hver gjenstand tas én gang, eller ikke. Hva er største verdi? Den største verdien er ikke alltid gyldig: vekten må holde seg innenfor 5.</p>
            <RyggsekkProblemFig />
            <h3>Å ta med eller ikke</h3>
            <p>Vi ser på én gjenstand om gangen. Om vi tar den med, øker verdien, men kapasiteten synker. Vi sitter igjen med to delproblemer: med gjenstanden, og uten den.</p>
            <AlgIntro
              hva="KNAPSACK′ fyller tabellen K for de i første gjenstandene og kapasitet j."
              hvorfor="Hver celle bruker bare celler over seg, og hver delinstans regnes ut én gang."
              input="Gjenstandene med vekter w og verdier v, og kapasiteten W = 5."
              parametre="n: antall gjenstander (3). W: kapasiteten (5)."
              returnerer="K[n, W], største verdi: 7."
              endrer="Tabellen K. FIND-ITEMS endrer ingenting, den leser K og velger gjenstander."
            />
            <SimKnapsackValg />
            <h3>Tabellen (F9)</h3>
            <p>Gjenstand 3 blir liggende, fordi 7 er bedre enn 5. Slik fylles hele tabellen K, rad for rad, og til slutt henter vi ut gjenstandene: gjenstand i er med hvis K[i, j] ≠ K[i − 1, j].</p>
            <SimKnapsackFill />
            <h3>Hent ut gjenstandene (F5)</h3>
            <p>Vi starter nederst til høyre og følger K. Hvis K[i, j] ≠ K[i − 1, j], er gjenstand i med, og vi går videre til kapasitet j − wᵢ.</p>
            <SimKnapsackTrace />
            <h3>Kjøretid (F9)</h3>
            <p>Tabellen har n · (W + 1) celler, så kjøretiden er Θ(nW). Det er polynomisk i W, men W er ett tall som bare trenger lg W bit. Derfor er det ikke polynomisk i størrelsen på inputen.</p>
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
                <tr><td><b>Stavkapping</b></td><td>{rt("$\\Theta(n^2)$")}</td><td>{rt("$r[j] = \\max_i(p_i + r[j - i])$")}</td></tr>
                <tr><td><b>LCS-LENGTH</b></td><td>{rt("$\\Theta(mn)$")}</td><td>{rt("$c[i, j]$: prefiks av X og Y")}</td></tr>
                <tr><td><b>0-1 ryggsekk</b></td><td>{rt("$\\Theta(nW)$")}</td><td>{rt("$K[i, j]$: de $i$ første gjenstandene og kapasitet $j$")}</td></tr>
              </tbody>
            </table>
            <div className="small muted">{rt("$\\Theta(nW)$ er pseudopolynomisk. Ryggsekkproblemet er NP-hardt.")}</div>
            <h3>Fremgangsmåten</h3>
            <ol className="plain">
              <li>{rt("Karakteriser strukturen i en optimal løsning.")}</li>
              <li>{rt("Definer rekurrensen med delinstansene.")}</li>
              <li>{rt("Beregn verdien, bottom-up eller memoisert.")}</li>
              <li>{rt("Konstruer en optimal løsning fra det du har lagret.")}</li>
              <li>{rt("Regn ut kjøretiden: antall celler ganger arbeid per celle.")}</li>
            </ol>
            <h3>Feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>{rt("Lengste enkle vei har ikke optimal delstruktur, så DP-oppskriften gjelder ikke for den.")}</div>
              <div>{rt("LCS handler om delsekvenser, ikke delstrenger.")}</div>
              <div>{rt("Splitt og hersk har ingen overlappende delinstanser, så memoisering gir ingen gevinst.")}</div>
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_6 = LECTURE6;
