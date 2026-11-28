// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { SimFloyd, SimFwNeg, SimFwPath, SimFwPi, SimTransClosure } from "./lec11-sim";

// ---------- Forelesning 11: Korteste vei fra alle til alle ----------
// Pensum: kap. 23.1–23.2 (All-pairs shortest paths: innledning og 23.2). Læringsmål K1–K3 og Z1–Z10.
// Pseudokodene er gjengitt som på lysarkene (forelesn11_kort): FLOYD-WARSHALL (trykt 127–131),
// FLOYD-WARSHALL' (trykt 137–141), PRINT-ALL-PAIRS-SHORTEST-PATH (trykt 146–148),
// TRANSITIVE-CLOSURE og TRANSITIVE-CLOSURE' (trykt 61–66).
// Johnsons algoritme (revekting) er ikke i pensum for denne forelesningen, og er derfor ikke med.

export const LECTURE11 = {
  no: "11", title: "Korteste vei fra alle til alle (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Én node eller alle par", C: function T11t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Floyd-Warshall, med D og Π (K2). Utskrift av stien med Π (K1). Transitiv lukning (K3).")}</div><div><b>Må forstå:</b> {rt("forskjellen mellom korteste vei fra én til alle og fra alle til alle. Hvorfor avstandsmatrisen og dynamisk programmering passer.")}</div></div>
            <h3>To spørsmål</h3>
            <table className="tab">
              <thead><tr><th></th><th>Fra én til alle</th><th>Fra alle til alle</th></tr></thead>
              <tbody>
                <tr><td><b>Spørsmål</b></td><td>{rt("Hva er korteste vei fra [[teal:$s$]] til hver annen node?")}</td><td>{rt("Hva er korteste vei fra hver node til hver annen node?")}</td></tr>
                <tr><td><b>Svar</b></td><td>{rt("En rad med $d$-verdier og et korteste-vei-tre (forelesning 10)")}</td><td>{rt("En matrise $D$ der $d_{ij}$ er avstanden fra $i$ til $j$, og en matrise $\\Pi$ med forgjengerne")}</td></tr>
                <tr><td><b>Kjøring</b></td><td>{rt("Bellman-Ford eller Dijkstra én gang")}</td><td>{rt("Floyd-Warshall én gang, eller én enkeltkjøring per node")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Avstandsmatrisen W:</b> {rt("$w_{ij}$ er vekten på kanten $i \\to j$. Diagonalen er 0, fordi avstanden fra en node til seg selv er 0. Der det ikke finnes kant, er verdien $\\infty$.")}</div>
            <h3>Et lite eksempel</h3>
            <p>{rt("Tre noder med kantene $1 \\to 2$ (vekt 1), $2 \\to 1$ (vekt −3), $2 \\to 3$ (vekt 2) og $3 \\to 1$ (vekt 4):")}</p>
            <table className="tab" style={{ fontSize: 14 }}>
              <thead><tr><th>W</th><th>1</th><th>2</th><th>3</th></tr></thead>
              <tbody>
                <tr><th>1</th><td style={{ background: "#fef3c7" }}>0</td><td style={{ background: "#fef3c7" }}>1</td><td>∞</td></tr>
                <tr><th>2</th><td style={{ background: "#fef3c7" }}>−3</td><td style={{ background: "#fef3c7" }}>0</td><td style={{ background: "#fef3c7" }}>2</td></tr>
                <tr><th>3</th><td>4</td><td>∞</td><td style={{ background: "#fef3c7" }}>0</td></tr>
              </tbody>
            </table>
            <p className="small muted">{rt("Gul er kantene og diagonalen. Det er alt vi vet før vi har regnet noe ut.")}</p>
            <div className="rule"><b>Huskeregel:</b> {rt("W er startpunktet. D er det vi ønsker å finne: den korteste avstanden for hvert par.")}</div>
            <h3>Trekantulikheten</h3>
            <p>{rt("En korteste vei fra $i$ til $j$ er ikke lengre enn en vei som går via $k$. Derfor er $\\delta(i, j) \\le \\delta(i, k) + \\delta(k, j)$. Vi bruker dette for å bygge opp D.")}</p>
          </div>
        );
      }
    },
    {
      id: 2, title: "Hva betyr i, j og k?", C: function T11t2() {
        return (
          <div>
            <div className="rule"><b>d_ij(k):</b> {rt("den korteste avstanden fra $i$ til $j$ når vi bare kan bruke mellomnoder fra $\\{1, \\dots, k\\}$.")}</div>
            <table className="tab">
              <thead><tr><th>k</th><th>Hva vi vet om d_ij(k)</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>{rt("ingen mellomnoder, så bare direkte kanter: $d_{ij}(0) = w_{ij}$")}</td></tr>
                <tr><td>1</td><td>{rt("enten uten 1, eller via 1: $\\min(d_{ij}(0),\\ d_{i1}(0) + d_{1j}(0))$")}</td></tr>
                <tr><td>n</td><td>{rt("alle noder kan brukes, og $d_{ij}(n) = \\delta(i, j)$")}</td></tr>
              </tbody>
            </table>
            <h3>Rekurrensen</h3>
            <p>{rt("Det er to muligheter for den korteste veien $p$ fra $i$ til $j$ med mellomnoder fra $\\{1, \\dots, k\\}$:")}</p>
            <ul className="plain">
              <li>{rt("$p$ bruker ikke $k$. Da er den korteste veien $d_{ij}(k-1)$.")}</li>
              <li>{rt("$p$ bruker $k$. Da deler den seg i to: $i \\to k$ og $k \\to j$, og hver del må være korteste vei med mellomnoder fra $\\{1, \\dots, k-1\\}$. Lengden er $d_{ik}(k-1) + d_{kj}(k-1)$.")}</li>
            </ul>
            <div className="rule"><b>Formelen:</b> {rt("$d_{ij}(k) = \\min(d_{ij}(k-1),\\ d_{ik}(k-1) + d_{kj}(k-1))$ for $k \\ge 1$, og $d_{ij}(0) = w_{ij}$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("formelen er riktig bare når det ikke finnes negative sykler. Ellers kan en sykel gjentas uendelig mange ganger.")}</div>
            <ExamSection ids={["e24d-18"]} />
            <div className="rule"><b>Hvorfor er det dynamisk programmering?</b> {rt("Delinstansene er de samme for mange par. Vi lagrer $d(k-1)$ i en tabell, og bygger $d(k)$ fra den. Det er samme ide som i forelesning 6, bare med tre indekser.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Floyd-Warshall", C: function T11t3() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> {rt("legg til én mellomnode $k$ om gangen. For hvert par $(i, j)$ sjekker vi om det er kortere å gå via $k$. Til slutt har vi alle mellomnoder med.")}</div>
            <PseudoBlock title="Floyd-Warshall(W, n)" lines={["D(0) = W", "for k = 1 to n", "  let D(k) = (d_ij(k)) be a new n × n matrix", "  for i = 1 to n", "    for j = 1 to n", "      d_ij(k) = min(d_ij(k−1), d_ik(k−1) + d_kj(k−1))", "return D(n)"]} />
            <SimFloyd />
            <div className="rule"><b>Hva sammenlignes?</b> {rt("for hvert par $(i, j)$ sammenlignes $d_{ij}$ med $d_{ik} + d_{kj}$. Det som står i den gule cella, er det vi regner ut. Blå og oransje er de to delene av veien via $k$.")}</div>
            <h3>Med én matrise og Π (FLOYD-WARSHALL')</h3>
            <p>{rt("I stedet for en ny matrise per $k$, bruker vi én matrise $D$, og oppdaterer den på plass. Vi oppdaterer også $\\Pi$, slik at vi senere kan skrive ut stien. Startverdiene er $\\pi_{ij}^{(0)} = \\text{NIL}$ hvis $i = j$ eller $w_{ij} = \\infty$, og $\\pi_{ij}^{(0)} = i$ ellers.")}</p>
            <PseudoBlock title="Floyd-Warshall'(W, n)" lines={["initialize D and Π", "for k = 1 to n", "  for i = 1 to n", "    for j = 1 to n", "      if d_ij > d_ik + d_kj", "        d_ij = d_ik + d_kj", "        π_ij = π_kj", "return D, Π"]} />
            <SimFwPi />
            <div className="rule"><b>Hvorfor er det riktig å bruke én matrise?</b> {rt("i runde $k$ endrer ikke $d_{ik}$ og $d_{kj}$ seg, siden $d_{kk} \\ge 0$. Derfor gir å lese og skrive i samme matrise samme svar.")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Forgjengermatrise og utskrift", C: function T11t4() {
        return (
          <div>
            <div className="rule"><b>Π-matrisen:</b> {rt("$\\pi_{ij}$ er forgjengeren til $j$ på en korteste vei fra $i$. Den gir oss stien baklengs.")}</div>
            <div className="rule"><b>Oppdatering (lysark 116):</b> {rt("$\\pi_{ij}^{(k)} = \\pi_{ij}^{(k-1)}$ hvis $d_{ij}^{(k-1)} \\le d_{ik}^{(k-1)} + d_{kj}^{(k-1)}$, og $\\pi_{kj}^{(k-1)}$ ellers. Hvis veien via $k$ er bedre, er forgjengeren til $j$ den samme som på veien fra $k$.")}</div>
            <h3>PRINT-ALL-PAIRS-SHORTEST-PATH</h3>
            <PseudoBlock title="Print-All-Pairs-Shortest-Path(Π, i, j)" lines={["if i == j", "  print i", "elseif π_ij == NIL", "  print “no path from” i “to” j “exists”", "else Print-All-Pairs-Shortest-Path(Π, i, π_ij)", "  print j"]} />
            <SimFwPath />
            <div className="rule"><b>Huskeregel:</b> {rt("følg Π bakover til startnoden, og skriv ut stien forfra. Det er samme ide som Print-Path i forelesning 8, men nå med en matrise.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "Transitiv lukning", C: function T11t5() {
        return (
          <div>
            <div className="rule"><b>Transitiv lukning (K3):</b> {rt("$G^* = (V, E^*)$, der $(i, j) \\in E^*$ hvis og bare hvis det finnes en sti fra $i$ til $j$ i $G$. Vi svarer bare ja eller nei.")}</div>
            <PseudoBlock title="Transitive-Closure(G, n)" lines={["let T(0) = (t_ij(0)) be a new n × n matrix", "for i = 1 to n", "  for j = 1 to n", "    if i == j or (i, j) ∈ G.E", "      t_ij(0) = 1", "    else t_ij(0) = 0", "for k = 1 to n", "  let T(k) = (t_ij(k)) be a new n × n matrix", "  for i = 1 to n", "    for j = 1 to n", "      t_ij(k) = t_ij(k−1) ∨ (t_ik(k−1) ∧ t_kj(k−1))", "return T(n)"]} />
            <PseudoBlock title="Transitive-Closure'(G, n)" lines={["initialize T", "for k = 1 to n", "  for i = 1 to n", "    for j = 1 to n", "      t_ij = t_ij ∨ (t_ik ∧ t_kj)", "return T"]} />
            <SimTransClosure />
            <div className="rule"><b>Samme ide som Floyd-Warshall:</b> {rt("$\\vee$ er «eller» og $\\wedge$ er «og». Det finnes en vei fra $i$ til $j$ hvis det allerede finnes, eller hvis det finnes en vei fra $i$ til $k$ og fra $k$ til $j$.")}</div>
            <ExamSection ids={["e24a-15"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Kjøretid, plass og begrensninger", C: function T11t6() {
        return (
          <div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="Floyd-Warshall" code={[["1", "D(0) = W"], ["2", "for k = 1 to n"], ["3", "  let D(k) be a new n × n matrix"], ["4", "  for i = 1 to n"], ["5", "    for j = 1 to n"], ["6", "      d_ij(k) = min(...)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green" }} rows={[{ line: "1", code: "D(0) = W", counts: ["1", "$\\Theta(n^2)$"], why: "kopiere matrisen" }, { line: "2", code: "for k", counts: ["$n$", "—"], why: "én runde per mellomnode" }, { line: "3", code: "new matrix", counts: ["$n$", "$\\Theta(n^2)$"], why: "én ny matrise per k, hvis vi lagrer alle" }, { line: "4–5", code: "for i, for j", counts: ["$n^2$ per k", "—"], why: "alle par" }, { line: "6", code: "min(...)", counts: ["$n^3$ totalt", "$\\Theta(1)$"], why: "konstant arbeid per celle" }]} sums={["[[blue:$\\Theta(n^2)$]] + [[purple:$n \\cdot \\Theta(n^2)$]] = [[green:$\\Theta(n^3)$]]"]} result="$\\Theta(n^3)$. Plassen er $\\Theta(n^3)$ hvis vi lagrer alle $D(k)$, men $\\Theta(n^2)$ med én matrise, som i FLOYD-WARSHALL'." />
            <h3>Alle-til-alle med én-til-alle</h3>
            <table className="tab">
              <thead><tr><th>Metode</th><th>Kjøretid</th><th>Forutsetning</th></tr></thead>
              <tbody>
                <tr><td><b>Dijkstra, n ganger, med tabell</b></td><td>{rt("$O(V^3 + VE)$")}</td><td>{rt("ikke-negative kanter")}</td></tr>
                <tr><td><b>Dijkstra, n ganger, med binærhaug</b></td><td>{rt("$O(VE \\lg V)$")}</td><td>{rt("ikke-negative kanter")}</td></tr>
                <tr><td><b>Bellman-Ford, n ganger</b></td><td>{rt("$\\Theta(V^2 E)$")}</td><td>{rt("ingen negative sykler")}</td></tr>
                <tr><td><b>Floyd-Warshall</b></td><td>{rt("$\\Theta(V^3)$")}</td><td>{rt("ingen negative sykler")}</td></tr>
              </tbody>
            </table>
            <p className="small muted">{rt("Tabellen er fra lysark 61–62 og er med for sammenligning. Dijkstra-linjene forutsetter ikke-negative kanter, og Floyd-Warshall tåler negative kanter.")}</p>
            <h3>Negative kanter og negative sykler</h3>
            <div className="rule"><b>Negative kanter:</b> {rt("Floyd-Warshall tåler negative kanter, så lenge det ikke finnes negative sykler. Det er også pensumets forutsetning.")}</div>
            <SimFwNeg />
            <div className="warn"><b>Negativ sykel:</b> {rt("hvis det finnes en negativ sykel, er ikke avstandene meningsfulle. Sjekken $d_{ii} < 0$ viser at en sykel er negativ. Det er en utvidelse, ikke en del av pensumteksten.")}</div>
            <div className="rule"><b>Johnsons algoritme</b> er ikke pensum for denne forelesningen, og er derfor utelatt.</div>
            <ExamSection ids={["e23d-12"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T11t7() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>W</b><div className="small">{rt("vektmatrisen: 0 på diagonalen, kantvekt der det finnes kant, ∞ ellers.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>d_ij(k)</b><div className="small">{rt("korteste avstand fra i til j med mellomnoder fra {1, …, k}.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Π</b><div className="small">{rt("forgjengermatrisen. Den gir stien baklengs.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Transitiv lukning</b><div className="small">{rt("1 der det finnes en vei, 0 ellers.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Nøkkelidé</th></tr></thead>
              <tbody>
                <tr><td><b>Floyd-Warshall</b></td><td>{rt("$\\Theta(n^3)$")}</td><td>{rt("legg til én mellomnode om gangen")}</td></tr>
                <tr><td><b>Print-All-Pairs</b></td><td>{rt("$O(n)$ per par")}</td><td>{rt("følg Π bakover, skriv ut forfra")}</td></tr>
                <tr><td><b>Transitiv lukning</b></td><td>{rt("$\\Theta(n^3)$")}</td><td>{rt("∨ og ∧ i stedet for min og +")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> {rt("Floyd-Warshall er dynamisk programmering over mellomnoder. Hver runde legger til én mellomnode, og alt annet bygger på forrige runde.")}</div>
            <div className="warn"><b>Ikke med her:</b> {rt("Gjennomgangen av tidligere eksamenssett gjøres etter forelesning 14.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_11 = LECTURE11;
