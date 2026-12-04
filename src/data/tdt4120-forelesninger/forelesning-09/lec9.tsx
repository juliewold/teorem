// @ts-nocheck
// ---------- Forelesning 9: Minimale spenntrær ----------
// Pensum: Kap. 19 (Innledning, 19.1 og 19.3) og kap. 21 (Minimum spanning trees). Læringsmål I1–I6 og Z1–Z10.
// Rekkefølgen: først problemet (spenntre og minimalt spenntre), så snitt og trygge kanter (Generic-MST), så disjunkte mengder
// som verktøy for Kruskal, så Kruskal og Prim, sammenligningen, øving 9 og eksamensrepetisjonen.
// Pseudokodene er lysarkenes (forelesn09_kort). Definisjonene og argumentene følger CLRS 19.1, 19.3, 21.1 og 21.2.
import * as React from "react";
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { Mac5 } from "../forelesning-05/lec5-mac";
import { VCODE9, WIN9 } from "./lec9-farger";
import { SimDisjoint, DSKomprimering, SimGeneric, SimKruskal, SimPrim, SpenntreFig, KortVsMinFig, SammenlignFig } from "./lec9-sim";
import { SimConnComp } from "./lec9-conncomp-sim";
import { SimIntro } from "./lec9-felles";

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

// Statisk pseudokode i Mac-kodevinduet, samme som i simuleringene. Linjer som starter med «§» er overskrifter uten linjenummer.
function MacStatisk({ tittel, linjer }) {
  let nr = 0;
  const lines = linjer.map(t => (t.startsWith("§") ? { hdr: true, t: t.slice(1) } : (nr++, { n: String(nr), ln: nr, t })));
  return (
    <div style={{ maxWidth: 560, margin: "8px 0" }}>
      <Mac5 lines={lines} active={[]} next={[]} title={tittel} varColors={VCODE9} winVars={WIN9} codeFont={15} />
    </div>
  );
}

const GENERIC = ["§Generic-MST(G, w)", "A = ∅", "while A does not form a spanning tree", "  find an edge (u, v) that is safe for A", "  A = A ∪ {(u, v)}", "return A"];

