// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { Graph, SimBFS, SimDFS, SimTopo, SimSCC, NODE_LEG, EDGE_LEG, DFS_V, DFS_POS, DFS_EDGES, BFS_V } from "./lec8-slide-sim";

// ---------- Forelesning 8: Traversering av grafer (ordinært eksamenspensum) ----------
// Pensum: Innledningen til del VI, kap. 20 (Elementary graph algorithms) og appendiks F (generell graftraversering).
// Læringsmål H1–H9 og Z1–Z10. Pseudokodene er gjengitt som på lysarkene (forelesn08_kort).
// Stien til lysark: BFS trykt 866–868, DFS 352–354, Topological-Sort 521–525, Strongly-Conn-Comp 575, Print-Path 913–915.

const DIR_EX = [
  { id: "u", x: 60, y: 60, label: "u", state: "white" },
  { id: "v", x: 200, y: 60, label: "v", state: "white" },
  { id: "x", x: 60, y: 180, label: "x", state: "white" },
  { id: "y", x: 200, y: 180, label: "y", state: "white" },
  { id: "w", x: 340, y: 180, label: "w", state: "white" },
  { id: "z", x: 340, y: 300, label: "z", state: "white" }
];

export const LECTURE8 = {
  no: "8", title: "Traversering av grafer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Grafer og representasjoner", C: function T8t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("BFS og korteste vei uten vekter (H2). DFS med d- og f-tider, parentesteoremet og kantklassifisering (H3–H4). Topologisk sortering (H5) og sterkt sammenhengende komponenter (H6).")}</div><div><b>Må forstå:</b> {rt("hvordan grafer implementeres (H1), DFS med stakk (H7), traverseringstrær (H8) og traversering med vilkårlig prioritetskø (H9).")}</div></div>
            <h3>Hva er en graf?</h3>
            <p>{rt("En graf $G = (V, E)$ består av noder $V$ og kanter $E$. I en <b>urettet</b> graf går kanten begge veier. I en <b>rettet</b> graf har kanten en retning, og tegnes med en pil. En <b>sti</b> er en følge av kanter der hver kant starter der den forrige sluttet. En <b>sykel</b> er en sti som starter og slutter i samme node.")}</p>
            <Graph nodes={DIR_EX} edges={DFS_EDGES.map(([a, b]) => ({ u: a, v: b, kind: "plain" }))} W={380} H={340} directed />
            <div className="small muted" style={{ textAlign: "center" }}>{rt("Eksempelgrafen: 6 noder og 8 kanter. Den brukes i flere av temaene.")}</div>
            <h3>To måter å lagre en graf på (H1)</h3>
            <table className="tab">
              <thead><tr><th>Nabolister</th><th>Nabomatrise</th></tr></thead>
              <tbody>
                <tr><td>{rt("$u$: $v, x$ · $v$: $y$ · $w$: $y, z$ · $x$: $v$ · $y$: $x$ · $z$: $z$")}</td><td><table className="tab" style={{ fontSize: 14 }}><thead><tr><th></th><th>u</th><th>v</th><th>w</th><th>x</th><th>y</th><th>z</th></tr></thead><tbody>
                  <tr><th>u</th><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
                  <tr><th>v</th><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
                  <tr><th>w</th><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
                  <tr><th>x</th><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
                  <tr><th>y</th><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
                  <tr><th>z</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
                </tbody></table></td></tr>
              </tbody>
            </table>
            <table className="tab" style={{ marginTop: 8 }}>
              <thead><tr><th></th><th>Nabolister</th><th>Nabomatrise</th></tr></thead>
              <tbody>
                <tr><td><b>Plass</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V^2)$")}</td></tr>
                <tr><td><b>Finnes kanten $u \\to v$?</b></td><td>{rt("$O(\\deg u)$")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>Gå gjennom naboene til $u$</b></td><td>{rt("$\\Theta(\\deg u)$")}</td><td>{rt("$\\Theta(V)$")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Urettet graf:</b> {rt("nabomatrisen er symmetrisk, så $A[u, v] = A[v, u] = 1$ for hver kant.")}</div>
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
                <tr><td>Stakk (sist inn, først ut)</td><td>den nyeste</td><td>DFS: dypt først (appendiks F)</td></tr>
                <tr><td>Prioritetskø</td><td>den med lavest prioritet</td><td>Prim og Dijkstra (forelesning 9 og 10)</td></tr>
              </tbody>
            </table>
            <p>{rt("En prioritetskø er en kø der vi alltid tar ut elementet med best prioritet, altså lavest verdi. Prioriteten bestemmer rekkefølgen, ikke hvor gammelt elementet er.")}</p>
            <div className="rule"><b>Traverseringstre (H8):</b> {rt("kantene vi går gjennom første gang vi oppdager en node, altså [[sky:$\\pi$]]-pekerne, danner et tre. BFS gir et BFS-tre, og DFS gir en skog av DFS-trær.")}</div>
            <ExamSection ids={["e25d-6"]} />
            <h3>Generell traversering (lysark 49–72)</h3>
            <p>{rt("Lysarkene bygger opp traversering fra grunnen av: først en rekursiv versjon som fjerner noder når de er besøkt, og så en versjon med farger. Begge er vist her slik de står på lysarkene.")}</p>
            <PseudoBlock title="Traverse(G, u)" lines={["print u", "adj = G.Adj[u]", "delete u from G", "for each v ∈ adj", "\u00a0\u00a0Traverse(G, v)", "add u back to G"]} />
            <PseudoBlock title="Traverse′(G, u)" lines={["print u", "u.color = gray", "for each v ∈ G.Adj[u]", "\u00a0\u00a0if v.color == white", "\u00a0\u00a0\u00a0\u00a0Traverse′(G, v)", "u.color = black"]} />
            <div className="rule"><b>Hvorfor det er samme prosedyre (appendiks F):</b> {rt("BFS og DFS-Visit kan skrives likt. Forskjellen er bare hvilken node som tas ut av mengden. En LIFO-kø (stakk) gir DFS-oppførsel, og en FIFO-kø gir BFS.")}</div>
            <div className="rule"><b>Kjøretid med prioritetskø (H9):</b> {rt("med en binærhaug er hver operasjon $O(\\lg V)$. Kjøretiden blir $O((V \\lg V + E) \\lg V) = O(E \\lg V)$. Med kø eller stakk er den $\\Theta(V + E)$.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("kø gir BFS, stakk gir DFS, og prioritetskø gir Prim og Dijkstra. Hver node og kant behandles én gang, så kjøretiden er $\\Theta(V + E)$ uten prioritetskø. Med prioritetskø får hver operasjon et logaritmisk tillegg.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Bredde-først-søk (BFS)", C: function T8t3() {
        return (
          <div>
            <div className="rule"><b>Hovedidé:</b> {rt("først alle nodene ett steg fra [[teal:$s$]], så de to steg fra [[teal:$s$]], og så videre. [[orange:$Q$]] er køen: først inn, først ut. $G.Adj[u]$ er listen over naboene til [[blue:$u$]].")}</div>
            <div className="small muted">Farger: hvit = ikke oppdaget, gul = oppdaget og i køen (grå i pensum), grønn = ferdig (svart i pensum).</div>
            <SimBFS />
            <h3>Korteste vei uten vekter</h3>
            <div className="rule"><b>Korteste vei:</b> {rt("$d[v]$ er antall kanter fra [[teal:$s$]] til [[pink:$v$]]. Veien skriver vi ut ved å følge [[sky:$\\pi$]]-pilene bakover.")}</div>
            <p>{rt("Det er FIFO-køen som gjør dette. Fordi alle noder på nivå $k$ blir behandlet før noder på nivå $k + 1$, blir $d$-verdien den korteste avstanden. BFS-treet er derfor et korteste-vei-tre.")}</p>
            <PseudoBlock title="Print-Path(G, s, v)" lines={["if v == s", "  print s", "elseif v.π == nil", "  print “no path from” s “to” v", "else Print-Path(G, s, v.π)", "  print v"]} />
            <div className="rule"><b>Eksempel:</b> {rt("i BFS-treet er $y.\\pi = x$, $x.\\pi = w$ og $w.\\pi = s$. Veien er $s, w, x, y$, og $d[y] = 3$ kanter.")}</div>
            <div className="warn"><b>Viktig:</b> {rt("BFS gir korteste vei bare når alle kantene veier like mye. Med ulike vekter må vi bruke Dijkstra (forelesning 10).")}</div>
            <h3>Kjøretid</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Worst case</th><th>Best case</th></tr></thead>
              <tbody>
                <tr><td><b>Bredde-først-søk</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V)$: startnoden har ingen kanter")}</td></tr>
                <tr><td><b>Dybde-først-søk</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V + E)$: DFS starter fra alle noder")}</td></tr>
              </tbody>
            </table>
            <div className="small muted">{rt("Lysarkene viser at den naive analysen gir $O(VE)$, og at det er for pessimistisk. Hver kant telles én gang fra hver ende, så summen over alle gradtallene er $\\Theta(E)$.")}</div>
            <RuntimeDerivation title="BFS" code={[["1–4", "for each u ≠ s: hvit, d = ∞, π = NIL"], ["10", "while Q ≠ ∅"], ["11", "u = Dequeue(Q)"], ["12", "for each v ∈ G.Adj[u]"], ["13–17", "if v hvit: oppdag, Enqueue"], ["18", "u.color = black"]]} cols={["Antall ganger"]} lineColors={{ "1–4": "blue", "10": "purple", "11": "teal", "12": "orange", "13–17": "pink", "18": "green" }} rows={[{ line: "1–4", code: "initialisering", counts: ["$|V| - 1$"], why: "én gang per node" }, { line: "10", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per node som køes, pluss én som stopper" }, { line: "11", code: "Dequeue(Q)", counts: ["$|V|$"], why: "hver node køes og tas ut høyst én gang" }, { line: "12", code: "for each v ∈ G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "13–17", code: "if v hvit: oppdag", counts: ["$\\Theta(E)$"], why: "én test per kant. Oppdagelsen skjer høyst $|V|$ ganger" }, { line: "18", code: "u.color = black", counts: ["$|V|$"], why: "én gang per node" }]} sums={["[[blue:$(|V| - 1)$]] + [[purple:$(|V| + 1)$]] + [[teal:$|V|$]] + [[orange:$\\Theta(E)$]] + [[pink:$\\Theta(E)$]] + [[green:$|V|$]] = [[green:$\\Theta(V + E)$]]"]} result="$\\Theta(V + E)$. Hver node og hver kant behandles konstant mange ganger." />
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
            <div className="rule"><b>DFS besøker alle nodene.</b> {rt("Den ytre løkken starter en ny DFS-Visit fra hver hvit node. BFS når bare nodene fra [[teal:$s$]].")}</div>
            <SimDFS />
            <h3>Tidsstemplene</h3>
            <p>{rt("Hver node får to tall: [[amber:$d$]] (når vi gikk inn) og [[brown:$f$]] (når vi gikk ut). $u[1/8]$ betyr at [[blue:$u$]] fikk [[amber:$d = 1$]] og [[brown:$f = 8$]]. Alle nodene mellom disse tidspunktene er etterkommere av [[blue:$u$]].")}</p>
            <div className="rule"><b>Parentesteoremet (H3):</b> {rt("to intervaller $[d, f]$ er enten helt inne i hverandre, eller helt atskilt. De krysser aldri hverandre.")}</div>
            <div className="rule"><b>Hvit-sti-teoremet (H3):</b> {rt("[[pink:$v$]] er en etterkommer av [[blue:$u$]] i DFS-treet hvis og bare hvis det ved tidspunktet $d[u]$ finnes en sti fra [[blue:$u$]] til [[pink:$v$]] som bare består av hvite noder.")}</div>
            <div className="rule"><b>Etterkommer i konstant tid:</b> {rt("[[pink:$a$]] er en ekte etterkommer av [[blue:$b$]] hvis $b.d < a.d$ og $a.f < b.f$. Sammenlign bare tidsstemplene.")}</div>
            <h3>DFS med stakk (H7)</h3>
            <p>{rt("DFS-Visit kan simuleres med en LIFO-kø, eller stakk. Kallstakken i simuleringen over er den rekursive versjonen av det samme. Lysarkene gir ingen egen pseudokode for stakkversjonen, så den er bare beskrevet i ord (appendiks F).")}</p>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="DFS" code={[["1–3", "for each u: hvit, π = nil"], ["4", "time = 0"], ["5–7", "for each u: if hvit, DFS-Visit(G, u)"], ["V1–V3", "time = time + 1, u.d = time, u.color = gray"], ["V4–V7", "for each v ∈ G.Adj[u], if hvit: DFS-Visit"], ["V8–V10", "time = time + 1, u.f = time, u.color = black"]]} cols={["Antall ganger"]} lineColors={{ "1–3": "blue", "4": "purple", "5–7": "teal", "V1–V3": "orange", "V4–V7": "pink", "V8–V10": "green" }} rows={[{ line: "1–3", code: "init", counts: ["$|V|$"], why: "én gang per node" }, { line: "4", code: "time = 0", counts: ["1"], why: "kjøres én gang" }, { line: "5–7", code: "hovedløkken", counts: ["$|V|$"], why: "én test per node" }, { line: "V1–V3", code: "start på u", counts: ["$|V|$"], why: "DFS-Visit kalles én gang per node" }, { line: "V4–V7", code: "naboløkken", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "V8–V10", code: "slutt på u", counts: ["$|V|$"], why: "én gang per node" }]} sums={["[[blue:$|V|$]] + [[purple:$1$]] + [[teal:$|V|$]] + [[orange:$|V|$]] + [[pink:$\\Theta(E)$]] + [[green:$|V|$]] = [[green:$\\Theta(V + E)$]]"]} result="$\\Theta(V + E)$. Hver node får to tidsstempler, og hver kant sjekkes én gang." />
            <div className="rule"><b>Huskeregel:</b> {rt("DFS er $\\Theta(V + E)$, akkurat som BFS. Forskjellen er rekkefølgen, og tidsstemplene [[amber:$d$]] og [[brown:$f$]].")}</div>
            <ExamSection ids={["e25d-20"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Kantklassifisering (H4)", C: function T8t5() {
        return (
          <div>
            <p>{rt("Når DFS sjekker en kant $u \\to v$, avgjør fargen og tidsstemplene hva slags kant det er. Tabellen gjelder for alle DFS-kjøringer.")}</p>
            <table className="tab">
              <thead><tr><th>Kanttype</th><th>Hva er <span className="c-pink">v</span> når vi sjekker kanten?</th><th>I eksempelet over</th></tr></thead>
              <tbody>
                <tr><td><b>Trekant</b></td><td>hvit: vi går dit, og kanten blir en del av DFS-skogen</td><td>{rt("$u \\to v$, $v \\to y$, $y \\to x$, $w \\to z$")}</td></tr>
                <tr><td><b>Bakoverkant</b></td><td>{rt("grå: en forfar til [[blue:$u$]] på kallstakken. Kanten lager en sykel.")}</td><td>{rt("$x \\to v$, $z \\to z$")}</td></tr>
                <tr><td><b>Forover-kant</b></td><td>{rt("svart, og $d[v] > d[u]$: en etterkommer av [[blue:$u$]] som er besøkt via en annen kant")}</td><td>{rt("$u \\to x$")}</td></tr>
                <tr><td><b>Kryss-kant</b></td><td>{rt("svart, og $d[v] < d[u]$: ferdig i en annen gren")}</td><td>{rt("$w \\to y$")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> en graf er asyklisk (en DAG) akkurat når DFS ikke finner noen bakoverkanter. Bare DAG-er kan sorteres topologisk. I en DAG finnes derfor bare tre-, forover- og kryss-kanter.</div>
            <div className="rule"><b>Hvorfor er det lett å sjekke?</b> {rt("Fargen forteller om $v$ er grå, og $d$-verdiene forteller om $v$ er en etterkommer. Det kreves ingen ekstra søking.")}</div>
          </div>
        );
      }
    },
    {
      id: 6, title: "Topologisk sortering", C: function T8t6() {
        return (
          <div>
            <div className="rule"><b>DAG</b> (directed acyclic graph) er en rettet graf uten sykler.</div>
            <div className="rule"><b>Topologisk sortering:</b> {rt("en rekkefølge av nodene der alle kanter [[blue:$u$]] → [[pink:$v$]] har [[blue:$u$]] før [[pink:$v$]].")}</div>
            <SimTopo />
            <div className="rule"><b>Hvorfor virker det?</b> {rt("Hvis det finnes en kant [[blue:$u$]] → [[pink:$v$]], må [[pink:$v$]] være ferdig før [[blue:$u$]]. Hvis ikke, ville [[pink:$v$]] vært grå da [[blue:$u$]] sjekket kanten, og det ville vært en bakoverkant. Derfor har [[blue:$u$]] større [[brown:$f$]] enn [[pink:$v$]], og [[blue:$u$]] kommer før i listen.")}</div>
            <div className="rule"><b>Sjekk en sekvens:</b> {rt("en sekvens er en topologisk sortering hvis ingen kant peker bakover i den, altså fra en node til en som står tidligere.")}</div>
            <div className="warn"><b>Snubletråd:</b> det er samme ide som i memoisering i forelesning 6. Delinstansene må løses i topologisk rekkefølge, og DFS gir den rekkefølgen.</div>
            <h3>Kjøretid</h3>
            <p>{rt("DFS pluss å legge til hver node først i en liste. Det er $\\Theta(V + E)$.")}</p>
            <ExamSection ids={["e26a-17"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Sterke komponenter", C: function T8t7() {
        return (
          <div>
            <div className="rule"><b>Sterkt sammenhengende komponent (SCC):</b> en mengde noder der hver node kan nå hver annen via rettede kanter. Den er maksimal: vi kan ikke legge til flere noder uten at egenskapen brytes.</div>
            <SimSCC />
            <div className="rule"><b>Snudd graf G<sup>T</sup>:</b> {rt("samme noder som G, men alle kantene er snudd. Kanten [[blue:$u$]] → [[pink:$v$]] i G blir [[pink:$v$]] → [[blue:$u$]] i $G^T$.")}</div>
            <div className="rule"><b>Komponentgrafen:</b> {rt("Hvis vi kollapser hver komponent til én node, blir resultatet en rettet, asyklisk graf. Derfor kan komponentene sorteres topologisk.")}</div>
            <div className="rule"><b>Hvorfor virker det?</b> {rt("Noden med størst [[brown:$f$]] ligger i en komponent som ingen andre komponenter har kanter inn til. I $G^T$ peker den komponenten ikke ut til andre komponenter, så DFS fra den finner nøyaktig den komponenten.")}</div>
            <h3>Kjøretid</h3>
            <p>{rt("To DFS, pluss at vi snur alle kantene én gang. Det er $\\Theta(V + E)$.")}</p>
            <ExamSection ids={["e25d-10"]} />
            <div className="warn"><b>Merk:</b> {rt("du trenger ikke kunne beviset i detalj. Det er nok å kunne algoritmen og hvorfor den bruker [[brown:$f$]]-verdier.")}</div>
          </div>
        );
      }
    },
    {
      id: 8, title: "Øving 8", C: function T8t8Oving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("Oppgavene er fra øving 8 og hører til forelesning 8. Du øver på nabolister og nabomatriser, BFS og DFS, topologisk sortering, sterke komponenter og kantklassifisering. Løsningene følger lf-08.")}</div>
            <div className="warn"><b>Ikke med her:</b> {rt("refleksjon (oppgave 1), og oppgaver som krever kode eller innlevering. Oppgavene som er med, er dekket i temaene over. Hele listen med begrunnelse står i dokumentasjonen.")}</div>
            <table className="tab">
              <thead><tr><th>Oppg.</th><th>Tema</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>2</td><td>Nabolister: hvilken graf</td><td>Dekket i tema 1 (nabolister)</td></tr>
                <tr><td>3</td><td>Nabomatrise: hvilken graf</td><td>Dekket i tema 1 (nabomatrise)</td></tr>
                <tr><td>4</td><td>Topologisk sortering: gyldige sekvenser</td><td>Dekket i tema 6</td></tr>
                <tr><td>5</td><td>BFS: mulige rekkefølger med nabolister</td><td>Dekket i tema 3 (køen gir rekkefølgen)</td></tr>
                <tr><td>6</td><td>Python: nabolister fra en kompatibilitetsregel</td><td>Utelatt: kodeoppgave. Ideen er nabolister, tema 1</td></tr>
                <tr><td>7, 8</td><td>BFS med kø, DFS med stakk</td><td>Dekket i tema 2 og 3</td></tr>
                <tr><td>9</td><td>Python: installere pakker i avhengighetsrekkefølge</td><td>Utelatt: kodeoppgave. Ideen er DFS og topologisk sortering, tema 4 og 6</td></tr>
                <tr><td>10, 11</td><td>Minne- og tidskompleksitet, nabolister og nabomatrise</td><td>Dekket i tema 1 (Θ-kostnadene)</td></tr>
                <tr><td>12</td><td>Hvilken algoritme: puslespill</td><td>Dekket i tema 3 (BFS gir korteste vei uten vekter)</td></tr>
                <tr><td>13</td><td>Hvilken algoritme: emner og forkunnskap</td><td>Dekket i tema 6</td></tr>
                <tr><td>14</td><td>Hvilken algoritme: ansatte og etterkommere</td><td>Dekket i tema 4 (parentesteoremet)</td></tr>
                <tr><td>15</td><td>BFS og korteste vei med like kantvekter</td><td>Dekket i tema 3</td></tr>
                <tr><td>16</td><td>DFS: alle noder og kantklassifisering</td><td>Dekket i tema 4 og 5</td></tr>
                <tr><td>17–20</td><td>Sterke komponenter</td><td>Dekket i tema 7</td></tr>
                <tr><td>21</td><td>Søppeltømming med referanser</td><td>Anvendelse av BFS og DFS. Ikke eget kort</td></tr>
                <tr><td>22</td><td>Rettferdig fordeling: Python med DFS</td><td>Utelatt: kodeoppgave. Ideen er bakoverkanter, tema 5</td></tr>
                <tr><td>23, 24</td><td>Kantklassifisering i tre og DAG</td><td>Dekket i tema 5</td></tr>
                <tr><td>25</td><td>Veibygging: Python med BFS, A* utenfor pensum</td><td>Utelatt: kodeoppgave og A*. BFS-ideen er tema 3</td></tr>
                <tr><td>26</td><td>Topologisk sortering med lenket liste og dynamisk tabell</td><td>Dekket i tema 6. Datastrukturen er støttestoff (B5)</td></tr>
                <tr><td>27</td><td>Traversering med prioritetskø: Dijkstra</td><td>Dekket i tema 2 (H9). Dijkstra er forelesning 10</td></tr>
              </tbody>
            </table>
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", C: function T8t9() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Trekant</b><div className="small">{rt("Kanten vi går gjennom første gang vi oppdager en node.")}</div></Kort>
              <Kort c="#dc2626"><b style={{ color: "#dc2626" }}>Bakoverkant</b><div className="small">{rt("Kant til en grå node. Den lager en sykel.")}</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Forover- og kryss-kant</b><div className="small">{rt("Kant til en svart node, med $d$ større eller mindre enn $d[u]$.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Topologisk sortering</b><div className="small">{rt("Rekkefølge der alle kanter peker framover. Bare for DAG-er.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Sterk komponent</b><div className="small">{rt("Noder som alle kan nå hverandre. Finnes med to DFS og en snudd graf.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Nøkkelidé</th></tr></thead>
              <tbody>
                <tr><td><b>BFS</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("FIFO-kø. Gir korteste vei uten vekter.")}</td></tr>
                <tr><td><b>DFS</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("Dypt først. Gir d- og f-tider.")}</td></tr>
                <tr><td><b>Topologisk sortering</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("DFS, og sett hver ferdig node først i listen.")}</td></tr>
                <tr><td><b>SCC</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("DFS på G, snu kantene, DFS etter synkende f.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> {rt("BFS og DFS har samme kjøretid. Forskjellen er køen eller stakken, og det som kommer ut av dem: avstander, eller d- og f-tider.")}</div>
            <div className="warn"><b>Ikke med her:</b> {rt("Gjennomgangen av tidligere eksamenssett gjøres etter forelesning 14.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_8 = LECTURE8;
