// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { getLectures } from "./registry";
import { LAERINGSMAL_PER_FORELESNING } from "./laeringsmal";
import { FL_BASE } from "./routes";
import { temaNummer } from "../../../components/lecture/LectureTopicPage/temaNavigasjon";
import { COURSE_LECTURES } from "./lectureIndex";
import {
  LectureGoalList, LectureOverviewFigure, LectureOverviewHeader, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections,
} from "../../../components/lecture/LectureOverview/LectureOverview";
import { BruteFigur } from "./forelesning-01/lec1-intro";
import { DirectAddressTable } from "../bibliotek/algoritmer/direct-address/Figur";
import { StableSortFigure } from "../bibliotek/sortering/StabilFigur";
import { SubproblemGraph } from "../bibliotek/dynamisk-programmering/Begrepsfigurer";
import { GreedyCoins } from "../bibliotek/gradighet/Begrepsfigurer";
import { SpanningTreeExamples } from "../bibliotek/spenntraer/Begrepsfigurer";
import { FastestWayFigure } from "../bibliotek/korteste-vei/Begrepsfigurer";
import { WeightMatrixFigure } from "../bibliotek/korteste-vei-alle-par/Begrepsfigurer";
import { N13KlasseFig } from "./forelesning-13/lec13-figurer";
import { N14ChainFig } from "./forelesning-14/lec14-figurer";

// ---------- Oversiktssider: første side i hver forelesning (etter mønster fra Oversikt.pdf) ----------
// Hver forelesning har: hva den handler om, spørsmålet den svarer på, og en tabell med begrepene.

