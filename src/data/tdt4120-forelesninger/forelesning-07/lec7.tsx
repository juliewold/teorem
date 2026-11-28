// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { SimFraksjonell } from "./lec7-simuleringer";
import { SimActivitySelector, SimHuffman } from "./lec7-slide-sim";
import { SimDecode } from "./lec7-decode";

// ---------- Forelesning 7: Grådige algoritmer ----------
// Pensum: kap. 15 (innledning og 15.1–15.3). Læringsmål G1–G4 og Z1–Z10.
// Pseudokodene er gjengitt som på lysarkene (forelesn07_kort): Greedy-Activity-Selector (trykt 138–145),
// Huffman (trykt 214–224) og Decode-PFC (trykt 149–157). Stabil matching (Gale–Shapley) er på lysarkene,
// men ikke i F7-pensum, og er utelatt.

export const LECTURE7 = {
  no: "7", title: "Grådige algoritmer", themes: [
    {
      id: 1, title: "Grådighet: hva er det?", C: function T7t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Bruke grådig valg på aktivitetsutvelgelse og det kontinuerlige ryggsekkproblemet (G3). Lage en Huffman-kode (G4).")}</div><div><b>Må forstå:</b> {rt("Grådighetsegenskapen og optimal delstruktur, og hvorfor grådig kan feile (G1–G2).")}</div></div>
            <div className="rule"><b>Grådig:</b> ta det valget som ser best ut akkurat nå, og gå videre med en mindre instans av samme problem. Vi ser ikke tilbake.</div>
            <p>{rt("En instans er én konkret inngang til problemet, for eksempel de elleve aktivitetene med start- og sluttid i eksemplet under. Vi bruker grådige algoritmer fordi de er enkle og raske: ett valg per steg, ofte etter én sortering. Utfordringen er å vise at valget er trygt.")}</p>
            <h3>Grådig eller dynamisk programmering?</h3>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th></th><th><span style={{ color: "#2563eb" }}>Grådig</span></th><th><span style={{ color: "#7c3aed" }}>Dynamisk programmering</span></th></tr></thead>
              <tbody>
                <tr><td><b>Valg</b></td><td>{rt("Ett valg, tatt med én gang")}</td><td>{rt("Prøv alle valg, og velg det beste")}</td></tr>
                <tr><td><b>Delinstanser</b></td><td>{rt("Løs én mindre instans")}</td><td>{rt("Løs alle delinstansene")}</td></tr>
                <tr><td><b>Tabell</b></td><td>{rt("Ingen")}</td><td>{rt("Ja, svarene lagres")}</td></tr>
                <tr><td><b>Når er den riktig?</b></td><td>{rt("Når grådighetsegenskapen og optimal delstruktur holder")}</td><td>{rt("Når delstrukturen er optimal")}</td></tr>
              </tbody>
            </table></div>
            <h3>Designmetoden: tre steg</h3>
            <ol className="plain">
              <li>{rt("Formuler problemet slik at vi tar ett valg, og ett delproblem gjenstår.")}</li>
              <li>{rt("Vis at det alltid finnes en optimal løsning som tar det grådige valget (grådighetsegenskapen).")}</li>
              <li>{rt("Vis at en optimal løsning for det gjenværende delproblemet, sammen med det grådige valget, er en optimal løsning for hele problemet (optimal delstruktur).")}</li>
            </ol>
            <ul className="plain">
              <li><b>Grådighetsegenskapen:</b> det finnes en optimal løsning som starter med det grådige valget.</li>
              <li><b>Optimal delstruktur:</b> resten av en optimal løsning er en optimal løsning for den mindre delinstansen.</li>
            </ul>
            <div className="warn"><b>Snubletråd:</b> grådighetsegenskapen alene gir ikke optimalitet. Vi må også ha optimal delstruktur, og gjenta det grådige valget på den mindre delinstansen.</div>
            <h3>To måter å begrunne et grådig valg</h3>
            <ul className="plain">
              <li><b>Bytteargument</b> (vekslingsargument, lysark 62–67): ta en optimal løsning, og bytt inn det grådige valget uten å gjøre den dårligere.</li>
              <li><b>Forsprang:</b> bygg den grådige og en annen løsning samtidig. Vis at den grådige aldri faller bak.</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> grådighetsegenskap + optimal delstruktur = den grådige algoritmen er optimal.</div>
            <ExamSection ids={["o7-4", "o7-2"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Eksempel: ryggsekk", C: function T7t2() {
        return (
          <div>
            <div className="rule"><b>Fraksjonell ryggsekk:</b> vi kan ta en brøkdel av en gjenstand. <b>0-1:</b> vi kan bare ta en hel gjenstand, eller ingen.</div>
            <h3>Inngang og utgang</h3>
            <ul className="plain">
              <li>{rt("Inngang: verdier $v_1 … v_n$, vekter $w_1 … w_n$ og kapasitet $W$.")}</li>
              <li>{rt("Utgang: en fraksjon $0 \\le x_i \\le 1$ for hver gjenstand, slik at $\\sum w_i x_i \\le W$ og $\\sum v_i x_i$ er størst mulig.")}</li>
            </ul>
            <h3>Grådig valg: best verdi per kilo først</h3>
            <p>{rt("Vi tar først den gjenstanden med høyest kilopris $v_i / w_i$. Sekken fylles til den er full, og den siste gjenstanden tas med en brøkdel. Kilopris er rett valg, fordi en gjenstand med lavere kilopris kan byttes mot litt mer av den med høyere kilopris, og verdien går opp. Lysarkene (45–60) bruker et glass som skal fylles med den dyreste drinken: først det dyreste, og resten av glasset fylles på samme måte.")}</p>
            <SimFraksjonell />
            <h3>Lite eksempel: tre gjenstander og W = 50</h3>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Gjenstand</th><th>Vekt</th><th>Verdi</th><th>Verdi per kilo</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>10</td><td>60</td><td>6</td></tr>
                <tr><td>2</td><td>20</td><td>100</td><td>5</td></tr>
                <tr><td>3</td><td>30</td><td>120</td><td>4</td></tr>
              </tbody>
            </table></div>
            <ul className="plain">
              <li>{rt("Fraksjonell: ta gjenstand 1 og 2 hele, vekt $30$, verdi $160$. Det er $20$ kg igjen, og $\\frac{20}{30} \\cdot 120 = 80$. Totalt $240$.")}</li>
              <li>{rt("0-1: gjenstand 2 og 3 veier $50$ og gir $100 + 120 = 220$. Den grådige regelen gir $160$ her, så den feiler.")}</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> {rt("kan vi dele gjenstander, er grådig etter kilopris optimal. Kan vi ikke dele, er den ikke det. 0-1 løses med dynamisk programmering i $\\Theta(nW)$, som i forelesning 6.")}</div>
            <h3>Korrekthet: bytteargument</h3>
            <p>{rt("La $A$ være en optimal løsning der gjenstand 1 (høyest kilopris) ikke er tatt fullt ut. Da finnes det en gjenstand $j$ med lavere kilopris som er med i $A$. Bytt $\\delta$ kilo av $j$ mot $\\delta$ kilo av gjenstand 1. Vekten er den samme, og verdien går ikke ned, fordi kiloprisen til gjenstand 1 er minst like høy. Altså finnes det en optimal løsning som tar gjenstand 1 fullt ut. Resten er en mindre instans av samme type.")}</p>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="fraksjonell ryggsekk" code={[["1", "sorter etter v[i] / w[i], synkende"], ["2", "rest = W"], ["3", "for hver gjenstand i sortert rekkefølge"], ["4", "  ta med min(w[i], rest) av gjenstand i"], ["5", "  rest = rest − min(w[i], rest)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "sorter etter kilopris", counts: ["$\\Theta(n \\lg n)$"], why: "sortering" }, { line: "2", code: "rest = W", counts: ["1"], why: "konstant" }, { line: "3", code: "for hver gjenstand", counts: ["$n$"], why: "én runde per gjenstand" }, { line: "4", code: "ta med så mye vi får plass til", counts: ["$n$"], why: "konstant arbeid" }, { line: "5", code: "rest = rest − …", counts: ["$n$"], why: "konstant arbeid" }]} sums={["[[blue:$\\Theta(n \\lg n)$]] + [[purple:$1$]] + [[teal:$n$]] + [[orange:$n$]] + [[pink:$n$]] = [[green:$\\Theta(n \\lg n)$]]"]} result="$\\Theta(n \\lg n)$. Sorteringen er det dyreste steget. Selve grådigheten koster $\\Theta(n)$." />
            <ExamSection ids={["e26a-9"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Eksempel: aktivitetsutvelgelse", C: function T7t3() {
        return (
          <div>
            <div className="rule"><b>Grådig valg:</b> velg den aktiviteten som slutter tidligst og som ikke overlapper de valgte. Hopp over alle som starter før siste valgte er ferdig, og gjenta.</div>
            <p>{rt("Input: starttider $s_1 \\dots s_n$ og sluttider $f_1 \\le f_2 \\le \\dots \\le f_n$, sortert etter sluttid. Output: en så stor mengde $A$ som mulig av aktiviteter som ikke overlapper.")}</p>
            <SimActivitySelector />
            <h3>Rekursiv versjon: Rec-Act-Sel</h3>
            <p>{rt("Lysarkene (trykt 90–99) viser først en rekursiv versjon. Den velger den første lovlige aktiviteten etter $a_k$, og løser resten rekursivt. Den iterative versjonen over er en omskriving av denne. Begge gir samme svar.")}</p>
            <PseudoBlock title="Rec-Act-Sel(s, f, k, n)" lines={["m = k + 1", "while m ≤ n and s[m] < f[k]", "  m = m + 1", "if m ≤ n", "  S = Rec-Act-Sel(s, f, m, n)", "  return {a_m} ∪ S", "else return ∅"]} />
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Kall</th><th>Sjekker (s[m] &lt; f[k])</th><th>Velger</th></tr></thead>
              <tbody>
                <tr><td>k = 0 (a0 med f = 0)</td><td>{rt("a1: $1 < 0$? nei")}</td><td>{rt("$a_1$")}</td></tr>
                <tr><td>k = 1 ($f = 4$)</td><td>{rt("a2: $3 < 4$? ja. a3: $0 < 4$? ja. a4: $5 < 4$? nei")}</td><td>{rt("$a_4$")}</td></tr>
                <tr><td>k = 4 ($f = 7$)</td><td>{rt("a5: $3<7$, a6: $5<7$, a7: $6<7$ ja. a8: $8<7$? nei")}</td><td>{rt("$a_8$")}</td></tr>
                <tr><td>k = 8 ($f = 11$)</td><td>{rt("a9: $8<11$, a10: $2<11$ ja. a11: $12<11$? nei")}</td><td>{rt("$a_{11}$")}</td></tr>
                <tr><td>k = 11</td><td>{rt("$m = 12 > n$, så else")}</td><td>{rt("$\\emptyset$")}</td></tr>
              </tbody>
            </table></div>
            <div className="rule">{rt("Resultatet er $\\{a_1, a_4, a_8, a_{11}\\}$, samme som den iterative versjonen. Vi kaller med $k = 0$ og en fiktiv $a_0$ med $f[0] = 0$. Det er CLRS-konvensjonen, og den står ikke på lysarkene.")}</div>
            <h3>Hvorfor sluttid, og ikke varighet?</h3>
            <p>Den som slutter tidligst, etterlater mest tid til de andre. En kort aktivitet midt i tidslinjen kan blokkere to andre. Regelen «ta den kortest» feiler derfor (se tema 5).</p>
            <h3>Korrekthet: grådighetsegenskapen</h3>
            <p>{rt("La $a_1$ være aktiviteten som slutter tidligst. Ta en optimal løsning $A$. Hvis $a_1 \\notin A$, bytt den første aktiviteten i $A$ med $a_1$. Den første aktiviteten $b$ i $A$ slutter ikke tidligere enn $a_1$, så alle de andre i $A$ starter etter $f_b \\ge f_1$ og overlapper ikke $a_1$. Antallet forblir det samme. Altså finnes det en optimal løsning som tar $a_1$.")}</p>
            <h3>Korrekthet: optimal delstruktur</h3>
            <p>{rt("Når $a_1$ er valgt, står igjen de aktivitetene som starter etter $f_1$. Dette er en mindre instans. En optimal løsning for den, pluss $a_1$, er optimal for hele problemet. Altså kan vi løse resten grådig.")}</p>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="aktivitetsutvelgelse" code={[["1", "A = {a1}"], ["2", "k = 1"], ["3", "for m = 2 to n"], ["4", "  if s[m] ≥ f[k]"], ["5", "    A = A ∪ {a_m}"], ["6", "    k = m"], ["7", "return A"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green", "7": "blue" }} rows={[{ line: "1", code: "A = {a1}", counts: ["1"], why: "konstant" }, { line: "2", code: "k = 1", counts: ["1"], why: "konstant" }, { line: "3", code: "for m = 2 to n", counts: ["$n - 1$"], why: "én runde per aktivitet" }, { line: "4", code: "if s[m] ≥ f[k]", counts: ["$n - 1$"], why: "én sjekk per runde" }, { line: "5", code: "A = A ∪ {a_m}", counts: ["$\\le n - 1$"], why: "høyst én gang per aktivitet" }, { line: "6", code: "k = m", counts: ["$\\le n - 1$"], why: "følger linje 5" }, { line: "7", code: "return A", counts: ["1"], why: "konstant" }]} sums={["[[teal:$n - 1$]] + [[orange:$n - 1$]] + [[pink:$\\le n - 1$]] + [[green:$\\le n - 1$]] = [[green:$\\Theta(n)$]] gitt sortering"]} result="$\\Theta(n)$ når aktivitetene er sortert, og $\\Theta(n \\lg n)$ med sorteringen. Forutsetning: input er sortert etter sluttid." />
            <ExamSection ids={["e23d-11", "o7-5"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Eksempel: Huffman", C: function T7t4() {
        return (
          <div>
            <div className="rule"><b>Prefiksfri kode:</b> ingen kode er begynnelsen på en annen kode. Da kan vi dekode uten skilletegn. I treet: venstre kant gir 0, høyre kant gir 1, og tegnene står i bladene.</div>
            <h3>Hvorfor lengden varierer</h3>
            <p>{rt("Input: frekvensene $c.\\text{freq}$ for hvert tegn $c$. Output: binær koding som minimerer forventet kodelengde $\\sum_c c.\\text{freq} \\cdot \\text{length}(\\text{code}(c))$. Vanlige tegn får korte koder, og sjeldne tegn får lange koder.")}</p>
            <h3>Dekoding</h3>
            <SimDecode />
            <h3>Datastrukturene</h3>
            <p>{rt("Treet lagres med noder som har frekvens og pekere til venstre og høyre barn. Løvnodene er tegnene. $Q$ er en min-haug (prioritetskø), slik at $\\text{Extract-Min}$ og $\\text{Insert}$ tar $\\Theta(\\lg n)$.")}</p>
            <h3>Bygg treet</h3>
            <SimHuffman />
            <h3>Slik finner du kodene</h3>
            <div className="rule"><b>Regel:</b> {rt("gå fra roten ned til bladet. Venstre kant gir 0, høyre kant gir 1. Koden er bitene du passerer, i rekkefølge.")}</div>
            <ul className="plain">
              <li>{rt("$F$: venstre barn av roten, altså kode $0$. $C$: høyre, venstre, venstre, altså $100$.")}</li>
              <li>{rt("$A$: $1$, $1$, $0$, $0$, altså $1100$. $E$: $1$, $1$, $1$, altså $111$.")}</li>
            </ul>
            <h3>Regn ut antall bit</h3>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Tegn</th><th>Frekvens</th><th>Kode</th><th>Kodelengde</th><th>Bit totalt</th></tr></thead>
              <tbody>
                <tr><td>A</td><td>5</td><td>1100</td><td>4</td><td>{rt("$5 \\cdot 4 = 20$")}</td></tr>
                <tr><td>B</td><td>9</td><td>1101</td><td>4</td><td>{rt("$9 \\cdot 4 = 36$")}</td></tr>
                <tr><td>C</td><td>12</td><td>100</td><td>3</td><td>{rt("$12 \\cdot 3 = 36$")}</td></tr>
                <tr><td>D</td><td>13</td><td>101</td><td>3</td><td>{rt("$13 \\cdot 3 = 39$")}</td></tr>
                <tr><td>E</td><td>16</td><td>111</td><td>3</td><td>{rt("$16 \\cdot 3 = 48$")}</td></tr>
                <tr><td>F</td><td>35</td><td>0</td><td>1</td><td>{rt("$35 \\cdot 1 = 35$")}</td></tr>
              </tbody>
            </table></div>
            <div className="math">{rt("$20 + 36 + 36 + 39 + 48 + 35 = 214$ bit")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("kodelengden til et tegn er dybden i treet. Antall bit er $\\sum (\\text{frekvens} \\cdot \\text{kodelengde})$, summert over alle tegn.")}</div>
            <h3>Korrekthet (lysark 269–281)</h3>
            <ul className="plain">
              <li><b>Grådighetsegenskapen:</b> {rt("det finnes en optimal kode der de to sjeldneste tegnene $X$ og $Y$ står som søsken nederst. Hvis ikke, bytt dem med to tegn som står dypest. Kostnaden endrer seg med $(d_1 - d_3)(X.f - A.f)$ for hvert bytte, og den blir ikke større. Den vanligste havner altså høyest.")}</li>
              <li><b>Optimal delstruktur:</b> {rt("behandle $X$ og $Y$ som ett tegn med frekvens $X.f + Y.f$. Løs det mindre problemet optimalt, og del opp igjen. Kostnaden for hele treet er da kostnaden for det mindre treet pluss $X.f + Y.f$, fordi $X$ og $Y$ blir ett nivå dypere.")}</li>
              <li><b>Merk:</b> {rt("med bare ett tegn blir koden tom. Lengden må derfor lagres separat (lysark 281).")}</li>
            </ul>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="Huffman" code={[["1", "n = |C|"], ["2", "Q = C"], ["3", "for i = 1 to n − 1"], ["4", "  z = ny node"], ["5", "  x = Extract-Min(Q)"], ["6", "  y = Extract-Min(Q)"], ["7", "  z.left, z.right = x, y"], ["8", "  z.freq = x.freq + y.freq"], ["9", "  Insert(Q, z)"], ["10", "return Extract-Min(Q)"]]} cols={["Antall ganger", "Kostnad hver"]} lineColors={{ "2": "blue", "3": "purple", "4": "teal", "5": "orange", "6": "pink", "7": "green", "8": "green", "9": "orange", "10": "blue" }} rows={[{ line: "2", code: "Q = C (bygg heap)", counts: ["1", "$\\Theta(n)$"], why: "heapen bygges én gang" }, { line: "3", code: "for i = 1 to n − 1", counts: ["$n - 1$", "—"], why: "én runde per sammenslåing" }, { line: "4", code: "z = ny node", counts: ["$n - 1$", "konstant"], why: "én ny node per runde" }, { line: "5", code: "Extract-Min(Q)", counts: ["$n - 1$", "$\\Theta(\\lg n)$"], why: "heap-uttak" }, { line: "6", code: "Extract-Min(Q)", counts: ["$n - 1$", "$\\Theta(\\lg n)$"], why: "heap-uttak" }, { line: "9", code: "Insert(Q, z)", counts: ["$n - 1$", "$\\Theta(\\lg n)$"], why: "heap-innsetting" }]} sums={["[[blue:$\\Theta(n)$]] + [[purple:$(n - 1)$]] · ([[orange:$\\Theta(\\lg n)$]] + [[pink:$\\Theta(\\lg n)$]] + [[green:$\\Theta(\\lg n)$]]) = [[green:$\\Theta(n \\lg n)$]]"]} result="$\\Theta(n \\lg n)$. Hver runde bruker $\\Theta(\\lg n)$ på $Q$, og det er $n - 1$ runder." />
            <ExamSection ids={["e23d-4", "o7-13", "o7-14"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Når grådighet feiler", C: function T7t5() {
        return (
          <div>
            <div className="rule"><b>Motseksempel:</b> ett eksempel der regelen gir feil svar. Ett motseksempel er nok til å avvise regelen.</div>
            <h3>Velg kortest aktivitet først</h3>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Aktivitet</th><th>Start</th><th>Slutt</th><th>Lengde</th></tr></thead>
              <tbody>
                <tr><td>L</td><td>0</td><td>5</td><td>5</td></tr>
                <tr><td>M</td><td>4</td><td>8</td><td>4</td></tr>
                <tr><td>R</td><td>7</td><td>12</td><td>5</td></tr>
              </tbody>
            </table></div>
            <ul className="plain">
              <li>{rt("Velg kortest først: M (lengde 4). Da overlapper både L og R, så vi får bare $1$.")}</li>
              <li>{rt("Optimalt: L og R er ikke overlappende, så vi får $2$.")}</li>
            </ul>
            <p>{rt("Øving 7, oppgave 9 (vasking av hotellrom) er et eksempel: en regel som virker rimelig kan være feil.")}</p>
            <h3>Slik tester du en grådig regel</h3>
            <ol className="plain">
              <li><b>Finn et lokalt valg som kan være trygt.</b> For eksempel tidligste sluttid, eller best verdi per kilo.</li>
              <li><b>Test regelen på små eksempler.</b> Hvis den feiler, har du et motseksempel.</li>
              <li><b>Begrunn med bytteargument eller forsprang.</b> Bare da kan du si at regelen er korrekt.</li>
            </ol>
            <div className="rule"><b>Huskeregel:</b> en grådig regel er bare korrekt hvis du kan vise at det første valget kan byttes inn i en optimal løsning. Ett motseksempel avslører feil regler.</div>
            <ExamSection ids={["o7-9"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Flere grådige problemer", C: function T7t6() {
        return (
          <div>
            <div className="rule"><b>Hva er nytt her:</b> {rt("den grådige sjekken er bare en test. Vi kjører den mange ganger, og velger svaret med binærsøk.")}</div>
            <h3>Eksempel: antenner i en tunnel</h3>
            <p>{rt("Vi skal velge $k$ av $n$ punkter $x_1, \\dots, x_n$ (sortert), slik at den minste avstanden mellom to antenner er størst mulig.")}</p>
            <ol className="plain">
              <li>{rt("Gjett en avstand $d$. Kan vi velge $k$ punkter som alle er minst $d$ fra hverandre?")}</li>
              <li>{rt("Grådig test: ta første punkt, og deretter første punkt som er minst $d$ lenger fram. Gjenta. Å ta det første punktet er trygt, fordi det gir flest mulige punkter.")}</li>
              <li>{rt("Får vi minst $k$ punkter, er $d$ mulig. Binærsøk over $d$ i $1 \\dots m$ gir det største $d$ som fungerer.")}</li>
            </ol>
            <div className="rule"><b>Kjøretid:</b> {rt("binærsøk gjør $\\lg m$ tester, og hver test er $\\Theta(n)$. Totalt $\\Theta(n \\lg m)$.")}</div>
            <ExamSection ids={["e26a-19"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 7", C: function T7t7Oving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("Oppgavene er fra øving 7 og hører til forelesning 7. Du øver på grådig valg, aktivitetsutvelgelse, ryggsekk og Huffman. Løsningene følger lf-07.")}</div>
            <div className="rule"><b>Slik jobber du:</b> {rt("Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 7" ids={["o7-2", "o7-4", "o7-5", "o7-9", "o7-13", "o7-14"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", C: function T7t8() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Grådig valg</b><div className="small">{rt("Ta det beste lokale valget nå, og gå videre med én mindre instans.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Grådighetsegenskapen</b><div className="small">{rt("Det finnes en optimal løsning som starter med det grådige valget.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Optimal delstruktur</b><div className="small">{rt("Resten av en optimal løsning er optimal for delinstansen.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Bytteargument</b><div className="small">{rt("Bytt inn det grådige valget i en optimal løsning, uten å gjøre den dårligere.")}</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Prefiksfri kode</b><div className="small">{rt("Ingen kode er begynnelsen på en annen. Kodene er stier i et binærtre.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Problem</th><th>Grådig regel</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>Aktivitetsutvelgelse</b></td><td>{rt("Tidligst sluttid først")}</td><td>{rt("$\\Theta(n \\lg n)$ med sortering. $\\Theta(n)$ når aktivitetene er sortert")}</td></tr>
                <tr><td><b>Fraksjonell ryggsekk</b></td><td>{rt("Best verdi per kilo først")}</td><td>{rt("$\\Theta(n \\lg n)$")}</td></tr>
                <tr><td><b>Huffman</b></td><td>{rt("Slå sammen de to sjeldneste")}</td><td>{rt("$\\Theta(n \\lg n)$")}</td></tr>
                <tr><td><b>0-1 ryggsekk</b></td><td>{rt("Ikke grådig. Bruk DP")}</td><td>{rt("$\\Theta(nW)$")}</td></tr>
                <tr><td><b>Decode-PFC</b></td><td>{rt("Følg stien fra roten: 0 går til venstre, 1 til høyre. Skriv ut ved blad.")}</td><td>{rt("$\\Theta(n)$, der $n$ er antall bit")}</td></tr>
              </tbody>
            </table></div>
            <div className="rule"><b>Huskeregel:</b> {rt("grådighet er rask, men må bevises. Sjekk alltid med et lite motseksempel først.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_7 = LECTURE7;
