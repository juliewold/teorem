// ---------- Forelesning 14: NP-komplette problemer (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 34.4 og 34.5, og læringsmål N1–N6 i pensumheftet 2026 (side 16).
// Kilde: forelesningens lysark (153 sider). Reduksjonene er kontrollert mot lysarkene.
// Pensumet gir ingen pseudokode for NP-komplette problemer, så det finnes ingen pseudokode her.
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonDefinitions } from "../../../../components/lesson/LessonDefinition/LessonDefinition";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { rt } from "../../../../components/lesson/teachingText";
import { ExamSection } from "../../exams/felles-eksamen";
import { CycleComparison } from "../../bibliotek/algoritmer/ham-cycle/Figur";
import { ThreeCnfFormula } from "../../bibliotek/algoritmer/three-cnf-sat/Figur";
import { ReductionMap } from "../../bibliotek/np-kompletthet/Begrepsfigurer";
import {
  N14CircuitFig, N14CircuitStepper, N14CliqueFig, N14CliqueStepper, N14CliqueVcFig, N14LogicFig,
  N14MetodeFig, N14SatStepper, N14SatTreeFig, N14SubsetStepper, N14TspFig, N14TspStepper, N14VcFig, N14VcHamStepper,
  N14VcStepper, N14WidgetFig,
} from "./lec14-figurer";

// Beviset for en reduksjon, kort: ideen, hvorfor svaret bevares, og tiden.
function ProofIdea({ points }: { points: readonly [name: string, text: string][] }) {
  return points.map(([name, text]) => <p key={name}><b>{name}:</b> {rt(text)}</p>);
}

function Overview() {
  return (
    <div>
      <p>Forelesning 13 viste at CIRCUIT-SAT er NP-komplett. Resten av problemene viser vi NP-komplette ved å redusere fra et problem vi allerede vet er NP-komplett.</p>
      <h3>Oppskriften (N1, N6)</h3>
      <ol className="plain">
        <li>{rt("Vis at $L$ er i NP: et sertifikat kan sjekkes raskt.")}</li>
        <li>{rt("Velg et kjent NP-komplett problem $L'$.")}</li>
        <li>{rt("Lag en funksjon $f$ som gjør en instans av $L'$ til en instans av $L$ i polynomisk tid.")}</li>
        <li>{rt("Vis at svaret bevares begge veier: $x \\in L'$ ⇔ $f(x) \\in L$.")}</li>
      </ol>
      <N14MetodeFig step={5} />
      <Reminder>{"Pilen går fra det kjente $L'$ til det nye $L$. Slik viser vi at $L$ er NP-hard."}</Reminder>
      <CommonMistake>Å redusere fra det nye problemet til et kjent problem. Det sier ingenting om hvor vanskelig det nye er.</CommonMistake>

      <h3>Oversikt over problemene (N2)</h3>
      <p>De åtte første er NP-komplette. For de to siste er pensumkravet at du forstår at de er NP-harde (N4, N5).</p>
      <LessonTable label="Problemene i forelesningen" rowNames columns={["Problem", "Input", "Spørsmål", "Ja når", "Kjenn igjen på eksamen"]} rows={[
        ["CIRCUIT-SAT", "krets med porter og én utgang", "kan utgangen bli $1$?", "det finnes innverdier som gir $1$", "«krets», «porter», «utgang»"],
        ["SAT", "logisk formel $\\varphi$", "finnes en tilordning som gjør $\\varphi$ sann?", "en tilordning gjør $\\varphi$ sann", "formel med $\\wedge$, $\\vee$, $\\neg$"],
        ["3-CNF-SAT", "formel der hvert ledd har $3$ literaler", "finnes en tilordning som gjør formelen sann?", "hvert ledd har minst én sann literal", "«tre literaler per ledd»"],
        ["CLIQUE", "graf $G$ og tall $k$", "finnes en klikk med $k$ noder?", "$k$ noder er parvis forbundet", "«klikk», «alle par er kanter»"],
        ["VERTEX-COVER", "graf $G$ og tall $k$", "finnes et nodedekke med $k$ noder?", "hver kant har et endepunkt i mengden", "«nodedekke», «hver kant»"],
        ["HAM-CYCLE", "urettet graf $G$", "finnes en sykel som besøker alle noder én gang?", "en hamiltonsykel finnes", "«besøk hver node én gang», «sykel»"],
        ["TSP", "komplett graf med kostnader og $k$", "finnes en rundtur med kostnad $\\leq k$?", "rundturen har kostnad høyst $k$", "«rundtur», «kostnad»"],
        ["SUBSET-SUM", "tall $a_1, \\ldots, a_n$ og mål $t$", "finnes en delmengde med sum $t$?", "en delmengde summerer til $t$", "«delmengde», «sum»"],
        ["Binært ryggsekkproblem (N4)", "gjenstander med verdi og vekt, kapasitet $W$ og mål $k$", "finnes et valg med vekt $\\leq W$ og verdi $\\geq k$?", "et valg oppfyller begge", "«ryggsekk», «kapasitet»"],
        ["Lengste enkle vei (N5)", "graf $G$, to noder og $k$", "finnes en enkel sti med minst $k$ kanter?", "en slik sti finnes", "«enkel sti», «lengste»"],
      ]} />
      <p><b>Beslutning:</b> Reduksjoner gjelder ja/nei-spørsmål. Ved optimering, for eksempel «finn den største klikken», bruker vi beslutningsversjonen.</p>
      <h3>Reduksjonskartet</h3>
      <ReductionMap />
    </div>
  );
}

