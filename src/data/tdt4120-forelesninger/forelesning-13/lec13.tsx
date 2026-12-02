// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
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

// Simulering 1: VERIFY-SHORT-PATH på G fra lysarkene, med u = 1, v = 7 og k = 4.
export const N13_VERIFY_STEPS = [
  { banner: "Spørsmål: finnes det en sti fra 1 til 7 med høyst 4 kanter?", what: "Vi får et forslag p = (1, 2, 4, 5, 7). Det er et sertifikat, og vi må sjekke at det holder.", why: "Å sjekke et gitt forslag er enklere enn å lete etter en sti selv.", edges: N13_EDGES, state: {}, tree: [], cur: null },
  { banner: "Linje 1: n − 1 > k? Her er n − 1 = 4 og k = 4", what: "Stien har 5 noder, altså 4 kanter. Den er ikke for lang, så vi går videre.", why: "Lengdesjekken er bare én sammenligning.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: [], cur: null },
  { banner: "Linje 3: p[1] = u og p[n] = v", what: "Stien starter i 1 og slutter i 7.", why: "En sti må starte og slutte der vi ber om.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: [], cur: null },
  { banner: "Linje 6, i = 1: (1, 2) ∈ G.E", what: "1–2 er en kant.", why: "Hvert par i stien må være en kant i G.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: [], cur: "1-2" },
  { banner: "Linje 6, i = 2: (2, 4) ∈ G.E", what: "2–4 er en kant.", why: "Vi sjekker ett par om gangen.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2"], cur: "2-4" },
  { banner: "Linje 6, i = 3: (4, 5) ∈ G.E", what: "4–5 er en kant.", why: "Det er n − 1 = 4 slike sjekker totalt.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2", "2-4"], cur: "4-5" },
  { banner: "Linje 6, i = 4: (5, 7) ∈ G.E", what: "5–7 er en kant. Alle parene er kanter.", why: "Ingen linje ga FALSE, så vi kommer til linje 8.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2", "2-4", "4-5"], cur: "5-7" },
  { banner: "Linje 8: return TRUE. Sertifikatet holder.", what: "Det tok bare 4 kantsjekker. Vi lette ikke etter stien selv.", why: "Ja-svaret kan dermed sjekkes raskt med sertifikatet.", edges: N13_EDGES, state: { "1": "b", "7": "b" }, tree: ["1-2", "2-4", "4-5", "5-7"], cur: null },
  { banner: "Ugyldig sertifikat: p = (1, 2, 6, 7)", what: "Stien har 3 kanter, så lengden er lov. Men (2, 6) er ikke en kant, og vi kommer til linje 7.", why: "Ett manglende par er nok til å forkaste sertifikatet.", edges: N13_EDGES, state: { "1": "b", "7": "b", "6": "g" }, tree: ["1-2"], cur: "2-6" },
  { banner: "Linje 7: return FALSE", what: "Sertifikatet er ugyldig. Det betyr ikke at det ikke finnes noen sti, bare at dette forslaget ikke er en sti med høyst 4 kanter.", why: "Å verifisere sier noe om sertifikatet. Svaret på spørsmålet krever et gyldig sertifikat for ja.", edges: N13_EDGES, state: { "1": "b", "7": "b", "6": "g" }, tree: ["1-2"], cur: null }
];

export function N13VerifySim({ validOnly = false }: { validOnly?: boolean } = {}) {
  const steps = validOnly ? N13_VERIFY_STEPS.slice(0, 8) : N13_VERIFY_STEPS;
  const lines = N13_VERIFY_SHORT.map((t, index) => ({ n: String(index + 1), ln: index + 1, t }));
  const highlight = ["", "1", "3", "6", "6", "6", "6", "8"];
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Verifisere et sertifikat for korteste sti</b>
      <div className="small muted">Samme graf som i lysarkene (side 69). Grønne kanter er sjekket og godkjent.</div>
      <SimSteps steps={steps}
        render={st => <GraphBoard nodes={N13_NODES} edges={st.edges} state={st.state} tree={st.tree} curEdge={st.cur} h={250} />}
        renderCode={validOnly ? (_step, index) => (
          <MacKode lines={lines} active={highlight[index] ? [highlight[index]] : []}
            title="VERIFY-SHORT-PATH(G, u, v, k; p, n)" codeFont={13} />
        ) : undefined} />
    </section>
  );
}