export const LEC_OVERVIEW = {
  "1": {
    intro: "Algoritmer er oppskrifter. Vi vil vite hvor raskt de blir når input blir større, og at de alltid gir riktig svar.",
    q: "Hvordan måler vi hvor rask en algoritme er?",
    showQ: true,
    note: "Ordinært eksamenspensum. Pensum: innledningen til del I, kap. 1, kap. 2.1–2.2, kap. 3.1–3.2 og innledningen til kap. 25. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "2a": {
    intro: "Her ser vi på hvordan data ligger i minnet, og hvordan vi legger til, finner og fjerner elementer. Valget av datastruktur bestemmer hvor raskt algoritmene blir.",
    q: "Hvilken datastruktur passer til operasjonene vi trenger?",
    note: "Støttelitteratur: pensumheftet side 12 sier at stoffet ikke testes direkte, utover det som dekkes av andre temaer. B1–B5 er likevel læringsmål, og de er undervist her. Kilder: CLRS kap. 10, 11 til 11.3.1 og 16 (s. 460–463). Lysarkene forelesn02a_kort.pdf er kilden for pseudokoden. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "2b": {
    intro: "Her lærer du å skille mellom ulike typer problemer. Mange problemer kan gjøres om til andre problemer, og den ideen bruker vi senere til å vise hvor vanskelige de er.",
    q: "Hvordan beskriver vi problemer, og sammenligner dem?",
    showQ: true,
    note: "Støttelitteratur: appendiks B.1 i pensumheftet. Disse læringsmålene vil ikke bli testet direkte på eksamen, ut over det som dekkes av andre temaer. Forelesningen støtter også A7, C1 og M6, som er undervist i forelesning 1, 3 og 13. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "3": {
    intro: "Her ser vi på splitt og hersk: vi deler et problem i mindre deler, løser delene, og setter sammen svaret. Vi bruker rekurrenser til å beskrive kjøretiden, og lærer metoder for å løse dem.",
    q: "Hvordan løser vi problemer ved å dele dem opp?",
    showQ: true,
    note: "Ordinært eksamenspensum. Pensum: innledningen til del II, kap. 2.3, kap. 4 (innledning og 4.3–4.5), kap. 7, og appendiks C og D i pensumheftet. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "4": {
    intro: "Hvor raskt kan vi sortere, og når kan vi slå sammenligningsgrensen n lg n?",
    note: "Pensum: kap. 8 (Sorting in linear time) og kap. 9 (Medians and order statistics). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). ! markerer prioriterte mål i pensumheftet."
  },
  "5": {
    intro: "Her ser vi på trær der hver node har en forelder, og på hauger, som gir raskt tilgang til det største elementet.",
    note: "Pensum: innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 og kap. 12. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). ! markerer prioriterte mål i pensumheftet."
  },
  "6": {
    intro: "Her ser vi på dynamisk programmering: vi løser delproblemer én gang, lagrer svaret, og bruker det når vi trenger det igjen.",
    note: "Pensum: innledningen til del IV, kap. 14.1 og 14.3–14.4, appendiks E. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "7": {
    intro: "Her ser vi på grådige algoritmer: vi tar alltid det som ser best ut akkurat nå, og løser en mindre instans. Det er raskt, men fungerer bare når vi kan vise at det første valget er trygt.",
    note: "Pensum: kap. 15 i CLRS 4. utgave (innledning og 15.1–15.3). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "8": {
    intro: "Her lærer vi å besøke alle nodene i en graf. Vi bruker bredde-først og dybde-først, og ser hvordan de kan brukes til å finne korteste vei uten vekter, og til å ordne noder etter avhengigheter.",
    q: "Hvordan besøker vi alle noder i en graf?",
    note: "Pensum: innledningen til del VI, kap. 20 i CLRS 4. utgave (Elementary graph algorithms) og appendiks F i pensumheftet. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "9": {
    intro: "Her ser vi på hvordan vi kobler alle nodene i en vektet graf billigst mulig. Det er et grådig problem: vi velger én kant om gangen, og bare trygge kanter er lov. Kruskal og Prim løser det, og begge bruker en datastruktur som gjør valget raskt.",
    q: "Hvordan kobler vi alle noder med lavest mulig vektsum?",
    note: "Pensum: kap. 19 i CLRS 4. utgave (innledning, 19.1 og 19.3) og kap. 21 (Minimum spanning trees). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "10": {
    intro: "Her ser vi på hvordan vi finner korteste vei fra én node til alle andre, i vektede grafer. Vi må være forsiktige med negative kanter, og derfor finnes det flere algoritmer. Vi bruker det samme prinsippet i alle tilfellene: RELAX.",
    q: "Hvordan finner vi korteste vei fra én node til alle andre?",
    note: "Pensum: kap. 22 i CLRS 4. utgave (innledning og 22.1–22.3). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "11": {
    intro: "Her ser vi på korteste vei mellom alle par av noder. Vi kan kjøre Dijkstra fra hver node, men Floyd-Warshall er ofte enklere og tåler negative kanter.",
    q: "Hvordan finner vi korteste vei mellom alle par av noder?",
    note: "Pensum: kap. 23 i CLRS 4. utgave (innledning og 23.2). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. Matrisemultiplikasjon (23.1) og Johnsons algoritme (23.3) er ikke pensum."
  },
  "12": {
    intro: "Her ser vi på hvor mye vi kan sende gjennom et nettverk. Kantene har kapasiteter, og vi vil finne flyten med størst verdi fra kilden til sluket. Det er et av de viktigste verktøyene i algoritmefaget.",
    note: "Pensum: kap. 24 i CLRS 4. utgave (hele kapitlet: 24.1, 24.2 og 24.3). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). Dualitet og primal–dual-metoden, Hopcroft-Karp og baseball-eliminasjon er ikke pensum, og er ikke undervist her."
  },
  "13": {
    intro: "Her lærer vi å vurdere hvor vanskelige problemer er. Vi skiller mellom problemer som kan løses raskt, og problemer der vi bare kan sjekke et ja-svar raskt. Mange vanlige problemer ligger i den siste gruppen.",
    note: "Pensum: kap. 34 i CLRS 4. utgave (34.1–34.3), og appendiks E i pensumheftet (ryggsekk). Appendiks B.2 er støttelitteratur. Pseudokodene følger forelesningslysarkene for forelesning 13. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). Læringsmålene er original ordlyd fra pensumheftet 2026. Øving 13 har kort i temaene 1–4."
  },
  "14": {
    intro: "Her ser vi på de NP-komplette problemene som pensum krever, og hvordan vi viser at et nytt problem er NP-komplett. Det gjør vi ved å redusere et kjent NP-komplett problem til det nye, og bevare svaret begge veier.",
    q: "Hvordan viser vi at et problem er like vanskelig som de vanskeligste?",
    note: "Pensum: kap. 34.4 og 34.5 i CLRS 4. utgave. Lysarkene forelesn14.pdf er kilden. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  }
};

// Hvilke begreper som hører til hvilket tema (rekkefølge som i temaene; tom liste betyr ingen nye begreper).
export const LEC_MAP = {
  "1": [["Algoritme", "Problem", "Instans"], ["n", "Operasjon", "RAM-modellen"], ["Induksjon", "Løkkeinvariant"], ["Insertion-Sort", "Best-case, worst-case, average-case"], ["O", "Ω", "Θ", "o og ω"], [], []],
  "2a": [["Tabell", "Matrise", "Adresse"], ["Stakk (stack)", "Kø (queue)"], ["Lenket liste"], ["Hashtabell"], ["Tabelldobling", "Amortisert analyse"], [], []],
  "2b": [["Søkeproblem", "Beslutningsproblem", "Optimeringsproblem"], ["Reduksjon"], ["Dekomponering"], []],
  "3": [["Rekursjon", "Divide-and-Conquer"], ["Rekurrens", "Substitusjon", "Rekursjonstre"], ["Binærsøk (Bisect)"], ["Merge-Sort"], ["Quicksort", "Randomized-Quicksort"], ["Masterteoremet"], []],
  "5": [["Rotfestet tre"], ["Binært søketre"], ["Max-Heap", "Min-Heap", "MAX-HEAPIFY"], ["BUILD-MAX-HEAP", "Prioritetskø"], ["Heapsort"], []],
  "6": [["Delinstansgraf", "DAG", "Optimal delstruktur", "Enkel vei"], ["Stavkapping (Rod-Cutting)", "Memoisering (top-down)", "Iterasjon (bottom-up)", "Rekonstruksjon"], ["Dynamisk programmering", "Overlappende delinstanser", "Designmetoden", "Tre eller DAG"], ["LCS", "Delsekvens", "Rekonstruksjon"], ["0-1 ryggsekk", "Å ta med eller ikke", "Knapsack′", "HENT-UT", "Kjøretid, bit"], [], []],
  "7": [["Grådig algoritme", "Grådighetsegenskap", "Motseksempel"], ["Fraksjonell ryggsekk"], ["Aktivitetsutvelgelse"], ["Huffman-koder"], [], ["Grådig eller DP?"]],
  "8": [["Nabolister", "Nabomatrise"], ["Generell traversering", "Traverseringstre", "Prioritetskø"], ["BFS (bredde-først)", "Korteste vei uten vekter", "PRINT-PATH"], ["DFS (dybde-først)", "Tidsstempler d og f", "Kantklassifisering", "Bipartitt"], ["DAG", "Topologisk sortering"], ["SCC", "G^T"]],
  "9": [["Spenntre", "MST (minimalt spenntre)", "Korteste-vei-tre"], ["Snitt", "Lett kant", "Trygg kant", "Generic-MST"], ["Disjoint Sets", "Rang", "Stikomprimering"], ["Kruskal"], ["Prim"], ["Kruskal og Prim"], []],
  "10": [["RELAX", "DAG-Shortest-Paths", "Topologisk sortering", "DP-koblingen"], ["Bellman-Ford", "Negativ sykel som kan nås"], ["Dijkstra", "Prim og Dijkstra"], [], [], []],
  "11": [["Korteste vei fra alle til alle", "Vektmatrise W", "Avstandsmatrise D"], ["Trekantulikhet", "i, j og k", "Tillatt mellomnode"], ["Transitiv lukning"], ["Floyd-Warshall", "Rekurrensen", "Negativ sykel"], ["Forgjengermatrise π", "PRINT-ALL-PAIRS-SHORTEST-PATH"], [], []],
  "12": [["Flytnett", "Kilde og sluk", "Kapasitet", "Antiparallelle kanter"], ["Restkapasitet", "Restnett", "Forøkende sti", "Bakoverkant"], ["Ford-Fulkerson", "Heltallsteoremet"], ["Edmonds-Karp"], ["Minimalt snitt", "Maks-flyt/min-snitt"], ["Bipartitt matching", "Reduksjon til flyt"], ["Kjøretid", "Korrekthet"], [], []],
  "13": [["Polynomisk tid", "Pseudopolynomisk tid", "Koding (encoding)", "Konkret og abstrakt problem", "Polynomisk reduksjon"], ["Formelt språk", "Sertifikat", "P", "NP", "co-NP"], ["NP-hard", "NP-komplett", "Konvensjonell hypotese", "P = NP?"], ["Søkeproblem", "Vitnerelasjon", "Terskling", "Faktorisering"], ["CIRCUIT-SAT", "Cook-Levin"], []],
  "14": [["Bevisoppskriften", "Reduksjon"], ["SAT"], ["3-CNF-SAT"], ["CLIQUE"], ["VERTEX-COVER", "Uavhengig mengde"], ["HAM-CYCLE", "TSP"], ["SUBSET-SUM", "Binært ryggsekkproblem", "Lengste enkle vei"], ["Reduksjonskjeden"], ["Eksamensrepetisjon"]]
};

export const OV_COLORS = ["c-blue", "c-purple", "c-teal", "c-orange", "c-pink", "c-green", "c-amber", "c-sky"];

// Figuren som vises på oversiktssiden. Bare forelesninger der én statisk figur gir et godt bilde av stoffet har en.
// Figurene gjenbrukes fra temaene (ingen nye figurer).
const OVERVIEW_FIGURE = {
  "1": BruteFigur,
  "2a": DirectAddressTable,
  "4": StableSortFigure,
  "6": SubproblemGraph,
  "7": GreedyCoins,
  "9": SpanningTreeExamples,
  "10": FastestWayFigure,
  "11": WeightMatrixFigure,
  "13": N13KlasseFig,
  "14": N14ChainFig,
};

// Standard for oversiktssiden (felles for fagene, se components/lecture/LectureOverview): overskrift, kort introduksjon,
// én kompakt figur der det gir mening, og lukkede seksjoner for læringsmål og pensum. Læringsmålene har pensumheftets
// ordlyd, nummer og prioritet (!), merknader og lenker til temaene der de undervises.
function GoalOverview({ o, L, base, lecKey, error }) {
  const labelOf = id => { const t = L.themes.find(x => x.id === id); return !t ? String(id) : t.numbered === false ? t.title : temaNummer(t) + ". " + t.title; };
  const goals = (LAERINGSMAL_PER_FORELESNING[lecKey] || []).map(g => ({
    code: g.kode,
    priority: !!g.prio,
    text: g.tekst,
    note: g.merk,
    links: (g.temaer || []).map(t => ({ href: base + "/" + t, label: labelOf(t) })),
  }));
  const Figure = OVERVIEW_FIGURE[lecKey];
  return (
    <>
      <LectureOverviewIntro>
        {o.intro && <p>{o.intro}</p>}
        {o.showQ && o.q && <p className="lec-ov-question"><b>Spørsmålet vi svarer på:</b> {o.q}</p>}
      </LectureOverviewIntro>
      {Figure && <LectureOverviewFigure><Figure /></LectureOverviewFigure>}
      {error && <p className="lecture-progress-error" role="alert">{error}</p>}
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={`${goals.length} mål`}>
          <LectureGoalList goals={goals} />
          {goals.some(g => g.priority) && <p className="lec-ov-small">! markerer prioriterte mål i pensumheftet.</p>}
        </LectureOverviewSection>
        <LectureOverviewSection title="Pensum">
          {o.note && <p>{o.note}</p>}
          <p>Læringsmål Z1–Z10 i pensumheftet gjelder alle forelesninger. De står i <a href={FL_BASE + "/pensum"}>pensumoppsummeringen</a>.</p>
        </LectureOverviewSection>
      </LectureOverviewSections>
    </>
  );
}

// Oversikten er temaene: hver rad er et tema, og begrepene i temaet står under. Hele raden kan klikkes.
export function OverviewPage({ lecKey, base, error }) {
  const o = LEC_OVERVIEW[lecKey];
  const L = getLectures()[lecKey];
  if (!o) return null;
  const lecture = COURSE_LECTURES.find(item => item.no === lecKey);
  if (LAERINGSMAL_PER_FORELESNING[lecKey]) {
    return (
      <>
        <LectureOverviewHeader kicker={`Forelesning ${lecKey}${lecture && "supporting" in lecture ? " · Støttelitteratur" : ""}`}
          title={lecture ? lecture.title : L.title} />
        <GoalOverview o={o} L={L} base={base} lecKey={lecKey} error={error} />
      </>
    );
  }
  const Oversikt = L.oversikt;
  const forklar = {};
  o.rows.forEach(r => { forklar[r[0]] = r[1]; });
  const map = LEC_MAP[lecKey] || [];
  return (
    <div>
      <p className="lead" style={{ marginTop: 6 }}>{o.intro}</p>
      <div className="rule"><b>Spørsmålet vi svarer på:</b> {o.q}</div>
      {Oversikt && <Oversikt />}
      <h3>Temaene i forelesningen</h3>
      <div style={{ overflowX: "auto" }}>
        <table className="tab">
          <thead><tr><th>Tema</th><th>Begreper i temaet</th></tr></thead>
          <tbody>
            {L.themes.map((t, i) => {
              const terms = map[i] || [];
              return (
                <tr key={t.id} onClick={() => { window.location.hash = base + "/" + t.id; }} style={{ cursor: "pointer" }}>
                  <td style={{ minWidth: 170 }}><a href={base + "/" + t.id} style={{ fontWeight: 600, textDecoration: "none" }}>{t.numbered === false ? t.title : temaNummer(t) + ". " + t.title}</a></td>
                  <td>
                    {terms.length === 0 && <span className="muted small">{t.beskrivelse || "Ingen nye begreper"}</span>}
                    {terms.map((term, k) => (
                      <div key={term} style={{ marginBottom: 4 }}>
                        <b className={OV_COLORS[(i + k) % OV_COLORS.length]}>{term}</b>{forklar[term] ? ": " + forklar[term] : ""}
                      </div>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
