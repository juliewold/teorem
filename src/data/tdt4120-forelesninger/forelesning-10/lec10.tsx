// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { SimBellmanFord, SimDag, SimDijkFail, SimDijkstra, SimNegSykel, SimPathRebuild, SpGraph } from "./lec10-sim";
import { SimRelax } from "./lec10-relax-sim";

// ---------- Forelesning 10: Korteste vei fra én til alle ----------
// Pensum: kap. 22.1–22.5 i CLRS (4. utg.) og pensumheftet. Læringsmål J1–J11 og Z1–Z10.
// Temainndelingen følger foreleserens lysark: DAG-Shortest-Paths (tema 1), Bellman-Ford (tema 2) og Dijkstra (tema 3).
// RELAX ligger under DAG-Shortest-Paths, fordi alle tre algoritmene bygger på den.
// Pseudokodene er gjengitt som på lysarkene (forelesn10_kort): INITIALIZE-SINGLE-SOURCE og RELAX (trykt 133–135),
// DAG-SHORTEST-PATHS (trykt 137–141), BELLMAN-FORD (trykt 206–210), DIJKSTRA (trykt 515–520). Sidetallene er de trykte på lysarkene.
// PRINT-PATH står ikke på lysarkene for denne forelesningen. Vi bruker versjonen fra forelesning 8 (lysark 913–915).

// Sammenleggbar boks for korrekthetsbevis og utledninger (samme klasse som i forelesning 7 og 8).
function Fordyp({ tittel, children }) {
  return (
    <details className="fl-fold">
      <summary>{rt(tittel)}</summary>
      <div className="fl-fold-body">{children}</div>
    </details>
  );
}

