// @ts-nocheck
import * as React from "react";
import { ExamSection } from "../shared/felles-komponenter";
import { rtc11, VCOL11 } from "./lec11-farger";
import { SimFloyd, SimFwPath, SimTransClosure } from "./lec11-sim";
import { GrafMatrisFig, StiFig, NegSyklusFig, KFig, TrekantFig } from "./lec11-figurer";
import { SimIntro11 } from "./lec11-felles";

// ---------- Forelesning 11: Korteste vei fra alle til alle ----------
// Pensum: CLRS 4. utgave, kap. 23 (innledning og 23.2), og pensumheftet 2026, forelesning 11. Læringsmål K1–K3 og Z1–Z10.
// Ikke pensum: matrisemultiplikasjon med min og + (kap. 23.1), og Johnsons algoritme (kap. 23.3).
// Visningsrekkefølgen følger lysarkene: trekantulikheten, transitiv lukning, Floyd-Warshall, så forgjengermatrisen.
// Tema-ID-ene er faste: de er adressen i URL-en (/f11/3 er alltid Floyd-Warshall), og progresjon, læringsmål og
// eksamenskort bruker dem. Nummeret som vises er plassen i rekkefølgen, så ID og nummer kan avvike.
// Pseudokodene er lysarkenes (forelesn11_kort): FLOYD-WARSHALL' (s. 407), PRINT-ALL-PAIRS-SHORTEST-PATH (s. 413–415)
// og TRANSITIVE-CLOSURE' (s. 65). Eksempelgrafene er lysarkenes egne.

// Sammenleggbar boks for det som ikke må kunnes: bevis og bakgrunn.
function Fordyp({ tittel, children }) {
  return (
    <details className="fl-fold">
      <summary>{rtc11(tittel)}</summary>
      <div className="fl-fold-body">{children}</div>
    </details>
  );
}

// Hva du må kunne, og hvorfor. Den første linjen leser du alltid.
function Maa({ kunne, hvorfor }) {
  return (
    <div className="rule">
      <b>Må kunne:</b> {rtc11(kunne)}
      <div className="muted" style={{ fontSize: 14, marginTop: 2 }}><b>Hvorfor:</b> {rtc11(hvorfor)}</div>
    </div>
  );
}

// Celle med formler. I JSX-tekst er \ én backslash, men «\\» kan også være skrevet, så begge gir én backslash her.
const Td = ({ children, ...p }) => <td {...p}>{rtc11(typeof children === "string" ? children.replace(/\\\\/g, "\\") : children)}</td>;

// Fargede i, j og k, slik at forklaringene bruker samme farger som figurene.
const I = () => <b style={{ color: VCOL11.i }}>i</b>;
const J = () => <b style={{ color: VCOL11.j }}>j</b>;
const K = () => <b style={{ color: VCOL11.k }}>k</b>;

