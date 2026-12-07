// @ts-nocheck
import { rtc } from "./lec10-farger";
// ---------- Forelesning 10: Korteste vei fra én til alle ----------
// Pensum: CLRS 4. utgave kap. 22 (innledning og 22.1–22.3) og pensumheftet. Læringsmål J1–J11 og Z1–Z10.
// Temarekkefølgen er lysarkenes (agendaen på lysark 21): problemet, RELAX, DAG-Shortest-Paths, Bellman-Ford, Dijkstra, sammenligning.
// Tema-ID-ene følger rekkefølgen (1–8). DAG har ID 3 og Bellman-Ford ID 4, men progresjon er lagret under de gamle nøklene
// (DAG 4, Bellman-Ford 3), så de beholdes som progressId. Læringsmål og eksamenskort bruker de nye ID-ene.
// Pseudokodene følger lysarkene for forelesning 10. Tidslinjene genereres fra algoritmene i lec10-algoritmer.ts.
// Samme moteksempel for negative kanter i Dijkstra gjennom hele forelesningen: s → a (3), s → b (2), a → b (−2), b → c (1).
import * as React from "react";
import { ExamSection, rt } from "../shared/felles-komponenter";
import { INIT_CODE, SimBellmanFord, SimBFNeg, SimDag, SimDijkFail, SimDijkstra } from "./lec10-sim";
import { SimRelax } from "./lec10-relax-sim";
import { RaskesteVeiFig, NegKantFig, NegSyklerFig, KorresTreFig, DpKoblingFig, BfRundeFig, PrimDijkstraFig, PrimDijkstraGrafFig, MstSpFig, BfsDjFig, DecisionFig, TopoFig, BensinFig } from "./lec10-figurer";
import { Mac5 } from "../forelesning-05/lec5-mac";
import { SimIntro10 } from "./lec10-felles";

