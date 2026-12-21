// @ts-nocheck
// ---------- Forelesning 9: Minimale spenntrær ----------
// Pensum: Kap. 19 (Innledning, 19.1 og 19.3) og kap. 21. Læringsmål I1–I6 og Z1–Z10.
// Rekkefølgen: først problemet (spenntre og minimalt spenntre), så snitt og trygge kanter (Generic-MST), så disjunkte mengder
// som verktøy for Kruskal, så Kruskal og Prim, sammenligningen, øving 9 og eksamensrepetisjonen.
// Pseudokodene og kjøretidsargumentene følger lysarkene for forelesning 9. Definisjonene og argumentene følger CLRS 19.1, 19.3, 21.1 og 21.2.
import * as React from "react";
import { rt } from "../shared/felles-komponenter";
import { ExamSection } from "../shared/felles-eksamen";
import { SimDisjoint, DSKomprimering, SimGeneric, SimKruskal, SimPrim, SpenntreFig, KortVsMinFig, SammenlignFig, BytteFig } from "./lec9-sim";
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

export const LECTURE9 = {
  no: "9", title: "Minimale spenntrær (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Spenntre og minimalt spenntre", C: function T9t1() {
        return (
          <div>
            <Maa kunne="forklare spenntre, minimalt spenntre og forskjellen mellom et minimalt spenntre og et korteste-vei-tre (I2)." hvorfor="Alle algoritmene i forelesningen leter etter et minimalt spenntre." />
            <SimIntro problem="Koble sammen alle nodene med minst mulig total vekt, for eksempel kabler, veier eller ledninger." input="En sammenhengende, urettet graf G med en vekt på hver kant. Eksempelet er grafen A–E med 5 noder og 7 kanter." resultat="Et minimalt spenntre: kanter som kobler alle nodene uten sykler, med lavest total vekt." />
            <div className="rule">
              <b>Definisjoner</b>
              <ul className="plain">
                <li><b>Spenngraf:</b> {rt("en delgraf med alle nodene i $G$.")}</li>
                <li><b>Spennskog:</b> {rt("en asyklisk spenngraf, altså en skog.")}</li>
                <li><b>Spenntre:</b> {rt("en sammenhengende spennskog. Et spenntre over $|V|$ noder har $|V| - 1$ kanter.")}</li>
                <li><b>Minimalt spenntre:</b> {rt("spenntreet $T$ med lavest $w(T) = \\sum_{(u, v) \\in T} w(u, v)$. Vekten er summen av alle kantene i treet.")}</li>
              </ul>
            </div>
            <SpenntreFig />
            <div className="rule">{rt("Med unike vekter finnes det ett minimalt spenntre. Er vektene like, kan det finnes flere.")}</div>
            <h3>Minimalt spenntre er ikke korteste vei</h3>
            <KortVsMinFig />
            <table className="tab">
              <thead><tr><th></th><th>Korteste-vei-tre fra A</th><th>Minimalt spenntre</th></tr></thead>
              <tbody>
                <tr><td><b>Minimerer</b></td><td>avstanden fra A til hver node</td><td>den totale vekten av kantene</td></tr>
                <tr><td><b>Total vekt</b></td><td>{rt("$2 + 3 + 5 + 8 = 18$")}</td><td>{rt("$2 + 3 + 4 + 7 = 16$")}</td></tr>
                <tr><td><b>Avstand fra A til E</b></td><td>{rt("$2 + 3 + 8 = 13$")}</td><td>{rt("$2 + 3 + 4 + 7 = 16$")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> {rt("Total vekt og avstand er ulike mål. Avstanden fra A til E er 16 i det minimale treet bare fordi treet er en kjede fra A til E.")}</div>
            <div className="rule"><b>Z-mål:</b> {rt("Input er den vektede grafen og output er kantene i et spenntre med lavest total vekt (Z9, Z10).")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "Snitt, lette kanter og trygge kanter", C: function T9t2() {
        return (
          <div>
            <Maa kunne="definere snitt, lett kant, trygg kant og når et snitt respekterer A. Bruke dette i Generic-MST til å finne en trygg kant (I3, I4)." hvorfor="Kruskal og Prim er begge Generic-MST: hvert steg legger til en trygg kant, og det er grunnen til at de er korrekte." />
            <SimIntro problem="Bygge et minimalt spenntre én kant om gangen, uten å angre noe som er valgt." input="Den samme grafen A–E. A er kantene vi har valgt så langt, og starter tom." resultat="A er et minimalt spenntre når den har |V| − 1 kanter. Hver kant som legges til, er trygg." />
            <div className="rule"><b>Snitt:</b> {rt("en deling av nodene i $S$ og $V - S$. En kant krysser snittet hvis endene er på hver sin side.")}</div>
            <div className="rule"><b>{rt("Respekterer [[vA:$A$]]:")}</b> {rt("ingen kant i [[vA:$A$]] krysser snittet.")}</div>
            <div className="rule"><b>Lett kant:</b> {rt("kanten med lavest vekt blant kantene som krysser snittet.")}</div>
            <div className="rule"><b>Trygg kant:</b> {rt("en kant som kan legges til [[vA:$A$]], slik at [[vA:$A$]] fortsatt er del av et minimalt spenntre.")}</div>
            <div className="rule">{rt("Teorem: er [[vA:$A$]] del av et minimalt spenntre, og snittet respekterer [[vA:$A$]], er en lett kant over snittet trygg.")}</div>
            <h3>Generic-MST</h3>
            <div className="rule">{rt("Generic-MST er ikke en konkret algoritme. Den finner en trygg kant og legger den til, til [[vA:$A$]] er et spenntre.")}</div>
            <SimGeneric />
            <div className="warn"><b>Snubletråd:</b> {rt("En lett kant er ikke trygg før snittet respekterer [[vA:$A$]]. Snittet kan ikke krysse noen kant du allerede har valgt.")}</div>
            <h3>Hvorfor er den lette kanten trygg? Bytteargumentet</h3>
            <div className="rule">{rt("Anta at [[vA:$A$]] er en del av et minimalt spenntre $T$, og at $e = (u, v)$ er en lett kant over snittet. Hvis $e \\notin T$, lager $e$ en sykel med stien i $T$ fra $u$ til $v$. Stien krysser snittet i en kant $f \\neq e$, og $f$ er ikke i [[vA:$A$]]. Bytt $f$ med $e$. Da er $w(e) \\le w(f)$, så det nye treet er ikke tyngre enn $T$, og $e$ er med i et minimalt spenntre.")}</div>
            <BytteFig />
            <ExamSection ids={["e24d-12", "e21d-3", "e19n-5"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Disjunkte mengder", C: function T9t3() {
        return (
          <div>
            <Maa kunne="Make-Set, Find-Set og Union i skogen, forklare hvorfor Find-Set(u) ≠ Find-Set(v) betyr at kanten (u, v) ikke lager sykel, og hva rang og stikomprimering gjør (I1, Z7, Z8)." hvorfor="Kruskal må raskt vite om to noder allerede er koblet sammen. Det er det disjunkte mengder gjør." />
            <SimIntro problem="Holde styr på hvilke noder som allerede er koblet sammen, uten å lete gjennom hele treet hver gang." input="Noder uten kanter. Operasjonene er Make-Set(x), Union(x, y) og Find-Set(x)." resultat="Find-Set(x) gir roten til treet der x ligger. Noder med samme rot er i samme mengde." />
            <div className="rule">{rt("Hver mengde er et tre, og roten er representanten. Hver node har en forelderpeker $x.p$ og et rangfelt $x.rank$. Find-Set følger pekerne opp til roten. Derfor er $\\text{Find-Set}(u) = \\text{Find-Set}(v)$ det samme som at $u$ og $v$ er i samme tre.")}</div>
            <table className="tab">
              <thead><tr><th>Operasjon</th><th>Gjør</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>MAKE-SET(x)</b></td><td>ny mengde {"{x}"}, med x som rot</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>FIND-SET(x)</b></td><td>roten til treet der x ligger</td><td>{rt("$O(\\alpha(n))$ amortisert")}</td></tr>
                <tr><td><b>LINK(x, y)</b></td><td>kobler to ulike røtter etter rang</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td><b>UNION(x, y)</b></td><td>Link av røttene til x og y</td><td>{rt("$O(\\alpha(n))$ amortisert")}</td></tr>
              </tbody>
            </table>
            <SimDisjoint />
            <h3>Rang: hvilket tre som havner under hvilket</h3>
            <div className="rule">{rt("Rang er en øvre grense for høyden til noden. Union henger treet med lavest rang under roten til treet med høyest rang, og er rangene like, øker rangen til den nye roten med 1. Intuisjonen er at det lave treet ikke kan gjøre det høye treet høyere.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("rang er ikke høyde. Find-Set endrer pekerne, men ikke rangene.")}</div>
            <h3>Stikomprimering: hopp direkte til roten</h3>
            <div className="rule">{rt("Find-Set peker alle nodene på stien direkte til roten. Neste Find-Set på en av dem blir kort.")}</div>
            <DSKomprimering />
            <h3>Connected-Components: finn komponentene</h3>
            <div className="rule">{rt("Connected-Components gjør hver node til en egen mengde, og slår sammen mengdene for hver kant som binder sammen to ulike mengder. Når den er ferdig, er hver mengde en komponent. Same-Component sjekker om to noder er i samme mengde.")}</div>
            <SimConnComp />
            <div className="warn"><b>Snubletråd:</b> {rt("Underveis svarer Same-Component for kantene som er behandlet. Etter siste kant svarer den for hele grafen.")}</div>
            <Fordyp tittel="Kjøretid for skogen">
              <div className="rule">{rt("Med union etter rang og stikomprimering er $m$ operasjoner på $n$ elementer $O(m\\,\\alpha(n))$, og kostnaden per operasjon er amortisert $O(\\alpha(n))$. Connected-Components bruker $O(V + E\\,\\alpha(V))$. Når grafen er fast og vi bare vil finne komponentene, kan DFS gjøre det i $\\Theta(V+E)$. Skogen er nyttig når nye kanter legges til over tid.")}</div>
              <div className="rule">{rt("Analysen av $O(m\\,\\alpha(n))$ er ikke pensum. Kjøretiden er det vi bruker.")}</div>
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
            <Maa kunne="utføre MST-Kruskal for hånd: sortere kantene, sjekke Find-Set(u) ≠ Find-Set(v) og slå sammen. Forklare kjøretiden O(E lg V) på en sammenhengende, enkel graf (I5, Z3, Z6)." hvorfor="Hver kant må sjekkes, og skogen fra tema 3 gjør sjekken billig." />
            <SimIntro problem="Finne et minimalt spenntre ved å ta den letteste kanten som ikke lager en sykel, til vi har et tre." input="Den sammenhengende, urettede grafen A–E med vekter. Kantene sorteres først." resultat="Kantene i A, som er et minimalt spenntre med vekt 16." />
            <div className="rule"><b>Idé:</b> {rt("gå gjennom kantene fra den letteste. Ta kanten hvis den binder sammen to ulike trær. Hopp over den hvis den lager en sykel.")}</div>
            <div className="rule"><b>Sammenhengen med skogen:</b> {rt("hver sjekk er to Find-Set, og hver valgt kant er en Union. Skogen under grafen viser hvilke noder som er i samme tre.")}</div>
            <SimKruskal />
            <div className="rule">{rt("Hvorfor er kanten trygg? Snittet rundt treet til $u$ respekterer [[vA:$A$]]. Kanten $(u, v)$ er den letteste kanten over snittet som er behandlet så langt, og en lettere kant over snittet ville blitt behandlet før. En slik kant ville blitt valgt, fordi endene lå i ulike trær. Da ville den vært med i $A$ over snittet, i strid med at snittet respekterer $A$. Derfor er $(u, v)$ trygg.")}</div>
            <Fordyp tittel="Kjøretid for MST-Kruskal">
              <p>{rt("For en sammenhengende, enkel graf er kjøretiden $O(E\\lg V)$. Sorteringen koster $O(E\\lg E)$. Vi gjør et konstant antall skogoperasjoner per kant, og de koster $O(E\\,\\alpha(V))$. Fordi en enkel graf har høyst $V^2$ kanter, er $\\lg E = O(\\lg V)$, så totalen blir $O(E\\lg V)$.")}</p>
            </Fordyp>
            <ExamSection lecture="9" ids={["e16d-14", "e19a-6", "e24d-1"]} title="Oppgaver som bruker Kruskal" />
          </div>
        );
      }
    },
    {
      id: 5, title: "Prim", C: function T9t5() {
        return (
          <div>
            <Maa kunne="utføre MST-Prim: key, π, køen Q og Extract-Min. Forklare kjøretiden O(E lg V) med binærhaug og O(E + V lg V) med Fibonacci-haug, og hvorfor V innsettinger og Build-Min-Heap gir samme totale kjøretid (I6, Z3, Z6)." hvorfor="Køen finner den letteste kanten ut fra det voksende treet." />
            <SimIntro problem="Finne et minimalt spenntre ved å la ett tre vokse fra startnoden r." input="Den sammenhengende, urettede grafen med vekter og startnoden r = A." resultat="Kantene (v, v.π) for alle noder utenom roten utgjør treet. Rotens forgjenger er NIL. I eksemplet er vekten 16." />
            <div className="rule"><b>Idé:</b> {rt("ett tre vokser fra startnoden. Hver gang tar vi ut noden i køen med lavest key, og legger til den letteste kanten fra treet til den noden.")}</div>
            <SimPrim />
            <div className="rule"><b>Tre tall som ikke må forveksles:</b> {rt("[[vm:$w(u, v)$]] er vekten på én kant. [[vkey:$v.\\mathit{key}$]] er den letteste kanten fra treet til $v$. Totalvekten er summen av alle kantene i treet.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("Prim beregner ikke korteste vei fra startnoden. Den velger den letteste kanten ut fra treet.")}</div>
            <Fordyp tittel="Kjøretid: V innsettinger eller Build-Min-Heap?">
              <p>{rt("Linje 6–7 fyller køen med alle $V$ nodene. Lysarkene gjør det med $V$ Min-Heap-Insert, og hver koster $O(\\lg V)$, altså $O(V\\lg V)$ totalt. Build-Min-Heap bygger den samme køen i $O(V)$. Det er en raskere oppbygging, men den endrer ikke totalen.")}</p>
              <p><b>Binærhaug.</b> {rt("Extract-Min kjøres $V$ ganger, og koster $O(V\\lg V)$. Decrease-Key kjøres høyst én gang per kant, og koster $O(E\\lg V)$. Fordi grafen er sammenhengende, er $V \\le E + 1$, så $O(V\\lg V) = O(E\\lg V)$. Totalen er $O(E\\lg V)$, med både V innsettinger og Build-Min-Heap.")}</p>
              <p><b>Fibonacci-haug.</b> {rt("Extract-Min tar amortisert $O(\\lg V)$, og Decrease-Key tar amortisert $O(1)$. Totalen blir $O(V\\lg V + E) = O(E + V\\lg V)$. Mekanikken i Fibonacci-hauger er ikke pensum.")}</p>
            </Fordyp>
            <div className="rule">{rt("Med nabomatrise og lineært søk etter neste node er kjøretiden $\\Theta(V^2)$: hver av $V$ runder leser én matriserad og søker etter minste key.")}</div>
            <Fordyp tittel="Hvorfor er Prim korrekt?">
              <div className="rule">{rt("La $S$ være treet, og $u$ noden som tas ut. Kanten $(\\pi(u), u)$ krysser snittet $(S, V - S)$. Den er en lett kant over snittet: en lettere kant $(x, y)$ med $x \\in S$ og $y \\notin S$ ville gitt $y$ lavere key enn $u$, og $y$ ville blitt tatt ut før $u$. Snittet respekterer [[vA:$A$]], siden [[vA:$A$]] ikke har kanter over $S$. Dermed er $(\\pi(u), u)$ trygg.")}</div>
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
            <Maa kunne="forklare forskjellen i grådige valg, datastruktur og kjøretid for Prim og Kruskal på samme graf (I5, I6, Z5)." hvorfor="Eksamensoppgaver spør ofte hvilken algoritme som passer, og hva den bruker." />
            <SammenlignFig />
            <div className="rule"><b>Intuitivt:</b> {rt("Kruskal tar kanter fra hele grafen og slår sammen små trær. Prim bygger ett tre som vokser fra startnoden, og tar alltid den letteste kanten ut fra treet.")}</div>
            <table className="tab">
              <thead><tr><th></th><th>MST-Kruskal</th><th>MST-Prim</th></tr></thead>
              <tbody>
                <tr><td><b>Grådig valg</b></td><td>letteste kant i hele grafen som ikke lager sykel</td><td>letteste kant ut fra treet</td></tr>
                <tr><td><b>Starter med</b></td><td>alle kantene, sortert</td><td>én startnode</td></tr>
                <tr><td><b>Datastruktur</b></td><td>disjunkte mengder (skog)</td><td>prioritetskø (binær haug)</td></tr>
                <tr><td><b>Kjøretid</b></td><td>{rt("$O(E \\lg V)$")}</td><td>{rt("$O(E \\lg V)$ med binær haug")}</td></tr>
                <tr><td><b>Passer best</b></td><td>når alle kantene er gitt på forhånd</td><td>{rt("når en startnode er gitt, og grafen er tett: nabomatrise gir $\\Theta(V^2)$")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Snubletråd:</b> {rt("Kruskal gir en minimal spennskog på en usammenhengende graf. Prims tre fra startnoden dekker bare startnodens komponent.")}</div>
            <ExamSection ids={["e24a-2", "e23d-10"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 9", C: function T9t7() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("disjunkte mengder, minimale spenntrær, Generic-MST, Kruskal, Prim og en splitt-og-hersk-oppgave om minimale spenntrær. Kortene følger løsningsforslaget lf-09.")}</div>
            <div className="warn"><b>Ikke med som kort:</b> {rt("refleksjonen (oppgave 1), kodeoppgavene (9, 10, 14, 15) og tekstsvarene (13, 17, 19, 20). Tekstsvarene løses med temaene over.")}</div>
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
            <ul className="plain">
              <li><b>Spenntre:</b> {rt("sammenhengende spennskog med $|V| - 1$ kanter.")}</li>
              <li><b>Snitt:</b> {rt("deling av nodene i $S$ og $V - S$. Kanten krysser snittet hvis endene er på hver sin side.")}</li>
              <li><b>Lett kant:</b> {rt("kanten med lavest vekt over et snitt.")}</li>
              <li><b>Trygg kant:</b> {rt("kant som kan legges til [[vA:$A$]] uten at [[vA:$A$]] slutter å være del av et minimalt spenntre.")}</li>
              <li><b>Rot:</b> noden som peker på seg selv i skogen, og som Find-Set gir.</li>
            </ul>
            <h3>Kjøretider</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td>Make-Set / Link</td><td>{rt("$\\Theta(1)$")}</td></tr>
                <tr><td>Find-Set / Union</td><td>{rt("$O(\\alpha(n))$ amortisert, $O(m\\,\\alpha(n))$ for $m$ operasjoner")}</td></tr>
                <tr><td>Connected-Components</td><td>{rt("$O(V + E\\,\\alpha(V))$")}</td></tr>
                <tr><td>MST-Kruskal</td><td>{rt("$O(E\\lg V)$")}</td></tr>
                <tr><td>MST-Prim, binær haug</td><td>{rt("$O(E\\lg V)$")}</td></tr>
                <tr><td>MST-Prim, Fibonacci-haug</td><td>{rt("$O(E + V\\lg V)$")}</td></tr>
                <tr><td>MST-Prim, nabomatrise</td><td>{rt("$\\Theta(V^2)$")}</td></tr>
              </tbody>
            </table>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Lett er ikke alltid trygg:</b> {rt("snittet må respektere [[vA:$A$]].")}</li>
              <li><b>Prim på usammenhengende graf:</b> dekker bare startnodens komponent. Kruskal gir en skog.</li>
              <li><b>Rang er ikke høyde:</b> rang er bare en øvre grense for høyden.</li>
              <li><b>Maksimalt tre:</b> bytt fortegn på vektene, eller sorter synkende.</li>
              <li><b>Nøkkel er ikke total vekt:</b> key(v) er én kant, og total vekt er summen av alle kantene i treet.</li>
              <li><b>Korteste vei er ikke minimalt spenntre:</b> avstand fra A og total vekt måles ulikt.</li>
            </ul>
            <div className="rule">{rt("Eksamensoppgavene for hvert tema står under temaene 2–6 over.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_9 = LECTURE9;
