// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimBellmanFord, SimDag, SimDijkFail, SimDijkstra, SimDpMin, SimNegSykel, SimPathRebuild, SpGraph } from "./lec10-sim";
import { SimRelax } from "./lec10-relax-sim";

// ---------- Forelesning 10: Korteste vei fra én til alle ----------
// Pensum: CLRS kap. 22.1–22.5 og pensumheftet. Læringsmål J1–J11 og Z1–Z10.
// Temainndelingen følger foreleserens lysark: DAG-Shortest-Paths (tema 1), Bellman-Ford (tema 2) og Dijkstra (tema 3).
// Rekkefølgen i tema 1 følger lysarkene: først dynamisk programmering (lysark 30–57), så RELAX (84–86), så DAG-SP (87–96).
// Figurer og simuleringer følger CLRS figur 22.3–22.6 og lysarkene. Pseudokoden er den offisielle fra lysarkene.
// Utledninger og bevis står i fordypningsbokser. Kjøretidens resultat står synlig.

// Sammenleggbar boks for bevis, utledninger og detaljer (samme klasse som i forelesning 7 og 8).
function Fordyp({ tittel, children }) {
  return (
    <details className="fl-fold">
      <summary>{rt(tittel)}</summary>
      <div className="fl-fold-body">{children}</div>
    </details>
  );
}

// Kjøretidens resultat står synlig. Utledningen står i fordypningsboksen.
function Resultat({ children }) {
  return <div className="rule" style={{ fontSize: 16 }}><b>Kjøretid:</b> {rt(children)}</div>;
}

// Oversikt og grunnbegreper vises på oversiktssiden (ikke som nummerert tema).
function Oversikt10() {
  return (
    <div>
      <h3>Oversikt og grunnbegreper</h3>
      <p>{rt("Problemet: gitt en rettet graf med vekter og en startnode $s$, finn korteste vei fra $s$ til alle andre noder. Hver node $v$ får et estimat $v.d$. Start: $s.d = 0$, og alle andre $\\infty$.")}</p>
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
          <div className="small" style={{ marginTop: 6 }}>{rt("Raskest er veien med minst total vekt, ikke flest kanter.")}</div>
        </div>
      </div>
      <h3>Negativ sykel</h3>
      <SimNegSykel />
      <div className="rule"><b>Korteste vei finnes ikke alltid (J3):</b> {rt("$\\delta(s, v) = \\infty$ hvis $v$ ikke kan nås fra $s$. $\\delta(s, v) = -\\infty$ hvis en negativ sykel ligger på en vei fra $s$ til $v$.")}</div>
      <Fordyp tittel="Fordyp: korteste enkle vei, reduksjon og minne (J3, J4, Z8–Z10)">
        <ul>
          <li>{rt("Korteste enkle vei (J3): den finnes alltid, selv når negative sykler finnes. Men vi kan ikke finne den i polynomisk tid når negative sykler finnes (med mindre P = NP).")}</li>
          <li>{rt("Reduksjon (J4): å gange alle vektene med $-1$ gjør korteste vei til lengste vei. Lengste enkel vei er NP-hardt, så vi bruker ikke denne reduksjonen.")}</li>
          <li>{rt("Input (Z9): rettet graf $G = (V, E)$, vekter $w$ og startnode $s$. Output (Z10): $v.d = \\delta(s, v)$ og $v.\\pi$ for hver node. Med negative sykler må algoritmen si det.")}</li>
          <li>{rt("Minne (Z8): grafen som nabolister, $\\Theta(V + E)$. Hver node har $d$ og $\\pi$, $\\Theta(V)$ ekstra.")}</li>
        </ul>
      </Fordyp>
      <h3>Korteste-vei-tre (J5)</h3>
      <p>{rt("$v.\\pi$ peker på forelderen til $v$. Når alle estimatene er riktige, er $\\pi$-pilene et tre fra $s$: korteste-vei-treet.")}</p>
      <Fordyp tittel="Fordyp: korteste-vei-tre er ikke det samme som minimalt spenntre">
        <p>{rt("Trekant: $s$–$a$ vekt 2, $s$–$b$ vekt 2, $a$–$b$ vekt 1. Korteste-vei-treet fra $s$ er $\\{sa, sb\\}$, med vekt 4. Det minimale spenntreet er $\\{ab, sa\\}$, med vekt 3. Spenntreet trenger ikke være fra $s$, og det minimerer ikke avstander fra $s$.")}</p>
      </Fordyp>
      <h3>Stien tilbake (PRINT-PATH)</h3>
      <SimPathRebuild />
      <Fordyp tittel="Fordyp: lemmaene om korteste veier (J7, CLRS 22.5)">
        <ol>
          <li>{rt("Trekantulikheten: $\\delta(s, v) \\le \\delta(s, u) + w(u, v)$ for hver kant. Hvis $u$ ikke kan nås, er høyre side $\\infty$. Ellers gir en korteste vei til $u$ og kanten $(u, v)$ en vei til $v$.")}</li>
          <li>{rt("Manglende sti: hvis $v$ ikke kan nås fra $s$, er $v.d = \\infty$ til enhver tid.")}</li>
          <li>{rt("Øvre grense: $v.d \\ge \\delta(s, v)$ til enhver tid. Induksjon over RELAX-kallene.")}</li>
          <li>{rt("Konvergens: hvis $u.d = \\delta(s, u)$ før RELAX$(u, v)$, er $v.d = \\delta(s, v)$ etterpå, og verdien endrer seg ikke senere.")}</li>
          <li>{rt("Stirelaksasjon: relaksér kantene på en korteste vei i rekkefølge, så blir endenoden riktig, selv om andre RELAX-operasjoner skjer innimellom.")}</li>
          <li>{rt("Forgjengersubgrafen: når ingen negativ sykel kan nås fra $s$, danner $\\pi$-pilene et tre med rot $s$. Når alle $d$ er riktige, er det et korteste-vei-tre.")}</li>
        </ol>
      </Fordyp>
    </div>
  );
}

