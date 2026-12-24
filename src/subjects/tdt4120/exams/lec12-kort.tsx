// Eksamenskort og øvingskort for forelesning 12 (maksimal flyt). Kortene er kontrollert mot løsningsforslagene (losn)
// og lf-12. Eldre kort fra forelesning 12 ligger fortsatt i ekstra-eksamenskort.tsx og lec11-13-eksamenskort.tsx.
// Figurene er gjenskapt med samme noder og tall som i oppgaven (se forelesning-12/lec12-oppgavefigurer.tsx).
import { FigOving6, FigOving12, FigOving13, FigEksamen2016, FigEksamen2017, FigEksamen2021, FigEksamen2024, FigKOrient, FigOving20 } from "../lectures/forelesning-12/lec12-oppgavefigurer";
import { SRC_16D2, SRC_17A2, SRC_17D2, SRC_18A, SRC_20N, SRC_24D2, SRC_O12 } from "./eksamenKilder";

const SRC_19A = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.nov.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.des.tdt4120.losn.no.pdf" };

// Nye eksamenskort fra eksamen 2019 aug., 2019 nov., 2017 des. og 2020 nov. Oppgavetekst er fra eksamen.
// Svaralternativene er laget for kortene.
export const EXAM_CARDS_LEC12_NEW = [
  {
    id: "e19a-11", origin: { kind: "original" }, lecture: 12, theme: 2, year: 2019, term: "7. august 2019", oppg: 11,
    title: "Restnett: framover og bakover", source: SRC_19A,
    text: ["Hvis kanten (u, v) i et flytnettverk har flyt 4 og kapasitet 11, hvilke kanter vil finnes mellom u og v i restnettet, og hvilke kapasiteter vil de ha?"],
    ownOptions: true,
    options: [
      { t: "Framover (u, v) med kapasitet 7, og bakover (v, u) med kapasitet 4." },
      { t: "Framover (u, v) med kapasitet 11, og bakover (v, u) med kapasitet 4." },
      { t: "Framover (u, v) med kapasitet 7, og bakover (v, u) med kapasitet 0." },
      { t: "Bare (u, v) med kapasitet 7, fordi bakoverkanten bare finnes i flytnettet." }
    ]
  },
  {
    id: "e19n-13", origin: { kind: "original" }, lecture: 12, theme: 2, year: 2019, term: "28. november 2019", oppg: 13,
    title: "Fra restkapasitet til flyt og kapasitet", source: SRC_19N,
    text: ["I et flytnett, hvis du har restkapasiteter cf(u, v) = 9 og cf(v, u) = 3, og f(u, v) > 0, hva er flyten f(u, v) og kapasiteten c(u, v)? Oppgi verdiene som to tall med skråstrek imellom, for eksempel 1/2 hvis f(u, v) = 1 og c(u, v) = 2."],
    ownOptions: true,
    options: [
      { t: "3/12" },
      { t: "9/12" },
      { t: "3/9" },
      { t: "12/3" }
    ]
  },
  {
    id: "e17d-5b", origin: { kind: "original" }, lecture: 12, theme: 5, year: 2017, term: "4. desember 2017", oppg: 5,
    title: "Partall i kapasitet gir partall i maks-flyt", source: SRC_17D,
    text: [
      "I et flytnettverk der kapasitetene er partall vil maksimal flytverdi være et partall. Hvorfor?"
    ],
    ownOptions: true,
    options: [
      { t: "Maks-flyt er lik min-snitt, og kapasiteten til et snitt er en sum av kapasiteter. En sum av partall er et partall." },
      { t: "Ford-Fulkerson sender alltid 2 enheter om gangen, så flyten blir et partall." },
      { t: "Alle stier har lengde 2 i et nettverk med partall-kapasiteter." },
      { t: "Flyten i hver kant er et partall, og da er summen også et partall." }
    ]
  },
  {
    id: "e20n-8", origin: { kind: "original" }, lecture: 12, theme: 7, year: 2020, term: "24. november 2020", oppg: 8,
    title: "Ford-Fulkerson er pseudopolynomisk, ikke NP-hard", source: SRC_20N,
    text: [
      "Din venn Lurvik har lest at Ford-Fulkerson har pseudopolynomisk kjøretid, og mener det er fordi maks-flyt egentlig er NP-hardt. Han argumenterer som følger: Maks-flyt er et spesialtilfelle av såkalt vektet hyperflyt (min-cost hyperflow), der kantene har vekter og hver kant kan være koblet til flere noder – og i artikkelen A Hypergraph Network Simplex Algorithm skriver Beckenbach (2018, oversatt): «Spesifikt så er det NP-hardt å finne en heltallig vektet hyperflyt (f.eks. ved å redusere til 3D-Matching) […].»",
      "Diskuter påstandene til Lurvik og utsagnet fra Beckenbach.",
      "Forklar og utdyp. Knytt til relevant teori, gjerne i ulike deler av pensum."
    ],
    ownOptions: true,
    options: [
      { t: "Ford-Fulkerson er pseudopolynomisk fordi kjøretiden avhenger av verdien [[f12:$|f^*|$]]. Lurviks argument er feil, og reduksjonen går den gale veien." },
      { t: "Lurvik har rett: maks-flyt er NP-hardt, siden hyperflyt er NP-hardt." },
      { t: "Pseudopolynomisk betyr at kjøretiden er polynomisk i antall bits, så Ford-Fulkerson er polynomisk." },
      { t: "Beckenbach har vist at maks-flyt er NP-hardt, fordi 3D-matching kan reduseres til maks-flyt." }
    ]
  }
];

