// ---------- Forelesning 13: NP-kompletthet ----------
// Pensum: CLRS 4. utg. kap. 34.1–34.3 (s. 1048–1071), pensumheftet appendiks E (ryggsekk). Appendiks B.2 er støtte.
// Læringsmål M1–M12 står i laeringsmal.ts og er ordrett fra pensumheftet 2026.
// Kilde for pseudokode og figurer: forelesningslysarkene for forelesning 13 (242 lysark). VERIFY-pseudokoden er lysark 89 og 115, søk er lysark 173–178.
// Pseudokoden og simuleringen av VERIFY-SHORT-PATH ligger i fagbiblioteket.
// HAS-LONG-PATH er en svart boks i lysark 59–70. Vi bruker bare at den svarer riktig.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { N13KisteSim, N13UniversalSim, N13TersklingSim } from "./lec13-animasjoner";
import { VerifyShortPathSimulation } from "../../bibliotek/algoritmer/verify-short-path/Simulering";
import { CircuitFigure } from "../../bibliotek/algoritmer/circuit-sat/Figur";
import { NpPlayer } from "../../bibliotek/np-kompletthet/Avspiller";
import { CertificateFigure, ClassMap, GraphEncoding, NumberInBits, ProblemTypes, ProofSteps, ReductionDirectionFigure } from "../../bibliotek/np-kompletthet/Begrepsfigurer";
import { EXAMPLE_NODES, exampleEdges, type NodePositions, type StyledEdge } from "../../bibliotek/np-kompletthet/eksempelgraf";
import type { Role } from "../../bibliotek/np-kompletthet/farger";
import { RoleGraph } from "../../bibliotek/np-kompletthet/RolleGraf";
import type { NpStep, Variable } from "../../bibliotek/np-kompletthet/steg";
import { N13_HAM_NODES, N13Scenarier, N13CookFig } from "./lec13-figurer";

// ---------- Simulering: HAM-CYCLE til LONG-PATH ----------
// Linjene i stegene viser til denne koden.
export const N13_HAM_REDUCTION = [
  "choose some vertex u",
  "add a new vertex u'",
  "for each vertex v in G.Adj[u]",
  "  add the edge (u', v)",
  "k = |G.V| − 1",
  "return HAS-LONG-PATH(G, u, u', k)"
];

// HAM-CYCLE reduseres til HAS-LONG-PATH. Kopien 1' kobles til naboene til 1.
const HAM_VARS = ({ u = false, up = false, k = null, p = null }: { u?: boolean; up?: boolean; k?: number | null; p?: string | null }): Variable[] => [
  { n: "u", role: "u", v: u ? 1 : "–" },
  { n: "u′", role: "up", v: up ? "1′" : "–" },
  { n: "k", role: "k", v: k === null ? "–" : k },
  { n: "p", role: "p", v: p === null ? "–" : p, wide: true }
];
const HAM_ADD: StyledEdge[] = [["1'", "2", "add"], ["1'", "3", "add"]];
const HAM_SYKEL: [number, number][] = [[1, 2], [2, 4], [4, 5], [5, 7], [7, 6], [6, 3], [3, 1]];
const HAM_STI: [number, number | string][] = [[1, 2], [2, 4], [4, 5], [5, 7], [7, 6], [6, 3], [3, "1'"]];