// Simulering 2: HAS-HAM-CYCLE reduserer til HAS-LONG-PATH. Kopien 1' kobles til naboene til 1.
export const N13_HAM_STEPS = [
  { banner: "Har G en hamiltonsykel?", what: "G har 7 noder. En hamiltonsykel besøker hver node nøyaktig én gang og kommer tilbake til start.", why: "Vi reduserer HAM-CYCLE til LONG-PATH i stedet for å lete etter syklusen direkte.", edges: N13_EDGES, state: {}, tree: [] },
  { banner: "Linje 1: velg u = 1", what: "Vi kan velge hvilken som helst node. Node 1 er nabo til 2 og 3.", why: "u er stedet der vi åpner syklusen.", edges: N13_EDGES, state: { "1": "b" }, tree: [] },
  { banner: "Linje 2–4: ny node u' = 1' med kanter til 2 og 3", what: "1' får kantene til de samme naboene som 1 har, altså 2 og 3.", why: "En lang sti fra 1 til 1' må da gå gjennom alle nodene før den kommer tilbake.", edges: N13_HAM_ALL, state: { "1": "b", "1'": "g" }, tree: [] },
  { banner: "Linje 5: k = |G.V| − 1 = 8 − 1 = 7", what: "Etter linje 2 har grafen 8 noder, altså én mer enn G. Derfor blir k = 7.", why: "Vi ber om en sti med 7 kanter, som besøker alle de 8 nodene.", edges: N13_HAM_ALL, state: { "1": "b", "1'": "g" }, tree: [] },
  { banner: "Linje 6: HAS-LONG-PATH gir ja, med stien 1 → 2 → 4 → 5 → 7 → 6 → 3 → 1'", what: "HAS-LONG-PATH er en svart boks her: vi vet ikke hvordan den fungerer. Vi bruker bare at den svarer riktig.", why: "Svaret er ja, så det finnes en lang sti med 7 kanter.", edges: N13_HAM_ALL, state: { "1": "b", "1'": "b" }, tree: ["1-2", "2-4", "4-5", "5-7", "7-6", "6-3", "3-1'"] },
  { banner: "Fjern 1' og sett 1 på slutten: 1 → 2 → 4 → 5 → 7 → 6 → 3 → 1 er en hamiltonsykel i G", what: "Stien i G' blir til en sykel i G. Det er G sin hamiltonsykel.", why: "Dermed er HAM-CYCLE ≤P LONG-PATH: hvis LONG-PATH er polynomisk, er HAM-CYCLE det også.", edges: N13_EDGES, state: {}, tree: ["1-2", "2-4", "4-5", "5-7", "7-6", "6-3", "3-1"] }
];

export function N13HamSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Reduksjon: HAM-CYCLE til LONG-PATH</b>
      <div className="small muted">Samme graf som i lysarkene (side 69). Den lange stien har k = 7 kanter.</div>
      <SimSteps steps={N13_HAM_STEPS} render={st => <GraphBoard nodes={N13_HAM_NODES} edges={st.edges} state={st.state} tree={st.tree} h={250} />} />
    </section>
  );
}