// Oversikt og grunnbegreper vises på oversiktssiden (ikke som nummerert tema).
function Oversikt10() {
  return (
          <div>
            <h3>Oversikt og grunnbegreper</h3>
            <div className="rule"><b>Må kunne til eksamen:</b> {rt("RELAX og oppdatering av avstander (J6–J7). Bellman-Ford (J8). DAG-Shortest-Paths og koblingen til DP (J9–J10). Dijkstra med kjøretid (J11).")}</div>
            <div className="rule"><b>Må forstå:</b> {rt("hva en vei og en korteste vei er (J1–J2). Korteste enkle vei og negative sykler (J3). Korteste-vei-tre (J5).")}</div>
            <h3>Problemet</h3>
            <p>{rt("Gitt en rettet graf med vekter og en startnode $s$: finn korteste vei fra $s$ til alle andre noder. Vi holder et estimat $v.d$ for hver node. Vi vet at $s.d = 0$, og alle andre starter med $\\infty$. Hver gang vi finner en kortere vei, oppdaterer vi estimatet.")}</p>
            <h3>Et praktisk eksempel: raskeste vei</h3>
            <p>{rt("Du skal fra hjemme ($s$) til skolen ($t$). Kantene er gangveier, og tallene er minutter. Hvilken vei er raskest?")}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
              <div style={{ flex: "1 1 300px", minWidth: 0 }}>
                <SpGraph nodes={[{ id: "s", x: 40, y: 125 }, { id: "a", x: 150, y: 50 }, { id: "b", x: 130, y: 200 }, { id: "t", x: 300, y: 125 }]} edges={[{ u: "s", v: "a", w: 4 }, { u: "s", v: "b", w: 2 }, { u: "b", v: "a", w: 1 }, { u: "a", v: "t", w: 5 }, { u: "b", v: "t", w: 9 }]} />
              </div>
              <div style={{ flex: "0 1 220px", minWidth: 180 }}>
                <div className="small"><b>s</b> = hjemme · <b>a</b> = bussholdeplass · <b>b</b> = kafé · <b>t</b> = skolen</div>
                <div style={{ marginTop: 6, fontWeight: 800 }}>s → a → t: 4 + 5 = 9 min</div>
                <div style={{ fontWeight: 800 }}>s → b → a → t: 2 + 1 + 5 = 8 min</div>
                <div className="small" style={{ marginTop: 6 }}>{rt("Den raskeste veien har flere kanter, men kortere total vekt. Vi må derfor se på summen av vektene, ikke antall kanter.")}</div>
              </div>
            </div>
            <h3>Begynn med disse fire ordene</h3>
            <table className="tab">
              <thead><tr><th>Ord</th><th>Betydning</th></tr></thead>
              <tbody>
                <tr><td><b>Vei</b></td><td>{rt("en følge av noder der hver kant peker til den neste. Vekten er summen av kantvektene.")}</td></tr>
                <tr><td><b>Kantvekt</b></td><td>{rt("tallet $w(u, v)$ på kanten. Vi kan ha negative tall.")}</td></tr>
                <tr><td><b>Korteste vei</b></td><td>{rt("veien med minst vekt. $\\delta(s, v)$ er vekten på den korteste veien fra $s$ til $v$. Den er $\\infty$ hvis $v$ ikke kan nås fra $s$, og $-\\infty$ hvis en negativ sykel ligger på en vei fra $s$ til $v$.")}</td></tr>
                <tr><td><b>Negativ sykel</b></td><td>{rt("en sykel der summen av vektene er negativ. Vi kan gå rundt den uten slutt, og vekten synker hver gang.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Varianter (J1):</b> {rt("single-source (fra én node til alle, dette temaet), single-destination (fra alle til én), single-pair (fra én til én) og all-pairs (fra alle til alle, forelesning 11).")}</div>
            <div className="rule"><b>Input (Z9):</b> {rt("en rettet graf $G = (V, E)$ med vektfunksjon $w$, og en startnode $s$. Kantene kan ha negative vekter. Hver algoritme har sine krav: DAG-Shortest-Paths krever en DAG, og Dijkstra krever at alle kantene er ikke-negative.")}</div>
            <div className="rule"><b>Output (Z10):</b> {rt("for hver node $v$: estimatet $v.d$, som skal bli $\\delta(s, v)$, og forgjengeren $v.\\pi$, som gir et korteste-vei-tre. Et unntak er negative sykler, der outputen må si det (Bellman-Ford returnerer FALSE).")}</div>
            <div className="rule"><b>Minne (Z8):</b> {rt("grafen lagres som nabolister, og bruker $\\Theta(V + E)$ plass. Hver node har $d$ og $\\pi$, altså $\\Theta(V)$ ekstra plass. Prioritetskøen i Dijkstra lagres som en binær haug i en array.")}</div>
            <h3>Negative kanter er lov, men negative sykler gir ingen svar</h3>
            <SimNegSykel />
            <div className="rule"><b>Når finnes en korteste vei? (J3)</b> {rt("For en node $v$ gjelder tre tilfeller. (1) Hvis $v$ ikke kan nås fra $s$: $\\delta(s, v) = \\infty$. (2) Hvis en sti fra $s$ til $v$ går gjennom en negativ sykel: $\\delta(s, v) = -\\infty$. (3) Ellers er $\\delta(s, v)$ en endelig vekt, lik vekten av en korteste vei.")}</div>
            <div className="rule"><b>Korteste enkel vei (J3).</b> {rt("En korteste enkel vei til $v$ finnes alltid, selv når det finnes negative sykler. I tilfelle (2) har $\\delta(s, v)$ ingen endelig verdi, men en korteste enkel vei til $v$ finnes likevel. Når negative sykler finnes, kan vi ikke finne den i polynomisk tid (med mindre P = NP).")}</div>
            <div className="rule"><b>Færrest kanter er ikke alltid kortest.</b> {rt("Eksempel: $s \\to t$ har vekt 5 og 1 kant. $s \\to a \\to t$ har vekt $1 + 1 = 2$ og 2 kanter. Den korteste veien er $s \\to a \\to t$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("en negativ sykel gjør bare noe galt for noder som kan nås fra $s$ via sykelen. Er sykelen ikke nåbar fra $s$, får nodene i den $d = \\infty$, og de påvirker ikke de andre nodene.")}</div>
            <div className="rule"><b>Reduksjon til lengste enkle vei (J4):</b> {rt("å gange alle vektene med $-1$ gjør en korteste vei til en lengste vei, og omvendt. Lengste enkel vei er NP-hardt, så det finnes ingen kjent effektiv algoritme. Derfor bruker vi ikke denne reduksjonen.")}</div>
            <h3>Korteste-vei-tre (J5)</h3>
            <p>{rt("$v.\\pi$ peker på forelderen til $v$. Pilene danner et tre fra $s$. Når alle estimatene er riktige, er $\\pi$-treet et korteste-vei-tre.")}</p>
            <div className="rule"><b>Korteste-vei-tre og minimalt spenntre er ikke det samme.</b> {rt("Trekant: $s$–$a$ vekt 2, $s$–$b$ vekt 2, $a$–$b$ vekt 1. Korteste-vei-treet fra $s$ er $\\{sa, sb\\}$ med vekt 4. Det minimale spenntreet er $\\{ab, sa\\}$ med vekt 3. Spenntreet trenger ikke være fra $s$, og det minimerer ikke avstander fra $s$.")}</div>
            <h3>Stien tilbake (PRINT-PATH)</h3>
            <p>{rt("Med π-pilene kan vi skrive ut stien fra $s$ til $x$. Vi følger $\\pi$ bakover til $s$, og skriver ut nodene forfra. Pseudokoden står i algoritmebanken, og den er fra forelesning 8, lysark 913–915.")}</p>
            <SimPathRebuild />
            <Fordyp tittel="Fordyp: lemmaene om korteste veier (J7, CLRS kap. 22.5)">
              <p>{rt("Disse egenskapene brukes i bevisene for alle tre algoritmene. Vi viser hovedidéen i hver.")}</p>
              <ol>
                <li>{rt("Trekantulikheten: $\\delta(s, v) \\le \\delta(s, u) + w(u, v)$ for hver kant $(u, v)$. Hvis $u$ ikke kan nås fra $s$, er høyre side $\\infty$. Ellers gir en korteste vei til $u$ etterfulgt av $(u, v)$ en vei til $v$, og da kan $\\delta(s, v)$ ikke være større.")}</li>
                <li>{rt("Manglende sti: hvis $v$ ikke kan nås fra $s$, er $v.d = \\infty$ til enhver tid. $v.d$ blir bare endelig via en node $u$ med endelig $u.d$, og da kan $v$ nås fra $s$.")}</li>
                <li>{rt("Konvergens: hvis $u.d = \\delta(s, u)$ før RELAX$(u, v)$, er $v.d = \\delta(s, v)$ etterpå. Verdien endrer seg ikke senere, fordi RELAX bare gjør $v.d$ mindre, og den kan ikke bli mindre enn $\\delta(s, v)$.")}</li>
                <li>{rt("Stirelaksasjon: hvis $p = \\langle v_0, \\dots, v_k \\rangle$ er en korteste vei, og vi RELAX-er kantene $(v_0, v_1), \\dots, (v_{k-1}, v_k)$ i rekkefølge, blir $v_k.d = \\delta(s, v_k)$. Andre RELAX-operasjoner mellom disse gjør ingen skade, siden $d$ bare synker.")}</li>
                <li>{rt("Forgjengersubgrafen: når ingen negativ sykel kan nås fra $s$, og vi har initialisert og kjørt RELAX, danner $\\pi$-pilene et tre med rot $s$. Når alle $d$-verdiene er riktige, er treet et korteste-vei-tre.")}</li>
              </ol>
            </Fordyp>
            <div className="rule"><b>Huskeregel:</b> {rt("RELAX gjør ingenting annet enn å spørre: finnes det en bedre vei til $v$ via denne kanten? Hvis ja, ta den.")}</div>
          </div>
  );
}

export const LECTURE10 = {
  no: "10", title: "Korteste vei fra én til alle (ordinært eksamenspensum)", oversikt: Oversikt10, themes: [
    {
      id: 1, title: "DAG-Shortest-Paths", C: function T10t2() {
        return (
          <div>
            <h3>RELAX: én kant om gangen</h3>
            <p>{rt("RELAX sjekker én kant $u \\to v$. Er det kortere å komme til $v$ via $u$, oppdaterer vi $v.d$ og $v.\\pi$. Dette er hele byggeklossen i alle tre algoritmene.")}</p>
            <PseudoBlock title="INITIALIZE-SINGLE-SOURCE(G, s)" lines={["for each vertex v ∈ V", "  v.d = ∞", "  v.π = NIL", "s.d = 0"]} />
            <SimRelax />
            <div className="rule"><b>Faktisk avstand og estimat.</b> {rt("$\\delta(s, v)$ er den faktiske korteste avstanden. $v.d$ er algoritmens estimat, og det kan være for stort. $v.d$ blir aldri mindre enn $\\delta(s, v)$, og til slutt er $v.d = \\delta(s, v)$.")}</div>
            <Fordyp tittel="Fordyp: bevis for at estimatet er en øvre grense (Z4)">
              <p>{rt("Vi viser $v.d \\ge \\delta(s, v)$ for alle $v$ til enhver tid. Induksjon over RELAX-kallene.")}</p>
              <ol>
                <li>{rt("Start: $s.d = 0 \\ge \\delta(s, s)$, fordi den tomme stien har vekt 0. For alle andre noder er $v.d = \\infty \\ge \\delta(s, v)$.")}</li>
                <li>{rt("Steg: anta $u.d \\ge \\delta(s, u)$ før RELAX(u, v). Etter RELAX er $v.d = \\min(v.d,\\ u.d + w(u, v))$. Da er $u.d + w(u, v) \\ge \\delta(s, u) + w(u, v) \\ge \\delta(s, v)$ ved trekantulikheten.")}</li>
                <li>{rt("Hvis $\\delta(s, u) = \\infty$, er $u.d = \\infty$, og RELAX endrer ingenting. Hvis $\\delta(s, v) = -\\infty$, holder ulikheten uansett.")}</li>
                <li>{rt("Verdien $v.d$ kan bare bli mindre, og ulikheten holder etterpå også.")}</li>
              </ol>
            </Fordyp>

            <h3>Koblingen til dynamisk programmering (J10)</h3>
            <p>{rt("Vi bygger algoritmen opp steg for steg, slik foreleseren gjør i lysarkene 30–57. Grafen er asyklisk, og vi lar grafen være sin egen delinstansgraf.")}</p>
            <ol>
              <li>{rt("Vi vil finne $\\delta(s, v)$ for alle noder $v$. Anta induktivt at vi har funnet $\\delta(s, u)$ for alle inn-naboer $u$ til $v$.")}</li>
              <li>{rt("Den korteste veien til $v$ må komme via en av inn-naboene $u$. Derfor er $\\delta(s, v) = \\min\\{\\delta(s, u) + w(u, v)\\}$, minimum over alle inn-naboer $u$.")}</li>
              <li>{rt("Vi lagrer svarene som $u.d$. Da er $v.d = \\min\\{u.d + w(u, v)\\}$, og kravet er at $u.d$ er riktig før vi bruker den.")}</li>
              <li>{rt("Første forsøk på kode: sett $v.d = \\infty$, og gå gjennom alle kantene. Hver kant $(u, v)$ gir et mulig bedre tall for $v$.")}</li>
            </ol>
            <PseudoBlock title="Første forsøk (ikke riktig ennå)" lines={["for each vertex v", "  v.d = ∞", "for each edge (u, v) ∈ E", "  if v.d > u.d + w(u, v)", "    v.d = u.d + w(u, v)"]} />
            <ol start={5}>
              <li>{rt("Dette er riktig bare hvis $u.d$ er riktig når kanten $(u, v)$ sjekkes. Vi må derfor sikre en rekkefølge der $u.d$ beregnes før $v.d$.")}</li>
              <li>{rt("En topologisk sortering gir akkurat det. Alle inn-kanter til $u$ kommer før $u$, så $u.d$ er ferdig før vi bruker den.")}</li>
              <li>{rt("Grunntilfellet er $s.d = 0$. Induksjonen gir $\\delta(s, v) = v.d$ for alle $v$.")}</li>
              <li>{rt("Vi husker valget som gir minimum. Hvis $v.\\pi = u$ settes når $v.d$ oppdateres, får vi et korteste-vei-tre.")}</li>
            </ol>
            <PseudoBlock title="DAG-Shortest-Paths(G, w, s)" lines={["topologically sort G", "s.d = 0", "s.π = NIL", "for each vertex v except s", "  v.d = ∞", "  v.π = NIL", "for each vertex u, in topological order", "  for each vertex v ∈ G.Adj[u]", "    RELAX(u, v, w)"]} />
            <div className="rule"><b>Ut-kant-varianten.</b> {rt("Når $u$ er behandlet, sender vi $u.d$ videre langs ut-kantene med RELAX. Det er samme algoritme sett fra kanten, og det krever den samme topologiske rekkefølgen.")}</div>

            <h3>Simulering</h3>
            <SimDag />
            <div className="rule"><b>Hvorfor er negative kanter lov i en DAG?</b> {rt("En DAG har ingen sykler, så det finnes ingen negativ sykel som kan gjøre veien uendelig kort. Hver sti fra $s$ følger den topologiske rekkefølgen, og hver kant blir sjekket etter at den har fått sitt riktige $u.d$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("ut-kant-varianten er bare riktig når alle inn-kanter til $u$ er behandlet før $u$. Derfor krever DAG-Shortest-Paths en topologisk sortering.")}</div>
            <Fordyp tittel="Fordyp: korrekthet for DAG-Shortest-Paths (Z4)">
              <ol>
                <li>{rt("Påstand: når $u$ behandles (linje 3–5), er $u.d = \\delta(s, u)$, og verdien endres ikke senere.")}</li>
                <li>{rt("Hvis $u$ kommer før $s$ i den topologiske rekkefølgen, kan ikke $s$ nås fra $u$, og $\\delta(s, u) = \\infty$. Ingen kant kan gi $u$ en endelig verdi, så $u.d = \\infty$ er riktig.")}</li>
                <li>{rt("Hvis $u = s$: $s.d = 0 = \\delta(s, s)$, fordi DAG-en ikke har sykler.")}</li>
                <li>{rt("Ellers: en korteste vei til $u$ har en siste kant $(x, u)$. Siden $x$ kommer før $u$, er $x$ behandlet før $u$, og $x.d = \\delta(s, x)$ av induksjon. Da RELAX-es $(x, u)$ i $x$ sitt steg: $u.d \\le \\delta(s, x) + w(x, u) = \\delta(s, u)$. Sammen med $u.d \\ge \\delta(s, u)$ gir det likhet.")}</li>
                <li>{rt("Hver kant RELAX-es én gang, etter at tallet sitt er riktig. Negative vekter er derfor ikke noe problem. Det er sykler som gjør det, og de finnes ikke i en DAG.")}</li>
              </ol>
            </Fordyp>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="DAG-Shortest-Paths" code={[["1", "topologically sort G"], ["2", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["3", "for each u, in topsort order"], ["4", "  for each v ∈ G.Adj[u]"], ["5", "    RELAX(u, v, w)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "topologisk sortering", counts: ["1", "$\\Theta(V + E)$"], why: "DFS, som i forelesning 8" }, { line: "2", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang per node" }, { line: "3–4", code: "for hver u, og hver v", counts: ["$|V|$, og $|E|$ totalt", "—"], why: "hver kant sjekkes én gang" }, { line: "5", code: "RELAX", counts: ["$|E|$", "$\\Theta(1)$"], why: "konstant arbeid per kant" }]} sums={["[[blue:$\\Theta(V + E)$]] + [[purple:$\\Theta(V)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V + E)$]]"]} result="$\\Theta(V + E)$. Det er raskere enn Bellman-Ford, fordi vi bare går gjennom kantene én gang." />
          </div>
        );
      }
    },
    {
      id: 2, title: "Bellman-Ford", C: function T10t3() {
        return (
          <div>
            <div className="rule"><b>Idé (J8):</b> {rt("en korteste enkel vei har høyst $|V| - 1$ kanter. Etter runde $i$ har alle stier med høyst $i$ kanter fått riktig $d$. Derfor går vi gjennom alle kantene $|V| - 1$ ganger.")}</div>
            <SimBellmanFord />
            <div className="rule"><b>Negativ sykel:</b> {rt("hvis en kant fortsatt kan RELAX-es etter $|V| - 1$ runder, finnes det en negativ sykel som kan nås fra $s$. Da returnerer algoritmen FALSE.")}</div>
            <div className="rule"><b>Hvorfor virker den?</b> {rt("Etter $|V| - 1$ runder er alle $d$-verdiene riktige, hvis det ikke finnes noen negativ sykel som kan nås fra $s$. Den siste runden finner en negativ sykel hvis og bare hvis den finnes. Beviset står under.")}</div>
            <Fordyp tittel="Fordyp: korrekthet for Bellman-Ford (Z4)">
              <p><b>{rt("Lemma.")}</b> {rt("Etter $i$ runder er $v.d = \\delta(s, v)$ for alle $v$ som har en korteste vei med høyst $i$ kanter.")}</p>
              <ol>
                <li>{rt("Grunntilfelle $i = 0$: den eneste slike noden er $s$, og $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{rt("Induksjon: la $s = v_0, v_1, \\dots, v_k = v$ være en korteste vei med $k \\le i$ kanter. Etter $i - 1$ runder er $v_{k-1}.d = \\delta(s, v_{k-1})$, siden stien til $v_{k-1}$ har høyst $i - 1$ kanter. I runde $i$ RELAX-es $(v_{k-1}, v_k)$, så $v_k.d \\le \\delta(s, v_{k-1}) + w(v_{k-1}, v_k) = \\delta(s, v_k)$.")}</li>
                <li>{rt("Med $v.d \\ge \\delta(s, v)$ fra forrige fordyp gir dette likhet. Siden hver korteste enkel vei har høyst $|V| - 1$ kanter, er alle $d$-verdiene riktige etter $|V| - 1$ runder.")}</li>
              </ol>
              <p><b>{rt("Negativ sykel.")}</b> {rt("Anta at det finnes en negativ sykel $c = (v_0, \\dots, v_k = v_0)$ som kan nås fra $s$. Alle $v_i$ har endelig $d$ etter $|V| - 1$ runder, siden hver er nåbar via en enkel sti. Hvis kontrollrunden ikke finner noen kant som kan RELAX-es, gjelder $v_i.d \\le v_{i-1}.d + w(v_{i-1}, v_i)$ for alle kantene i $c$. Summen over sykelen gir $0 \\le \\sum w(c) < 0$, som er en motsigelse. Altså må kontrollrunden returnere FALSE.")}</p>
              <p>{rt("Omvendt: hvis det ikke finnes noen negativ sykel som kan nås fra $s$, gir $\\delta(s, \\cdot)$ en løsning som ingen kant kan forbedre. Derfor returnerer kontrollrunden TRUE.")}</p>
            </Fordyp>
            <h3>Kjøretid (J8)</h3>
            <RuntimeDerivation title="Bellman-Ford" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2", "for i = 1 to |V| − 1"], ["3", "  for each edge (u, v)"], ["4", "    RELAX(u, v, w)"], ["5", "for each edge (u, v)"], ["6", "  if v.d > u.d + w(u, v)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang, en node av gangen" }, { line: "2", code: "for i", counts: ["$|V| - 1$", "—"], why: "én runde per iterasjon" }, { line: "3", code: "for each edge", counts: ["$(|V| - 1) \\cdot |E|$", "—"], why: "alle kantene i hver runde" }, { line: "4", code: "RELAX", counts: ["$(|V| - 1) \\cdot |E|$", "$\\Theta(1)$"], why: "konstant arbeid per kant" }, { line: "5–6", code: "kontrollrunden", counts: ["$|E|$", "$\\Theta(1)$"], why: "én gang per kant" }]} sums={["[[blue:$\\Theta(V)$]] + [[orange:$(|V| - 1) \\cdot |E| \\cdot \\Theta(1)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V \\cdot E)$]]"]} result="$\\Theta(VE)$. Boka oppgir bare den øvre grensen $O(VE)$, og det er nok for analysen." />
            <div className="rule"><b>Huskeregel:</b> Bellman-Ford er $\\Theta(VE)$. Den tåler negative kanter, og oppdager negative sykler som kan nås fra $s$.</div>
            <div className="rule"><b>Eksamensoppgaver:</b> {rt("de er samlet under «Relevante eksamensoppgaver».")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Dijkstras algoritme", C: function T10t4() {
        return (
          <div>
            <div className="rule"><b>Idé (J11):</b> {rt("ta alltid ut noden med lavest estimat $d$ fra $Q$. Den er ferdig, og vi kan sende estimatet videre langs ut-kantene. Når en node er i $S$, endrer ikke $d$ seg igjen.")}</div>
            <SimDijkstra />
            <div className="rule"><b>Grådig:</b> {rt("Dijkstra velger alltid den lokalt beste noden, den med lavest $d$ i $Q$, og låser den i $S$ for alltid. Et valg som ser best ut nå, blir aldri angret. Dette fungerer bare når kantene ikke er negative.")}</div>
            <div className="rule"><b>Dijkstra og Prim er forskjellige.</b> {rt("Begge tar ut noden med lavest nøkkel fra en prioritetskø, og begge bruker en binær haug med samme kjøretid. Nøkkelen er ulik. Prim: $\\text{key}[v] = w(\\pi(v), v)$, vekten av én kant som kobler $v$ til treet. Dijkstra: $v.d = u.d + w(u, v)$, den totale lengden av veien fra $s$. Prim finner et minimalt spenntre. Dijkstra finner et korteste-vei-tre fra $s$.")}</div>
            <Fordyp tittel="Fordyp: korrekthet for Dijkstra (Z4)">
              <p><b>{rt("Invariant.")}</b> {rt("Hver node $v$ i $S$ har $v.d = \\delta(s, v)$.")}</p>
              <ol>
                <li>{rt("Start: $S = \\emptyset$, og invarianten holder trivielt.")}</li>
                <li>{rt("Anta at $u$ er den første noden som legges i $S$ med $u.d \\neq \\delta(s, u)$. Siden $u.d \\ge \\delta(s, u)$, er $u.d > \\delta(s, u)$. Hvis $\\delta(s, u) = \\infty$, er $u.d = \\infty$, og da er $u$ ikke nåbar. Vi kan derfor anta at $\\delta(s, u)$ er endelig.")}</li>
                <li>{rt("Ta en korteste vei fra $s$ til $u$. Den går først ut av $S$ i en kant $(x, y)$, med $x \\in S$ og $y \\notin S$. Da er $x.d = \\delta(s, x)$, og når $x$ ble behandlet, ble $y$ RELAX-et: $y.d \\le \\delta(s, x) + w(x, y) = \\delta(s, y)$.")}</li>
                <li>{rt("Her brukes at kantene er ikke-negative: $\\delta(s, y) \\le \\delta(s, u)$, fordi resten av stien fra $y$ til $u$ har vekt $\\ge 0$. Altså er $y.d \\le \\delta(s, y) \\le \\delta(s, u) < u.d$.")}</li>
                <li>{rt("Men $y$ er i $Q$ og har mindre $d$ enn $u$. Det strider mot at EXTRACT-MIN tok $u$. Altså er $u.d = \\delta(s, u)$, og invarianten holder.")}</li>
              </ol>
              <p>{rt("Steg 4 er det som bryter med negative kanter. Da kan $\\delta(s, y) > \\delta(s, u)$, og argumentet holder ikke.")}</p>
            </Fordyp>
            <div className="rule"><b>Hvorfor virker det?</b> {rt("noden med lavest $d$ i $Q$ kan ikke få en kortere vei senere, siden alle andre noder har $d$ minst like stor, og kantene ikke er negative. Beviset er over.")}</div>
            <h3>Negative kanter ødelegger det</h3>
            <SimDijkFail />
            <div className="warn"><b>Snubletråd:</b> {rt("Dijkstra krever at alle kantene har vekt $\\ge 0$. Med en negativ kant kan en node som allerede er i $S$ få en kortere vei senere.")}</div>
            <h3>Kjøretid (J11)</h3>
            <RuntimeDerivation title="Dijkstra med binær haug" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2–3", "S = ∅, Q = ∅"], ["4–5", "for each u: INSERT(Q, u)"], ["6", "while Q ≠ ∅"], ["7", "u = EXTRACT-MIN(Q)"], ["8", "S = S ∪ {u}"], ["9–10", "for each v: RELAX(u, v, w)"], ["11–12", "if RELAX decreased v.d: DECR-KEY"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2–3": "purple", "4–5": "teal", "6": "orange", "7": "pink", "8": "green", "9–10": "amber", "11–12": "sky" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang" }, { line: "4–5", code: "INSERT(Q, u)", counts: ["$|V|$", "$O(\\lg V)$"], why: "én innsetting per node" }, { line: "6–7", code: "EXTRACT-MIN", counts: ["$|V|$", "$O(\\lg V)$"], why: "én uttak per node" }, { line: "9–10", code: "RELAX", counts: ["$|E|$", "$\\Theta(1)$"], why: "én sjekk per kant" }, { line: "11–12", code: "DECR-KEY", counts: ["$\\le |E|$", "$O(\\lg V)$"], why: "høyst én nedjustering per kant" }]} sums={["[[teal:$|V| \\cdot O(\\lg V)$]] + [[pink:$|V| \\cdot O(\\lg V)$]] + [[sky:$|E| \\cdot O(\\lg V)$]] = [[green:$O((V + E) \\lg V) = O(E \\lg V)$]]"]} result="$O(E \\lg V)$ med binær haug, og $O(V \\lg V + E)$ med Fibonacci-haug. Mekanikken i Fibonacci-hauger trenger du ikke kunne. Det er bare kjøretiden du skal kjenne." />
            <div className="rule"><b>Eksamensoppgaver:</b> {rt("de er samlet under «Relevante eksamensoppgaver».")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Relevante eksamensoppgaver", numbered: false, beskrivelse: "Oppgaver fra tidligere eksamen om Bellman-Ford og Dijkstra.", C: function T10t5() {
        return (
          <div>
            <p>{rt("Oppgavene er fra tidligere eksamener og dekker Bellman-Ford og Dijkstra. Svar først, og se løsningen etterpå.")}</p>
            <ExamSection ids={["e22d-10", "e25d-11"]} title="Eksamensoppgaver for forelesning 10" />
          </div>
        );
      }
    },
    {
      id: 5, title: "Relevante øvingsoppgaver", numbered: false, beskrivelse: "Ingen øvingsoppgaver er registrert for forelesning 10 ennå.", C: function T10t6() {
        return (
          <div>
            <p>{rt("Det er ingen øvingsoppgaver registrert for forelesning 10 ennå.")}</p>
          </div>
        );
      }
    },
    {
      id: 6, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, algoritmer, sammenligning og vanlige feil.", C: function T10t7() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>RELAX</b><div className="small">{rt("Sjekk om kanten u → v gir en kortere vei til v. Hvis ja, oppdater v.d og v.π.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Negativ sykel</b><div className="small">{rt("En sykel med negativ sum. Hvis den kan nås fra s, er avstanden til nodene etter den −∞.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Trekantulikhet</b><div className="small">{rt("$\\delta(s, v) \\le \\delta(s, u) + w(u, v)$.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Korteste-vei-tre</b><div className="small">{rt("Pilene $v.\\pi$ danner treet av korteste veier fra $s$.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Forutsetning</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>DAG-Shortest-Paths</b></td><td>{rt("DAG (topologisk sortering)")}</td><td>{rt("$\\Theta(V + E)$")}</td></tr>
                <tr><td><b>Bellman-Ford</b></td><td>{rt("ingen negative sykler som kan nås fra s (ellers oppdager den dem)")}</td><td>{rt("$\\Theta(VE)$")}</td></tr>
                <tr><td><b>Dijkstra</b></td><td>{rt("alle kanter ≥ 0")}</td><td>{rt("$O(E \\lg V)$ med binær haug")}</td></tr>
              </tbody>
            </table>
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
              <li><b>Negativ sykel som ikke kan nås fra s:</b> {rt("nodene i sykelen får $d = \\infty$, og de påvirker ikke de andre nodene. Bellman-Ford returnerer TRUE, og $d$ er riktig for alle nodene som kan nås fra $s$.")}</li>
              <li><b>Glem topologisk sortering:</b> {rt("DAG-SP må ha nodene i topologisk rekkefølge. Ellers er ikke $u.d$ riktig når vi bruker den.")}</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> {rt("jo færre forutsetninger, jo tregere algoritme. DAG er raskest, Dijkstra er rask, og Bellman-Ford tåler mest.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_10 = LECTURE10;