const HAM_STEG: (NpStep & { edges: StyledEdge[]; nodes: NodePositions; roles: Partial<Record<string, Role>> })[] = [
  { eq: "Har G en hamiltonsykel?", txt: "G har 7 noder. En hamiltonsykel besøker hver node én gang og kommer tilbake til start.", vars: HAM_VARS({}), edges: exampleEdges({}), nodes: EXAMPLE_NODES, roles: {} },
  { line: "1", eq: "[[u:u]] = 1", txt: "Vi kan velge hvilken node som helst. Vi velger 1, som er nabo med 2 og 3.", vars: HAM_VARS({ u: true }), edges: exampleEdges({}), nodes: EXAMPLE_NODES, roles: { "1": "u" } },
  { line: ["2", "3", "4"], eq: "[[up:u′]] = 1′, med kanter til 2 og 3", txt: "1′ får de samme naboene som 1. Den nye grafen G′ har 8 noder.", vars: HAM_VARS({ u: true, up: true }), edges: exampleEdges({ extra: HAM_ADD }), nodes: N13_HAM_NODES, roles: { "1": "u", "1'": "up" } },
  { line: "5", eq: "[[k:k]] = |G.V| − 1 = 8 − 1 = 7", txt: "En sti med 7 kanter må besøke alle de 8 nodene i G′.", vars: HAM_VARS({ u: true, up: true, k: 7 }), edges: exampleEdges({ extra: HAM_ADD }), nodes: N13_HAM_NODES, roles: { "1": "u", "1'": "up" } },
  { line: "6", q: "HAS-LONG-PATH(G′, 1, 1′, 7)?", cond: "Ja", eq: "Ja: en sti med 7 kanter fra 1 til 1′", txt: "HAS-LONG-PATH er en svart boks her. Vi bruker bare at den svarer riktig.", vars: HAM_VARS({ u: true, up: true, k: 7, p: "7 kanter" }), edges: exampleEdges({ extra: HAM_ADD, sti: HAM_STI, stil: "cert" }), nodes: N13_HAM_NODES, roles: { "1": "u", "1'": "up" } },
  { eq: "Ferdig! Fjern 1′ og lukk sykelen i 1", txt: "1 → 2 → 4 → 5 → 7 → 6 → 3 → 1 er en hamiltonsykel i G. Derfor er HAM-CYCLE ≤P LONG-PATH.", vars: HAM_VARS({ u: true, k: 7, p: "sykel i G" }), edges: exampleEdges({ sti: HAM_SYKEL, stil: "cycle" }), nodes: EXAMPLE_NODES, roles: { "1": "u", "7": "v" }, final: true }
];

export function N13HamSim() {
  return (
    <NpPlayer
      title="Reduksjon: HAM-CYCLE til LONG-PATH"
      steps={HAM_STEG}
      render={st => <RoleGraph nodes={st.nodes} edges={st.edges} nodeRole={st.roles} aria="Graf G med ny node 1′ i G′, og hamiltonsykelen i G." />}
    />
  );
}

// ---------- Temaene ----------
function ReductionDirection() {
  return (
    <div>
      <p><b>Må kunne:</b> Definisjonene av P, NP, co-NP, NP-hard og NP-komplett, og at en polynomisk reduksjon bevarer svaret.</p>
      <p><b>Må forstå:</b> Koding av instanser (M1), konkret og abstrakt (M3), relativ vanskegrad (M6) og hvorfor binær ryggsekk ikke er polynomisk (M2).</p>
      <p>{rt("En reduksjon fra $A$ til $B$ sier: hvis vi kan løse $B$, kan vi løse $A$. Derfor er $A$ ikke vanskeligere enn $B$. Vi bruker det motsatt: vi reduserer fra et vanskelig problem til et nytt, for å vise at det nye er minst like vanskelig.")}</p>
      <ReductionDirectionFigure />
      <LessonTable label="Hva en reduksjon forteller oss" rowNames columns={["Reduksjon", "Hva den forteller oss"]} rows={[
        ["Til noe enkelt", "Vi kan løse det vanskelige ved å løse det enkle."],
        ["Fra noe vanskelig", "Vi får en nedre grense: det nye er minst like vanskelig."],
        ["Fra noe enkelt, eller til noe vanskelig", "Sier nesten ingenting om vanskeligheten."],
      ]} />
      <LessonDefinitions definitions={[{ term: "Polynomisk reduksjon, $A \\leq_P B$", text: "Vi kan oversette en instans $x$ av $A$ til $f(x)$ av $B$ i polynomisk tid, med $x \\in A$ hvis og bare hvis $f(x) \\in B$." }]} />
      <Reminder>{"For å vise at $B$ er NP-hard, reduser fra et $A$ som allerede er NP-hardt: $A \\leq_P B$."}</Reminder>
      <CommonMistake>{"Å redusere fra $B$ til et kjent vanskelig problem. Det sier ingenting om hvor vanskelig $B$ er. Reduser fra det kjente vanskelige problemet $A$ til $B$."}</CommonMistake>
      <LectureFold title="Fordypning: Skattekistene, et bilde på retningen">
        <p>{rt("Hvis nøkkelen til $A$ ligger i $B$, kan vi åpne $A$ ved å åpne $B$.")}</p>
        <N13KisteSim />
      </LectureFold>

      <h3>Eksempel: HAM-CYCLE til LONG-PATH</h3>
      <p>{rt("LONG-PATH spør om det finnes en enkel sti fra $u$ til $v$ med minst $k$ kanter. Vi reduserer HAM-CYCLE til LONG-PATH ved å kopiere node 1 til en ny node $1'$ med samme naboer, og spør om det finnes en enkel sti fra $1$ til $1'$ med minst $k = |V|$ kanter, der $V$ er nodene i den opprinnelige grafen.")}</p>
      <LectureFold title="Fordypning: Reduksjonen fra HAM-CYCLE til LONG-PATH steg for steg">
        <N13HamSim />
      </LectureFold>
      <p><b>Hva vi viser:</b> {rt("$\\text{HAM-CYCLE} \\leq_P \\text{LONG-PATH}$. LONG-PATH er minst like vanskelig som HAM-CYCLE.")}</p>

      <h3>Input og koding (M1, M3)</h3>
      <LessonDefinitions definitions={[
        { term: "Konkret problem", text: "Instansene er binærstrenger, og kjøretiden måles i lengden av strengen." },
        { term: "Abstrakt problem", text: "Instansene er objekter, for eksempel grafer. Vi må velge en koding før vi kan måle tid." },
      ]} />
      <GraphEncoding />

      <h3>Ryggsekk: polynomisk i tall, men ikke i bits (M2)</h3>
      <p>{rt("0-1-ryggsekken kan løses på tid $\\Theta(nW)$. Tallet $W$ har bare $\\lg W$ bits, så tiden er eksponentiell i input-størrelsen. Vi kaller det pseudopolynomisk.")}</p>
      <LectureFold title={rt("Fordypning: Hvor mange bits $W$ bruker")}>
        <NumberInBits />
      </LectureFold>
      <ExamSection ids={["e21a-9", "e24a-ab", "e24d-13", "e24a-9"]} />
      <ExamSection ids={["ov13-15", "ov13-5", "ov13-7", "ov13-9"]} title="Øving 13" />
    </div>
  );
}