export const LECTURE10 = {
  no: "10", title: "Korteste vei fra én til alle (ordinært eksamenspensum)", oversikt: Oversikt10, themes: [
    {
      id: 1, title: "DAG-Shortest-Paths", C: function T10t2() {
        return (
          <div>
            <p className="small muted">{rt("Krav: DAG (J9). Dynamisk programmering (J10). RELAX (J6).")}</p>
            <SimDpMin />
            <h3>RELAX: én kant om gangen</h3>
            <SimRelax />
            <div className="rule"><b>Huskeregel:</b> {rt("RELAX spør: finnes det en bedre vei til $v$ via denne kanten? Hvis ja, ta den.")}</div>
            <h3>DAG-Shortest-Paths</h3>
            <SimDag />
            <div className="warn"><b>Snubletråd:</b> {rt("kanten $u \\to v$ må RELAX-es etter at $u.d$ er riktig. Derfor må vi gå i topologisk rekkefølge.")}</div>
            <Resultat>{"$\\Theta(V + E)$. Hver node og hver kant behandles én gang."}</Resultat>
            <Fordyp tittel="Fordyp: korrekthet for DAG-Shortest-Paths (Z4)">
              <ol>
                <li>{rt("Når $u$ behandles, er $u.d = \\delta(s, u)$, og verdien endres ikke senere.")}</li>
                <li>{rt("Er $u$ før $s$ i rekkefølgen, kan $s$ ikke nås fra $u$, og $u.d = \\infty$ er riktig.")}</li>
                <li>{rt("Hvis $u = s$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{rt("Ellers har en korteste vei til $u$ en siste kant $(x, u)$. Siden $x$ er behandlet før $u$, er $x.d = \\delta(s, x)$. Da RELAX-es $(x, u)$, og $u.d \\le \\delta(s, x) + w(x, u) = \\delta(s, u)$.")}</li>
                <li>{rt("Hver kant RELAX-es én gang, etter at tallet er riktig. Negative vekter er derfor ikke noe problem. Det er sykler som gjør det, og de finnes ikke i en DAG.")}</li>
              </ol>
            </Fordyp>
            <Fordyp tittel="Fordyp: kjøretid for DAG-Shortest-Paths">
              <RuntimeDerivation title="DAG-Shortest-Paths" code={[["1", "topologically sort G"], ["2", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["3", "for each u, in topsort order"], ["4", "  for each v ∈ G.Adj[u]"], ["5", "    RELAX(u, v, w)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "topologisk sortering", counts: ["1", "$\\Theta(V + E)$"], why: "DFS, som i forelesning 8" }, { line: "2", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang per node" }, { line: "3–4", code: "for hver u, og hver v", counts: ["$|V|$, og $|E|$ totalt", "—"], why: "hver kant sjekkes én gang" }, { line: "5", code: "RELAX", counts: ["$|E|$", "$\\Theta(1)$"], why: "konstant arbeid per kant" }]} sums={["[[blue:$\\Theta(V + E)$]] + [[purple:$\\Theta(V)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V + E)$]]"]} result="Θ(V + E)." />
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 2, title: "Bellman-Ford", C: function T10t3() {
        return (
          <div>
            <p className="small muted">{rt("Krav: RELAX (J6). Bellman-Ford (J8). Negative sykler (J3).")}</p>
            <SimBellmanFord />
            <div className="rule"><b>Huskeregel:</b> {rt("hver runde RELAX-er alle kantene. Etter $|V| - 1$ runder er alle $d$ riktige, hvis ingen negativ sykel kan nås fra $s$. Den siste runden oppdager en slik sykel.")}</div>
            <Resultat>{"$\\Theta(VE)$. $|V| - 1$ runder, og hver runde går gjennom $|E|$ kanter."}</Resultat>
            <Fordyp tittel="Fordyp: korrekthet for Bellman-Ford (Z4)">
              <p><b>{rt("Lemma.")}</b> {rt("Etter $i$ runder er $v.d = \\delta(s, v)$ for alle $v$ med en korteste vei på høyst $i$ kanter.")}</p>
              <ol>
                <li>{rt("Grunntilfelle $i = 0$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{rt("Induksjon: la $s = v_0, \\dots, v_k = v$ være en korteste vei med $k \\le i$ kanter. Etter $i - 1$ runder er $v_{k-1}.d = \\delta(s, v_{k-1})$. I runde $i$ RELAX-es $(v_{k-1}, v_k)$, så $v_k.d \\le \\delta(s, v_k)$.")}</li>
                <li>{rt("Med $v.d \\ge \\delta(s, v)$ gir dette likhet. Siden en korteste enkel vei har høyst $|V| - 1$ kanter, er alle $d$ riktige etter $|V| - 1$ runder.")}</li>
              </ol>
              <p><b>{rt("Negativ sykel.")}</b> {rt("Anta at en negativ sykel $c = (v_0, \\dots, v_k = v_0)$ kan nås fra $s$. Hvis kontrollrunden ikke RELAX-er noen kant, gjelder $v_i.d \\le v_{i-1}.d + w(v_{i-1}, v_i)$ for alle kanter i $c$. Summen gir $0 \\le \\sum w(c) < 0$, en motsigelse. Altså må kontrollrunden returnere FALSE.")}</p>
              <p>{rt("Omvendt: uten negativ sykel som kan nås fra $s$ finnes ingen kant som kan forbedres, så kontrollrunden returnerer TRUE.")}</p>
            </Fordyp>
            <Fordyp tittel="Fordyp: kjøretid for Bellman-Ford (J8)">
              <RuntimeDerivation title="Bellman-Ford" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2", "for i = 1 to |V| − 1"], ["3", "  for each edge (u, v)"], ["4", "    RELAX(u, v, w)"], ["5", "for each edge (u, v)"], ["6", "  if v.d > u.d + w(u, v)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang, en node av gangen" }, { line: "2", code: "for i", counts: ["$|V| - 1$", "—"], why: "én runde per iterasjon" }, { line: "3", code: "for each edge", counts: ["$(|V| - 1) \\cdot |E|$", "—"], why: "alle kantene i hver runde" }, { line: "4", code: "RELAX", counts: ["$(|V| - 1) \\cdot |E|$", "$\\Theta(1)$"], why: "konstant arbeid per kant" }, { line: "5–6", code: "kontrollrunden", counts: ["$|E|$", "$\\Theta(1)$"], why: "én gang per kant" }]} sums={["[[blue:$\\Theta(V)$]] + [[orange:$(|V| - 1) \\cdot |E| \\cdot \\Theta(1)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V \\cdot E)$]]"]} result="Θ(VE) når alle nodene kan nås fra s, fordi da er |E| ≥ |V| − 1. CLRS skriver O(VE)." />
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 3, title: "Dijkstras algoritme", C: function T10t4() {
        return (
          <div>
            <p className="small muted">{rt("Krav: Dijkstra (J11). Ikke-negative kanter. Prioritetskø Q (Z7).")}</p>
            <SimDijkstra />
            <div className="rule"><b>Grådig:</b> {rt("ta alltid ut noden med lavest $d$ i $Q$, og lås den i $S$. Det fungerer bare når kantene ikke er negative.")}</div>
            <h3>Negative kanter ødelegger det</h3>
            <SimDijkFail />
            <div className="warn"><b>Snubletråd:</b> {rt("med en negativ kant kan en node i $S$ få en kortere vei senere. Bruk Bellman-Ford da.")}</div>
            <Resultat>{"$O(E \\lg V)$ med binær haug. Med Fibonacci-haug $O(V \\lg V + E)$."}</Resultat>
            <Fordyp tittel="Fordyp: korrekthet for Dijkstra (Z4)">
              <p><b>{rt("Invariant.")}</b> {rt("Hver node $v$ i $S$ har $v.d = \\delta(s, v)$.")}</p>
              <ol>
                <li>{rt("Start: $S = \\emptyset$, og invarianten holder.")}</li>
                <li>{rt("Anta at $u$ er den første noden som legges i $S$ med $u.d > \\delta(s, u)$. Da er $\\delta(s, u)$ endelig.")}</li>
                <li>{rt("Ta en korteste vei fra $s$ til $u$. Den går først ut av $S$ i en kant $(x, y)$. Da er $x.d = \\delta(s, x)$, og $y.d \\le \\delta(s, y)$ etter RELAX.")}</li>
                <li>{rt("Kantene er ikke-negative, så $\\delta(s, y) \\le \\delta(s, u)$. Altså er $y.d \\le \\delta(s, u) < u.d$.")}</li>
                <li>{rt("Men $y$ er i $Q$ og har mindre $d$ enn $u$. Det strider mot at EXTRACT-MIN tok $u$. Invarianten holder.")}</li>
              </ol>
              <p>{rt("Steg 4 er det som bryter med negative kanter.")}</p>
            </Fordyp>
            <Fordyp tittel="Fordyp: kjøretid og Dijkstra mot Prim (J11)">
              <RuntimeDerivation title="Dijkstra med binær haug" code={[["1", "INITIALIZE-SINGLE-SOURCE(G, s)"], ["2–3", "S = ∅, Q = ∅"], ["4–5", "for each u: INSERT(Q, u)"], ["6", "while Q ≠ ∅"], ["7", "u = EXTRACT-MIN(Q)"], ["8", "S = S ∪ {u}"], ["9–10", "for each v: RELAX(u, v, w)"], ["11–12", "if RELAX decreased v.d: DECR-KEY"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2–3": "purple", "4–5": "teal", "6": "orange", "7": "pink", "8": "green", "9–10": "amber", "11–12": "sky" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang" }, { line: "4–5", code: "INSERT(Q, u)", counts: ["$|V|$", "$O(\\lg V)$"], why: "én innsetting per node" }, { line: "6–7", code: "EXTRACT-MIN", counts: ["$|V|$", "$O(\\lg V)$"], why: "én uttak per node" }, { line: "9–10", code: "RELAX", counts: ["$|E|$", "$\\Theta(1)$"], why: "én sjekk per kant" }, { line: "11–12", code: "DECR-KEY", counts: ["$\\le |E|$", "$O(\\lg V)$"], why: "høyst én nedjustering per kant" }]} sums={["[[teal:$|V| \\cdot O(\\lg V)$]] + [[pink:$|V| \\cdot O(\\lg V)$]] + [[sky:$|E| \\cdot O(\\lg V)$]] = [[green:$O((V + E) \\lg V) = O(E \\lg V)$]]"]} result="O(E lg V) med binær haug. Mekanikken i Fibonacci-hauger trenger du ikke kunne." />
              <p>{rt("Dijkstra og Prim bruker begge en prioritetskø med samme kjøretid. Nøkkelen er forskjellig: Prim bruker $w(\\pi(v), v)$, Dijkstra bruker $v.d = u.d + w(u, v)$. Prim gir et minimalt spenntre, Dijkstra et korteste-vei-tre.")}</p>
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 4, title: "Relevante eksamensoppgaver", numbered: false, beskrivelse: "Oppgaver fra tidligere eksamen om Bellman-Ford og Dijkstra.", C: function T10t5() {
        return (
          <div>
            <p>{rt("Svar først, og se løsningen etterpå.")}</p>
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
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>RELAX</b><div className="small">{rt("Sjekk om kanten u → v gir en kortere vei til v. Hvis ja, oppdater v.d og v.π.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Negativ sykel</b><div className="small">{rt("En sykel med negativ sum. Hvis den kan nås fra s, er avstanden til nodene etter den −∞.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Trekantulikhet</b><div className="small">{rt("$\\delta(s, v) \\le \\delta(s, u) + w(u, v)$.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Korteste-vei-tre</b><div className="small">{rt("Pilene $v.\\pi$ danner treet av korteste veier fra $s$.")}</div></Kort>
            </div>
            <h3>Sammenligning</h3>
            <table className="tab">
              <thead><tr><th></th><th>Bellman-Ford</th><th>DAG-SP</th><th>Dijkstra</th></tr></thead>
              <tbody>
                <tr><td><b>Negative kanter</b></td><td>Ja</td><td>Ja</td><td>Nei</td></tr>
                <tr><td><b>Negative sykler</b></td><td>Oppdager dem, hvis de kan nås fra s</td><td>Finnes ikke i en DAG</td><td>Gir feil svar med negative kanter</td></tr>
                <tr><td><b>Krever</b></td><td>ingenting</td><td>DAG (topologisk sortering)</td><td>kanter ≥ 0</td></tr>
                <tr><td><b>Kjøretid</b></td><td>{rt("$\\Theta(VE)$")}</td><td>{rt("$\\Theta(V + E)$")}</td><td>{rt("$O(E \\lg V)$")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Når bruker vi hva?</b> {rt("DAG-SP når grafen er en DAG. Dijkstra når kantene ikke er negative. Bellman-Ford når det kan finnes negative kanter.")}</div>
            <h3>Vanlige feil</h3>
            <ul className="plain">
              <li><b>Dijkstra med negative kanter:</b> {rt("feil. Bruk Bellman-Ford.")}</li>
              <li><b>Negativ sykel som ikke kan nås fra s:</b> {rt("nodene i sykelen får $d = \\infty$. Bellman-Ford returnerer TRUE.")}</li>
              <li><b>Glem topologisk sortering:</b> {rt("DAG-SP må ha nodene i topologisk rekkefølge.")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_10 = LECTURE10;