function CircuitSat() {
  return (
    <div>
      <LessonDefinitions definitions={[{ term: "CIRCUIT-SAT", text: "Instans: en krets med logiske porter og én utgang. Spørsmål: kan utgangen bli $1$?" }]} />
      <p>{rt("Svaret er ja når det finnes innverdier som gir $1$ ut. Sertifikatet er innverdiene, og de sjekkes ved å regne ut kretsen.")}</p>
      <p>CIRCUIT-SAT er NP-hard (Cook-Levin, forelesning 13), og i NP, så det er NP-komplett.</p>
      <ExamSection ids={["e23a-18"]} />
    </div>
  );
}

function Sat() {
  return (
    <div>
      <LessonDefinitions definitions={[{ term: "SAT", text: "Instans: en logisk formel $\\varphi$. Spørsmål: finnes en tilordning der $\\varphi$ er sann?" }]} />
      <p>Sertifikatet er tilordningen.</p>
      <h3>CIRCUIT-SAT ≤ SAT</h3>
      <p>{rt("Hver port i kretsen får en variabel, og hver port gir en liten likhet. Alle likhetene sammen, og at utgangen er $1$, blir formelen. Den er sann nøyaktig når kretsen gir $1$.")}</p>
      <N14CircuitFig step={8} />
      <CommonMistake>Å skrive ut kretsen som et uttrykk ved å kopiere deluttrykk. En port som brukes flere ganger, blir da kopiert eksponentielt. Gi heller hver port en variabel.</CommonMistake>
      <LectureFold title="Fordypning: Kretsen steg for steg, og beviset">
        <N14LogicFig />
        <N14CircuitStepper />
        <ProofIdea points={[
          ["Idé", "Én variabel per port, og én liten likhet per port, for eksempel $x_5 \\leftrightarrow (x_1 \\vee x_2)$."],
          ["Formel", "$\\varphi$ er konjunksjonen av alle likhetene, og leddet $x_{10}$."],
          ["Ja ⇔ ja", "Innverdiene bestemmer alle portene. Kretsen gir 1 ⇔ $\\varphi$ er sann."],
          ["Tid og NP", "Størrelsen er lineær i antall porter. SAT er NP-komplett: i NP, fordi tilordningen er et sertifikat, og CIRCUIT-SAT reduserer til det."],
        ]} />
      </LectureFold>
    </div>
  );
}