function Verification() {
  return (
    <div>
      <p>NP er klassen der ja-svar kan sjekkes raskt med et sertifikat. Det er å sjekke, ikke å finne.</p>
      <CertificateFigure />
      <p><b>Verifikatoren sjekker:</b> At lengden er lov, at endepunktene er riktige, og at hver kant finnes. For en lang sti må stien også være enkel.</p>
      <LectureFold title="Fordypning: Verifikasjonen steg for steg">
        <VerifyShortPathSimulation validOnly />
      </LectureFold>

      <h3>Formelt språk (M4)</h3>
      <p>{rt("Et beslutningsproblem $Q$ kan skrives som språket $L = \\{x : Q(x) = 1\\}$. Instansen $x$ hører til språket hvis og bare hvis svaret er ja.")}</p>

      <h3>P, NP og co-NP (M5)</h3>
      <LessonTable label="Klassene P, NP og co-NP" rowNames columns={["Klasse", "Betydning", "Eksempel"]} rows={[
        ["P", "ja/nei kan avgjøres raskt", "finnes en sti med $\\leq k$ kanter?"],
        ["NP", "ja-svar kan sjekkes raskt", "finnes en hamiltonsykel?"],
        ["co-NP", "nei-svar kan sjekkes raskt", "finnes ingen hamiltonsykel?"],
      ]} />
      <p><b>Sammenhengen:</b> {rt("$P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$. Hvis vi kan løse problemet direkte, trenger vi ikke sertifikatet.")}</p>
      <Reminder>P er raske problemer. NP er problemer der ja-svar er raske å sjekke. Vi vet ikke om de er like.</Reminder>
      <ExamSection ids={["e22a-8", "e19a-gl", "e17a-10"]} />
      <ExamSection ids={["ov13-14", "ov13-18", "ov13-19"]} title="Øving 13" />
    </div>
  );
}

