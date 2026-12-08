// @ts-nocheck: Fjernes når modulen er typesatt.
// ---------- Forelesning 13: NP-kompletthet ----------
// Pensum: CLRS 4. utg. kap. 34.1–34.3 (s. 1048–1071), pensumheftet appendiks E (ryggsekk). Appendiks B.2 er støtte.
// Læringsmål M1–M12 står i laeringsmal.ts og er ordrett fra pensumheftet 2026.
// Kilde for pseudokode og figurer: forelesningslysarkene for forelesning 13 (242 lysark). VERIFY-pseudokoden er lysark 89 og 115, søk er lysark 173–178.
// Lysark 115 sjekker ikke at stien er enkel. Vår utvidelse for det står merket i N13_VERIFY_LONG.
// HAS-LONG-PATH er en svart boks i lysark 59–70. Vi bruker bare at den svarer riktig.
import { ExamSection, rt } from "../shared/felles-komponenter";
import { N13KisteSim, N13UniversalSim, N13TersklingSim } from "./lec13-animasjoner";
import { Sim13, Graf13 } from "./lec13-sim";
import {
  N13_NODES, N13_EDGES, N13_HAM_NODES, N13_HAM_ALL,
  N13TypesFig, N13CertFig, N13EncodingFig, N13BitsFig, N13Scenarier, N13RetningFig,
  N13BevisFig, N13CircuitFig, N13CookFig, N13KlasseFig,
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
  { line: "8", eq: "Ferdig! Sertifikatet holder", txt: "Det tok 4 kantsjekker. Ja-svaret kan sjekkes raskt, uten å lete etter stien.", vars: verVars({ n: 5, k: 4, p: VER_P }), edges: verEdges([1, 2, 4, 5, 7], 4, -1), final: true },
  // Ugyldig sertifikat: lengden er lov, men (2, 6) er ikke en kant.
  { eq: "Nytt forslag: p = (1, 2, 6, 7)", txt: "Stien har 3 kanter, så lengden er lov. Vi sjekker kantene.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 0, -1) },
  { line: "1", q: "n − 1 > k?", cond: "Nei", eq: "[[n:n]] − 1 = 3 > [[k:k]] = 4? Nei", txt: "Lengden er lov. Vi går videre.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 0, -1) },
  { line: "3", q: "p[1] = u og p[n] = v?", cond: "Ja", eq: "[[p:p]][1] = {{u:1}} og [[p:p]][n] = {{v:7}}", txt: "Start og slutt stemmer.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 0, -1) },
  { line: ["5", "6"], q: "(p[1], p[2]) ∈ G.E?", cond: "Ja", eq: "[[i:i]] = 1: (1, 2) ∈ G.E? Ja", txt: "1–2 er en kant.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG, i: 1 }), edges: verEdges([1, 2, 6, 7], 0, 0) },
  { line: ["5", "6"], q: "(p[2], p[3]) ∈ G.E?", cond: "Nei", eq: "[[i:i]] = 2: (2, 6) ∈ G.E? Nei", txt: "2–6 er ikke en kant i G. Ett manglende par er nok til å forkaste sertifikatet.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG, i: 2 }), edges: verEdges([1, 2, 6, 7], 1, 1, 1) },
  { line: "7", eq: "Ferdig! Sertifikatet er ugyldig", txt: "Det betyr ikke at det ikke finnes en sti. Dette forslaget er bare ikke en gyldig sti med høyst 4 kanter.", vars: verVars({ n: 4, k: 4, p: VER_UGYLDIG }), edges: verEdges([1, 2, 6, 7], 1, -1, 1), final: true }
];

// Simulering 1: VERIFY-SHORT-PATH på G fra lysarkene, med u = 1, v = 7 og k = 4.
export function N13VerifySim({ validOnly = false }: { validOnly?: boolean } = {}) {
  const steps = validOnly ? VER_STEG.slice(0, 8) : VER_STEG;
  return (
    <Sim13
      title="Verifisere et sertifikat for korteste sti"
      steps={steps}
      render={st => <Graf13 nodes={N13_NODES} edges={st.edges} nodeRole={{ "1": "u", "7": "v" }} aria="Graf G med sertifikatet markert. Grønne kanter er sjekket og godkjent." />}
    />
  );
}

// Simulering 2: HAM-CYCLE reduseres til HAS-LONG-PATH. Kopien 1' kobles til naboene til 1.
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
            <p>{rt("Vi bruker reduksjoner til å sammenligne vanskelighet. Vi reduserer fra et problem vi vet er vanskelig, til et nytt problem. Da vet vi at det nye er minst like vanskelig.")}</p>
            <h3>Skattekistene</h3>
            <p>{rt("Hvis nøkkelen til [[pink:$A$]] ligger inne i [[amber:$B$]], kan vi åpne $A$ ved å åpne $B$. Derfor er $A$ ikke vanskeligere enn $B$.")}</p>
            <N13KisteSim />
            <N13RetningFig />
            <h3>Retningen avgjør hva vi kan si</h3>
            <table className="tab">
              <thead><tr><th>Reduksjon</th><th>Hva den forteller oss</th></tr></thead>
              <tbody>
                <tr><td>{rt("Til noe [[green:enkelt]]")}</td><td>{rt("vi kan løse det vanskelige ved å løse det enkle.")}</td></tr>
                <tr><td>{rt("Fra noe [[pink:vanskelig]]")}</td><td>{rt("vi får en nedre grense: det nye er minst like vanskelig.")}</td></tr>
                <tr><td>{rt("Fra noe enkelt, eller til noe vanskelig")}</td><td>{rt("sier nesten ingenting om vanskeligheten.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Polynomisk reduksjon:</b> {rt("$A \\leq_P B$ betyr at vi kan oversette en instans $x$ av $A$ til [[brown:$f(x)$]] av $B$ i polynomisk tid, med $x \\in A$ hvis og bare hvis $f(x) \\in B$. Hvis $B$ er raskt, er $A$ raskt. Hvis $A$ er vanskelig, er $B$ minst like vanskelig.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("for å vise at $B$ er vanskelig, reduser [[pink:fra]] et kjent vanskelig problem [[pink:$A$]] [[amber:til]] $B$. Å redusere fra $B$ til et kjent problem sier ingenting om $B$.")}</div>
            <h3>Eksempel: HAM-CYCLE til LONG-PATH</h3>
            <p>{rt("LONG-PATH spør om det finnes en enkel sti fra $u$ til $v$ med minst $k$ kanter. Kopier node 1 til en ny node $1'$ med samme naboer, og spør om det finnes en sti fra $1$ til $1'$ med $k = |V| - 1$ kanter. En hamiltonsykel i $G$ gir en slik sti, og omvendt.")}</p>
            <N13HamSim />
            <div className="rule"><b>Hva vi viser:</b> {rt("$\\text{HAM-CYCLE} \\leq_P \\text{LONG-PATH}$. LONG-PATH er minst like vanskelig som HAM-CYCLE.")}</div>
            <div className="warn"><b>Motsatt retning:</b> {rt("MATCH (perfekt matching) reduserer til HAM-CYCLE (lysark 74–84). Det sier ingenting om vanskeligheten til HAM-CYCLE, fordi MATCH er enkelt. Vi har bare vist én retning.")}</div>
            <ExamSection ids={["e21a-9", "e24a-ab", "e24d-13"]} title="Eksamensoppgaver: reduksjonsretning og hva vi kan konkludere" />
            <ExamSection ids={["ov13-15"]} title="Øving 13: reduksjon mellom NP og NP-hard" />
            <div className="rule"><b>Huskeregel:</b> {rt("for å vise at [[amber:$B$]] er NP-hard, reduser fra et [[pink:$A$]] som allerede er NP-hardt: $A \\leq_P B$.")}</div>
            <h3>Input og koding (M1, M3)</h3>
            <div className="rule"><b>Konkret problem:</b> {rt("instansene er binærstrenger, og kjøretiden måles i lengden av strengen.")}</div>
            <div className="rule"><b>Abstrakt problem:</b> {rt("instansene er objekter, for eksempel grafer. Vi må velge en [[brown:koding]] før vi kan måle tid.")}</div>
            <N13EncodingFig />
            <h3>Ryggsekk: polynomisk i tall, men ikke i bits (M2)</h3>
            <p>{rt("0-1-ryggsekken med $n$ gjenstander og kapasitet $W$ kan løses med dynamisk programmering på tid $\\Theta(nW)$. Tallet $W$ trenger bare $\\lg W$ bits, så $nW$ er eksponentielt stort i forhold til input.")}</p>
            <N13BitsFig />
            <div className="rule"><b>Pseudopolynomisk:</b> {rt("polynomisk i tallverdiene, men ikke i antall bits.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("et stort tall er ikke et stort input, men et stort tall har mange bits. Analysen må måles i bits.")}</div>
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
            <N13VerifySim validOnly />
            <div className="rule"><b>Verifikatoren sjekker:</b> {rt("at lengden er lov, at endepunktene er riktige, og at hver kant finnes. For en lang sti må vi også sjekke at stien er enkel, altså at ingen node står to ganger.")}</div>
            <ExamSection ids={["e22a-8", "e19a-gl", "e17a-10"]} title="Eksamensoppgaver: sertifikater, verifisering og co-NP" />
            <h3>Formelt språk (M4)</h3>
            <p>{rt("Et beslutningsproblem $Q$ kan skrives som språket $L = \\{x : Q(x) = 1\\}$. Instansen $x$ hører til språket hvis og bare hvis svaret er ja.")}</p>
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
            <div className="rule"><b>Sammenhengen:</b> {rt("$P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$. Hvis vi kan løse problemet direkte, trenger vi ikke sertifikatet.")}</div>
            <div className="warn"><b>NP betyr ikke «ikke polynomisk»:</b> {rt("problemer i $P$ er også i NP. For eksempel er 2-SAT (kan en 2-CNF-formel oppfylles?) i P, og da også i NP.")}</div>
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
            <h3>Hypotesen (M9)</h3>
            <div className="rule"><b>Konvensjonell hypotese:</b> {rt("de fleste tror at $P \\neq NP$. Det er ikke bevist. Ikke bruk $P = NP$ som et bevist faktum.")}</div>
            <div className="rule"><b>{rt("Hvis $P = NP$:")}</b> {rt("alle ikke-trivielle språk i $P$ er NP-komplette (CLRS øvelse 34.3-6).")}</div>
            <div className="rule"><b>{rt("Hvis $P \\neq NP$:")}</b> {rt("ingen NP-komplett språk er i $P$.")}</div>
            <h3>Slik viser vi NP-hardhet og NP-kompletthet (M7)</h3>
            <N13BevisFig />
            <div className="rule"><b>Hvorfor reduserer vi fra et kjent NPC-problem?</b> {rt("Alt i NP reduserer til det kjente problemet, og reduksjon er transitiv. Da reduserer alt i NP også til vårt problem.")}</div>
            <h3>Eksempel: LONG-PATH er NP-komplett</h3>
            <table className="tab">
              <thead><tr><th>Steg</th><th>Hva vi gjør</th></tr></thead>
              <tbody>
                <tr><td>{rt("1. I NP")}</td><td>{rt("Sertifikatet er stien. Den har høyst $|V|$ noder, og kanter og endepunkter sjekkes raskt.")}</td></tr>
                <tr><td>{rt("2. Kjent")}</td><td>{rt("[[pink:HAM-CYCLE]] er NP-komplett (forelesning 14).")}</td></tr>
                <tr><td>{rt("3. Reduksjon")}</td><td>{rt("Lag $G'$ med en ekstra node $1'$, og sett $k = |V| - 1$.")}</td></tr>
                <tr><td>{rt("4. Korrekt")}</td><td>{rt("$G$ har en hamiltonsykel hvis og bare hvis $G'$ har en enkel sti fra $1$ til $1'$ med $k$ kanter.")}</td></tr>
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
            <p>{rt("Et [[blue:søkeproblem]] finner en løsning. Beslutningsproblemet spør bare om en løsning finnes. Sammenhengen mellom input og løsning kalles [[blue:vitnerelasjonen]].")}</p>
            <N13TypesFig />
            <h3>Optimering og terskling (M10)</h3>
            <div className="rule"><b>Terskling fra optimering:</b> {rt("løs optimeringsproblemet, og sjekk om den beste løsningen er god nok.")}</div>
            <div className="rule"><b>Optimering fra terskling:</b> {rt("prøv flere terskler med binærsøk. Det gir $O(\\lg(U-L+1))$ spørsmål.")}</div>
            <N13TersklingSim />
            <div className="warn"><b>Snubletråd:</b> {rt("NP-kompletthet gjelder beslutningsproblemer. For et optimeringsproblem bruker vi tersklingsproblemet.")}</div>
            <h3>Søk og beslutning (M11)</h3>
            <ol className="plain">
              <li>{rt("[[blue:Beslutning ≤ søk]]: et søkeprogram løser beslutningsproblemet direkte.")}</li>
              <li>{rt("[[blue:Søk ≤ beslutning]]: bygg løsningen ett valg om gangen. For hvert valg spør vi beslutningsproblemet: kan den delvise løsningen fullføres? Behold valget hvis svaret er ja, og prøv et annet hvis svaret er nei.")}</li>
            </ol>
            <p>{rt("Det er polynomisk mange valg, så søk er ikke vanskeligere enn beslutning.")}</p>
            <div className="rule"><b>Levin-reduksjon:</b> {rt("et par av funksjoner $(f, g)$: $f$ oversetter instansen, og $g$ oversetter løsningen tilbake. Det brukes for søkeproblemer.")}</div>
            <h3>Optimering, beslutning og klikk</h3>
            <div className="rule"><b>MAX-CLIQUE</b> {rt("(finn den største klikken) er et [[amber:optimeringsproblem]]. CLIQUE (finnes det en klikk med minst $k$ noder?) er [[pink:beslutningsproblemet]].")}</div>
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
            <p>{rt("Det første NP-komplette problemet må vises direkte, uten reduksjon fra et annet NP-komplett problem. Det er [[pink:CIRCUIT-SAT]]: kan en krets gi utgang $1$ for en riktig valg av innverdier?")}</p>
            <N13CircuitFig />
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("instans: en krets med logiske porter og én utgang. Spørsmål: finnes innverdier som gir utgang $1$? Sertifikatet er innverdiene, og vi simulerer kretsen port for port.")}</div>
            <h3>Cook-Levin: idéen (M12)</h3>
            <ol className="plain">
              <li>{rt("CIRCUIT-SAT er i NP. Sertifikatet er innverdiene, og kretsen evalueres i polynomisk tid.")}</li>
              <li>{rt("For et vilkårlig språk $L$ i NP finnes en polynomisk verifikator $A$. Vi bygger en krets som simulerer $A(x, y)$, der $x$ er innbakt som konstanter, og $y$ er frie innverdier.")}</li>
              <li>{rt("Kretsen gir $1$ ⇔ det finnes $y$ med $A(x, y) = 1$ ⇔ $x \\in L$. Kretsen blir polynomisk stor, fordi maskinen gjør polynomisk mange steg.")}</li>
            </ol>
            <N13CookFig />
            <div className="rule"><b>Konsekvens:</b> {rt("[[pink:CIRCUIT-SAT]] er NP-hard. Siden det også er i NP, er det NP-komplett.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("alle senere NP-kompletthetsbevis bygger på en reduksjon fra et kjent NP-komplett problem, ikke på denne simuleringen.")}</div>
            <div className="rule"><b>Pensum:</b> {rt("du må forstå ideen, ikke alle detaljene i beviset. Maskinmodellen og konfigurasjonene trenger du ikke kunne utenat.")}</div>
          </div>
        );
      }
    },
    {
      id: 6, title: "Eksamensrepetisjon", C: function T13t6() {
        return (
          <div className="n13">
            <N13Style />
            <h3>Dette må du kunne</h3>
            <ul className="plain">
              <li>{rt("Definisjonene av $P$, $NP$, co-$NP$, NP-hard og NP-komplett.")}</li>
              <li>{rt("Sertifikat: ja-svar kan sjekkes raskt.")}</li>
              <li>{rt("Polynomisk reduksjon og retningen: fra kjent vanskelig til nytt.")}</li>
              <li>{rt("Hvordan vise NP-hardhet: reduser fra et kjent NP-komplett problem, og sjekk at reduksjonen er polynomisk og bevarer svaret.")}</li>
              <li>{rt("Forskjellen på beslutning, søk, optimering og terskling.")}</li>
              <li>{rt("Ryggsekk er ikke polynomisk i antall bits (M2).")}</li>
            </ul>
            <h3>Dette bør du forstå</h3>
            <ul className="plain">
              <li>{rt("Hvorfor reduksjonen går den veien den gjør, og hvorfor det ikke er omvendt.")}</li>
              <li>{rt("Hvorfor $P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$.")}</li>
              <li>{rt("Ideen bak Cook-Levin: alt i NP kan simuleres av en krets, og CIRCUIT-SAT er NP-komplett.")}</li>
              <li>{rt("Hvorfor terskling og binærsøk gir reduksjon begge veier mellom optimering og beslutning.")}</li>
            </ul>
            <h3>Dette holder det å kjenne til</h3>
            <ul className="plain">
              <li>{rt("$P = NP$ og $P \\neq NP$ er åpne. Den konvensjonelle hypotesen er $P \\neq NP$.")}</li>
              <li>{rt("Det finnes NP-mellomproblemer hvis $P \\neq NP$, men ingen konkret eksempel er kjent.")}</li>
              <li>{rt("Karp-reduksjoner kan ikke gå til det tomme språket eller til $\\Sigma^*$.")}</li>
              <li>{rt("Søkeproblemer kan være FNP-komplette via Levin-reduksjoner. Vi bruker bare «NP-komplett» i kurset.")}</li>
              <li>{rt("Faktorisering: den enkle beslutningsversjonen sier ingenting om hardhet. Tersklingsversjonen er ikke kjent å være NP-komplett.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Retning:</b> {rt("reduser fra det kjente vanskelige problemet til det nye, ikke omvendt.")}</li>
              <li><b>Input:</b> {rt("$n \\cdot W$ er ikke polynomisk. Tall må måles i bits.")}</li>
              <li><b>NP:</b> {rt("NP betyr å sjekke ja-svar raskt, ikke å finne dem raskt.")}</li>
              <li><b>NP-hard:</b> {rt("NP-hard betyr ikke at problemet er i NP.")}</li>
              <li><b>P = NP:</b> {rt("dette er åpent. Ikke bruk det som om det var bevist.")}</li>
            </ul>
            <p className="small muted">{rt("Øving 13: kortene ligger under temaene 1–4. Spørsmål 1 (refleksjon), 8 (kode), 10 og 11 (trening), 13 (formelt språk, dekket i tema 2), 22 (alle riktige) og 23–24 (trening) har ikke kort.")}</p>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_13 = LECTURE13;
