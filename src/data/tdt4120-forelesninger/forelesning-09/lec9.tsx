// @ts-nocheck
import { ExamSection, RuntimeDerivation, colorPseudo, rt } from "../shared/felles-komponenter";
import { MST_ALT_TREE, MST_ARB_TREE, MST_EDGES, MST_FINAL_TREE, MST_NODES, SimCompare, SimCutLight, SimForestDS, SimKruskal, SimPrim, TRI_EDGES, TRI_MST, TRI_NODES, TRI_SPT, mstWeight } from "./lec9-sim";
import { GraphBoard } from "../forelesning-08/lec8-tegning";
import { Eks, MSol } from "../shared/felles-losning";
import { PseudoBlock } from "../forelesning-02a/lec2a";

// ---------- Forelesning 9: Minimale spenntrær ----------
// Pensum: Kap. 19 (Disjoint sets: innledning, 19.1 og 19.3) og kap. 21 (Minimum spanning trees).
// Læringsmål I1–I6 og Z1–Z10 (dekningstabellen står i kvalitetsdokumentet).
// Pseudokodene er gjengitt slik de står på lysarkene (forelesn09_kort): Make-Set, Find-Set, Union og Link (s. 11–29),
// Connected-Components og Same-Component (s. 45–56), Generic-MST (s. 116–121), MST-Kruskal (s. 154–165) og MST-Prim (s. 232–251).
// Fibonacci-hauger og Borůvkas algoritme er utenfor pensum for denne forelesningen.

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


// Eksamensgrafer fra figurene i oppgavene. Nodene står med faste plasser, og kantene er (fra, til, vekt).
export const EX16_NODES = { "1": [50, 50], "2": [160, 50], "3": [270, 50], "4": [50, 200], "5": [160, 200], "6": [270, 200] };
export const EX16_EDGES = [["1", "2", 16], ["2", "3", 18], ["3", "6", 13], ["1", "4", 10], ["1", "5", 14], ["2", "5", 10], ["2", "6", 19], ["4", "5", 14], ["5", "6", 16]];
export const EX17_EDGES = [["1", "2", 14], ["2", "3", 18], ["1", "4", 13], ["1", "5", 14], ["2", "5", 19], ["2", "6", 16], ["3", "6", 10], ["4", "5", 16], ["5", "6", 10]];

// Pseudokode fra lysarkene (linje for linje).
const CONN_LINES = ["for each vertex v ∈ G.V", "  Make-Set(v)", "for each edge (u, v) ∈ G.E", "  if Find-Set(u) ≠ Find-Set(v)", "    Union(u, v)"];
const SAME_LINES = ["if Find-Set(u) == Find-Set(v)", "  return true", "else return false"];
const GENMST_LINES = ["A = ∅", "while A does not form a spanning tree", "  find an edge (u, v) that is safe for A", "  A = A ∪ {(u, v)}", "return A"];