function Completeness() {
  return (
    <div>
      <p>{rt("Et NP-hardt $B$ er minst like vanskelig som alt i NP: alt i NP reduserer til $B$. Hvis $B$ også er i NP, er $B$ NP-komplett. NP-hard trenger ikke være i NP.")}</p>
      <ClassMap />
      <LessonTable label="NP-hard og NP-komplett" rowNames columns={["Klasse", "Betydning", "Merk"]} rows={[
        ["NP-hard", "minst like vanskelig som alt i NP", "trenger ikke å ligge i NP, for eksempel stopp-problemet"],
        ["NP-komplett", "NP-hard og i NP", "både en øvre grense (i NP) og en nedre grense (NP-hard)"],
      ]} />
      <Reminder>NP-komplett = NP-hard + i NP. Det gir både en øvre grense (i NP) og en nedre grense (NP-hard).</Reminder>
      <LectureFold title="Fordypning: Universalnøkkelen, eller hvorfor én reduksjon er nok">
        <N13UniversalSim />
      </LectureFold>
      <N13Scenarier />

      <h3>Hypotesen (M9)</h3>
      <p><b>Konvensjonell hypotese:</b> {rt("De fleste tror at $P \\neq NP$. Det er ikke bevist.")}</p>
      <p><b>{rt("Hvis $P = NP$:")}</b> {rt("Alle ikke-trivielle språk i $P$ er NP-komplette.")}</p>
      <p><b>{rt("Hvis $P \\neq NP$:")}</b> {rt("Ingen NP-komplette språk er i $P$.")}</p>

      <h3>Slik viser vi NP-hardhet og NP-kompletthet (M7)</h3>
      <ProofSteps />
      <p><b>Hovedidé:</b> Reduser fra et kjent NP-komplett problem. Alt i NP reduserer til det, og reduksjon er transitiv, så alt i NP reduserer også til vårt problem.</p>
      <p>Eksempel: LONG-PATH er NP-komplett. Den er i NP, fordi stien er et sertifikat. HAM-CYCLE reduserer til den, som vist i tema 1.</p>
      <CommonMistake several>
        <ul>
          <li>Å redusere fra vårt problem til et kjent NPC-problem. Reduser fra det kjente til vårt problem.</li>
          <li>Å si at problemet er NP-komplett fordi det er i NP. Vi må også vise NP-hardhet.</li>
          <li>{rt("Å si at et NP-hardt problem ikke kan løses raskt. Det er ikke bevist, for ingen har vist verken $P = NP$ eller $P \\neq NP$.")}</li>
        </ul>
      </CommonMistake>
      <ExamSection ids={["e18a-5", "e23a-6", "e26a-12", "e25d-20"]} />
      <ExamSection ids={["ov13-2", "ov13-3", "ov13-4", "ov13-12", "ov13-20", "ov13-21"]} title="Øving 13" />
    </div>
  );
}

function ProblemForms() {
  return (
    <div>
      <p>Et søkeproblem finner en løsning. Beslutningsproblemet spør bare om en løsning finnes.</p>
      <ProblemTypes />

      <h3>Optimering og terskling (M10)</h3>
      <p><b>Terskling fra optimering:</b> Løs optimeringsproblemet, og sjekk om den beste løsningen er god nok.</p>
      <p><b>Optimering fra terskling:</b> Prøv flere terskler med binærsøk.</p>
      <LectureFold title="Fordypning: Binærsøk på terskelen steg for steg">
        <N13TersklingSim />
      </LectureFold>
      <CommonMistake>Å kalle et optimeringsproblem NP-komplett. NP-kompletthet gjelder beslutningsproblemer, så bruk tersklingsproblemet.</CommonMistake>

      <h3>Søk og beslutning (M11)</h3>
      <ol className="plain">
        <li><b>Beslutning ≤ søk:</b> Et søkeprogram løser beslutningsproblemet direkte.</li>
        <li><b>Søk ≤ beslutning:</b> Bygg løsningen ett valg om gangen, og spør beslutningsproblemet om den delvise løsningen kan fullføres.</li>
      </ol>

      <h3>Optimering og klikk</h3>
      <p>{rt("MAX-CLIQUE (finn den største klikken) er et optimeringsproblem. CLIQUE (finnes det en klikk med minst $k$ noder?) er beslutningsproblemet.")}</p>
      <Reminder>Søk, beslutning og optimering er like vanskelige for NP-komplette problemer. Vi må være presise om hva vi påstår.</Reminder>
      <ExamSection ids={["ov13-6", "ov13-16", "ov13-17"]} title="Øving 13" />
    </div>
  );
}

