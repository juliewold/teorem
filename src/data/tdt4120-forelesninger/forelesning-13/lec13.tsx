// @ts-nocheck: Fjernes når modulen er typesatt.
// ---------- Forelesning 13: NP-kompletthet ----------
// Pensum: CLRS kap. 34.1–34.3 (P, NP, co-NP, reduksjoner, NP-kompletthet, CIRCUIT-SAT), pensumheftet appendiks B.2 (støtte) og appendiks E (ryggsekk).
// Læringsmål M1–M12 står i oversikten (oversikt.tsx). Lysarkene forelesn13.pdf er kilden for pseudokodene og for figuren av grafen på side 69.
// Kilden mangler for HAS-LONG-PATH: lysarkene viser den som grå blokk (side 70), og vi har ingen kode for den.
// Derfor behandler vi den som en svart boks. Vi bruker bare at den svarer riktig.
import { MacKode } from "../forelesning-01/lec1-mac-kode";
import { ExamSection, rt } from "../shared/felles-komponenter";
import { GraphBoard } from "../forelesning-08/lec8-tegning";
import { SimSteps } from "../forelesning-12/lec12-sim";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { N13KisteSim, N13UniversalSim, N13MatchSim, N13TersklingSim } from "./lec13-animasjoner";
import { Sim13, Graf13 } from "./lec13-sim";
import {
  N13_NODES, N13_EDGES, N13_HAM_NODES, N13_HAM_ALL,
  N13TypesFig, N13CertFig, N13EncodingFig, N13BitsFig, N13Scenarier, N13ReduksjonFlyt, N13RetningFig,
  N13BevisFig, N13CircuitFig, N13CookFig,
} from "./lec13-figurer";
export { N13_NODES, N13_EDGES, N13_HAM_NODES, N13_HAM_ALL };


// ---------- Pseudokode nøyaktig fra lysarkene ----------
// Tittelen står i PseudoBlock.title, så linjene under er nummerert 1, 2, 3 … som på lysarkene.
export const N13_HAS_SHORT = [
  "BFS(G, u)",
  "return v.d ≤ k"
];
export const N13_FIND_PATH_K = [
  "// TODO: Find shortest path p from s to t",
  "if the length of p is at most k",
  "  return p",
  "else return NIL"
];
export const N13_FIND_SHORTEST = [
  "for k = 0 to |G.V| − 1",
  "  // TODO: Find a path p with length ≤ k from s to t",
  "  if p ≠ NIL",
  "    return p"
];
export const N13_FIND_WEIGHTED = [
  "let p be some path s ⇝ t",
  "lo, hi = 0, w(p)",
  "while lo < hi",
  "  k = ⌊(lo + hi)/2⌋",
  "  // TODO: Find a path q with w(q) ≤ k",
  "  if q ≠ NIL",
  "    p, hi = q, k",
  "    else lo = k + 1",
  "return p"
];
export const N13_FIND_PATH_REC = [
  "for each vertex v in G.Adj[s]",
  "  // TODO: Is there a path from v to t?",
  "  if there is such a path",
  "    p = FIND-PATH(G, v, t)",
  "    return ⟨s, v, p₁, . . . , t⟩",
  "return NIL"
];
export const N13_HAM_REDUCTION = [
  "choose some vertex u",
  "add a new vertex u'",
  "for each vertex v in G.Adj[u]",
  "  add the edge (u', v)",
  "k = |G.V| − 1",
  "return HAS-LONG-PATH(G, u, u', k)"
];
export const N13_VERIFY_SHORT = [
  "if n − 1 > k",
  "  return FALSE",
  "if p[1] ≠ u or p[n] ≠ v",
  "  return FALSE",
  "for i = 1 to n − 1",
  "  if (p[i], p[i + 1]) ∉ G.E",
  "    return FALSE",
  "return TRUE"
];
export const N13_VERIFY_LONG = [
  "if n − 1 < k",
  "  return FALSE",
  "if p[1] ≠ u or p[n] ≠ v",
  "  return FALSE",
  "for i = 1 to n − 1",
  "  if (p[i], p[i + 1]) ∉ G.E",
  "    return FALSE",
  "return TRUE"
];


export const N13Style = () => <style>{".n13 table.tab{display:table;overflow:visible}.n13 table.tab th,.n13 table.tab td{white-space:normal}"}</style>;

// Fargene følger klassene og rollene i lektsjonen: P grønn, NP blå, co-NP fiolett, NP-hard oransje, NPC rosa.
export function N13Legend() {
  return (
    <p className="small" style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "6px 0" }}>
      {rt("[[green:$P$]] · [[blue:$NP$]] · [[purple:co-$NP$]] · [[amber:NP-hard]] · [[pink:NPC]]")}
    </p>
  );
}

// ---------- Simuleringer: VERIFY-SHORT-PATH og HAM-CYCLE til LONG-PATH ----------
// Alle simuleringer i forelesningen bruker Sim13 (samme oppsett som Insertion-Sort). Rollene står i lec13-farger.tsx.

// Par av noder som kant, uavhengig av rekkefølge.
const pairKey = (a, b) => [String(a), String(b)].sort().join("-");

// Kantene i figuren. Kanter som hører til stien, får sin egen stil. Øvrige kanter er grå.
// extra: kanter som bare finnes i G' (lime). sti: [a, b] i rekkefølge, med stil ok, cur, bad, cert eller cycle.
function kantListe({ extra = [], sti = [], stil = "cert" }) {
  const sk = new Set(sti.map(([a, b]) => pairKey(a, b)));
  const ut = [];
  for (const [a, b] of N13_EDGES) if (!sk.has(pairKey(a, b))) ut.push([a, b, "base"]);
  for (const [a, b, s] of extra) if (!sk.has(pairKey(a, b))) ut.push([a, b, s]);
  for (const [a, b, s] of sti) ut.push([a, b, s || stil]);
  return ut;
}

