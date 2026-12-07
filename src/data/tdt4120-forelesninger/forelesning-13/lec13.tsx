// @ts-nocheck: Fjernes når modulen er typesatt.
// ---------- Forelesning 13: NP-kompletthet ----------
// Pensum: CLRS 4. utg. kap. 34.1–34.3 (s. 1048–1071), pensumheftet appendiks E (ryggsekk). Appendiks B.2 er støtte.
// Læringsmål M1–M12 står i laeringsmal.ts og er ordrett fra pensumheftet 2026.
// Kilde for pseudokode og figurer: forelesningslysarkene for forelesning 13 (242 lysark). VERIFY-pseudokoden er lysark 89 og 115, søk er lysark 173–178.
// Lysark 115 sjekker ikke at stien er enkel. Vår utvidelse for det står merket i N13_VERIFY_LONG.
// HAS-LONG-PATH er en svart boks i lysark 59–70. Vi bruker bare at den svarer riktig.
import { ExamSection, rt } from "../shared/felles-komponenter";
import { PseudoBlock } from "../forelesning-02a/lec2a";
import { N13KisteSim, N13UniversalSim, N13MatchSim, N13TersklingSim } from "./lec13-animasjoner";
import { Sim13, Graf13 } from "./lec13-sim";
import {
  N13_NODES, N13_EDGES, N13_HAM_NODES, N13_HAM_ALL,
  N13TypesFig, N13CertFig, N13EncodingFig, N13BitsFig, N13Scenarier, N13ReduksjonFlyt, N13RetningFig,
  N13BevisFig, N13CircuitFig, N13CookFig, N13KlasseFig, N13ReduksjonTyperFig,
  N13_NODES8, N13_EDGES8,
} from "./lec13-figurer";
export { N13_NODES, N13_EDGES, N13_HAM_NODES, N13_HAM_ALL };

