// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { SimBellmanFord, SimDag, SimDijkFail, SimDijkstra, SimNegSykel, SimPathRebuild, SimRelax } from "./lec10-sim";

// ---------- Forelesning 10: Korteste vei fra én til alle ----------
// Pensum: kap. 22.1–22.3 (Single-source shortest paths). Læringsmål J1–J11 og Z1–Z10.
// Pseudokodene er gjengitt som på lysarkene (forelesn10_kort): INITIALIZE-SINGLE-SOURCE og RELAX (trykt 131–135),
// DAG-SHORTEST-PATHS (trykt 137–141), BELLMAN-FORD (trykt 206–210), DIJKSTRA (trykt 515–520). Sidetallene er de trykte på lysarkene.
// PRINT-PATH står ikke på lysarkene for denne forelesningen. Vi bruker versjonen fra forelesning 8.

export const LECTURE10 = {
  no: "10", title: "Korteste vei fra én til alle (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Negative vekter og sykler", C: function T10t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("RELAX og oppdatering av avstander (J6–J7). Bellman-Ford (J8). Dag-Shortest-Paths og koblingen til DP (J9–J10). Dijkstra med kjøretid (J11).")}</div><div><b>Må forstå:</b> {rt("hva en vei og en korteste vei er (J1–J2). Korteste enkle vei og negative sykler (J3). Korteste-vei-tre (J5).")}</div></div>
            <h3>Begynn med disse fire ordene</h3>
            <table className="tab">
              <thead><tr><th>Ord</th><th>Betydning</th></tr></thead>
              <tbody>
                <tr><td><b>Vei</b></td><td>{rt("en følge av noder der hver kant peker til den neste. Vekten er summen av kantvektene.")}</td></tr>
                <tr><td><b>Kantvekt</b></td><td>{rt("tallet $w(u, v)$ på kanten. Vi kan ha negative tall.")}</td></tr>
                <tr><td><b>Korteste vei</b></td><td>{rt("veien med minst vekt. $\\delta(s, v)$ er vekten på den korteste veien fra $s$ til $v$. Den er $\\infty$ hvis $v$ ikke kan nås.")}</td></tr>
                <tr><td><b>Negativ sykel</b></td><td>{rt("en sykel der summen av vektene er negativ. Vi kan gå rundt den uten slutt, og vekten synker hver gang.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Varianter (J1):</b> {rt("single-source (fra én node til alle, dette temaet), single-destination (fra alle til én), single-pair (fra én til én) og all-pairs (fra alle til alle, forelesning 11).")}</div>
            <p>{rt("Anta at vi vil finne korteste vei fra $s$ til alle andre noder. Vi holder et estimat $v.d$ for hver node. Vi vet at $s.d = 0$, og alle andre starter med $\\infty$. Hver gang vi finner en kortere vei, oppdaterer vi estimatet.")}</p>
            <h3>Negative kanter er lov, men negative sykler gir ingen svar</h3>
            <SimNegSykel />
            <div className="rule"><b>Når finnes en korteste vei? (J3)</b> {rt("Til $v$ finnes en korteste vei bare hvis det finnes en sti fra $s$ til $v$, og ingen sykel med negativ vekt ligger på en sti fra $s$ til $v$. Hvis en slik sykel ligger på en sti, er $\\delta(s, v) = -\\infty$.")}</div>
            <div className="rule"><b>Færrest kanter er ikke alltid kortest.</b> {rt("Eksempel: $s \\to t$ har vekt 5 og 1 kant. $s \\to a \\to t$ har vekt $1 + 1 = 2$ og 2 kanter. Den korteste veien er $s \\to a \\to t$.")}</div>
            <div className="rule"><b>Færrest kanter er ikke alltid kortest.</b> {rt("Eksempel: $s \\to t$ har vekt 5 og 1 kant. $s \\to a \\to t$ har vekt $1 + 1 = 2$ og 2 kanter. Den korteste veien er $s \\to a \\to t$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("en negativ sykel gjør ikke alltid noe galt. Den bryr seg bare om den ligger på en vei fra $s$. Hvis ingen stier fra $s$ går gjennom den, er løsningen gyldig.")}</div>
            <div className="rule"><b>Reduksjon til lengste enkle vei (J4):</b> {rt("å gange alle vektene med $-1$ gjør en korteste vei til en lengste vei, og omvendt. Lengste enkel vei er NP-hardt, så det finnes ingen kjent effektiv algoritme. Derfor bruker vi ikke denne reduksjonen.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "RELAX og korteste-vei-tre", C: function T10t2() {
        return (
          <div>
            <h3>RELAX: én kant om gangen</h3>
            <p>{rt("RELAX sjekker én kant $u \\to v$. Er det kortere å komme til $v$ via $u$, oppdaterer vi $v.d$ og $v.\\pi$. Dette er hele byggeklossen i alle tre algoritmene.")}</p>
            <SimRelax />
            <div className="rule"><b>Faktisk avstand og estimat.</b> {rt("$\\delta(s, v)$ er den faktiske korteste avstanden. $v.d$ er algoritmens estimat, og det kan være for stort. $v.d$ blir aldri mindre enn $\\delta(s, v)$, og til slutt er $v.d = \\delta(s, v)$.")}</div>
            <h3>Initialisering</h3>
            <PseudoBlock title="Initialize-Single-Source(G, s)" lines={["for each vertex v ∈ V", "  v.d = ∞", "  v.π = NIL", "s.d = 0"]} />
            <div className="rule"><b>Egenskaper ved korteste veier (J7):</b> {rt("trekantulikheten $\\delta(s, v) \\le \\delta(s, u) + w(u, v)$. Estimatet er alltid en øvre grense: $v.d \\ge \\delta(s, v)$. Hvis det ikke finnes noen sti, er $v.d = \\infty$. Når en kant er RELAX-et med en korrekt $u.d$, blir $v.d$ korrekt.")}</div>
            <div className="rule"><b>Flere egenskaper (J7):</b> {rt("konvergens: når $v.d = \\delta(s, v)$, endrer den seg ikke igjen. Stikonvergens: hvis stien $s \\to \\dots \\to v$ er RELAX-et i rekkefølge, blir $v.d$ riktig. Forgjengersubgrafen er et korteste-vei-tre når alle $d$-verdier er riktige.")}</div>
            <div className="rule"><b>Korteste-vei-treet (J5):</b> {rt("$v.\\pi$ peker på forelderen til $v$. Pilene danner et tre fra $s$. Når alle estimatene er riktige, er $\\pi$-treet et korteste-vei-tre.")}</div>
            <div className="rule"><b>Korteste-vei-tre og minimalt spenntre er ikke det samme.</b> {rt("Trekant: $s$–$a$ vekt 2, $s$–$b$ vekt 2, $a$–$b$ vekt 1. Korteste-vei-treet fra $s$ er $\\{sa, sb\\}$ med vekt 4. Det minimale spenntreet er $\\{ab, sa\\}$ med vekt 3. Spenntreet trenger ikke være fra $s$, og det minimerer ikke avstander fra $s$.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("RELAX gjør ingenting annet enn å spørre: finnes det en bedre vei til $v$ via denne kanten? Hvis ja, ta den.")}</div>
            <h3>Hvordan finne veien tilbake?</h3>
            <p>{rt("Når vi vil skrive ut selve stien, følger vi $\\pi$-pilene bakover fra $v$ til $s$. Kodet og illustrert under Dijkstra.")}</p>
          </div>
        );
      }
    },
    {
      id: 3, title: "Bellman-Ford", C: function T10t3() {
        return (
          <div>
            <div className="rule"><b>Idé (J8):</b> {rt("en korteste vei har høyst $|V| - 1$ kanter. Etter runde $i$ har alle stier med høyst $i$ kanter fått riktig $d$. Derfor går vi gjennom alle kantene $|V| - 1$ ganger.")}</div>
            <SimBellmanFord />
            <div className="rule"><b>Negativ sykel:</b> {rt("hvis en kant fortsatt kan RELAX-es etter $|V| - 1$ runder, finnes det en negativ sykel som er nåbar fra $s$. Da returnerer algoritmen FALSE.")}</div>
            <div className="rule"><b>Hvorfor virker den når det ikke finnes negative sykler?</b> {rt("Hver korteste vei har høyst $|V| - 1$ kanter. Etter $i$ runder har alle stier med høyst $i$ kanter fått riktig $d$. Med $|V| - 1$ runder er alt riktig, og en ekstra runde endrer ingenting.")}</div>
            <h3>Kjøretid (J8)</h3>
            <RuntimeDerivation title="Bellman-Ford" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2", "for i = 1 to |V| − 1"], ["3", "  for each edge (u, v)"], ["4", "    RELAX(u, v, w)"], ["5", "for each edge (u, v)"], ["6", "  if v.d > u.d + w(u, v)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang, en node av gangen" }, { line: "2", code: "for i", counts: ["$|V| - 1$", "—"], why: "én runde per iterasjon" }, { line: "3", code: "for each edge", counts: ["$(|V| - 1) \\cdot |E|$", "—"], why: "alle kantene i hver runde" }, { line: "4", code: "RELAX", counts: ["$(|V| - 1) \\cdot |E|$", "$\\Theta(1)$"], why: "konstant arbeid per kant" }, { line: "5–6", code: "kontrollrunden", counts: ["$|E|$", "$\\Theta(1)$"], why: "én gang per kant" }]} sums={["[[blue:$\\Theta(V)$]] + [[orange:$(|V| - 1) \\cdot |E| \\cdot \\Theta(1)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V \\cdot E)$]]"]} result="$\\Theta(VE)$. Boka oppgir bare den øvre grensen $O(VE)$, og det er nok for analysen." />
            <div className="rule"><b>Huskeregel:</b> Bellman-Ford er $\\Theta(VE)$. Den tåler negative kanter, og oppdager negative sykler.</div>
          <ExamSection ids={["e22d-10"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "DAG-Shortest-Paths", C: function T10t4() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> {rt("i en DAG kan vi sortere nodene topologisk. Da er alle inn-kanter til en node behandlet før noden selv. Vi trenger bare én gjennomgang.")}</div>
            <SimDag />
            <div className="rule"><b>Koblingen til dynamisk programmering (J10):</b> {rt("$v.d$ er minimum av $u.d + w(u, v)$ over alle inn-naboer $u$. Det er samme rekurrens som i forelesning 6, der delinstansene må løses i topologisk rekkefølge. Den første varianten tar minimum over inn-kanter, og den andre sender estimatet videre langs ut-kanter (RELAX).")}</div>
            <div className="rule"><b>Hvorfor er negative kanter lov i en DAG?</b> {rt("En DAG har ingen sykler, så det finnes ingen negativ sykel som kan gjøre veien uendelig kort. Hver sti fra $s$ følger den topologiske rekkefølgen, og hver kant blir sjekket etter at den har fått sitt riktige $u.d$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("ut-kant-varianten er bare riktig når alle inn-kanter til $u$ er behandlet før $u$. Derfor krever DAG-Shortest-Paths en topologisk sortering.")}</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="DAG-Shortest-Paths" code={[["1", "topologically sort G"], ["2", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["3", "for each u, in topsort order"], ["4", "  for each v ∈ G.Adj[u]"], ["5", "    RELAX(u, v, w)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "topologisk sortering", counts: ["1", "$\\Theta(V + E)$"], why: "DFS, som i forelesning 8" }, { line: "2", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang per node" }, { line: "3–4", code: "for hver u, og hver v", counts: ["$|V|$, og $|E|$ totalt", "—"], why: "hver kant sjekkes én gang" }, { line: "5", code: "RELAX", counts: ["$|E|$", "$\\Theta(1)$"], why: "konstant arbeid per kant" }]} sums={["[[blue:$\\Theta(V + E)$]] + [[purple:$\\Theta(V)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V + E)$]]"]} result="$\\Theta(V + E)$. Det er raskere enn Bellman-Ford, fordi vi bare går gjennom kantene én gang." />
          </div>
        );
      }
    },
    {
      id: 5, title: "Dijkstra", C: function T10t5() {
        return (
          <div>
            <div className="rule"><b>Idé (J11):</b> {rt("ta alltid ut noden med lavest estimat $d$ fra $Q$. Den er ferdig, og vi kan sende estimatet videre langs ut-kantene. Når en node er i $S$, endrer ikke $d$ seg igjen.")}</div>
            <SimDijkstra />
            <div className="rule"><b>Grådig:</b> {rt("Dijkstra velger alltid den lokalt beste noden, den med lavest $d$ i $Q$, og låser den i $S$ for alltid. Det er grådig: et valg som ser best ut nå, blir aldri angret. Dette fungerer bare når kantene ikke er negative.")}</div>
            <div className="rule"><b>Dijkstra og Prim.</b> {rt("Begge tar ut noden med lavest nøkkel fra en prioritetskø, og begge bruker en binær haug med samme kjøretid. Forskjellen er hva nøkkelen er. Prim: $\\text{key}[v] = w(\\pi(v), v)$, altså vekten av én kant til treet. Dijkstra: $v.d = u.d + w(u, v)$, altså den totale lengden av veien fra $s$.")}</div>
            <div className="rule"><b>Hvorfor virker det?</b> {rt("noden med lavest $d$ i $Q$ kan ikke få en kortere vei senere, siden alle andre noder har $d$ minst like stor, og kantene ikke er negative. Derfor er $d$ riktig når noden tas ut.")}</div>
            <h3>Negative kanter ødelegger det</h3>
            <SimDijkFail />
            <div className="warn"><b>Snubletråd:</b> {rt("Dijkstra krever at alle kantene har vekt $\\ge 0$. Med en negativ kant kan en node som allerede er i $S$ få en kortere vei senere.")}</div>
            <h3>Kjøretid (J11)</h3>
            <RuntimeDerivation title="Dijkstra med binær haug" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2–3", "S = ∅, Q = ∅"], ["4–5", "for each u: INSERT(Q, u)"], ["6", "while Q ≠ ∅"], ["7", "u = EXTRACT-MIN(Q)"], ["8", "S = S ∪ {u}"], ["9–10", "for each v: RELAX(u, v, w)"], ["11–12", "if RELAX decreased v.d: DECR-KEY"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2–3": "purple", "4–5": "teal", "6": "orange", "7": "pink", "8": "green", "9–10": "amber", "11–12": "sky" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang" }, { line: "4–5", code: "INSERT(Q, u)", counts: ["$|V|$", "$O(\\lg V)$"], why: "én innsetting per node" }, { line: "6–7", code: "EXTRACT-MIN", counts: ["$|V|$", "$O(\\lg V)$"], why: "én uttak per node" }, { line: "9–10", code: "RELAX", counts: ["$|E|$", "$\\Theta(1)$"], why: "én sjekk per kant" }, { line: "11–12", code: "DECR-KEY", counts: ["$\\le |E|$", "$O(\\lg V)$"], why: "høyst én nedjustering per kant" }]} sums={["[[teal:$|V| \\cdot O(\\lg V)$]] + [[pink:$|V| \\cdot O(\\lg V)$]] + [[sky:$|E| \\cdot O(\\lg V)$]] = [[green:$O((V + E) \\lg V) = O(E \\lg V)$]]"]} result="$O(E \\lg V)$ med binær haug, og $O(V \\lg V + E)$ med Fibonacci-haug. Mekanikken i Fibonacci-hauger trenger du ikke kunne. Det er bare kjøretiden du skal kjenne." />
            <ExamSection ids={["e25d-11"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Sti, sammenligning og feil", C: function T10t6() {
        return (
          <div>
            <h3>Skriv ut stien</h3>
            <p>{rt("Med π-pilene kan vi skrive ut stien fra $s$ til $x$. Vi følger $\\pi$ bakover til $s$, og skriver ut nodene forfra. Pseudokoden er fra forelesning 8, lysark 913–915.")}</p>
            <SimPathRebuild />
            <h3>Sammenligning</h3>
            <table className="tab">
              <thead><tr><th></th><th>Bellman-Ford</th><th>DAG-SP</th><th>Dijkstra</th></tr></thead>
              <tbody>
                <tr><td><b>Kanter kan være negative</b></td><td>Ja</td><td>Ja</td><td>Nei</td></tr>
                <tr><td><b>Negative sykler</b></td><td>Oppdager negative sykler som kan nås fra s</td><td>Finnes ikke i en DAG</td><td>Ikke håndtert: gir feil svar med negative kanter</td></tr>
                <tr><td><b>Krever</b></td><td>ingenting</td><td>DAG (topologisk sortering)</td><td>kanter ≥ 0</td></tr>
                <tr><td><b>Kjøretid</b></td><td>{rt("$\\Theta(VE)$")}</td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$O(E \\lg V)$")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Når bruker vi hva?</b> {rt("DAG-SP når grafen er en DAG. Dijkstra når alle kantene er ikke-negative, og vi trenger raskt svar. Bellman-Ford når det kan finnes negative kanter, og vi vil vite om det finnes negative sykler.")}</div>
            <h3>Vanlige feil på eksamen</h3>
            <ul className="plain">
              <li><b>Dijkstra med negative kanter:</b> {rt("feil, siden noder i $S$ ikke endrer $d$. Bruk Bellman-Ford.")}</li>
              <li><b>Negativ sykel som ikke kan nås fra s:</b> {rt("noder som ikke kan nås fra $s$ får $d = \\infty$, så sykelen påvirker ikke dem. Bellman-Ford gir riktig svar for alle andre noder.")}</li>
              <li><b>Glem topologisk sortering:</b> {rt("DAG-SP må ha nodene i topologisk rekkefølge. Ellers er ikke $u.d$ riktig når vi bruker den.")}</li>
            </ul>
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T10t7() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>RELAX</b><div className="small">{rt("Sjekk om kanten u → v gir en kortere vei til v. Hvis ja, oppdater v.d og v.π.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Negativ sykel</b><div className="small">{rt("En sykel med negativ sum. Da finnes det ingen korteste vei gjennom den.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Trekantulikhet</b><div className="small">{rt("$\\delta(s, v) \\le \\delta(s, u) + w(u, v)$.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Korteste-vei-tre</b><div className="small">{rt("Pilene $v.\\pi$ danner treet av korteste veier fra $s$.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Forutsetning</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>DAG-Shortest-Paths</b></td><td>{rt("DAG (topologisk sortering)")}</td><td>{rt("$\\Theta(V + E)$")}</td></tr>
                <tr><td><b>Bellman-Ford</b></td><td>{rt("ingen negative sykler som er nåbare")}</td><td>{rt("$\\Theta(VE)$")}</td></tr>
                <tr><td><b>Dijkstra</b></td><td>{rt("alle kanter ≥ 0")}</td><td>{rt("$O(E \\lg V)$ med binær haug")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> {rt("jo færre forutsetninger, jo tregere algoritme. DAG er raskest, Dijkstra er rask, og Bellman-Ford tåler mest.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_10 = LECTURE10;
