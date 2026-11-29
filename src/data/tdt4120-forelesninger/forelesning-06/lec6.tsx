// @ts-nocheck
// Forelesning 6: Dynamisk programmering (ordinært eksamenspensum). Omarbeidet etter standarden i
// docs/tdt4120-pedagogisk-standard.md. Pensumkontroll: docs/tdt4120-pensumkontroll-forelesning-6.md.
// Pensum: innledningen til del IV, kap. 14.1 og 14.3–14.4, appendiks E (0-1 ryggsekk).
// Læringsmål F1–F9 og Z1–Z10 (pensumheftet s. 8). Algoritmeintroduksjonen står på temasiden, før simuleringen.
import { ExamSection, rt } from "../shared/felles-komponenter";
import { lt6 } from "./lec6-farger";
import { BitsFig } from "./lec6-figurer";
import { TrappFire, DelGraf, RekursjonOgLager, BottomUpRegning, KortesteVei } from "./lec6-intro";
import { SimRodRecursion, SimRodBottomUp } from "./lec6-rod";
import { SimLCSLength } from "./lec6-lcs";
import { SimKnapsackFill } from "./lec6-ryggsekk";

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
      id: 1, title: "Hva er dynamisk programmering?", C: function T6t1() {
        return (
          <div>
            <p><b>Dynamisk programmering</b> er å løse de mindre delproblemene først, lagre svarene, og bruke dem igjen. Vi forklarer det med en trapp: hvor mange måter kan vi gå opp n trinn på, med steg på 1 eller 2 trinn?</p>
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
            <h3>Optimal delstruktur (F6)</h3>
            <p>Den korteste veien fra 1 til 4 bruker den korteste veien fra 1 til 2, og den korteste veien fra 2 til 4. Det er <b>optimal delstruktur</b>. Eksemplet er fra pensum (lysark 25–29).</p>
            <KortesteVei />
            <h3>Kjenne igjen DP på eksamen</h3>
            <p>Ja på tre spørsmål: kan problemet deles i mindre av samme type? Kan svaret skrives med svarene for de mindre? Dukker de samme mindre problemene opp flere ganger? Ord som «antall måter», «størst» eller «minst» er vanlige tegn.</p>
            <ExamSection ids={["e17a-4", "e17d-1b", "e21a-4"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Rekursjon og memoisering (stavkapping)", C: function T6t2() {
        return (
          <div>
            <h3>Stavkapping</h3>
            <p>En stav på 4 cm kan kuttes i biter. Hver lengde har en pris, som vist øverst. Vi vil ha størst mulig totalpris. Første bit kan være 1, 2, 3 eller 4 cm, og resten er en kortere stav: samme problem, mindre.</p>
            <p>Simuleringen viser begge varianter. Bytt mellom «uten lagring» og «med lagring». Samme tall og samme kode.</p>
            <SimRodRecursion />
            <p>Uten lagring kalles samme lengde flere ganger. Med lagring regnes hvert svar ut én gang, og resten slås opp i cachen. Fire utregninger og tre oppslag gir samme pris, 10.</p>
            <ExamSection ids={["e23a-15", "e23a-16"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Bottom-up: verdien", C: function T6t3() {
        return (
          <div>
            <p>Bottom-up fyller tabellen r fra venstre. <b>r[j]</b> er beste pris for j cm. Hver celle bruker bare celler til venstre, og de er ferdige.</p>
            <SimRodBottomUp />
            <p>r[4] = 10 kommer fra kandidaten i = 2: p[2] + r[2] = 5 + 5. Tabellen gir verdien, men ikke bitene. Det er tema 4.</p>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(n^2)$. Den indre løkken går $j$ ganger for hver $j$.")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Løsningen: hent ut bitene", C: function T6t4() {
        return (
          <div>
            <p>Tabellen r gir prisen, men ikke bitene. Derfor lagrer vi også <b>s[j]</b>: første bit i beste kutt av j cm.</p>
            <p>Utskriften er de siste stegene i simuleringen i tema 3. Vi starter med 4 cm, og følger s: s[4] = 2, så tar vi av 2 cm og er igjen med 2 cm. Så er s[2] = 2, og da er vi ferdige. Bitene er 2 cm og 2 cm, til sammen 10 kr.</p>
            <ExamSection ids={["e26a-10", "e25a-12"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "LCS: lengste felles delsekvens", C: function T6t5() {
        return (
          <div>
            <p>En <b>delsekvens</b> er tegn fra en tekst i samme rekkefølge, men ikke nødvendigvis etter hverandre. Vi vil finne den lengste som finnes i begge tekstene. Eksemplet: X = ABCB og Y = BDCB.</p>
            <p>c(i, j) er lengden på LCS av de første i tegnene i X og de første j tegnene i Y. Er de siste tegnene like, legger vi til ett. Ellers tar vi det beste av å droppe ett av dem.</p>
            <SimLCSLength />
            <h3>Hent ut løsningen (F5)</h3>
            <p>Vi starter nederst til høyre og følger pilene. ↖ betyr at tegnet er med. ↑ og ← betyr at vi dropper et tegn.</p>
            <ExamSection ids={["e25d-5", "e24d-20"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "0-1 ryggsekk", C: function T6t6() {
        return (
          <div>
            <p>Tre gjenstander har vekt og verdi. Ryggsekken tåler 5. Hver gjenstand tas én gang, eller ikke. Hva er størst verdi?</p>
            <p>K(i, j) er beste verdi med de i første gjenstandene og kapasitet j. Hvis gjenstand i er for tung, er K(i, j) = K(i−1, j). Ellers velger vi det beste av å la den ligge og å ta den.</p>
            <SimKnapsackFill />
            <h3>Hent ut gjenstandene (F5)</h3>
            <p>Gjenstand i er med hvis K(i, j) ≠ K(i−1, j). Da går vi videre med kapasiteten j − wᵢ.</p>
            <h3>Kjøretid (F9)</h3>
            <p>Hvis W er skrevet i entallssystem, er input-størrelsen Ω(W), og da er Θ(nW) polynomisk. Med binære tall er det ikke polynomisk. Det er poenget.</p>
            <p>Tabellen har n · (W + 1) celler, så kjøretiden er Θ(nW). Det er polynomisk i W, men W er ett tall som bare trenger lg W bit. Derfor er det ikke polynomisk i størrelsen på inputen.</p>
            <BitsFig />
            <ExamSection ids={["e22d-19", "e23d-9", "e18d-8", "e24a-9"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Andre DP-problemer", C: function T6t7() {
        return (
          <div>
            <p>De samme trinnene brukes på nye problemer. Prøv først selv, og les svaret etterpå.</p>
            <p><b>Tre mønstre:</b> Ved segmentering (ord i en tekst) er delproblemet et suffiks, og vi prøver alle ord som kan stå først. Ved ring (boder) tar vi med første bod eller ikke, og løser resten som en kjede. Ved splitting har delproblemet to indekser, et intervall [i, j], og vi prøver alle splittpunkter k og tar det beste.</p>
            <ExamSection ids={["e23a-19", "e25d-19", "e26a-18", "e25a-12"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Øving 6", C: function T6t8() {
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
      id: 9, title: "Eksamensrepetisjon", C: function T6t9() {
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
