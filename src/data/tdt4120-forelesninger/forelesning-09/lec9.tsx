// Migrert fra TDT4120-artifacten (38-lec9.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, colorPseudo, rt } from "../shared/felles-komponenter";
import { MST_EDGES, MST_FINAL_TREE, MST_NODES, SimCompare, SimCutLight, SimForestDS, SimKruskal, SimPrim } from "./lec9-sim";
import { GraphBoard } from "../forelesning-08/lec8-tegning";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";
import { PseudoBlock } from "../forelesning-02a/lec2a";

// ---------- Forelesning 9: Minimale spenntrær (ordinært eksamenspensum) ----------
// Pensum: Kap. 19 (Disjoint sets: Innledning, 19.1 og 19.3) og Kap. 21 (Minimum spanning trees).
// Læringsmål I1–I6. Merk: Fibonacci-hauger trenger ikke pensumdetaljer.

export function MstPseudo({ lines }) {
  return (
    <div className="pseudo" style={{ margin: "8px 0", fontSize: 15 }}>
      {lines.map((l, k) => <div key={k} style={{ whiteSpace: "pre" }}>{colorPseudo(l)}</div>)}
    </div>
  );
}

// Eksamensgrafer fra figurene i oppgavene. Nodene står med faste plasser, og kantene er (fra, til, vekt).
export const EX16_NODES = { "1": [50, 50], "2": [160, 50], "3": [270, 50], "4": [50, 200], "5": [160, 200], "6": [270, 200] };
export const EX16_EDGES = [["1", "2", 16], ["2", "3", 18], ["3", "6", 13], ["1", "4", 10], ["1", "5", 14], ["2", "5", 10], ["2", "6", 19], ["4", "5", 14], ["5", "6", 16]];
export const EX17_EDGES = [["1", "2", 14], ["2", "3", 18], ["1", "4", 13], ["1", "5", 14], ["2", "5", 19], ["2", "6", 16], ["3", "6", 10], ["4", "5", 16], ["5", "6", 10]];

