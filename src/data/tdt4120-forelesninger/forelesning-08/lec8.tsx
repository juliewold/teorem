// @ts-nocheck
import { ExamSection, RuntimeDerivation } from "../shared/felles-komponenter";
import { NodeVerdier, TabellBoks, rt8 as rt } from "./lec8-farger";
import "./lec8.css";
import { Graph, SimBFS, SimPrintPath, SimDFS, SimTopo, SimSCC, SimH9, TreKoer, EDGE, EX_V, EX_ADJ, EX_POS, EX_EDGES } from "./lec8-slide-sim";

// ---------- Forelesning 8: Traversering av grafer ----------
// Pensum: innledningen til del VI, kap. 20 (CLRS) og appendiks F. Læringsmål H1–H9 står i oversikten.
// Én graf går gjennom forelesningen: A–F. Pseudokodene er lysarkenes. Forklaringene er korte, og figurene bærer innholdet.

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

export function GrafNabo() {
  const hi = (a, b) => a === "A" && b === "C";
  const nodes = EX_V.map(id => ({ id, x: EX_POS[id][0], y: EX_POS[id][1], label: id, state: "w", tag: id === "A" ? "start" : undefined }));
  const edges = EX_EDGES.map(([a, b]) => ({ u: a, v: b, kind: hi(a, b) ? "cur" : "plain" }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)", gap: 14, alignItems: "start" }}>
      <div>
        <Graph nodes={nodes} edges={edges} W={490} H={300} directed />
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 4 }}>Nabolister</div>
        {EX_V.map(a => (
          <div key={a} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
            <span style={{ width: 30, height: 30, borderRadius: 999, background: "var(--line)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>{a}</span>
            {EX_ADJ[a].length ? EX_ADJ[a].map(b => (
              <span key={b} style={{ width: 30, height: 30, borderRadius: 8, border: "2px solid var(--fg)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 900, background: hi(a, b) ? "#fef3c7" : "var(--surface)", color: hi(a, b) ? "#422006" : "var(--fg)" }}>{b}</span>
            )) : <span style={{ color: "var(--muted)" }}>–</span>}
          </div>
        ))}
        <div style={{ fontSize: 14, fontWeight: 800, margin: "10px 0 4px" }}>Nabomatrise</div>
        <TabellBoks ids={EX_V} rows={EX_V.map(a => ({ label: a, key: "d", get: b => (EX_EDGES.some(([x, y]) => x === a && y === b) ? 1 : 0) }))} />
      </div>
    </div>
  );
}

// Rettet og urettet: samme fire noder. Pilen viser hvilken vei kanten kan brukes.
function RettetUrettet() {
  const pos = { a: [50, 50], b: [190, 50], c: [190, 170], d: [50, 170] };
  const nodes = ["a", "b", "c", "d"].map(id => ({ id, x: pos[id][0], y: pos[id][1], label: id, state: "w", hl: false }));
  const edges = [["a", "b"], ["b", "c"], ["c", "d"], ["d", "a"]].map(([u, v]) => ({ u, v, kind: "plain" }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <Graph nodes={nodes} edges={edges} W={240} H={220} directed />
        <div className="small muted" style={{ textAlign: "center" }}>{rt("Rettet: pilen viser vei.")}</div>
      </div>
      <div>
        <Graph nodes={nodes} edges={edges} W={240} H={220} />
        <div className="small muted" style={{ textAlign: "center" }}>{rt("Urettet: ingen pil. Går begge veier.")}</div>
      </div>
    </div>
  );
}

// De fire kanttypene i DFS. Fargen på kanten er den samme som i simuleringen.
function KantEksempel({ kind, vState, vTekst, forklaring }) {
  const nodes = [
    { id: "u", x: 40, y: 50, label: "u", state: "g", ringU: true },
    { id: "v", x: 150, y: 50, label: "v", state: vState, ringV: true }
  ];
  const edges = [{ u: "u", v: "v", kind }];
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "8px 10px", background: "var(--surface)" }}>
      <div style={{ fontWeight: 900, fontSize: 15, color: EDGE[kind] }}>{forklaring[0]}</div>
      <Graph nodes={nodes} edges={edges} W={200} H={100} directed radius={18} />
      <div style={{ fontSize: 14, marginTop: 4 }}>{rt(forklaring[1])}</div>
    </div>
  );
}