export const LECTURE11 = {
  no: "11", title: "Korteste vei fra alle til alle (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Problemet og matrisene", C: function T11t1() {
        return (
          <div>
            <Maa kunne="forskjellen mellom korteste vei fra én til alle og fra alle til alle, og hvordan grafen blir til matrisen W (K1–K3, Z9–Z10)." hvorfor="Svaret fra Floyd-Warshall er en matrise, og den må du kunne lese." />
            <table className="tab c11-tab">
              <thead><tr><th></th><th>Fra én til alle</th><th>Fra alle til alle</th></tr></thead>
              <tbody>
                <tr><td><b>Spørsmål</b></td><td>{rtc11("Korteste vei fra én node til hver annen.")}</td><td>{rtc11("Korteste vei fra hver node til hver annen.")}</td></tr>
                <tr><td><b>Svar</b></td><td>{rtc11("En rad med $d$-verdier og et korteste-vei-tre (forelesning 10).")}</td><td>{rtc11("En matrise $D$ med avstander, og en matrise $\\Pi$ med forgjengere.")}</td></tr>
                <tr><td><b>Kjøring</b></td><td>{rtc11("Bellman-Ford eller Dijkstra én gang.")}</td><td>{rtc11("Floyd-Warshall én gang.")}</td></tr>
              </tbody>
            </table>
            <h3>Grafen blir til en matrise</h3>
            <p>{rtc11("Samme graf gjennom forelesningen (lysark s. 407). Til venstre grafen, til høyre vektmatrisen $W$.")}</p>
            <GrafMatrisFig />
            <ul className="plain">
              <li><b>Rad <span style={{ color: VCOL11.i }}>i</span> og kolonne <span style={{ color: VCOL11.j }}>j</span></b> er nodene. {rtc11("Cellen $(i, j)$ er vekten på kanten $i \\to j$.")}</li>
              <li><b>Diagonalen er 0.</b> {rtc11("En node er null unna seg selv, uten kant.")}</li>
              <li><b>∞ betyr ingen kant.</b></li>
              <li><b>Negative tall er røde.</b> {rtc11("Det går bra så lenge det ikke finnes negative sykler.")}</li>
            </ul>
            <h3>Direkte kant og korteste avstand</h3>
            <p>{rtc11("Den direkte kanten $1 \\to 2$ har vekt 3. Den korteste avstanden er 1, via 5, 4 og 3:")}</p>
            <StiFig />
            <div className="rule"><b>Lese ut svaret:</b> {rtc11("cellen $(i, j)$ i $D$ er korteste avstand fra $i$ til $j$. I $W$ er $(1,2)$ kantvekten 3. I $D$ er samme celle korteste avstand 1. I ferdig $D$ betyr $\\infty$ at målet ikke kan nås.")}</div>
            <ExamSection ids={["e23a-3"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Trekantulikheten og tillatte mellomnoder", C: function T11t2() {
        return (
          <div>
            <Maa kunne="trekantulikheten $d_{ij} \le d_{ik} + d_{kj}$, og hva det betyr å tillate en mellomnode $k$ (K2, Z4)." hvorfor="Det er regelen som gjør at Floyd-Warshall kan oppdatere avstander én mellomnode om gangen." />
            <TrekantFig />
            <div className="rule"><b>Regelen:</b> {rtc11("Den direkte avstanden fra $i$ til $j$ er høyst lengden av en omvei via $k$. Er omveien kortere, er den en snarvei, og avstanden oppdateres.")}</div>
            <h3>Tillatte mellomnoder</h3>
            <ul className="plain">
              <li><I /> er startnoden (rad), <J /> er målnoden (kolonne), og <K /> er mellomnoden vi vurderer nå.</li>
              <li>{rtc11("$d_{ij}^{(k)}$ er korteste vei fra $i$ til $j$ der mellomnodene er fra $\\{1, \\dots, k\\}$. For $k = 0$ finnes ingen mellomnoder.")}</li>
            </ul>
            <KFig />
            <h3>Når blir 1 → 2 riktig?</h3>
            <p>{rtc11("Den korteste veien $1 \\to 5 \\to 4 \\to 3 \\to 2$ har mellomnodene 5, 4 og 3. Derfor blir $d_{12}$ riktig først når $k = 5$:")}</p>
            <table className="tab c11-tab" style={{ maxWidth: 520 }}>
              <thead><tr><th style={{ color: VCOL11.k }}>k</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>
              <tbody>
                <tr><td>{rtc11("$d_{12}^{(k)}$")}</td><Td>3</Td><Td>3</Td><Td>3</Td><Td>3</Td><Td>3</Td><td style={{ color: "var(--c11-d)", fontWeight: 900 }}>1</td></tr>
                <tr><td>Tillatte mellomnoder</td><Td>ingen</Td><Td>1</Td><Td>1, 2</Td><Td>1, 2, 3</Td><Td>1, 2, 3, 4</Td><Td>1, 2, 3, 4, 5</Td></tr>
              </tbody>
            </table>
          </div>
        );
      }
    },
    {
      id: 5, title: "Transitiv lukning", C: function T11t5() {
        return (
          <div>
            <Maa kunne="transitiv lukning med ∨ og ∧, og forskjellen fra korteste avstand (K3, Z3, Z4)." hvorfor="Samme i, j og k som i tema 2, men vi svarer ja eller nei, ikke med en avstand." />
            <table className="tab c11-tab">
              <thead><tr><th></th><th>Korteste avstand</th><th>Transitiv lukning</th></tr></thead>
              <tbody>
                <tr><td><b>Spørsmål</b></td><td>{rtc11("Hvor langt er det fra $i$ til $j$?")}</td><td>{rtc11("Finnes det en vei fra $i$ til $j$?")}</td></tr>
                <tr><td><b>Verdi</b></td><td>{rtc11("Et tall, eller ∞.")}</td><td>{rtc11("0 eller 1.")}</td></tr>
                <tr><td><b>Regel</b></td><td>{rtc11("$\\min$ og $+$")}</td><td>{rtc11("$\\vee$ (eller) og $\\wedge$ (og)")}</td></tr>
              </tbody>
            </table>
            <SimIntro11 problem="Finn ut om det finnes en vei mellom hvert par av noder, uten å bry seg om lengden." input="Grafen på lysark s. 65, med 5 noder og 7 kanter. Startmatrisen T(0) er 1 på diagonalen og der det er kant." resultat="Den transitive lukningen T*, med 1 der det finnes en vei." />
            <SimTransClosure />
            <div className="rule"><b>Regelen:</b> {rtc11("$t_{ij} = t_{ij} \\vee (t_{ik} \\wedge t_{kj})$. Det finnes en vei fra $i$ til $j$ hvis den allerede finnes, eller hvis det finnes en vei via $k$.")}</div>
            <p className="small muted">{rtc11("Én tabell er nok. Rad og kolonne $k$ endres ikke i runde $k$, fordi diagonalen er 1.")}</p>
            <ExamSection ids={["e17d-4", "e24a-15", "e18a-12"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Floyd-Warshall", C: function T11t3() {
        return (
          <div>
            <Maa kunne="Floyd-Warshall med D, med ett steg per sammenligning: $d_{ij} > d_{ik} + d_{kj}$ (K2, Z3, Z4, Z6)." hvorfor="Det er algoritmen for alle-til-alle i pensum: én tabell og tre løkker." />
            <div className="rule"><b>Rekurrensen:</b> {rtc11("$d_{ij}^{(k)} = \\min\\bigl(d_{ij}^{(k-1)},\\ d_{ik}^{(k-1)} + d_{kj}^{(k-1)}\\bigr)$, og $d_{ij}^{(0)} = w_{ij}$. Veien bruker ikke $k$, eller den deles i $i \\to k$ og $k \\to j$ fra forrige runde.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rtc11("rekurrensen gir korteste avstander når det ikke finnes negative sykler.")}</div>
            <SimIntro11 problem="Finn korteste vei mellom alle par. I runde $k$ er $i$ startnoden (rad), $j$ målnoden (kolonne), og $k$ den nye tillatte mellomnoden." input="Vektmatrisen $W$ for grafen på lysark s. 407, med 5 noder og to negative kanter (ingen negativ sykel)." resultat="Matrisen $D$ med korteste avstander, og forgjengermatrisen $\\Pi$." />
            <SimFloyd />
            <div className="rule"><b>Hvorfor én matrise?</b> {rtc11("Rad og kolonne $k$ endres ikke i runde $k$, fordi $d_{kk} = 0$. Hver av $n$ runder oppdaterer $n^2$ celler med konstant arbeid per celle, altså $\\Theta(n^3)$ tid. Avstands- og forgjengermatrisen bruker $\\Theta(n^2)$ plass.")}</div>
            <Fordyp tittel="Dynamisk programmering (forelesning 6)">
              <p>{rtc11("Start med direkte kanter og tomme stier. Uten negative sykler kan en korteste sti velges uten gjentatte noder. Hvis den bruker $k$ som mellomnode, deler $k$ den i to korteste delstier fra forrige runde. Minimum av direkte delproblem og de to delstiene gir riktig svar i hver runde.")}</p>
            </Fordyp>
            <ExamSection ids={["e16d-16", "e17a-8", "e19a-3", "e24d-18"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Forgjengermatrisen og utskrift", C: function T11t4() {
        return (
          <div>
            <Maa kunne="hvordan $\Pi$ oppdateres, og hvordan stien skrives ut forfra med PRINT-ALL-PAIRS-SHORTEST-PATH (K1, Z3)." hvorfor="En avstand sier ikke hvilke noder som ligger på veien. $\Pi$ gir stien." />
            <div className="rule"><b>Forgjengeren:</b> {rtc11("$\\pi_{ij}$ er noden før $j$ på en korteste vei fra $i$ til $j$. Startverdi: $\\pi_{ij} = i$ for en direkte kant med $i\\ne j$, ellers NIL. Hvis veien via $k$ er kortere, overtar vi forgjengeren fra den siste delstien: $\\pi_{ij}=\\pi_{kj}$. Ved lik avstand beholdes forgjengeren.")}</div>
            <SimIntro11 problem="Skriv ut en korteste sti fra i til j ved å følge forgjengerne π baklengs fra j." input="Forgjengermatrisen Π etter Floyd-Warshall på grafen i lysark s. 407, med i = 1 og j = 2." resultat="Stien 1 → 5 → 4 → 3 → 2, skrevet ut i riktig rekkefølge." />
            <SimFwPath />
            <h3>Et lite eksempel: følg Π baklengs</h3>
            <p>{rtc11("Noder A–D, med kantene $A \\to B$ (2), $A \\to C$ (8), $B \\to C$ (−1), $B \\to D$ (7) og $C \\to D$ (2). Vi vil ha veien fra $A$ til $D$:")}</p>
            <table className="tab c11-tab" style={{ maxWidth: 520 }}>
              <thead><tr><th>Steg</th><th>Les</th><th>Verdi</th><th>Betyr</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>{rtc11("$\\pi_{AD}$")}</td><td>C</td><td>Noden før D er C</td></tr>
                <tr><td>2</td><td>{rtc11("$\\pi_{AC}$")}</td><td>B</td><td>Noden før C er B</td></tr>
                <tr><td>3</td><td>{rtc11("$\\pi_{AB}$")}</td><td>A</td><td>Noden før B er A, så vi er ved starten</td></tr>
              </tbody>
            </table>
            <p>{rtc11("Stien forfra er $A \\to B \\to C \\to D$, med lengde $2 + (-1) + 2 = 3$.")}</p>
            <ExamSection ids={["e21a-7", "e19n-14", "e18d-5"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Negative kanter, sykler og kjøretid", C: function T11t6() {
        return (
          <div>
            <Maa kunne="når Floyd-Warshall gir riktig svar, hvordan en negativ sykel oppdages på diagonalen, og kjøretiden $\Theta(n^3)$ (K2, Z2, Z5, Z6)." hvorfor="Negative kanter går bra. Hvis kilden kan nå en negativ sykel og derfra nå målet, finnes ingen endelig korteste avstand for paret." />
            <p>{rtc11("To noder: $1 \\to 2$ har vekt 1, og $2 \\to 1$ har vekt −3. Sykelen har vekt −2, og etter runde 1 er $d_{22} = -2$.")}</p>
            <NegSyklusFig />
            <div className="rule"><b>Test:</b> {rtc11("etter at algoritmen er ferdig, finnes en negativ sykel hvis $d_{ii} < 0$ for en node $i$. Diagonalen starter på 0, så den kan ikke bli positiv.")}</div>
            <h3>Kjøretid og valg av algoritme</h3>
            <table className="tab c11-tab" style={{ maxWidth: 620 }}>
              <thead><tr><th>Metode for alle par</th><th>Kjøretid</th><th>Forutsetning</th></tr></thead>
              <tbody>
                <tr><td><b>Dijkstra fra hver node, med tabell</b></td><Td>$\\Theta(V^3)$</Td><Td>enkel graf med ikke-negative kanter</Td></tr>
                <tr><td><b>Dijkstra fra hver node, med binærhaug</b></td><Td>$O(V(V+E)\\lg V)$</Td><Td>ikke-negative kanter</Td></tr>
                <tr><td><b>Bellman-Ford fra hver node</b></td><Td>$\\Theta(V^2 E)$ med minst én kant</Td><Td>kantliste, ingen negative sykler</Td></tr>
                <tr><td><b>Floyd-Warshall</b></td><Td>$\\Theta(V^3)$ tid. $\\Theta(V^2)$ plass når tabellene oppdateres på stedet.</Td><Td>ingen negative sykler</Td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Valget:</b> {rtc11("Har grafen negative kanter, er Dijkstra utelukket. Floyd-Warshall er da det enkleste valget, og er raskere enn Bellman-Ford fra hver node når grafen er tett.")}</div>
            <ExamSection ids={["e26a-3", "e23d-12"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 11", numbered: false, beskrivelse: "Flervalgsoppgavene fra øving 11, med løsningsforslaget som fasit. Refleksjon, kodeoppgaver 9 og 14, og korteste-vei-tre (13) er ikke med.", C: function T11t7() {
        return (
          <div>
            <ExamSection ids={["o11-2", "o11-3", "o11-4", "o11-5", "o11-6", "o11-7", "o11-8", "o11-10", "o11-11", "o11-12"]} title="Øving 11" />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, rekurrenser, kjøretider, vanlige feil og eksamenskort.", C: function T11t8() {
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <table className="tab c11-tab">
              <thead><tr><th>Begrep</th><th>Hva det betyr</th></tr></thead>
              <tbody>
                <tr><td><b>W</b></td><td>{rtc11("Vektmatrisen: 0 på diagonalen, kantvekten der det finnes kant, ∞ ellers.")}</td></tr>
                <tr><td><b>{rtc11("$d_{ij}^{(k)}$")}</b></td><td>{rtc11("Korteste vei fra $i$ til $j$ med mellomnoder fra $\\{1, \\dots, k\\}$.")}</td></tr>
                <tr><td><b>{rtc11("$\\Pi$")}</b></td><td>{rtc11("Forgjengermatrisen. Den gir stien baklengs.")}</td></tr>
                <tr><td><b>Transitiv lukning</b></td><td>{rtc11("1 der det finnes en vei, 0 ellers. Bruker ∨ og ∧.")}</td></tr>
              </tbody>
            </table>
            <h3>Rekurrensene</h3>
            <div className="rule"><b>Floyd-Warshall:</b> {rtc11("$d_{ij}^{(k)} = \\min(d_{ij}^{(k-1)},\\ d_{ik}^{(k-1)} + d_{kj}^{(k-1)})$, med $d_{ij}^{(0)} = w_{ij}$.")}</div>
            <div className="rule"><b>Transitiv lukning:</b> {rtc11("$t_{ij}^{(k)} = t_{ij}^{(k-1)} \\vee (t_{ik}^{(k-1)} \\wedge t_{kj}^{(k-1)})$.")}</div>
            <h3>Algoritmer og kjøretid</h3>
            <table className="tab c11-tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Nøkkelidé</th></tr></thead>
              <tbody>
                <tr><td><b>Floyd-Warshall</b></td><Td>$\\Theta(n^3)$</Td><Td>legg til én mellomnode om gangen</Td></tr>
                <tr><td><b>PRINT-ALL-PAIRS-SHORTEST-PATH</b></td><Td>$\\Theta(n)$ i verste fall per par</Td><Td>følg $\\Pi$ bakover, og skriv ut forfra</Td></tr>
                <tr><td><b>Transitiv lukning</b></td><Td>$\\Theta(n^3)$</Td><Td>∨ og ∧ i stedet for min og +</Td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Vanlige feil:</b> {rtc11("å tro at $d_{12} = 3$ fordi kanten er 3, å glemme negative sykler, og å lese $\\pi_{ij}$ som forgjengeren til $i$.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rtc11("Floyd-Warshall er dynamisk programmering over mellomnoder. Hver runde legger til én mellomnode.")}</div>
            <h3>Eksamenskort</h3>
            <p className="small muted">Kortene er de samme som i temaene, og progresjonen deles.</p>
            <ExamSection ids={["e23a-3", "e16d-16", "e17a-8", "e19a-3", "e24d-18", "e17d-4", "e24a-15", "e18a-12", "e21a-7", "e19n-14", "e18d-5", "e26a-3", "e23d-12"]} />
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_11 = LECTURE11;
