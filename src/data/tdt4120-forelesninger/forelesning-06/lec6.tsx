// @ts-nocheck
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { RC_OPTIONS } from "./lec6-rod-sim";
import { RodBar, DPC } from "./lec6-dp-figurer";
import { SimRodRecursion, SimRodMemo, SimRodBottomUp, SimRodPrint } from "./lec6-rod-sim";
import { SimLCSLength, SimPrintLCS } from "./lec6-lcs-sim";
import { SimKnapsackFill, SimKnapsackTrace } from "./lec6-knapsack-sim";

// ---------- Forelesning 6: Dynamisk programmering (ordinært eksamenspensum) ----------
// Pensum: Innledningen til del IV, kap. 14.1 og 14.3–14.4, appendiks E (0-1 ryggsekk).
// Læringsmål F1–F9 og Z1–Z10. Kilder: pensumheftet 2026, lysarkene forelesn06_kort, øving 6 med lf-06,
// og eksamener 2022 des.–2026 aug. Pseudokoden er lysarkenes. Simuleringene viser koden for stavkapping, LCS og ryggsekk. Den generelle DP-koden vises én gang i tema 2.

const KNAP_REC_LINES = ["if n == 0", "  return 0", "x = KNAPSACK(n − 1, W)", "if w_n > W", "  return x", "else y = KNAPSACK(n − 1, W − w_n) + v_n", "return max(x, y)"];
const DP_TOPDOWN_LINES = ["if X is a base case", "  return basic solution", "divide X into X1 … Xk", "for i = 1 to k", "  DYNAMIC-PROGRAMMING′(Xi)", "return solutions combined"];
const BOTTOM_UP_LINES = ["decompose X into G = (V, E)", "sort G topologically", "for v in V", "  cache[v] = solution for v", "return cache[X]"];

// Mulige oppdelinger av stav 4, som et statisk bilde.
function RodOptionsFig() {
  return (
    <div style={{ overflowX: "auto", margin: "6px 0 10px" }}>
      {RC_OPTIONS.map((o, k) => (
        <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, margin: "2px 0" }}>
          <RodBar pieces={o.parts} p={[0, 1, 5, 8, 9]} total={4} label={""} />
          <span style={{ fontSize: 14, minWidth: 160 }}>{o.txt} = <b style={{ color: o.sum === 10 ? DPC.win : "var(--fg)" }}>{o.sum}</b>{o.sum === 10 ? " (størst)" : ""}</span>
        </div>
      ))}
    </div>
  );
}