// Intuisjon: de tre nodene a, b, c kan nå hverandre i ring, så de er én sterk komponent. d kan bare nås, ikke nå tilbake.
function SterkIntro() {
  const nodes = [
    { id: "a", x: 60, y: 50, label: "a", state: "w" },
    { id: "b", x: 170, y: 50, label: "b", state: "w" },
    { id: "c", x: 115, y: 130, label: "c", state: "w" },
    { id: "d", x: 290, y: 130, label: "d", state: "w" }
  ];
  const edges = [{ u: "a", v: "b", kind: "plain" }, { u: "b", v: "c", kind: "plain" }, { u: "c", v: "a", kind: "plain" }, { u: "c", v: "d", kind: "plain" }];
  const pts = [{ x: 60, y: 50 }, { x: 170, y: 50 }, { x: 115, y: 130 }];
  return (
    <div className="rule">
      <b>Intuisjon:</b> {rt("a, b og c kan nå hverandre i ring, så de er én sterk komponent. Fra c kan vi gå til d, men ingen vei tilbake: d er en egen komponent.")}
      <div style={{ maxWidth: 360, margin: "6px auto 0" }}>
        <Graph nodes={nodes} edges={edges} W={360} H={190} directed groups={[{ pts, color: "#16a34a" }]} />
      </div>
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
            <RettetUrettet />
            <div className="rule"><b>Sti:</b> {rt("kanter etter hverandre. ")}<b>Sykel:</b> {rt("en lukket sti med minst én kant, der start- og sluttnoden er den eneste gjentatte noden. I en urettet graf må kantene være ulike.")}</div>
            <GrafNabo />
            <p>{rt("I en representasjon med nabolister peker hver node til listen over sine utgående naboer. I matrisen betyr 1 i rad $u$, kolonne $v$ at $u$ har en kant til $v$. En urettet kant lagres i begge retninger, så matrisen blir symmetrisk.")}</p>
            <h3>Minnebruk og kjøretider</h3>
            <p>{rt("I kjøretidsnotasjonen står $V$ for antall noder og $E$ for antall kanter.")}</p>
            <table className="tab">
              <thead><tr><th></th><th>Nabolister</th><th>Nabomatrise</th></tr></thead>
              <tbody>
                <tr><td><b>Minnebruk</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V^2)$")}</td></tr>
                <tr><td><b>Finn alle kantene</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$\\Theta(V^2)$")}</td></tr>
                <tr><td><b>{rt("Finnes kanten $(u,v)$?")}</b></td><td>{rt("$O(V)$ i verste fall")}</td><td>{rt("$\\Theta(1)$")}</td></tr>
              </tbody>
            </table>
            <p>{rt("Ved traversering leser vi nabolisten $\\mathrm{Adj}[u]$ for å finne naboene til $u$. Det er særlig effektivt når grafen har få kanter. I en nabomatrise må vi skanne hele raden for å finne naboene. For å teste én bestemt kant holder det å lese cellen $A[u,v]$.")}</p>
            <p className="small muted">{rt("CLRS 4. utgave, s. 551, oppgir minnebruken og kjøretidene for å finne alle kantene. Grensene for ett kantoppslag følger av å søke i én naboliste eller lese én matrisecelle.")}</p>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e24a-10", "o8-10", "o8-11"]} /></div>
          </div>
        );
      }
    },
    {
      id: 2, title: "Generell traversering", C: function T8t2() {
        return (
          <div>
            <Maa kunne="forklare hvordan kø, stakk og prioritet påvirker rekkefølgen." hvorfor="valg av uttaksregel endrer hvilken node som behandles først og kan endre traverseringstreet." />
            <div className="rule"><b>Hvorfor traverserer vi?</b> {rt("for å besøke alle noder vi kan nå fra en startnode, uten å gå i ring. Vi vet bare om startnoden i starten, og finner resten ved å følge kantene.")}</div>
            <div className="rule"><b>Idé:</b> {rt("hold en mengde [[Q:$Q$]] med noder som er oppdaget, men ikke behandlet. Ta ut én, sjekk naboene, og legg til de nye.")}</div>
            <div className="rule"><b>Traverseringstre (H8):</b> {rt("kantene vi går gjennom første gang vi oppdager en node, altså [[pi:$\\pi$]]-pekerne, danner et tre. BFS gir ett tre fra startnoden. DFS gir en skog ved å starte et nytt tre når den ytre løkken finner en node som fortsatt er hvit. I eksemplet står F alene, så den får sitt eget tre.")}</div>
            <TreKoer />
            <h3>Vilkårlig prioritetskø (H9)</h3>
            <p>I eksemplet betyr et lavere tall høyere prioritet. Pseudokoden beskriver framgangsmåten i pensumheftets appendiks F.</p>
            <div className="rule"><b>Intuisjon:</b> {rt("en venteliste. FIFO tar den eldste, LIFO tar den nyeste. Her tas noden med lavest tall. Rekursiv DFS bruker dessuten stakken til å huske hvor hver naboliste skal fortsette.")}</div>
            <SimH9 />
            <Fordyp tittel="Hvorfor finner vi alle nåbare noder?">
              <p>Hvis en sti fra start ender i en uoppdaget node, må den ha en første kant fra en oppdaget node til en uoppdaget node. Ved slutt er alle oppdagede noder behandlet, så den kanten må ha blitt undersøkt og målnoden oppdaget.</p>
            </Fordyp>
            <Fordyp tittel="Samme idé i Prim og Dijkstra">
              <p>I CLRS legges alle nodene i køen før løkken i begge algoritmene. Dijkstra prioriterer minste kjente avstand fra kilden, og Prim prioriterer minste kantvekt fra treet til noden. Nøklene kan reduseres underveis når en bedre vei eller kant blir funnet.</p>
            </Fordyp>
            <Fordyp tittel="Kjøretid med prioritetskø">
              <p>{rt("En binærhaug lagres i en tabell. Innsetting og uttak reparerer haugordenen langs én sti i treet. Med faste prioriteter settes hver nådd node inn og tas ut én gang. Inkludert initialisering og skanning av nabolister er en øvre grense $O(E + V\\lg(V+1))$. Hvis en variant også oppdaterer prioritet høyst én gang per undersøkte kant, kommer det opptil $O(E\\lg(V+1))$ i tillegg.")}</p>
            </Fordyp>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e25d-6", "e18a-6", "e22a-5", "o8-7", "o8-8"]} /></div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Bredde-først-søk (BFS)", C: function T8t3() {
        return (
          <div>
            <Maa kunne="kjøre BFS for hånd, og bruke d og π til å finne korteste vei i antall kanter." hvorfor="BFS er den enkleste måten å finne korteste vei i en graf uten vekter." />
            <p>{rt("Start med en rettet eller urettet graf og én kilde $s$. BFS beregner antall kanter i en korteste sti fra $s$ til hver nåbar node og lagrer én forgjenger per oppdaget node.")}</p>
            <SimBFS />
            <div className="rule"><b>Korteste vei:</b> {rt("[[d:$d$]] er antall kanter fra [[v:$A$]]. En unåbar node beholder $∞$ og har ingen forgjenger. Følg π bakover: $\\pi[D] = C$ og $\\pi[C] = A$, så stien er $A \\to C \\to D$.")}</div>
            <h3>Skriv ut stien (PRINT-PATH)</h3>
            <p>{rt("Kallene går bakover $D, C, A$. Skriv ut $A$ i basistilfellet og deretter $C, D$ på vei tilbake. Hvis en annen node enn start har $\\pi = \\mathrm{NIL}$, finnes ingen sti.")}</p>
            <SimPrintPath />
            <p>{rt("Med ferdige BFS-forgjengere fra $s$ tar Print-Path $\\Theta(k)$ tid for en sti med $k$ noder. Hvis målet er unåbart, skriver den én melding i konstant tid.")}</p>
            <div className="warn"><b>Viktig:</b> {rt("BFS minimerer antall kanter. Det gir også minste sum av vekter når alle kanter har samme ikke-negative vekt. Ved vekt null har alle stier sum null.")}</div>
            <Fordyp tittel="Hvorfor er d lik korteste avstand?">
              <ol className="plain">
                <li>{rt("Køen har $d$-verdier i ikke-synkende rekkefølge, og forskjellen mellom første og siste er høyst 1.")}</li>
                <li>{rt("Når [[v:$v$]] oppdages fra [[u:$u$]], settes $v.d = u.d + 1$.")}</li>
                <li>{rt("Hvis en kortere sti til $v$ fantes, ville forgjengeren på den stien vært tatt ut tidligere. Da ville $v$ allerede blitt oppdaget med den kortere avstanden.")}</li>
              </ol>
            </Fordyp>
            <div className="rule"><b>Kjøretid:</b> {rt("Med nabolister og $O(1)$ tid per køoperasjon: $O(V+E)$, og $\\Theta(V+E)$ i verste fall. Vi initialiserer alle noder, men skanner bare listene til dem kilden når. Med nabomatrise sjekkes $V$ plasser per nådd node, altså $\\Theta(V^2)$ i verste fall.")}</div>
            <Fordyp tittel="Slik lagres FIFO-køen">
              <p>{rt("En sirkulær tabell med plass til $V$ noder kan bruke en indeks for første element og en teller for antall elementer. Uttak flytter fronten ett hakk. Innsetting skriver i neste ledige posisjon etter siste element. Begge operasjonene tar konstant tid og køen bruker $O(V)$ plass.")}</p>
            </Fordyp>
            <Fordyp tittel="Utledning når alle noder nås">
              <RuntimeDerivation title="BFS" code={[["1–4", "for each u ≠ s: hvit, d = ∞, π = NIL"], ["10", "while Q ≠ ∅"], ["11", "u = Dequeue(Q)"], ["12", "for each v ∈ G.Adj[u]"], ["13–17", "if v hvit: oppdag, Enqueue"], ["18", "u.color = black"]]} cols={["Antall ganger"]} lineColors={{ "1–4": "blue", "10": "purple", "11": "teal", "12": "orange", "13–17": "pink", "18": "green" }} rows={[{ line: "1–4", code: "initialisering", counts: ["$|V| - 1$"], why: "én gang per node" }, { line: "10", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per node som køes, pluss én som stopper" }, { line: "11", code: "Dequeue(Q)", counts: ["$|V|$"], why: "hver node køes og tas ut høyst én gang" }, { line: "12", code: "for each v ∈ G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "13–17", code: "if v hvit: oppdag", counts: ["$\\Theta(E)$"], why: "én test per kant. Oppdagelsen skjer høyst $|V|$ ganger" }, { line: "18", code: "u.color = black", counts: ["$|V|$"], why: "én gang per node" }]} sums={["[[blue:$(|V| - 1)$]] + [[purple:$(|V| + 1)$]] + [[teal:$|V|$]] + [[orange:$\\Theta(E)$]] + [[pink:$\\Theta(E)$]] + [[green:$|V|$]] = [[green:$\\Theta(V + E)$]]"]} result={"$\\Theta(V + E)$."} />
            </Fordyp>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e24a-7", "e26a-1", "e17d-1a", "o8-12", "o8-15", "o8-5"]} /></div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Dybde-først-søk (DFS)", C: function T8t4() {
        return (
          <div>
            <Maa kunne="utføre DFS for hånd: sette d- og f-tider og bygge DFS-skogen." hvorfor="DFS ligger bak kantklassifisering, topologisk sortering og sterke komponenter." />
            <p>{rt("Full DFS får en rettet eller urettet graf som input. Den prøver alle noder som røtter og beregner en skog med forgjengere, oppdagelsestider og sluttider.")}</p>
            <SimDFS />
            <h3>Avstand mot tidspunkt</h3>
            <div className="rule"><b>BFS:</b> {rt("d er antall kanter fra A. ")}<b>DFS:</b> {rt("d og f er klokkeslett. A får d = 1 og f = 10.")}</div>
            <NodeVerdier ids={EX_V} columns={[
              { label: "BFS d", role: "d", get: x => ({ A: 0, B: 1, C: 1, D: 2, E: 1, F: "∞" })[x] },
              { label: "DFS d", role: "d", get: x => ({ A: 1, B: 2, C: 3, D: 4, E: 8, F: 11 })[x] },
              { label: "DFS f", role: "f", get: x => ({ A: 10, B: 7, C: 6, D: 5, E: 9, F: 12 })[x] }
            ]} />
            <div className="rule"><b>Parentesteoremet:</b> {rt("intervallene fra d til f er enten inne i hverandre eller helt atskilt. B (2–7) inneholder C (3–6), så C er etterkommer av B. B og E (8–9) er atskilt. Når et rekursivt kall starter, må det avsluttes før det ytre kallet kan avsluttes. Kall der det ene er ferdig før det andre starter, får atskilte intervaller.")}</div>
            <div className="rule"><code>(A (B (C (D D) C) B) (E E) A) (F F)</code></div>
            <div className="rule"><b>DFS med stakk:</b> {rt("Hver ramme husker noden og neste nabo. Når A finner B, blir A liggende mens B legges øverst. Fortsett med C og D. Når D er tom for naboer, settes f[D] = 5 og D tas av. C fortsetter der den slapp. Når stakken tømmes, fortsetter den ytre løkken og starter et nytt tre ved F.")}</div>
            <Fordyp tittel="Slik erstatter en stakk rekursjonen">
              <ol className="plain">
                <li>Legg en ramme for hver ny hvit rot på stakken. Registrer oppdagelsestid og farge.</li>
                <li>Les neste nabo fra rammen øverst og flytt nabopekeren fram. Hvis naboen er hvit, sett forgjengeren og legg en ny ramme for naboen øverst.</li>
                <li>Når rammen øverst er ferdig med alle naboene, registrer sluttid, farg noden svart og ta av rammen. Når stakken er tom, fortsett den ytre løkken.</li>
              </ol>
              <p>{rt("Den eksplisitte stakken bruker $O(V)$ plass. Hver ramme husker noden og én posisjon i nabolisten, så kjøretiden forblir $\\Theta(V+E)$ med nabolister.")}</p>
            </Fordyp>
            <Fordyp tittel="Hvit-sti-teoremet">
              <p>{rt("[[v:$v$]] er en etterkommer av [[u:$u$]] i DFS-treet hvis og bare hvis det rett før [[u:$u$]] blir grå finnes en sti fra $u$ til [[v:$v$]] med bare hvite noder. Når B oppdages, er B, C og D hvite rett før fargeskiftet, og $B \\to C \\to D$ viser hvorfor D blir etterkommer av B.")}</p>
              <p>{rt("Hvorfor? Forgjengerstien til en etterkommer ble oppdaget etter $u$, så disse nodene var hvite da $u$ ble oppdaget. Omvendt, gå langs en hvit sti fra $u$. Hver etterkommer behandler alle utgående kanter før kallet for $u$ kan avsluttes. Neste node på stien blir da oppdaget i det samme rekursive kallet, eller er allerede oppdaget i en tidligere gren av det kallet.")}</p>
            </Fordyp>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(V+E)$ med nabolister. Full DFS besøker alle noder og skanner hver liste én gang. En urettet kant har to listeoppføringer. Med matrise skanner vi $V$ rader à $V$ plasser, altså $\\Theta(V^2)$.")}</div>
            <Fordyp tittel="Utledning av kjøretiden">
              <RuntimeDerivation title="DFS" code={[["1–3", "for each u: hvit, π = nil"], ["4", "time = 0"], ["5–7", "for each u: if hvit, DFS-Visit(G, u)"], ["V1–V3", "time = time + 1, u.d = time, u.color = gray"], ["V4–V7", "for each v ∈ G.Adj[u], if hvit: DFS-Visit"], ["V8–V10", "time = time + 1, u.f = time, u.color = black"]]} cols={["Antall ganger"]} lineColors={{ "1–3": "blue", "4": "purple", "5–7": "teal", "V1–V3": "orange", "V4–V7": "pink", "V8–V10": "green" }} rows={[{ line: "1–3", code: "init", counts: ["$|V|$"], why: "én gang per node" }, { line: "4", code: "time = 0", counts: ["1"], why: "kjøres én gang" }, { line: "5–7", code: "hovedløkken", counts: ["$|V|$"], why: "én test per node" }, { line: "V1–V3", code: "start på u", counts: ["$|V|$"], why: "DFS-Visit kalles én gang per node" }, { line: "V4–V7", code: "naboløkken", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "V8–V10", code: "slutt på u", counts: ["$|V|$"], why: "én gang per node" }]} sums={["[[blue:$|V|$]] + [[purple:$1$]] + [[teal:$|V|$]] + [[orange:$|V|$]] + [[pink:$\\Theta(E)$]] + [[green:$|V|$]] = [[green:$\\Theta(V + E)$]]"]} result={"$\\Theta(V + E)$."} />
            </Fordyp>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e16d-2", "e24d-6", "o8-14", "o8-16"]} /></div>
          </div>
        );
      }
    },
    {
      id: 5, title: "Kantklassifisering", C: function T8t5() {
        return (
          <div>
            <Maa kunne="klassifisere en kant i DFS som trekant, bakoverkant, forover-kant eller kryss-kant." hvorfor="en rettet graf har en sykel akkurat når DFS finner en bakoverkant." />
            <p>{rt("Når DFS sjekker kanten $u \\to v$, avgjør fargen til [[v:$v$]] typen. Fargene er de samme som i simuleringen på tema 4.")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 10 }}>
              <KantEksempel kind="tree" vState="w" vTekst="d = –" forklaring={["Trekant", "[[v:$v$]] er hvit. Vi går dit, og kanten blir en del av DFS-skogen."]} />
              <KantEksempel kind="back" vState="g" vTekst="grå" forklaring={["Bakoverkant", "[[v:$v$]] er grå, altså på kallstakken. Kanten lager en sykel."]} />
              <KantEksempel kind="fwd" vState="b" vTekst="d[v] > d[u]" forklaring={["Forover-kant", "[[v:$v$]] er svart, og $d[v] > d[u]$. Den er en ferdig etterkommer av $u$."]} />
              <KantEksempel kind="cross" vState="b" vTekst="d[v] < d[u]" forklaring={["Kryss-kant", "[[v:$v$]] er svart, og $d[v] < d[u]$. Den ble ferdig i en tidligere gren."]} />
            </div>
            <div className="rule"><b>Slik kjenner du dem igjen på eksamen:</b> {rt("hvit = trekant. Grå = bakoverkant, også for en løkke $u \\to u$. Svart: sammenlign $d$. I en urettet graf klassifiseres hver kant første gang den undersøkes. Da finnes bare trekanter og bakoverkanter. Den motsatte forekomsten av en trekant blir derfor ikke en bakoverkant.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("en rettet graf er en DAG akkurat når DFS ikke finner noen bakoverkanter.")}</div>
            <Fordyp tittel="Hvorfor avslører DFS enhver rettet sykel?">
              <p>{rt("En bakoverkant lukker en sykel sammen med trestien fra forfaren. Omvendt, velg første node $v$ som oppdages på en sykel. Resten av sykelen er hvit når $v$ oppdages. Hvit-sti-teoremet gjør forgjengeren til $v$ på sykelen til en etterkommer av $v$. Kanten tilbake til $v$ blir derfor en bakoverkant.")}</p>
            </Fordyp>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e18d-10", "o8-23", "o8-24"]} /></div>
          </div>
        );
      }
    },
    {
      id: 6, title: "Topologisk sortering", C: function T8t6() {
        return (
          <div>
            <Maa kunne="forklare hva en DAG er, og sortere en DAG topologisk med DFS." hvorfor="en topologisk rekkefølge respekterer avhengigheter, for eksempel når pakker må installeres i riktig rekkefølge." />
            <div className="rule"><b>DAG</b> = en rettet graf uten sykler. I eksemplet er nodene klær, og <b>pilen skjorte → slips</b> betyr at skjorten må tas på før slipset. Følger du pilene, kan du aldri komme tilbake til plagget du startet ved.</div>
            <div className="rule"><b>Topologisk sortering</b> = en rekkefølge av nodene der alle piler peker mot høyre. Du kan lese den av figuren: piler angir hvilke noder som må komme før andre. Flere rekkefølger kan være gyldige.</div>
            <SimTopo />
            <div className="rule"><b>Hvordan listen bygges:</b> {rt("hver gang en node blir ferdig (f), settes den først i listen. Den som ble ferdig sist, står først.")}</div>
            <div className="rule"><b>Hvorfor virker det?</b> {rt("en pil $u \\to v$ gir $v.f < u.f$: $v$ må bli ferdig før $u$, fordi $v$ enten er hvit og fullføres i et rekursivt kall, eller allerede er svart. En grå $v$ ville gitt en bakoverkant og dermed en sykel. Dermed kommer $u$ før $v$ i listen.")}</div>
            <div className="warn"><b>Sykel:</b> {rt("en graf med en sykel kan ikke sorteres. Den første noden i sykelen må komme før seg selv.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(V + E)$ med nabolister når hver innsetting fremst i den lenkede listen tar konstant tid. Med nabomatrise dominerer DFS med $\\Theta(V^2)$.")}</div>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e26a-17", "e19n-4", "e21d-2", "o8-13", "o8-4"]} /></div>
          </div>
        );
      }
    },
    {
      id: 7, title: "Sterke komponenter", C: function T8t7() {
        return (
          <div>
            <Maa kunne="forklare forskjellen på sammenheng og sterk sammenheng, og finne sterke komponenter med to DFS." hvorfor="sterke komponenter samler noder som kan nå hverandre begge veier. Komponentgrafen er asyklisk." />
            <SterkIntro />
            <SimSCC />
            <div className="rule"><b>Snudd graf $G^T$:</b> {rt("de samme nodene, men alle kantene er snudd. Komponentene er de samme i $G$ og $G^T$.")}</div>
            <Fordyp tittel="Hvorfor virker det?">
              <p>{rt("For en kant fra komponent $C$ til komponent $D$ har $C$ større maksimal sluttid enn $D$. Oppdages $C$ først, kan DFS nå og fullføre $D$ før den avslutter i $C$. Oppdages $D$ først, kan den ikke nå $C$, og blir ferdig først. Derfor kan neste rot i $G^T$ bare nå sin egen komponent og komponenter som allerede er ferdige.")}</p>
            </Fordyp>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(V + E)$ med nabolister: to DFS og én gjennomgang for å snu kantene. Legg hver ferdig node først i en lenket liste for å få synkende sluttid i $\\Theta(V)$ tid. Å lagre den transponerte grafen krever $\\Theta(V+E)$ ekstra plass med nabolister. Med nabomatrise tar de to DFS-passene og transponeringen $\\Theta(V^2)$.")}</div>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["e25d-10", "o8-17", "o8-18", "o8-19", "o8-20"]} /></div>
          </div>
        );
      }
    },
    {
      id: 8, title: "Øving 8", C: function T8t8Oving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("nabolister og nabomatriser, BFS og DFS, topologisk sortering, sterke komponenter og kantklassifisering. Løsningene følger lf-08.")}</div>
            <div className="warn"><b>Ikke med her:</b> {rt("refleksjon (oppgave 1), kodeoppgaver (6, 9, 22), og oppgavene under.")}</div>
            <div style={{ overflowX: "auto" }}><ExamSection ids={["o8-4", "o8-5", "o8-7", "o8-8", "o8-10", "o8-11", "o8-12", "o8-13", "o8-14", "o8-15", "o8-16", "o8-17", "o8-18", "o8-19", "o8-20", "o8-23", "o8-24"]} /></div>
            <div className="rule"><b>Ikke kort ennå:</b> {rt("2 og 3 (figurer som ikke stemmer med fasit, se dokumentasjonen). 21 og 25 er anvendelser, og er dekket av tema 2 og 3. 26 og 27 er diskusjoner.")}</div>
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", C: function T8t9() {
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3>Begrepene</h3>
            <TabellBoks ids={["Trekant", "Bakover", "Forover", "Kryss"]} rows={[{ label: "Kant", key: "ingen", get: x => ({ Trekant: "hvit", Bakover: "grå", Forover: "svart, d[v] > d[u]", Kryss: "svart, d[v] < d[u]" })[x] }]} />
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Nøkkelidé</th></tr></thead>
              <tbody>
                <tr><td><b>BFS</b></td><td>{rt("$\\Theta(V + E)$ i verste fall")}</td><td>{rt("FIFO-kø. Korteste vei uten vekter.")}</td></tr>
                <tr><td><b>DFS</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("Dypt først. d- og f-tider.")}</td></tr>
                <tr><td><b>Topologisk sortering</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("DFS, og sett hver ferdig node først.")}</td></tr>
                <tr><td><b>SCC</b></td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("DFS på G, snu kantene, DFS etter synkende f.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> {rt("Med nabolister har BFS og DFS samme verste-fallskjøretid. Forskjellen er køen eller stakken, og det de gir: avstander, eller d- og f-tider.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_8 = LECTURE8;