const ov = (id: string, oppg: number, title: string, text: string[], options: { t: string }[], extra: object = {}) => ({
  id, origin: { kind: "exercise" }, lecture: 12, theme: 8, practice: true, multi: false, ovNo: "12", oppg, year: 2026, term: "øving 12", support: false,
  title, source: SRC_O12, text, note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.", options, ...extra
});
const ovFri = (id: string, oppg: number, title: string, text: string[], options: { t: string }[], extra: object = {}) => ({
  ...ov(id, oppg, title, text, options, extra),
  origin: { kind: "exercise", detail: "Svaralternativene er laget for kortet." },
  note: "Øvingen har fritekst eller tall. Svaralternativene er laget for kortet, og fasit er fra løsningsforslaget."
});

// Øving 12. Flervalgsoppgavene er fra øvingen. Oppgave 6–13 har figuren fra øvingen, gjenskapt med samme tall.
// Kodeoppgaven (17) og ekstraoppgaven (21) er ikke med her. Oppgave 16, 19 og 20 er trening uten automatisk retting.
export const OVING_KORT_FOR_F12 = [
  ov("o12-2", 2, "Å gjøre om et problem til flyt", ["Flere fabrikker med begrenset produksjonskapasitet skal levere til flere eksamenslokasjoner. Transportnettet har antiparallelle kanter mellom fabrikkene. Hvilke endringer trengs for å bruke pensumets flytnettmodell?"], [
    { t: "Legge til et supersluk bak alle eksamenslokasjonene og en superkilde bak alle fabrikkene, med kapasitet lik produksjonskapasiteten mellom kilden og fabrikkene, og kapasitet ∞ mellom lokasjonene og sluket." },
    { t: "Fjerne syklene som er mellom fabrikkene, siden de kan hindre oss i å finne en maksimal flyt." },
    { t: "Splitte fabrikk-nodene i to uten å legge til supersluk og superkilde, med kapasitet lik produksjonskapasiteten mellom de to nodene." },
    { t: "Splitte de antiparallelle kantene som går mellom fabrikkene i to, og legge en node mellom de to nye kantene." }
  ], { multi: true }),

  ov("o12-3", 3, "Notasjonen på en kant", ["Hva betyr notasjonen 3/6 på den rettet kanten fra u til v i et flytnett?"], [
    { t: "c(u, v) = 6 og f(u, v) = 3" },
    { t: "c(u, v) = 3 og f(u, v) = 6" },
    { t: "f(u, v) = 0 og c(u, v) = 3" },
    { t: "f(u, v) = 6 og f(v, u) = 3" }
  ]),

  ovFri("o12-4", 4, "Restkapasiteten på kanten", ["Gitt at kanten mellom u og v er som i forrige oppgave (flyt 3, kapasitet 6). Hva er restkapasiteten c_f(u, v)?"], [
    { t: "3" },
    { t: "6" },
    { t: "9" },
    { t: "0" }
  ]),

  ov("o12-5", 5, "Hva finner maks-flyt med kapasitet 1?", ["Vi løser maks-flyt-problemet fra en node u til en annen node v i en rettet og sammenhengende graf der alle kanter har kapasitet 1. Hva har vi funnet?"], [
    { t: "Det maksimale antallet stier mellom u og v som kan følges samtidig, uten å dele kanter." },
    { t: "Det maksimale antallet stier mellom u og v." },
    { t: "Det maksimale antallet stier fra v til u som kan følges samtidig, uten å dele kanter." },
    { t: "Korteste vei fra u til v." }
  ]),

  ovFri("o12-6", 6, "Flyten i flytnettet", ["Hva er flyten i flytnettet under? Det brukes i flere oppgaver fremover (figur 6, oppgave 6–13).", "Figuren viser flyt/kapasitet på hver kant. Kilden er s, og sluket er t."], [
    { t: "22" },
    { t: "14" },
    { t: "33" },
    { t: "8" }
  ], { figure: <FigOving6 /> }),

  ov("o12-7", 7, "Forøkende sti med BFS", ["Finn en forøkende sti i flytnettet fra oppgave 6 ved hjelp av BFS. Hva blir den forøkende stien?"], [
    { t: "s → v₂ → v₄ → t" },
    { t: "s → v₂ → v₄ → v₃ → t" },
    { t: "s → v₁ → v₂ → v₄ → t" },
    { t: "s → v₁ → v₂ → t" }
  ], { figure: <FigOving6 /> }),

  ovFri("o12-8", 8, "Flaskehalsen på stien", ["Hvor mye flyt kan sendes gjennom den forøkende stien du fant i oppgave 7?"], [
    { t: "7" },
    { t: "8" },
    { t: "12" },
    { t: "16" }
  ], { figure: <FigOving6 /> }),

  ovFri("o12-9", 9, "Maks-flyten i nettverket", ["Hva er den maksimale flyten i flytnettet fra oppgave 6?"], [
    { t: "33" },
    { t: "22" },
    { t: "29" },
    { t: "45" }
  ], { figure: <FigOving6 /> }),

  ovFri("o12-10", 10, "Flyten over et snitt", ["Hva er flyten over snittet ({s, v₂}, {v₁, v₃, v₄, t}) i flytnettet fra oppgave 8, etter at vi har økt flyten med maks flyt langs stien i oppgave 8?"], [
    { t: "29" },
    { t: "22" },
    { t: "33" },
    { t: "45" }
  ], { figure: <FigOving6 /> }),

  ovFri("o12-11", 11, "Kapasiteten over et snitt", ["Hva er kapasiteten over snittet ({s, v₂}, {v₁, v₃, v₄, t}) i flytnettet fra oppgave 8, etter at vi har økt flyten?"], [
    { t: "45" },
    { t: "29" },
    { t: "33" },
    { t: "24" }
  ], { figure: <FigOving6 /> }),

  ov("o12-12", 12, "Minimalt snitt", ["På et gitt tidspunkt ser flyten i flytnettet slik ut. Hvilket av snittene nedenfor har minst kapasitet?"], [
    { t: "({s, v₁, v₂}, {v₃, v₄, t})" },
    { t: "({s, v₁, v₂, v₄}, {v₃, t})" },
    { t: "({s, v₁, v₃}, {v₂, v₄, t})" },
    { t: "({s, v₁}, {v₂, v₃, v₄, t})" }
  ], { figure: <FigOving12 /> }),

  ov("o12-13", 13, "Restkapasiteter etter en forøkende sti", ["På et gitt tidspunkt ser flyten i flytnettet slik ut. Du finner en forøkende sti og øker flyten maksimalt langs denne stien. Hvilket alternativ beskriver restkapasitetene etter at flyten er økt?"], [
    { t: "c_f(s, v₂) = 6, c_f(v₂, s) = 4, c_f(v₄, t) = 2, c_f(t, v₄) = 6" },
    { t: "c_f(v₂, s) = 4, c_f(v₄, t) = 6, c_f(s, v₂) = 6, c_f(t, v₄) = 4" },
    { t: "c_f(s, v₂) = 6, c_f(v₁, v₂) = 4, c_f(v₁, t) = 6, c_f(v₄, t) = 4" },
    { t: "c_f(s, v₂) = 6, c_f(v₂, s) = 2, c_f(v₄, t) = 2, c_f(t, v₄) = 4" }
  ], { figure: <FigOving13 /> }),

  ov("o12-14", 14, "Edmonds-Karp og Ford-Fulkerson", ["Hva er sammenhengen mellom Edmonds-Karp og Ford-Fulkerson?"], [
    { t: "Edmonds-Karp er en implementasjon av Ford-Fulkerson som bruker BFS for å finne forøkende stier." },
    { t: "Ford-Fulkerson er en implementasjon av Edmonds-Karp som bruker DFS for å finne forøkende stier." },
    { t: "Edmonds-Karp er en implementasjon av Ford-Fulkerson som bruker Dijkstra for å finne forøkende stier." },
    { t: "Ford-Fulkerson er en implementasjon av Edmonds-Karp som bruker BFS for å finne forøkende stier." }
  ]),

  ov("o12-15", 15, "Kjøretiden til Ford-Fulkerson", ["Hva stemmer om kjøretiden til Ford–Fulkerson? Velg alle som stemmer."], [
    { t: "Med uheldige stivalg kan kjøretiden vokse eksponentielt i antall biter brukt til å kode kapasitetene." },
    { t: "Ford-Fulkerson har polynomisk kjøretid som funksjon av [[f12:$|f^*|$]]." },
    { t: "Lurespørsmål! Ford-Fulkerson er ikke en algoritme, og kan derfor ikke ha en kjøretid." },
    { t: "Ford-Fulkerson får dårlig kjøretid siden den finner den korteste forøkende stien, som gir bare én flytenhet per runde." }
  ], { multi: true, origin: { kind: "exercise", detail: "Svaralternativene er presisert for dette kortet." } }),

  ovFri("o12-16", 16, "Bevis for Edmonds-Karp", ["Hvorfor gir BFS-valget en garanti for kjøretiden? Skisser et bevis for kjøretiden til Edmonds-Karp. Øvingen rettes ikke automatisk, så svaret er trening."], [
    { t: "Avstanden fra s til hver node i restnettet synker aldri. En kant kan være flaskehals O(V) ganger, så det er O(VE) runder. Hver runde koster O(E), og totalt O(VE²)." },
    { t: "Hver runde sender én enhet flyt, så det er [[f12:$|f^*|$]] runder. Det gir O(E · [[f12:$|f^*|$]])." },
    { t: "BFS finner maks-flyt direkte, så det er bare én runde." },
    { t: "BFS-varianten har samme kjøretid som DFS-varianten, O(E · [[f12:$|f^*|$]])." }
  ]),

  ov("o12-18", 18, "Hva er en matching?", ["Hva er en matching?"], [
    { t: "En delmengde av kantene i en graf, der hver node er tilknyttet maksimalt én kant fra delmengden." },
    { t: "En delmengde av kantene i en graf, der hver node er tilknyttet minst én kant fra delmengden." },
    { t: "En delmengde av nodene i en graf, der hver kant er tilknyttet minst én node fra delmengden." },
    { t: "Alle kantene som går mellom de to mengdene med noder L og R i en bipartitt graf." }
  ])
];