function Satisfiability() {
  return (
    <div>
      <p>{rt("CIRCUIT-SAT er det første problemet som vises NP-komplett, direkte. Spørsmålet er om en krets kan gi utgang $1$ for et riktig valg av innverdier.")}</p>
      <CircuitFigure />
      <LessonDefinitions definitions={[{ term: "CIRCUIT-SAT", text: "Instans: en krets med logiske porter og én utgang. Spørsmål: finnes innverdier som gir utgang $1$?" }]} />
      <p>Sertifikatet er innverdiene.</p>

      <h3>Cook-Levin: idéen (M12)</h3>
      <ol className="plain">
        <li>CIRCUIT-SAT er i NP: vi sjekker sertifikatet ved å regne ut kretsen.</li>
        <li>{rt("For et vilkårlig språk $L$ i NP finnes en polynomisk sjekk $A$. Vi bygger en krets som gjør det samme, med $x$ innbakt og $y$ som frie innverdier.")}</li>
        <li>{rt("Kretsen gir $1$ akkurat når $x \\in L$.")}</li>
      </ol>
      <LectureFold title="Fordypning: Kretsen i beviset">
        <N13CookFig />
      </LectureFold>
      <p><b>Konsekvens:</b> CIRCUIT-SAT er NP-hard. Siden det også er i NP, er det NP-komplett.</p>
      <p><b>Pensum:</b> Du må forstå ideen, ikke alle detaljene i beviset.</p>
    </div>
  );
}

function Review() {
  return (
    <div>
      <h3>Dette må du kunne</h3>
      <ul className="plain">
        <li>Definisjonene av P, NP, co-NP, NP-hard og NP-komplett.</li>
        <li>Sertifikat: ja-svar kan sjekkes raskt.</li>
        <li>Polynomisk reduksjon og retningen: fra kjent vanskelig til nytt.</li>
        <li>Hvordan vise NP-hardhet: reduser fra et kjent NP-komplett problem, og sjekk at reduksjonen er polynomisk og bevarer svaret.</li>
        <li>Forskjellen på beslutning, søk, optimering og terskling.</li>
        <li>Ryggsekk er ikke polynomisk i antall bits (M2).</li>
      </ul>
      <h3>Dette bør du forstå</h3>
      <ul className="plain">
        <li>Hvorfor reduksjonen går den veien den gjør.</li>
        <li>{rt("Hvorfor $P \\subseteq NP$ og $P \\subseteq co\\text{-}NP$.")}</li>
        <li>Ideen bak Cook-Levin: alt i NP kan simuleres av en krets, og CIRCUIT-SAT er NP-komplett.</li>
      </ul>
      <h3>Dette holder det å kjenne til</h3>
      <ul className="plain">
        <li>{rt("$P = NP$ og $P \\neq NP$ er åpne. Den konvensjonelle hypotesen er $P \\neq NP$.")}</li>
        <li>{rt("Karp-reduksjoner kan ikke gå til det tomme språket eller til $\\Sigma^*$.")}</li>
      </ul>
      <CommonMistake several>
        <ul>
          <li>Å redusere fra det nye problemet til det kjente. Reduser fra det kjente vanskelige problemet til det nye.</li>
          <li>{rt("Å regne $n \\cdot W$ som polynomisk. Tall må måles i bits.")}</li>
          <li>Å tro at NP betyr å finne ja-svar raskt. NP betyr å sjekke dem raskt.</li>
          <li>Å tro at et NP-hardt problem alltid er i NP.</li>
        </ul>
      </CommonMistake>
      <p className="small muted">Øving 13: kortene ligger under temaene 1–4. Spørsmål 1, 8, 10, 11, 13, 22 og 23–24 har ikke kort.</p>
    </div>
  );
}

export const LECTURE_ENTRY_13 = {
  no: "13", title: "NP-kompletthet (ordinært eksamenspensum)", themes: [
    { id: 1, title: "Reduksjon", C: ReductionDirection },
    { id: 2, title: "Verifikasjon", C: Verification },
    { id: 3, title: "Kompletthet", C: Completeness },
    { id: 4, title: "Nyansering", C: ProblemForms },
    { id: 5, title: "Oppfyllbarhet", C: Satisfiability },
    { id: 6, title: "Eksamensrepetisjon", C: Review },
  ]
};