export const LECTURE6 = {
  no: "6", title: "Dynamisk programmering (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Idé og begreper", C: function T6t1() {
        return (
          <div>
            <div className="rule"><b>Må kunne til eksamen:</b> {rt("Sette opp rekurrensen, fylle ut tabellen med memoisering og bottom-up (F2–F4), og hente ut løsningen fra lagrede valg (F5).")}</div>
            <div className="rule"><b>Idé:</b> {rt("løs hvert delproblem én gang, lagre svaret, og bruk det igjen når delproblemet dukker opp på nytt.")}</div>
            <p>{rt("Splitt og hersk deler problemet i delproblemer som ikke overlapper. I dynamisk programmering kan delproblemene overlappe. Da lagrer vi svarene, så hvert delproblem bare løses én gang.")}</p>
            <h3>Begrepene</h3>
            <ul className="plain">
              <li><b>Delproblem:</b> {rt("en mindre instans av samme problem. For stavkapping er et delproblem en stav kortere enn den vi har.")}</li>
              <li><b>Rekurrens:</b> {rt("en formel som sier hva svaret for en instans er, uttrykt med svarene for mindre instanser.")}</li>
              <li><b>Grunntilfelle:</b> {rt("en instans der svaret kan skrives uten rekursjon. For stavkapping er grunntilfellet staven med lengde 0, og prisen er 0.")}</li>
              <li><b>Overlappende delproblemer:</b> {rt("samme delproblem dukker opp flere ganger i rekursjonen. Se tema 2.")}</li>
              <li><b>Optimal delstruktur:</b> {rt("den beste løsningen for hele problemet er satt sammen av beste løsninger for delproblemene. Hvis den beste kuttingen av stav 4 starter med 2, må resten være den beste kuttingen av stav 2.")}</li>
              <li><b>Memoisering:</b> {rt("rekursjon som lagrer svaret første gang, og slår det opp senere. Da løses hvert delproblem bare én gang.")}</li>
            </ul>
            <h3>Delinstansgrafen</h3>
            <p>{rt("En node per delinstans, og en kant fra en delinstans til de den bruker. Kantene danner ingen sykler. Nodene uten utgående kanter er grunntilfellene. Da kan vi løse delinstansene i en rekkefølge der alt vi trenger er ferdig.")}</p>
            <div className="warn"><b>Snubletråd (lysark 30–31):</b> {rt("lengste enkle vei ser ut som korteste vei, men den har ikke optimal delstruktur. Lengste vei $1 \\to 2$ er $1 \\to 3 \\to 2$, og lengste vei $2 \\to 4$ er $2 \\to 3 \\to 4$. Setter vi dem sammen, går vi innom node 3 to ganger. Sjekk alltid om delløsningene kan settes sammen.")}</div>
            <h3>Gjenkjenn problemet</h3>
            <ol className="plain">
              <li>{rt("Kan vi dele instansen i mindre instanser av samme type?")}</li>
              <li>{rt("Kan vi skrive svaret for hele instansen som en rekurrens i svarene til delinstansene?")}</li>
              <li>{rt("Dukker de samme delinstansene opp flere ganger? Hvis ikke, er splitt og hersk nok.")}</li>
            </ol>
            <ExamSection ids={["e22d-3"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Rekursjon, memoisering og bottom-up", C: function T6t2() {
        return (
          <div>
            <div className="rule"><b>Rekursjon:</b> {rt("løser delproblemene om igjen hver gang de trengs.")} <b>Memoisering (top-down):</b> {rt("rekursjon som lagrer svaret første gang.")} <b>Bottom-up:</b> {rt("fyll tabellen fra de minste delproblemene til den største.")}</div>
            <h3>Rekursjonstreet for Cut-Rod(4)</h3>
            <p>{rt("Hver node er ett kall. Oransje kall er delproblemer vi har sett før. Uten lagring regnes de ut på nytt.")}</p>
            <SimRodRecursion />
            <h3>Memoisering: slå opp i stedet</h3>
            <p>{rt("Samme tre, men når et delproblem er i cachen, slår vi det opp. Da trenger vi ikke å regne ut treet under det.")}</p>
            <SimRodMemo />
            <h3>Bottom-up: ingen rekursjon</h3>
            <p>{rt("Vi fyller tabellen i en rekkefølge der alle avhengigheter er ferdige. Det kalles tabulering: vi fyller en tabell i stedet for å kalle funksjonen om igjen. Stavkapping er et eksempel i tema 3.")}</p>
            <PseudoBlock title="DYNAMIC-PROGRAMMING(X), top-down, lysark 349–351" lines={DP_TOPDOWN_LINES} />
            <PseudoBlock title="BOTTOM-UP(X), lysark 356–360" lines={BOTTOM_UP_LINES} />
            <h3>Telling for n = 4</h3>
            <ul className="plain">
              <li>{rt("Rekursjon: 16 kall, og 5 ulike delproblemer.")}</li>
              <li>{rt("Memoisering: 4 delproblemer regnes ut, og 3 kall slås opp.")}</li>
              <li>{rt("Bottom-up: 4 celler fylles, én for hver lengde 1…4.")}</li>
            </ul>
            <h3>Fremgangsmåten</h3>
            <ol className="plain">
              <li>{rt("Karakteriser strukturen i en optimal løsning.")}</li>
              <li>{rt("Definer verdien av en optimal løsning rekursivt, med delinstanser. Det er rekurrensen.")}</li>
              <li>{rt("Beregn verdien, bottom-up eller memoisert.")}</li>
              <li>{rt("Konstruer en optimal løsning fra det du har lagret. Lagre beslutningene, og følg dem tilbake.")}</li>
              <li>{rt("Regn ut kjøretiden: antall celler ganger arbeid per celle.")}</li>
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
            <div style={{ overflowX: "auto" }}><table className="tab" style={{ minWidth: 420 }}><thead><tr><th>lengde i</th>{[1, 2, 3, 4].map(i => <th key={i}>{i}</th>)}</tr></thead><tbody><tr><td>pris p_i</td>{[1, 5, 8, 9].map((v, k) => <td key={k}>{v}</td>)}</tr></tbody></table></div>
            <h3>Mulige oppdelinger av stav 4</h3>
            <p>{rt("Alle måter å kutte staven på. Rekkefølgen spiller ingen rolle, så $3 + 1$ og $1 + 3$ er samme oppdeling.")}</p>
            <RodOptionsFig />
            <div className="rule"><b>Rekurrensen:</b> {rt("$r_n = \\max_{1 \\le i \\le n}\\big(p_i + r_{n-i}\\big)$, med $r_0 = 0$. Vi prøver alle $i$ som første bit, og tar det største. Den rekursive versjonen er Cut-Rod i tema 2.")}</div>
            <h3>Bottom-up: fyll tabellen fra venstre</h3>
            <SimRodBottomUp />
            <div className="rule"><b>Hver celle:</b> {rt("$r[j]$ er beste pris for en stav av lengde $j$. Den bruker bare celler til venstre, som allerede er ferdige. Hver delinstans løses én gang.")}</div>
            <div className="rule"><b>Korrekthet:</b> {rt("anta at $r[j - i]$ er optimal for alle kortere staver. Første bit $i$ i en optimal løsning gir resten $j - i$, og den må være optimal. Vi prøver alle $i$ og velger den beste, så $r[j]$ er optimal.")}</div>
            <h3>Hent ut den optimale oppdelingen</h3>
            <p>{rt("Lysarkene regner ut prisen. For å vite hvilke biter som gir prisen, lagrer vi også $s[j]$: første bit i den beste løsningen for lengde $j$. Se CLRS 14.1. Det står ikke på lysarkene.")}</p>
            <SimRodPrint />
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="BOTTOM-UP-CUT-ROD" code={[["1", "let r[0 : n]"], ["2", "r[0] = 0"], ["3", "for j = 1 to n"], ["4", "  q = −∞"], ["5", "  for i = 1 to j"], ["6", "    q = max(q, p[i] + r[j − i])"], ["7", "  r[j] = q"], ["8", "return r[n]"]]} cols={["Antall ganger"]} lineColors={{ "3": "purple", "4": "teal", "5": "orange", "6": "pink", "7": "green" }} rows={[{ line: "1", code: "let r[0 : n]", counts: ["1"], why: "én gang" }, { line: "3", code: "for j = 1 to n", counts: ["$n$"], why: "én runde per lengde $j$" }, { line: "4", code: "q = −∞", counts: ["$n$"], why: "én gang per $j$" }, { line: "5", code: "for i = 1 to j", counts: ["$\\frac{n(n + 1)}{2}$"], why: "$j$ runder for hver $j$, altså $1 + 2 + \\dots + n$" }, { line: "6", code: "q = max(…)", counts: ["$\\frac{n(n + 1)}{2}$"], why: "én gang per runde i den indre løkken" }, { line: "7", code: "r[j] = q", counts: ["$n$"], why: "én gang per $j$" }]} sums={["[[purple:$n$]] + [[teal:$n$]] + [[orange:$\\frac{n(n + 1)}{2}$]] + [[pink:$\\frac{n(n + 1)}{2}$]] + [[green:$n$]] = [[green:$\\Theta(n^2)$]]"]} result="$\\Theta(n^2)$. To løkker, og den indre går $j$ ganger for hver $j$. Hentingen av kuttene tar $O(n)$." />
            <ExamSection ids={["e26a-10", "e25a-12"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "LCS", C: function T6t4() {
        return (
          <div>
            <div className="rule"><b>Input:</b> {rt("to tegnfølger $X = x_1 \\dots x_m$ og $Y = y_1 \\dots y_n$.")}</div>
            <div className="rule"><b>Output:</b> {rt("lengden på den lengste felles delsekvensen, og en slik delsekvens.")}</div>
            <div className="rule"><b>Delsekvens:</b> {rt("tegn fra teksten i samme rekkefølge, men ikke nødvendigvis etter hverandre. $ABD$ er en delsekvens av $ABCBDAB$.")}</div>
            <div className="rule"><b>Prefiks:</b> {rt("$X_i$ er de $i$ første tegnene i $X$, og $Y_j$ er de $j$ første tegnene i $Y$. Tomt prefiks er $X_0$ og $Y_0$.")}</div>
            <h3>Rekurrensen</h3>
            <p>{rt("Se på de siste tegnene $x_i$ og $y_j$. Er de like, tar vi dem med, og får ett tegn mer enn for prefiksene før. Er de ulike, kan ikke begge være med, så vi tar det beste av å droppe $x_i$ eller droppe $y_j$.")}</p>
            <ul className="plain">
              <li>{rt("$c[i, j] = 0$ hvis $i = 0$ eller $j = 0$.")}</li>
              <li>{rt("$c[i, j] = c[i-1, j-1] + 1$ hvis $x_i = y_j$.")}</li>
              <li>{rt("$c[i, j] = \\max\\big(c[i-1, j],\\; c[i, j-1]\\big)$ ellers.")}</li>
            </ul>
            <h3>Tabellen</h3>
            <p>{rt("Sekvensene står langs kantene. Hver celle sammenligner ett tegn fra hver sekvens, og peker på cellen den kom fra.")}</p>
            <SimLCSLength />
            <div className="rule"><b>Pilene:</b> {rt("$b[i, j]$ peker tilbake dit verdien kom fra. ↖ betyr at tegnet er med. ↑ og ← betyr at vi droppet ett tegn.")}</div>
            <div className="rule"><b>Korrekthet:</b> {rt("hvis de siste tegnene er like, er de med i en lengste felles delsekvens. Hvis ikke, ligger en lengste delsekvens i én av cellene over eller til venstre. Vi velger den lengste av disse.")}</div>
            <h3>Hent ut løsningen</h3>
            <p>{rt("Start nederst til høyre, og følg pilene. Tegnene som er med i løsningen skrives ut under «Skrevet ut», og de står til slutt i riktig rekkefølge.")}</p>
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
            <p>{rt("Se på den siste gjenstanden $n$. Er den for tung for kapasiteten $W$ vi har, er svaret det samme som uten den. Ellers velger vi det beste av å ta den med, og fylle resten med de første $n - 1$ gjenstandene, eller la den ligge.")}</p>
            <PseudoBlock title="KNAPSACK(n, W), rekursiv, lysark 619–625" lines={KNAP_REC_LINES} />
            <p>{rt("Den rekursive versjonen løser de samme delinstansene om igjen. Bottom-up fyller $K[i, j]$ rad for rad, og vi tar begge valgene i hver celle.")}</p>
            <h3>Bottom-up: KNAPSACK′(n, W)</h3>
            <SimKnapsackFill />
            <div className="rule"><b>Korrekthet:</b> {rt("enten er gjenstand $i$ med i en optimal løsning, eller ikke. Vi regner begge alternativene, og velger den beste. Resten er en mindre instans av samme problem.")}</div>
            <h3>Hent ut de valgte gjenstandene</h3>
            <p>{rt("Gjenstand $i$ er med hvis $K[i, j] \\neq K[i - 1, j]$. Da går vi videre med $K[i - 1, j - w_i]$. Ellers går vi rett opp. Vi starter nederst til høyre, $K[n, W]$.")}</p>
            <SimKnapsackTrace />
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="KNAPSACK′" code={[["1", "for j = 0 to W"], ["2", "for i = 1 to n"], ["3", "  for j = 0 to W"], ["4", "    beregn K[i, j]"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange" }} rows={[{ line: "1", code: "for j = 0 to W", counts: ["$W + 1$"], why: "én gang per kapasitet" }, { line: "2", code: "for i = 1 to n", counts: ["$n$"], why: "én runde per gjenstand" }, { line: "3", code: "for j = 0 to W", counts: ["$n(W + 1)$"], why: "$W + 1$ celler i hver av de $n$ radene" }, { line: "4", code: "beregn K[i, j]", counts: ["$n(W + 1)$"], why: "konstant arbeid per celle" }]} sums={["[[blue:$(W + 1)$]] + [[purple:$n$]] + [[teal:$n(W + 1)$]] + [[orange:$n(W + 1)$]] = [[green:$\\Theta(nW)$]]"]} result="$\\Theta(nW)$. Det er polynomisk i $n$ og $W$, men $W$ tar bare $\\lg W$ bits å skrive ned. Derfor er det ikke polynomisk i størrelsen på inputen." />
            <div className="warn"><b>Viktig:</b> {rt("ryggsekkproblemet er NP-hardt (appendiks E i pensumheftet). Det betyr at vi ikke kjenner en algoritme som løser alle tilfeller raskt, og det er ikke bevist at en slik finnes. Mer om dette i forelesning 13. Algoritmen over er bare rask når $W$ er lite.")}</div>
            <ExamSection ids={["e22d-19", "e23d-9"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Andre DP-problemer", C: function T6t6() {
        return (
          <div>
            <div className="rule">{rt("Eksamensoppgaver som bruker de samme trinnene som i tema 1–5. Prøv med trinnene først, og les svaret etterpå.")}</div>
            <h3>Ord i en tekst (2023 aug.)</h3>
            <p>{rt("Delinstansen er et suffiks av teksten, så det er bare $n$ delinstanser. For hvert gyldig første ord løser vi resten med memoisering. Ord som ikke kan stå ved siden av det forrige, hoppes over. Det ligner stavkapping, men naboregelen må med.")}</p>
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
            <div className="warn"><b>Ikke med her:</b> {rt("refleksjon (oppgave 1), og kodeoppgaver som krever innlevering (7, 15, 16, 23). Oppgavene 9, 20–22 og 24 er ikke tatt med her, fordi de krever utledning eller er frempek.")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 6" ids={["o6-2", "o6-3", "o6-4", "o6-5", "o6-6", "o6-8", "o6-10", "o6-11", "o6-12", "o6-13", "o6-14", "o6-17", "o6-18", "o6-19"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", C: function T6t8() {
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
                <tr><td><b>Stavkapping</b></td><td><TeX s={"\\Theta(n^2)"} /></td><td>{rt("$r[j] = \\max_i(p_i + r[j - i])$")}</td></tr>
                <tr><td><b>LCS-LENGTH</b></td><td><TeX s={"\\Theta(mn)"} /></td><td>{rt("$c[i, j]$: prefiks av X og Y")}</td></tr>
                <tr><td><b>0-1 ryggsekk</b></td><td><TeX s={"\\Theta(nW)"} /></td><td>{rt("$K[i, j]$: de $i$ første gjenstandene og kapasitet $j$")}</td></tr>
              </tbody>
            </table>
            <div className="small muted">{rt("$\\Theta(nW)$ er pseudopolynomisk. Ryggsekkproblemet er NP-hardt.")}</div>
            <h3>Fremgangsmåter</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 8 }}>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Dynamisk programmering</b>
                <div className="small">1. Karakteriser strukturen i en optimal løsning.</div>
                <div className="small">2. Definer rekurrensen med delinstansene.</div>
                <div className="small">3. Beregn verdien, bottom-up eller memoisert.</div>
                <div className="small">4. Konstruer en optimal løsning fra det du har lagret.</div>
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