// Sammenleggbar boks for bevis og detaljer. Innholdet er lukket til leseren åpner den.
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
            <Maa kunne="forklare korteste vei, avstanden $\delta(s, v)$ og de fire variantene av problemet (J1, J2). Forklare korteste-vei-tre (J5), og når negative kanter eller sykler gjør problemet vanskelig (J3, J4)." hvorfor="Algoritmene i forelesningen løser samme problem. På eksamen avgjøres valget av algoritme ofte av forutsetningene." />
            <SimIntro10 problem="Finn korteste vei fra én startnode s til alle andre noder i en rettet graf med vekter." input="En rettet graf G = (V, E), vekter w og startnoden s. Eksemplet er raskeste vei fra hjem (s) til skolen (t)." resultat="For hver node v: avstanden δ(s, v) og forgjengeren v.π. Forgjengerne danner et korteste-vei-tre." />
            <RaskesteVeiFig />
            <div className="rule"><b>Avstand:</b> {rtc("$\\delta(s, v)$ er summen av kantvektene på den letteste veien fra $s$ til $v$. Det er vekt som teller, ikke antall kanter.")}</div>
            <h3>Varianter av problemet (J1)</h3>
            <table className="tab">
              <thead><tr><th>Variant</th><th>Spørsmål</th><th>Hvor i forelesningen</th></tr></thead>
              <tbody>
                <tr><td><b>Én til alle</b></td><td>Fra én node til alle andre</td><td><b>Denne forelesningen</b></td></tr>
                <tr><td>Alle til én</td><td>Fra alle noder til én</td><td>Snu alle kantene (øving 10)</td></tr>
                <tr><td>Én til én</td><td>Fra én node til én annen</td><td>Dijkstra kan stoppe når målet tas ut</td></tr>
                <tr><td>Alle til alle</td><td>Fra alle noder til alle</td><td>Forelesning 11</td></tr>
              </tbody>
            </table>
            <h3>Negative kanter og sykler (J3, J4)</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
              <NegKantFig />
            </div>
            <div className="rule"><b>En negativ kant alene gir ikke −∞.</b> {rtc("Avstanden er endelig så lenge ingen negativ sykel kan nås fra $s$ og derfra nå målet.")}</div>
            <NegSyklerFig />
            <div className="warn"><b>Nåbar negativ sykel:</b> {rtc("$\\delta(s, v) = -\\infty$ for noder som kan nås fra $s$ via sykelen. Unåbare noder har $\\delta(s, v) = \\infty$.")}</div>
            <div className="rule"><b>Korteste enkel vei (J3):</b> {rtc("kan finnes selv om grafen har en negativ sykel, for eksempel når sykelen ikke ligger på en sti til målet. Generelt er problemet NP-hardt.")}</div>
            <div className="rule"><b>Reduksjon (J4):</b> {rtc("gang alle vekter med $-1$. De enkle stiene er de samme, men rekkefølgen etter vekt snus. En korteste enkel sti blir en lengste enkel sti.")}</div>
            <div className="rule"><b>Optimal delstruktur:</b> {rtc("en delsti av en korteste vei er selv korteste. Dette gjelder når korteste vei er definert, altså når ingen nåbar negativ sykel finnes.")}</div>
            <h3>Korteste-vei-tre (J5, Z8)</h3>
            <p>{rtc("$v.\\pi$ er forelderen til $v$. Når algoritmen er ferdig, danner $\\pi$-pilene et tre over nodene som kan nås fra $s$. Grafen lagres med nabolister, og $d$ og $\\pi$ er attributter på hver node.")}</p>
            <KorresTreFig />
            <div className="rule"><b>Huskeregel:</b> {rtc("korteste-vei-treet er ikke minimalt spenntre. Det minimerer avstander fra $s$, ikke total vekt.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "RELAX", C: function T10t2() {
        return (
          <div>
            <Maa kunne="forklare RELAX$(u, v, w)$: sammenligningen, og hva som endres av $v.d$ og $v.\pi$ (J6). Kjenne egenskapene ved korteste veier og relaksering (J7)." hvorfor="Alle tre algoritmene består av RELAX. Forstår du RELAX, forstår du mye av forelesningen." />
            <div className="rule"><b>Bensinpriser:</b> {rtc("$d$ er billigste pris vi kjenner så langt, og $w$ er transportkostnaden langs en kant. Kan vi komme billigere til $v$ via $u$, bytter vi.")}</div>
            <BensinFig />
            <div className="rule"><b>Initialize-Single-Source:</b> {rtc("sett alle $d$ til $\\infty$ og alle $\\pi$ til NIL, og sett så $s.d = 0$.")}</div>
            <Mac5 lines={INIT_CODE} active={[]} next={[]} title="Initialize-Single-Source (CLRS, kap. 22 innledning)" />
            <p className="small muted">Initialisering tar Θ(V). Ett RELAX-kall tar konstant tid.</p>
            <p>{rtc("Tallet i noden er $d$. Tallet ved pilen er kantvekten. $\\pi$ er forelderen.")}</p>
            <div className="rule"><b>Regnestykke:</b> {rtc("$u.d = 3$, $w(u, v) = 3$ og $v.d = 7$. Den nye veien gir $3 + 3 = 6$. Siden $6 < 7$, blir $v.d = 6$ og $v.\\pi = u$. Hadde $v.d$ vært 5, ville ingenting endret seg.")}</div>
            <SimRelax />
            <div className="rule"><b>Huskeregel:</b> {rtc("RELAX spør: gir veien via $u$ en kortere vei til $v$? Hvis ja, bytt. Hvis nei, skjer ingenting.")}</div>
            <h3>Egenskaper ved korteste veier (J7)</h3>
            <ul className="plain">
              <li>{rtc("Trekantulikhet: $\\delta(s, v) \\le \\delta(s, u) + w(u, v)$ for hver kant.")}</li>
              <li>{rtc("Øvre grense: $v.d \\ge \\delta(s, v)$ hele tiden.")}</li>
              <li>{rtc("Ingen sti: er $v$ unåbar fra $s$, er $v.d = \\infty$ hele tiden.")}</li>
              <li>{rtc("Konvergens: er $u.d = \\delta(s, u)$ før RELAX$(u, v)$ og $(u, v)$ ligger på en korteste vei, er $v.d = \\delta(s, v)$ etterpå, og verdien endres ikke senere.")}</li>
              <li>{rtc("Stirelaksering: relakser kantene på en korteste vei i rekkefølge, så blir endenoden riktig.")}</li>
              <li>{rtc("Forgjengersubgraf: når alle $d$ er riktige og ingen negativ sykel kan nås, danner $\\pi$ et korteste-vei-tre.")}</li>
            </ul>
            <Fordyp tittel="Fordyp: bevis for egenskapene (CLRS 22)">
              <p>{rtc("Trekantulikheten og øvre grense følger av at et endelig estimat alltid kommer fra en konkret rute. Konvergens og stirelaksering følger av å bruke øvre grense og Relax på hver kant i en korteste sti, fra $s$ og fremover.")}</p>
              <p>{rtc("Forgjengersubgraf: en forgjengerkant $(u, v)$ med riktige estimater oppfyller $v.d = u.d + w(u, v)$. Følger vi pekerne bakover, går vi til stadig tidligere oppdateringer, og ender i $s$.")}</p>
            </Fordyp>
            <ExamSection ids={["e16d-5"]} />
          </div>
        );
      }
    },
    {
      id: 3, progressId: 4, title: "DAG-Shortest-Paths", C: function T10t4() {
        return (
          <div>
            <Maa kunne="forklare hvordan topologisk rekkefølge gjør at hver kant relakseres én gang, etter at $u.d$ er riktig (J9). Koble algoritmen til dynamisk programmering (J10)." hvorfor="Når rekkefølgen er kjent, trenger vi ingen kø og ingen gjentak. Det er dynamisk programmering der delproblemene er nodene." />
            <TopoFig />
            <div className="rule"><b>Topologisk sortering</b> (forelesning 8): {rtc("alle kanter peker framover i rekkefølgen. Da er alle inn-kanter til en node behandlet før noden selv.")}</div>
            <DpKoblingFig />
            <div className="rule"><b>DP-koblingen (J10):</b> {rtc("for $v \\ne s$ er $\\delta(s, v) = \\min\\{\\delta(s, u) + w(u, v)\\}$ over inn-naboene $u$. Topologisk rekkefølge sørger for at alle $\\delta(s, u)$ er kjent når $v$ behandles.")}</div>
            <SimIntro10 problem="Finn korteste vei fra s når grafen er en DAG (ingen sykler)." input="En DAG med seks noder i topologisk rekkefølge. Kantene c → d (−1) og d → e (−2) er negative. Noden a kan ikke nås fra s." resultat="d = δ(s, v) for alle v, og π-pilene viser veiene. Nodene som ikke kan nås, har d = ∞." />
            <SimDag />
            <div className="warn"><b>Snubletråd:</b> {rtc("relakser ut-kantene fra $u$ først når $u.d$ er riktig, altså etter at alle inn-kantene til $u$ er behandlet. Topologisk rekkefølge sikrer det.")}</div>
            <div className="rule"><b>Negative kanter går bra her:</b> {rtc("hver node behandles én gang, og en DAG har ingen sykler. En negativ kant kan derfor ikke gjøre en ferdig node kortere.")}</div>
            <Resultat>{"$\\Theta(V+E)$ med nabolister (CLRS 4, avsnitt 22.2): topologisk sortering med DFS, og én RELAX per kant. Forutsetning: grafen er en DAG."}</Resultat>
            <Fordyp tittel="Fordyp: korrekthet for DAG-Shortest-Paths (Z4)">
              <ol>
                <li>{rtc("Når $u$ behandles, er $u.d = \\delta(s, u)$, og verdien endres ikke senere.")}</li>
                <li>{rtc("Er $u$ før $s$ i rekkefølgen, kan $u$ ikke nås fra $s$, og $u.d = \\infty$ er riktig.")}</li>
                <li>{rtc("Hvis $u = s$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{rtc("Ellers har en korteste vei til $u$ en siste kant $(x, u)$. Siden $x$ er behandlet før $u$, er $x.d = \\delta(s, x)$, og RELAX gir $u.d \\le \\delta(s, x) + w(x, u) = \\delta(s, u)$.")}</li>
                <li>{rtc("Hver kant RELAX-es én gang, etter at tallet er riktig. Sykler finnes ikke i en DAG, så negative vekter er ikke et problem.")}</li>
              </ol>
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 4, progressId: 3, title: "Bellman-Ford", C: function T10t3() {
        return (
          <div>
            <Maa kunne="forklare Bellman-Ford: initialisering, $|V| - 1$ runder over alle kanter, kontrollrunden og hva FALSE betyr (J8). Kunne begge kjøretidene: med kantliste og med nabolister." hvorfor="Den tåler negative kanter, og den oppdager negative sykler som kan nås fra s. Den gir korrekte avstander når ingen nåbar negativ sykel finnes." />
            <SimIntro10 problem="Finn korteste vei fra s når kantene kan være negative." input="En rettet graf G med vekter, og startnoden s. Eksemplet i CLRS figur 22.4 har tre negative kanter og ingen negativ sykel." resultat="d = δ(s, v) for alle v, eller svaret FALSE hvis en negativ sykel kan nås fra s." />
            <div className="rule"><b>Idé:</b> {rtc("runde $i$ relakserer alle kanter. Etter runde $i$ er alle noder med en korteste sti på høyst $i$ kanter riktige.")}</div>
            <BfRundeFig />
            <SimBellmanFord />
            <div className="rule"><b>Hvorfor $|V| - 1$ runder:</b> {rtc("en korteste enkel sti har høyst $|V| - 1$ kanter, og hver runde gir minst én kant til.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rtc("stopp ikke etter første runde. I eksempelet får $z$ riktig verdi først i runde 4.")}</div>
            <h3>Negativ sykel som kan nås</h3>
            <SimBFNeg />
            <div className="rule"><b>Kontrollrunden:</b> {rtc("hvis en kant fortsatt kan relakseres etter $|V| - 1$ runder, finnes en nåbar negativ sykel. Algoritmen returnerer FALSE.")}</div>
            <Resultat>{"kantliste: $\\Theta(V)$ for initialisering og $|V| - 1$ runder med $|E|$ kanter, altså $\\Theta(VE)$ når $E \\ge 1$. Kontrollrunden koster $O(E)$."}</Resultat>
            <Resultat>{"nabolister: hver runde besøker alle $V$ nodene og deres lister, så $O(V^2 + VE)$ (CLRS 4, avsnitt 22.1). Når $E = \\Omega(V)$, er det $O(VE)$."}</Resultat>
            <ExamSection ids={["e22d-10", "e17d-1e", "e25d-16"]} />
            <Fordyp tittel="Fordyp: korrekthet for Bellman-Ford (Z4)">
              <p><b>{rtc("Lemma.")}</b> {rtc("etter $i$ runder er $v.d = \\delta(s, v)$ for alle $v$ med en korteste vei på høyst $i$ kanter.")}</p>
              <ol>
                <li>{rtc("Grunntilfelle $i = 0$: $s.d = 0 = \\delta(s, s)$.")}</li>
                <li>{rtc("Induksjon: la $s = v_0, \\dots, v_k = v$ være en korteste vei med $k \\le i$ kanter. Etter $i - 1$ runder er $v_{k-1}.d = \\delta(s, v_{k-1})$. I runde $i$ RELAX-es $(v_{k-1}, v_k)$, så $v_k.d \\le \\delta(s, v_k)$.")}</li>
                <li>{rtc("Med $v.d \\ge \\delta(s, v)$ gir dette likhet. En korteste enkel vei har høyst $|V| - 1$ kanter, så alle $d$ er riktige etter $|V| - 1$ runder.")}</li>
              </ol>
              <p><b>{rtc("Negativ sykel.")}</b> {rtc("Anta at en negativ sykel $c = (v_0, \\dots, v_k = v_0)$ kan nås fra $s$, og at kontrollrunden ikke finner noen forbedring. Alle nodene på sykelen har endelige estimater, og $v_i.d \\le v_{i-1}.d + w(v_{i-1}, v_i)$ for alle kanter i $c$. Summen gir $0 \\le \\sum w(c) < 0$, en motsigelse. Altså må kontrollrunden returnere FALSE.")}</p>
              <p>{rtc("Omvendt: uten nåbar negativ sykel finnes ingen kant som kan forbedres, så kontrollrunden returnerer TRUE.")}</p>
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 5, title: "Dijkstras algoritme", C: function T10t5() {
        return (
          <div>
            <Maa kunne="forklare Dijkstra: $S$ og $Q$, Extract-Min, RELAX med Decr-Key (J11). Bruke operasjonene Insert, Extract-Min og Decr-Key i en prioritetskø (Z7). Kjøretiden med binærhaug og Fibonacci-haug." hvorfor="Med ikke-negative kanter trenger vi ikke gå gjennom kantene flere ganger, slik Bellman-Ford gjør. Dijkstra er raskere når kantene er ikke-negative." />
            <SimIntro10 problem="Finn korteste vei fra s når alle kantene er ikke-negative." input="En rettet graf med ikke-negative vekter, og startnoden s. Eksemplet er graf C (CLRS 22.6)." resultat="d = δ(s, v) for alle v, og π-pilene danner korteste-vei-treet." />
            <SimDijkstra />
            <div className="rule"><b>Hvorfor velger Dijkstra neste node?</b> {rtc("$Q$ er en prioritetskø med lavest $d$ først. Ingen node i $Q$ kan få lavere $d$ senere, fordi kantene ikke er negative. Derfor er noden med lavest $d$ riktig nå.")}</div>
            <h3>Negative kanter ødelegger det</h3>
            <p>{rtc("Her er moteksemplet som brukes i hele forelesningen: $s \\to a$ (3), $s \\to b$ (2), $a \\to b$ (−2) og $b \\to c$ (1). Riktig avstand til $c$ er 2, via $a$ og $b$.")}</p>
            <p>{rtc("Dijkstra tar ut $b$ med $d = 2$ før $a$. Så gir $a \\to b$ verdien $3 - 2 = 1$, men $b$ er allerede i $S$. $c$ har fått 3 fra $b$ og blir stående. Det endelige estimatet $c.d = 3$ er feil.")}</p>
            <SimDijkFail />
            <div className="warn"><b>Snubletråd:</b> {rtc("Dijkstra forutsetter ikke-negative kanter. Med en negativ kant kan en node i $S$ få lavere $d$ senere, og da kan svaret bli feil. Bruk Bellman-Ford.")}</div>
            <Resultat>{"$O((V+E)\\lg V)$ med binærhaug og nabolister. Med Fibonacci-haug $O(V\\lg V + E)$, og med en enkel tabell som kø $O(V^2)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne."}</Resultat>
            <ExamSection ids={["e25d-11", "e19n-1", "e22d-1", "e23a-4", "e17a-7", "e26a-8"]} />
            <Fordyp tittel="Fordyp: korrekthet for Dijkstra (Z4)">
              <p><b>{rtc("Invariant.")}</b> {rtc("hver node $v$ i $S$ har $v.d = \\delta(s, v)$.")}</p>
              <ol>
                <li>{rtc("Start: $S = \\emptyset$, og invarianten holder.")}</li>
                <li>{rtc("Anta at $u$ er den første noden som legges i $S$ med $u.d > \\delta(s, u)$.")}</li>
                <li>{rtc("Ta en korteste vei fra $s$ til $u$. Den forlater $S$ i en kant $(x, y)$. Da er $x.d = \\delta(s, x)$, og etter RELAX er $y.d = \\delta(s, y)$.")}</li>
                <li>{rtc("Kantene er ikke-negative, så $\\delta(s, y) \\le \\delta(s, u)$. Altså er $y.d \\le \\delta(s, u) < u.d$.")}</li>
                <li>{rtc("Men $y$ er i $Q$ og har mindre $d$ enn $u$. Det strider mot at Extract-Min tok $u$.")}</li>
              </ol>
              <p>{rtc("Steg 4 bruker at kantene er ikke-negative. Med negative kanter svikter argumentet.")}</p>
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 6, title: "Sammenligning", C: function T10t6() {
        return (
          <div>
            <Maa kunne="velge riktig algoritme ut fra forutsetningene: negative kanter, sykler og krav (J9, J11). Skille BFS, Dijkstra og Prim, og minimalt spenntre fra korteste-vei-tre (Z5)." hvorfor="På eksamen velges ofte feil algoritme, eller to algoritmer blandes sammen fordi pseudokodene ligner." />
            <h3>Hvilken algoritme?</h3>
            <DecisionFig />
            <h3>Forutsetninger og kjøretider</h3>
            <table className="tab" style={{ whiteSpace: "normal" }}>
              <thead><tr><th>Algoritme</th><th>Forutsetning</th><th>Negative kanter</th><th>Negative sykler</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>DAG-Shortest-Paths</b></td><td>Grafen er en DAG</td><td>Ja</td><td>Finnes ikke</td><td>{rtc("$\\Theta(V + E)$ med nabolister")}</td></tr>
                <tr><td><b>Bellman-Ford</b></td><td>Rettet, vektet graf</td><td>Ja</td><td>Oppdager nåbare, gir FALSE</td><td>{rtc("$\\Theta(VE)$ med kantliste. $O(V^2+VE)$ med nabolister")}</td></tr>
                <tr><td><b>Dijkstra</b></td><td>Ikke-negative kanter</td><td>Nei</td><td>Håndteres ikke</td><td>{rtc("$O((V+E)\\lg V)$ med binærhaug. $O(V\\lg V+E)$ med Fibonacci-haug")}</td></tr>
                <tr><td><b>BFS</b></td><td>Uvektet graf, eller alle kanter like</td><td>—</td><td>—</td><td>{rtc("$\\Theta(V + E)$")}</td></tr>
              </tbody>
            </table>
            <h3>BFS og Dijkstra (J11)</h3>
            <p>{rtc("BFS er Dijkstra med like kantvekter og en FIFO-kø i stedet for en prioritetskø.")}</p>
            <BfsDjFig />
            <h3>Prim og Dijkstra</h3>
            <p>{rtc("Pseudokoden ligner, men verdiene er ulike: $\\text{key}(v)$ er én kant inn til treet, og $d(v)$ er hele veien fra $s$.")}</p>
            <PrimDijkstraGrafFig />
            <h3>Minimalt spenntre og korteste-vei-tre</h3>
            <MstSpFig />
            <ExamSection ids={["e20a-4", "e17d-1f", "e19n-6", "e21a-2"]} />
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
      id: 8, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, forutsetninger, kjøretider, vanlige feil og eksamensoppgaver.", C: function T10t8() {
        const Kort = ({ children }) => <div style={{ border: "2px solid var(--line)", borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort><b>RELAX</b><div className="small">{rtc("hvis $u.d + w(u, v) < v.d$: oppdater $v.d$ og $v.\\pi$.")}</div></Kort>
              <Kort><b>Negativ sykel</b><div className="small">{rtc("nåbar fra $s$: avstanden blir −∞. Bellman-Ford returnerer FALSE.")}</div></Kort>
              <Kort><b>Trekantulikhet</b><div className="small">{rtc("$\\delta(s, v) \\le \\delta(s, u) + w(u, v)$.")}</div></Kort>
              <Kort><b>Korteste-vei-tre</b><div className="small">{rtc("pilene $v.\\pi$ danner treet av korteste veier fra $s$.")}</div></Kort>
            </div>
            <h3>Algoritmer: forutsetninger og kjøretider</h3>
            <table className="tab" style={{ whiteSpace: "normal" }}>
              <thead><tr><th>Algoritme</th><th>Forutsetning</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>DAG-SP</b></td><td>Grafen er en DAG</td><td>{rtc("$\\Theta(V+E)$")}</td></tr>
                <tr><td><b>Bellman-Ford</b></td><td>Ingen nåbar negativ sykel gir riktig avstand</td><td>{rtc("$\\Theta(VE)$ med kantliste. $O(V^2+VE)$ med nabolister")}</td></tr>
                <tr><td><b>Dijkstra</b></td><td>Ikke-negative kanter</td><td>{rtc("$O((V+E)\\lg V)$ med binærhaug. $O(V\\lg V+E)$ med Fibonacci-haug")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Hva skal jeg velge?</b> {rtc("DAG-SP for en DAG. Dijkstra for ikke-negative kanter. Bellman-Ford for negative kanter, eller når du skal finne negative sykler.")}</div>
            <h3>Vanlige eksamensfeller</h3>
            <ul className="plain">
              <li><b>Dijkstra med negative kanter:</b> {rtc("bruk moteksemplet i tema 5. Der gir Dijkstra $c.d = 3$, men riktig verdi er 2.")}</li>
              <li><b>Negativ sykel som ikke kan nås fra $s$:</b> {rtc("påvirker ikke svaret, og Bellman-Ford returnerer TRUE.")}</li>
              <li><b>Bellman-Ford uten kontrollrunde:</b> {rtc("du svarer ikke på om det finnes negative sykler.")}</li>
              <li><b>Tidlig stopp i Bellman-Ford:</b> {rtc("en variant kan stoppe etter en hel runde uten endringer. Standardkoden kjører alle $|V| - 1$ runder.")}</li>
              <li><b>Forveksle $v.d$ og $v.\\pi$:</b> {rtc("$d$ er avstanden, $\\pi$ er forelderen.")}</li>
              <li><b>BFS på vektede grafer, og glemt topologisk sortering:</b> {rtc("BFS løser bare uvektede grafer, og DAG-SP må ha nodene i topologisk rekkefølge.")}</li>
            </ul>
            <h3>Relevante eksamensoppgaver</h3>
            <ul className="plain">
              <li>{rtc("Des. 2022, oppg. 10 og 1: Bellman-Ford med tidlig stopp, og Dijkstra med binærhaug (tema 4 og 5).")}</li>
              <li>{rtc("Des. 2025, oppg. 11 og 16: Dijkstra med negative kanter, og første runde av Bellman-Ford (tema 4 og 5).")}</li>
              <li>{rtc("Aug. 2026, oppg. 8: verdier for $c.d$ under Dijkstra (tema 5).")}</li>
              <li>{rtc("Nov. 2019, oppg. 1 og 6: negative kanter i Dijkstra, og algoritmer for korteste vei fra én til alle (tema 5 og 6).")}</li>
              <li>{rtc("Aug. 2021, oppg. 2: krav til Dijkstra, Bellman-Ford og DAG-SP (tema 6).")}</li>
              <li>{rtc("Des. 2017, oppg. 1e og 1f: hva Bellman-Ford svarer FALSE på, og hva $v.\\pi$ er (tema 4 og 6).")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_10 = LECTURE10;