function ThreeCnfSat() {
  return (
    <div>
      <LessonDefinitions definitions={[
        { term: "Literal", text: "En variabel eller dens negasjon." },
        { term: "Ledd", text: "En ELLER-sammenheng av literaler, for eksempel $x \\vee \\neg y \\vee z$." },
        { term: "3-CNF", text: "En konjunksjon (OG) av ledd der hvert ledd har tre literaler." },
        { term: "3-CNF-SAT", text: "Instans: en formel på 3-CNF-form. Spørsmål: kan den være sann?" },
      ]} />
      <p>Sertifikatet for 3-CNF-SAT er tilordningen.</p>
      <h3>SAT ≤ 3-CNF-SAT</h3>
      <p>{rt("Hver delformel får en ny variabel, og korte ledd fylles ut med hjelpevariabler. Hjelpevariablene er bestemt av $x$-verdiene, så den nye formelen er sann nøyaktig når den gamle er sann.")}</p>
      <N14SatTreeFig step={4} />
      <LectureFold title="Fordypning: Fra SAT til 3-CNF-SAT steg for steg, og beviset">
        <ThreeCnfFormula />
        <N14SatStepper />
        <ProofIdea points={[
          ["Idé", "En ny variabel for hver delformel, og en likhet «variabel ⇔ delformel». Hver likhet gjøres om til ledd med en sannhetstabell."],
          ["Formel", "Ledd med færre enn tre literaler fylles ut med hjelpevariabler: $(a \\vee b)$ blir $(a \\vee b \\vee p) \\wedge (a \\vee b \\vee \\neg p)$."],
          ["Ja ⇔ ja", "Hjelpevariablene er bestemt av $x$-verdiene, så $\\varphi$ er sann ⇔ $\\varphi'$ er sann."],
          ["Tid og NP", "Hver delformel gir et konstant antall ledd, så størrelsen er polynomisk. 3-CNF-SAT er NP-komplett: i NP, og SAT reduserer til det."],
        ]} />
      </LectureFold>
    </div>
  );
}

function Clique() {
  return (
    <div>
      <LessonDefinitions definitions={[
        { term: "Klikk", text: "En mengde noder der alle parene er kanter." },
        { term: "CLIQUE", text: "Instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes en klikk med $k$ noder?" },
      ]} />
      <p>{rt("Eksempel: Klikken $\\{1, 2, 4, 5\\}$ er grønn, og alle de 6 parene er kanter.")}</p>
      <N14CliqueVcFig mode="G" />
      <h3>3-CNF-SAT ≤ CLIQUE</h3>
      <p>Én node per literal. Vi kobler to literaler hvis de er i ulike ledd og ikke er motsatte. En klikk med én literal per ledd er da en tilordning der alle leddene er sanne.</p>
      <N14CliqueFig step={5} />
      <CommonMistake>{"Å la det være kanter mellom motsatte literaler, som $x_1$ og $\\neg x_1$. Da kan en klikk velge begge. De må ikke ha kant mellom seg."}</CommonMistake>
      <LectureFold title="Fordypning: Fra 3-CNF-SAT til CLIQUE steg for steg, og beviset">
        <N14CliqueStepper />
        <ProofIdea points={[
          ["Idé", "Én node per literal. Kant mellom literaler i ulike ledd, unntatt motsatte literaler. Mål $k$ er antall ledd."],
          ["Ja ⇔ ja", "Ja ⇒: en tilordning gir én sann literal per ledd, og de er ikke motsatte, så de danner en klikk. Ja ⇐: en klikk gir én literal per ledd, og de kan settes sanne samtidig."],
          ["Tid og NP", "Høyst $\\binom{3k}{2}$ kanter, altså polynomisk. CLIQUE er NP-komplett: i NP, og 3-CNF-SAT reduserer til det."],
        ]} />
      </LectureFold>
    </div>
  );
}