export const LECTURE13 = {
  no: "13", title: "NP-kompletthet (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Reduksjon", C: function T13t1() {
        return (
          <div className="n13">
            <N13Style />
            <div className="rule"><div><b>Må kunne:</b> {rt("definisjonene av P, NP, co-NP, NP-hard og NP-komplett, og hvordan vi viser NP-kompletthet med én reduksjon.")}</div><div><b>Må forstå:</b> {rt("søk, beslutning og optimering, reduksjoner begge veier, og at binær ryggsekk ikke er polynomisk.")}</div><div><b>Trenger ikke til eksamen:</b> {rt("detaljene i beviset for at CIRCUIT-SAT er NP-komplett.")}</div></div>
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
            <h3>Motsatt retning: MATCH til HAM-CYCLE</h3>
            <p>{rt("Vi har sett at HAM-CYCLE kan reduseres til LONG-PATH. Hva med motsatt retning? Lysarkene viser at [[blue:MATCH]] (perfekt matching i en bipartitt graf) kan reduseres til HAM-CYCLE. Da kan MATCH ikke være vanskeligere enn HAM-CYCLE.")}</p>
            <N13MatchSim />
            <h3>Input og koding (pensum)</h3>
            <p>{rt("Tiden måler vi i input-størrelsen, og den er lengden av kodingen. Derfor må vi vite hvordan en instans skrives som en bitstreng. Dette står i pensumheftet (M1–M3), men er ikke en egen del av lysarkene.")}</p>
            <div className="rule"><b>Konkret problem:</b> {rt("instansene er binærstrenger. Vi måler kjøretid i lengden av strengen.")}</div>
            <div className="rule"><b>Abstrakt problem:</b> {rt("instansene er objekter, for eksempel grafer. Vi må først velge en [[brown:koding]] før vi kan måle tid.")}</div>
            <p className="small muted">{rt("Eksempel: grafen $G$ er et abstrakt objekt. Nabomatrisen som bits er den konkrete kodingen. Samme graf kan kodes på flere måter, og det kan gi forskjellig kjøretid.")}</p>
            <N13EncodingFig />
            <h3>Ryggsekk: polynomisk i tall, men ikke i bits (appendiks E)</h3>
            <p>{rt("0-1-ryggsekken med $n$ gjenstander og kapasitet $W$ kan løses med dynamisk programmering på tid $\\Theta(nW)$. Tallet $W$ trenger bare $\\lg W$ bits, så $nW$ er eksponentielt stort i forhold til input.")}</p>
            <N13BitsFig />
            <div className="rule"><b>Pseudopolynomisk:</b> {rt("kjøretiden er polynomisk i $n$ og i tallverdiene, men ikke i antall bits. Ryggsekk er pseudopolynomisk.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("et stort tall er ikke et stort input, men et stort tall har mange bits. Analysen må alltid måles i bits.")}</div>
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
            <p className="small muted">{rt("Merk: om svaret er nei, har vi ikke noe sertifikat for det i NP. Det er derfor co-NP er egen klasse.")}</p>
            <N13VerifySim />
            <h3>Verifikasjon: å sjekke er enklere enn å finne</h3>
            <p>{rt("En verifikasjonsalgoritme tar inn instansen og et [[blue:sertifikat]], og svarer ja eller nei. Sertifikatet kan være hva som helst. Det er ikke algoritmen som finner det, men den må sjekke raskt at det holder.")}</p>
            <PseudoBlock title="VERIFY-SHORT-PATH(G, u, v, k; p, n) (lysark 89 og 115)" lines={N13_VERIFY_SHORT} />
            <PseudoBlock title="VERIFY-LONG-PATH(G, u, v, k; p, n) (lysark 115)" lines={N13_VERIFY_LONG} />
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
                <tr><td>{rt("1. I NP")}</td><td>{rt("VERIFY-LONG-PATH sjekker sertifikatet $p$ i polynomisk tid (linje 1–8).")}</td></tr>
                <tr><td>{rt("2. Kjent")}</td><td>{rt("[[pink:HAM-CYCLE]] brukes i lysarkene som kjent NP-komplett problem (side 55: «velkjent vanskelig»).")}</td></tr>
                <tr><td>{rt("3. Reduksjon")}</td><td>{rt("HAS-HAM-CYCLE lager $G'$ med en ekstra node $u'$. Etter linje 2 er $|G.V|$ én større, så $k = |G.V| - 1$ blir antall kanter i en sti som besøker alle nodene (linje 1–6).")}</td></tr>
                <tr><td>{rt("4. Korrekt")}</td><td>{rt("$G$ har en hamiltonsykel, hvis og bare hvis $G'$ har en lang sti fra $u$ til $u'$ med $k$ kanter.")}</td></tr>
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
            <div className="rule"><b>Optimering vha. terskling:</b> {rt("prøv flere terskler. Med binærsøk i verdiområdet trenger vi bare $\\lg$ av verdiområdet antall forsøk.")}</div>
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
            <h3>Søk og beslutning er like vanskelige for NP-komplette problemer</h3>
            <p>{rt("For en NP-komplett beslutning kan vi finne løsningen med beslutningsproblemet: prøv hvert valg, og sjekk om den delvise løsningen kan fullføres.")}</p>
            <ol className="plain">
              <li>{rt("Er dette en løsning? Det blir polynomisk.")}</li>
              <li>{rt("Kan den delvise løsningen fullføres slik? Bruk samme verifikasjonsalgoritme.")}</li>
              <li>{rt("Kan den delvise løsningen fullføres? Det er altså i NP.")}</li>
              <li>{rt("Søket kan dermed reduseres til beslutningsproblemet.")}</li>
            </ol>
            <div className="rule"><b>Søkeproblemer i NP:</b> {rt("et søkeproblem er NP-hardt hvis beslutningsproblemet er NP-hardt. Det tilsvarer at beslutningsproblemet er NP-komplett. Formelt er det FNP-komplett.")}</div>
            <div className="warn"><b>Faktorisering:</b> {rt("beslutningsproblemet «finnes en faktorisering?» er i P, men vi har ingen polynomisk løsning for søkeproblemet. Om faktorisering var NP-hardt, ville $P = NP$. Det er ikke kjent, og vi tror ikke at det gjelder.")}</div>
            <h3>Optimering og beslutning: MAX-CLIQUE og CLIQUE</h3>
            <div className="rule"><b>Optimering og beslutning:</b> {rt("MAX-CLIQUE (finn den største klikken) er et [[amber:optimeringsproblem]]. CLIQUE (finnes det en klikk med minst $k$ noder?) er [[pink:beslutningsproblemet]]. Det er CLIQUE som er NP-komplett og ligger i figuren.")}</div>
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
            <p>{rt("Historisk er dette egentlig logisk oppfyllbarhet. Vi begynner med kretsversjonen, som i læreboka: CIRCUIT-SAT.")}</p>
            <p>{rt("En boolsk krets er porter (AND, OR og NOT) koblet sammen. Hvert signal er 0 eller 1. Under er en krets med inngangene $x_1$ og $x_2$.")}</p>
            <N13CircuitFig />
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("finnes det en inngang som gjør at utgangen $y$ er 1?")}</div>
            <div className="rule"><b>Verifikasjon:</b> {rt("sertifikatet er inngangsverdiene. Vi simulerer kretsen gate for gate, og sjekker at utgangen er 1. Det er polynomisk.")}</div>
            <h3>Cook-Levin: alt i NP reduserer til CIRCUIT-SAT</h3>
            <p>{rt("Ta et vilkårlig språk $L$ i NP med verifikasjonsalgoritmen $A$. Vi bygger en krets som simulerer $A$, med $x$ låst og $y$ fri. Da er kretsen tilfredsstillbar hvis og bare hvis $x \\in L$.")}</p>
            <N13CookFig />
            <div className="rule"><b>Konsekvens:</b> {rt("reduksjonen er polynomisk, fordi kretsen bare har polynomisk mange porter. Dermed er [[pink:CIRCUIT-SAT]] NP-hard, og siden det er i NP, er det NP-komplett.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("CIRCUIT-SAT er det første problemet som ble vist NP-komplett. Der finnes ingen reduksjon før det. Alle senere NP-kompletthetsbevis bygger på en reduksjon fra et kjent NP-komplett problem.")}</div>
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