// ---------- Manglende oppgaver (kontrollert mot løsningsforslagene) ----------
const SRC_21D = { oppg: "2021.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.des.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_LEC12_MISSING = [
  {
    id: "e16d-15", origin: { kind: "original" }, lecture: 12, theme: 3, year: 2016, term: "17. desember 2016", oppg: 15,
    title: "Er flyten maksimal? Én forøkende sti", source: SRC_16D2, figure: <FigEksamen2016 />,
    text: [
      "Figur 2 viser flytnettverket G, med kilde s, sluk t og flyt f. Er flyten maksimal? Svar ja eller nei.",
      "Hvis ja, oppgi også mengden av noder som kan nås (dvs., som det finnes stier til) fra s i G_f. Hvis nei, oppgi også nodene i en flytforøkende sti (augmenting path), i rekkefølge."
    ],
    note: "Figuren er gjenskapt med samme noder og tall som i oppgaven.",
    ownOptions: true,
    options: [
      { t: "Nei. Den flytforøkende stien er ⟨s, x, y, q, v, w, t⟩, med flaskehals 3 på kanten (v, w)." },
      { t: "Nei. Den flytforøkende stien er ⟨s, u, v, w, t⟩, med flaskehals 6." },
      { t: "Nei. Den flytforøkende stien er ⟨s, q, t⟩, med flaskehals 7." },
      { t: "Ja. Mengden av noder som kan nås fra s i G_f er {s, u, x, y, q, v, w}." }
    ]
  },
  {
    id: "e17a-9", origin: { kind: "original" }, lecture: 12, theme: 5, year: 2017, term: "9. august 2017", oppg: 9,
    title: "Restnettet bestemmer minimalt snitt", source: SRC_17A2, figure: <FigEksamen2017 />,
    text: ["Figur 2 viser flytnettverket G, med kilde s, sluk t og flyt f. Er flyten maksimal? Svar ja eller nei.", "Hvis ja, oppgi også mengden av noder som kan nås (dvs. som det finnes stier til) fra s i G_f. Hvis nei, oppgi også nodene i en flytforøkende sti (augmenting path), i rekkefølge."],
    note: "Figuren er gjenskapt med samme noder og tall som i oppgaven.",
    ownOptions: true,
    options: [
      { t: "Ja. Mengden av noder som kan nås fra s i G_f er {s, u, v, w, q, x, y}." },
      { t: "Ja. Mengden av noder som kan nås fra s i G_f er {s, u, v, w, q, x, y, t}." },
      { t: "Nei. Den flytforøkende stien er ⟨s, x, y, z, t⟩." },
      { t: "Nei. Den flytforøkende stien er ⟨s, u, v, q, t⟩." }
    ]
  },
  {
    id: "e21d-8", origin: { kind: "original" }, lecture: 12, theme: 3, year: 2021, term: "14. desember 2021", oppg: 8,
    title: "Hvilke noder traverserer Ford-Fulkerson sist?", source: SRC_21D, figure: <FigEksamen2021 />,
    text: [
      "Hvilke noder vil Ford-Fulkerson traversere i siste iterasjon, i dette flytnettet?",
      "Oppgi svaret ved å liste opp nodene i sortert rekkefølge. Forklar kort.",
      "Hint: Den maksimale flytverdien er 5."
    ],
    note: "Figuren er gjenskapt, og viser kapasiteten på hver kant.",
    ownOptions: true,
    options: [
      { t: "1 og 2" },
      { t: "1, 2, 3 og 5" },
      { t: "1, 5 og 6" },
      { t: "Alle noder unntatt t" }
    ]
  },
  {
    id: "e24d-7", origin: { kind: "original" }, lecture: 12, theme: 2, year: 2024, term: "9. desember 2024", oppg: 7,
    title: "Restkapasitet på en baklengs kant", source: SRC_24D2, figure: <FigEksamen2024 />,
    text: [
      "Hva er restkapasiteten (residual capacity) fra u til v her?",
      "Det er altså snakk om kapasiteten i restnettet, c_f(u, v)."
    ],
    note: "Figuren er gjenskapt.",
    ownOptions: true,
    options: [
      { t: "3" },
      { t: "2" },
      { t: "5" },
      { t: "0" }
    ]
  },
  {
    id: "e17d-5c", origin: { kind: "original" }, lecture: 12, theme: 6, year: 2017, term: "4. desember 2017", oppg: 5,
    title: "Forskere, oppgaver og prosjekter som flyt", source: SRC_17D2,
    text: [
      "Et team med forskere skal gjennomføre et sett med prosjekter.",
      "Hvert prosjekt består av flere oppgaver, og et visst antall av prosjektets oppgaver (f.eks. 7 av 12) må gjøres. Ulike prosjekt kan ha ulike antall.",
      "Hver oppgave skal utføres av én forsker.",
      "Hver forsker har en viss kapasitet, dvs., et antall oppgaver hun rekker å gjøre.",
      "Hver forsker er kompetent til å gjøre noen av oppgavene, men ikke nødvendigvis alle.",
      "Du skal avgjøre hvem som skal gjøre hvilke oppgaver, eller finne ut at det ikke går. Beskriv hvordan du kan løse dette som et maks-flyt-problem. Tegn gjerne et flytnettverk."
    ],
    ownOptions: true,
    options: [
      { t: "Kilde til hver forsker med kapasitet lik forskerens kapasitet. Forsker til oppgave med kapasitet 1 når hun er kompetent. Oppgave til prosjekt med kapasitet 1. Prosjekt til sluk med kapasitet lik antall oppgaver som må gjøres. Hvis alle kanter til sluket blir fulle, kan problemet løses." },
      { t: "Gi hver forsker de letteste oppgavene først, og gå grådig gjennom prosjektene." },
      { t: "Kjør Dijkstra fra hver forsker til hvert prosjekt, og velg den korteste veien." },
      { t: "Sett alle kapasiteter til 1 og tell antall stier fra kilden til sluket." }
    ]
  },
  {
    id: "e18a-18", origin: { kind: "adapted", detail: "Bare siste del av oppgaven er med, og definisjonen av en orientering er forkortet. Figuren viser flytnettet for én kant." }, lecture: 12, theme: 6, year: 2018, term: "15. august 2018", oppg: 18,
    title: "k-orientering med maks-flyt", source: SRC_18A, figure: <FigKOrient />,
    text: [
      "En orientering av en urettet graf er en tilordning av retning til hver kant. I en k-orientering har enhver node v maksimalt k(v) inn-kanter, for en funksjon k: V → N.",
      "Hvordan kan du effektivt finne k-orienteringer ved hjelp av maks-flyt?"
    ],
    note: "Figuren viser flytnettet for én kant, slik løsningsforslaget gjør.",
    ownOptions: true,
    options: [
      { t: "Hver kant e = {u, v} får en node e med en enhet fra s. Fra e går det en kant til u og en til v, begge med kapasitet 1. Fra u og v går det kanter til t med kapasitet k(u) og k(v). En k-orientering finnes hvis og bare hvis maks-flyten er m." },
      { t: "Sett kapasiteten på hver kant til k(v), og finn maks-flyt fra u til v." },
      { t: "Bruk DFS, og gi tre-kantene retning nedover i treet." },
      { t: "Bruk Dijkstra med vekt k(v) på hver kant inn i v." }
    ]
  }
];

