// @ts-nocheck
import { rtc } from "./lec10-farger";
// ---------- Forelesning 10: Korteste vei fra én til alle ----------
// Pensum: CLRS 4. utgave kap. 22 (innledning og 22.1–22.3) og pensumheftet. Læringsmål J1–J11 og Z1–Z10.
// Rekkefølgen: problemet og korteste-vei-tre, så RELAX (som alle algoritmene bruker), så Bellman-Ford,
// så DAG-Shortest-Paths (knyttet til topologisk sortering fra forelesning 8), så Dijkstra, og til slutt sammenligningen.
// Pseudokodene er lysarkenes (forelesn10_kort). Tidslinjene genereres fra algoritmene i lec10-algoritmer.ts.
import * as React from "react";
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimBellmanFord, SimBFNeg, SimDag, SimDijkFail, SimDijkstra } from "./lec10-sim";
import { SimRelax } from "./lec10-relax-sim";
import { RaskesteVeiFig, NegKantFig, NegSyklerFig, KorresTreFig, DpKoblingFig, BfRundeFig, PrimDijkstraFig, PrimDijkstraGrafFig, MstSpFig, BfsDjFig, DecisionFig, TopoFig, BensinFig } from "./lec10-figurer";
import { SimIntro10 } from "./lec10-felles";

// Sammenleggbar boks for bevis, utledninger og detaljer. Innholdet er lukket til leseren åpner den.
function Fordyp({ tittel, children }) {
  return (
    <details className="fl-fold">
      <summary>{rtc(tittel)}</summary>
      <div className="fl-fold-body">{children}</div>
    </details>
  );
}

// Hva du må kunne, og hvorfor. Den første linjen leser du alltid.
function Maa({ kunne, hvorfor }) {
  return (
    <div className="rule">
      <b>Må kunne:</b> {rtc(kunne)}
      <div className="muted" style={{ fontSize: 14, marginTop: 2 }}><b>Hvorfor:</b> {rtc(hvorfor)}</div>
    </div>
  );
}

// Kjøretidens resultat står synlig. Utledningen står i fordypningsboksen.
function Resultat({ children }) {
  return <div className="rule" style={{ fontSize: 16 }}><b>Kjøretid:</b> {rtc(children)}</div>;
}