// Stien p = (p1, ..., pn) og kantene som sjekkes. ok: antall kanter som er godkjent. cur: kanten som sjekkes nå.
// fail: kanten som er feil (ikke i G). Kanter i stien som er godkjent, er grønne. Kanten som sjekkes, er blå.
function verEdges(path, ok, cur, fail = -1) {
  const stil = j => (j === fail ? "bad" : j === cur ? "cur" : j < ok ? "ok" : "cert");
  const sti = path.slice(0, -1).map((a, j) => [a, path[j + 1], stil(j)]);
  return kantListe({ sti });
}

// Variabler i VERIFY-SHORT-PATH. Verdier er brikker i rollens farge.
const verVars = ({ n, k, p, i = null }) => [
  { n: "u", role: "u", v: 1 },
  { n: "v", role: "v", v: 7 },
  { n: "k", role: "k", v: k },
  { n: "n", role: "n", v: n },
  { n: "i", role: "i", v: i === null ? "–" : i, idx: true },
  { n: "p", role: "p", v: p, wide: true }
];

const VER_KODE = N13_VERIFY_SHORT.map((t, i) => ({ n: String(i + 1), ln: i + 1, t }));
const VER_P = "(1, 2, 4, 5, 7)";
const VER_UGYLDIG = "(1, 2, 6, 7)";

