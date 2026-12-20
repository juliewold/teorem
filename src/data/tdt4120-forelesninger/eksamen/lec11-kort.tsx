// @ts-nocheck
// Eksamenskort og øvingskort for forelesning 11 (korteste vei fra alle til alle).
// Oppgavetekstene er originale fra eksamen og øvingen. Fasiten er kontrollert mot løsningsforslagene (losn).
// Svaralternativene er laget for kortene der oppgaven er fritekst eller bare har en celle som spørsmål,
// og er merket «ownOptions». Kortet e24a-15 er flyttet hit fra ekstra-eksamenskort.tsx.
import { OppgFigD2Pi16, OppgFigD3Pi17, OppgFigT3 } from "../forelesning-11/lec11-oppgavefigurer";

const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2016.des.tdt4120.losn.no.pdf" };
const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.des.tdt4120.losn.no.pdf" };
const SRC_19A = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.nov.tdt4120.losn.no.pdf" };
const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.aug.tdt4120.losn.no.pdf" };
const SRC_23A = { oppg: "2023.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2023.aug.tdt4120.losn.no.pdf" };
const SRC_24A = { oppg: "2024.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2024.aug.tdt4120.losn.no.pdf" };
const SRC_26A = { oppg: "2026.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2026.aug.tdt4120.losn.no.pdf" };
const SRC_18A = { oppg: "2018.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.aug.tdt4120.losn.no.pdf" };
const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.des.tdt4120.losn.no.pdf" };
const SRC_O11 ={ oppg: "Øving 11, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026/11", losn: "lf-11 (løsningsforslag til øving 11)" };

// Visningsnummeret for temaene i forelesning 11 (ID → nummer i rekkefølgen). Kortene viser nummeret, ikke ID-en.
export const TEMA_NUMMER_11 = { 3: 4, 4: 5, 5: 3 };
export const medTemaNummer11 = card => (card.lecture === 11 ? { ...card, temaNummer: TEMA_NUMMER_11[card.theme] ?? card.theme } : card);