function VertexCover() {
  return (
    <div>
      <LessonDefinitions definitions={[
        { term: "Nodedekke", text: "En mengde noder der hver kant har minst ett endepunkt i mengden." },
        { term: "VERTEX-COVER", text: "Instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes et nodedekke med $k$ noder?" },
      ]} />
      <p>Komplementet til et nodedekke er en uavhengig mengde.</p>
      <h3>CLIQUE ≤ VERTEX-COVER</h3>
      <p>{rt("Vi lager komplementgrafen $\\bar{G}$: der $G$ har en kant, har $\\bar{G}$ ingen, og omvendt. En klikk i $G$ blir en uavhengig mengde i $\\bar{G}$, og resten av nodene blir et nodedekke.")}</p>
      <N14VcFig step={3} />
      <CommonMistake>{"Å bruke $k$ som mål. Riktig mål er $k' = |V| - k$, ellers blir reduksjonen feil."}</CommonMistake>
      <LectureFold title="Fordypning: Fra CLIQUE til VERTEX-COVER steg for steg, og beviset">
        <N14VcStepper />
        <ProofIdea points={[
          ["Idé", "Komplementgrafen $\\bar{G}$: der $G$ har en kant, har $\\bar{G}$ ingen, og omvendt. Mål $k' = |V| - k$."],
          ["Ja ⇔ ja", "Ja ⇒: en klikk i $G$ er uavhengig i $\\bar{G}$, og resten av nodene dekker alle kantene i $\\bar{G}$. Ja ⇐: et nodedekke med høyst $|V| - k$ noder i $\\bar{G}$ gir minst $k$ noder utenfor dekket. De er uavhengige i $\\bar{G}$, så parvis naboer i $G$."],
          ["Tid og NP", "Komplementet bygges på $O(|V|^2)$ tid. VERTEX-COVER er NP-komplett: i NP, og CLIQUE reduserer til det."],
        ]} />
      </LectureFold>
      <ExamSection ids={["e24a-11", "e16d-20", "e23a-20"]} />
    </div>
  );
}

function HamCycle() {
  return (
    <div>
      <LessonDefinitions definitions={[{ term: "HAM-CYCLE", text: "Instans: en urettet graf. Spørsmål: finnes en sykel som besøker hver node nøyaktig én gang?" }]} />
      <p>Sertifikatet er rekkefølgen av nodene.</p>
      <CycleComparison />
      <h3>VERTEX-COVER ≤ HAM-CYCLE</h3>
      <p>{rt("Hver kant i $G$ blir en liten «bom» som sykelen må gå gjennom. Sykelen må velge nøyaktig $k$ av nodenes lister, og det er dette som tilsvarer et nodedekke med $k$ noder.")}</p>
      <N14WidgetFig step={3} />
      <LectureFold title="Fordypning: Fra VERTEX-COVER til HAM-CYCLE steg for steg, og beviset">
        <N14VcHamStepper />
        <ProofIdea points={[
          ["Idé", "En widget per kant, med tre måter å gå gjennom den. En nodeliste per node, og $k$ selektorer som gjør at sykelen velger akkurat $k$ lister. I eksempelet er $k = 2$."],
          ["Ja ⇔ ja", "Ja ⇒: et nodedekke med $k$ noder gir en sykel som besøker listene til de valgte nodene. Ja ⇐: en hamiltonsykel velger $k$ lister, og de valgte nodene er et nodedekke."],
          ["Tid og NP", "Størrelsen er polynomisk i størrelsen på $G$: 12 noder per kant og $k$ selektorer, og hver selektor har kanter til begge endene av alle nodelistene. HAM-CYCLE er i NP, fordi rekkefølgen av nodene er et sertifikat, så HAM-CYCLE er NP-komplett. Den fulle konstruksjonen står i CLRS 34.5.3, og den trenger vi ikke kunne utenat."],
        ]} />
      </LectureFold>

      <h3>Lengste enkle vei er NP-hard (N5)</h3>
      <p>{rt("Vi kopierer node 1 til en ny node $1'$ med samme naboer, og spør om det finnes en enkel sti fra $1$ til $1'$ med $n$ kanter. En hamiltonsykel gir en slik sti, og omvendt.")}</p>
      <LectureFold title="Fordypning: Beviset for HAM-CYCLE ≤ LONG-PATH">
        <ProofIdea points={[
          ["Idé", "Kopier node 1 til 1′ med samme naboer, og spør etter en enkel sti fra 1 til 1′ med $k = n$ kanter."],
          ["Ja ⇔ ja", "En hamiltonsykel i $G$ gir en sti med $n$ kanter. Omvendt: stien besøker alle de $n$ nodene én gang, og siste kant går til en nabo av 1, så sykelen lukkes."],
          ["Tid og NP", "Én ekstra node og en kopi av kantene. LONG-PATH er NP-hard (N5), og i NP, så den er NP-komplett."],
        ]} />
      </LectureFold>
      <ExamSection ids={["e23a-8", "e26a-20", "e24a-8"]} />
    </div>
  );
}