const VER_STEG = [
  { eq: "Spørsmål: finnes det en sti fra 1 til 7 med høyst 4 kanter?", txt: "Vi får et forslag [[p:p]] = (1, 2, 4, 5, 7). Å sjekke et forslag er raskere enn å lete etter stien selv.", vars: verVars({ n: 5, k: 4, p: VER_P }), edges: verEdges([1, 2, 4, 5, 7], 0, -1) },
  { line: "1", q: "n − 1 > k?", cond: "Nei", eq: "[[n:n]] − 1 = 4 > [[k:k]] = 4? Nei", txt: "Stien har 4 kanter, ikke flere enn k. Vi går videre.", vars: verVars({ n: 5, k: 4, p: VER_P }), edges: verEdges([1, 2, 4, 5, 7], 0, -1) },
  { line: "3", q: "p[1] = u og p[n] = v?", cond: "Ja", eq: "[[p:p]][1] = {{u:1}} og [[p:p]][n] = {{v:7}}", txt: "Stien starter i 1 og slutter i 7.", vars: verVars({ n: 5, k: 4, p: VER_P }), edges: verEdges([1, 2, 4, 5, 7], 0, -1) },
  { line: ["5", "6"], q: "(p[1], p[2]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 1: (1, 2) ∈ G.E? Ja", txt: "1–2 er en kant, så den blir grønn.", vars: verVars({ n: 5, k: 4, p: VER_P, i: 1 }), edges: verEdges([1, 2, 4, 5, 7], 0, 0) },
  { line: ["5", "6"], q: "(p[2], p[3]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 2: (2, 4) ∈ G.E? Ja", txt: "2–4 er en kant.", vars: verVars({ n: 5, k: 4, p: VER_P, i: 2 }), edges: verEdges([1, 2, 4, 5, 7], 1, 1) },
  { line: ["5", "6"], q: "(p[3], p[4]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 3: (4, 5) ∈ G.E? Ja", txt: "4–5 er en kant.", vars: verVars({ n: 5, k: 4, p: VER_P, i: 3 }), edges: verEdges([1, 2, 4, 5, 7], 2, 2) },
  { line: ["5", "6"], q: "(p[4], p[5]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 4: (5, 7) ∈ G.E? Ja", txt: "5–7 er en kant. Alle parene er kanter.", vars: verVars({ n: 5, k: 4, p: VER_P, i: 4 }), edges: verEdges([1, 2, 4, 5, 7], 3, 3) },
  { line: "8", eq: "Ferdig! return TRUE: sertifikatet holder", txt: "Det tok 4 kantsjekker. Ja-svaret kan sjekkes raskt, uten å lete etter stien.", vars: verVars({ n: 5, k: 4, p: VER_P }), edges: verEdges([1, 2, 4, 5, 7], 4, -1), final: true },
  // Ugyldig sertifikat: lengden er lov, men (2, 6) er ikke en kant.
  { eq: "Nytt forslag: p = (1, 2, 6, 7)", txt: "Stien har 3 kanter, så lengden er lov. Vi sjekker kantene.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 0, -1) },
  { line: "1", q: "n − 1 > k?", cond: "Nei", eq: "[[n:n]] − 1 = 3 > [[k:k]] = 4? Nei", txt: "Lengden er lov. Vi går videre.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 0, -1) },
  { line: "3", q: "p[1] = u og p[n] = v?", cond: "Ja", eq: "[[p:p]][1] = {{u:1}} og [[p:p]][n] = {{v:7}}", txt: "Start og slutt stemmer.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 0, -1) },
  { line: ["5", "6"], q: "(p[1], p[2]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 1: (1, 2) ∈ G.E? Ja", txt: "1–2 er en kant.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG, i: 1 }), edges: verEdges([1, 2, 6, 7], 0, 0) },
  { line: ["5", "6"], q: "(p[2], p[3]) ∈ G.E?", cond: "Nei", eq: "[[i:i]] = 2: (2, 6) ∈ G.E? Nei", txt: "2–6 er ikke en kant i G. Ett manglende par er nok til å forkaste sertifikatet.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG, i: 2 }), edges: verEdges([1, 2, 6, 7], 1, 1, 1) },
  { line: "7", eq: "Ferdig! return FALSE: sertifikatet er ugyldig", txt: "Det betyr ikke at det ikke finnes en sti. Dette forslaget er bare ikke en gyldig sti med høyst 4 kanter.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 1, -1, 1), final: true }
];

// Simulering 1: VERIFY-SHORT-PATH på G fra lysarkene, med u = 1, v = 7 og k = 4.
export function N13VerifySim({ validOnly = false }: { validOnly?: boolean } = {}) {
  const steps = validOnly ? VER_STEG.slice(0, 8) : VER_STEG;
  return (
    <Sim13
      title="Verifisere et sertifikat for korteste sti"
      steps={steps}
      codeLines={VER_KODE}
      codeTitle="VERIFY-SHORT-PATH(G, u, v, k; p, n)"
      render={st => <Graf13 nodes={N13_NODES} edges={st.edges} nodeRole={{ "1": "u", "7": "v" }} aria="Graf G med sertifikatet markert. Grønne kanter er sjekket og godkjent." />}
    />
  );
}

// Simulering 2: HAM-CYCLE reduseres til HAS-LONG-PATH. Kopien 1' kobles til naboene til 1.
const HAM_KODE = N13_HAM_REDUCTION.map((t, i) => ({ n: String(i + 1), ln: i + 1, t }));
const HAM_VARS = ({ u = false, up = false, k = null, p = null }) => [
  { n: "u", role: "u", v: u ? 1 : "–" },
  { n: "u′", role: "up", v: up ? "1′" : "–" },
  { n: "k", role: "k", v: k === null ? "–" : k },
  { n: "p", role: "p", v: p === null ? "–" : p, wide: true }
];
const HAM_ADD = [["1'", "2", "add"], ["1'", "3", "add"]];
const HAM_SYKEL = [[1, 2], [2, 4], [4, 5], [5, 7], [7, 6], [6, 3], [3, 1]];
const HAM_STI = [[1, 2], [2, 4], [4, 5], [5, 7], [7, 6], [6, 3], [3, "1'"]];

const HAM_STEG = [
  { eq: "Har G en hamiltonsykel?", txt: "G har 7 noder. En hamiltonsykel besøker hver node én gang og kommer tilbake til start.", vars: HAM_VARS({}), edges: kantListe({}), nodes: N13_NODES, roles: {} },
  { line: "1", eq: "[[u:u]] = 1", txt: "Vi kan velge hvilken node som helst. Vi velger 1, som er nabo med 2 og 3.", vars: HAM_VARS({ u: true }), edges: kantListe({}), nodes: N13_NODES, roles: { "1": "u" } },
  { line: ["2", "3", "4"], eq: "[[up:u′]] = 1′, med kanter til 2 og 3", txt: "1′ får de samme naboene som 1. Den nye grafen G′ har 8 noder.", vars: HAM_VARS({ u: true, up: true }), edges: kantListe({ extra: HAM_ADD }), nodes: N13_HAM_NODES, roles: { "1": "u", "1'": "up" } },
  { line: "5", eq: "[[k:k]] = |G.V| − 1 = 8 − 1 = 7", txt: "En sti med 7 kanter må besøke alle de 8 nodene i G′.", vars: HAM_VARS({ u: true, up: true, k: 7 }), edges: kantListe({ extra: HAM_ADD }), nodes: N13_HAM_NODES, roles: { "1": "u", "1'": "up" } },
  { line: "6", q: "HAS-LONG-PATH(G′, 1, 1′, 7)?", cond: "Ja", eq: "Ja: en sti med 7 kanter fra 1 til 1′", txt: "HAS-LONG-PATH er en svart boks her. Vi bruker bare at den svarer riktig.", vars: HAM_VARS({ u: true, up: true, k: 7, p: "7 kanter" }), edges: kantListe({ extra: HAM_ADD, sti: HAM_STI, stil: "cert" }), nodes: N13_HAM_NODES, roles: { "1": "u", "1'": "up" } },
  { eq: "Ferdig! Fjern 1′ og lukk sykelen i 1", txt: "1 → 2 → 4 → 5 → 7 → 6 → 3 → 1 er en hamiltonsykel i G. Derfor er HAM-CYCLE ≤P LONG-PATH.", vars: HAM_VARS({ u: true, k: 7, p: "sykel i G" }), edges: kantListe({ sti: HAM_SYKEL, stil: "cycle" }), nodes: N13_NODES, roles: { "1": "u", "7": "v" }, final: true }
];

export function N13HamSim() {
  return (
    <Sim13
      title="Reduksjon: HAM-CYCLE til LONG-PATH"
      steps={HAM_STEG}
      codeLines={HAM_KODE}
      codeTitle="HAS-HAM-CYCLE(G)"
      render={st => <Graf13 nodes={st.nodes} edges={st.edges} nodeRole={st.roles} aria="Graf G med ny node 1′ i G′, og hamiltonsykelen i G." />}
    />
  );
}

export const LECTURE13 = {
  no: "13", title: "NP-kompletthet (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Reduksjon", C: function T13t1() {
        return (
          <div className="n13">
            <N13Style />
            <div className="rule"><div><b>Må kunne:</b> {rt("definisjonene av P, NP, co-NP, NP-hard og NP-komplett, og hvordan vi viser NP-kompletthet med én reduksjon.")}</div><div><b>Må forstå:</b> {rt("søk, beslutning og optimering, reduksjoner begge veier, og hvorfor DP-algoritmen for binær ryggsekk er pseudopolynomisk.")}</div><div><b>Trenger ikke til eksamen:</b> {rt("detaljene i beviset for at CIRCUIT-SAT er NP-komplett.")}</div></div>
            <p>{rt("Vi har tidligere brukt reduksjoner til å løse problemer, ved å redusere til kjente problemer. Nå bruker vi dem motsatt: vi reduserer [[pink:fra et problem vi vet er vanskelig]] for å vise at et nytt problem er minst like vanskelig.")}</p>
            <h3>Skattekistene: å redusere er å sammenligne</h3>
            <p>{rt("Tenk på skattekister. Hvis nøkkelen til [[pink:$A$]] ligger inne i [[amber:$B$]], kan vi åpne $A$ ved å åpne $B$. Da er $A$ ikke vanskeligere enn $B$.")}</p>
            <N13KisteSim />
            <N13RetningFig />
            <h3>Slik løser en algoritme for B problemet A</h3>
            <N13ReduksjonFlyt />
            <div className="rule"><b>Polynomisk reduksjon:</b> {rt("$A \\leq_P B$ betyr at vi kan oversette en instans $x$ av $A$ til en instans [[brown:$f(x)$]] av $B$ i polynomisk tid, slik at $x \\in A$ hvis og bare hvis $f(x) \\in B$.")}</div>
            <div className="rule"><b>Konsekvens 1:</b> {rt("hvis $B$ kan løses i polynomisk tid, kan $A$ også det: oversett og kjør $B$.")}</div>
            <div className="rule"><b>Konsekvens 2:</b> {rt("hvis $A$ er vanskelig, er $B$ minst like vanskelig. Vi reduserer fra det vanskelige problemet til det nye.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("å redusere fra det nye problemet til et kjent problem sier ingenting om hardheten til det nye problemet. Vi må redusere fra det vanskelige problemet.")}</div>
            <h3>Beslutning er ikke vanskeligere enn optimering</h3>
            <p>{rt("Lysarkene viser at å finne en kort sti ikke er vanskeligere enn å finne den korteste. Beslutningsproblemet kan løses med BFS: BFS gir avstanden $v.d$ fra $u$, og vi sjekker om den er høyst $k$.")}</p>
            <PseudoBlock title="HAS-SHORT-PATH (lysark 25)" lines={N13_HAS_SHORT} />
            <h3>Eksempel: hamiltonsykel til lang sti</h3>
            <p>{rt("Lang sti (LONG-PATH): finnes det en enkel sti fra $u$ til $v$ med minst $k$ kanter? Lysarkene reduserer HAM-CYCLE til LONG-PATH.")}</p>
            <PseudoBlock title="HAS-HAM-CYCLE(G) (lysark 69)" lines={N13_HAM_REDUCTION} />
            <N13HamSim />
            <div className="rule"><b>Hva vi viser:</b> {rt("reduksjonen er polynomisk, og den bevarer svaret. Dermed er $\\text{HAM-CYCLE} \\leq_P \\text{LONG-PATH}$: LONG-PATH er minst like vanskelig som HAM-CYCLE.")}</div>
            <div className="warn"><b>Hva vi ikke viser:</b> {rt("reduksjonen går fra HAM-CYCLE til LONG-PATH, og ikke omvendt. For det trenger vi en egen reduksjon.")}</div>
            <ExamSection ids={["e21a-9", "e24a-ab", "e24d-13"]} title="Eksamensoppgaver: reduksjonsretning og hva vi kan konkludere" />
            <ExamSection ids={["ov13-15"]} title="Øving 13: reduksjon mellom NP og NP-hard" />
            <div className="rule"><b>Huskeregel:</b> {rt("for å vise at [[amber:$B$]] er NP-hard, reduser fra et [[pink:$A$]] som allerede er NP-hardt: $A \\leq_P B$.")}</div>
            <h3>Et annet eksempel: MATCH til HAM-CYCLE</h3>
            <p>{rt("Vi har sett at HAM-CYCLE kan reduseres til LONG-PATH. Et annet eksempel starter med MATCH. Lysarkene viser at [[blue:MATCH]] (perfekt matching i en bipartitt graf) kan reduseres til HAM-CYCLE. Da kan MATCH ikke være vanskeligere enn HAM-CYCLE.")}</p>
            <N13MatchSim />
            <h3>Input og koding (pensum)</h3>
            <p>{rt("Tiden måler vi i input-størrelsen, og den er lengden av kodingen. Derfor må vi vite hvordan en instans skrives som en bitstreng. Dette står i pensumheftet (M1–M3), men er ikke en egen del av lysarkene.")}</p>
            <div className="rule"><b>Konkret problem:</b> {rt("instansene er binærstrenger. Vi måler kjøretid i lengden av strengen.")}</div>
            <div className="rule"><b>Abstrakt problem:</b> {rt("instansene er objekter, for eksempel grafer. Vi må først velge en [[brown:koding]] før vi kan måle tid.")}</div>
            <p className="small muted">{rt("Eksempel: grafen $G$ er et abstrakt objekt. Nabomatrisen som bits er den konkrete kodingen. Samme graf kan kodes på flere måter, og det kan gi forskjellig kjøretid.")}</p>
            <N13EncodingFig />
            <h3>Ryggsekk: polynomisk i tall, men ikke i bits (appendiks E)</h3>
            <p>{rt("0-1-ryggsekken med $n$ gjenstander og kapasitet $W$ kan løses med dynamisk programmering på tid $\\Theta(nW)$. Tallet $W=2^b$ trenger bare $b+1$ biter, men gir $2^b+1$ kolonner i tabellen.")}</p>
            <N13BitsFig />
            <div className="rule"><b>Pseudopolynomisk:</b> {rt("kjøretiden er polynomisk i $n$ og i tallverdiene, men ikke i antall bits. Denne ryggsekkalgoritmen er pseudopolynomisk.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("én ekstra bit kan doble kapasiteten, og dermed nesten doble antall kolonner.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("$n \\cdot W$ ser polynomisk ut, men det er det ikke. $W$ må måles i bits.")}</div>
            <ExamSection ids={["e24a-9", "ov13-5", "ov13-7", "ov13-9"]} title="Eksamensoppgave og øving: input, koding og ryggsekk" />
          </div>
        );
      }
    },
    {
      id: 2, title: "Verifikasjon", C: function T13t2() {
        return (
          <div className="n13">
            <N13Style />
            <p>{rt("Vi velger problemer der en løsning kan [[blue:verifiseres]] i polynomisk tid. Klassen kalles NP, for nondeterministically polynomial. Det er beslutningsproblemer der vi kan sjekke et sertifikat for et ja-svar, for eksempel problemer som «finnes en X?».")}</p>
            <N13CertFig />
            <div className="rule"><b>Sertifikat:</b> {rt("et bevis på at svaret er ja. For korteste sti er det stien $p$ selv.")}</div>
            <div className="rule"><b>NP:</b> {rt("klassen av beslutningsproblemer der hvert ja-svar har et [[blue:sertifikat]] som kan [[blue:sjekkes i polynomisk tid]].")}</div>
            <div className="rule"><b>co-NP:</b> {rt("klassen der komplementene ligger i NP. Nei-svaret har da et sertifikat som kan sjekkes raskt.")}</div>
            <p className="small muted">{rt("NP garanterer sertifikat for ja-svar. co-NP garanterer sertifikat for nei-svar. Et problem kan ligge i begge klassene.")}</p>
            <N13VerifySim />
            <h3>Verifikasjon: å sjekke er enklere enn å finne</h3>
            <p>{rt("En verifikasjonsalgoritme tar inn instansen og et [[blue:sertifikat]], og svarer ja eller nei. Sertifikatet har polynomisk lengde. En ja-instans har minst ett sertifikat som godtas. For en nei-instans må alle forslag avvises.")}</p>
            <PseudoBlock title="VERIFY-SHORT-PATH(G, u, v, k; p, n) (lysark 89 og 115)" lines={N13_VERIFY_SHORT} />
            <PseudoBlock title="VERIFY-LONG-PATH(G, u, v, k; p, n) (lysark 115)" lines={N13_VERIFY_LONG} />
            <p>{rt("For lengste enkle vei må verifikatoren også avvise gjentatte noder. Lysarket viser bare kontrollen av kanter, endepunkter og lengde.")}</p>
            <div className="warn">{rt("For LONG-PATH må stien være enkel. Utvid sjekken i lysarket med å avvise gjentatte noder, for eksempel med en tabell over hvilke noder som er sett. En lang rute med gjentakelser er ikke et gyldig sertifikat.")}</div>
            <p>{rt("Det er like lett å verifisere en lang sti som en kort sti. De fleste problemer av praktisk betydning er av denne typen.")}</p>
            <ExamSection ids={["e22a-8", "o2b-4"]} title="Eksamensoppgaver: sertifikater og verifisering" />
            <div className="warn"><b>Snubletråd:</b> {rt("å sjekke et gitt forslag er ikke det samme som å finne løsningen. NP handler om sjekking. Ingen vet om de to er like vanskelige.")}</div>
            <h3>Formelt språk</h3>
            <p>{rt("Det er praktisk å se på beslutningsproblemene som mengder av instanser (bitstrenger) der svaret er ja. En slik mengde kalles et [[blue:formelt språk]]. Vi skriver $L = \\{x : \\text{svaret på } x \\text{ er ja}\\}$, og $x \\in L$ betyr at svaret er ja.")}</p>
            <h3>P, NP og co-NP</h3>
            <N13Legend />
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Betydning</th><th>Eksempel</th></tr></thead>
              <tbody>
                <tr><td>{rt("[[green:$P$]]")}</td><td>{rt("ja/nei kan avgjøres raskt")}</td><td>{rt("finnes en sti med $\\leq k$ kanter?")}</td></tr>
                <tr><td>{rt("[[blue:$NP$]]")}</td><td>{rt("ja-svar kan sjekkes raskt")}</td><td>{rt("finnes en hamiltonsykel?")}</td></tr>
                <tr><td>{rt("[[purple:co-$NP$]]")}</td><td>{rt("nei-svar kan sjekkes raskt")}</td><td>{rt("finnes ingen hamiltonsykel?")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>P:</b> {rt("beslutningsproblemer som kan [[green:løses]] i polynomisk tid, uten å bruke et sertifikat.")}</div>
            <div className="rule"><b>Hvordan de henger sammen:</b> {rt("$P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$. Hvis vi kan løse et problem raskt, kan vi også sjekke et ja-svar raskt, ved å ignorere sertifikatet.")}</div>
            <div className="warn"><b>NP betyr ikke «ikke polynomisk»:</b> {rt("NP betyr at et ja-svar kan sjekkes raskt. Problemer i $P$ er også i NP. For eksempel er 2-SAT (kan en 2-CNF-formel oppfylles?) i P, og da er det også i NP.")}</div>
            <div className="rule"><b>Om P = NP:</b> {rt("hvis $P = NP$, er co-NP også lik dem. Det er ikke bevist, og vi bruker ikke det i beviset.")}</div>
            <ExamSection ids={["e19a-gl", "e17a-10"]} title="Eksamensoppgaver: P, NP og co-NP" />
            <ExamSection ids={["ov13-14", "ov13-18", "ov13-19"]} title="Øving 13: klasser P og NP" />
            <div className="rule"><b>Huskeregel:</b> {rt("[[green:$P$]] er raske problemer. [[blue:NP]] er problemer der ja-svar er raske å sjekke. Vi vet ikke om de er like.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Kompletthet", C: function T13t3() {
        return (
          <div className="n13">
            <N13Style />
            <p>{rt("Vi har et univers av problemer, og vi vil finne ett som er minst like vanskelig som alt i NP. En slik [[pink:universalnøkkel]] kalles [[pink:NP-hard]]. Er den i tillegg i NP, er den [[pink:NP-komplett]].")}</p>
            <N13UniversalSim />
            <h3>Hva om P og NP er like?</h3>
            <N13Legend />
            <N13Scenarier />
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Betydning</th><th>Merk</th></tr></thead>
              <tbody>
                <tr><td>{rt("[[amber:NP-hard]]")}</td><td>{rt("minst like vanskelig som alt i NP")}</td><td>{rt("trenger ikke å ligge i NP, for eksempel stopp-problemet (kan ikke avgjøres)")}</td></tr>
                <tr><td>{rt("[[pink:NP-komplett]]")}</td><td>{rt("NP-hard og i NP")}</td><td>{rt("både en øvre grense (i NP) og en nedre grense (NP-hard)")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Definisjon av NP-hard:</b> {rt("et problem $B$ er NP-hardt hvis alt i NP reduserer til $B$ i polynomisk tid. $B$ trenger ikke være i NP.")}</div>
            <div className="rule"><b>Definisjon av NP-komplett:</b> {rt("$B$ er NP-komplett hvis $B$ er NP-hard og $B \\in NP$.")}</div>
            <div className="rule"><b>Konvensjonell hypotese (M9):</b> {rt("de fleste tror at $P \\neq NP$. Det er ikke bevist. Hvis $P = NP$, kan vi løse alt i NP raskt, og da er alle NP-komplette problemer raske.")}</div>
            <div className="rule"><b>Hvis P = NP:</b> {rt("alle ikke-trivielle språk i $P$ er NP-komplette (CLRS øvelse 34.3-6). Bare $\\emptyset$ og $\\Sigma^*$ er unntak: ingen ikke-trivielt språk kan reduseres til dem, så de er ikke NP-harde.")}</div>
            <div className="rule"><b>Hvis P ≠ NP:</b> {rt("ingen NP-komplett språk er i $P$. Da er $P$ og $NPC$ disjunkte.")}</div>
            <div className="warn"><b>Karp-reduksjoner:</b> {rt("med Karp-reduksjoner kan vi ikke redusere til det tomme språket $\\emptyset$, eller til $\\Sigma^*$, fra et ikke-trivielt språk. Det er grunnen til at de to unntakene står utenfor NP-hard.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("NP-hard betyr ikke at problemet er i NP. Stopp-problemet er et språk som er NP-hardt, men ikke i NP.")}</div>
            <h3>Bevis for NP-kompletthet: fast fremgangsmåte</h3>
            <N13BevisFig />
            <div className="rule"><b>Hvorfor reduserer vi FRA et kjent NPC-problem?</b> {rt("Alt i NP reduserer til det kjente problemet, og reduksjon er transitiv. Hvis det kjente problemet $A$ reduserer til $B$, reduserer alt i NP også til $B$. Vi trenger ikke vise det for hvert problem i NP.")}</div>
            <h3>Eksempel: LONG-PATH er NP-komplett</h3>
            <table className="tab">
              <thead><tr><th>Steg</th><th>Hva vi gjør</th></tr></thead>
              <tbody>
                <tr><td>{rt("1. I NP")}</td><td>{rt("Sjekk lengde, endepunkter, kanter og at ingen node gjentas. En enkel sti har høyst $|V|$ noder, så sertifikatet og sjekken har polynomisk størrelse og tid.")}</td></tr>
                <tr><td>{rt("2. Kjent")}</td><td>{rt("[[pink:HAM-CYCLE]] brukes i lysarkene som kjent NP-komplett problem (side 55: «velkjent vanskelig»).")}</td></tr>
                <tr><td>{rt("3. Reduksjon")}</td><td>{rt("HAS-HAM-CYCLE lager $G'$ med en ekstra node $u'$. Etter linje 2 er $|G.V|$ én større, så $k = |G.V| - 1$ blir antall kanter i en sti som besøker alle nodene (linje 1–6).")}</td></tr>
                <tr><td>{rt("4. Korrekt")}</td><td>{rt("$G$ har en hamiltonsykel, hvis og bare hvis $G'$ har en enkel sti fra $u$ til $u'$ med $k$ kanter. Åpne en hamiltonsykel ved å la siste kant ende i kopien. Omvendt bruker stien alle nodene, og vi lukker sykelen ved å slå sammen endepunktene.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Konklusjon:</b> {rt("LONG-PATH er i NP og NP-hard, altså NP-komplett.")}</div>
            <h3>Vanlige feilslutninger</h3>
            <table className="tab">
              <thead><tr><th>Feil</th><th>Hvorfor det er feil</th></tr></thead>
              <tbody>
                <tr><td>{rt("Vi reduserer fra vårt problem til et kjent NPC-problem.")}</td><td>{rt("Det viser ingenting om vårt problem. Retningen er motsatt av det vi trenger.")}</td></tr>
                <tr><td>{rt("Vi har vist at problemet er i NP, så er det NP-komplett.")}</td><td>{rt("NP-hardhet mangler. NP-komplett krever begge deler.")}</td></tr>
                <tr><td>{rt("Reduksjonen er rask, så den er riktig.")}</td><td>{rt("Svaret må bevares i begge retninger: ja til ja, og nei til nei.")}</td></tr>
                <tr><td>{rt("Vi har vist at problemet er NP-hardt, så det kan ikke løses raskt.")}</td><td>{rt("Det er ikke bevist. Ingen har vist at P ≠ NP.")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Viktig:</b> {rt("å vise at reduksjonen er rask er ikke nok. Du må også vise at svaret bevares i begge retninger.")}</div>
            <ExamSection ids={["e18a-5"]} title="Eksamensoppgave: NP-kompletthet med én reduksjon" />
            <ExamSection ids={["e25d-20", "e26a-12", "e23a-6"]} title="Eksamensoppgaver: NP-hardhet, NP-kompletthet og P = NP" />
            <ExamSection ids={["ov13-2", "ov13-3", "ov13-4", "ov13-12", "ov13-20", "ov13-21"]} title="Øving 13: NP-hardhet, NP-kompletthet og ett reduksjonsbevis" />
            <h3>Hva vet vi, og hva er åpent?</h3>
            <table className="tab">
              <thead><tr><th>Kjent</th><th>Åpent</th></tr></thead>
              <tbody>
                <tr><td>{rt("$P \\subseteq NP$")}</td><td>{rt("Er $P = NP$?")}</td></tr>
                <tr><td>{rt("$P \\subseteq co\\text{-}NP$")}</td><td>{rt("Er $NP = co\\text{-}NP$?")}</td></tr>
                <tr><td>{rt("Hvis ett NP-komplett problem er i P, er $P = NP$.")}</td><td>{rt("Finnes det problemer som verken er i P eller NP-komplette?")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Viktig:</b> {rt("ingen har bevist $P = NP$ eller $P \\neq NP$. Den konvensjonelle hypotesen er at $P \\neq NP$. Vi kan derfor ikke si at et NP-komplett problem er umulig å løse raskt. Vi kan bare si at ingen har klart det.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("NP-komplett = NP-hard + i NP. Derfor er det både en øvre grense (i NP) og en nedre grense (NP-hard).")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Nyansering", C: function T13t4() {
        return (
          <div className="n13">
            <N13Style />
            <p>{rt("Relasjonen går fra input til output. Et [[blue:søkeproblem]] vil finne output. Beslutningsproblemet spør: eksisterer output? Relasjonen kalles en [[blue:vitnerelasjon]] for beslutningsproblemet, og output er vitnet.")}</p>
            <N13TypesFig />
            <div className="rule"><b>Terskling:</b> {rt("optimering blir til beslutning ved å spørre: finnes det en løsning med verdi minst $k$ (maksimering), eller høyst $k$ (minimering)?")}</div>
            <div className="rule"><b>Terskling vha. optimering:</b> {rt("løs optimeringsproblemet, og sjekk om den beste løsningen er god nok.")}</div>
            <div className="rule"><b>Optimering vha. terskling:</b> {rt("prøv flere terskler. For heltallsverdier mellom $L$ og $U$ finner binærsøk optimal verdi med $O(\\lg(U-L+1)+1)$ spørsmål. Hvis selve løsningen ønskes, bruk søk ved den optimale terskelen.")}</div>
            <h3>Optimering vha. terskling: binærsøk på verdiområdet</h3>
            <N13TersklingSim />
            <div className="warn"><b>Snubletråd:</b> {rt("NP-definisjonen gjelder beslutningsproblemer. Vi bruker tersklingsproblemet når vi snakker om NP-kompletthet for et optimeringsproblem.")}</div>
            <h3>Søk vha. beslutning</h3>
            <p>{rt("Bygg løsningen ett steg om gangen. For hvert steg prøver vi hvert valg, og spør beslutningsproblemet om den delvise løsningen kan fullføres.")}</p>
            <PseudoBlock title="FIND-PATH(G, s, t, k) (lysark 173)" lines={N13_FIND_PATH_K} />
            <PseudoBlock title="FIND-SHORTEST-PATH(G, s, t) (lysark 174)" lines={N13_FIND_SHORTEST} />
            <p className="small muted">{rt("FIND-SHORTEST-PATH prøver $k = 0, 1, \\ldots, |G.V| - 1$. Det er polynomisk mange forsøk, fordi verdiene er antall kanter. Lysark 175: binærsøk i verdiområdet er raskere, og fungerer også når verdiområdet er eksponentielt stort.")}</p>
            <PseudoBlock title="FIND-SHORTEST-WEIGHTED-PATH(G, w, s, t) (lysark 176)" lines={N13_FIND_WEIGHTED} />
            <PseudoBlock title="FIND-PATH(G, s, t) (lysark 178)" lines={N13_FIND_PATH_REC} />
            <p className="small muted">{rt("Skissen trenger en stopp ved målet og må fjerne brukte noder fra neste delproblem. Ellers kan den gå i ring. Ved vektsøk i intervallet fra 0 forutsetter vi ikke-negative heltallsvekter og en kjent sti som øvre grense.")}</p>
            <h3>Søk og beslutning er like vanskelige for NP-komplette problemer</h3>
            <p>{rt("For en NP-komplett beslutning kan vi finne løsningen med beslutningsproblemet: prøv hvert valg, og sjekk om den delvise løsningen kan fullføres.")}</p>
            <ol className="plain">
              <li>{rt("Er dette en løsning? Det blir polynomisk.")}</li>
              <li>{rt("Kan den delvise løsningen fullføres slik? Bruk samme verifikasjonsalgoritme.")}</li>
              <li>{rt("Kan den delvise løsningen fullføres? Det er altså i NP.")}</li>
              <li>{rt("Søket kan dermed reduseres til beslutningsproblemet.")}</li>
            </ol>
            <div className="rule"><b>Søkeproblemer i NP:</b> {rt("et søkeproblem er NP-hardt hvis beslutningsproblemet er NP-hardt. Det tilsvarer at beslutningsproblemet er NP-komplett. Her bruker vi polynomisk mange beslutningskall.")}</div>
            <div className="warn"><b>Faktorisering:</b> {rt("beslutningsproblemet «finnes en faktorisering?» er i P, men vi har ingen polynomisk løsning for søkeproblemet. Om faktorisering var NP-hardt, ville $P = NP$. Det er ikke kjent, og vi tror ikke at det gjelder.")}</div>
            <h3>Optimering og beslutning: MAX-CLIQUE og CLIQUE</h3>
            <div className="rule"><b>Optimering og beslutning:</b> {rt("MAX-CLIQUE (finn den største klikken) er et [[amber:optimeringsproblem]]. CLIQUE (finnes det en klikk med minst $k$ noder?) er [[pink:beslutningsproblemet]]. Det er CLIQUE som er NP-komplett og ligger i figuren.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("MAX-CLIQUE er NP-hardt, men det er ikke et språk, så det ligger ikke i NP. NP-hard betyr ikke at problemet er i NP.")}</div>
            <ExamSection ids={["ov13-6", "ov13-16", "ov13-17"]} title="Øving 13: optimering, terskling og søk" />
            <div className="rule"><b>Huskeregel:</b> {rt("Sammenlign de tilhørende problemene: bruk terskling for optimering og spørsmål om fullføring for å finne en løsning.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "Oppfyllbarhet", C: function T13t5() {
        return (
          <div className="n13">
            <N13Style />
            <p>{rt("Historisk er dette egentlig logisk oppfyllbarhet. Vi begynner med kretsversjonen, som i læreboka: CIRCUIT-SAT.")}</p>
            <p>{rt("En boolsk krets er porter (AND, OR og NOT) koblet sammen. Hvert signal er 0 eller 1. Under er en krets med inngangene $x_1$ og $x_2$.")}</p>
            <N13CircuitFig />
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("finnes det en inngang som gjør at utgangen $y$ er 1?")}</div>
            <div className="rule"><b>Verifikasjon:</b> {rt("sertifikatet er inngangsverdiene. Vi simulerer kretsen gate for gate, og sjekker at utgangen er 1. Det er polynomisk.")}</div>
            <h3>Cook-Levin: alt i NP reduserer til CIRCUIT-SAT</h3>
            <p>{rt("Ta et vilkårlig språk $L$ i NP med verifikasjonsalgoritmen $A$. Vi bygger en krets som simulerer $A$, med $x$ låst og $y$ fri. Da er kretsen tilfredsstillbar hvis og bare hvis $x \\in L$.")}</p>
            <N13CookFig />
            <div className="rule"><b>Konsekvens:</b> {rt("reduksjonen er polynomisk, fordi kretsen bare har polynomisk mange porter. Dermed er [[pink:CIRCUIT-SAT]] NP-hard, og siden det er i NP, er det NP-komplett.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("Her vises NP-hardhet direkte fra en vilkårlig NP-verifikator. I forelesning 14 brukes allerede kjente NP-komplette problemer som utgangspunkt for konkrete NP-kompletthetsbevis.")}</div>
            <div className="rule"><b>Pensum:</b> {rt("du trenger ideen i beviset, ikke alle detaljene. Maskinmodellen og konfigurasjonene er ikke nødvendig å kunne utenat.")}</div>
          </div>
        );
      }
    },
    {
      id: 6, title: "Eksamensrepetisjon", C: function T13t6() {
        return (
          <div className="n13">
            <N13Style />
            <p className="small muted">{rt("Oppsummeringen under er ikke en del av lysarkene. Den samler begrepene fra temaene 1–5.")}</p>
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>{rt("[[blue:Instans $x$]]")}</b></td><td>{rt("ett konkret input til problemet.")}</td></tr>
                <tr><td><b>Beslutning</b></td><td>{rt("ja eller nei. Søk: finn en løsning. Optimering: finn den beste.")}</td></tr>
                <tr><td><b>{rt("[[blue:Sertifikat]]")}</b></td><td>{rt("bevis på ja-svar, som kan sjekkes raskt.")}</td></tr>
                <tr><td><b>{rt("Reduksjon $f$")}</b></td><td>{rt("oversetter $x$ i $A$ til $f(x)$ i $B$, polynomisk, med $x \\in A$ hvis og bare hvis $f(x) \\in B$.")}</td></tr>
                <tr><td><b>Pseudopolynomisk</b></td><td>{rt("polynomisk i tallverdier, men ikke i antall bits.")}</td></tr>
              </tbody>
            </table>
            <h3>Klasser</h3>
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Kjennetegn</th><th>Merk</th></tr></thead>
              <tbody>
                <tr><td><b>{rt("[[green:P]]")}</b></td><td>{rt("avgjøres raskt")}</td><td>{rt("$P \\subseteq NP$, $P \\subseteq co\\text{-}NP$")}</td></tr>
                <tr><td><b>{rt("[[blue:NP]]")}</b></td><td>{rt("ja-svar kan sjekkes raskt")}</td><td>{rt("$P = NP$ er åpent")}</td></tr>
                <tr><td><b>{rt("[[amber:NP-hard]]")}</b></td><td>{rt("alt i NP reduserer til den")}</td><td>{rt("trenger ikke å være i NP")}</td></tr>
                <tr><td><b>{rt("[[pink:NP-komplett]]")}</b></td><td>{rt("NP-hard og i NP")}</td><td>{rt("ett i P gir $P = NP$")}</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Vis NP:</b> {rt("finn sertifikat og sjekk det raskt.")}</li>
              <li><b>Vis NP-hardhet:</b> {rt("reduser fra et kjent NPC-problem [[pink:$A$]] til [[amber:$B$]].")}</li>
              <li><b>Kontroller:</b> {rt("reduksjonen er polynomisk, og svaret bevares i begge retninger.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Retning:</b> {rt("reduser fra det kjente vanskelige problemet til det nye, ikke omvendt. Reduksjon fra B til A gir ikke at A er enklere.")}</li>
              <li><b>Input:</b> {rt("$n \\cdot W$ er ikke polynomisk. Tall må måles i bits.")}</li>
              <li><b>NP:</b> {rt("NP betyr å sjekke ja-svar raskt, ikke å finne dem raskt.")}</li>
              <li><b>P = NP:</b> {rt("dette er åpent. Ikke bruk det som om det var bevist.")}</li>
              <li><b>NP-hard:</b> {rt("NP-hard betyr ikke at problemet er i NP.")}</li>
            </ul>
            <p className="small muted">{rt("Øving 13: kortene er fordelt under temaene 1–4. Spørsmål 1 (refleksjon), 8 (kodeoppgave TSP), 10 og 11 (lange kodekonstruksjoner), 13 (formelle språk) og 22 («alle riktige») har ikke kort. Løsningene står i lf-13.")}</p>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_13 = LECTURE13;