export const LECTURE9 = {
  no: "9", title: "Minimale spenntrær (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Spenntre og minimalt spenntre", C: function T9t1() {
        return (
          <div>
            <Maa kunne="forklare spenntre, minimalt spenntre, og forskjellen mellom et minimalt spenntre og et korteste-vei-tre (I2)." hvorfor="Alle algoritmene i forelesningen leter etter et minimalt spenntre. Det er problemet vi skal løse, før vi ser på hvordan." />
            <SimIntro problem="Koble sammen alle nodene med minst mulig total vekt, for eksempel kabler, veier eller ledninger." input="En sammenhengende, urettet graf G med en vekt på hver kant. Eksempelet er grafen A–E med 5 noder og 7 kanter." resultat="Et spenntre: kanter som kobler alle nodene uten sykler. Det minimale er det med lavest total vekt." />
            <div className="rule"><b>Spenntre:</b> {rt("alle nodene, sammenhengende, uten sykler. Et spenntre på $|V|$ noder har alltid $|V| - 1$ kanter.")}</div>
            <div className="rule"><b>Minimalt spenntre:</b> {rt("spenntreet $T$ med lavest total vekt $w(T) = \\sum w(u, v)$. Vekten er summen av alle kantene i treet, ikke vekten på én kant.")}</div>
            <SpenntreFig />
            <div className="rule">{rt("Et minimalt spenntre er ikke alltid unikt. Har alle kantene ulik vekt, finnes det ett. Er vektene like, kan det finnes flere.")}</div>
            <h3>Total vekt og avstand er ikke det samme</h3>
            <div className="rule">{rt("Et spenntre har en total vekt: summen av alle kantene i treet. Avstanden mellom to noder er summen langs én sti mellom dem. Korteste-vei-treet fra A minimerer avstanden fra A til hver node. Det minimale spenntreet minimerer den totale vekten. De kan være ulike trær.")}</div>
            <table className="tab">
              <thead><tr><th></th><th>Korteste-vei-tre fra A</th><th>Minimalt spenntre</th></tr></thead>
              <tbody>
                <tr><td><b>Hva er minimalt?</b></td><td>avstanden fra A til hver node</td><td>den totale vekten, alle kantene summert</td></tr>
                <tr><td><b>Total vekt av treet</b></td><td>{rt("$2 + 3 + 5 + 8 = 18$")}</td><td>{rt("$2 + 3 + 4 + 7 = 16$")}</td></tr>
                <tr><td><b>Avstand fra A til E</b></td><td>{rt("$2 + 3 + 8 = 13$ (A → B → C → E)")}</td><td>{rt("$2 + 3 + 4 + 7 = 16$ (A → B → C → D → E)")}</td></tr>
              </tbody>
            </table>
            <KortVsMinFig />
            <div className="warn"><b>Snubletråd:</b> {rt("Ikke bland sammen total vekt og avstand. 16 er total vekt av det minimale treet. Avstanden fra A til E i samme tre er også 16, fordi treet er en kjede fra A til E. Det gjelder ikke generelt. I korteste-vei-treet er avstanden 13, og total vekt er 18.")}</div>
            <Fordyp tittel="Hvorfor har et spenntre alltid |V| − 1 kanter?">
              <div className="rule">{rt("Et tre med $k$ noder har $k - 1$ kanter. Et spenntre er et tre over alle $|V|$ nodene, så det har $|V| - 1$ kanter. Vi velger altså hvilke kanter som er med, ikke hvor mange.")}</div>
            </Fordyp>
          </div>
        );
      }
    },
    {
      id: 2, title: "Snitt, lette kanter og trygge kanter", C: function T9t2() {
        return (
          <div>
            <Maa kunne="definere snitt, lett kant, at et snitt respekterer A, og trygg kant. Bruke dette i Generic-MST til å finne en trygg kant (I3, I4)." hvorfor="Kruskal og Prim er begge Generic-MST: hvert steg legger til en trygg kant. Det er grunnen til at de er korrekte." />
            <SimIntro problem="Bygge et minimalt spenntre én kant om gangen, uten å angre noe som er valgt." input="Den samme grafen A–E. A er kantene vi har valgt så langt, og starter tom." resultat="A er et minimalt spenntre når den har |V| − 1 kanter. Hver kant som legges til, er trygg." />
            <div className="rule"><b>Snitt:</b> {rt("en deling av nodene i $S$ og $V - S$. En kant krysser snittet hvis endene er på hver sin side.")}</div>
            <div className="rule"><b>Lett kant:</b> {rt("den letteste kanten som krysser snittet.")}</div>
            <div className="rule"><b>Snittet respekterer [[vA:$A$]]:</b> {rt("ingen kant i [[vA:$A$]] krysser snittet.")}</div>
            <div className="rule"><b>Trygg kant:</b> {rt("en kant som kan legges til slik at [[vA:$A$]] fortsatt er del av et minimalt spenntre. En lett kant over et snitt som respekterer [[vA:$A$]] er trygg.")}</div>
            <h3>Generic-MST</h3>
            <div className="rule">{rt("Generic-MST er ikke en konkret algoritme. Den sier at vi skal finne en trygg kant og legge den til, til [[vA:$A$]] er et spenntre.")}</div>
            <MacStatisk tittel="Generic-MST(G, w)" linjer={GENERIC} />
            <SimGeneric />
            <div className="warn"><b>Snubletråd:</b> {rt("kanten må være lett over et snitt som respekterer [[vA:$A$]]. Å være lettest i hele grafen er ikke nok.")}</div>
            <Fordyp tittel="Hvorfor er en lett kant over et respektert snitt trygg?">
              <div className="rule">{rt("Anta at [[vA:$A$]] er en del av et minimalt spenntre $T$, og at $(u, v)$ er en lett kant over et snitt som respekterer [[vA:$A$]]. Hvis $(u, v) \\notin T$, danner den en sykel med stien fra $u$ til $v$ i $T$. Stien krysser snittet i en kant $(x, y)$ som ikke er i $A$. Fjern den kanten fra sykelen. Treet er fortsatt et spenntre, og vekten blir ikke større, fordi $(u, v)$ er lettest. Dermed er $A \\cup \\{(u, v)\\}$ en del av et minimalt spenntre.")}</div>
            </Fordyp>
            <ExamSection ids={["e24d-12", "e21d-3", "e19n-5"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Disjunkte mengder", C: function T9t3() {
        return (
          <div>
            <Maa kunne="Make-Set, Find-Set og Union i skog-implementasjonen. Forklare hvorfor Find-Set(u) ≠ Find-Set(v) betyr at kanten (u, v) ikke lager en sykel, og hva rang og stikomprimering gjør (I1)." hvorfor="Kruskal må raskt vite om to noder allerede er koblet sammen. Det er det disjunkte mengder gjør." />
            <SimIntro problem="Holde styr på hvilke noder som allerede er koblet sammen, uten å lete gjennom hele treet hver gang." input="Noder uten kanter. Operasjonene er Make-Set(x), Union(x, y) og Find-Set(x)." resultat="Find-Set(x) gir roten til treet der x ligger. Noder med samme rot er i samme mengde." />
            <div className="rule">{rt("Hver mengde er et tre, og roten er representanten. Hvert element lagrer en forelderpeker og et rangfelt. Pekerne går oppover, og roten peker på seg selv. Link sammenligner rangene til to ulike røtter.")}</div>
            <table className="tab">
              <thead><tr><th>Operasjon</th><th>Gjør</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>MAKE-SET(x)</b></td><td>ny mengde {"{x}"}, med x som rot</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>FIND-SET(x)</b></td><td>roten til treet der x ligger</td><td>{rt("$O(\\alpha(n))$ amortisert")}</td></tr>
                <tr><td><b>UNION(x, y)</b></td><td>setter sammen de to trærne til x og y</td><td>{rt("$O(\\alpha(n))$ amortisert")}</td></tr>
              </tbody>
            </table>
            <SimDisjoint />
            <h3>Rang: hvilket tre som havner under hvilket</h3>
            <div className="rule">{rt("Rangen er en øvre grense for høyden til noden. Ved union henger treet med lavest rang under roten til treet med høyest rang. Er rangene like, øker rangen til den nye roten med 1.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("rang er ikke høyde. Find-Set endrer pekerne, men ikke rangene.")}</div>
            <h3>Stikomprimering: hopp direkte til roten</h3>
            <div className="rule">{rt("Find-Set går oppover til roten, og peker alle nodene på stien direkte til roten. Neste Find-Set på en av dem er da kort.")}</div>
            <DSKomprimering />
            <h3>Connected-Components: finn komponentene</h3>
            <div className="rule">{rt("Connected-Components gjør hver node til en egen mengde. Så unionerer den to mengder for hver kant som binder sammen to ulike mengder. Når den er ferdig, er hver mengde en komponent i grafen.")}</div>
            <SimConnComp />
            <div className="warn"><b>Snubletråd:</b> {rt("Underveis svarer Same-Component for kantene som er behandlet. Etter siste kant svarer den for hele grafen.")}</div>
            <Fordyp tittel="Kjøretid og hvorfor skogen er rask">
              <div className="rule">{rt("Med union etter rang og stikomprimering er hver operasjon amortisert $O(\\alpha(n))$. $\\alpha$ vokser så sakte at den er under 5 for alle praktiske $n$ (lysarkene: $\\alpha(n) \\le 4$ for $n \\le 16\\,512$).")}</div>
            </Fordyp>
            <ExamSection ids={["e25d-7", "e23d-5"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Kruskal", C: function T9t4() {
        return (
          <div>
            <Maa kunne="utføre MST-Kruskal for hånd: sortere kantene, sjekke Find-Set(u) ≠ Find-Set(v), og slå sammen. Kjøretiden O(E lg E) = O(E lg V) (I5)." hvorfor="Hver kant må sjekkes, og det er her skogen fra tema 3 brukes. Kruskal er den enkleste algoritmen når alle kantene er gitt." />
            <SimIntro problem="Finne et minimalt spenntre ved å ta den letteste kanten som ikke lager en sykel, til vi har et tre." input="Den sammenhengende, urettede grafen A–E med vekter. Kantene sorteres først." resultat="Kantene i A, som er et minimalt spenntre med vekt 16." />
            <div className="rule"><b>Idé:</b> {rt("gå gjennom kantene fra den letteste. Ta kanten hvis den binder sammen to ulike trær. Hopp over den hvis den lager en sykel.")}</div>
            <SimKruskal />
            <Fordyp tittel="Kjøretid for MST-Kruskal">
              <div className="rule">{rt("Med sammenligningssortering i $O(E\\lg E)$ koster hele algoritmen $O(V+E\\lg E+E\\alpha(V))$. I en sammenhengende, enkel graf gir $V-1\\le E=O(V^2)$ grensen $O(E\\lg V)$.")}</div>
              <RuntimeDerivation title="MST-Kruskal" code={[["1", "A = ∅"], ["2–3", "for each v: Make-Set(v)"], ["4–5", "sorter kantene"], ["6", "for each edge (u, v)"], ["7", "if Find-Set(u) ≠ Find-Set(v)"], ["8–9", "A = A ∪ {(u, v)}, Union(u, v)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2–3": "purple", "4–5": "teal", "6": "orange", "7": "pink", "8–9": "green" }} rows={[{ line: "1", code: "A = ∅", counts: ["1"], why: "kjøres én gang" }, { line: "2–3", code: "Make-Set(v)", counts: ["$|V|$"], why: "én gang per node" }, { line: "4–5", code: "sorter", counts: ["$O(E \\lg E)$"], why: "det dyreste steget" }, { line: "6", code: "for each edge", counts: ["$|E|$"], why: "én runde per kant" }, { line: "7", code: "Find-Set(u) ≠ Find-Set(v)", counts: ["$2|E|$"], why: "to Find-Set per kant" }, { line: "8–9", code: "legg til og slå sammen", counts: ["$|V| - 1$"], why: "A får $|V| - 1$ kanter" }]} sums={["[[purple:$|V|$]] + [[teal:$O(E \\lg E)$]] + [[pink:$O(E \\cdot \\alpha(V))$]] = $O(E \\lg E)$"]} result={"$O(E \\lg E) = O(E \\lg V)$."} />
            </Fordyp>
            <Fordyp tittel="Hvorfor er Kruskal korrekt?">
              <div className="rule">{rt("La $(u, v)$ være kanten som legges til, og la $S$ være treet som inneholder $u$. Da er $S$ en komponent av [[vA:$A$]], og snittet $(S, V - S)$ respekterer [[vA:$A$]]. Anta at en lettere kant $(x, y)$ krysser snittet. Den ble behandlet før $(u, v)$. Ble den lagt til, er den i [[vA:$A$]], og da kan den ikke krysse snittet. Ble den hoppet over, lå $x$ og $y$ i samme tre, og da kan den ikke krysse snittet heller. Motsigelse: $(u, v)$ er en lett kant over snittet, altså trygg.")}</div>
            </Fordyp>
            <ExamSection lecture="9" ids={["e16d-14", "e19a-6", "e24d-5"]} title="Oppgaver som bruker Kruskal" />
          </div>
        );
      }
    },
    {
      id: 5, title: "Prim", C: function T9t5() {
        return (
          <div>
            <Maa kunne="utføre MST-Prim: key, π, køen Q og Extract-Min. Kjøretiden O(E lg V) med binærhaug, og O(E + V lg V) med Fibonacci-haug (I6)." hvorfor="Oppgaver som gir en startnode, løses med Prim. Prim og Kruskal har samme kjøretid med binærhaug, men de bygger treet på ulik måte." />
            <SimIntro problem="Finne et minimalt spenntre ved å la ett tre vokse fra startnoden r." input="Den sammenhengende, urettede grafen med vekter og startnoden r = A." resultat="π for hver node. Kantene (π(v), v) er treet, med vekt 16." />
            <div className="rule"><b>Idé:</b> {rt("ett tre vokser fra startnoden. Hver gang tar vi ut noden i køen som er nærmest treet, og legger til kanten fra treet til den noden.")}</div>
            <SimPrim />
            <div className="rule"><b>Tre tall som ikke må forveksles:</b> {rt("[[vm:$w(u, v)$]] er vekten på én kant. [[vkey:$v.\\mathit{key}$]] er den letteste kanten fra treet til $v$. Totalvekten er summen av alle kantene i treet.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("Prim beregner ikke korteste vei fra startnoden. Den velger den letteste kanten ut fra treet.")}</div>
            <Fordyp tittel="Kjøretid for MST-Prim med binær haug">
              <RuntimeDerivation title="MST-Prim med binær haug" code={[["1–4", "key = ∞, π = NIL, r.key = 0"], ["5–7", "Q = ∅, og Insert(Q, u) for alle u"], ["8", "while Q ≠ ∅"], ["9", "u = Extract-Min(Q)"], ["10", "for each v ∈ G.Adj[u]"], ["11", "if v ∈ Q and w(u, v) < v.key"], ["12–14", "v.π = u, v.key = w(u, v), Decr-Key"]]} cols={["Antall ganger"]} lineColors={{ "1–4": "blue", "5–7": "teal", "8": "orange", "9": "pink", "10": "green", "11": "amber", "12–14": "sky" }} rows={[{ line: "1–4", code: "init", counts: ["$|V|$"], why: "én gang per node" }, { line: "5–7", code: "Insert(Q, u)", counts: ["$|V|$"], why: "hver innsetting koster høyst $O(\\lg V)$" }, { line: "8", code: "while Q ≠ ∅", counts: ["$|V| + 1$"], why: "én test per uttak" }, { line: "9", code: "Extract-Min(Q)", counts: ["$|V|$"], why: "hver koster høyst $O(\\lg V)$" }, { line: "10–11", code: "naboløkken", counts: ["$\\Theta(E)$"], why: "summen av gradtallene er $\\Theta(E)$" }, { line: "12–14", code: "Decr-Key", counts: ["$O(E)$"], why: "høyst én nedjustering per kant, hver i $O(\\lg V)$" }]} sums={["[[pink:$O(V \\lg V)$]] + [[green:$\\Theta(E)$]] + [[sky:$O(E \\lg V)$]] = $O(E \\lg V)$"]} result={"$O(E \\lg V)$ med binærhaug. Med Fibonacci-haug: $O(E + V \\lg V)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne."} />
            </Fordyp>
            <Fordyp tittel="Hvorfor er Prim korrekt?">
              <div className="rule">{rt("La $S$ være treet, og $u$ noden som tas ut. Kanten $(\\pi(u), u)$ krysser snittet $(S, V - S)$. Den er en lett kant over snittet: en lettere kant $(x, y)$ med $x \\in S$ og $y \\notin S$ ville gitt $y$ en lavere key enn $key(u)$, og $y$ ville blitt tatt ut før $u$. Snittet respekterer [[vA:$A$]], siden [[vA:$A$]] ikke har kanter over $S$. Dermed er $(\\pi(u), u)$ trygg.")}</div>
            </Fordyp>
            <div className="rule">{rt("Med nabomatrise og lineært valg av neste node tar Prim $\\Theta(V^2)$: hver av $V$ runder skanner nøklene og én matriserad.")}</div>
            <Fordyp tittel="Fibonacci-haug gir O(E + V lg V) (pensum I6)">
              <div className="rule">{rt("Med en Fibonacci-haug blir Decr-Key amortisert $O(1)$, og Extract-Min amortisert $O(\\lg V)$. Summen blir $V \\cdot O(\\lg V) + E \\cdot O(1) = O(E + V \\lg V)$. Mekanikken i Fibonacci-hauger trenger du ikke kunne.")}</div>
            </Fordyp>
            <ExamSection ids={["e26a-16", "e17a-6", "e22a-4"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Kruskal og Prim sammenlignet", C: function T9t6() {
        return (
          <div>
            <Maa kunne="forklare forskjellen i grådige valg, datastruktur og kjøretid for Prim og Kruskal på samme graf (I5, I6)." hvorfor="Eksamensoppgaver spør ofte hvilken algoritme som passer, og hva den bruker." />
            <SammenlignFig />
            <div className="rule"><b>Intuitivt:</b> {rt("Kruskal tar kanter fra hele grafen, og bygger mange små trær som slås sammen. Prim bygger ett tre som vokser fra startnoden, og tar alltid den letteste kanten ut fra treet.")}</div>
            <table className="tab">
              <thead><tr><th></th><th>MST-Kruskal</th><th>MST-Prim</th></tr></thead>
              <tbody>
                <tr><td><b>Grådig valg</b></td><td>letteste kant i hele grafen som ikke lager sykel</td><td>letteste kant ut fra treet</td></tr>
                <tr><td><b>Starter med</b></td><td>alle kantene, sortert</td><td>én startnode</td></tr>
                <tr><td><b>Datastruktur</b></td><td>disjunkte mengder (skog)</td><td>prioritetskø (binær haug)</td></tr>
                <tr><td><b>Kjøretid</b></td><td>{rt("$O(E \\lg V)$")}</td><td>{rt("$O(E \\lg V)$ med binær haug")}</td></tr>
                <tr><td><b>Passer best</b></td><td>kanter gitt som en liste</td><td>oppgaver der en startnode er gitt</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> Kruskal gir en minimal spennskog. Prims tre fra startnoden dekker bare dens komponent. I pseudokoden som tømmer hele køen, starter et uttak med uendelig nøkkel og NIL-forelder et nytt tre.</div>
            <ExamSection ids={["e24a-2", "e23d-10"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 9", C: function T9t7() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("disjunkte mengder, minimale spenntrær, Generic-MST, Kruskal, Prim og en splitt-og-hersk-variant av MST. Kortene følger løsningsforslaget lf-09.")}</div>
            <div className="warn"><b>Ikke med her:</b> {rt("refleksjonen (oppgave 1) og kodeoppgavene (9, 10, 14, 15, 20). De løses i kode og gir ingen kort. Oppgave 13 og 19 er tekstsvar uten flervalg, og er ikke med som kort.")}</div>
            <ExamSection ids={["o9-2", "o9-3", "o9-4", "o9-5", "o9-6", "o9-7", "o9-8", "o9-11", "o9-12", "o9-16", "o9-18"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", C: function T9t8() {
        return (
          <div>
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>Spenntre</b></td><td>{rt("alle nodene, koblet sammen uten sykler. Har alltid $|V| - 1$ kanter.")}</td></tr>
                <tr><td><b>Snitt</b></td><td>{rt("deling av nodene i $S$ og $V - S$. En kant krysser snittet hvis endene er på hver sin side.")}</td></tr>
                <tr><td><b>Lett kant</b></td><td>den letteste kanten som krysser et snitt</td></tr>
                <tr><td><b>Trygg kant</b></td><td>{rt("kant som kan legges til uten å hindre at [[vA:$A$]] kan utvides til et minimalt spenntre.")}</td></tr>
                <tr><td><b>Rot</b></td><td>noden som peker på seg selv i skogen, og som Find-Set gir</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Kruskal:</b> {rt("sorter kantene. Gå gjennom dem fra letteste. Ta kanten hvis endene er i ulike trær, og slå sammen. Stopp når det er $|V| - 1$ kanter.")}</li>
              <li><b>Prim:</b> {rt("start i r, med key 0. Ta ut noden med lavest key fra Q. Oppdater naboene som fortsatt er i Q. Når v tas ut og har en forelder, legges kanten (π(v), v) til treet.")}</li>
            </ul>
            <p>{rt("På en sammenhengende, enkel graf tar Kruskal $O(E\\lg V)$ med sammenligningssortering. Prim tar $O(E\\lg V)$ med binærhaug og nabolister, $O(E+V\\lg V)$ med Fibonacci-haug og nabolister, eller $\\Theta(V^2)$ med nabomatrise og lineært valg.")}</p>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Lett er ikke alltid trygg:</b> {rt("snittet må respektere [[vA:$A$]].")}</li>
              <li><b>Prim på usammenhengende graf:</b> Kruskal gir en skog. Prims tre fra startnoden dekker dens komponent. Med full kø starter et uttak med uendelig nøkkel et nytt tre.</li>
              <li><b>Rang er ikke høyde:</b> rang er bare en øvre grense for høyden.</li>
              <li><b>Maksimalt tre:</b> bytt fortegn på vektene, eller sorter synkende.</li>
              <li><b>Nøkkel er ikke total vekt:</b> key(v) er én kant, og total vekt er summen av alle kantene i treet.</li>
              <li><b>Korteste vei er ikke minimalt spenntre:</b> avstand fra A og total vekt måles ulikt.</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_9 = LECTURE9;
