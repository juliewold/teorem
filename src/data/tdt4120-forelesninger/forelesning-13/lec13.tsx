// @ts-nocheck: Fjernes når modulen er typesatt.
// ---------- Forelesning 13: NP-kompletthet ----------
// Pensum: CLRS 4. utg. kap. 34.1–34.3 (s. 1048–1071), pensumheftet appendiks E (ryggsekk). Appendiks B.2 er støtte.
// Læringsmål M1–M12 står i laeringsmal.ts og er ordrett fra pensumheftet 2026.
// Kilde for pseudokode og figurer: forelesningslysarkene for forelesning 13 (242 lysark). VERIFY-pseudokoden er lysark 89 og 115, søk er lysark 173–178.
// Lysark 115 sjekker ikke at stien er enkel. Vår utvidelse for det står merket i N13_VERIFY_LONG.
// HAS-LONG-PATH er en svart boks i lysark 59–70. Vi bruker bare at den svarer riktig.
import { rt } from "../shared/felles-komponenter";
import { ExamSection } from "../../../subjects/tdt4120/exams/felles-eksamen";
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

// Sammenleggbar blokk for det som ikke er nødvendig i standardvisningen.
const DETALJERT_STIL = { margin: "12px 0", border: "1px solid var(--line)", borderRadius: 12, padding: "8px 12px", background: "var(--surface)" };
function DetaljertReduksjon({ children }) {
  return (
    <details style={DETALJERT_STIL}>
      <summary style={{ cursor: "pointer", fontWeight: 800 }}>Vis detaljert reduksjon</summary>
      <div style={{ marginTop: 8 }}>{children}</div>
    </details>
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
            <p>{rt("En reduksjon fra $A$ til $B$ sier: hvis vi kan løse $B$, kan vi løse $A$. Derfor er $A$ ikke vanskeligere enn $B$. Vi bruker det motsatt: vi reduserer fra et vanskelig problem til et nytt, for å vise at det nye er minst like vanskelig.")}</p>
            <N13RetningFig />
            <table className="tab">
              <thead><tr><th>Reduksjon</th><th>Hva den forteller oss</th></tr></thead>
              <tbody>
                <tr><td>{rt("Til noe [[green:enkelt]]")}</td><td>{rt("vi kan løse det vanskelige ved å løse det enkle.")}</td></tr>
                <tr><td>{rt("Fra noe [[pink:vanskelig]]")}</td><td>{rt("vi får en nedre grense: det nye er minst like vanskelig.")}</td></tr>
                <tr><td>{rt("Fra noe enkelt, eller til noe vanskelig")}</td><td>{rt("sier nesten ingenting om vanskeligheten.")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Polynomisk reduksjon:</b> {rt("$A \\leq_P B$: vi kan oversette en instans $x$ av $A$ til $f(x)$ av $B$ i polynomisk tid, med $x \\in A$ hvis og bare hvis $f(x) \\in B$.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("for å vise at $B$ er vanskelig, reduser [[pink:fra]] et kjent vanskelig problem [[pink:$A$]] [[amber:til]] $B$. Å redusere fra $B$ til et kjent problem sier ingenting om $B$.")}</div>
            <DetaljertReduksjon>
              <p>{rt("Skattekistene: hvis nøkkelen til $A$ ligger i $B$, kan vi åpne $A$ ved å åpne $B$.")}</p>
              <N13KisteSim />
            </DetaljertReduksjon>
            <h3>Eksempel: HAM-CYCLE til LONG-PATH</h3>
            <p>{rt("LONG-PATH spør om det finnes en enkel sti fra $u$ til $v$ med minst $k$ kanter. Vi reduserer HAM-CYCLE til LONG-PATH ved å kopiere node 1 til en ny node $1'$ med samme naboer, og spør om det finnes en sti fra $1$ til $1'$ med $k = |V| - 1$ kanter.")}</p>
            <DetaljertReduksjon>
              <N13HamSim />
            </DetaljertReduksjon>
            <div className="rule"><b>Hva vi viser:</b> {rt("$\\text{HAM-CYCLE} \\leq_P \\text{LONG-PATH}$. LONG-PATH er minst like vanskelig som HAM-CYCLE.")}</div>
            <ExamSection ids={["e21a-9", "e24a-ab", "e24d-13"]} title="Eksamensoppgaver: reduksjonsretning og hva vi kan konkludere" />
            <ExamSection ids={["ov13-15"]} title="Øving 13: reduksjon mellom NP og NP-hard" />
            <div className="rule"><b>Huskeregel:</b> {rt("for å vise at [[amber:$B$]] er NP-hard, reduser fra et [[pink:$A$]] som allerede er NP-hardt: $A \\leq_P B$.")}</div>
            <h3>Input og koding (M1, M3)</h3>
            <div className="rule"><b>Konkret problem:</b> {rt("instansene er binærstrenger, og kjøretiden måles i lengden av strengen.")}</div>
            <div className="rule"><b>Abstrakt problem:</b> {rt("instansene er objekter, for eksempel grafer. Vi må velge en [[brown:koding]] før vi kan måle tid.")}</div>
            <N13EncodingFig />
            <h3>Ryggsekk: polynomisk i tall, men ikke i bits (M2)</h3>
            <p>{rt("0-1-ryggsekken kan løses på tid $\\Theta(nW)$. Tallet $W$ har bare $\\lg W$ bits, så tiden er eksponentiell i input-størrelsen. Vi kaller det pseudopolynomisk.")}</p>
            <DetaljertReduksjon>
              <N13BitsFig />
            </DetaljertReduksjon>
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
            <p>{rt("NP er klassen der [[blue:ja-svar]] kan [[blue:sjekkes raskt]] med et [[blue:sertifikat]]. Det er å sjekke, ikke å finne.")}</p>
            <N13CertFig />
            <div className="rule"><b>Verifikatoren sjekker:</b> {rt("at lengden er lov, at endepunktene er riktige, og at hver kant finnes. For en lang sti må stien også være enkel.")}</div>
            <DetaljertReduksjon>
              <N13VerifySim validOnly />
            </DetaljertReduksjon>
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
            <N13KlasseFig />
            <table className="tab">
              <thead><tr><th>Klasse</th><th>Betydning</th><th>Merk</th></tr></thead>
              <tbody>
                <tr><td>{rt("[[amber:NP-hard]]")}</td><td>{rt("minst like vanskelig som alt i NP")}</td><td>{rt("trenger ikke å ligge i NP, for eksempel stopp-problemet")}</td></tr>
                <tr><td>{rt("[[pink:NP-komplett]]")}</td><td>{rt("NP-hard og i NP")}</td><td>{rt("både en øvre grense (i NP) og en nedre grense (NP-hard)")}</td></tr>
              </tbody>
            </table>
            <DetaljertReduksjon>
              <N13UniversalSim />
            </DetaljertReduksjon>
            <N13Scenarier />
            <h3>Hypotesen (M9)</h3>
            <div className="rule"><b>Konvensjonell hypotese:</b> {rt("de fleste tror at $P \\neq NP$. Det er ikke bevist.")}</div>
            <div className="rule"><b>{rt("Hvis $P = NP$:")}</b> {rt("alle ikke-trivielle språk i $P$ er NP-komplette.")}</div>
            <div className="rule"><b>{rt("Hvis $P \\neq NP$:")}</b> {rt("ingen NP-komplett språk er i $P$.")}</div>
            <h3>Slik viser vi NP-hardhet og NP-kompletthet (M7)</h3>
            <N13BevisFig />
            <div className="rule"><b>Hovedidé:</b> {rt("reduser fra et kjent NP-komplett problem. Alt i NP reduserer til det, og reduksjon er transitiv, så alt i NP reduserer også til vårt problem.")}</div>
            <p>{rt("Eksempel: LONG-PATH er NP-komplett. Den er i NP, fordi stien er et sertifikat. HAM-CYCLE reduserer til den, som vist i tema 1.")}</p>
            <ExamSection ids={["e18a-5", "e23a-6", "e26a-12"]} title="Eksamensoppgaver: NP-kompletthet, NP-hardhet og P = NP" />
            <ExamSection ids={["e25d-20"]} title="Eksamensoppgave: NP-hardhet avhenger av problemet, ikke bare av navnet" />
            <ExamSection ids={["ov13-2", "ov13-3", "ov13-4", "ov13-12", "ov13-20", "ov13-21"]} title="Øving 13: NP-hardhet, NP-kompletthet og ett reduksjonsbevis" />
            <table className="tab">
              <thead><tr><th>Vanlig feil</th><th>Riktig</th></tr></thead>
              <tbody>
                <tr><td>{rt("Vi reduserer fra vårt problem til et kjent NPC-problem.")}</td><td>{rt("Fra det kjente til vårt problem.")}</td></tr>
                <tr><td>{rt("Vi har vist at problemet er i NP, så er det NP-komplett.")}</td><td>{rt("Vi må også vise NP-hardhet.")}</td></tr>
                <tr><td>{rt("Vi har vist at problemet er NP-hardt, så kan det ikke løses raskt.")}</td><td>{rt("Det er ikke bevist. Ingen har vist at $P \\neq NP$.")}</td></tr>
              </tbody>
            </table>
            <div className="warn"><b>Viktig:</b> {rt("ingen har bevist $P = NP$ eller $P \\neq NP$. Vi kan ikke si at et NP-komplett problem er umulig å løse raskt.")}</div>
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
            <p>{rt("Et [[blue:søkeproblem]] finner en løsning. Beslutningsproblemet spør bare om en løsning finnes.")}</p>
            <N13TypesFig />
            <h3>Optimering og terskling (M10)</h3>
            <div className="rule"><b>Terskling fra optimering:</b> {rt("løs optimeringsproblemet, og sjekk om den beste løsningen er god nok.")}</div>
            <div className="rule"><b>Optimering fra terskling:</b> {rt("prøv flere terskler med binærsøk.")}</div>
            <DetaljertReduksjon>
              <N13TersklingSim />
            </DetaljertReduksjon>
            <div className="warn"><b>Snubletråd:</b> {rt("NP-kompletthet gjelder beslutningsproblemer. For et optimeringsproblem bruker vi tersklingsproblemet.")}</div>
            <h3>Søk og beslutning (M11)</h3>
            <ol className="plain">
              <li>{rt("[[blue:Beslutning ≤ søk]]: et søkeprogram løser beslutningsproblemet direkte.")}</li>
              <li>{rt("[[blue:Søk ≤ beslutning]]: bygg løsningen ett valg om gangen, og spør beslutningsproblemet om den delvise løsningen kan fullføres.")}</li>
            </ol>
            <h3>Optimering og klikk</h3>
            <div className="rule"><b>MAX-CLIQUE</b> {rt("(finn den største klikken) er et [[amber:optimeringsproblem]]. CLIQUE (finnes det en klikk med minst $k$ noder?) er [[pink:beslutningsproblemet]].")}</div>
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
            <p>{rt("[[pink:CIRCUIT-SAT]] er det første problemet som vises NP-komplett, direkte. Spørsmålet er om en krets kan gi utgang $1$ for en riktig valg av innverdier.")}</p>
            <N13CircuitFig />
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("instans: en krets med logiske porter og én utgang. Spørsmål: finnes innverdier som gir utgang $1$? Sertifikatet er innverdiene.")}</div>
            <h3>Cook-Levin: idéen (M12)</h3>
            <ol className="plain">
              <li>{rt("CIRCUIT-SAT er i NP: vi sjekker sertifikatet ved å regne ut kretsen.")}</li>
              <li>{rt("For et vilkårlig språk $L$ i NP finnes en polynomisk sjekk $A$. Vi bygger en krets som gjør det samme, med $x$ innbakt og $y$ som frie innverdier.")}</li>
              <li>{rt("Kretsen gir $1$ akkurat når $x \\in L$.")}</li>
            </ol>
            <DetaljertReduksjon>
              <N13CookFig />
            </DetaljertReduksjon>
            <div className="rule"><b>Konsekvens:</b> {rt("[[pink:CIRCUIT-SAT]] er NP-hard. Siden det også er i NP, er det NP-komplett.")}</div>
            <div className="rule"><b>Pensum:</b> {rt("du må forstå ideen, ikke alle detaljene i beviset.")}</div>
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
              <li>{rt("Hvorfor reduksjonen går den veien den gjør.")}</li>
              <li>{rt("Hvorfor $P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$.")}</li>
              <li>{rt("Ideen bak Cook-Levin: alt i NP kan simuleres av en krets, og CIRCUIT-SAT er NP-komplett.")}</li>
            </ul>
            <h3>Dette holder det å kjenne til</h3>
            <ul className="plain">
              <li>{rt("$P = NP$ og $P \\neq NP$ er åpne. Den konvensjonelle hypotesen er $P \\neq NP$.")}</li>
              <li>{rt("Karp-reduksjoner kan ikke gå til det tomme språket eller til $\\Sigma^*$.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Retning:</b> {rt("reduser fra det kjente vanskelige problemet til det nye, ikke omvendt.")}</li>
              <li><b>Input:</b> {rt("$n \\cdot W$ er ikke polynomisk. Tall må måles i bits.")}</li>
              <li><b>NP:</b> {rt("NP betyr å sjekke ja-svar raskt, ikke å finne dem raskt.")}</li>
              <li><b>NP-hard:</b> {rt("NP-hard betyr ikke at problemet er i NP.")}</li>
            </ul>
            <p className="small muted">{rt("Øving 13: kortene ligger under temaene 1–4. Spørsmål 1, 8, 10, 11, 13, 22 og 23–24 har ikke kort.")}</p>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_13 = LECTURE13;