export const LECTURE9 = {
  no: "9", title: "Minimale spenntrær", themes: [
    {
      id: 1, title: "Disjunkte mengder", C: function T9t1() {
        return (
          <div>
            <Maa kunne="Make-Set, Find-Set og Union i skog-implementasjonen. Forklare hvorfor FIND-SET(u) ≠ FIND-SET(v) betyr at kanten (u, v) ikke lager en sykel (I1)." hvorfor="Kruskal må raskt vite om to noder allerede er koblet sammen." />
            <table className="tab">
              <thead><tr><th>Operasjon</th><th>Gjør</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>MAKE-SET(x)</b></td><td>ny mengde {"{x}"}, med x som representant</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>FIND-SET(x)</b></td><td>representanten (roten) for mengden til x</td><td>{rt("$O(\\alpha(n))$ amortisert")}</td></tr>
                <tr><td><b>UNION(x, y)</b></td><td>slår sammen mengdene til x og y</td><td>{rt("$O(\\alpha(n))$ amortisert")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Tre ting som ikke må forveksles:</b></div>
            <table className="tab">
              <thead><tr><th></th><th>Graf</th><th>Spenntre</th><th>Union-Find-tre</th></tr></thead>
              <tbody>
                <tr><td><b>Hva er det?</b></td><td>alle nodene og alle kantene</td><td>de kantene vi har valgt</td><td>pekere mellom noder i én mengde</td></tr>
                <tr><td><b>Antall kanter</b></td><td>E</td><td>|V| − 1</td><td>|V| − (antall mengder)</td></tr>
                <tr><td><b>Pekere</b></td><td>ingen retning</td><td>ingen retning</td><td>x.p peker mot forelderen, og roten peker på seg selv</td></tr>
              </tbody>
            </table>
            <SimForestDS />
            <div className="rule"><b>Hovedinnhold:</b> Hver mengde er et tre. Representanten er roten. Union kobler rotene sammen, og lav rang henger under høy rang.</div>
            <div className="rule"><b>Huskeregel:</b> {rt("hvis $\\text{FIND-SET}(u) \\neq \\text{FIND-SET}(v)$, er u og v i ulike trær. Da lager kanten $(u, v)$ ikke en sykel.")}</div>
            <h3>Connected-Components og Same-Component</h3>
            <div className="rule">Connected-Components finner komponentene i grafen: én mengde per node, og en Union per kant som binder sammen to ulike mengder.</div>
            <PseudoBlock title="Connected-Components(G)" lines={CONN_LINES} />
            <PseudoBlock title="Same-Component(u, v)" lines={SAME_LINES} />
            <div className="warn"><b>Snubletråd:</b> {rt("Same-Component gir riktig svar bare etter Connected-Components.")}</div>
            <Fordyp tittel="Kjøretid og hvorfor skogen er rask">
              <div className="rule">{rt("Med union etter rang og pekerkomprimering er hver operasjon amortisert $O(\\alpha(n))$. $\\alpha$ vokser så sakte at den er under 5 for alle praktiske $n$. Derfor sier vi «nesten konstant».")}</div>
              <div className="rule"><b>Rang</b> er en øvre grense for høyden på treet, ikke høyden selv. Ved LINK henger det lave treet under det høye. Ved lik rang øker rangen til roten med 1.</div>
              <div className="rule"><b>Pekerkomprimering</b> peker alle nodene på søkestien direkte til roten. Rangene endres ikke.</div>
            </Fordyp>
            <ExamSection ids={["e25d-7"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Spenntre, snitt og trygge kanter", C: function T9t2() {
        return (
          <div>
            <Maa kunne="forklare spenntre, minimalt spenntre, snitt, lett kant og trygg kant. Bruke snittegenskapen til å finne en trygg kant (I2, I3, I4)." hvorfor="Kruskal og Prim er begge Generic-MST. Hvert steg legger til en trygg kant." />
            <div className="rule"><b>Spenntre:</b> alle nodene, sammenhengende, uten sykler. Har alltid |V| − 1 kanter. <b>Minimalt</b> er det spenntreet med minst total vekt.</div>
            <div className="rule"><b>Totalvekt:</b> summen av vektene på kantene i treet.</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                <div className="small"><b>Opprinnelig graf</b>, 14 kanter</div>
                <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={[]} h={230} />
              </div>
              <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                <div className="small"><b>Et spenntre</b>, 8 kanter, vekt 48</div>
                <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={MST_ARB_TREE} h={230} />
                <div className="small muted">{rt("$4 + 8 + 7 + 9 + 10 + 2 + 1 + 7 = 48$")}</div>
              </div>
              <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                <div className="small"><b>Minimalt spenntre</b>, 8 kanter, vekt 37</div>
                <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={MST_FINAL_TREE} h={230} />
                <div className="small muted">{rt("$1 + 2 + 2 + 4 + 4 + 7 + 8 + 9 = 37$")}</div>
              </div>
            </div>
            <h3>Minimalt spenntre er ikke unikt</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                <div className="small"><b>Et annet minimalt spenntre</b>: <b>bc</b> (8) erstatter <b>ah</b> (8), vekt 37</div>
                <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={MST_ALT_TREE} h={230} />
              </div>
              <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                <div className="small"><b>Korteste-vei-tre fra s</b> (s–a og s–b, vekt 4) er ikke minimalt. Det minimale er a–b og s–a (vekt 3).</div>
                <GraphBoard nodes={TRI_NODES} edges={TRI_EDGES} tree={TRI_SPT} h={230} />
              </div>
            </div>
            <div className="rule">Like vekter gir flere minimale spenntrær. Korteste-vei-treet er laget for korteste vei fra én node, og det minimerer ikke den totale vekten.</div>
            <h3>Snitt, lett kant og trygg kant</h3>
            <div className="rule"><b>Snitt:</b> {rt("en deling av nodene i $S$ og $V - S$. En kant krysser snittet hvis endene ligger på hver sin side.")}</div>
            <div className="rule"><b>Lett kant:</b> den kanten som krysser snittet og har lavest vekt.</div>
            <div className="rule"><b>Trygg kant:</b> {rt("en kant vi kan legge til [[teal:$A$]] uten å ødelegge at [[teal:$A$]] er del av et minimalt spenntre. Den er en lett kant over et snitt som respekterer [[teal:$A$]].")}</div>
            <div className="rule"><b>Respekterer:</b> {rt("snittet respekterer [[teal:$A$]] hvis ingen kant i [[teal:$A$]] krysser det.")}</div>
            <SimCutLight />
            <h3>Generic-MST</h3>
            <div className="rule"><b>Generic-MST</b> er ikke en konkret algoritme. Den sier bare hva som må skje: så lenge A ikke er et spenntre, finn en trygg kant og legg den til.</div>
            <PseudoBlock title="Generic-MST(G, w)" lines={GENMST_LINES} />
            <div className="warn"><b>Snubletråd:</b> {rt("det holder ikke at kanten er lett. Den må krysse et snitt som respekterer [[teal:$A$]].")}</div>
            <Fordyp tittel="Hvorfor er en lett kant over et respektert snitt trygg?">
              <div className="rule">{rt("Anta at A er del av et minimalt spenntre T, og at (u, v) er en lett kant over et snitt som respekterer A. Hvis (u, v) ikke er i T, har T en annen kant (x, y) over snittet. Bytt (x, y) med (u, v). Treet forblir et spenntre, og vekten blir ikke større, fordi (u, v) er lettest. Dermed er A ∪ {(u, v)} del av et minimalt spenntre.")}</div>
              <div className="rule"><b>Broeksempelet:</b> to byer på hver sin side av en elv. Elven er snittet. Den billigste broen over elven som ingen av de eksisterende broene krysser, er trygg.</div>
            </Fordyp>
            <Fordyp tittel="Flere påstander om spenntrær">
              <ul className="plain">
                <li>Alle vekter ulike: {rt("da finnes ett minimalt spenntre.")} Like vekter kan gi flere.</li>
                <li>{rt("En kant som er strengt lettest i hele grafen, er med i alle minimale spenntrær.")}</li>
                <li>{rt("En kant som er strengt tyngst, er med i alle minimale spenntrær hvis den er en bro (ingen sykel går gjennom den), og i ingen hvis den ligger i en sykel.")}</li>
                <li>{rt("MST-Prim med maks-kø, eller MST-Kruskal med kanter sortert synkende, gir et maksimalt spenntre.")}</li>
              </ul>
            </Fordyp>
            <ExamSection ids={["e24d-12"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Kruskal", C: function T9t3() {
        return (
          <div>
            <Maa kunne="utføre MST-Kruskal for hånd: sortere kantene, sjekke Find-Set(u) ≠ Find-Set(v), og slå sammen. Kjøretiden O(E lg E) = O(E lg V) (I5)." hvorfor="Hver kant må sjekkes med Find-Set, og det er her skogen fra tema 1 brukes." />
            <div className="rule"><b>Idé:</b> ta alltid den letteste kanten som ikke lager en sykel. Det er grådig: vi ser bare på én kant om gangen.</div>
            <div className="rule"><b>Input:</b> sammenhengende, urettet graf G med vekter w. <b>Output:</b> kantene i et minimalt spenntre.</div>
            <SimKruskal />
            <Fordyp tittel="Kjøretid for MST-Kruskal">
              <Eks tittel="Slik finner du kjøretiden til MST-Kruskal">
                <RuntimeDerivation title="MST-Kruskal" code={[["1", "A = ∅"], ["2", "for each v ∈ G.V"], ["3", "Make-Set(v)"], ["4", "create list of edges in G.E"], ["5", "sort edge list by w"], ["6", "for each edge (u, v) in list"], ["7", "if Find-Set(u) ≠ Find-Set(v)"], ["8", "A = A ∪ {(u, v)}"], ["9", "Union(u, v)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "purple", "4": "teal", "5": "teal", "6": "orange", "7": "pink", "8": "green", "9": "amber" }} rows={[{ line: "1", code: "A = ∅", counts: ["1"], why: "kjøres én gang" }, { line: "2–3", code: "Make-Set(v)", counts: ["$|V|$"], why: "én gang per node" }, { line: "4–5", code: "liste og sortering", counts: ["$\\Theta(E \\lg E)$"], why: "sortering er det dyreste steget" }, { line: "6", code: "for each edge", counts: ["$|E|$"], why: "én runde per kant" }, { line: "7", code: "Find-Set(u) ≠ Find-Set(v)", counts: ["$2|E|$"], why: "to Find-Set per kant, hver nesten konstant" }, { line: "8", code: "A = A ∪ {(u, v)}", counts: ["$|V| - 1$"], why: "[[teal:$A$]] får $|V| - 1$ kanter" }, { line: "9", code: "Union(u, v)", counts: ["$|V| - 1$"], why: "én gang per kant som legges til" }]} sums={["[[purple:$|V|$]] + [[teal:$\\Theta(E \\lg E)$]] + [[pink:$O(E \\cdot \\alpha(V))$]] = $O(E \\lg E)$"]} result="$O(E \\lg E) = O(E \\lg V)$. Fordi $E \\le V^2$, er $\\lg E \\le 2 \\lg V$, så de to er like i størrelse." />
              </Eks>
              <div className="rule"><b>Forutsetninger (CLRS 21.2):</b> {rt("grafen er sammenhengende, så $|E| \\ge |V| - 1$. Sorteringen er sammenligningsbasert. Skogen bruker union etter rang og pekerkomprimering.")}</div>
            </Fordyp>
            <Fordyp tittel="Hvorfor er Kruskal korrekt?">
              <div className="rule">{rt("La (u, v) være kanten som legges til, og la S være mengden til u. Da er S én komponent av [[teal:$A$]], og snittet (S, V − S) respekterer [[teal:$A$]]. Anta at en lettere kant (x, y) krysser snittet. Den ble behandlet før (u, v). Ble den lagt til, er den i [[teal:$A$]], og da kan den ikke krysse snittet, fordi S er en komponent. Ble den hoppet over, lå x og y i samme komponent, og da kan ikke kanten krysse snittet heller. Motsigelse: (u, v) er en lett kant over snittet, altså trygg. Kruskal er derfor et Generic-MST.")}</div>
            </Fordyp>
            <Fordyp tittel="Regneeksempel fra eksamen 15. desember 2016, oppgave 14">
              <p className="small">{rt("Figuren har 6 noder og 9 kanter. Vi skal finne den femte kanten som Kruskal legger til i [[teal:$A$]].")}</p>
              <div style={{ maxWidth: 360 }}><GraphBoard nodes={EX16_NODES} edges={EX16_EDGES} tree={["1-4", "2-5", "3-6", "1-5", "5-6"]} h={220} /></div>
              <MSol steps={[
                { h: "Sorter kantene etter vekt", goal: "rekkefølgen Kruskal går gjennom kantene i", rows: [{ lab: "Sortert: (1, 4) 10, (2, 5) 10, (3, 6) 13, (1, 5) 14, (4, 5) 14, (1, 2) 16, (5, 6) 16, (2, 3) 18, (2, 6) 19", m: "\\text{(lik vekt: rekkefølgen kan variere)}" }], res: "" },
                { h: "Kant 1 og 2: (1, 4) og (2, 5)", goal: "er endene i ulike mengder?", rows: [{ lab: "{1} og {4} er ulike. Ta med (1, 4).", m: "A = \\{(1, 4)\\}" }, { lab: "{2} og {5} er ulike. Ta med (2, 5).", m: "A = \\{(1, 4), (2, 5)\\}" }], res: "To kanter er tatt med. Mengdene er {1, 4} og {2, 5}." },
                { h: "Kant 3 og 4: (3, 6) og (1, 5)", goal: "er endene i ulike mengder?", rows: [{ lab: "{3} og {6} er ulike. Ta med (3, 6).", m: "A = \\{(1, 4), (2, 5), (3, 6)\\}" }, { lab: "{1, 4} og {2, 5} er ulike. Ta med (1, 5), som er den fjerde kanten.", m: "A = \\{(1, 4), (2, 5), (3, 6), (1, 5)\\}" }], res: "Nå er mengdene {1, 2, 4, 5} og {3, 6}." },
                { h: "Kant 5 og 6: (4, 5) og (1, 2)", goal: "lager disse en sykel?", rows: [{ lab: "4 og 5 er allerede i samme mengde {1, 2, 4, 5}. Hopp over (4, 5).", m: "\\text{sykel}" }, { lab: "1 og 2 er allerede i samme mengde. Hopp over (1, 2).", m: "\\text{sykel}" }], res: "Ingen av disse blir med." },
                { h: "Kant 7: (5, 6)", goal: "er 5 og 6 i ulike mengder?", rows: [{ lab: "5 ligger i {1, 2, 4, 5}, og 6 ligger i {3, 6}. Ulike. Ta med (5, 6).", m: "A = \\{(1, 4), (2, 5), (3, 6), (1, 5), (5, 6)\\}" }], res: "Den femte kanten som blir med, er (5, 6). Løsningen har 5 = |V| − 1 kanter, og total vekt 10 + 10 + 13 + 14 + 16 = 63." }
              ]} />
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 4, title: "Prim", C: function T9t4() {
        return (
          <div>
            <Maa kunne="utføre MST-Prim: nøkkel (key), forelder (π), køen Q og EXTRACT-MIN. Kjøretiden O(E lg V) med binær haug, og O(E + V lg V) med Fibonacci-haug (I6)." hvorfor="Oppgaver som gir en startnode, løses med Prim. Med binær haug har Prim og Kruskal samme kjøretid." />
            <div className="rule"><b>Idé:</b> ett tre som vokser fra startnoden. Hver gang tar vi ut den noden i køen som er nærmest treet, og legger til kanten til treet.</div>
            <div className="rule"><b>Input:</b> sammenhengende, urettet graf G med vekter w og startnode r. <b>Output:</b> forgjengerne π, og kantene i et minimalt spenntre.</div>
            <SimPrim />
            <div className="rule"><b>Tre tall som ikke må forveksles:</b></div>
            <table className="tab">
              <thead><tr><th></th><th>Hva er det?</th><th>Eksempel fra figuren</th></tr></thead>
              <tbody>
                <tr><td><b>Vekten til én kant</b></td><td>vekten på én kant i grafen</td><td>{rt("kanten b–c har vekt 8")}</td></tr>
                <tr><td><b>Nøkkelen (key)</b></td><td>den letteste kanten fra treet til noden. Ikke en avstand fra startnoden</td><td>{rt("key(c) = 8 rett etter at b er tatt ut, fordi bc har vekt 8")}</td></tr>
                <tr><td><b>Total vekt</b></td><td>summen av vektene på alle kantene i treet</td><td>{rt("$1 + 2 + … = 37$, med 8 kanter")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> {rt("Prim beregner ikke korteste vei fra startnoden. Den velger den letteste kanten ut fra treet, og det kan gi et annet tre enn en korteste-vei-algoritme.")}</div>
            <Fordyp tittel="Kjøretid for MST-Prim med binær haug">
              <Eks tittel="Slik finner du kjøretiden til MST-Prim med binær haug">
                <RuntimeDerivation title="MST-Prim med binær haug" code={[["1–3", "for each u: key = ∞, π = NIL"], ["4", "r.key = 0"], ["5–7", "Q = ∅, og INSERT(Q, u) for alle u"], ["8", "while Q ≠ ∅"], ["9", "u = Extract-Min(Q)"], ["10", "for each v ∈ G.Adj[u]"], ["11", "if v ∈ Q and w(u, v) < v.key"], ["12–13", "v.π = u; v.key = w(u, v)"], ["14", "Decr-Key(Q, v, w(u, v))"]]} cols={["Antall ganger"]} lineColors={{ "1–3": "blue", "4": "purple", "5–7": "teal", "8": "orange", "9": "pink", "10": "green", "11": "amber", "12–13": "sky", "14": "sky" }} rows={[{ line: "1–3", code: "key = ∞, π = NIL", counts: ["$|V|$"], why: "én gang per node" }, { line: "4", code: "r.key = 0", counts: ["1"], why: "én gang" }, { line: "5–7", code: "Insert(Q, u)", counts: ["$|V|$"], why: "én innsetting per node, hver $\\lg V$" }, { line: "8", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per node som tas ut, pluss én som stopper" }, { line: "9", code: "Extract-Min(Q)", counts: ["$|V|$"], why: "én uttak per node, og hvert koster $\\lg V$ i en binær haug" }, { line: "10", code: "for each v ∈ G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "11", code: "if v ∈ Q and w < key", counts: ["$\\Theta(E)$"], why: "én test per kant" }, { line: "12–14", code: "oppdater v", counts: ["$O(E)$"], why: "høyst én nedjustering per kant, og hver koster $\\lg V$ i en binær haug" }]} sums={["[[pink:$\\Theta(V \\lg V)$]] + [[green:$\\Theta(E)$]] + [[sky:$O(E \\lg V)$]] = $O(E \\lg V)$"]} result="$O(E \\lg V)$ med en binær haug. Med en Fibonacci-haug, som pensum nevner, blir det $O(E + V \\lg V)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne." />
              </Eks>
            </Fordyp>
            <Fordyp tittel="Hvorfor er Prim korrekt?">
              <div className="rule">{rt("La S være noden i treet, og u noden som tas ut. Kanten (π(u), u) krysser snittet (S, V − S). Den er en lett kant over snittet: en lettere kant (x, y) med x i S og y utenfor ville gitt y en lavere key enn key(u), og y ville blitt tatt ut før u. Snittet respekterer A, siden A ikke har kanter over S. Dermed er (π(u), u) trygg, og Prim er et Generic-MST.")}</div>
            </Fordyp>
            <Fordyp tittel="Fibonacci-haug gir O(E + V lg V) (pensum I6)">
              <div className="rule">{rt("Med en Fibonacci-haug blir Decr-Key amortisert $O(1)$, og Extract-Min $O(\\lg V)$. Summen blir $V \\cdot O(\\lg V) + E \\cdot O(1) = O(E + V \\lg V)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne.")}</div>
            </Fordyp>

            <Fordyp tittel="Regneeksempel fra eksamen 9. august 2017, oppgave 6: MST-Prim med rot 5">
              <p className="small">Figuren har 6 noder og 9 kanter. Vi starter i rot 5. Vi skal finne den femte kanten som Prim legger til.</p>
              <div style={{ maxWidth: 360 }}><GraphBoard nodes={EX16_NODES} edges={EX17_EDGES} tree={["5-6", "3-6", "1-5", "1-4", "1-2"]} h={220} /></div>
              <MSol steps={[
                { h: "Start i rot 5", goal: "key for alle nodene, og hvilken node som tas ut først", rows: [{ lab: "key(5) = 0. Alle andre noder har key = ∞.", m: "\\text{key}(5) = 0, \\quad \\text{key}(1) = \\text{key}(2) = \\text{key}(3) = \\text{key}(4) = \\text{key}(6) = \\infty" }], res: "Vi tar ut 5. Ingen kant legges til ennå." },
                { h: "Oppdater naboene til 5", goal: "de nye nøklene til naboene 1, 2, 4 og 6", rows: [{ lab: "Kantene fra 5 har vekt 14 (til 1), 19 (til 2), 16 (til 4) og 10 (til 6).", m: "\\text{key}(1) = 14, \\quad \\text{key}(2) = 19, \\quad \\text{key}(4) = 16, \\quad \\text{key}(6) = 10" }], res: "Lavest key i Q er 6 (10). Vi tar ut 6, med kanten (5, 6)." },
                { h: "Oppdater naboene til 6", goal: "nye nøkler for 2 og 3", rows: [{ lab: "3: 10 < ∞, så key(3) = 10 og π(3) = 6.", m: "\\text{key}(3) = 10, \\quad \\pi(3) = 6" }, { lab: "2: 16 < 19, så key(2) = 16 og π(2) = 6.", m: "\\text{key}(2) = 16, \\quad \\pi(2) = 6" }], res: "Lavest key i Q er 3 (10). Vi tar ut 3, med kanten (3, 6)." },
                { h: "Oppdater naboene til 3", goal: "om 2 får en bedre kant", rows: [{ lab: "2: 18 er ikke mindre enn 16, så ingen endring.", m: "18 > 16" }], res: "Lavest key i Q er 1 (14). Vi tar ut 1, med kanten (1, 5)." },
                { h: "Oppdater naboene til 1", goal: "om 2 og 4 får en bedre kant", rows: [{ lab: "2: 14 < 16, så key(2) = 14 og π(2) = 1.", m: "\\text{key}(2) = 14, \\quad \\pi(2) = 1" }, { lab: "4: 13 < 16, så key(4) = 13 og π(4) = 1.", m: "\\text{key}(4) = 13, \\quad \\pi(4) = 1" }], res: "Lavest key i Q er 4 (13). Vi tar ut 4, med kanten (1, 4)." },
                { h: "Ta ut 4 og 2", goal: "den femte kanten som legges til", rows: [{ lab: "Naboene til 4 er 1 og 5, begge ute. Ingen endring.", m: "\\text{ingen endring}" }, { lab: "Nå er 2 igjen med key = 14, og π(2) = 1. Vi tar ut 2, med kanten (1, 2).", m: "A = \\{(5, 6), (3, 6), (1, 5), (1, 4), (1, 2)\\}" }], res: "Den femte kanten som legges til, er (1, 2). Svaret er (1, 2). Q er tom, og treet har 5 kanter." }
              ]} />
            </Fordyp>
            <ExamSection ids={["e26a-16"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Prim og Kruskal sammenlignet", C: function T9t5() {
        return (
          <div>
            <Maa kunne="forklare forskjellen i grådige valg, datastruktur og kjøretid for Prim og Kruskal." hvorfor="Eksamensoppgaver spør ofte hvilken algoritme som passer, og hva den bruker." />
            <SimCompare />
            <table className="tab">
              <thead><tr><th></th><th>MST-Kruskal</th><th>MST-Prim</th></tr></thead>
              <tbody>
                <tr><td><b>Grådig valg</b></td><td>letteste kant i hele grafen som ikke lager sykel</td><td>letteste kant ut fra treet</td></tr>
                <tr><td><b>Starter med</b></td><td>alle kantene, sortert</td><td>én startnode</td></tr>
                <tr><td><b>Datastruktur</b></td><td>disjunkte mengder (skog)</td><td>prioritetskø (binær haug)</td></tr>
                <tr><td><b>Kjøretid</b></td><td>{rt("$O(E \\lg E) = O(E \\lg V)$")}</td><td>{rt("$O(E \\lg V)$ med binær haug")}</td></tr>
                <tr><td><b>Passer best</b></td><td>få kanter, eller kanter gitt som en liste</td><td>oppgaver der en startnode er gitt</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> Prim dekker bare komponenten til startnoden. I en usammenhengende graf finner Kruskal et minimalt spenntre i hver komponent, og gir en skog.</div>
            <ExamSection ids={["e24a-2", "e23d-10"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Eksamensrepetisjon", C: function T9t6() {
        return (
          <div>
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>Spenntre</b></td><td>{rt("alle nodene, koblet sammen uten sykler. Har alltid $|V| - 1$ kanter.")}</td></tr>
                <tr><td><b>Snitt</b></td><td>{rt("deling av nodene i $S$ og $V - S$. En kant krysser snittet hvis endene er på hver sin side.")}</td></tr>
                <tr><td><b>Lett kant</b></td><td>den letteste kanten som krysser et snitt</td></tr>
                <tr><td><b>Trygg kant</b></td><td>{rt("lett kant over et snitt som respekterer [[teal:$A$]]. Den kan legges til [[teal:$A$]].")}</td></tr>
                <tr><td><b>Representant</b></td><td>roten i treet, og den som FIND-SET gir</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Kruskal:</b> {rt("sorter kantene. Gå gjennom dem fra letteste. Ta kanten hvis endene er i ulike mengder, og slå sammen. Stopp når det er $|V| - 1$ kanter.")}</li>
              <li><b>Prim:</b> start i r, med key 0. Ta ut noden med lavest key fra Q. Oppdater naboene som fortsatt er i Q. Når v tas ut, legges kanten (π(v), v) til treet.</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Lett er ikke alltid trygg:</b> {rt("snittet må respektere [[teal:$A$]].")}</li>
              <li><b>Prim på usammenhengende graf:</b> Prim dekker bare startnodens komponent. Kruskal gir en skog.</li>
              <li><b>Rang er ikke høyde:</b> rang er bare en øvre grense for høyden.</li>
              <li><b>Maksimalt tre:</b> bytt fortegn på vektene, eller sorter synkende.</li>
              <li><b>Nøkkel er ikke total vekt:</b> key(v) er én kant, og total vekt er summen av alle kantene i treet.</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_9 = LECTURE9;