export const OVING_KORT_FOR_F12_EXTRA = [
  {
    id: "o12-19", origin: { kind: "exercise", detail: "Øvingen retter ikke denne oppgaven automatisk." }, lecture: 12, theme: 8, practice: true, multi: false, ovNo: "12", oppg: 19, year: 2026, term: "øving 12", support: false,
    title: "Ikke-overlappende filnavn", source: SRC_O12,
    text: ["Du skal flytte over en mengde filer til en disk med FAT16-filsystem, der filnavn maksimalt har åtte tegn. Hvordan kan du finne meningsfulle forkortede filnavn, samtidig som filnavnene ikke overlapper?"],
    note: "Oppgaven er trening, og den rettes ikke automatisk. Svaralternativene er laget for kortet, og fasit er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "Lag en bipartitt graf: én node per filnavn, og én node per akseptabel forkortelse, med kant mellom hvert filnavn og dets forkortelser. Legg til superkilde og supersluk, og finn maks-flyt. En matching med én kant per filnavn gir unike navn." },
      { t: "Ta de åtte første tegnene, og legg til et løpenummer der to navn blir like." },
      { t: "Sorter filnavnene og gi dem navnene A, B, C og så videre." },
      { t: "Kjør Dijkstra på en graf der filnavnene er noder." }
    ]
  },
  {
    id: "o12-20", origin: { kind: "exercise", detail: "Tallene er fra løsningsforslaget, og svaralternativene er laget for kortet." }, lecture: 12, theme: 8, practice: true, multi: false, ovNo: "12", oppg: 20, year: 2026, term: "øving 12", support: false,
    title: "Proporsjonal fordeling med flyt", source: SRC_O12, figure: <FigOving20 />,
    text: ["Figuren viser flytnettet for en instans med to personer (a1 og a2), tre gjenstander (i1, i2, i3) og to kategorier. Hva er kapasiteten fra a1 til sluket t?"],
    note: "Figuren er gjenskapt etter løsningsforslaget til øving 12, med samme noder og tall. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "1" },
      { t: "2" },
      { t: "3" },
      { t: "0" }
    ]
  }
];