function Tsp() {
  return (
    <div>
      <LessonDefinitions definitions={[{ term: "TSP", text: "Instans: en komplett graf med heltallige kantkostnader og et tall $k$. Spørsmål: finnes en rundtur som besøker hver node én gang og har total kostnad $\\leq k$?" }]} />
      <h3>HAM-CYCLE ≤ TSP</h3>
      <p>{rt("Kanter i $G$ får kostnad $0$, og alle andre par får kostnad $1$. Da finnes det en rundtur med kostnad $0$ akkurat når $G$ har en hamiltonsykel. Mål: $k = 0$.")}</p>
      <N14TspFig step={4} />
      <CommonMistake>{"Å glemme kantene som ikke er i $G$. Den komplette grafen må ha kanter med kostnad $1$ mellom alle disse parene. Ellers finnes ikke rundturen."}</CommonMistake>
      <LectureFold title="Fordypning: Fra HAM-CYCLE til TSP steg for steg, og beviset">
        <N14TspStepper />
        <ProofIdea points={[
          ["Idé", "Komplett graf på nodene. Kanter i $G$ får kostnad $0$, og de andre parene får kostnad $1$. Mål $k = 0$."],
          ["Ja ⇔ ja", "Ja ⇒: hamiltonsykelen i $G$ gir en rundtur med kostnad 0. Ja ⇐: en rundtur med kostnad 0 bruker bare kanter i $G$, og besøker hver node én gang."],
          ["Tid og NP", "Polynomisk mange kanter. TSP er NP-komplett: i NP, og HAM-CYCLE reduserer til det."],
        ]} />
      </LectureFold>
      <ExamSection ids={["e19n-17", "e25a-7"]} />
    </div>
  );
}

function SubsetSum() {
  return (
    <div>
      <LessonDefinitions definitions={[{ term: "SUBSET-SUM", text: "Instans: ikke-negative heltall $a_1, \\ldots, a_n$ og et mål $t$. Spørsmål: finnes en delmengde med sum $t$?" }]} />
      <p>{rt("Eksempel: $S = \\{1, 2, 4, 7, 9\\}$ og $t = 12$. Svaret er ja, for $1 + 2 + 9 = 12$.")}</p>
      <h3>3-CNF-SAT ≤ SUBSET-SUM</h3>
      <p>{rt("Vi gjør formelen om til et tallspill. Hver literal får et tall, og hvert ledd får to slakktall. En delmengde med sum $t = 1114444$ må velge nøyaktig én literal per variabel, og minst én sann literal per ledd.")}</p>
      <LectureFold title="Fordypning: Fra 3-CNF-SAT til SUBSET-SUM steg for steg, og beviset">
        <N14SubsetStepper />
        <p><b>Tallene:</b> {rt("Tallet for en literal har $1$ i sifferet for variabelen, og $1$ i sifferet for hvert ledd literalen står i. Slakket kan bli $1$, $2$ eller $3$, og fyller opp leddet til $4$.")}</p>
        <ProofIdea points={[
          ["Idé", "Hver literal får et tall, hvert ledd får to slakktall, og målet er $t = 1114444$: tre sifre for variablene og fire for leddene."],
          ["Ja ⇔ ja", "Ja ⇒: velg $x_i$ eller $\\neg x_i$ etter tilordningen, og slakk fyller opp leddene. Ja ⇐: hvert variabelsiffer tvinger én av $x_i$ og $\\neg x_i$, og hvert leddsiffer tvinger minst én sann literal."],
          ["Tid og NP", "Polynomisk mange tall med polynomisk mange siffer. SUBSET-SUM er NP-komplett: i NP, og 3-CNF-SAT reduserer til det."],
        ]} />
      </LectureFold>

      <h3>SUBSET-SUM ≤ binært ryggsekkproblem (N4)</h3>
      <p>SUBSET-SUM reduserer til det binære ryggsekkproblemet, så ryggsekk er NP-hard.</p>
      <LectureFold title="Fordypning: Beviset for SUBSET-SUM ≤ binært ryggsekkproblem">
        <ProofIdea points={[
          ["Idé", "Verdi lik vekt: $v_i = w_i = a_i$. Kapasitet $W = t$, og verdimål $k = t$."],
          ["Ja ⇔ ja", "Et valg med vekt $\\leq t$ og verdi $\\geq t$ har vekt og verdi lik $t$, altså en delmengde med sum $t$. Og omvendt."],
          ["Tid og NP", "Polynomisk i input. Det binære ryggsekkproblemet er NP-hardt (N4)."],
        ]} />
      </LectureFold>
      <ExamSection ids={["e23d-9a"]} />
    </div>
  );
}

