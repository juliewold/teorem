// @ts-nocheck
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { SimDpCompare, SimRodCallTree } from "./lec6-dp-simuleringer";
import { SimKnapsackBU, SimLCSLength, SimPrintLCS, SimRodBottomUp } from "./lec6-slide-sim";

// ---------- Forelesning 6: Dynamisk programmering (ordinært eksamenspensum) ----------
// Pensum: Innledningen til del IV, kap. 14.1 og 14.3–14.4, appendiks E (0-1 ryggsekk).
// Læringsmål F1–F9 og Z1–Z10. Kilder: pensumheftet 2026, lysarkene forelesn06_kort, øving 6 med lf-06,
// og eksamener 2022 des.–2026 aug. Pseudokoden er skrevet som på lysarkene.
// LCS-LENGTH og PRINT-LCS er fra lysarkene (CLRS 14.4). Stavkapping er CLRS 14.1 og lysark 299–306.

const CUT_ROD_LINES = ["if n == 0", "\u00a0\u00a0return 0", "q = −∞", "for i = 1 to n", "\u00a0\u00a0q' = p[i] + CUT-ROD(p, n − i)", "\u00a0\u00a0q = max{q, q'}", "return q"];
const BU_CUT_ROD_LINES = ["let r[0 : n] be a new array", "r[0] = 0", "for j = 1 to n", "\u00a0\u00a0q = −∞", "\u00a0\u00a0for i = 1 to j", "\u00a0\u00a0\u00a0\u00a0q = max(q, p[i] + r[j − i])", "\u00a0\u00a0r[j] = q", "return r[n]"];
const LCS_LENGTH_LINES = ["new: b[1 : m, 1 : n], c[0 : m, 0 : n]", "for i = 1 to m", "\u00a0\u00a0c[i, 0] = 0", "for j = 0 to n", "\u00a0\u00a0c[0, j] = 0", "for i = 1 to m", "\u00a0\u00a0for j = 1 to n", "\u00a0\u00a0\u00a0\u00a0if x_i == y_j", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0c[i, j] = c[i − 1, j − 1] + 1", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0b[i, j] = ↖", "\u00a0\u00a0\u00a0\u00a0elseif c[i − 1, j] ≥ c[i, j − 1]", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0c[i, j] = c[i − 1, j]", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0b[i, j] = ↑", "\u00a0\u00a0\u00a0\u00a0else c[i, j] = c[i, j − 1]", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0b[i, j] = ←", "return c and b"];
const PRINT_LCS_LINES = ["if i == 0 or j == 0", "\u00a0\u00a0return", "if b[i, j] == ↖", "\u00a0\u00a0PRINT-LCS(b, X, i − 1, j − 1)", "\u00a0\u00a0print x_i", "elseif b[i, j] == ↑", "\u00a0\u00a0PRINT-LCS(b, X, i − 1, j)", "else PRINT-LCS(b, X, i, j − 1)"];
const KNAP_REC_LINES = ["if n == 0", "\u00a0\u00a0return 0", "x = KNAPSACK(n − 1, W)", "if w_n > W", "\u00a0\u00a0return x", "else y = KNAPSACK(n − 1, W − w_n) + v_n", "return max(x, y)"];
const KNAP_BU_LINES = ["let K[0 : n, 0 : W] be a new array", "for j = 0 to W", "\u00a0\u00a0K[0, j] = 0", "for i = 1 to n", "\u00a0\u00a0for j = 0 to W", "\u00a0\u00a0\u00a0\u00a0x = K[i − 1, j]", "\u00a0\u00a0\u00a0\u00a0if j < w_i", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0K[i, j] = x", "\u00a0\u00a0\u00a0\u00a0else y = K[i − 1, j − w_i] + v_i", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0K[i, j] = max(x, y)", "return K[n, W]"];
const FUNC_LINES = ["if args not in cache", "\u00a0\u00a0cache[args] = FUNC(args)", "return cache[args]"];
const DP_TOPDOWN_LINES = ["if X is a base case", "\u00a0\u00a0return basic solution", "divide X into X1 … Xk", "for i = 1 to k", "\u00a0\u00a0DYNAMIC-PROGRAMMING′(Xi)", "return solutions combined"];
const DP_PRIME_LINES = ["if X not in cache", "\u00a0\u00a0cache[X] = DYNAMIC-PROGRAMMING(X)", "return cache[X]"];
const BOTTOM_UP_LINES = ["decompose X into G = (V, E)", "sort G topologically", "for v in V", "\u00a0\u00a0cache[v] = solution for v", "return cache[X]"];

export const LECTURE6 = {
  no: "6", title: "Dynamisk programmering (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Dekomponering", C: function T6t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Sette opp DP-rekurrensen, og fylle tabellen både med memoisering og bottom-up (F2–F4). Rekonstruere løsningen fra lagrede valg (F5). Stavkapping, LCS og 0-1 ryggsekk (F8–F9).")}</div><div><b>Må forstå:</b> {rt("Delinstansgrafen (F1), optimal delstruktur og overlappende delinstanser (F6–F7).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Andre varianter enn 0-1 ryggsekk. Disse finnes i øving 6, og er ikke pensum.")}</div></div>
            <div className="rule"><b>Dynamisk programmering:</b> {rt("vi løser hvert delproblem én gang, lagrer svaret, og bruker det igjen. Det er en generalisering av splitt og hersk, der delproblemene kan overlappe.")}</div>
            <h3>Delinstansgrafen</h3>
            <p>{rt("En node for hver delinstans, og en kant fra en delinstans til de delinstansene den bruker. Kantene må ikke danne sykler. Da er det alltid et grunntilfelle, og vi kan løse delinstansene i en rekkefølge der hver avhengighet er ferdig før den brukes.")}</p>
            <div className="rule"><b>Hvorfor ikke sykler?</b> {rt("Hvis delinstans A bruker B, og B bruker A, ender ingen av dem. Det finnes ingen rekkefølge å løse dem i.")}</div>
            <h3>To krav</h3>
            <ul className="plain">
              <li><b>Optimal delstruktur:</b> {rt("den beste løsningen for hele problemet kan bygges av beste løsninger for delinstansene. Lysark 22–24.")}</li>
              <li><b>Overlappende delinstanser:</b> {rt("de samme delinstansene dukker opp flere ganger i rekursjonen. Det er der vi sparer tid.")}</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> {rt("hvis delinstansene ikke overlapper, er splitt og hersk nok. Memoisering gir da ingen gevinst. Se oppgave under.")}</div>
            <ExamSection ids={["e22d-3"]} />
            <h3>Optimal delstruktur kan mangle</h3>
            <p>{rt("Lengste enkle vei fra 1 til 4 er $1 \\to 3 \\to 2 \\to 4$, med 3 kanter. Den består ikke av lengste delveier: lengste vei $1 \\to 2$ er $1 \\to 3 \\to 2$, og lengste vei $2 \\to 4$ er $2 \\to 3 \\to 4$. Setter vi dem sammen, går vi innom node 3 to ganger.")}</p>
            <div className="warn"><b>Snubletråd:</b> {rt("lengste enkel vei ser ut som korteste vei, men har ikke optimal delstruktur. Derfor fungerer ikke DP-oppskriften der. Sjekk alltid om delløsningene kan settes sammen.")}</div>
            <h3>Gjenkjenn problemet</h3>
            <ol className="plain">
              <li>{rt("Kan vi dele instansen i mindre instanser av samme type?")}</li>
              <li>{rt("Kan vi skrive svaret for hele instansen som en rekurrens i svarene til delinstansene?")}</li>
              <li>{rt("Dukker de samme delinstansene opp flere ganger? Hvis ikke, er splitt og hersk nok.")}</li>
            </ol>
          </div>
        );
      }
    },
    {
      id: 2, title: "Rekursjon, memoisering og bottom-up", C: function T6t2() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> {rt("rekursiv dekomponering, akkurat som før. Men noen rekursive kall går igjen, så vi lagrer svarene og slår dem opp når vi trenger dem. Lysark 5.")}</div>
            <h3>Samme problem, tre måter</h3>
            <ul className="plain">
              <li><b>Rekursjon:</b> {rt("løser delinstansene på nytt hver gang. Det gir mange like kall.")}</li>
              <li><b>Memoisering (top-down):</b> {rt("som rekursjon, men lagrer svaret første gang, og slår opp senere.")}</li>
              <li><b>Bottom-up:</b> {rt("fyll tabellen fra de minste delinstansene til den største. Ingen rekursjon.")}</li>
            </ul>
            <h3>Cut-Rod(4): rekursjonstreet</h3>
            <SimRodCallTree />
            <SimDpCompare />
            <div className="rule"><b>Huskeregel:</b> {rt("memoisering løser bare de delinstansene som trengs. Bottom-up løser alle, i fast rekkefølge.")}</div>
            <h3>Pseudokoden for memoisering</h3>
            <p>{rt("Vi legger en cache rundt funksjonen. Vi kaller den memoiserte utgaven $\\text{FUNC}'$ i stedet for $\\text{FUNC}$. Lysark 344–349.")}</p>
            <PseudoBlock title="FUNC′(args)" lines={FUNC_LINES} />
            <PseudoBlock title="DYNAMIC-PROGRAMMING(X), gjør nøyaktig det samme som divide-and-conquer" lines={DP_TOPDOWN_LINES} />
            <PseudoBlock title="DYNAMIC-PROGRAMMING′(X)" lines={DP_PRIME_LINES} />
            <h3>Bottom-up</h3>
            <p>{rt("Vi bygger opp i topologisk rekkefølge, og tabellen inneholder alle svarene i etterkant. Lysark 352–364.")}</p>
            <PseudoBlock title="BOTTOM-UP(X)" lines={BOTTOM_UP_LINES} />
            <h3>Fremgangsmåten</h3>
            <ol className="plain">
              <li>{rt("Karakteriser strukturen i en optimal løsning.")}</li>
              <li>{rt("Definer verdien av en optimal løsning rekursivt, med delinstanser.")}</li>
              <li>{rt("Beregn verdien av en optimal løsning, bottom-up eller memoisert.")}</li>
              <li>{rt("Konstruer en optimal løsning fra den beregnede informasjonen. Lagre beslutningene, og følg dem tilbake.")}</li>
            </ol>
            <ExamSection ids={["e23a-15", "e23a-16"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Stavkapping", C: function T6t3() {
        return (
          <div>
            <div className="rule"><b>Input:</b> {rt("en lengde $n$, og priser $p_1, \\dots, p_n$ der $p_i$ er prisen for en bit av lengde $i$.")}</div>
            <div className="rule"><b>Output:</b> {rt("lengdene $\\ell_1, \\dots, \\ell_k$ der summen er $n$, og totalprisen $p_{\\ell_1} + \\dots + p_{\\ell_k}$ er størst mulig.")}</div>
            <div style={{ overflowX: "auto" }}><table className="tab" style={{ minWidth: 520 }}><thead><tr><th>lengde i</th>{[1, 2, 3, 4, 5, 6, 7, 8].map(i => <th key={i}>{i}</th>)}</tr></thead><tbody><tr><td>pris p_i</td>{[1, 5, 8, 9, 10, 17, 17, 20].map((v, k) => <td key={k}>{v}</td>)}</tr></tbody></table></div>
            <div className="rule"><b>Idé:</b> {rt("prøv alle mulige første biter. Hver bit gir en pris, og resten av staven løser vi som en mindre instans. Lysark 33–49.")}</div>
            <div className="rule"><b>Rekurrensen:</b> {rt("$r_n = \\max_{1 \\le i \\le n}\\big(p_i + r_{n-i}\\big)$, med $r_0 = 0$. Vi prøver alle $i$ som første bit, og tar det største.")}</div>
            <h3>Pseudokode, rett fra rekurrensen</h3>
            <PseudoBlock title="CUT-ROD(p, n)" lines={CUT_ROD_LINES} />
            <p>{rt("Dette er riktig, men det er eksponentielt: samme delinstans løses om igjen og om igjen. Lysark 50–69.")}</p>
            <h3>Bottom-up: fyll tabellen fra venstre</h3>
            <PseudoBlock title="BOTTOM-UP-CUT-ROD(p, n)" lines={BU_CUT_ROD_LINES} />
            <SimRodBottomUp />
            <div className="rule"><b>Korrekthet (induksjon, lysark 45–49):</b> {rt("anta at $r[j - i]$ er optimal for alle kortere staver. Enten er første bit $i$ i en optimal løsning, og da er resten optimal, eller ikke. Vi prøver alle $i$ og velger den beste, så $r[j]$ er optimal.")}</div>
            <div className="rule"><b>Hver celle:</b> {rt("$r[j]$ er beste pris for en stav av lengde $j$. Den bruker bare celler til venstre, som allerede er ferdige. Vi må ikke finne rekursive kall, og hver delinstans løses én gang.")}</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="BOTTOM-UP-CUT-ROD" code={[["1", "let r[0 : n]"], ["2", "r[0] = 0"], ["3", "for j = 1 to n"], ["4", "  q = −∞"], ["5", "  for i = 1 to j"], ["6", "    q = max(q, p[i] + r[j − i])"], ["7", "  r[j] = q"], ["8", "return r[n]"]]} cols={["Antall ganger"]} lineColors={{ "3": "purple", "4": "teal", "5": "orange", "6": "pink", "7": "green" }} rows={[{ line: "1", code: "let r[0 : n]", counts: ["1"], why: "én gang" }, { line: "3", code: "for j = 1 to n", counts: ["$n$"], why: "én runde per lengde $j$" }, { line: "4", code: "q = −∞", counts: ["$n$"], why: "én gang per $j$" }, { line: "5", code: "for i = 1 to j", counts: ["$\\frac{n(n + 1)}{2}$"], why: "$j$ runder for hver $j$, altså $1 + 2 + \\dots + n$" }, { line: "6", code: "q = max(…)", counts: ["$\\frac{n(n + 1)}{2}$"], why: "én gang per runde i den indre løkken" }, { line: "7", code: "r[j] = q", counts: ["$n$"], why: "én gang per $j$" }]} sums={["[[purple:$n$]] + [[teal:$n$]] + [[pink:$\\frac{n(n + 1)}{2}$]] + [[green:$n$]] = [[green:$\\Theta(n^2)$]]"]} result="$\\Theta(n^2)$. To løkker, og den indre går $j$ ganger for hver $j$." />
            <ExamSection ids={["e26a-10", "e25a-12"]} />
            <h3>Utvidelse: hent ut kuttingen</h3>
            <p>{rt("Lysarkene tar ikke med dette, men det trengs for å svare på hvilke biter som gir prisen. Vi lagrer også $s[j]$: lengden på første bit i den beste løsningen for $j$. Vi starter med $n$, tar bit $s[n]$, trekker den fra, og gjentar. Eksamen 2026 gir $s[8] = 2$, $s[6] = 3$ og $s[3] = 3$, som gir biter 2, 3 og 3, med verdi $r[8] = 31$.")}</p>
          </div>
        );
      }
    },
    {
      id: 4, title: "LCS", C: function T6t4() {
        return (
          <div>
            <div className="rule"><b>Delsekvens:</b> {rt("tegn fra teksten i samme rekkefølge, men ikke nødvendigvis etter hverandre. $ABD$ er en delsekvens av $ABCBDAB$. Lysark 370–376.")}</div>
            <div className="rule"><b>Prefiks:</b> {rt("$X_i$ er de $i$ første tegnene i $X$, og $Y_j$ er de $j$ første tegnene i $Y$.")}</div>
            <h3>Eksempel: klapper og takpapp</h3>
            <p>{rt("Lysark 402–408. Det lengste felles mønsteret er «app» eller «kpp», med lengde 3.")}</p>
            <h3>Rekurrensen</h3>
            <p>{rt("Se på de siste tegnene $x_i$ og $y_j$. Er de like, tar vi dem med, og får ett tegn mer enn for prefiksene før. Er de ulike, kan ikke begge være med, så vi tar det beste av å droppe $x_i$ eller droppe $y_j$. Lysark 404–408.")}</p>
            <ul className="plain">
              <li>{rt("$c[i, j] = 0$ hvis $i = 0$ eller $j = 0$.")}</li>
              <li>{rt("$c[i, j] = c[i-1, j-1] + 1$ hvis $x_i = y_j$.")}</li>
              <li>{rt("$c[i, j] = \\max\\big(c[i-1, j],\\; c[i, j-1]\\big)$ ellers.")}</li>
            </ul>
            <h3>Pseudokoden for lengden</h3>
            <PseudoBlock title="LCS-LENGTH(X, Y, m, n)" lines={LCS_LENGTH_LINES} />
            <SimLCSLength />
            <div className="rule"><b>Pilene:</b> {rt("$b[i, j]$ peker tilbake dit verdien kom fra. ↖ betyr at tegnet er med. ↑ og ← betyr at vi droppet ett tegn.")}</div>
            <h3>Hent ut løsningen</h3>
            <PseudoBlock title="PRINT-LCS(b, X, i, j)" lines={PRINT_LCS_LINES} />
            <SimPrintLCS />
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="LCS-LENGTH" code={[["1", "for i = 1 to m"], ["2", "  for j = 1 to n"], ["3", "    beregn c[i, j] etter rekurrensen"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal" }} rows={[{ line: "1", code: "for i = 1 to m", counts: ["$m$"], why: "én runde per tegn i $X$" }, { line: "2", code: "for j = 1 to n", counts: ["$m \\cdot n$"], why: "den indre løkken kjøres $n$ ganger i hver av de $m$ rundene" }, { line: "3", code: "beregn c[i, j]", counts: ["$m \\cdot n$"], why: "konstant arbeid per celle" }]} sums={["[[blue:$m$]] + [[purple:$mn$]] + [[teal:$mn$]] = [[green:$\\Theta(mn)$]]"]} result="$\\Theta(mn)$. Tabellen har $(m + 1)(n + 1)$ celler, og hver celle tar konstant tid. PRINT-LCS tar $O(m + n)$." />
            <ExamSection ids={["e25d-5", "e24d-20"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "0-1 ryggsekk", C: function T6t5() {
        return (
          <div>
            <div className="rule"><b>Input:</b> {rt("verdier $v_1, \\dots, v_n$, vekter $w_1, \\dots, w_n$, og kapasitet $W$.")}</div>
            <div className="rule"><b>Output:</b> {rt("indeksene $i_1, \\dots, i_k$ slik at $w_{i_1} + \\dots + w_{i_k} \\le W$, og totalverdien $v_{i_1} + \\dots + v_{i_k}$ er størst mulig. Hver gjenstand kan tas én gang, eller ikke.")}</div>
            <h3>Rekurrensen</h3>
            <p>{rt("Se på den siste gjenstanden $n$. Er den for tung for hele kapasiteten, er svaret det samme som uten den. Ellers velger vi det beste av å ta den med, og fylle resten med de første $n - 1$ gjenstandene, eller la den ligge. Lysark 613–630.")}</p>
            <PseudoBlock title="KNAPSACK(n, W)" lines={KNAP_REC_LINES} />
            <p>{rt("Den rekursive versjonen løser de samme delinstansene om igjen. Bottom-up fyller $K[i, j]$ rad for rad.")}</p>
            <h3>Bottom-up: KNAPSACK′(n, W)</h3>
            <PseudoBlock title="KNAPSACK′(n, W)" lines={KNAP_BU_LINES} />
            <SimKnapsackBU />
            <div className="rule"><b>Lysark 644:</b> {rt("med $w = 1, 2, 1, 3, 1, 2$, $v = 6, 5, 2, 1, 3, 4$ og $W = 5$ blir $K[6, 5] = 16$. Den best løsningen bruker gjenstandene 1, 2, 5 og 3, med vekt $1 + 2 + 1 + 1 = 5$ og verdi $6 + 5 + 3 + 2 = 16$.")}</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="KNAPSACK′" code={[["1", "for j = 0 to W"], ["2", "for i = 1 to n"], ["3", "  for j = 0 to W"], ["4", "    beregn K[i, j]"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange" }} rows={[{ line: "1", code: "for j = 0 to W", counts: ["$W + 1$"], why: "én gang per kapasitet" }, { line: "2", code: "for i = 1 to n", counts: ["$n$"], why: "én runde per gjenstand" }, { line: "3", code: "for j = 0 to W", counts: ["$n(W + 1)$"], why: "$W + 1$ celler i hver av de $n$ radene" }, { line: "4", code: "beregn K[i, j]", counts: ["$n(W + 1)$"], why: "konstant arbeid per celle" }]} sums={["[[blue:$(W + 1)$]] + [[purple:$n$]] + [[teal:$n(W + 1)$]] + [[orange:$n(W + 1)$]] = [[green:$\\Theta(nW)$]]"]} result="$\\Theta(nW)$. Det er polynomisk i $n$ og $W$, men $W$ tar bare $\\lg W$ bits å skrive ned. Når $W$ er stort, er det ikke polynomisk i input-størrelsen. Derfor kalles det pseudopolynomisk." />
            <div className="rule"><b>Hent ut gjenstandene:</b> {rt("gjenstand $i$ er med hvis $K[i, j] \\neq K[i - 1, j]$. Da går vi videre med $K[i - 1, j - w_i]$. Ellers går vi rett opp. Start nederst til høyre, $K[n, W]$.")}</div>
            <div className="warn"><b>Viktig:</b> {rt("problemet er NP-hardt (appendiks E i pensumheftet). Algoritmen over er bare rask når $W$ er lite.")}</div>
            <ExamSection ids={["e22d-19", "e23d-9"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Andre DP-problemer", C: function T6t6() {
        return (
          <div>
            <div className="rule">{rt("De samme trinnene gjelder her: definer delinstansen, finn beslutningen, skriv rekurrensen, velg rekkefølgen, og regn ut kjøretiden. Disse oppgavene er eksamensoppgaver, og de er ikke pensum utover dette.")}</div>
            <h3>Ord i en tekst (2023 aug.)</h3>
            <p>{rt("Delinstansen er et suffiks av teksten, så det er bare $n$ delinstanser. Prøv hvert gyldige første ord, og løs resten med memoisering. Hopp over ord som ikke kan stå ved siden av det forrige. Det ligner stavkapping, men naboregelen må med.")}</p>
            <ExamSection ids={["e23a-19"]} />
            <h3>Boder på en ring (2026 aug.)</h3>
            <p>{rt("Ta med bod 1 eller ikke. Hvis den tas med, er bod 2 og bod $n$ utelatt, og resten er en kjede. Hvis ikke, er bod 2 til $n$ en kjede. Velg maksimum. Kjøretid: $\\Theta(n)$.")}</p>
            <ExamSection ids={["e26a-18"]} />
            <h3>Splitting med minst kopiering (2025 des.)</h3>
            <p>{rt("For et splittpunkt $k$ i segmentet $[i, j)$ koster splittet $L - 1$, der $L$ er lengden på segmentet. Rekurrensen er $A[i, j] = \\min_k \\big(A[i, k] + A[k, j] + (L - 1)\\big)$. Memoiser med tabellen $A[i, j]$, eller bygg den bottom-up.")}</p>
            <ExamSection ids={["e25d-19"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 6", C: function T6t7Oving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("Oppgavene er fra øving 6 og hører til forelesning 6. Du øver på egenskapene til DP, rekurrenser for stavkapping og ryggsekk, rutenett, og varianter av stavkapping. Løsningene følger lf-06.")}</div>
            <div className="rule"><b>Slik jobber du:</b> {rt("Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.")}</div>
            <div className="warn"><b>Ikke med her:</b> {rt("refleksjon (oppgave 1), kodeoppgaver som krever innlevering (7, 15, 16, 23), og oppgave 9, 20–22, 24 som krever utledning. Oppgave 9 og 22 har svar i lf-06, og de er beskrevet i tekst. Oppgave 20, 21 og 22 er utenfor pensum eller frempek.")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 6" ids={["o6-2", "o6-3", "o6-4", "o6-5", "o6-6", "o6-8", "o6-10", "o6-11", "o6-12", "o6-13", "o6-14", "o6-17", "o6-18", "o6-19"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", C: function T6t8() {
        const T = s => <TeX s={s} />;
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Delinstansgraf</b><div className="small">{rt("En node per delinstans, og kanter fra den som bruker til den den bruker. Ingen sykler.")}</div></Kort>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Optimal delstruktur</b><div className="small">{rt("Den beste løsningen består av de beste løsningene for delinstansene.")}</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Overlappende delinstanser</b><div className="small">{rt("Samme delinstans dukker opp flere ganger i rekursjonen.")}</div></Kort>
              <Kort c="#0d9488"><b style={{ color: "#0d9488" }}>Memoisering</b><div className="small">{rt("Rekursjon som lagrer svar, og løser bare det som trengs.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Bottom-up</b><div className="small">{rt("Fyll tabellen fra de minste delinstansene. Ingen rekursjon.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Delsekvens</b><div className="small">{rt("Tegn i samme rekkefølge, ikke nødvendigvis etter hverandre.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Problem</th><th>Kjøretid</th><th>Celle</th></tr></thead>
              <tbody>
                <tr><td><b>Stavkapping</b></td><td>{T("\\Theta(n^2)")}</td><td>{rt("$r[j] = \\max_i(p_i + r[j - i])$")}</td></tr>
                <tr><td><b>LCS-LENGTH</b></td><td>{T("\\Theta(mn)")}</td><td>{rt("$c[i, j]$: prefiks av X og Y")}</td></tr>
                <tr><td><b>0-1 ryggsekk</b></td><td>{T("\\Theta(nW)")}</td><td>{rt("$K[i, j]$: de $i$ første gjenstandene og kapasitet $j$")}</td></tr>
              </tbody>
            </table>
            <div className="small muted">{rt("$\\Theta(nW)$ er pseudopolynomisk. Ryggsekkproblemet er NP-hardt.")}</div>
            <h3>Fremgangsmåter</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 8 }}>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Dynamisk programmering</b>
                <div className="small">1. Definer delinstansen.</div>
                <div className="small">2. Finn beslutningen.</div>
                <div className="small">3. Skriv rekurrensen og grunntilfellet.</div>
                <div className="small">4. Velg rekkefølgen. Hver celle må bruke ferdige celler.</div>
                <div className="small">5. Regn ut kjøretiden: antall celler ganger arbeid per celle.</div>
              </Kort>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Hent ut løsningen</b>
                <div className="small">{rt("Stavkapping: start med $n$, og trekk fra $s[n]$ til alt er kuttet.")}</div>
                <div className="small">{rt("LCS: start nederst til høyre, og følg pilene med PRINT-LCS.")}</div>
                <div className="small">{rt("Ryggsekk: $i$ er med hvis $K[i, j] \\neq K[i-1, j]$, og da går vi videre med $j - w_i$.")}</div>
              </Kort>
            </div>
            <h3>Huskeregler og feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>{rt("Lengste enkle vei har ikke optimal delstruktur, så DP-oppskriften gjelder ikke for den.")}</div>
              <div>{rt("0-1 ryggsekk er $\\Theta(nW)$. Det er pseudopolynomisk, ikke polynomisk, og problemet er NP-hardt.")}</div>
              <div>{rt("LCS handler om delsekvenser, ikke delstrenger. Tegnene trenger ikke ligge etter hverandre.")}</div>
              <div>{rt("Splitt og hersk har ingen overlappende delinstanser, så memoisering gir ingen gevinst.")}</div>
              <div>{rt("Klarer du ikke å skrive rekurrensen med bare delinstansene, mangler du beslutningen.")}</div>
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_6 = LECTURE6;