const EXAM_CARDS_PART_LEC11_KILDE = [
  // ---- Flyttet hit fra andre filer ----
  // (e24a-15 står her først. Teksten og svaralternativene er uendret fra ekstra-eksamenskort.tsx.)

  {
    id: "e16d-16", lecture: 11, theme: 3, year: 2016, term: "17. desember 2016", oppg: 16,
    title: "Floyd-Warshall: D(3) og Π(3) fra figur 3", source: SRC_16D, figure: <OppgFigD2Pi16 />,
    text: ["Under en kjøring av Floyd-Warshall er D(2) og Π(2) som angitt i figur 3. Hva blir D(3) og Π(3)?", "Fyll ut tabellene. Vi antar en implementasjon som i læreboka, der hver iterasjon k lager nye tabeller D(k) og Π(k)."],
    note: "Originalen ber om hele tabellene. Her er spørsmålet begrenset til cellen (4, 1), og svaralternativene er laget for kortet. Hele fasiten står under.",
    ownOptions: true,
    options: [
      { t: "D(3) på (4, 1) = 0, og Π(3) på (4, 1) = 3" },
      { t: "D(3) på (4, 1) = 1, og Π(3) på (4, 1) = 3" },
      { t: "D(3) på (4, 1) = ∞, og Π(3) på (4, 1) = NIL" },
      { t: "D(3) på (4, 1) = 0, og Π(3) på (4, 1) = 4" }
    ]
  },

  {
    id: "e17a-8", lecture: 11, theme: 3, year: 2017, term: "9. august 2017", oppg: 8,
    title: "Floyd-Warshall: D(4) og Π(4) fra figur 4", source: SRC_17A, figure: <OppgFigD3Pi17 />,
    text: ["Lurvik og Smartnes har slått seg sammen, for å finne de korteste veiene mellom alle noder i en rettet, vektet graf. De har valgt å bruke Floyd-Warshall, men etter å ha utført den manuelt i et par iterasjoner har de begynt å lure på om det er noe galt med grafen deres. Du har sagt du skal hjelpe dem med neste iterasjon.", "D(3) og Π(3) er som angitt i figur 4 på neste side. Hva blir D(4) og Π(4)?"],
    note: "Originalen ber om hele tabellene. Her er spørsmålet begrenset til cellen (1, 2), og svaralternativene er laget for kortet. Løsningsforslaget sier at oppgaven er tatt ut av sensur der det gir økt poengsum, fordi svartabellene i eksamenssettet feilaktig var merket D(3) og Π(3).",
    ownOptions: true,
    options: [
      { t: "D(4) på (1, 2) = −6, og Π(4) på (1, 2) = 3" },
      { t: "D(4) på (1, 2) = −6, og Π(4) på (1, 2) = 4" },
      { t: "D(4) på (1, 2) = −3, og Π(4) på (1, 2) = 3" },
      { t: "D(4) på (1, 2) = −8, og Π(4) på (1, 2) = 3" }
    ]
  },

  {
    id: "e17d-4", lecture: 11, theme: 5, year: 2017, term: "4. desember 2017", oppg: 4,
    title: "Transitiv lukning: T(4) fra figur 1", source: SRC_17D, figure: <OppgFigT3 />,
    text: ["Du skal simulere én iterasjon av Transitive-Closure. I figur 1 ser du den rettede grafen som tilsvarer T(3). Du skal beregne T(4) og tegne den tilhørende rettede grafen.", "Fyll inn kantene som mangler i figur 2. Angi retning tydelig. (Hver T(k) er en helt ny tabell.)"],
    note: "Originalen ber om tegning av kantene. Her er svaret valgt blant alternativer som er laget for kortet. Figur 2 i oppgaven er tom.",
    ownOptions: true,
    options: [
      { t: "5 → 1, 5 → 2 og 5 → 3 er de nye kantene" },
      { t: "4 → 5 og 5 → 4 er de nye kantene" },
      { t: "6 → 3 og 6 → 4 er de nye kantene" },
      { t: "Det kommer ingen nye kanter, fordi T(4) = T(3)" }
    ]
  },

  {
    id: "e19a-3", lecture: 11, theme: 3, year: 2019, term: "august 2019", oppg: 3,
    title: "Linje 7 i Floyd-Warshall", source: SRC_19A,
    text: ["Klokland roter frem en sensurert beskrivelse av deler av enda en algoritme, som du gjenkjenner som Floyd-Warshall. Hvordan skal linje 7 egentlig se ut, uten sensurering? (Her holder det med en kort forklaring av hva linjen skal gjøre, om du ikke husker eksakt notasjon fra pensum.)", "Fragmentet: 5 for i = 1 to n; 6 for j = 1 to n; 7 d(k)_ij = [sensurert]."],
    note: "Svaralternativene er laget for kortet. Originalen er en fri forklaring.",
    ownOptions: true,
    options: [
      { t: "d(k)_ij = min(d(k−1)_ij, d(k−1)_ik + d(k−1)_kj)" },
      { t: "d(k)_ij = min(d(k−1)_ij, d(k)_ik + d(k)_kj)" },
      { t: "d(k)_ij = d(k−1)_ik + d(k−1)_kj, uten sammenligning" },
      { t: "d(k)_ij = max(d(k−1)_ij, d(k−1)_ik + d(k−1)_kj)" }
    ]
  },

  {
    id: "e19n-14", lecture: 11, theme: 4, year: 2019, term: "november 2019", oppg: 14,
    title: "Forgjengeren π i Floyd-Warshall", source: SRC_19N,
    text: ["Vurder følgende utsagn om Floyd-Warshall: Hvis d(k)_ij settes til d(k−1)_ik + d(k−1)_kj, så settes π(k)_ij til π(k−1)_ik.", "Stemmer dette? Svar ja eller nei og forklar kort."],
    note: "Svaralternativene er laget for kortet. Originalen krever en kort forklaring.",
    ownOptions: true,
    options: [
      { t: "Nei. π(k)_ij skal settes til π(k−1)_kj, fordi forgjengeren til j på den nye stien kommer fra stien fra k til j." },
      { t: "Ja. π(k)_ij skal være forgjengeren til i, og den er π(k−1)_ik." },
      { t: "Ja. Forgjengeren til j er alltid π(k−1)_ik." },
      { t: "Nei. π(k)_ij skal settes til π(k−1)_ij, fordi den gamle forgjengeren er den riktige." }
    ]
  },

  {
    id: "e21a-7", lecture: 11, theme: 4, year: 2021, term: "august 2021", oppg: 7,
    title: "Hvordan Π konstrueres i Floyd-Warshall", source: SRC_21A,
    text: ["Forklar med egne ord hvordan forgjengermatrisen Π konstrueres i Floyd-Warshall, og hvorfor det gir rett svar."],
    note: "Svaralternativene er laget for kortet. Originalen er en fritekstoppgave, og løsningsforslaget står i svaret.",
    ownOptions: true,
    options: [
      { t: "Startverdien er π_ij = i der det går en kant fra i til j. Hver gang veien via k er kortere, setter vi π_ij = π_kj." },
      { t: "Hver gang veien via k er kortere, setter vi π_ij = k." },
      { t: "π_ij er alltid j, og oppdateres ikke." },
      { t: "Hver gang veien via k er kortere, setter vi π_ij = π_ik." }
    ]
  },

  {
    id: "e23a-3", lecture: 11, theme: 1, year: 2023, term: "august 2023", oppg: 3,
    title: "Hvilket problem løser Floyd-Warshall?", source: SRC_23A,
    text: ["Hvilket problem løser Floyd-Warshall? Her er vi ikke ute etter bare navnet på problemet, men en svært kort beskrivelse av hva problemet er."],
    note: "Svaralternativene er laget for kortet. Løsningsforslaget krever at vi nevner vektet og rettet, og at det gjelder alle par.",
    ownOptions: true,
    options: [
      { t: "Korteste veier fra alle noder til alle andre, i en vektet, rettet graf." },
      { t: "Korteste vei fra én node til alle andre, i en vektet graf." },
      { t: "Største flyt fra en kilde til et sluk i et nettverk." },
      { t: "Minimalt spenntre i en urettet, vektet graf." }
    ]
  },

  {
    id: "e26a-3", lecture: 11, theme: 6, year: 2026, term: "august 2026", oppg: 3,
    title: "Når gir Floyd-Warshall riktig svar med negative kanter?", source: SRC_26A,
    text: ["Hva kreves for at Floyd-Warshall skal gi riktig svar, hvis noen av kantvektene er negative?"],
    note: "Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "Grafen må ikke ha negative sykler." },
      { t: "Alle kantvektene må være positive." },
      { t: "Grafen må være et DAG (ingen sykler)." },
      { t: "Det må finnes en sti fra alle noder til alle andre." }
    ]
  },

  {
    id: "e24a-15", lecture: 11, theme: 5, year: 2024, term: "5. august 2024", oppg: 15,
    title: "Transitiv lukking som teller stier", source: SRC_24A,
    text: ["I Transitive-Closure angir tij om det finnes en sti fra i til j. Anta nå at den rettede grafen er asyklisk. Hvordan kan du endre algoritmen slik at tij blir antall stier fra i til j? Du kan eventuelt beskrive løsningen som en endring av Floyd-Warshall."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Start med 1 for hver direkte kant og 0 ellers. I iterasjon k: t[i][j] = t[i][j] + t[i][k] · t[k][j]." },
      { t: "Bruk Floyd-Warshall med min og +, som gir antall stier." },
      { t: "Bytt ∨ med ∧ og ∧ med ∨, så teller den stiene." },
      { t: "Det går ikke å telle stier med transitiv lukking." }
    ]
  },
  {
    id: "e18d-5", lecture: 11, theme: 4, year: 2018, term: "10. desember 2018", oppg: 5,
    title: "Hva π_ij betyr", source: SRC_18D,
    text: ["Anta at Π er en forgjengermatrise for alle-til-alle-varianten av korteste vei-problemet. Hva representerer π_ij, om du antar π_ij ≠ nil?"],
    note: "Svaralternativene er laget for kortet. Fasiten er kort: forgjengeren til j langs en korteste vei fra i til j.",
    ownOptions: true,
    options: [
      { t: "Forgjengeren til j langs en av de korteste veiene fra i til j." },
      { t: "Etterfølgeren til i langs en av de korteste veiene fra i til j." },
      { t: "Lengden på den korteste veien fra i til j." },
      { t: "Forgjengeren til i langs en av de korteste veiene fra j til i." }
    ]
  },
  {
    id: "e18a-12", lecture: 11, theme: 5, year: 2018, term: "15. august 2018", oppg: 12,
    title: "Oppdatere transitiv lukning etter en ny kant", source: SRC_18A,
    text: ["Anta at du har funnet den transitive lukningen G* = (V, E*) av grafen G = (V, E), i form av en boolsk matrise. Vis hvordan G* kan oppdateres effektivt dersom en kant {u, v} legges til i G. Hva blir kjøretiden?"],
    note: "Svaralternativene er laget for kortet. Fasiten bruker samme idé: nye par kommer fra stier som går gjennom den nye kanten.",
    ownOptions: true,
    options: [
      { t: "For alle s som kan nå u, og alle t som kan nås fra v, sett s → t i matrisen. Kjøretid O(V²)." },
      { t: "Sett bare u → v i matrisen. Kjøretid O(1)." },
      { t: "Sett alle celler i rad u til 1. Kjøretid O(V)." },
      { t: "Kjør Dijkstra fra hver node. Kjøretid O(V · E lg V)." }
    ]
  }
];

