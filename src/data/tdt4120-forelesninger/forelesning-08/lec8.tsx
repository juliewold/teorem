// Migrert fra TDT4120-artifacten (36-lec8.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimRepr } from "./lec8-grafrepresentasjon";
import { SimBFS, SimBFSTree, SimDFS, SimDFSTree } from "./lec8-tegning";
import { SimDFSStack } from "./lec8-dfs-stakk";
import { SimTopoV2 } from "./lec8-topologisk";
import { SimSCC } from "../forelesning-12/sim-ekstra";

// ---------- Forelesning 8: Traversering av grafer (ordinært eksamenspensum) ----------
// Pensum: Innledningen til del VI, Kap. 20 (Elementary graph algorithms) og appendiks F.
// Læringsmål H1–H9. Temaene følger pensumets rekkefølge: grafer, generell traversering, BFS, DFS, topologisk sortering, SCC.
// Hvert eksamenskort kommer først når begrepene det bruker er innført.

export const LECTURE8 = {
  no: "8", title: "Traversering av grafer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Grafrepresentasjoner", C: function T8t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("BFS og korteste vei uten vekter (H2). DFS med d- og f-tider, parentesteoremet og kantklassifisering (H3–H4). Topologisk sortering (H5) og sterkt sammenhengende komponenter (H6).")}</div><div><b>Må forstå:</b> {rt("Grafrepresentasjoner (H1). DFS med stakk (H7). Traverseringstrær og traversering med vilkårlig prioritetskø (H8–H9).")}</div></div>
            <SimRepr />
            <div className="rule"><b>Graf G = (V, E):</b> V er nodene (vertices), og E er kantene (edges). I en <b>urettet</b> graf går kanten begge veier. I en <b>rettet</b> graf har kanten en retning, og tegnes med en pil.</div>
            <div className="rule"><b>Sti:</b> en følge av kanter der hver kant starter der den forrige sluttet. <b>Sykel:</b> en sti som starter og slutter i samme node.</div>
            <div className="rule"><b>Nabo:</b> {rt("[[pink:$v$]] er nabo til [[blue:$u$]] hvis det finnes en kant mellom dem. Antall naboer er gradtallet $\\deg u$.")}</div>
            <h3>To måter å lagre en graf på</h3>
            <table className="tab">
              <thead><tr><th></th><th>Nabolister</th><th>Nabomatrise</th></tr></thead>
              <tbody>
                <tr><td><b>Plass</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V^2)$")}</td></tr>
                <tr><td><b>{rt("Finnes kanten [[blue:$u$]]–[[pink:$v$]]?")}</b></td><td>{rt("$O(\\deg u)$")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>{rt("Gå gjennom naboene til [[blue:$u$]]")}</b></td><td>{rt("$\\Theta(\\deg u)$")}</td><td>{rt("$\\Theta(V)$")}</td></tr>
              </tbody>
            </table>
            <p>{rt("[[sky:Nabolister]]: hver node har en liste over sine naboer. [[sky:Nabomatrise]]: en tabell der rad [[blue:$u$]] og kolonne [[pink:$v$]] er 1 hvis det finnes en kant.")}</p>
            <div className="rule"><b>Urettet graf:</b> {rt("nabomatrisen er symmetrisk, så $A[u, v] = A[v, u] = 1$ for hver kant.")}</div>
            <div className="rule"><b>Eksempel: grafen i figuren over</b> er rettet, med 6 noder og 8 kanter.</div>
            <div className="rule">
              {rt("Nabolister: én liste per node, så 8 elementer pluss 6 hoder: $8 + 6 = 14$ plasser.")}<br />
              {rt("Matrise: $6 \\cdot 6 = 36$ celler, der bare 8 er 1-ere.")}
            </div>
            <div className="rule"><b>Huskeregel:</b> {rt("nabolister er $\\Theta(V + E)$ og passer til traversering. Matrisen er $\\Theta(V^2)$ og passer til raske oppslag av kanter.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "Generell traversering", C: function T8t2() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> {rt("hold en mengde [[orange:$Q$]] med noder vi har oppdaget, men ikke behandlet. Ta ut én node, sjekk naboene, og legg til de som er nye. Hvilken node vi tar ut, bestemmer algoritmen.")}</div>
            <table className="tab">
              <thead><tr><th>Mengden er</th><th>Den som tas ut er</th><th>Algoritme</th></tr></thead>
              <tbody>
                <tr><td>Kø (først inn, først ut)</td><td>den eldste</td><td>BFS: nivå for nivå</td></tr>
                <tr><td>Stakk (sist inn, først ut)</td><td>den nyeste</td><td>DFS: dypt først</td></tr>
                <tr><td>Prioritetskø</td><td>den med lavest prioritet</td><td>Prim og Dijkstra (forelesning 9 og 10)</td></tr>
              </tbody>
            </table>
            <p>{rt("En prioritetskø er en kø der vi alltid tar ut elementet med best prioritet, altså lavest verdi. Prioriteten bestemmer rekkefølgen, ikke hvor gammelt elementet er.")}</p>
            <div className="rule"><b>Traverseringstre (H8):</b> {rt("kantene vi går gjennom første gang vi oppdager en node, altså [[sky:$\\pi$]]-pekerne, danner et tre. BFS gir et BFS-tre, og DFS gir en skog av DFS-trær. Trærne tegnes i temaene for BFS og DFS.")}</div>
            <div className="rule"><b>Prioritetskø med d-verdi:</b> {rt("gir Dijkstra (forelesning 10). Det gir bare riktig korteste vei når kantvektene ikke er negative.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("kø gir BFS, stakk gir DFS, og prioritetskø gir Prim og Dijkstra. Uten prioritetskø er kjøretiden den samme, fordi hver node og kant behandles en gang. Med prioritetskø får hver operasjon et logaritmisk tillegg, fordi køen må holdes sortert.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Bredde-først-søk (BFS)", C: function T8t3() {
        return (
          <div>
            <div className="rule"><b>Hovedidé:</b> {rt("først alle nodene ett steg fra [[teal:$s$]], så de to steg fra [[teal:$s$]], og så videre. [[orange:$Q$]] er køen: først inn, først ut. G.Adj[u] er listen over naboene til [[blue:$u$]].")}</div>
            <div className="small muted">Farger: hvit = ikke oppdaget, grå (gul i figuren) = i køen, svart = behandlet ferdig.</div>
            <SimBFS />
            <div className="rule"><b>BFS besøker bare noder som kan nås fra startnoden.</b> {rt("Rekkefølgen på naboene i [[green:G.Adj]] avgjør rekkefølgen i treet, så flere rekkefølger kan være riktige.")}</div>
            <div className="rule"><b>Rutenett og puslespill:</b> {rt("hver rute eller hver tilstand er en node, og hver flytt er en kant. BFS gir da færrest mulig flytt.")}</div>
            <h3>Traverseringstreet</h3>
            <p>{rt("Treet over er π-pekerne fra simuleringen. Nivåene er [[amber:$d$]]-verdiene: alle noder på nivå 1 ligger ett steg fra [[teal:$s$]].")}</p>
            <SimBFSTree />
            <h3>Korteste vei uten vekter</h3>
            <div className="rule"><b>Korteste vei:</b> {rt("$d[v]$ er antall kanter fra [[teal:$s$]] til [[pink:$v$]]. Veien skriver vi ut ved å følge [[sky:$\\pi$]]-pilene bakover.")}</div>
            <div className="pseudo"><span className="ln">PRINT-PATH(G, s, v)</span><span className="ln"><span className="num">1</span>if v == s: print s</span><span className="ln"><span className="num">2</span>elseif v.π == NIL: print "ingen sti"</span><span className="ln"><span className="num">3</span>else PRINT-PATH(G, s, v.π); print v</span></div>
            <div className="rule"><b>Eksempel:</b> {rt("i BFS-treet er $y.\\pi = x$, $x.\\pi = w$ og $w.\\pi = s$. Veien er $s, w, x, y$, og $d[y] = 3$ kanter.")}</div>
            <div className="warn"><b>Viktig:</b> {rt("BFS gir korteste vei bare når alle kantene veier like mye. Med ulike vekter må vi bruke Dijkstra (forelesning 10).")}</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="BFS" code={[["1", "for hver u ≠ s: sett hvit, d = ∞"], ["2", "while Q ≠ ∅"], ["3", "u = DEQUEUE(Q)"], ["4", "for hver v i G.Adj[u]"], ["5", "if v er hvit: sett grå, d, π, ENQUEUE(Q, v)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "for hver u ≠ s", counts: ["$|V| - 1$"], why: "én gang per node" }, { line: "2", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per node som køes, pluss én som stopper" }, { line: "3", code: "u = DEQUEUE(Q)", counts: ["$|V|$"], why: "hver node blir køet og tatt ut høyst én gang" }, { line: "4", code: "for hver v i G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$, siden hver kant sjekkes fra hver ende" }, { line: "5", code: "if v er hvit: …", counts: ["$\\Theta(E)$"], why: "én test per kant. Fargeendringen skjer bare for hver node, høyst $|V|$ ganger" }]} sums={["[[blue:$(|V| - 1)$]] + [[purple:$(|V| + 1)$]] + [[teal:$|V|$]] + [[orange:$\\Theta(E)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V + E)$]]"]} result="$\Theta(V + E)$. Hver node og hver kant behandles konstant mange ganger." />
            <div className="rule"><b>Huskeregel:</b> {rt("BFS er $\\Theta(V + E)$. Den finner korteste vei uten vekter, fordi køen gir nivå for nivå.")}</div>
            <ExamSection ids={["e24a-7", "e26a-1"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Dybde-først-søk (DFS)", C: function T8t4() {
        return (
          <div>
            <div className="rule"><b>Hovedidé:</b> når vi kommer til en ny node, går vi videre til en hvit nabo med en gang. Når alle naboene er ferdige, går vi tilbake til forelderen og fortsetter med neste nabo.</div>
            <div className="rule"><b>DFS besøker alle nodene.</b> {rt("Den ytre løkken starter en ny DFS-VISIT fra hver hvit node. BFS når bare nodene fra [[teal:$s$]].")}</div>
            <div className="small muted">Farger: hvit = ikke besøkt, grå (gul i figuren) = på stakken, svart = ferdig.</div>
            <SimDFS />
            <h3>Tidsstemplene</h3>
            <p>{rt("Hver node får to tall: [[amber:$d$]] (når vi gikk inn) og [[brown:$f$]] (når vi gikk ut). $u[1/8]$ betyr at [[blue:$u$]] fikk [[amber:$d = 1$]] og [[brown:$f = 8$]]. Alle nodene mellom disse tidspunktene er etterkommere av [[blue:$u$]].")}</p>
            <div className="rule"><b>Parentesteoremet:</b> {rt("to intervaller $[d, f]$ er enten helt inne i hverandre, eller helt atskilt. De krysser aldri hverandre.")}</div>
            <div className="rule"><b>Hvit-sti-teoremet:</b> {rt("[[pink:$v$]] er en etterkommer av [[blue:$u$]] i DFS-treet hvis og bare hvis det ved tidspunktet $d[u]$ finnes en sti fra [[blue:$u$]] til [[pink:$v$]] som bare består av hvite noder.")}</div>
            <div className="rule"><b>Etterkommer i konstant tid:</b> {rt("[[pink:$a$]] er en ekte etterkommer av [[blue:$b$]] hvis $b.d < a.d$ og $a.f < b.f$. Sammenlign bare tidsstemplene.")}</div>
            <h3>Klassifisering av kanter (H4)</h3>
            <table className="tab">
              <thead><tr><th>Kanttype</th><th>Hva er naboen <span className="c-pink">v</span>?</th><th>Eksempel</th></tr></thead>
              <tbody>
                <tr><td><b>Trekant</b></td><td>hvit: vi går dit, og kanten blir en del av treet</td><td>{rt("[[blue:$u$]] → [[pink:$v$]], $v \\to y$, $y \\to x$, $w \\to z$")}</td></tr>
                <tr><td><b>Bakoverkant</b></td><td>{rt("grå: en forfar til [[blue:$u$]] på stakken. Kanten lager en sykel.")}</td><td>{rt("$x \\to v$, $z \\to z$")}</td></tr>
                <tr><td><b>Forover-kant</b></td><td>{rt("svart, og besøkt etter [[blue:$u$]]: en etterkommer av [[blue:$u$]]")}</td><td>{rt("[[blue:$u$]] → $x$")}</td></tr>
                <tr><td><b>Kryss-kant</b></td><td>{rt("svart, og besøkt før [[blue:$u$]] i en annen gren")}</td><td>{rt("$w \\to y$")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> en graf er asyklisk (en DAG) akkurat når DFS ikke finner noen bakoverkanter. Bare DAG-er kan sorteres topologisk. I en DAG finnes derfor bare tre-, forover- og kryss-kanter.</div>
            <h3>Traverseringstreet</h3>
            <p>{rt("DFS-skogen er trekantene. Det er to trær, med rot [[blue:$u$]] og [[blue:$w$]]. Hver node har sitt [[amber:$d$]]/[[brown:$f$]] under seg.")}</p>
            <SimDFSTree />
            <h3>DFS med stakk (H7)</h3>
            <p>{rt("Rekursjon kan erstattes med en egen stakk. Da legger vi naboene på stakken, og den øverste noden er neste node vi besøker.")}</p>
            <SimDFSStack />
            <div className="rule"><b>Samme atferd:</b> stakken gir samme besøksrekkefølge som rekursiv DFS i simuleringen: u, v, y, x, w, z.</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="DFS" code={[["1", "for hver u: sett hvit, π = NIL"], ["2", "time = 0"], ["3", "for hver u: if u er hvit: DFS-VISIT(u)"], ["4", "time = time + 1; u.d = time; u.color = GRÅ"], ["5", "for hver v i G.Adj[u]"], ["6", "if v er hvit: v.π = u; DFS-VISIT(v)"], ["7", "u.color = SVART; time = time + 1; u.f = time"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green", "7": "amber" }} rows={[{ line: "1", code: "for hver u: hvit, π = NIL", counts: ["$|V|$"], why: "én gang per node" }, { line: "2", code: "time = 0", counts: ["1"], why: "kjøres én gang" }, { line: "3", code: "for hver u: if hvit", counts: ["$|V|$"], why: "én test per node" }, { line: "4", code: "time = …; u.d = …", counts: ["$|V|$"], why: "DFS-VISIT kalles én gang per node" }, { line: "5", code: "for hver v i G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "6", code: "if v er hvit: …", counts: ["$\\Theta(E)$"], why: "én test per kant" }, { line: "7", code: "u.color = SVART; …", counts: ["$|V|$"], why: "én gang per node" }]} sums={["[[blue:$|V|$]] + [[purple:$1$]] + [[teal:$|V|$]] + [[orange:$|V|$]] + [[pink:$\\Theta(E)$]] + [[green:$\\Theta(E)$]] + [[amber:$|V|$]] = [[green:$\\Theta(V + E)$]]"]} result="$\Theta(V + E)$. Hver node får to tidsstempler, og hver kant sjekkes én gang." />
            <div className="rule"><b>Huskeregel:</b> {rt("DFS er $\\Theta(V + E)$, akkurat som BFS. Forskjellen er rekkefølgen, og tidsstemplene [[amber:$d$]] og [[brown:$f$]].")}</div>
            <h3>Bipartitt graf</h3>
            <div className="rule"><b>Bipartitt:</b> nodene kan deles i to grupper der alle kanter går mellom gruppene. Testen med DFS: gi hver nabo motsatt farge. Får en kant to like farger, finnes en odde sykel, og grafen er ikke bipartitt.</div>
            <ExamSection ids={["e25d-20"]} />
            <ExamSection ids={["e25d-6"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Topologisk sortering", C: function T8t5() {
        return (
          <div>
            <div className="rule"><b>DAG</b> (directed acyclic graph) er en rettet graf uten sykler.</div>
            <div className="rule"><b>Topologisk sortering:</b>{rt(" en rekkefølge av nodene der alle kanter [[blue:$u$]] → [[pink:$v$]] har [[blue:$u$]] før [[pink:$v$]].")}</div>
            <h3>Algoritmen</h3>
            <ol className="plain">
              <li>{rt("Kjør DFS på grafen, og finn [[brown:$f$]] for alle nodene.")}</li>
              <li>Når en node blir ferdig, legg den først i en liste.</li>
              <li>{rt("Listen er den topologiske rekkefølgen. Den er sortert etter synkende [[brown:$f$]].")}</li>
            </ol>
            <SimTopoV2 />
            <div className="rule"><b>Hvorfor virker det?</b>{rt(" Hvis det finnes en kant [[blue:$u$]] → [[pink:$v$]], må [[pink:$v$]] være ferdig før [[blue:$u$]]. Hvis ikke, ville [[pink:$v$]] vært grå da [[blue:$u$]] sjekket kanten, og det ville vært en bakoverkant. Derfor har [[blue:$u$]] større [[brown:$f$]] enn [[pink:$v$]], og [[blue:$u$]] kommer før i listen.")}</div>
            <div className="rule"><b>Sjekk en sekvens:</b> {rt("en sekvens er en topologisk sortering hvis ingen kant peker bakover i den, altså fra en node til en som står tidligere.")}</div>
            <div className="warn"><b>Snubletråd:</b> det er samme ide som i memoisering i forelesning 6. Delinstansene må løses i topologisk rekkefølge, og DFS gir den rekkefølgen.</div>
            <h3>Kjøretid</h3>
            <p>{rt("DFS pluss å legge til hver node i en liste. Det er $\\Theta(V + E)$.")}</p>
            <ExamSection ids={["e26a-17"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Sterke komponenter", C: function T8t6() {
        return (
          <div>
            <div className="rule"><b>Sterkt sammenhengende komponent (SCC):</b> en mengde noder der hver node kan nå hver annen via rettede kanter. Den er maksimal: vi kan ikke legge til flere noder uten at egenskapen brytes.</div>
            <SimSCC />
            <div className="rule"><b>Snudd graf G<sup>T</sup>:</b> {rt("samme noder som G, men alle kantene er snudd. Kanten [[blue:$u$]] → [[pink:$v$]] i G blir [[pink:$v$]] → [[blue:$u$]] i $G^T$.")}</div>
            <h3>Algoritmen</h3>
            <ol className="plain">
              <li><b>DFS på G.</b> {rt("Finn [[brown:$f$]] for alle nodene.")}</li>
              <li><b>Snu alle kantene</b>, og kall den nye grafen {rt("$G^T$")}.</li>
              <li><b>DFS på {rt("$G^T$")}</b>{rt(", men start alltid fra noden med størst [[brown:$f$]] som ikke er besøkt ennå.")}</li>
              <li>Hvert DFS-tre i steg 3 er én sterkt sammenhengende komponent.</li>
            </ol>
            <div className="rule"><b>Hvor mange komponenter?</b> {rt("Med $n$ noder er det mellom $1$ og $n$. Det er $n$ bare når ingen noder er på en sykel, og $1$ når alle noder kan nå hverandre. En graf med én komponent må ha minst $n$ kanter (når $n \\ge 2$), fordi hver node må ha en kant inn og en kant ut.")}</div>
            <div className="rule"><b>Hvorfor virker det?</b>{rt(" Noden med størst [[brown:$f$]] ligger i en komponent som ingen andre komponenter har kanter inn til. I $G^T$ peker den komponenten ikke ut til andre komponenter, så DFS fra den finner nøyaktig den komponenten.")}</div>
            <h3>Kjøretid</h3>
            <p>{rt("To DFS, pluss at vi snur alle kantene én gang. Det er $\\Theta(V + E)$.")}</p>
            <ExamSection ids={["e25d-10"]} />
            <div className="warn"><b>Merk:</b>{rt(" du trenger ikke kunne beviset i detalj. Det er nok å kunne algoritmen og hvorfor den bruker [[brown:$f$]]-verdier.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_8 = LECTURE8;

