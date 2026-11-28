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
//
// Lesemål per tema: først «Må kunne» med hvorfor, så simuleringen og korte setninger.
// Korrekthetsbevis, kjøretidsutledninger og mellomsteg ligger i sammenleggbare bokser («Fordyp»).

// Sammenleggbar boks: innholdet er lukket til leseren åpner den.
function Fordyp({ tittel, children }) {
  return (
    <details className="fl-fold">
      <summary>{rt(tittel)}</summary>
      <div className="fl-fold-body">{children}</div>
    </details>
  );
}

// Hva du må kunne, og hvorfor. Den første linjen leser du alltid.
function Maa({ kunne, hvorfor }) {
  return (
    <div className="rule">
      <b>Må kunne:</b> {rt(kunne)}
      <div className="muted" style={{ fontSize: 14, marginTop: 2 }}><b>Hvorfor:</b> {rt(hvorfor)}</div>
    </div>
  );
}

export const LECTURE7 = {
  no: "7", title: "Grådige algoritmer", themes: [
    {
      id: 1, title: "Grådighet: hva er det?", C: function T7t1() {
        return (
          <div>
            <Maa kunne="forklare hva grådig betyr, og de tre stegene i designmetoden (G1). Skille grådighetsegenskapen fra optimal delstruktur (G2)." hvorfor="på eksamen må du begrunne at en grådig regel er riktig, og ikke bare bruke den." />
            <div className="rule"><b>Grådig:</b> ta det valget som ser best ut akkurat nå, og løs en mindre instans av samme problem. Vi ser aldri tilbake.</div>
            <h3>Designmetoden: tre steg</h3>
            <ol className="plain">
              <li>Formuler problemet slik at vi tar ett valg, og ett delproblem gjenstår.</li>
              <li><b>Grådighetsegenskapen:</b> det finnes en optimal løsning som tar det grådige valget.</li>
              <li><b>Optimal delstruktur:</b> resten av en optimal løsning er optimal for delproblemet.</li>
            </ol>
            <div className="warn"><b>Snubletråd:</b> grådighetsegenskapen alene gir ikke optimalitet. Du trenger også optimal delstruktur.</div>
            <Fordyp tittel="Grådig eller dynamisk programmering?">
              <div style={{ overflowX: "auto" }}><table className="tab">
                <thead><tr><th></th><th><span style={{ color: "#2563eb" }}>Grådig</span></th><th><span style={{ color: "#7c3aed" }}>Dynamisk programmering</span></th></tr></thead>
                <tbody>
                  <tr><td><b>Valg</b></td><td>{rt("Ett valg, tatt med én gang")}</td><td>{rt("Prøv alle valg, og velg det beste")}</td></tr>
                  <tr><td><b>Delinstanser</b></td><td>{rt("Løs én mindre instans")}</td><td>{rt("Løs alle delinstansene")}</td></tr>
                  <tr><td><b>Tabell</b></td><td>{rt("Ingen")}</td><td>{rt("Ja, svarene lagres")}</td></tr>
                </tbody>
              </table></div>
            </Fordyp>
            <Fordyp tittel="To måter å begrunne et grådig valg">
              <ul className="plain">
                <li><b>Bytteargument</b> (lysark 62–67): ta en optimal løsning, og bytt inn det grådige valget uten å gjøre den dårligere.</li>
                <li><b>Forsprang:</b> bygg den grådige løsningen og en annen løsning samtidig. Vis at den grådige aldri faller bak.</li>
              </ul>
            </Fordyp>
            <ExamSection ids={["o7-4", "o7-2"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Eksempel: ryggsekk", C: function T7t2() {
        return (
          <div>
            <Maa kunne="gi den grådige regelen for fraksjonell ryggsekk, og forklare hvorfor den ikke virker for 0-1 (G3)." hvorfor="ryggsekken er G3-eksempelet, og kontrasten viser når grådighet holder." />
            <ul className="plain">
              <li><b>Inn:</b> verdier $v_i$, vekter $w_i$ og kapasitet $W$.</li>
              <li><b>Ut:</b> brøk $0 \le x_i \le 1$ per gjenstand, med $\sum w_i x_i \le W$ og $\sum v_i x_i$ størst mulig.</li>
            </ul>
            <div className="rule"><b>Grådig valg:</b> {rt("ta først gjenstanden med høyest verdi per kilo, $v_i / w_i$. Den siste tas som brøkdel.")}</div>
            <SimFraksjonell />
            <div className="rule"><b>Huskeregel:</b> {rt("kan vi dele gjenstander, er grådig etter kilopris optimal. Kan vi ikke dele, er den ikke det. 0-1 løses med dynamisk programmering i $\\Theta(nW)$.")}</div>
            <Fordyp tittel="Eksempel: tre gjenstander og W = 50">
              <div style={{ overflowX: "auto" }}><table className="tab">
                <thead><tr><th>Gjenstand</th><th>Vekt</th><th>Verdi</th><th>Verdi per kilo</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>10</td><td>60</td><td>6</td></tr>
                  <tr><td>2</td><td>20</td><td>100</td><td>5</td></tr>
                  <tr><td>3</td><td>30</td><td>120</td><td>4</td></tr>
                </tbody>
              </table></div>
              <ul className="plain">
                <li>{rt("Fraksjonell: gjenstand 1 og 2 hele, vekt $30$, verdi $160$. Det er $20$ kg igjen, og $\\frac{20}{30} \\cdot 120 = 80$. Totalt $240$.")}</li>
                <li>{rt("0-1: gjenstand 2 og 3 veier $50$ og gir $100 + 120 = 220$. Den grådige regelen gir $160$ her, så den feiler.")}</li>
              </ul>
            </Fordyp>
            <Fordyp tittel="Korrekthet: bytteargument">
              <p>{rt("La $A$ være en optimal løsning der gjenstand 1 (høyest kilopris) ikke er tatt fullt ut. Da finnes det en gjenstand $j$ med lavere kilopris som er med i $A$. Bytt $\\delta$ kilo av $j$ mot $\\delta$ kilo av gjenstand 1. Vekten er den samme, og verdien går ikke ned, fordi kiloprisen til gjenstand 1 er minst like høy. Altså finnes det en optimal løsning som tar gjenstand 1 fullt ut. Resten er en mindre instans av samme type.")}</p>
            </Fordyp>
            <p><b>Kjøretid:</b> {rt("$\\Theta(n \\lg n)$. Sorteringen er det dyreste steget, og grådigheten selv koster $\\Theta(n)$.")}</p>
            <Fordyp tittel="Slik finner du kjøretiden">
              <RuntimeDerivation title="fraksjonell ryggsekk" code={[["1", "sorter etter v[i] / w[i], synkende"], ["2", "rest = W"], ["3", "for hver gjenstand i sortert rekkefølge"], ["4", "  ta med min(w[i], rest) av gjenstand i"], ["5", "  rest = rest − min(w[i], rest)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "sorter etter kilopris", counts: ["$\\Theta(n \\lg n)$"], why: "sortering" }, { line: "2", code: "rest = W", counts: ["1"], why: "konstant" }, { line: "3", code: "for hver gjenstand", counts: ["$n$"], why: "én runde per gjenstand" }, { line: "4", code: "ta med så mye vi får plass til", counts: ["$n$"], why: "konstant arbeid" }, { line: "5", code: "rest = rest − …", counts: ["$n$"], why: "konstant arbeid" }]} sums={["[[blue:$\\Theta(n \\lg n)$]] + [[purple:$1$]] + [[teal:$n$]] + [[orange:$n$]] + [[pink:$n$]] = [[green:$\\Theta(n \\lg n)$]]"]} result="$\\Theta(n \\lg n)$." />
            </Fordyp>
            <ExamSection ids={["e26a-9"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Eksempel: aktivitetsutvelgelse", C: function T7t3() {
        return (
          <div>
            <Maa kunne="velge aktiviteten som slutter tidligst og ikke overlapper, og utføre algoritmen på et eksempel (G3). Kjøretiden, og at input må være sortert etter sluttid." hvorfor="dette er G3-eksempelet, og det viser hvordan en god grådig regel ser ut." />
            <div className="rule"><b>Grådig valg:</b> velg aktiviteten som slutter tidligst, og som ikke overlapper de valgte. Hopp over alle som starter før den er ferdig.</div>
            <p>{rt("Input: starttider $s_i$ og sluttider $f_i$, sortert etter sluttid. Output: en størst mulig mengde ikke-overlappende aktiviteter.")}</p>
            <SimActivitySelector />
            <div className="rule"><b>Hvorfor sluttid, og ikke varighet?</b> Den som slutter tidligst etterlater mest tid til de andre. Regelen «ta den kortest» feiler (tema 5).</div>
            <Fordyp tittel="Rekursiv versjon: Rec-Act-Sel (lysark 90–99)">
              <p>{rt("Den velger den første lovlige aktiviteten etter $a_k$, og løser resten rekursivt. Den iterative versjonen over er en omskriving av denne.")}</p>
              <PseudoBlock title="Rec-Act-Sel(s, f, k, n)" lines={["m = k + 1", "while m ≤ n and s[m] < f[k]", "  m = m + 1", "if m ≤ n", "  S = Rec-Act-Sel(s, f, m, n)", "  return {a_m} ∪ S", "else return ∅"]} />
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
              <p>{rt("Resultatet er $\\{a_1, a_4, a_8, a_{11}\\}$, samme som den iterative versjonen. Vi kaller med $k = 0$ og en fiktiv $a_0$ med $f[0] = 0$ (CLRS-konvensjonen, ikke på lysarkene).")}</p>
            </Fordyp>
            <Fordyp tittel="Korrekthet: grådighetsegenskapen">
              <p>{rt("La $a_1$ være aktiviteten som slutter tidligst. Ta en optimal løsning $A$. Hvis $a_1 \\notin A$, bytt den første aktiviteten $b$ i $A$ med $a_1$. Siden $f_1 \\le f_b$, starter alle de andre i $A$ ved eller etter $f_b \\ge f_1$, og overlapper derfor ikke $a_1$. Antallet forblir det samme. Altså finnes det en optimal løsning som tar $a_1$.")}</p>
            </Fordyp>
            <Fordyp tittel="Korrekthet: optimal delstruktur">
              <p>{rt("Når $a_1$ er valgt, står igjen de aktivitetene som starter etter $f_1$. Dette er en mindre instans. En optimal løsning for den, pluss $a_1$, er optimal for hele problemet.")}</p>
            </Fordyp>
            <p><b>Kjøretid:</b> {rt("$\\Theta(n)$ når aktivitetene er sortert, og $\\Theta(n \\lg n)$ med sortering. Forutsetningen er at input er sortert etter sluttid.")}</p>
            <Fordyp tittel="Slik finner du kjøretiden">
              <RuntimeDerivation title="aktivitetsutvelgelse" code={[["1", "A = {a1}"], ["2", "k = 1"], ["3", "for m = 2 to n"], ["4", "  if s[m] ≥ f[k]"], ["5", "    A = A ∪ {a_m}"], ["6", "    k = m"], ["7", "return A"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green", "7": "blue" }} rows={[{ line: "1", code: "A = {a1}", counts: ["1"], why: "konstant" }, { line: "2", code: "k = 1", counts: ["1"], why: "konstant" }, { line: "3", code: "for m = 2 to n", counts: ["$n - 1$"], why: "én runde per aktivitet" }, { line: "4", code: "if s[m] ≥ f[k]", counts: ["$n - 1$"], why: "én sjekk per runde" }, { line: "5", code: "A = A ∪ {a_m}", counts: ["$\\le n - 1$"], why: "høyst én gang per aktivitet" }, { line: "6", code: "k = m", counts: ["$\\le n - 1$"], why: "følger linje 5" }, { line: "7", code: "return A", counts: ["1"], why: "konstant" }]} sums={["[[teal:$n - 1$]] + [[orange:$n - 1$]] + [[pink:$\\le n - 1$]] + [[green:$\\le n - 1$]] = [[green:$\\Theta(n)$]] gitt sortering"]} result="$\\Theta(n)$ gitt sortering." />
            </Fordyp>
            <ExamSection ids={["e23d-11", "o7-5"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Eksempel: Huffman", C: function T7t4() {
        return (
          <div>
            <Maa kunne="bygge en Huffman-kode ved å slå sammen de to minste trærne, dekode en bitstreng med kodetreet, og regne ut antall bit (G4)." hvorfor="G4 er Huffman-koding, og oppgaven er å lage koden og regne ut hvor mange bit den bruker." />
            <div className="rule"><b>Prefiksfri kode:</b> ingen kode er begynnelsen på en annen, så vi kan dekode uten skilletegn. Venstre kant gir 0, høyre kant gir 1, og tegnene står i bladene. Koden for et tegn er stien fra roten.</div>
            <h3>Dekoding</h3>
            <SimDecode />
            <h3>Bygg treet</h3>
            <SimHuffman />
            <h3>Hvor mange bit?</h3>
            <div className="rule"><b>Slik finner du kodene:</b> gå fra roten ned til bladet, og les bitene du passerer. Kodelengden er dybden i treet.</div>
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
            <div className="rule"><b>Huskeregel:</b> {rt("antall bit er $\\sum (\\text{frekvens} \\cdot \\text{kodelengde})$, summert over alle tegn.")}</div>
            <Fordyp tittel="Hvorfor er Huffman optimal? (lysark 269–281)">
              <ul className="plain">
                <li><b>Grådighetsegenskapen:</b> {rt("det finnes en optimal kode der de to sjeldneste tegnene $X$ og $Y$ står som søsken nederst. Hvis ikke, bytt dem med to tegn som står dypest. Kostnaden endrer seg med $(d_1 - d_3)(X.f - A.f)$ for hvert bytte, og den blir ikke større.")}</li>
                <li><b>Optimal delstruktur:</b> {rt("behandle $X$ og $Y$ som ett tegn med frekvens $X.f + Y.f$. Løs det mindre problemet optimalt, og del opp igjen. Kostnaden for hele treet er da kostnaden for det mindre treet pluss $X.f + Y.f$, fordi $X$ og $Y$ blir ett nivå dypere.")}</li>
                <li><b>Merk:</b> {rt("med bare ett tegn blir koden tom. Lengden må derfor lagres separat (lysark 281).")}</li>
              </ul>
            </Fordyp>
            <p><b>Kjøretid:</b> {rt("$\\Theta(n \\lg n)$. Q er en min-haug, slik at Extract-Min og Insert koster $\\Theta(\\lg n)$, og det er $n - 1$ runder.")}</p>
            <Fordyp tittel="Slik finner du kjøretiden">
              <RuntimeDerivation title="Huffman" code={[["1", "n = |C|"], ["2", "Q = C"], ["3", "for i = 1 to n − 1"], ["4", "  z = ny node"], ["5", "  x = Extract-Min(Q)"], ["6", "  y = Extract-Min(Q)"], ["7", "  z.left, z.right = x, y"], ["8", "  z.freq = x.freq + y.freq"], ["9", "  Insert(Q, z)"], ["10", "return Extract-Min(Q)"]]} cols={["Antall ganger", "Kostnad hver"]} lineColors={{ "2": "blue", "3": "purple", "4": "teal", "5": "orange", "6": "pink", "7": "green", "8": "green", "9": "orange", "10": "blue" }} rows={[{ line: "2", code: "Q = C (bygg heap)", counts: ["1", "$\\Theta(n)$"], why: "heapen bygges én gang" }, { line: "3", code: "for i = 1 to n − 1", counts: ["$n - 1$", "—"], why: "én runde per sammenslåing" }, { line: "4", code: "z = ny node", counts: ["$n - 1$", "konstant"], why: "én ny node per runde" }, { line: "5", code: "Extract-Min(Q)", counts: ["$n - 1$", "$\\Theta(\\lg n)$"], why: "heap-uttak" }, { line: "6", code: "Extract-Min(Q)", counts: ["$n - 1$", "$\\Theta(\\lg n)$"], why: "heap-uttak" }, { line: "9", code: "Insert(Q, z)", counts: ["$n - 1$", "$\\Theta(\\lg n)$"], why: "heap-innsetting" }]} sums={["[[blue:$\\Theta(n)$]] + [[purple:$(n - 1)$]] · ([[orange:$\\Theta(\\lg n)$]] + [[pink:$\\Theta(\\lg n)$]] + [[green:$\\Theta(\\lg n)$]]) = [[green:$\\Theta(n \\lg n)$]]"]} result="$\\Theta(n \\lg n)$. Hver runde bruker $\\Theta(\\lg n)$ på $Q$, og det er $n - 1$ runder." />
            </Fordyp>
            <ExamSection ids={["e23d-4", "o7-13", "o7-14"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Når grådighet feiler", C: function T7t5() {
        return (
          <div>
            <Maa kunne="finne et motseksempel som avviser en grådig regel (G2)." hvorfor="en regel som virker rimelig kan være feil. Ett motseksempel er nok til å avvise den." />
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Aktivitet</th><th>Start</th><th>Slutt</th><th>Lengde</th></tr></thead>
              <tbody>
                <tr><td>L</td><td>0</td><td>5</td><td>5</td></tr>
                <tr><td>M</td><td>4</td><td>8</td><td>4</td></tr>
                <tr><td>R</td><td>7</td><td>12</td><td>5</td></tr>
              </tbody>
            </table></div>
            <ul className="plain">
              <li>{rt("«Kortest først»: M (lengde 4). Da overlapper både L og R, så vi får bare $1$.")}</li>
              <li>{rt("Optimalt: L og R overlapper ikke, så vi får $2$.")}</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> ett motseksempel avslører en feil regel. For å vise at en regel er riktig, trenger du bytteargument eller forsprang.</div>
            <ExamSection ids={["o7-9"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Flere grådige problemer", C: function T7t6() {
        return (
          <div>
            <Maa kunne="forklare hvordan en grådig test og binærsøk gir svaret i antenneproblemet (eksamensoppgave e26a-19)." hvorfor="oppgaven er på eksamen, og den viser at en grådig test kan brukes som sjekk i en søkeprosedyre." />
            <div className="rule"><b>Ny idé:</b> gjett en avstand $d$, og sjekk om vi kan velge $k$ punkter som er minst $d$ fra hverandre. Binærsøk over $d$ finner den største $d$ som fungerer.</div>
            <ol className="plain">
              <li>{rt("Grådig test: ta første punkt, og deretter første punkt som er minst $d$ lenger fram. Gjenta.")}</li>
              <li>{rt("Får vi minst $k$ punkter, er $d$ mulig. Binærsøk over $d$ i $1 \\dots m$ gir den største verdien som fungerer.")}</li>
            </ol>
            <p><b>Kjøretid:</b> {rt("$\\Theta(n \\lg m)$. Binærsøk gjør $\\lg m$ tester, og hver test er $\\Theta(n)$.")}</p>
            <Fordyp tittel="Hvorfor er den grådige testen riktig?">
              <p>{rt("Den grådige løsningen tar hvert punkt så tidlig som mulig. Ved induksjon: det i-te grådige punktet ligger ikke senere enn det i-te punktet i en lovlig løsning. Derfor får den grådige minst like mange punkter.")}</p>
            </Fordyp>
            <ExamSection ids={["e26a-19"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 7", C: function T7t7Oving() {
        return (
          <div>
            <div className="rule"><b>Slik jobber du:</b> {rt("prøv først uten å se på svaret, og les løsningen etterpå. Oppgavene er fra øving 7 og hører til forelesning 7.")}</div>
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
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Grådig valg</b><div className="small">{rt("Det beste lokale valget nå.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Grådighetsegenskapen</b><div className="small">{rt("En optimal løsning starter med det grådige valget.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Optimal delstruktur</b><div className="small">{rt("Resten er optimal for delinstansen.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Bytteargument</b><div className="small">{rt("Bytt inn det grådige valget i en optimal løsning.")}</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Prefiksfri kode</b><div className="small">{rt("Ingen kode er begynnelsen på en annen.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Problem</th><th>Grådig regel</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>Aktivitetsutvelgelse</b></td><td>{rt("Tidligst sluttid først")}</td><td>{rt("$\\Theta(n \\lg n)$ med sortering")}</td></tr>
                <tr><td><b>Fraksjonell ryggsekk</b></td><td>{rt("Best verdi per kilo først")}</td><td>{rt("$\\Theta(n \\lg n)$")}</td></tr>
                <tr><td><b>Huffman</b></td><td>{rt("Slå sammen de to sjeldneste")}</td><td>{rt("$\\Theta(n \\lg n)$")}</td></tr>
                <tr><td><b>0-1 ryggsekk</b></td><td>{rt("Ikke grådig. Bruk DP")}</td><td>{rt("$\\Theta(nW)$")}</td></tr>
                <tr><td><b>Decode-PFC</b></td><td>{rt("Følg stien fra roten. Blad gir tegn.")}</td><td>{rt("$\\Theta(n)$, der $n$ er antall bit")}</td></tr>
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
