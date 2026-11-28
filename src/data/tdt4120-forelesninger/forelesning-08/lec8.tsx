// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { CL } from "../shared/felles-farger";
import { Graph, SimBFS, SimDFS, SimTopo, SimSCC, SimH9, DFS_EDGES } from "./lec8-slide-sim";

// ---------- Forelesning 8: Traversering av grafer (ordinært eksamenspensum) ----------
// Pensum: Innledningen til del VI, kap. 20 (Elementary graph algorithms) og appendiks F (generell graftraversering).
// Læringsmål H1–H9 og Z1–Z10 står i dekningstabellen i kvalitetsdokumentet, ikke på temasidene.
// Pseudokodene er gjengitt som på lysarkene (forelesn08_kort). Fargene er de samme som i simuleringene.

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

// Eksempelgrafen: 6 noder med faste plasser. Brukes i flere temaer.
const DIR_EX = [
  { id: "u", x: 60, y: 60, label: "u" },
  { id: "v", x: 200, y: 60, label: "v" },
  { id: "x", x: 60, y: 180, label: "x" },
  { id: "y", x: 200, y: 180, label: "y" },
  { id: "w", x: 340, y: 180, label: "w" },
  { id: "z", x: 340, y: 300, label: "z" }
];
const EX_ADJ = { u: ["v", "x"], v: ["y"], w: ["y", "z"], x: ["v"], y: ["x"], z: ["z"] };
const EX_IDS = ["u", "v", "w", "x", "y", "z"];
const EX_MAT = { u: [0, 1, 0, 1, 0, 0], v: [0, 0, 0, 0, 1, 0], w: [0, 0, 0, 0, 1, 1], x: [0, 1, 0, 0, 0, 0], y: [0, 0, 0, 1, 0, 0], z: [0, 0, 0, 0, 0, 1] };

