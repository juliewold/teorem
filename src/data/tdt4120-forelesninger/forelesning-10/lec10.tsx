// Migrert fra TDT4120-artifacten (40-lec10.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimBellmanFord, SimDag, SimDijkFail, SimDijkstra, SimNegSykel, SimPathRebuild, SimRelax } from "./lec10-sim";
import { MstPseudo } from "../forelesning-09/lec9";

// ---------- Forelesning 10: Korteste vei fra én node (ordinært eksamenspensum) ----------
// Pensum: Kap. 22 (Single-source shortest paths): 22.1 Bellman-Ford, 22.2 (kort), 22.3 Dijkstra, og korteste-vei-tre (22.4 DAG).
// Læringsmål J1–J11. Dijkstra kommer med kjøretid for både binær haug og Fibonacci-haug.

export const LECTURE10 = {
  no: "10", title: "Korteste vei fra én node (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Negative vekter og sykler", C: function T10t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Relax, Dijkstra, DAG-Shortest-Paths og Bellman-Ford med kjøretid (J6, J8–J11). Finne negativ sykel med Bellman-Ford.")}</div><div><b>Må forstå:</b> {rt("Egenskapene til korteste veier (J7). Korteste enkle vei kan finnes selv om en negativ sykel gjør korteste vei ubestemt (J3). Reduksjonen mellom korteste og lengste enkle vei (J4).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Hvordan Fibonacci-hauger fungerer.")}</div></div>
            <div className="rule"><b>Vei og vekt:</b> {rt("en [[teal:sti]] er en rekke kanter etter hverandre. [[amber:Vekten]] er summen av kantvektene. Den [[teal:korteste veien]] fra [[teal:$s$]] til [[pink:$v$]] er den stien med minst vekt. Vi skriver [[amber:$\\delta(s, v)$]] (les: delta) for denne vekten. Finnes det ingen sti, er $\\delta(s, v) = \\infty$.")}</div>
            <table className="tab">
              <thead><tr><th>Variant</th><th>Spørsmål</th></tr></thead>
              <tbody>
                <tr><td><b>Single-source</b></td><td>korteste vei fra <span className="c-teal">s</span> til alle andre noder (denne forelesningen)</td></tr>
                <tr><td><b>Single-destination</b></td><td>korteste vei fra alle noder til t (snu kantene, og kjør en single-source-algoritme fra t)</td></tr>
                <tr><td><b>Single-pair</b></td><td>korteste vei fra s til t (løses også av single-source)</td></tr>
                <tr><td><b>All-pairs</b></td><td>korteste vei fra alle noder til alle andre (forelesning 11)</td></tr>
              </tbody>
            </table>
            <h3>Negative kanter og negative sykler</h3>
            <p>{rt("En kant kan ha negativ vekt, og det er lov. Problemet er en [[purple:negativ sykel]]: en sykel der summen av vektene er negativ. Da kan vi gå rundt den igjen og igjen, og vekten blir stadig lavere. Da finnes det ingen korteste vei til noder etter sykelen.")}</p>
            <SimNegSykel />
            <div className="warn"><b>Snubletråd:</b> {rt("hvis det finnes en negativ sykel på en vei fra [[teal:$s$]] til [[pink:$v$]], er $\\delta(s, v)$ ikke veldefinert. Den korteste enkle stien finnes likevel alltid, men vi kan ikke finne den i polynomisk tid (med mindre $P = NP$).")}</div>
            <div className="rule"><b>Uten negative sykler:</b> {rt("den korteste veien er alltid en enkel sti, altså uten gjentatte noder. Med negative sykler finnes det ingen korteste sti i vanlig forstand, fordi vi kan gå rundt sykelen uendelig mange ganger.")}</div>
            <div className="rule"><b>Reduksjon (J4):</b> {rt("bytter vi fortegn på alle vekter, blir korteste enkle vei til lengste enkle vei, og omvendt. Dermed er de to problemene like vanskelige.")}</div>
            <h3>Viktige egenskaper</h3>
            <ul className="plain">
              <li><b>Trekantulikhet:</b> {rt("$\\delta(s, v) \\le \\delta(s, u) + w(u, v)$ for hver kant $(u, v)$.")}</li>
              <li><b>Øvre grense:</b> {rt("[[amber:$d$]]$[v]$ er alltid minst $\\delta(s, v)$, og [[amber:$d$]]$[v]$ kan bare bli mindre.")}</li>
              <li><b>Ingen sti:</b> {rt("hvis [[pink:$v$]] ikke kan nås fra [[teal:$s$]], er [[amber:$d$]]$[v] = \\infty$ hele tiden.")}</li>
            </ul>
          </div>
        );
      }
    },
    {
      id: 2, title: "RELAX og korteste-vei-tre", C: function T10t2() {
        return (
          <div>
            <div className="rule"><b>Hver node får to felt:</b> {rt("[[amber:$d$]]$[v]$ er avstandsestimatet til [[pink:$v$]], og [[sky:$\\pi$]]$[v]$ er forelderen til [[pink:$v$]] på veien. I start er [[amber:$d$]]$[s] = 0$, og alle andre har [[amber:$d = \\infty$]] og $\\pi = $ NIL.")}</div>
            <div className="rule"><b>RELAX</b> {rt("av kanten ([[blue:$u$]], [[pink:$v$]]) med vekt [[orange:$w$]]: hvis vi kan komme kortere til [[pink:$v$]] via [[blue:$u$]], oppdaterer vi [[amber:$d$]]$[v]$ og [[sky:$\\pi$]]$[v]$.")}</div>
            <MstPseudo lines={["RELAX(u, v, w)", "  if v.d > u.d + w(u, v)", "    v.d = u.d + w(u, v)", "    v.π = u"]} />
            <SimRelax />
            <div className="rule"><b>Huskeregel:</b> {rt("[[amber:$d$]] kan bare bli mindre, aldri større. Det er grunnen til at algoritmene konvergerer.")}</div>
            <h3>Korteste-vei-tre</h3>
            <p>{rt("Når [[amber:$d$]] er riktig for alle nodene, peker [[sky:$\\pi$]]-pilene på et tre av korteste veier fra [[teal:$s$]]. Dette treet er et [[sky:korteste-vei-tre]], og det er ikke nødvendigvis det samme som et minimalt spenntre.")}</p>
            <ul className="plain">
              <li><b>Path-relaxation:</b> {rt("relaxer vi kantene på en korteste sti $\\langle v_0, \\ldots, v_k \\rangle$ fra $v_0$ til $v_k$ i riktig rekkefølge, blir [[amber:$d$]]$[v_k]$ lik $\\delta(s, v_k)$. Det gjelder selv om andre kanter er relaxet i mellom.")}</li>
              <li><b>Konvergens:</b> {rt("når [[amber:$d$]]$[v]$ er riktig, blir den ikke endret igjen.")}</li>
            </ul>
          </div>
        );
      }
    },
    {
      id: 3, title: "Bellman-Ford", C: function T10t3() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> {rt("relaks alle kantene $|V| - 1$ ganger, i samme rekkefølge hver gang. En enkel vei har høyst $|V| - 1$ kanter, så etter $|V| - 1$ runder er alle [[amber:$d$]] riktige, hvis det ikke finnes negative sykler.")}</div>
            <SimBellmanFord />
            <div className="rule"><b>Negativ sykel:</b> {rt("i kontrollrunden relaxer vi alle kantene én gang til. Hvis en [[amber:$d$]] fortsatt kan bli mindre, finnes det en negativ sykel. Algoritmen returnerer da FALSE.")}</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="Bellman-Ford" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2", "for i = 1 to |V| − 1"], ["3", "  for each edge (u, v)"], ["4", "    RELAX(u, v, w)"], ["5", "for each edge (u, v)"], ["6", "  if v.d > u.d + w(u, v)"], ["7", "    return FALSE"], ["8", "return TRUE"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green", "7": "amber", "8": "sky" }} rows={[{ line: "1", code: "INITIALIZE", counts: ["$\\Theta(V)$"], why: "alle noder får [[amber:$d$]] = ∞, og [[teal:$s$]] får 0" }, { line: "2", code: "for i = 1 to |V| − 1", counts: ["$|V| - 1$"], why: "én runde per gang" }, { line: "3", code: "for each edge (u, v)", counts: ["$(|V| - 1) \\cdot |E|$"], why: "alle kantene i hver runde" }, { line: "4", code: "RELAX(u, v, w)", counts: ["$(|V| - 1) \\cdot |E|$"], why: "konstant arbeid per kant" }, { line: "5", code: "for each edge (u, v)", counts: ["$|E|$"], why: "én ekstra sjekk per kant" }, { line: "6", code: "if v.d > u.d + w(u, v)", counts: ["$|E|$"], why: "én test per kant" }, { line: "7", code: "return FALSE", counts: ["0 eller 1"], why: "bare hvis det finnes en negativ sykel" }, { line: "8", code: "return TRUE", counts: ["0 eller 1"], why: "ellers" }]} sums={["[[blue:$\\Theta(V)$]] + [[orange:$(|V| - 1) \\cdot |E|$]] + [[pink:$\\Theta(E)$]] = $\\Theta(VE)$"]} result="$O(VE)$. Hver av de $|V| - 1$ rundene sjekker alle $|E|$ kantene." />
            <div className="rule"><b>Beste tilfelle med tidlig stopp:</b> {rt("hvis vi stopper når ingen [[amber:$d$]] endres i en runde, kan det bli én runde. Da er kjøretiden $\\Theta(V + E)$, som er $\\Theta(E)$ når alle nodene kan nås.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("Bellman-Ford er $O(VE)$. Den er tregere enn Dijkstra, men tåler negative kanter og oppdager negative sykler.")}</div>
            <ExamSection ids={["e22d-10"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "DAG-Shortest-Paths", C: function T10t4() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> {rt("i en DAG (rettet, asyklisk graf) finnes ingen sykler. Sorter nodene [[teal:topologisk]] (forelesning 8), og relax kantene ut fra hver node i den rekkefølgen. Da er alle innkanter til en node sjekket før vi kommer til noden.")}</div>
            <div className="rule"><b>Topologisk rekkefølge:</b> {rt("alle kanter går framover i listen. Det finner vi med DFS, og den tar $\\Theta(V + E)$ (forelesning 8).")}</div>
            <SimDag />
            <h3>Kobling til dynamisk programmering</h3>
            <p>{rt("Avstanden til [[pink:$v$]] er minimum av avstanden til forelderen [[blue:$u$]] pluss vekten på kanten fra [[blue:$u$]]. Det er en rekurrens, på samme måte som i forelesning 6. Den topologiske rekkefølgen sørger for at delinstansene er løst før de brukes.")}</p>
            <div className="warn"><b>Snubletråd:</b> rekkefølgen må være topologisk. Ellers kan en node bli brukt før den er riktig beregnet.</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="DAG-Shortest-Paths" code={[["1", "topologisk sortering"], ["2", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["3", "for each u i topologisk rekkefølge"], ["4", "  for each v in G.Adj[u]"], ["5", "    RELAX(u, v, w)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "topologisk sortering", counts: ["$\\Theta(V + E)$"], why: "DFS, som i forelesning 8" }, { line: "2", code: "INITIALIZE", counts: ["$\\Theta(V)$"], why: "én gang per node" }, { line: "3", code: "for each u", counts: ["$\\Theta(V)$"], why: "én gang per node" }, { line: "4", code: "for each v in G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $|E|$" }, { line: "5", code: "RELAX(u, v, w)", counts: ["$\\Theta(E)$"], why: "konstant arbeid per kant" }]} sums={["[[blue:$\\Theta(V + E)$]] + [[purple:$\\Theta(V)$]] + [[teal:$\\Theta(V)$]] + [[orange:$\\Theta(E)$]] + [[pink:$\\Theta(E)$]] = $\\Theta(V + E)$"]} result="$\\Theta(V + E)$. Hver node og hver kant behandles én gang." />
            <div className="rule"><b>Huskeregel:</b> {rt("i en DAG trenger vi ingen Dijkstra og ingen Bellman-Ford. Én gjennomgang i topologisk rekkefølge er nok, og det gjelder også med negative vekter.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "Dijkstra", C: function T10t5() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> {rt("[[teal:$S$]] er noder der [[amber:$d$]] er ferdig. Ta ut noden [[blue:$u$]] med lavest [[amber:$d$]] fra [[orange:$Q$]] (prioritetskøen), legg den i [[teal:$S$]], og relaks kantene ut fra [[blue:$u$]]. Valget av neste node er alltid den første i køen.")}</div>
            <SimDijkstra />
            <div className="warn"><b>Viktig:</b> {rt("Dijkstra antar at en node med lavest [[amber:$d$]] er ferdig. En negativ kant kan senere gi en lavere verdi, og da bryter antagelsen. Se eksemplet under.")}</div>
            <h3>Dijkstra med negativ kant</h3>
            <p>{rt("Dette eksempelet viser hvorfor Dijkstra må ha ikke-negative kanter. Vi tar ut [[teal:$a$]] for tidlig.")}</p>
            <SimDijkFail />
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="Dijkstra" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2", "S = ∅"], ["3", "Q = G.V"], ["4", "while Q ≠ ∅"], ["5", "u = EXTRACT-MIN(Q)"], ["6", "S = S ∪ {u}"], ["7", "for each v in G.Adj[u]"], ["8", "if v.d > u.d + w(u, v)"], ["9", "v.d = …; v.π = u"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green", "7": "amber", "8": "sky", "9": "blue" }} rows={[{ line: "1", code: "INITIALIZE", counts: ["$\\Theta(V)$"], why: "én gang per node" }, { line: "2", code: "S = ∅", counts: ["1"], why: "kjøres én gang" }, { line: "3", code: "Q = G.V", counts: ["$\\Theta(V)$"], why: "én gang per node" }, { line: "4", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per node som tas ut, pluss én som stopper" }, { line: "5", code: "EXTRACT-MIN(Q)", counts: ["$|V| \\cdot \\Theta(\\lg V)$"], why: "én uttak per node, og hvert koster $\\lg V$ i en binær haug" }, { line: "6", code: "S = S ∪ {u}", counts: ["$|V|$"], why: "én gang per node" }, { line: "7", code: "for each v in G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "8", code: "if v.d > u.d + w(u, v)", counts: ["$\\Theta(E)$"], why: "én test per kant" }, { line: "9", code: "v.d = …; v.π = u", counts: ["$\\le |E| \\cdot O(\\lg V)$"], why: "høyst én nedjustering per kant, og hver koster $\\lg V$ i en binær haug" }]} sums={["[[pink:$\\Theta(V \\lg V)$]] + [[amber:$\\Theta(E)$]] + [[blue:$O(E \\lg V)$]] = $O(E \\lg V)$"]} result="$O(E \\lg V)$ med binær haug. Med Fibonacci-haug, som pensum nevner, blir det $O(V \\lg V + E)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne." />
            <div className="rule"><b>Huskeregel:</b> {rt("Dijkstra er rask fordi hver node tas ut én gang, og hver kant relakses høyst én gang. Den krever ikke-negative kanter.")}</div>
            <ExamSection ids={["e25d-11"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Sti, sammenligning og feil", C: function T10t6() {
        return (
          <div>
            <h3>Sti fra forelderne</h3>
            <div className="rule"><b>Sti fra π:</b> {rt("hvis vi har [[sky:$\\pi$]] for alle nodene, kan vi skrive ut stien til [[pink:$v$]]. Vi følger pilene bakover til [[teal:$s$]], og skriver ut i motsatt rekkefølge.")}</div>
            <SimPathRebuild />
            <h3>Hvilken algoritme?</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Negative kanter</th><th>Negative sykler</th><th>Når den passer</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>BFS</b> (forelesning 8)</td><td>{rt("[[red:nei]]")}</td><td>{rt("[[red:nei]]")}</td><td>alle kanter har samme vekt</td><td>{rt("$\\Theta(V + E)$")}</td></tr>
                <tr><td><b>DAG-Shortest-Paths</b></td><td>{rt("[[green:ja]]")}</td><td>{rt("[[green:ikke mulig]], fordi en DAG ikke har sykler")}</td><td>grafen er rettet og asyklisk</td><td>{rt("$\\Theta(V + E)$")}</td></tr>
                <tr><td><b>Dijkstra</b></td><td>{rt("[[red:nei]]")}</td><td>{rt("[[red:nei]]")}</td><td>{rt("alle kanter har vekt $\\ge 0$")}</td><td>{rt("$O(E \\lg V)$")}</td></tr>
                <tr><td><b>Bellman-Ford</b></td><td>{rt("[[green:ja]]")}</td><td>{rt("[[green:oppdager dem]]")}</td><td>vilkårlige vekter, og du vil oppdage negative sykler</td><td>{rt("$O(VE)$")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> {rt("velg den raskeste algoritmen som tåler vektene dine. Ingen negative kanter gir Dijkstra. Negative kanter og en DAG gir DAG-Shortest-Paths. Negative kanter ellers gir Bellman-Ford.")}</div>
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T10t7() {
        return (
          <div>
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>Vekt</b></td><td>{rt("summen av kantvektene på en sti. Kant-vekten kan være negativ.")}</td></tr>
                <tr><td><b>{rt("$\\delta(s, v)$")}</b></td><td>{rt("korteste vei fra [[teal:$s$]] til [[pink:$v$]]. $\\infty$ hvis det ikke finnes noen vei.")}</td></tr>
                <tr><td><b>{rt("[[amber:$d$]]")}</b></td><td>{rt("beste estimat på avstanden. Starter med ∞, og kan bare bli mindre.")}</td></tr>
                <tr><td><b>{rt("[[sky:$\\pi$]]")}</b></td><td>{rt("forelderen til noden på den beste veien. Pilene danner et tre.")}</td></tr>
                <tr><td><b>RELAX</b></td><td>{rt("sjekk om kanten [[blue:$u$]] → [[pink:$v$]] gir kortere vei til [[pink:$v$]]. Hvis ja, oppdater [[amber:$d$]]$[v]$ og [[sky:$\\pi$]]$[v]$.")}</td></tr>
              </tbody>
            </table>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Beste</th><th>Gjennomsnittlig</th><th>Verste</th></tr></thead>
              <tbody>
                <tr><td><b>DAG-Shortest-Paths</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V + E)$")}</td></tr>
                <tr><td><b>Dijkstra</b> (binær haug)</td><td>{rt("$O(E \\lg V)$")}</td><td>{rt("$O(E \\lg V)$")}</td><td>{rt("$O(E \\lg V)$")}</td></tr>
                <tr><td><b>Bellman-Ford</b></td><td>{rt("$\\Theta(E)$ med tidlig stopp")}</td><td>{rt("$O(VE)$")}</td><td>{rt("$O(VE)$")}</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Dijkstra:</b> {rt("sett [[amber:$d$]]$[s] = 0$. Ta ut den minste i [[orange:$Q$]], og relax alle kanter ut fra den. Gjenta til køen er tom.")}</li>
              <li><b>Bellman-Ford:</b> {rt("relax alle kanter, $|V| - 1$ ganger. Sjekk så én gang til. Hvis en kant fortsatt kan forbedres, finnes det en negativ sykel.")}</li>
              <li><b>DAG:</b> {rt("sorter topologisk. Relax kantene ut fra hver node i den rekkefølgen.")}</li>
              <li><b>Stien:</b> {rt("følg [[sky:$\\pi$]] bakover fra målnoden til [[teal:$s$]], og snu rekkefølgen.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Dijkstra med negativ kant:</b> {rt("feil, selv om grafen ikke har negative sykler. Bruk Bellman-Ford.")}</li>
              <li><b>Negativ sykel på veien:</b> {rt("$\\delta(s, v) = -\\infty$. Det finnes ingen korteste vei å finne.")}</li>
              <li><b>Bellman-Ford med tidlig stopp:</b> {rt("beste tilfelle er $\\Theta(E)$, verste tilfelle er fortsatt $O(VE)$.")}</li>
              <li><b>Lengste vei:</b> {rt("snu fortegnet og bruk Bellman-Ford, men det feiler hvis en positiv sykel kan brukes på veien. Problemet er NP-hardt.")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_10 = LECTURE10;