export const LECTURE9 = {
  no: "9", title: "Minimale spenntrær (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Disjunkte mengder", C: function T9t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Kruskal og Prim med kjøretid (I5–I6). Make-Set, Find-Set og Union i skog-implementasjonen (I1).")}</div><div><b>Må forstå:</b> {rt("Generic-MST og når en lett kant er trygg (I3–I4). Hva et spenntre og et minimalt spenntre er (I2).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Hvordan Fibonacci-hauger fungerer.")}</div></div>
            <div className="rule"><b>Disjunkte mengder:</b> mengder uten felles elementer. Hver node er i nøyaktig én mengde. Mengden har en representant, som er roten i treet.</div>
            <table className="tab">
              <thead><tr><th>Operasjon</th><th>Hva den gjør</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>MAKE-SET(x)</b></td><td>lager en ny mengde som bare inneholder x</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>FIND-SET(x)</b></td><td>gir representanten (roten) for mengden til x</td><td>nesten konstant</td></tr>
                <tr><td><b>UNION(x, y)</b></td><td>slår sammen mengden til x og mengden til y</td><td>nesten konstant</td></tr>
              </tbody>
            </table>
            <h3>Skog-implementasjonen</h3>
            <p>Hver node har en forelder-peker <b>x.p</b>. Roten peker på seg selv, og den er representanten. FIND-SET går oppover pekerne til roten. UNION kobler rotene sammen med LINK.</p>
            <ul className="plain">
              <li><b>Union etter rang:</b> rang er en øvre grense for høyden på treet. Ved LINK henger det lave treet under det høye. Ved lik rang øker rangen til roten med 1.</li>
              <li><b>Pekerkomprimering:</b> FIND-SET peker alle nodene på stien direkte til roten, så neste søk blir kjappere. Rangene endres ikke.</li>
            </ul>
            <SimForestDS />
            <div className="rule"><b>Kjøretid:</b> {rt("med begge forbedringene er hver operasjon amortisert $O(\\alpha(n))$. $\\alpha$ er så sakte voksende at den er under 5 for alle praktiske $n$. Derfor sier vi «nesten konstant».")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("hvis $\\text{FIND-SET}(u) \\neq \\text{FIND-SET}(v)$, er u og v i ulike trær. Da lager kanten $(u, v)$ ikke en sykel.")}</div>
            <h3>Connected-Components og Same-Component</h3>
            <p>Disse to brukes til å finne komponentene i en graf. Vi starter med én mengde per node, og slår sammen nodene i hver kant. Det gir nøyaktig én mengde per sammenhengende komponent.</p>
            <PseudoBlock title="Connected-Components(G)" lines={["for each vertex v ∈ G.V", "\u00a0\u00a0Make-Set(v)", "for each edge (u, v) ∈ G.E", "\u00a0\u00a0if Find-Set(u) ≠ Find-Set(v)", "\u00a0\u00a0\u00a0\u00a0Union(u, v)"]} />
            <PseudoBlock title="Same-Component(u, v)" lines={["if Find-Set(u) == Find-Set(v)", "\u00a0\u00a0return true", "else return false"]} />
            <div className="rule"><b>Forskjellen fra DFS:</b> Når nye kanter kommer inn over tid, passer Union bedre enn DFS. Det er også en oppvarming til Kruskal.</div>
            <div className="warn"><b>Snubletråd:</b> {rt("SAME-COMPONENT kan bare brukes etter CONNECTED-COMPONENTS. Før den er kjørt, er ikke mengdene riktige.")}</div>
            <ExamSection ids={["e25d-7"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Spenntre, snitt og trygge kanter", C: function T9t2() {
        return (
          <div>
            <div className="rule"><b>Spenntre:</b> en delgraf som har alle nodene, er sammenhengende og ikke har sykler. En delgraf er en graf der vi bare har tatt med noen av kantene.</div>
            <div className="rule"><b>Minimalt spenntre:</b> spenntreet der summen av vektene på kantene er minst mulig.</div>
            <GraphBoard nodes={MST_NODES} edges={MST_EDGES} tree={MST_FINAL_TREE} h={260} />
            <p className="small muted">Grønne kanter er det minimale spenntreet. De andre kantene er med i grafen, men ikke i treet. Tallene på kantene er vektene.</p>
            <div className="rule"><b>Vekten av et tre</b> er summen av vektene på kantene. For treet over: {rt("$1 + 2 + 2 + 4 + 4 + 7 + 8 + 9 = 37$")}.</div>
            <div className="rule"><b>Antall kanter:</b> {rt("et spenntre har alltid $|V| - 1$ kanter. Med 9 noder blir det 8 kanter, og det stemmer med figuren.")}</div>
            <h3>Snitt, lett kant og trygg kant</h3>
            <div className="rule"><b>Snitt:</b> {rt("en deling av nodene i to mengder, $S$ og $V - S$. En kant krysser snittet hvis endene ligger på hver sin side.")}</div>
            <div className="rule"><b>Respekterer:</b> {rt("snittet respekterer [[teal:$A$]] hvis ingen kant i [[teal:$A$]] krysser det.")}</div>
            <div className="rule"><b>Lett kant:</b> den kanten som krysser snittet og har lavest vekt.</div>
            <div className="rule"><b>Trygg kant:</b> {rt("en kant vi kan legge til [[teal:$A$]] uten å ødelegge at [[teal:$A$]] er en del av et minimalt spenntre. Den er en lett kant over et snitt som respekterer [[teal:$A$]].")}</div>
            <SimCutLight />
            <h3>Generic-MST</h3>
            <p>{rt("Generic-MST er ikke en konkret algoritme. [[teal:$A$]] er mengden av kanter vi har valgt så langt. Den sier bare hva som må skje: så lenge [[teal:$A$]] ikke er et spenntre, finn en trygg kant og legg den til.")}</p>
            <PseudoBlock title="Generic-MST(G, w)" lines={["A = ∅", "while A does not form a spanning tree", "\u00a0\u00a0find an edge (u, v) that is safe for A", "\u00a0\u00a0A = A ∪ {(u, v)}", "return A"]} />
            <div className="rule"><b>Broeksempelet:</b> {rt("to byer på hver sin side av en elv. Vi vil bygge billigst mulig broer, slik at alle er koblet sammen. Hver bro er en kant, og elven er et snitt. En bro er trygg når den er den billigste broen over et snitt som ingen av de eksisterende broene krysser.")}</div>
            <div className="rule"><b>Hvorfor virker det?</b> {rt("En lett kant over et snitt som respekterer [[teal:$A$]] er trygg. Det kan vi vise ved å bytte kanten inn i et minimalt spenntre. Kruskal og Prim legger bare til slike kanter.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("det holder ikke at kanten er lett. Den må krysse et snitt som respekterer [[teal:$A$]].")}</div>
            <h3>Typiske spørsmål fra øving 9</h3>
            <ul className="plain">
              <li>Alle vekter ulike: {rt("da finnes ett minimalt spenntre.")} Like vekter kan gi flere.</li>
              <li>{rt("En kant som er strengt lettest i hele grafen, er med i alle minimale spenntrær.")}</li>
              <li>{rt("En kant som er strengt tyngst, er med i alle minimale spenntrær hvis den er en bro (ingen sykel går gjennom den), og i ingen hvis den ligger i en sykel.")}</li>
              <li>{rt("MST-Prim med maks-kø, eller MST-Kruskal med kanter sortert synkende, gir et maksimalt spenntre.")}</li>
            </ul>
            <ExamSection ids={["e24d-12"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Kruskal", C: function T9t3() {
        return (
          <div>
            <div className="rule"><b>Idé:</b> ta alltid den letteste kanten som ikke lager en sykel. Det er grådig: vi ser bare på én kant om gangen.</div>
            <SimKruskal />
            <h3>Kjøretid</h3>
            <Eks tittel="Slik finner du kjøretiden til MST-Kruskal">
              <RuntimeDerivation title="MST-Kruskal" code={[["1", "A = ∅"], ["2", "for each v ∈ G.V"], ["3", "Make-Set(v)"], ["4", "create list of edges in G.E"], ["5", "sort edge list by w"], ["6", "for each edge (u, v) in list"], ["7", "if Find-Set(u) ≠ Find-Set(v)"], ["8", "A = A ∪ {(u, v)}"], ["9", "Union(u, v)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "purple", "4": "teal", "5": "teal", "6": "orange", "7": "pink", "8": "green", "9": "amber" }} rows={[{ line: "1", code: "A = ∅", counts: ["1"], why: "kjøres én gang" }, { line: "2–3", code: "Make-Set(v)", counts: ["$|V|$"], why: "én gang per node" }, { line: "4–5", code: "liste og sortering", counts: ["$\\Theta(E \\lg E)$"], why: "sortering er det dyreste steget" }, { line: "6", code: "for each edge", counts: ["$|E|$"], why: "én runde per kant" }, { line: "7", code: "Find-Set(u) ≠ Find-Set(v)", counts: ["$2|E|$"], why: "to Find-Set per kant, hver nesten konstant" }, { line: "8", code: "A = A ∪ {(u, v)}", counts: ["$|V| - 1$"], why: "[[teal:$A$]] får $|V| - 1$ kanter" }, { line: "9", code: "Union(u, v)", counts: ["$|V| - 1$"], why: "én gang per kant som legges til" }]} sums={["[[purple:$|V|$]] + [[teal:$\\Theta(E \\lg E)$]] + [[pink:$O(E \\cdot \\alpha(V))$]] = $O(E \\lg E)$"]} result="$O(E \lg E) = O(E \lg V)$. Fordi $E \le V^2$, er $\lg E \le 2 \lg V$, så de to er like i størrelse." />
            </Eks>
            <div className="rule"><b>Forutsetninger (CLRS 21.2):</b> {rt("grafen er sammenhengende, så $|E| \\ge |V| - 1$, og listen over kanter lages i $O(E)$. Sorteringen er sammenligningsbasert. Skogen bruker union etter rang og pekerkomprimering, og da blir hver operasjon amortisert $O(\\alpha(V))$, med $\\alpha(|V|) = O(\\lg V)$.")}</div>
            <div className="rule"><b>Hvorfor $O(E \\lg V)$ og ikke bare $O(E \\lg E)$?</b> {rt("$|E| < |V|^2$ gir $\\lg |E| < 2 \\lg |V|$, så $\\lg E = O(\\lg V)$. Begge uttrykkene er like gode.")}</div>
            <div className="rule"><b>Huskeregel:</b> Kruskal er sortering først, og sykelsjekk etterpå. Sorteringen dominerer kjøretiden.</div>
            <h3>Regneeksempel fra eksamen</h3>
            <Eks tittel="Eksamen 15. desember 2016, oppgave 14: hvilken kant er den femte i Kruskal? (figur 1)">
              <p className="small">{rt("Figuren har 6 noder og 9 kanter. Vi skal finne den femte kanten som Kruskal legger til i [[teal:$A$]].")}</p>
              <div style={{ maxWidth: 360 }}><GraphBoard nodes={EX16_NODES} edges={EX16_EDGES} tree={["1-4", "2-5", "3-6", "1-5", "5-6"]} h={220} /></div>
              <MSol steps={[
                { h: "Sorter kantene etter vekt", goal: "rekkefølgen Kruskal går gjennom kantene i", rows: [{ lab: "Sortert: (1, 4) 10, (2, 5) 10, (3, 6) 13, (1, 5) 14, (4, 5) 14, (1, 2) 16, (5, 6) 16, (2, 3) 18, (2, 6) 19", m: "\\text{(lik vekt: rekkefølgen kan variere)}" }], res: "" },
                { h: "Kant 1 og 2: (1, 4) og (2, 5)", goal: "er endene i ulike mengder?", rows: [{ lab: "{1} og {4} er ulike. Ta med (1, 4).", m: "A = \\{(1, 4)\\}" }, { lab: "{2} og {5} er ulike. Ta med (2, 5).", m: "A = \\{(1, 4), (2, 5)\\}" }], res: "To kanter er tatt med. Mengdene er {1, 4} og {2, 5}." },
                { h: "Kant 3 og 4: (3, 6) og (1, 5)", goal: "er endene i ulike mengder?", rows: [{ lab: "{3} og {6} er ulike. Ta med (3, 6).", m: "A = \\{(1, 4), (2, 5), (3, 6)\\}" }, { lab: "{1, 4} og {2, 5} er ulike. Ta med (1, 5), som er den fjerde kanten.", m: "A = \\{(1, 4), (2, 5), (3, 6), (1, 5)\\}" }], res: "Nå er mengdene {1, 2, 4, 5} og {3, 6}." },
                { h: "Kant 5 og 6: (4, 5) og (1, 2)", goal: "lager disse en sykel?", rows: [{ lab: "4 og 5 er allerede i samme mengde {1, 2, 4, 5}. Hopp over (4, 5).", m: "\\text{sykel}" }, { lab: "1 og 2 er allerede i samme mengde. Hopp over (1, 2).", m: "\\text{sykel}" }], res: "Ingen av disse blir med." },
                { h: "Kant 7: (5, 6)", goal: "er 5 og 6 i ulike mengder?", rows: [{ lab: "5 ligger i {1, 2, 4, 5}, og 6 ligger i {3, 6}. Ulike. Ta med (5, 6).", m: "A = \\{(1, 4), (2, 5), (3, 6), (1, 5), (5, 6)\\}" }], res: "Den femte kanten som blir med, er (5, 6). Svaret er (5, 6). Løsningen har 5 = |V| − 1 kanter, og total vekt 10 + 10 + 13 + 14 + 16 = 63." }
              ]} />
            </Eks>
          </div>
        );
      }
    },
    {
      id: 4, title: "Prim", C: function T9t4() {
        return (
          <div>
            <div className="rule"><b>Nøkkel</b> {rt("([[purple:$key$]]): den letteste kanten vi har sett fra treet til noden. [[sky:$\\pi$]]: forelderen, altså noden i treet som gir den kanten.")}</div>
            <div className="rule"><b>EXTRACT-MIN(Q)</b> {rt("tar ut noden med lavest [[purple:$key$]] fra køen [[orange:$Q$]]. En [[sky:binær haug]] er en måte å lagre køen på, slik at EXTRACT-MIN og å senke en nøkkel tar $\\Theta(\\lg V)$.")}</div>
            <SimPrim />
            <h3>Kjøretid</h3>
            <Eks tittel="Slik finner du kjøretiden til MST-Prim med binær haug">
              <RuntimeDerivation title="MST-Prim med binær haug" code={[["1–3", "for each u: key = ∞, π = NIL"], ["4", "r.key = 0"], ["5–7", "Q = ∅, og INSERT(Q, u) for alle u"], ["8", "while Q ≠ ∅"], ["9", "u = Extract-Min(Q)"], ["10", "for each v ∈ G.Adj[u]"], ["11", "if v ∈ Q and w(u, v) < v.key"], ["12–13", "v.π = u; v.key = w(u, v)"], ["14", "Decr-Key(Q, v, w(u, v))"]]} cols={["Antall ganger"]} lineColors={{ "1–3": "blue", "4": "purple", "5–7": "teal", "8": "orange", "9": "pink", "10": "green", "11": "amber", "12–13": "sky", "14": "sky" }} rows={[{ line: "1–3", code: "key = ∞, π = NIL", counts: ["$|V|$"], why: "én gang per node" }, { line: "4", code: "r.key = 0", counts: ["1"], why: "én gang" }, { line: "5–7", code: "Insert(Q, u)", counts: ["$|V|$"], why: "én innsetting per node, hver $\\lg V$" }, { line: "8", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per node som tas ut, pluss én som stopper" }, { line: "9", code: "Extract-Min(Q)", counts: ["$|V|$"], why: "én uttak per node, og hvert koster $\\lg V$ i en binær haug" }, { line: "10", code: "for each v ∈ G.Adj[u]", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "11", code: "if v ∈ Q and w < key", counts: ["$\\Theta(E)$"], why: "én test per kant" }, { line: "12–14", code: "oppdater v", counts: ["$O(E)$"], why: "høyst én nedjustering per kant, og hver koster $\\lg V$ i en binær haug" }]} sums={["[[pink:$\\Theta(V \\lg V)$]] + [[green:$\\Theta(E)$]] + [[sky:$O(E \\lg V)$]] = $O(E \\lg V)$"]} result="$O(E \lg V)$ med en binær haug. Med en Fibonacci-haug, som pensum nevner, blir det $O(E + V \lg V)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne." />
            </Eks>
            <div className="rule"><b>Huskeregel:</b> Prim vokser ett tre, og tar alltid den letteste kanten ut fra treet.</div>
            <h3>Regneeksempel fra eksamen</h3>
            <Eks tittel="Eksamen 9. august 2017, oppgave 6: MST-Prim med rot 5 (figur 1)">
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
            </Eks>
            <table className="tab">
              <thead><tr><th></th><th>MST-Kruskal</th><th>MST-Prim</th></tr></thead>
              <tbody>
                <tr><td><b>Idé</b></td><td>letteste kant som ikke lager sykel</td><td>letteste kant ut fra treet</td></tr>
                <tr><td><b>Starter med</b></td><td>alle kantene, sortert</td><td>én startnode</td></tr>
                <tr><td><b>Datastruktur</b></td><td>disjunkte mengder</td><td>prioritetskø (haug)</td></tr>
                <tr><td><b>Kjøretid</b></td><td>{rt("$O(E \\lg E)$")}</td><td>{rt("$O(E \\lg V)$ med binær haug")}</td></tr>
                <tr><td><b>Passer best</b></td><td>få kanter, eller kanter gitt som en liste</td><td>tette grafer</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> Prim dekker bare komponenten til startnoden. I en usammenhengende graf finner Kruskal et minimalt spenntre i hver komponent, og gir en skog.</div>
            <ExamSection ids={["e26a-16"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Prim og Kruskal sammenlignet", C: function T9t5() {
        return (
          <div>
            <SimCompare />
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
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Idé</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>Generic-MST</b></td><td>{rt("legg til trygge kanter, til [[teal:$A$]] er et spenntre")}</td><td>{rt("avhenger av valget av trygge kanter")}</td></tr>
                <tr><td><b>MST-Kruskal</b></td><td>sorter, og ta den letteste som ikke lager sykel</td><td>{rt("$O(E \\lg E) = O(E \\lg V)$")}</td></tr>
                <tr><td><b>MST-Prim</b></td><td>vokser ett tre, med den letteste kanten ut fra treet</td><td>{rt("$O(E \\lg V)$ med binær haug. $O(E + V \\lg V)$ med Fibonacci-haug")}</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Kruskal:</b> sorter kantene. Gå gjennom dem fra letteste. Ta kanten hvis endene er i ulike mengder, og slå sammen. Stopp når det er $|V| - 1$ kanter.</li>
              <li><b>Prim:</b> start i r, med key 0. Ta ut noden med lavest key fra Q. Oppdater naboene som fortsatt er i Q. Kanten (π, v) legges til treet.</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Lett er ikke alltid trygg:</b> {rt("snittet må respektere [[teal:$A$]].")}</li>
              <li><b>Prim på usammenhengende graf:</b> Prim dekker bare startnodens komponent. Kruskal gir en skog.</li>
              <li><b>Prim med key + w:</b> da blir det Dijkstra, og treet er ikke nødvendigvis minimalt.</li>
              <li><b>Rang er ikke høyde:</b> rang er bare en øvre grense for høyden.</li>
              <li><b>Maksimalt tre:</b> bytt fortegn på vektene, eller sorter synkende.</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_9 = LECTURE9;