// Graf, naboliste og nabomatrise side om side. Kanten u → v har samme farge i alle tre.
function RepFig() {
  const hi = (a, b) => a === "u" && b === "v";
  const nodes = DIR_EX.map(n => ({ ...n, state: "w", hl: n.id === "u" || n.id === "v" }));
  const edges = DFS_EDGES.map(([a, b]) => ({ u: a, v: b, kind: hi(a, b) ? "cur" : "plain" }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <Graph nodes={nodes} edges={edges} W={380} H={340} directed />
        <div className="small muted" style={{ textAlign: "center" }}>{rt("Graf med 6 noder og 8 kanter")}</div>
      </div>
      <div>
        <div className="small" style={{ fontWeight: 800, marginBottom: 4 }}>Nabolister</div>
        <table className="tab" style={{ fontSize: 15 }}>
          <tbody>
            {EX_IDS.map(a => (
              <tr key={a}>
                <th style={{ width: 36 }}>{a}</th>
                <td>{(EX_ADJ[a].length ? EX_ADJ[a] : ["–"]).map((b, k) => (
                  <span key={b + k} style={hi(a, b) ? { background: "#fef3c7", border: "2px solid " + CL.cur, borderRadius: 6, padding: "0 5px", fontWeight: 800 } : { padding: "0 5px" }}>{b}</span>
                ))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <div className="small" style={{ fontWeight: 800, marginBottom: 4 }}>Nabomatrise</div>
        <div style={{ overflowX: "auto" }}>
          <table className="tab" style={{ fontSize: 15 }}>
            <thead><tr><th></th>{EX_IDS.map(b => <th key={b}>{b}</th>)}</tr></thead>
            <tbody>
              {EX_IDS.map((a, i) => (
                <tr key={a}>
                  <th>{a}</th>
                  {EX_MAT[a].map((val, j) => (
                    <td key={j} style={{ textAlign: "center", ...(a === "u" && EX_IDS[j] === "v" ? { background: "#fef3c7", fontWeight: 800, boxShadow: "inset 0 0 0 2px " + CL.cur } : {}) }}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// BFS-treet fra CLRS 4. utg., figur 20.3. Stien fra s til z er s → r → w → z (d[z] = 3).
function BfsPathFig() {
  const V = ["r", "s", "t", "u", "v", "w", "x", "y", "z"];
  const D = { s: 0, r: 1, u: 1, v: 1, w: 2, t: 2, y: 2, x: 3, z: 3 };
  const pos = { w: [142, 40], x: [291, 40], r: [75, 139], v: [211, 139], z: [360, 139], s: [142, 212], t: [40, 265], u: [142, 300], y: [244, 265] };
  const tree = [["s", "r"], ["r", "t"], ["r", "w"], ["s", "u"], ["s", "v"], ["u", "y"], ["w", "x"], ["w", "z"]];
  const path = new Set(["s-r", "r-w", "w-z"]);
  const onPath = v => ["s", "r", "w", "z"].includes(v);
  const nodes = V.map(v => ({ id: v, x: pos[v][0], y: pos[v][1], label: v, state: "w", hl: onPath(v), tag: v === "s" ? "start" : undefined, sub: [["d=" + D[v], "#d97706"]] }));
  const edges = tree.map(([a, b]) => ({ u: a, v: b, kind: path.has(a + "-" + b) || path.has(b + "-" + a) ? "cur" : "tree" }));
  return (
    <div style={{ textAlign: "center" }}>
      <Graph nodes={nodes} edges={edges} W={400} H={345} />
      <div className="small muted">{rt("BFS-treet (CLRS, figur 20.3). Stien til z er de gule kantene: s, r, w, z. Tallet under hver node er d.")}</div>
    </div>
  );
}

export const LECTURE8 = {
  no: "8", title: "Traversering av grafer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Grafer og representasjoner", C: function T8t1() {
        return (
          <div>
            <Maa kunne="skille rettet og urettet graf, og lese en graf som nabolister og nabomatrise." hvorfor="alle traverseringene i forelesningen går gjennom én av disse to representasjonene." />
            <h3>Grafer</h3>
            <div className="rule"><b>Graf:</b> {rt("noder $V$ og kanter $E$. I en rettet graf har kanten en pil. I en urettet graf har den ingen retning.")}</div>
            <div className="rule"><b>Sti og sykel:</b> {rt("en sti er en følge av kanter der hver kant starter der den forrige sluttet. En sykel er en sti som starter og slutter i samme node.")}</div>
            <div className="rule"><b>Grad:</b> {rt("[[u8:$u$]] har utgrad 2, fordi den har to kanter ut. [[v8:$v$]] har inngrad 2, fordi kantene $u \\to v$ og $x \\to v$ går inn.")}</div>
            <div className="rule"><b>Sammenheng:</b> {rt("i en urettet graf kan alle noder nås fra hverandre. I en rettet graf kan $v$ være nådd fra $u$ uten at $u$ er nådd fra $v$.")}</div>
            <h3>Graf, nabolister og nabomatrise</h3>
            <p>{rt("Samme graf vist tre måter. Den gule kanten $u \\to v$ er markert i alle tre, og markeringen viser hvordan kanten lagres.")}</p>
            <RepFig />
            <h3>Kostnad</h3>
            <table className="tab">
              <thead><tr><th></th><th>Nabolister</th><th>Nabomatrise</th></tr></thead>
              <tbody>
                <tr><td><b>Plass</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V^2)$")}</td></tr>
                <tr><td><b>{rt("Finnes kanten $u \\to v$?")}</b></td><td>{rt("$O(\\deg u)$")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>{rt("Gå gjennom naboene til $u$")}</b></td><td>{rt("$\\Theta(\\deg u)$")}</td><td>{rt("$\\Theta(V)$")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> {rt("nabolister bruker $\\Theta(V + E)$ plass og passer til traversering. Matrisen bruker $\\Theta(V^2)$ og passer til raske oppslag av kanter. I en urettet graf er matrisen symmetrisk.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "Generell traversering", C: function T8t2() {
        return (
          <div>
            <Maa kunne="forklare at BFS, DFS og prioritetskø bare skiller seg i hvilken node som tas ut av mengden Q." hvorfor="samme prosedyre gir Prim og Dijkstra senere i kurset." />
            <div className="rule"><b>Idé:</b> {rt("hold en mengde [[q8:$Q$]] med noder vi har oppdaget, men ikke behandlet. Ta ut én node, sjekk naboene, og legg til de som er nye.")}</div>
            <table className="tab">
              <thead><tr><th>Mengden Q er</th><th>Den som tas ut er</th><th>Algoritme</th></tr></thead>
              <tbody>
                <tr><td>Kø (først inn, først ut)</td><td>den eldste</td><td>BFS: nivå for nivå</td></tr>
                <tr><td>Stakk (sist inn, først ut)</td><td>den nyeste</td><td>DFS: dypt først</td></tr>
                <tr><td>Prioritetskø</td><td>den med lavest prioritet</td><td>Prim og Dijkstra (forelesning 9 og 10)</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Traverseringstre:</b> {rt("kantene vi går gjennom første gang vi oppdager en node, altså [[pi8:$\\pi$]]-pekerne, danner et tre. BFS gir et BFS-tre, og DFS gir en skog av DFS-trær.")}</div>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e25d-6"]} /></div>
            <h3>Generell traversering</h3>
            <PseudoBlock title="Traverse(G, u)" lines={["print u", "adj = G.Adj[u]", "delete u from G", "for each v ∈ adj", "  Traverse(G, v)", "add u back to G"]} />
            <PseudoBlock title="Traverse′(G, u)" lines={["print u", "u.color = gray", "for each v ∈ G.Adj[u]", "  if v.color == white", "    Traverse′(G, v)", "u.color = black"]} />
            <div className="rule"><b>Huskeregel:</b> {rt("kø gir BFS, stakk gir DFS, og prioritetskø gir Prim og Dijkstra. Uten prioritetskø er kjøretiden $\\Theta(V + E)$.")}</div>
            <h3>Vilkårlig prioritetskø (H9)</h3>
            <p>{rt("Appendiks F: BFS er en traversering der køen er FIFO, og DFS-Visit er den der køen er LIFO. Vi kan velge en annen kø. Da kommer vi til en annen rekkefølge, men alle nodene som kan nås fra startnoden blir fortsatt besøkt.")}</p>
            <SimH9 />
            <Fordyp tittel="Kjøretid med prioritetskø">
              <p>{rt("Hver node settes inn og tas ut av køen én gang. Hver kant kan gi én prioritetsoppdatering. Hver av disse operasjonene koster $O(\\lg V)$ i en binærhaug. Totalt $O((V + E) \\lg V) = O(E \\lg V)$ når grafen er sammenhengende.")}</p>
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 3, title: "Bredde-først-søk (BFS)", C: function T8t3() {
        return (
          <div>
            <Maa kunne="kjøre BFS for hånd, og bruke d og π til å finne korteste vei i antall kanter." hvorfor="BFS er den enkleste måten å finne korteste vei i en graf uten vekter." />
            <div className="rule"><b>Hovedidé:</b> {rt("først alle nodene ett steg fra [[s8:$s$]], så de to steg fra [[s8:$s$]], og så videre. [[q8:$Q$]] er køen: først inn, først ut. $G.Adj[u]$ er listen over naboene til [[u8:$u$]].")}</div>
            <SimBFS />
            <h3>Korteste vei uten vekter</h3>
            <div className="rule"><b>Avstand:</b> {rt("[[d8:$v.d$]] er antall kanter fra [[s8:$s$]] til [[v8:$v$]]. Veien skriver vi ut ved å følge [[pi8:$\\pi$]]-pekerne bakover.")}</div>
            <BfsPathFig />
            <h3>Skriv ut stien (PRINT-PATH)</h3>
            <p>{rt("Hjelpeprosedyren følger forgjengerne [[pi8:$\\pi$]] fra [[v8:$v$]] tilbake til [[s8:$s$]]. Den skriver ut stien i riktig rekkefølge, fordi rekursjonen skriver ut forgjengeren før noden selv.")}</p>
            <PseudoBlock title="Print-Path(G, s, v)" lines={["if v == s", "  print s", "elseif v.π == nil", "  print “no path from” s “to” v", "else Print-Path(G, s, v.π)", "  print v"]} />
            <div className="warn"><b>Viktig:</b> {rt("BFS gir korteste vei bare når alle kantene veier like mye. Med ulike vekter må vi bruke Dijkstra (forelesning 10).")}</div>
            <Fordyp tittel="Hvorfor er d lik korteste avstand?">
              <ol className="plain">
                <li>{rt("Køen har $d$-verdier i ikke-synkende rekkefølge, og forskjellen mellom første og siste er høyst 1 (CLRS 20.2).")}</li>
                <li>{rt("Når [[v8:$v$]] oppdages fra [[u8:$u$]], settes $v.d = u.d + 1$.")}</li>
                <li>{rt("Derfor er $d[v]$ lik korteste avstand for alle $v$, ved induksjon over avstanden: en node på avstand $k$ er nabo til en node på avstand $k - 1$, og den blir oppdaget derfra.")}</li>
              </ol>
            </Fordyp>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(V + E)$. Hver node og hver kant behandles konstant mange ganger.")}</div>
            <Fordyp tittel="Utledning av kjøretiden">
              <RuntimeDerivation title="BFS" code={[["1–4", "for each u ≠ s: hvit, d = ∞, π = NIL"], ["10", "while Q ≠ ∅"], ["11", "u = Dequeue(Q)"], ["12", "for each v ∈ G.Adj[u]"], ["13–17", "if v hvit: oppdag, Enqueue"], ["18", "u.color = black"]]} cols={["Antall ganger"]} lineColors={{ "1–4": "blue", "10": "purple", "11": "teal", "12": "orange", "13–17": "pink", "18": "green" }} rows={[{ line: "1–4", code: "initialisering", counts: ["$|V| - 1$"], why: "én gang per node" }, { line: "10", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per node som køes, pluss én som stopper" }, { line: "11", code: "Dequeue(Q)", counts: ["$|V|$"], why: "hver node køes og tas ut høyst én gang" }, { line: "12", code: "for each v ∈ G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "13–17", code: "if v hvit: oppdag", counts: ["$\\Theta(E)$"], why: "én test per kant. Oppdagelsen skjer høyst $|V|$ ganger" }, { line: "18", code: "u.color = black", counts: ["$|V|$"], why: "én gang per node" }]} sums={["[[u8:$(|V| - 1)$]] + [[purple:$(|V| + 1)$]] + [[teal:$|V|$]] + [[orange:$\\Theta(E)$]] + [[pink:$\\Theta(E)$]] + [[green:$|V|$]] = [[green:$\\Theta(V + E)$]]"]} result="$\\Theta(V + E)$." />
            </Fordyp>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e24a-7", "e26a-1"]} /></div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Dybde-først-søk (DFS)", C: function T8t4() {
        return (
          <div>
            <Maa kunne="utføre DFS for hånd: sette d- og f-tider og bygge DFS-skogen." hvorfor="DFS ligger bak kantklassifisering, topologisk sortering og sterke komponenter." />
            <div className="rule"><b>Hovedidé:</b> {rt("gå videre til første hvite nabo med en gang. Når alle naboene er svarte, sett [[f8:$f$]] og gå tilbake til forelderen.")}</div>
            <div className="rule"><b>DFS besøker alle nodene.</b> {rt("Den ytre løkken starter en ny DFS-Visit fra hver hvit node. BFS når bare nodene fra [[s8:$s$]].")}</div>
            <SimDFS />
            <h3>Tidsstemplene</h3>
            <p>{rt("Hver node får to tall: [[d8:$d$]] når den blir grå, og [[f8:$f$]] når den blir svart. Klokken går ett steg ved hver $d$ og hver $f$. $u[1/8]$ betyr $d[u] = 1$ og $f[u] = 8$.")}</p>
            <div className="rule"><b>Parentesteoremet:</b> {rt("to intervaller $[d, f]$ er enten helt inne i hverandre, eller helt atskilt. De krysser aldri hverandre.")}</div>
            <div className="rule"><b>Etterkommer:</b> {rt("[[v8:$a$]] er en ekte etterkommer av [[u8:$b$]] hvis $b.d < a.d$ og $a.f < b.f$. Sammenlign bare tidsstemplene.")}</div>
            <div className="rule"><b>DFS med stakk:</b> {rt("DFS-Visit kan også gjøres med en LIFO-stakk i stedet for rekursjon. Lysarkene gir ingen egen pseudokode for det.")}</div>
            <Fordyp tittel="Hvit-sti-teoremet og parentesteoremet">
              <p><b>Hvit-sti-teoremet:</b> {rt("[[v8:$v$]] er en etterkommer av [[u8:$u$]] i DFS-treet hvis og bare hvis det ved tidspunktet $d[u]$ finnes en sti fra [[u8:$u$]] til [[v8:$v$]] som bare består av hvite noder.")}</p>
              <p><b>Parentesteoremet</b> {rt("følger av at $d$ og $f$ settes i stakkrekkefølge: en node blir grå ved $d$ og svart ved $f$, og alle nodene som blir grå mellom disse, blir svarte før $f$.")}</p>
            </Fordyp>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(V + E)$. Hver node får to tidsstempler, og hver kant sjekkes én gang.")}</div>
            <Fordyp tittel="Utledning av kjøretiden">
              <RuntimeDerivation title="DFS" code={[["1–3", "for each u: hvit, π = nil"], ["4", "time = 0"], ["5–7", "for each u: if hvit, DFS-Visit(G, u)"], ["V1–V3", "time = time + 1, u.d = time, u.color = gray"], ["V4–V7", "for each v ∈ G.Adj[u], if hvit: DFS-Visit"], ["V8–V10", "time = time + 1, u.f = time, u.color = black"]]} cols={["Antall ganger"]} lineColors={{ "1–3": "blue", "4": "purple", "5–7": "teal", "V1–V3": "orange", "V4–V7": "pink", "V8–V10": "green" }} rows={[{ line: "1–3", code: "init", counts: ["$|V|$"], why: "én gang per node" }, { line: "4", code: "time = 0", counts: ["1"], why: "kjøres én gang" }, { line: "5–7", code: "hovedløkken", counts: ["$|V|$"], why: "én test per node" }, { line: "V1–V3", code: "start på u", counts: ["$|V|$"], why: "DFS-Visit kalles én gang per node" }, { line: "V4–V7", code: "naboløkken", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "V8–V10", code: "slutt på u", counts: ["$|V|$"], why: "én gang per node" }]} sums={["[[u8:$|V|$]] + [[purple:$1$]] + [[teal:$|V|$]] + [[orange:$|V|$]] + [[pink:$\\Theta(E)$]] + [[green:$|V|$]] = [[green:$\\Theta(V + E)$]]"]} result="$\\Theta(V + E)$." />
            </Fordyp>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e25d-20"]} /></div>
          </div>
        );
      }
    },
    {
      id: 5, title: "Kantklassifisering", C: function T8t5() {
        return (
          <div>
            <Maa kunne="klassifisere en kant i DFS som trekant, bakoverkant, forover-kant eller kryss-kant." hvorfor="bare bakoverkanter lager sykler, så kantklassifisering avgjør om grafen er en DAG." />
            <p>{rt("Når DFS sjekker en kant [[u8:$u$]] → [[v8:$v$]], avgjør fargen til [[v8:$v$]] hva slags kant det er. Fargene er de samme som i DFS-simuleringen.")}</p>
            <table className="tab">
              <thead><tr><th>Kanttype</th><th>Hva er <span className="c-v8">v</span> når vi sjekker kanten?</th><th>I eksempelet</th></tr></thead>
              <tbody>
                <tr><td><b style={{ color: CL.blu }}>Trekant</b></td><td>hvit: vi går dit, og kanten blir en del av DFS-skogen</td><td>{rt("$u \\to v$, $v \\to y$, $y \\to x$, $w \\to z$")}</td></tr>
                <tr><td><b style={{ color: CL.bad }}>Bakoverkant</b></td><td>{rt("grå: en forfar til [[u8:$u$]] på kallstakken. Kanten lager en sykel.")}</td><td>{rt("$x \\to v$, $z \\to z$")}</td></tr>
                <tr><td><b style={{ color: "#0891b2" }}>Forover-kant</b></td><td>{rt("svart, og $d[v] > d[u]$: en etterkommer av [[u8:$u$]] som er besøkt via en annen kant")}</td><td>{rt("$u \\to x$")}</td></tr>
                <tr><td><b style={{ color: "#65a30d" }}>Kryss-kant</b></td><td>{rt("svart, og $d[v] < d[u]$: ferdig i en annen gren")}</td><td>{rt("$w \\to y$")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> {rt("en graf er en DAG akkurat når DFS ikke finner noen bakoverkanter. Derfor har en DAG bare trekant-, forover- og kryss-kanter.")}</div>
          </div>
        );
      }
    },
    {
      id: 6, title: "Topologisk sortering", C: function T8t6() {
        return (
          <div>
            <Maa kunne="forklare hva en DAG er, og sortere en DAG topologisk med DFS." hvorfor="en topologisk rekkefølge respekterer avhengigheter, for eksempel når pakker må installeres i riktig rekkefølge." />
            <div className="rule"><b>DAG</b> (directed acyclic graph): en rettet graf uten sykler.</div>
            <div className="rule"><b>Topologisk sortering:</b> {rt("en rekkefølge av nodene der alle kanter [[u8:$u$]] → [[v8:$v$]] har [[u8:$u$]] før [[v8:$v$]]. En DAG kan ha flere gyldige rekkefølger.")}</div>
            <SimTopo />
            <div className="rule"><b>Hvorfor virker det?</b> {rt("hvis det finnes en kant [[u8:$u$]] → [[v8:$v$]], må [[v8:$v$]] være ferdig før [[u8:$u$]]. Ellers ville [[v8:$v$]] vært grå da [[u8:$u$]] sjekket kanten, og det ville vært en bakoverkant. Derfor er [[f8:$u.f$]] større enn [[f8:$v.f$]], og [[u8:$u$]] kommer før i listen.")}</div>
            <div className="warn"><b>Sykel:</b> {rt("en graf med en sykel kan ikke sorteres topologisk. Den første noden i sykelen må komme før seg selv.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(V + E)$: DFS pluss å legge til hver node først i en liste.")}</div>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e26a-17"]} /></div>
          </div>
        );
      }
    },
    {
      id: 7, title: "Sterke komponenter", C: function T8t7() {
        return (
          <div>
            <Maa kunne="forklare forskjellen på sammenheng og sterk sammenheng, og finne sterke komponenter med to DFS." hvorfor="sterke komponenter viser hvilke noder som ligger i sykler, og komponentgrafen er asyklisk." />
            <div className="rule"><b>Sterkt sammenhengende komponent (SCC):</b> {rt("en maksimal mengde noder der hver node kan nå hver annen langs pilene.")}</div>
            <div className="rule"><b>Sammenheng og sterk sammenheng:</b> {rt("i en urettet graf er sammenheng nok. I en rettet graf må det finnes sti i begge retninger mellom to noder for at de skal være i samme SCC.")}</div>
            <SimSCC />
            <div className="rule"><b>Snudd graf G<sup>T</sup>:</b> {rt("samme noder som G, men alle kantene er snudd. Kanten [[u8:$u$]] → [[v8:$v$]] i G blir [[v8:$v$]] → [[u8:$u$]] i $G^T$.")}</div>
            <div className="rule"><b>Komponentgrafen:</b> {rt("hvis vi kollapser hver komponent til én node, blir resultatet en rettet, asyklisk graf.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(V + E)$: to DFS, og at vi snur alle kantene én gang.")}</div>
            <Fordyp tittel="Hvorfor virker det?">
              <p>{rt("Noden med størst [[f8:$f$]] ligger i en komponent som ingen andre komponenter har kanter inn til. I $G^T$ peker den komponenten ikke ut til andre komponenter, så DFS fra den finner nøyaktig den komponenten.")}</p>
            </Fordyp>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e25d-10"]} /></div>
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
            <div style={{ overflowX: "auto" }}><table className="tab">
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
                <tr><td>27</td><td>Traversering med prioritetskø: Dijkstra</td><td>Dekket i tema 2. Dijkstra er forelesning 10</td></tr>
              </tbody>
            </table></div>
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
              <Kort c={CL.blu}><b style={{ color: CL.blu }}>Trekant</b><div className="small">{rt("Kanten vi går gjennom første gang vi oppdager en node.")}</div></Kort>
              <Kort c={CL.bad}><b style={{ color: CL.bad }}>Bakoverkant</b><div className="small">{rt("Kant til en grå node. Den lager en sykel.")}</div></Kort>
              <Kort c="#0891b2"><b style={{ color: "#0891b2" }}>Forover-kant</b><div className="small">{rt("Kant til en svart node, med $d[v] > d[u]$.")}</div></Kort>
              <Kort c="#65a30d"><b style={{ color: "#65a30d" }}>Kryss-kant</b><div className="small">{rt("Kant til en svart node, med $d[v] < d[u]$.")}</div></Kort>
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
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_8 = LECTURE8;