function Review() {
  return (
    <div>
      <h3>Dette må du kunne</h3>
      <ul className="plain">
        <li>Bevisoppskriften: NP-sjekk først, deretter én reduksjon fra et kjent NP-komplett problem (N1, N6).</li>
        <li>Listen over de NP-komplette problemene, og hva hvert spør om (N2).</li>
        <li>Retningen i hver reduksjon: fra det kjente til det nye.</li>
        <li>Ryggsekk og lengste enkle vei er NP-harde (N4, N5).</li>
      </ul>
      <h3>Dette bør du forstå</h3>
      <ul className="plain">
        <li>Hovedideen i hver reduksjon: hva som svarer til hva, og hvorfor svaret bevares.</li>
        <li>{rt("Hvorfor CLIQUE → VERTEX-COVER bruker $|V| - k$.")}</li>
      </ul>
      <h3>Dette holder det å kjenne til</h3>
      <ul className="plain">
        <li>Den fulle CLRS-konstruksjonen for HAM-CYCLE, widgetene og selektorene i detalj, og tallkonstruksjonen i SUBSET-SUM.</li>
      </ul>
      <h3>Reduksjonene i én tabell</h3>
      <LessonTable label="Reduksjonene i forelesningen" columns={["Fra (kjent)", "Til (nytt)", "Konstruksjon i ett ord"]} rows={[
        ["CIRCUIT-SAT", "SAT", "ett ledd per port"],
        ["SAT", "3-CNF-SAT", "hjelpevariabler per delformel"],
        ["3-CNF-SAT", "CLIQUE", "én node per literal"],
        ["CLIQUE", "VERTEX-COVER", "komplement, med $|V| − k$"],
        ["VERTEX-COVER", "HAM-CYCLE", "widgets og selektorer (idé)"],
        ["HAM-CYCLE", "TSP", "kostnad $0$ og $1$, grense $k = 0$"],
        ["3-CNF-SAT", "SUBSET-SUM", "tall per literal, og slakk per ledd"],
        ["SUBSET-SUM", "binært ryggsekkproblem", "verdi lik vekt"],
        ["HAM-CYCLE", "lengste enkle vei", "dupliser én node"],
      ]} />
      <CommonMistake several>
        <ul>
          <li>Å redusere feil vei. Reduksjonen går fra det kjente NP-komplette problemet til det nye.</li>
          <li>{rt("Å bruke $k$ i CLIQUE → VERTEX-COVER. Målet er $|V| - k$.")}</li>
          <li>Å tro at NP-harde problemer alltid er i NP.</li>
        </ul>
      </CommonMistake>
      <ExamSection ids={["e23a-18", "e23a-20", "e16d-20", "e25a-7"]} title="Eksamensoppgaver til hele forelesningen" />
    </div>
  );
}

export const LECTURE_ENTRY_14 = {
  no: "14", title: "NP-komplette problemer (ordinært eksamenspensum)", themes: [
    { id: 10, title: "Introduksjon og problemoversikt", numbered: false, C: Overview },
    { id: 1, title: "CIRCUIT-SAT", C: CircuitSat },
    { id: 2, title: "SAT", C: Sat },
    { id: 3, title: "3-CNF-SAT", C: ThreeCnfSat },
    { id: 4, title: "CLIQUE", C: Clique },
    { id: 5, title: "VERTEX-COVER", C: VertexCover },
    { id: 6, title: "HAM-CYCLE", C: HamCycle },
    { id: 7, title: "TSP", C: Tsp },
    { id: 8, title: "SUBSET-SUM", C: SubsetSum },
    { id: 9, title: "Eksamensrepetisjon", C: Review },
  ]
};