export const LECTURE10 = {
  no: "10", title: "Korteste vei fra én til alle (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Problemet og korteste-vei-tre", C: function T10t1() {
        return (
          <div>
            <Maa kunne="forklare korteste vei, avstand og korteste-vei-tre (J1, J2, J5). Forklare hvorfor en negativ kant ikke nødvendigvis er et problem, mens en nåbar negativ sykel gjør avstanden −∞ (J3, J4)." hvorfor="Alle algoritmene i forelesningen løser samme problem. Vi må vite hva vi leter etter, før vi ser på hvordan." />
            <SimIntro10 problem="Finn korteste vei fra én startnode s til alle andre noder i en rettet graf med vekter." input="En rettet graf G = (V, E), vekter w og startnoden s. Eksemplet er raskeste vei fra hjem (s) til skolen (t)." resultat="For hver node v: avstanden δ(s, v) og forgjengeren v.π. Forgjengerne danner et korteste-vei-tre." />
            <RaskesteVeiFig />
            <div className="rule"><b>Avstand:</b> {rtc("$\\delta(s, v)$ er summen av kantvektene på den letteste veien fra $s$ til $v$. Det er vekt som teller, ikke antall kanter.")}</div>
            <h3>Varianter av problemet (J1)</h3>
            <table className="tab">
              <thead><tr><th>Variant</th><th>Spørsmål</th><th>Hvor i forelesningen</th></tr></thead>
              <tbody>
                <tr><td><b>Én til alle</b></td><td>Fra én node til alle andre</td><td><b>Denne forelesningen</b></td></tr>
                <tr><td>Alle til én</td><td>Fra alle noder til én</td><td>Snu alle kantene (øving 10)</td></tr>
                <tr><td>Én til én</td><td>Fra én node til én annen</td><td>Med Dijkstra kan du stoppe når målet tas ut</td></tr>
                <tr><td>Alle til alle</td><td>Fra alle noder til alle</td><td>Forelesning 11</td></tr>
              </tbody>
            </table>
            <h3>Negative kanter og negative sykler (J3, J4)</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
              <NegKantFig />
            </div>
            <div className="rule"><b>En negativ kant alene er ikke et problem.</b> {rtc("En negativ kant gjør ikke avstanden ubegrenset. For et nåbart mål finnes en endelig korteste avstand hvis ingen negativ sykel kan nås fra kilden og derfra nå målet. Bellman–Ford håndterer negative kanter og varsler om negative sykler som kan nås fra kilden.")}</div>
            <NegSyklerFig />
            <div className="warn"><b>Nåbar negativ sykel:</b> {rtc("hvis en negativ sykel kan nås fra $s$, finnes det ingen endelig korteste avstand til nodene etter sykelen: $\\delta(s, v) = -\\infty$. Noder som ikke kan nås fra $s$, påvirkes ikke, selv om sykelen finnes i grafen.")}</div>
            <div className="rule"><b>Korteste enkel vei (J3):</b> {rtc("hvis målet kan nås, finnes det en korteste enkel sti, også med negative sykler. I det generelle tilfellet er problemet NP-hardt. En polynomisk algoritme for alle slike instanser ville gitt P = NP.")}</div>
            <div className="rule"><b>Reduksjon (J4):</b> {rtc("gang alle vekter med $-1$. Mengden av enkle stier er den samme, men rekkefølgen etter vekt snus. En korteste enkel sti blir en lengste enkel sti, og omvendt.")}</div>
            <div className="rule"><b>Optimal delstruktur:</b> En delsti av en korteste vei må selv være kortest. Ellers kunne vi byttet den ut med en billigere delsti og gjort hele veien billigere.</div>
            <h3>Korteste-vei-tre (J5)</h3>
            <p>{rtc("$v.\\pi$ er forelderen til $v$. Når en korteste-vei-algoritme lykkes, danner $\\pi$-pilene et tre over nodene som kan nås fra $s$.")}</p>
            <KorresTreFig />
            <div className="rule"><b>Huskeregel:</b> {rtc("Korteste-vei-treet er ikke det minimale spenntreet. Det minimerer avstander fra $s$, ikke total vekt. Se sammenligningen.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "RELAX", C: function T10t2() {
        return (
          <div>
            <Maa kunne="forklare RELAX: gammel avstand, ny mulig avstand, sammenligningen, og hva som endres av $d$ og $\pi$ (J6). Kjenne egenskapene ved korteste veier og relaksering (J7)." hvorfor="Alle de tre algoritmene består av RELAX. Forstår du RELAX, forstår du det meste av forelesningen." />
            <div className="rule"><b>Bensinpriser:</b> {rtc("hver node er en bensinstasjon, $d$ er den billigste prisen vi kjenner, og $w$ er transportkostnaden langs en kant. Kan vi komme billigere til $v$ via $u$, bytter vi.")}</div>
            <BensinFig />
            <div className="rule"><b>Initialize-Single-Source:</b> {rtc("sett alle $d$ til $\\infty$ og alle $\\pi$ til NIL. Sett deretter $d[s]=0$. Et endelig $d[v]$ er vekten av en kjent rute, og $\\pi[v]$ angir siste forgjenger.")}</div>
            <SimRelax />
            <div className="rule"><b>Huskeregel:</b> {rtc("RELAX spør: gir veien via $u$ en kortere vei til $v$ enn den vi har nå? Hvis ja, bytt. Hvis nei, skjer ingenting.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rtc("Å relaksere en kant som ikke hjelper, tar tid, men skader ikke. Derfor kan algoritmene relaksere alle kantene uten å vite hvilke som er riktige.")}</div>
            <h3>Egenskaper ved korteste veier (J7)</h3>
            <ul className="plain">
              <li>{rtc("Trekantulikhet: $\\delta(s, v) \\le \\delta(s, u) + w(u, v)$ for hver kant.")}</li>
              <li>{rtc("Øvre grense: $v.d \\ge \\delta(s, v)$ hele tiden. Estimatet er aldri for lite.")}</li>
              <li>{rtc("Ingen sti: er $v$ ikke nåbar fra $s$, er $v.d = \\infty$ hele tiden.")}</li>
              <li>{rtc("Konvergens: ligger kanten $(u,v)$ på en korteste sti til $v$, og er $u.d = \\delta(s, u)$ før RELAX$(u, v)$, er $v.d = \\delta(s, v)$ etterpå, og den endrer seg ikke senere.")}</li>
              <li>{rtc("Stirelaksering: relaksér kantene på en korteste vei i rekkefølge, så blir endenoden riktig, selv om andre RELAX-kall skjer innimellom.")}</li>
              <li>{rtc("Forgjengersubgraf: når ingen negativ sykel kan nås fra $s$, og alle $d$ er riktige, danner $\\pi$-pilene et korteste-vei-tre.")}</li>
            </ul>
            <Fordyp tittel="Fordyp: bevis for egenskapene (CLRS kapittel 22)">
              <p>{rtc("Beviset for trekantulikheten bruker at en korteste vei til $u$ og kanten $(u, v)$ gir en vei til $v$. Øvre grense og konvergens beviser vi induktivt over RELAX-kallene. Et endelig estimat kommer alltid fra en konkret rute. Hvis kanten avslutter en korteste sti og estimatet ved starten av kanten er riktig, gir Relax akkurat den korteste avstanden.")}</p>
              <p>{rtc("Ingen sti: et endelig estimat ville gitt en rute fra $s$. Stirelaksering følger av å bruke konvergens fra $d[s]=0$, kant for kant.")}</p>
              <p>{rtc("Forgjengersubgraf: en valgt forgjengerkant må oppfylle $d[v]=d[u]+w(u,v)$ når begge avstander er riktige. Da må $u$ ha fått sin endelige verdi før den siste oppdateringen av $v$. Følger du pekerne bakover, går du derfor til stadig tidligere oppdateringer og ender i $s$.")}</p>
            </Fordyp>
            <ExamSection ids={["e16d-5"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Bellman-Ford", C: function T10t3() {
        return (
          <div>
            <Maa kunne="forklare Bellman-Ford: initialisering, hvilke kanter som relakseres i hver runde, kontrollrunden, og kjøretiden Θ(V + VE) med kantliste (J8)." hvorfor="Den tåler negative kanter, som Dijkstra ikke gjør. Den oppdager også negative sykler som kan nås fra s." />
            <SimIntro10 problem="Finn korteste vei fra s når kantene kan være negative." input="En rettet graf G med vekter, og startnoden s. Eksemplet er graf A: to negative kanter, men ingen negativ sykel." resultat="d = δ(s, v) for alle v, eller svaret FALSE hvis en negativ sykel kan nås fra s." />
            <div className="rule"><b>Idé:</b> {rtc("slakk alle kantene, runde for runde. Etter runde i er alle avstander som kan oppnås med en korteste sti på høyst i kanter riktige.")}</div>
            <BfRundeFig />
            <SimBellmanFord />
            <div className="rule"><b>Hvorfor |V| − 1 runder:</b> {rtc("en korteste enkel vei har høyst $|V| - 1$ kanter. Hver runde garanterer riktige avstander én kant lenger langs korteste stier, så etter $|V| - 1$ runder er alle riktige.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rtc("Stopp ikke etter første runde. I graf A er $z$ først riktig i runde 4.")}</div>
            <h3>Negativ sykel som kan nås</h3>
            <SimBFNeg />
            <div className="rule"><b>Kontrollrunden:</b> {rtc("hvis en kant fortsatt kan forbedres etter $|V| - 1$ runder, finnes det en negativ sykel som kan nås fra $s$. Da returnerer algoritmen FALSE.")}</div>
            <Resultat>{"$\\Theta(V+VE)$ med kantliste, altså $\\Theta(VE)$ når $E\\ge 1$. Initialiseringen koster $\\Theta(V)$. Hver av de $|V| - 1$ rundene går gjennom alle $|E|$ kantene."}</Resultat>
            <ExamSection ids={["e22d-10", "e17d-1e", "e25d-16"]} />
            <Fordyp tittel="Fordyp: korrekthet for Bellman-Ford (Z4)">
              <p><b>{rtc("Lemma.")}</b> {rtc("Etter $i$ runder er $v.d = \\delta(s, v)$ for alle $v$ med en korteste vei på høyst $i$ kanter.")}</p>
              <ol>
                <li>{rtc("Grunntilfelle $i = 0$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{rtc("Induksjon: la $s = v_0, \\dots, v_k = v$ være en korteste vei med $k \\le i$ kanter. Etter $i - 1$ runder er $v_{k-1}.d = \\delta(s, v_{k-1})$. I runde $i$ RELAX-es $(v_{k-1}, v_k)$, så $v_k.d \\le \\delta(s, v_k)$.")}</li>
                <li>{rtc("Med $v.d \\ge \\delta(s, v)$ gir dette likhet. En korteste enkel vei har høyst $|V| - 1$ kanter, så alle $d$ er riktige etter $|V| - 1$ runder.")}</li>
              </ol>
              <p><b>{rtc("Negativ sykel.")}</b> {rtc("Anta at en negativ sykel $c = (v_0, \\dots, v_k = v_0)$ kan nås fra $s$, og at kontrollrunden ikke finner noen forbedring. Alle nodene på sykelen har fått endelige estimater etter rundene, siden de er nåbare. Da gjelder $v_i.d \\le v_{i-1}.d + w(v_{i-1}, v_i)$ for alle kanter i $c$. Summen gir $0 \\le \\sum w(c) < 0$, en motsigelse. Altså må kontrollrunden returnere FALSE.")}</p>
              <p>{rtc("Omvendt: uten negativ sykel som kan nås fra $s$ finnes ingen kant som kan forbedres, så kontrollrunden returnerer TRUE.")}</p>
            </Fordyp>
            <Fordyp tittel="Fordyp: kjøretid for Bellman-Ford (J8)">
              <RuntimeDerivation title="Bellman-Ford" code={[["1", "Initialize-Single-Source(G, s)"], ["2", "for i = 1 to |G.V| − 1"], ["3", "  for each edge (u, v) ∈ G.E"], ["4", "    Relax(u, v, w)"], ["5", "for each edge (u, v) ∈ G.E"], ["6", "  if v.d > u.d + w(u, v)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang, en node av gangen" }, { line: "2", code: "for i", counts: ["$|V| - 1$", "—"], why: "én runde per iterasjon" }, { line: "3–4", code: "for each edge, Relax", counts: ["$(|V| - 1) \\cdot |E|$", "$\\Theta(1)$"], why: "alle kantene i hver runde" }, { line: "5–6", code: "kontrollrunden", counts: ["$|E|$", "$\\Theta(1)$"], why: "én gang per kant" }]} sums={["[[blue:$\\Theta(V)$]] + [[orange:$(|V| - 1) \\cdot |E| \\cdot \\Theta(1)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V+VE)$]]"]} result="Θ(V + VE), som er Θ(VE) når E ≥ 1." />
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 4, title: "DAG-Shortest-Paths", C: function T10t4() {
        return (
          <div>
            <Maa kunne="forklare hvordan korteste vei i en DAG bruker topologisk sortering (J9), og koble algoritmen til dynamisk programmering (J10)." hvorfor="Det er den raskeste algoritmen, og den tåler negative kanter. Den er DP der hver node bare avhenger av nodene før den." />
            <TopoFig />
            <div className="rule"><b>Topologisk sortering:</b> {rtc("kjenner du fra forelesning 8. En DAG sorteres slik at alle kanter peker framover. Da er alle inn-kanter til en node behandlet før noden selv.")}</div>
            <DpKoblingFig />
            <div className="rule"><b>DP-koblingen (J10):</b> {rtc("For $v\\ne s$ tar vi minimum av $u.d+w(u,v)$ over inn-naboene. Ved $s$ starter vi på 0, og et tomt minimum er $\\infty$. Delproblemet er avstanden til en node, og vi bygger den fra inn-naboene. Det er dynamisk programmering.")}</div>
            <SimIntro10 problem="Finn korteste vei fra s når grafen er en DAG (ingen sykler)." input="En DAG med seks noder, nummerert i topologisk rekkefølge. Den har negative kanter (c → d og d → e). Noden a kan ikke nås fra s." resultat="d = δ(s, v) for alle v, og π-pilene viser veiene. Nodene som ikke kan nås, har d = ∞." />
            <SimDag />
            <div className="warn"><b>Snubletråd:</b> {rtc("Kanten $u \\to v$ må RELAX-es etter at $u.d$ er riktig. Derfor går vi i topologisk rekkefølge, og relakserer ut-kantene fra hver node.")}</div>
            <div className="rule"><b>Negative kanter går bra:</b> {rtc("i en DAG er det ingen sykler, så ingen node får en lavere verdi etter at den er behandlet. Alle innkanter til en node er behandlet før noden, uansett fortegn på vektene.")}</div>
            <Resultat>{"$\\Theta(V + E)$. Topologisk sortering koster $\\Theta(V + E)$, og hver node og hver kant behandles én gang."}</Resultat>
            <Fordyp tittel="Fordyp: korrekthet for DAG-Shortest-Paths (Z4)">
              <ol>
                <li>{rtc("Når $u$ behandles i topologisk rekkefølge, er $u.d = \\delta(s, u)$, og verdien endres ikke senere.")}</li>
                <li>{rtc("Er $u$ før $s$ i rekkefølgen, kan $u$ ikke nås fra $s$, og $u.d = \\infty$ er riktig.")}</li>
                <li>{rtc("Hvis $u = s$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{rtc("Ellers, hvis $u$ er nåbar, har en korteste vei til $u$ en siste kant $(x, u)$. Siden $x$ er behandlet før $u$, er $x.d = \\delta(s, x)$. Da RELAX-es $(x, u)$, og $u.d \\le \\delta(s, x) + w(x, u) = \\delta(s, u)$.")}</li>
                <li>{rtc("Hver kant RELAX-es én gang, etter at tallet er riktig. Negative vekter er derfor ikke noe problem. Det er sykler som gjør det, og de finnes ikke i en DAG.")}</li>
              </ol>
            </Fordyp>
            <Fordyp tittel="Fordyp: kjøretid for DAG-Shortest-Paths">
              <RuntimeDerivation title="DAG-Shortest-Paths" code={[["1", "topologically sort G"], ["2", "Initialize-Single-Source(G, s)"], ["3", "for each vertex u, in topsort order"], ["4", "  for each vertex v ∈ G.Adj[u]"], ["5", "    Relax(u, v, w)"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "topologisk sortering", counts: ["1", "$\\Theta(V + E)$"], why: "DFS, som i forelesning 8" }, { line: "2", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang per node" }, { line: "3–4", code: "for hver u, og hver v", counts: ["$|V|$, og $|E|$ totalt", "—"], why: "hver kant sjekkes én gang" }, { line: "5", code: "RELAX", counts: ["$|E|$", "$\\Theta(1)$"], why: "konstant arbeid per kant" }]} sums={["[[blue:$\\Theta(V + E)$]] + [[purple:$\\Theta(V)$]] + [[pink:$\\Theta(E)$]] = [[green:$\\Theta(V + E)$]]"]} result="Θ(V + E)." />
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 5, title: "Dijkstras algoritme", C: function T10t5() {
        return (
          <div>
            <Maa kunne="forklare Dijkstra: startnoden, køen Q, mengden S, hvilken node som tas ut, hvilke kanter som relakseres, og når Decr-Key brukes (J11)." hvorfor="Dijkstra er den raskeste algoritmen med ikke-negative kanter, og den mest brukte i praksis. Den er også den som lett blir feil med negative kanter." />
            <SimIntro10 problem="Finn korteste vei fra s når alle kantene er ikke-negative." input="En rettet graf med ikke-negative vekter, og startnoden s. Eksemplet er graf C (CLRS 22.6)." resultat="d = δ(s, v) for alle v, og π-pilene danner korteste-vei-treet." />
            <SimDijkstra />
            <div className="rule"><b>Grådig:</b> {rtc("ta alltid ut noden med lavest $d$ i $Q$, og legg den i $S$. Det fungerer fordi ingen senere kant kan gjøre den kortere, så lenge kantene ikke er negative.")}</div>
            <h3>Negative kanter ødelegger det</h3>
            <p>{rtc("Dijkstra antar at en node er ferdig når den tas ut. En negativ kant som kommer senere, kan gi en node en lavere verdi etter at den er ferdig. Eksemplet har fire noder: $b$ tas ut med 2, men kanten $a \\to b$ (−2) gir senere $b = 1$. Da er $c = 3$ feil, der riktig verdi er 2.")}</p>
            <SimDijkFail />
            <div className="warn"><b>Snubletråd:</b> {rtc("Med en negativ kant kan en node i $S$ få en lavere verdi senere, og da er Dijkstra feil. Bruk Bellman-Ford når kantene kan være negative.")}</div>
            <Resultat>{"$O((V+E)\\lg V)$ med binær haug og nabolister. Med Fibonacci-haug $O(V \\lg V + E)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne."}</Resultat>
            <ExamSection ids={["e25d-11", "e19n-1", "e22d-1", "e23a-4", "e17a-7", "e26a-8"]} />
            <Fordyp tittel="Fordyp: korrekthet for Dijkstra (Z4)">
              <p><b>{rtc("Invariant.")}</b> {rtc("Hver node $v$ i $S$ har $v.d = \\delta(s, v)$.")}</p>
              <ol>
                <li>{rtc("Start: $S = \\emptyset$, og invarianten holder.")}</li>
                <li>{rtc("Anta at $u$ er den første noden som legges i $S$ med $u.d > \\delta(s, u)$. Da er $\\delta(s, u)$ endelig.")}</li>
                <li>{rtc("Ta en korteste vei fra $s$ til $u$. Den går først ut av $S$ i en kant $(x, y)$. Da er $x.d = \\delta(s, x)$, og $y.d \\le \\delta(s, y)$ etter RELAX.")}</li>
                <li>{rtc("Kantene er ikke-negative, så $\\delta(s, y) \\le \\delta(s, u)$. Altså er $y.d \\le \\delta(s, u) < u.d$.")}</li>
                <li>{rtc("Men $y$ er i $Q$ og har mindre $d$ enn $u$. Det strider mot at EXTRACT-MIN tok $u$. Invarianten holder.")}</li>
              </ol>
              <p>{rtc("Steg 4 er det som bryter med negative kanter.")}</p>
            </Fordyp>
            <div className="rule">{rtc("Fibonacci-haug: $V$ uttak i amortisert $O(\\lg V)$ og høyst $E$ nøkkelreduksjoner i amortisert $O(1)$ gir $O(E+V\\lg V)$. Lineært valg med nabolister gir $\\Theta(V^2)$ i en enkel graf. Uttakene skanner gjenværende noder, og $E=O(V^2)$.")}</div>
            <Fordyp tittel="Fordyp: kjøretid for Dijkstra med binærhaug (J11)">
              <RuntimeDerivation title="Dijkstra med binær haug" code={[["1", "Initialize-Single-Source(G, s)"], ["2–3", "S = ∅, Q = ∅"], ["4–5", "for each u: Insert(Q, u)"], ["6", "while Q ≠ ∅"], ["7", "u = Extract-Min(Q)"], ["8", "S = S ∪ {u}"], ["9–10", "for each v: Relax(u, v, w)"], ["11–12", "if Relax decreased v.d: Decr-Key"]]} cols={["Antall ganger", "Kostnad"]} lineColors={{ "1": "blue", "2–3": "purple", "4–5": "teal", "6": "orange", "7": "pink", "8": "green", "9–10": "amber", "11–12": "sky" }} rows={[{ line: "1", code: "initialisering", counts: ["1", "$\\Theta(V)$"], why: "én gang" }, { line: "4–5", code: "Insert(Q, u)", counts: ["$|V|$", "$O(\\lg V)$"], why: "én innsetting per node" }, { line: "6–7", code: "Extract-Min", counts: ["$|V|$", "$O(\\lg V)$"], why: "én uttak per node" }, { line: "9–10", code: "Relax", counts: ["$|E|$", "$\\Theta(1)$"], why: "én sjekk per kant" }, { line: "11–12", code: "Decr-Key", counts: ["$\\le |E|$", "$O(\\lg V)$"], why: "høyst én nedjustering per kant" }]} sums={["[[teal:$|V| \\cdot O(\\lg V)$]] + [[pink:$|V| \\cdot O(\\lg V)$]] + [[sky:$|E| \\cdot O(\\lg V)$]] = [[green:$O((V + E) \\lg V)$]]"]} result="O((V + E) lg V). Hvis alle noder kan nås fra kilden, er E ≥ V − 1, og grensen blir O(E lg V)." />
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 6, title: "Sammenligning", C: function T10t6() {
        return (
          <div>
            <Maa kunne="velge riktig algoritme ut fra negative kanter, sykler og krav (J9, J11), og skille BFS fra Dijkstra, Prim fra Dijkstra, og minimalt spenntre fra korteste-vei-tre." hvorfor="På eksamen velges ofte feil algoritme, eller to algoritmer blandes sammen fordi pseudokoden ligner." />
            <h3>Hvilken algoritme?</h3>
            <DecisionFig />
            <h3>Forskjellene i tabell</h3>
            <table className="tab" style={{ whiteSpace: "normal" }}>
              <thead><tr><th>Algoritme</th><th>Negative kanter</th><th>Negative sykler</th><th>Krav</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>DAG-Shortest-Paths</b></td><td>Ja</td><td>Finnes ikke i en DAG</td><td>Grafen er en DAG</td><td>{rtc("$\\Theta(V + E)$")}</td></tr>
                <tr><td><b>Bellman-Ford</b></td><td>Ja</td><td style={{ whiteSpace: "normal" }}>{rtc("Oppdager dem, hvis de kan nås fra $s$")}</td><td>ingenting</td><td>{rtc("$\\Theta(V+VE)$ med kantliste")}</td></tr>
                <tr><td><b>Dijkstra</b></td><td>Nei</td><td>Gir feil svar</td><td>kanter ≥ 0</td><td>{rtc("$O((V+E)\\lg V)$ med binær haug og nabolister")}</td></tr>
                <tr><td><b>BFS</b></td><td>Ikke vekter</td><td>—</td><td>uvektede grafer</td><td>{rtc("$\\Theta(V + E)$")}</td></tr>
              </tbody>
            </table>
            <h3>BFS og Dijkstra (J11)</h3>
            <BfsDjFig />
            <h3>Prim og Dijkstra</h3>
            <p>{rtc("Pseudokoden ligner, men verdiene er ulike: $\\text{key}(v)$ er én kant inn til treet, og $d(v)$ er hele veien fra $s$.")}</p>
            <PrimDijkstraGrafFig />
            <h3>Minimalt spenntre og korteste-vei-tre</h3>
            <MstSpFig />
            <ExamSection ids={["e20a-4", "e17d-1f", "e19n-6", "e21a-2"]} />
            <p>{rtc("Med kantliste tar Bellman-Ford $\\Theta(V+VE)$. Med nabolister tar DAG-SP $\\Theta(V+E)$, og Dijkstra tar $O((V+E)\\lg V)$ med binærhaug eller $O(E+V\\lg V)$ med Fibonacci-haug.")}</p>
            <h3>Vanlige feil</h3>
            <ul className="plain">
              <li><b>Dijkstra med negative kanter:</b> {rtc("feil. Bruk Bellman-Ford.")}</li>
              <li><b>Negativ sykel som ikke kan nås fra s:</b> {rtc("den påvirker ikke svaret, og Bellman-Ford returnerer TRUE.")}</li>
              <li><b>Glem topologisk sortering:</b> {rtc("DAG-SP må ha nodene i topologisk rekkefølge.")}</li>
              <li><b>BFS på vektede grafer:</b> {rtc("BFS minimerer antall kanter, ikke vekten.")}</li>
            </ul>
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 10", numbered: false, beskrivelse: "Oppgavene fra øving 10 med løsningsforslag. Refleksjonsoppgaven og kodeoppgavene 14 og 15 er ikke med.", C: function T10t7() {
        return (
          <div>
            <p className="small muted">{rtc("Oppgave 1 er en refleksjonsoppgave. Oppgave 10 vises her som et konseptuelt spørsmål, og oppgave 14 og 15 er kodeoppgaver som ikke er med som kort.")}</p>
            <ExamSection ids={["o10-2", "o10-3", "o10-4", "o10-5", "o10-6", "o10-7", "o10-8", "o10-9", "o10-10", "o10-11", "o10-12", "o10-13"]} title="Øving 10" />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, algoritmer, sammenligning og vanlige feil.", C: function T10t8() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="var(--line)"><b>RELAX</b><div className="small">{rtc("Sjekk om kanten $u \\to v$ gir en kortere vei til $v$. Hvis ja, oppdater $v.d$ og $v.\\pi$.")}</div></Kort>
              <Kort c="var(--line)"><b>Negativ sykel</b><div className="small">{rtc("En sykel med negativ sum. Kan den nås fra $s$, er avstanden til nodene etter den −∞.")}</div></Kort>
              <Kort c="var(--line)"><b>Trekantulikhet</b><div className="small">{rtc("$\\delta(s, v) \\le \\delta(s, u) + w(u, v)$.")}</div></Kort>
              <Kort c="var(--line)"><b>Korteste-vei-tre</b><div className="small">{rtc("Pilene $v.\\pi$ danner treet av korteste veier fra $s$.")}</div></Kort>
            </div>
            <h3>Hva skal jeg velge?</h3>
            <div className="rule">{rtc("DAG-SP for DAG. Dijkstra for ikke-negative kanter. Bellman-Ford for negative kanter, og for å oppdage negative sykler.")}</div>
            <p>{rtc("Med kantliste tar Bellman-Ford $\\Theta(V+VE)$. Med nabolister tar DAG-SP $\\Theta(V+E)$, og Dijkstra tar $O((V+E)\\lg V)$ med binærhaug eller $O(E+V\\lg V)$ med Fibonacci-haug.")}</p>
            <h3>Vanlige feil</h3>
            <ul className="plain">
              <li><b>Dijkstra med negative kanter:</b> {rtc("kan gi feil svar, også uten sykler.")}</li>
              <li><b>Stopp Bellman-Ford tidlig:</b> {rtc("én runde med endringer er ingen grunn til å stoppe. Standardkoden kjører $|V|-1$ runder. En hel runde uten endringer kan brukes til tidlig stopp.")}</li>
              <li><b>Glem topologisk sortering:</b> {rtc("DAG-SP må ha nodene i topologisk rekkefølge.")}</li>
              <li><b>Forveksle v.d og v.π:</b> {rtc("$d$ er avstanden. $\\pi$ er forelderen.")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_10 = LECTURE10;