export const EXAM_CARDS_PART_LEC11 = EXAM_CARDS_PART_LEC11_KILDE.map(medTemaNummer11);

// Øvingsoppgavene fra øving 11 med løsningsforslag. Kodeoppgavene 9 og 14, refleksjon (1) og korteste-vei-tre (13) er ikke med.
const ov = (id, oppg, title, text, options, extra = {}) => ({
  id, lecture: 11, theme: 7, practice: true, multi: false, ovNo: "11", oppg, year: 2026, term: "øving 11", support: false,
  title, source: SRC_O11, text, note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.", options, ...extra
});

export const OVING_KORT_FOR_F11 = [
  ov("o11-2", 2, "Alle-til-alle med Dijkstra", ["Hvordan kan du finne korteste vei fra alle til alle i en rettet graf med ikke-negative kantvekter ved hjelp av Dijkstras algoritme?"], [
    { t: "Kjør algoritmen én gang." },
    { t: "Kjør algoritmen én gang fra hver node, totalt Θ(V) ganger." },
    { t: "Kjør algoritmen mellom alle par med noder, totalt Θ(V²) ganger." },
    { t: "Ingen av de andre alternativene er korrekte." }
  ]),

  ov("o11-3", 3, "Alle-til-alle med SSSP, og kjøretid", ["Hvordan kan du raskest finne korteste vei mellom alle par med noder i en rettet graf uten negative sykler ved å kjøre en av algoritmene nedenfor fra hver node? Hva blir kjøretiden?"], [
    { t: "Bellman-Ford, O(V²E)" },
    { t: "Bellman-Ford, O(V³)" },
    { t: "Dijkstra med min-haug, O(V² lg V + VE)" },
    { t: "Dijkstra med min-haug, O(VE lg V)" }
  ]),

  ov("o11-4", 4, "Hva forgjengermatrisen forteller", ["Hva forteller πᵢⱼ i en forgjengermatrise oss?"], [
    { t: "Hvor man kom fra på korteste vei fra i til j." },
    { t: "Hvor man må gå for å ta korteste vei fra i til j." },
    { t: "Hvor man må gå for å ta korteste vei fra j til i." },
    { t: "Hvor man kom fra på korteste vei fra j til i." }
  ]),

  ov("o11-5", 5, "Hva π_ij = NIL betyr", ["Hva betyr det at πᵢⱼ = NIL i en forgjengermatrise?"], [
    { t: "Det er aldri mulig å komme seg fra i til j." },
    { t: "Enten er i = j, eller så finnes det ingen sti fra i til j." },
    { t: "Enten er i = j, eller så finnes det ingen sti fra j til i." },
    { t: "Ingen av de andre alternativene er korrekte." }
  ]),

  ov("o11-6", 6, "Kjøretiden til Floyd-Warshall", ["Hva er den strammeste oppgitte øvre grensen for kjøretiden til FLOYD-WARSHALL?"], [
    { t: "O(V³)" },
    { t: "O(VE)" },
    { t: "O(V⁴)" },
    { t: "O(V lg V)" }
  ]),

  ov("o11-7", 7, "Plass i den kompakte versjonen", ["Implementasjonen i CLRS bruker unødvendig mye plass. I praksis bruker man en versjon som krever mindre plass. Hvor mye plass trenger man med en slik implementasjon?"], [
    { t: "Θ(V²)" },
    { t: "Θ(V³)" },
    { t: "Θ(E + V)" },
    { t: "Θ(E)" }
  ]),

  ov("o11-8", 8, "Diagonalen i avstandsmatrisen", ["Ta stilling til følgende utsagn: 1. Etter at Floyd-Warshall har kjørt, kan diagonalen i avstandsmatrisen inneholde positive tall. 2. Etter at Floyd-Warshall har kjørt, kan diagonalen i avstandsmatrisen inneholde negative tall."], [
    { t: "Kun utsagn 1 er sant." },
    { t: "Kun utsagn 2 er sant." },
    { t: "Begge utsagnene er sanne." },
    { t: "Begge utsagnene er usanne." }
  ]),

  ov("o11-10", 10, "Hva t(k)_ij = 0 betyr", ["Dersom t(k)_ij = 0 i TRANSITIVE-CLOSURE, betyr det at ..."], [
    { t: "Det eksisterer en sti fra i til j med lengde større eller lik k." },
    { t: "Det ikke eksisterer en sti fra i til j med lengde større eller lik k." },
    { t: "Det ikke eksisterer en sti fra i til j med lengde mindre eller lik k." },
    { t: "Ingen av de andre alternativene." }
  ]),

  ov("o11-11", 11, "Rekurrensen for transitiv lukning", ["I TRANSITIVE-CLOSURE brukes den binære variabelen t(k)_ij til å indikere om det går en sti fra i til j der alle noder på veien mellom dem må ligge i mengden {1, 2, …, k}. Hva er uttrykket for t(k)_ij når k > 0?"], [
    { t: "t(k)_ij = t(k−1)_ij ∨ (t(k−1)_ik ∧ t(k−1)_kj)" },
    { t: "t(k)_ij = t(k−1)_ij ∧ (t(k−1)_ik ∨ t(k−1)_kj)" },
    { t: "t(k)_ij = t(k−1)_ij ∨ (t(k−1)_jk ∧ t(k−1)_ki)" },
    { t: "t(k)_ij = t(k−1)_ik ∨ t(k−1)_kj" }
  ]),

  ov("o11-12", 12, "Transitiv lukning med den generelle Floyd-Warshall", ["Vi skal implementere transitiv lukning ved å bruke den generelle varianten av Floyd-Warshall. Du skal avgjøre hvilke funksjoner f og g den modifiserte Floyd-Warshall må bruke for å gi den transitive lukningen. Som input får du nabomatrisen T."], [
    { t: "f(x, y) = x eller y, og g(x, y) = x og y" },
    { t: "f(x, y) = min(x, y), og g(x, y) = x + y" },
    { t: "f(x, y) = x og y, og g(x, y) = x eller y" },
    { t: "f(x, y) = x + y, og g(x, y) = x eller y" }
  ])
];