// ---------- Pseudokode fra forelesningslysarkene ----------
// Tittelen står i PseudoBlock.title, så linjene er nummerert 1, 2, 3 … som på lysarkene.
export const N13_HAS_SHORT = [
  "BFS(G, u)",
  "return v.d ≤ k"
];
export const N13_FIND_PATH_K = [
  "// TODO: Find shortest path p from s to t",
  "if the length of p is at most k",
  "  return p",
  "else return NIL"
];
export const N13_FIND_SHORTEST = [
  "for k = 0 to |G.V| − 1",
  "  // TODO: Find a path p with length ≤ k from s to t",
  "  if p ≠ NIL",
  "    return p"
];
export const N13_FIND_WEIGHTED = [
  "let p be some path s ⇝ t",
  "lo, hi = 0, w(p)",
  "while lo < hi",
  "  k = ⌊(lo + hi)/2⌋",
  "  // TODO: Find a path q with w(q) ≤ k",
  "  if q ≠ NIL",
  "    p, hi = q, k",
  "  else lo = k + 1",
  "return p"
];
// Pensumheftet, B.2. Lysark 178 mangler testen s == t og G − s.
export const N13_FIND_PATH_REC = [
  "if s == t",
  "  return ⟨s⟩",
  "for each vertex v in G.Adj[s]",
  "  // TODO: Is there a path from v to t in G − s?",
  "  if there is such a path",
  "    p = FIND-PATH(G − s, v, t)",
  "    return ⟨s, p₁, . . .⟩",
  "return NIL"
];
export const N13_HAM_REDUCTION = [
  "choose some vertex u",
  "add a new vertex u'",
  "for each vertex v in G.Adj[u]",
  "  add the edge (u', v)",
  "k = |G.V| − 1",
  "return HAS-LONG-PATH(G, u, u', k)"
];
export const N13_VERIFY_SHORT = [
  "if n − 1 > k",
  "  return FALSE",
  "if p[1] ≠ u or p[n] ≠ v",
  "  return FALSE",
  "for i = 1 to n − 1",
  "  if (p[i], p[i + 1]) ∉ G.E",
  "    return FALSE",
  "return TRUE"
];
// Lysark 115 har bare lengde, endepunkter og kanter. Linjene merket «utvidelse» er våre: en lang sti må være enkel.
export const N13_VERIFY_LONG = [
  "if n − 1 < k",
  "  return FALSE",
  "if p[1] ≠ u or p[n] ≠ v",
  "  return FALSE",
  "for i = 1 to n − 1",
  "  if (p[i], p[i + 1]) ∉ G.E",
  "    return FALSE",
  "// utvidelse: stien må være enkel",
  "for i = 1 to n − 1",
  "  for j = i + 1 to n",
  "    if p[i] = p[j]",
  "      return FALSE",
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
            <div className="rule"><b>Må kunne:</b> {rt("definisjonene av P, NP, co-NP, NP-hard og NP-komplett, og at en polynomisk reduksjon bevarer svaret.")}</div>
            <div className="rule"><b>Må forstå:</b> {rt("koding av instanser (M1), konkret og abstrakt (M3), relativ vanskegrad (M6) og hvorfor binær ryggsekk ikke er polynomisk (M2).")}</div>
            <p>{rt("Vi har brukt reduksjoner til å løse problemer. Nå bruker vi dem til å sammenligne vanskelighet: vi reduserer [[pink:fra et problem vi vet er vanskelig]] til et nytt problem, for å vise at det nye er minst like vanskelig.")}</p>
            <h3>Hvorfor sammenligne, og ikke måle absolutt?</h3>
            <p>{rt("Den [[blue:absolutte vanskegraden]] til et problem er mest av teoretisk interesse. I praksis sammenligner vi problemer: vi viser at ett problem er minst like vanskelig som et annet.")}</p>
            <h3>Tre slags reduksjoner (fra forelesning 2)</h3>
            <p>{rt("Cook-reduksjonen (Turing) er den generelle: algoritmen for $X$ kan kalle en algoritme for $Y$ flere ganger. Levin-reduksjonen gjelder søkeproblemer: den oversetter også løsninger tilbake. Karp-reduksjonen bruker ett kall, og svaret må bevares.")}</p>
            <N13ReduksjonTyperFig />
            <div className="rule"><b>Hvilken brukes?</b> {rt("i denne forelesningen er det Karp-reduksjoner for beslutningsproblemer, og Levin-reduksjoner for søkeproblemer (tema 4). Turing-reduksjoner brukes ikke til å definere NP-kompletthet her.")}</div>
            <h3>Skattekistene: å redusere er å sammenligne</h3>
            <p>{rt("Hvis nøkkelen til [[pink:$A$]] ligger inne i [[amber:$B$]], kan vi åpne $A$ ved å åpne $B$. Da er $A$ ikke vanskeligere enn $B$.")}</p>
            <N13KisteSim />
            <N13RetningFig />
            <h3>Retningen avgjør hva vi kan si</h3>
            <table className="tab">
              <thead><tr><th>Reduksjon</th><th>Hva den forteller oss</th></tr></thead>
              <tbody>
                <tr><td>{rt("Til noe [[green:enkelt]]")}</td><td>{rt("nyttig: vi kan løse problemet ved å løse det enkle.")}</td></tr>
                <tr><td>{rt("Fra noe [[pink:vanskelig]]")}</td><td>{rt("informativt: vi får en nedre grense for vanskeligheten.")}</td></tr>
                <tr><td>{rt("Fra noe enkelt, eller til noe vanskelig")}</td><td>{rt("sier nesten ingenting om hvor vanskelig problemet er.")}</td></tr>
              </tbody>
            </table>
            <N13ReduksjonFlyt />
            <div className="rule"><b>Polynomisk reduksjon:</b> {rt("$A \\leq_P B$ betyr at vi kan oversette en instans $x$ av $A$ til en instans [[brown:$f(x)$]] av $B$ i polynomisk tid, slik at $x \\in A$ hvis og bare hvis $f(x) \\in B$.")}</div>
            <div className="rule"><b>Konsekvenser:</b> {rt("hvis $B$ er raskt, er $A$ raskt (oversett og kjør $B$). Hvis $A$ er vanskelig, er $B$ minst like vanskelig.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("for å vise at $B$ er vanskelig, reduser [[pink:fra]] et kjent vanskelig problem [[pink:$A$]] [[amber:til]] $B$. Å redusere fra $B$ til et kjent problem sier ingenting om $B$.")}</div>
            <h3>Beslutning er ikke vanskeligere enn optimering</h3>
            <p>{rt("Å finne en kort sti er ikke vanskeligere enn å finne den korteste. Beslutningsproblemet løses med BFS: vi finner $v.d$ fra $u$, og sjekker om den er høyst $k$.")}</p>
            <PseudoBlock title="HAS-SHORT-PATH(G, u, v, k) (lysark 25)" lines={N13_HAS_SHORT} />
            <h3>Eksempel: BFS-avstander (lysark 25–28)</h3>
            <p>{rt("BFS setter $v.d$ til lengden av korteste sti fra $u$. Her er $u = 3$ og $v = 8$. Node 3 har $v.d = 0$, nodene 1 og 4 har 1, nodene 2, 5 og 6 har 2, og nodene 7 og 8 har 3.")}</p>
            <Graf13 nodes={N13_NODES8} edges={N13_EDGES8} nodeRole={{ "3": "u", "8": "v" }} aria="Graf med 8 noder. Node 3 er startnoden u, og node 8 er målnoden v." />
            <p>{rt("Med $k = 4$ er $v.d = 3 \\leq 4$, så svaret er ja. Med $k = 2$ er $v.d = 3 > 2$, så svaret er nei.")}</p>
            <h3>Eksempel: HAM-CYCLE til LONG-PATH</h3>
            <p>{rt("LONG-PATH spør: finnes det en enkel sti fra $u$ til $v$ med minst $k$ kanter? Lysarkene (59–72) viser at HAM-CYCLE kan reduseres til LONG-PATH. Eksamen kan teste denne typen reduksjon på et nytt problem, så vi går gjennom den.")}</p>
            <PseudoBlock title="HAS-HAM-CYCLE(G) (lysark 60–69, med u' for den nye noden)" lines={N13_HAM_REDUCTION} />
            <N13HamSim />
            <div className="rule"><b>Hva vi viser:</b> {rt("reduksjonen er polynomisk og bevarer svaret, så $\\text{HAM-CYCLE} \\leq_P \\text{LONG-PATH}$. LONG-PATH er minst like vanskelig som HAM-CYCLE.")}</div>
            <div className="warn"><b>Motsatt retning:</b> {rt("den krever en egen reduksjon. Vi har bare vist én retning.")}</div>
            <ExamSection ids={["e21a-9", "e24a-ab", "e24d-13"]} title="Eksamensoppgaver: reduksjonsretning og hva vi kan konkludere" />
            <ExamSection ids={["ov13-15"]} title="Øving 13: reduksjon mellom NP og NP-hard" />
            <div className="rule"><b>Huskeregel:</b> {rt("for å vise at [[amber:$B$]] er NP-hard, reduser fra et [[pink:$A$]] som allerede er NP-hardt: $A \\leq_P B$.")}</div>
            <h3>Eksempel: MATCH til HAM-CYCLE</h3>
            <p>{rt("Lysarkene (74–84) viser motsatt vei i samme eksempel: [[blue:MATCH]] (perfekt matching i en bipartitt graf) reduseres til HAM-CYCLE. Da kan MATCH ikke være vanskeligere enn HAM-CYCLE. Det er en reduksjon fra et enkelt problem, og den sier lite om vanskeligheten til HAM-CYCLE.")}</p>
            <N13MatchSim />
            <h3>Input og koding (M1, M3)</h3>
            <div className="rule"><b>Konkret problem:</b> {rt("instansene er binærstrenger, og kjøretiden måles i lengden av strengen.")}</div>
            <div className="rule"><b>Abstrakt problem:</b> {rt("instansene er objekter, for eksempel grafer. Vi må velge en [[brown:koding]] før vi kan måle tid.")}</div>
            <N13EncodingFig />
            <h3>Ryggsekk: polynomisk i tall, men ikke i bits (M2, appendiks E)</h3>
            <p>{rt("0-1-ryggsekken med $n$ gjenstander og kapasitet $W$ kan løses med dynamisk programmering på tid $\\Theta(nW)$. Tallet $W$ trenger bare $\\lg W$ bits, så $nW$ er eksponentielt stort i forhold til input.")}</p>
            <N13BitsFig />
            <div className="rule"><b>Pseudopolynomisk:</b> {rt("polynomisk i tallverdiene, men ikke i antall bits.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("et stort tall er ikke et stort input, men et stort tall har mange bits. Analysen må alltid måles i bits.")}</div>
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
            <p>{rt("NP er klassen der [[blue:ja-svar]] kan [[blue:sjekkes raskt]] med et [[blue:sertifikat]]. Sertifikatet kan være hva som helst, så lenge verifikasjonen er polynomisk. Det er å sjekke, ikke å finne.")}</p>
            <N13CertFig />
            <N13VerifySim />
            <h3>Verifikasjonsalgoritmen</h3>
            <PseudoBlock title="VERIFY-SHORT-PATH(G, u, v, k; p, n) (lysark 89 og 115)" lines={N13_VERIFY_SHORT} />
            <PseudoBlock title="VERIFY-LONG-PATH(G, u, v, k; p, n) (lysark 115, med enkel-sti-sjekk)" lines={N13_VERIFY_LONG} />
            <p>{rt("Det er like lett å verifisere en lang sti som en kort sti, og de fleste problemer av praktisk betydning er av denne typen.")}</p>
            <div className="warn"><b>Viktig:</b> {rt("lysark 115 sjekker ikke at stien er enkel. Linjene merket «utvidelse» er våre. Uten dem godtar verifikatoren en sti som går i ring, og det er ikke et gyldig sertifikat for LONG-PATH.")}</div>
            <h3>Eksempel: sertifikat i en 8-noders graf (lysark 97–112)</h3>
            <p>{rt("Vi har $u = 3$, $v = 8$ og $k = 3$. Et sertifikat er en sti $p$ med $n$ noder. Linje 1 sjekker at $n - 1 \\leq k$, og linje 3 sjekker at endepunktene er $u$ og $v$. Linjene 5–7 sjekker kantene.")}</p>
            <div className="rule"><b>Sti 3–4–8 gir nei:</b> {rt("endepunktene er riktige, men kanten $(4, 8)$ finnes ikke i grafen. Linje 7 returnerer FALSE.")}</div>
            <Graf13 nodes={N13_NODES8} edges={[["1", "2"], ["1", "3"], ["3", "4", "cert"], ["4", "8", "bad"], ["4", "5"], ["4", "6"], ["5", "6"], ["5", "7"], ["6", "7"], ["6", "8"], ["7", "8"]]} nodeRole={{ "3": "u", "8": "v" }} aria="Graf med 8 noder og sti 3–4–8. Den stiplede kanten fra 4 til 8 finnes ikke i grafen." />
            <div className="rule"><b>Sti 3–4–6–8 gir ja:</b> {rt("alle kantene finnes, og $n - 1 = 3 \\leq k$. Algoritmen returnerer TRUE.")}</div>
            <Graf13 nodes={N13_NODES8} edges={[["1", "2"], ["1", "3"], ["3", "4", "ok"], ["4", "6", "ok"], ["6", "8", "ok"], ["4", "5"], ["5", "6"], ["5", "7"], ["6", "7"], ["7", "8"]]} nodeRole={{ "3": "u", "8": "v" }} aria="Graf med 8 noder og sti 3–4–6–8, der alle kantene er godkjent." />
            <ExamSection ids={["e22a-8", "e19a-gl", "e17a-10"]} title="Eksamensoppgaver: sertifikater, verifisering og co-NP" />
            <h3>Formelt språk (M4)</h3>
            <p>{rt("Et beslutningsproblem $Q$ med instanser i $\\Sigma^*$, der $\\Sigma = \\{0,1\\}$, kan beskrives som språket $L = \\{x \\in \\Sigma^* : Q(x) = 1\\}$. Instansen $x$ hører til språket hvis og bare hvis svaret er ja.")}</p>
            <h3>P, NP og co-NP (M5)</h3>
            <N13Legend />
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Betydning</th><th>Eksempel</th></tr></thead>
              <tbody>
                <tr><td>{rt("[[green:$P$]]")}</td><td>{rt("ja/nei kan avgjøres raskt")}</td><td>{rt("finnes en sti med $\\leq k$ kanter?")}</td></tr>
                <tr><td>{rt("[[blue:$NP$]]")}</td><td>{rt("ja-svar kan sjekkes raskt")}</td><td>{rt("finnes en hamiltonsykel?")}</td></tr>
                <tr><td>{rt("[[purple:co-$NP$]]")}</td><td>{rt("nei-svar kan sjekkes raskt")}</td><td>{rt("finnes ingen hamiltonsykel?")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Hvordan de henger sammen:</b> {rt("$P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$. Vi kan ignorere sertifikatet og løse problemet direkte. Figuren i tema 3 viser hvordan klassene ligger i forhold til hverandre.")}</div>
            <div className="warn"><b>NP betyr ikke «ikke polynomisk»:</b> {rt("problemer i $P$ er også i NP. For eksempel er 2-SAT (kan en 2-CNF-formel oppfylles?) i P, og da er det også i NP.")}</div>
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
            <p>{rt("En [[pink:NP-hard]] $B$ er minst like vanskelig som alt i NP: alt i NP reduserer til $B$. Hvis $B$ også er i NP, er $B$ [[pink:NP-komplett]]. NP-hard trenger ikke være i NP.")}</p>
            <N13UniversalSim />
            <N13KlasseFig />
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Betydning</th><th>Merk</th></tr></thead>
              <tbody>
                <tr><td>{rt("[[amber:NP-hard]]")}</td><td>{rt("minst like vanskelig som alt i NP")}</td><td>{rt("trenger ikke å ligge i NP, for eksempel stopp-problemet")}</td></tr>
                <tr><td>{rt("[[pink:NP-komplett]]")}</td><td>{rt("NP-hard og i NP")}</td><td>{rt("både en øvre grense (i NP) og en nedre grense (NP-hard)")}</td></tr>
              </tbody>
            </table>
            <N13Scenarier />
            <h3>Konvensjonell hypotese (M9)</h3>
            <div className="rule"><b>Hypotesen:</b> {rt("de fleste tror at $P \\neq NP$. Det er ikke bevist. Ikke bruk $P = NP$ som et bevist faktum.")}</div>
            <div className="rule"><b>{rt("Hvis $P = NP$:")}</b> {rt("alle ikke-trivielle språk i $P$ er NP-komplette. Dette følger av CLRS øvelse 34.3-6, der $\\emptyset$ og $\\{0,1\\}^*$ er de eneste språkene i $P$ som ikke er komplette for $P$.")}</div>
            <div className="rule"><b>{rt("Hvis $P \\neq NP$:")}</b> {rt("ingen NP-komplett språk er i $P$. Da er $P$ og NPC disjunkte.")}</div>
            <div className="rule"><b>{rt("Hvorfor $P = NP$ følger:")}</b> {rt("reduksjonene er polynomiske og bevarer svaret. Hvis ett NP-komplett problem kan løses i polynomisk tid, kan alt i NP løses i polynomisk tid ved å oversette til det problemet (lysark 145–149).")}</div>
            <div className="warn"><b>Karp-reduksjoner:</b> {rt("fra et ikke-trivielt språk kan vi ikke redusere til $\\emptyset$ eller $\\Sigma^*$. Derfor står de utenfor NP-hard.")}</div>
            <h3>Bevis for NP-kompletthet: fast fremgangsmåte</h3>
            <N13BevisFig />
            <div className="rule"><b>Hvorfor reduserer vi fra et kjent NPC-problem?</b> {rt("Alt i NP reduserer til det kjente problemet, og reduksjon er transitiv. Da reduserer alt i NP også til vårt problem.")}</div>
            <h3>Eksempel: LONG-PATH er NP-komplett</h3>
            <table className="tab">
              <thead><tr><th>Steg</th><th>Hva vi gjør</th></tr></thead>
              <tbody>
                <tr><td>{rt("1. I NP")}</td><td>{rt("VERIFY-LONG-PATH sjekker lengde, endepunkter, kanter og at ingen node gjentas (hele pseudokoden). En enkel sti har høyst $|V|$ noder, så sertifikatet er polynomisk.")}</td></tr>
                <tr><td>{rt("2. Kjent")}</td><td>{rt("[[pink:HAM-CYCLE]] er NP-komplett (pensum, N2 i forelesning 14). Lysark 55 kaller det «velkjent vanskelig».")}</td></tr>
                <tr><td>{rt("3. Reduksjon")}</td><td>{rt("HAS-HAM-CYCLE lager $G'$ med en ekstra node $u'$. Etter linje 2 har $G'$ én node mer, så $k = |G.V| - 1$ blir antall kanter i en sti som besøker alle nodene (linje 1–6).")}</td></tr>
                <tr><td>{rt("4. Korrekt")}</td><td>{rt("$G$ har en hamiltonsykel hvis og bare hvis $G'$ har en enkel sti fra $u$ til $u'$ med $k$ kanter. Sykelen åpnes ved kopien, og stien lukkes ved å slå sammen endepunktene.")}</td></tr>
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
            <ExamSection ids={["e18a-5", "e23a-6", "e26a-12"]} title="Eksamensoppgaver: NP-kompletthet, NP-hardhet og P = NP" />
            <ExamSection ids={["e25d-20"]} title="Eksamensoppgave: NP-hardhet avhenger av problemet, ikke bare av navnet" />
            <ExamSection ids={["ov13-2", "ov13-3", "ov13-4", "ov13-12", "ov13-20", "ov13-21"]} title="Øving 13: NP-hardhet, NP-kompletthet og ett reduksjonsbevis" />
            <h3>Hva vet vi, og hva er åpent?</h3>
            <table className="tab">
              <thead><tr><th>Kjent</th><th>Åpent</th></tr></thead>
              <tbody>
                <tr><td>{rt("$P \\subseteq NP$")}</td><td>{rt("Er $P = NP$?")}</td></tr>
                <tr><td>{rt("$P \\subseteq co\\text{-}NP$")}</td><td>{rt("Er $NP = co\\text{-}NP$?")}</td></tr>
                <tr><td>{rt("Hvis ett NP-komplett problem er i P, er $P = NP$.")}</td><td>{rt("Finnes det problemer som verken er i P eller NP-komplette? (lysark 134, ikke i CLRS 34.1–34.3)")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Viktig:</b> {rt("ingen har bevist $P = NP$ eller $P \\neq NP$. Vi kan ikke si at et NP-komplett problem er umulig å løse raskt. Vi kan bare si at ingen har klart det.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("NP-komplett = NP-hard + i NP. Det gir både en øvre grense (i NP) og en nedre grense (NP-hard).")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Nyansering", C: function T13t4() {
        return (
          <div className="n13">
            <N13Style />
            <p>{rt("Et [[blue:søkeproblem]] finner output. Beslutningsproblemet spør om output finnes. Relasjonen mellom input og output kalles en [[blue:vitnerelasjon]] for beslutningsproblemet, og output er vitnet.")}</p>
            <N13TypesFig />
            <h3>Optimering og terskling (M10)</h3>
            <div className="rule"><b>Terskling fra optimering:</b> {rt("løs optimeringsproblemet, og sjekk om den beste løsningen er god nok.")}</div>
            <div className="rule"><b>Optimering fra terskling:</b> {rt("prøv flere terskler med binærsøk. Det krever at grensene har polynomisk bitlengde, og gir $O(\\lg(U-L+1))$ spørsmål.")}</div>
            <N13TersklingSim />
            <div className="warn"><b>Snubletråd:</b> {rt("NP-kompletthet gjelder beslutningsproblemer. For et optimeringsproblem bruker vi tersklingsproblemet.")}</div>
            <h3>Søk og beslutning (M11)</h3>
            <p>{rt("Søk fra beslutning: bygg løsningen ett steg om gangen. For hvert valg spør vi beslutningsproblemet: kan den delvise løsningen fullføres? Eksempelet under finner en enkel sti ved å prøve naboer og fjerne brukte noder.")}</p>
            <PseudoBlock title="FIND-PATH(G, s, t, k) (lysark 173)" lines={N13_FIND_PATH_K} />
            <PseudoBlock title="FIND-SHORTEST-PATH(G, s, t) (lysark 174)" lines={N13_FIND_SHORTEST} />
            <p className="small muted">{rt("FIND-SHORTEST-PATH prøver $k = 0, 1, \\ldots, |G.V| - 1$, som er polynomisk mange forsøk fordi verdiene er antall kanter. Binærsøk i verdiområdet er raskere, og fungerer også når verdiområdet er eksponentielt stort (lysark 175).")}</p>
            <PseudoBlock title="FIND-SHORTEST-WEIGHTED-PATH(G, w, s, t) (lysark 176)" lines={N13_FIND_WEIGHTED} />
            <PseudoBlock title="FIND-PATH(G, s, t) (pensum B.2)" lines={N13_FIND_PATH_REC} />
            <p className="small muted">{rt("$G - s$ er grafen uten noden $s$ og kantene til og fra den. Uten dette kan rekursjonen gå i ring: har vi kantene $s \\to a$, $a \\to s$ og $s \\to t$, og prøver $a$ først, så kan $a$ nå $t$ via $s$, og vi går $s, a, s, a, \\ldots$ Lysark 178 viser en kortere versjon uten $G - s$ og uten testen $s = t$.")}</p>
            <p>{rt("Beslutning fra søk: et søkeprogram løser beslutningsproblemet direkte, så beslutning er ikke vanskeligere enn søk. Motsatt vei krever at fullføringsspørsmålet er i NP, og da kan vi reduserere søk til beslutning.")}</p>
            <ol className="plain">
              <li>{rt("Er dette en løsning? Det blir polynomisk.")}</li>
              <li>{rt("Kan den delvise løsningen fullføres? Bruk samme verifikasjonsalgoritme.")}</li>
              <li>{rt("Fullføringsspørsmålet er i NP, og kan reduseres til beslutningsproblemet hvis det er NP-komplett.")}</li>
            </ol>
            <div className="rule"><b>Levin-reduksjon:</b> {rt("et par av funksjoner $(f, g)$. $f$ oversetter instansen $x$ til en instans $f(x)$ av $B$, og $g$ oversetter en løsning $y$ for $B$ tilbake til en løsning $g(y)$ for $A$ (lysark 171 og 181).")}</div>
            <div className="rule"><b>Søkeproblemer:</b> {rt("et søkeproblem er NP-hardt når alle NP-søkeproblemer reduserer til det med Levin-reduksjoner. Hvis beslutningsproblemet er NP-komplett, er søket like vanskelig. Formelt er det FNP-komplett, men vi bruker bare «NP-komplett» (pensum B.2).")}</div>
            <div className="warn"><b>Faktorisering:</b> {rt("beslutningsproblemet «finnes en faktorisering?» er i P (lysark 187), så det sier ingenting om hardhet. Å finne en faktorisering har ingen kjent polynomisk løser. Tersklingen «har n en faktor mellom 1 og k?» er åpen, og trolig verken i P eller NP-komplett (lysark 187).")}</div>
            <h3>Optimering, beslutning og klikk</h3>
            <div className="rule"><b>Optimering og beslutning:</b> {rt("MAX-CLIQUE (finn den største klikken) er et [[amber:optimeringsproblem]]. CLIQUE (finnes det en klikk med minst $k$ noder?) er [[pink:beslutningsproblemet]].")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("MAX-CLIQUE er NP-hardt, men det er ikke et språk, så det ligger ikke i NP. NP-hard betyr ikke at problemet er i NP.")}</div>
            <ExamSection ids={["ov13-6", "ov13-16", "ov13-17"]} title="Øving 13: optimering, terskling og søk" />
            <div className="rule"><b>Huskeregel:</b> {rt("søk, beslutning og optimering er like vanskelige for NP-komplette problemer. Vi må være presise om hva vi påstår.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "Oppfyllbarhet", C: function T13t5() {
        return (
          <div className="n13">
            <N13Style />
            <p>{rt("Vi begynner med kretsversjonen av oppfyllbarhet, som i læreboka: CIRCUIT-SAT. Det første NP-komplette problemet må vises direkte, uten reduksjon fra et annet NPC-problem.")}</p>
            <N13CircuitFig />
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("finnes en inngang som gjør at utgangen $y$ er 1? Sertifikatet er inngangsverdiene, og vi simulerer kretsen port for port. Det er polynomisk, så problemet er i NP.")}</div>
            <h3>Beviset i fire steg (lysark 201–237)</h3>
            <ol className="plain">
              <li>{rt("CIRCUIT-SAT er i NP. Sertifikatet er innverdiene, og kretsen evalueres i polynomisk tid.")}</li>
              <li>{rt("For vilkårlig $L$ i NP finnes en polynomisk verifikasjonsalgoritme $A$.")}</li>
              <li>{rt("For en instans $x$ bygger vi en krets som simulerer $A(x, y)$. Bitene av $x$ er konstanter, og bitene av $y$ er frie innverdier.")}</li>
              <li>{rt("Kretsen kan tilfredsstilles hvis og bare hvis det finnes $y$ med $A(x, y) = 1$, altså hvis og bare hvis $x \\in L$.")}</li>
            </ol>
            <div className="rule"><b>Hvordan A simuleres:</b> {rt("datamaskinen har et minne, og tilstanden endrer seg ett steg om gangen. Vi kopierer en krets for overgangen opp for hvert av de polynomisk mange stegene, så kretsen blir polynomisk stor (lysark 227–236).")}</div>
            <h3>Cook-Levin: idéen (M12)</h3>
            <p>{rt("Ta et vilkårlig språk $L$ i NP med polynomisk verifikator $V$. Vi bygger en krets som simulerer $V$, med instansen $x$ låst og sertifikatbitene frie. Kretsen kan gi 1 akkurat når $x \\in L$.")}</p>
            <N13CookFig />
            <div className="rule"><b>Konsekvens:</b> {rt("kretsen har polynomisk størrelse, så [[pink:CIRCUIT-SAT]] er NP-hard. Siden det også er i NP, er det NP-komplett.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("CIRCUIT-SAT er det første problemet som ble vist NP-komplett. Alle senere NP-kompletthetsbevis bygger på en reduksjon fra et kjent NP-komplett problem.")}</div>
            <div className="rule"><b>Pensum:</b> {rt("du må forstå ideen, ikke alle detaljene i beviset (pensumheftet). Maskinmodellen og konfigurasjonene trenger du ikke kunne utenat.")}</div>
          </div>
        );
      }
    },
    {
      id: 6, title: "Eksamensrepetisjon", C: function T13t6() {
        return (
          <div className="n13">
            <N13Style />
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
              <li><b>Retning:</b> {rt("reduser fra det kjente vanskelige problemet til det nye, ikke omvendt.")}</li>
              <li><b>Input:</b> {rt("$n \\cdot W$ er ikke polynomisk. Tall må måles i bits.")}</li>
              <li><b>NP:</b> {rt("NP betyr å sjekke ja-svar raskt, ikke å finne dem raskt.")}</li>
              <li><b>P = NP:</b> {rt("dette er åpent. Ikke bruk det som om det var bevist.")}</li>
              <li><b>NP-hard:</b> {rt("NP-hard betyr ikke at problemet er i NP.")}</li>
            </ul>
            <p className="small muted">{rt("Øving 13: kortene ligger under temaene 1–4. Spørsmål 1 (refleksjon), 8 (kode), 10 og 11 (trening), 13 (formelt språk, dekket i tema 2), 22 (alle riktige) og 23–24 (trening) har ikke kort. Løsningsforslaget til øving 13 er fasit for kortene.")}</p>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_13 = LECTURE13;
