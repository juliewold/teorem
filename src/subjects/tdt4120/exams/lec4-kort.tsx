// Se docs/fag/tdt4120-forelesninger.md.
import { SRC_16D, SRC_24A, SRC_26A } from "./lec1-eksamenskort";
import { SRC_22D, SRC_23D, SRC_24D, SRC_25D, SRC_O4 } from "./eksamenKilder";

const SRC_20A = { oppg: "2020.aug.tdt4120.oppg.no.pdf", losn: "2020.aug.tdt4120.losn.no.pdf" };

// Eksamenskort og øvingskort for forelesning 4 (lineær tid og seleksjon).
// Oppgaveteksten er hentet fra eksamenssettene og øving 4. Løsningene ligger i databasen.
// multi: true betyr at flere svar kan være riktige (avkrysningsbokser).

export const EXAM_CARDS_PART_3 = [
  {
    id: "e26a-7", origin: { kind: "original" }, lecture: 4, theme: 5, year: 2026, term: "3. august 2026", oppg: 7,
    title: "Radix-Sort: tabellen etter andre runde", source: SRC_26A,
    text: ["Du skal utføre Radix-Sort på tabellen A = ⟨011, 110, 001, 100⟩.", "Hva er A etter andre runde med sortering?", "Her består altså hvert tall av tre siffer. For eksempel har 011 sifrene 0, 1 og 1."],
    ownOptions: true,
    options: [{ t: "⟨011, 110, 001, 100⟩" }, { t: "⟨110, 100, 011, 001⟩" }, { t: "⟨100, 001, 110, 011⟩" }, { t: "⟨001, 100, 011, 110⟩" }]
  },
  {
    id: "e25d-3", origin: { kind: "original" }, lecture: 4, theme: 4, year: 2025, term: "15. desember 2025", oppg: 3,
    title: "Hvorfor er Counting-Sort raskere enn Merge-Sort?", source: SRC_25D,
    text: ["Hva er det som gjør at Counting-Sort har lavere asymptotisk kjøretid enn f.eks. Merge-Sort? Forklar kort."],
    ownOptions: true,
    options: [{ t: "Den bruker en stabil sortering." }, { t: "Den sorterer heltall i et fast område 0…k, uten å sammenligne elementer." }, { t: "Den bruker mindre minne." }, { t: "Den bruker ikke rekursjon." }]
  },
  {
    id: "e24d-2", origin: { kind: "original" }, lecture: 4, theme: 6, year: 2024, term: "9. desember 2024", oppg: 2,
    title: "Antagelser om input til Bucket-Sort", source: SRC_24D,
    text: ["Hvilke antagelser gjør vi normalt om input til Bucket-Sort?"],
    ownOptions: true,
    options: [{ t: "Tallene er heltall mellom 0 og k." }, { t: "Tallene er uavhengige og uniformt fordelt i intervallet [0, 1)." }, { t: "Tallene er sortert på forhånd." }, { t: "Alle tallene er ulike." }]
  },
  {
    id: "e24d-10", origin: { kind: "original" }, lecture: 4, theme: 1, year: 2024, term: "9. desember 2024", oppg: 10,
    title: "Nedre grense for en sammenligningsbasert sortering", source: SRC_24D,
    text: [
      "De følgende to trinnene utgjør tilsammen en sammenligningsbasert sorteringsalgoritme (comparison sort), som sorterer en tabell A med n elementer:",
      "1 Init(A, n)",
      "2 Main(A, n)",
      "Kjøretiden til Main er O(n). Hva er kjøretiden til Init i verste tilfelle?",
      "Om du har en usortert tabell A av lengde n og først kjører Init(A, n) og deretter Main(A, n), vil altså A ende opp sortert, og både Init og Main baserer seg kun på å sammenligne elementene i A."
    ],
    ownOptions: true,
    options: [{ t: "$\\mathcal{O}(n)$" }, { t: "$\\Omega(n \\lg n)$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(n)$" }]
  },
  {
    id: "o4-3", origin: { kind: "exercise" }, lecture: 4, theme: 5, practice: true, ovNo: "4", oppg: 3, year: 2026, term: "øving 4", support: false,
    title: "Stabil sortering på x-verdien", source: SRC_O4,
    text: ["La A = ⟨(8,3),(3,4),(3,2),(5,1),(1,5),(3,3)⟩ være en tabell av koordinater (x,y). Gitt en stabil sorteringsalgoritme som sorterer tabeller basert på x-verdiene, hvordan vil A se ut etter sorteringen?"],
    options: [{ t: "⟨(1,5),(3,2),(3,3),(3,4),(5,1),(8,3)⟩" }, { t: "⟨(1,5),(3,4),(3,3),(3,2),(5,1),(8,3)⟩" }, { t: "⟨(5,1),(3,2),(8,3),(3,3),(3,4),(1,5)⟩" }, { t: "⟨(1,5),(3,4),(3,2),(3,3),(5,1),(8,3)⟩" }, { t: "⟨(5,1),(3,2),(3,3),(8,3),(3,4),(1,5)⟩" }]
  },
  {
    id: "o4-4", origin: { kind: "exercise" }, lecture: 4, theme: 5, practice: true, multi: true, ovNo: "4", oppg: 4, year: 2026, term: "øving 4", support: false,
    title: "Hvilke sorteringer er stabile?", source: SRC_O4,
    text: ["Hvilke av følgende algoritmer er stabile sorteringsalgoritmer (som beskrevet i dette emnet)?"],
    options: [{ t: "INSERTION-SORT" }, 
      { t: "RADIX-SORT med INSERTION-SORT som subrutine" },
      { t: "QUICKSORT" },
      { t: "MERGE-SORT" },
      { t: "COUNTING-SORT" },
      { t: "RADIX-SORT med QUICKSORT som subrutine" },
      { t: "BUCKET-SORT med INSERTION-SORT som subrutine" },
      { t: "BUCKET-SORT med QUICKSORT som subrutine" }
    ]
  },
  {
    id: "o4-6", origin: { kind: "exercise" }, lecture: 4, theme: 1, practice: true, multi: true, ovNo: "4", oppg: 6, year: 2026, term: "øving 4", support: false,
    title: "Sammenligningsbaserte sorteringer", source: SRC_O4,
    text: ["La S være en sammenligningsbasert sorteringsalgoritme. Hvilke av følgende utsagn er korrekte?"],
    options: [
      { t: "S kan være BUCKET-SORT" },
      { t: "Kjøretiden til S i verste tilfelle kan være $\\Theta(n)$" },
      { t: "Kjøretiden til S i verste tilfelle kan være $\\Theta(n^3)$" },
      { t: "S kan være QUICKSORT" },
      { t: "Kjøretiden til S i beste tilfelle kan være $\\Theta(n)$" },
      { t: "S er en stabil sorteringsalgoritme" }
    ]
  },
  {
    id: "o4-8", origin: { kind: "exercise" }, lecture: 4, theme: 4, practice: true, ovNo: "4", oppg: 8, year: 2026, term: "øving 4", support: false,
    title: "Counting-Sort når k ≫ n", source: SRC_O4,
    text: ["Gitt en tabell med n heltall i intervallet [0, k], hvor k ≫ n (k er mye større enn n), hvilket uttrykk ville du brukt for å beskrive kjøretiden til COUNTING-SORT på denne tabellen?"],
    options: [{ t: "$\\Theta(k)$" }, { t: "$\\Theta(n + k)$" }, { t: "$\\Theta(n)$" }, { t: "$\\Theta(nk)$" }]
  },
  {
    id: "o4-10", origin: { kind: "exercise" }, lecture: 4, theme: 4, practice: true, ovNo: "4", oppg: 10, year: 2026, term: "øving 4", support: false,
    title: "Hvorfor går Counting-Sort baklengs?", source: SRC_O4,
    text: ["Når COUNTING-SORT legger elementer inn i B (linjene 10, 11 og 12), itereres det over A fra slutt til start. Hva er grunnen til dette?"],
    options: [
      { t: "Det er raskere å iterere fra slutt til start enn fra start til slutt." },
      { t: "Hvis man itererer over A i motsatt retning, vil man ikke alltid få med alle elementene i B." },
      { t: "Hvis man itererer over A i motsatt retning, vil ikke algoritmen produsere en sortert tabell." },
      { t: "Dette er nødvendig for at algoritmen skal være en stabil sorteringsalgoritme." }
    ]
  },
  {
    id: "o4-13", origin: { kind: "exercise" }, lecture: 4, theme: 6, practice: true, ovNo: "4", oppg: 13, year: 2026, term: "øving 4", support: false,
    title: "100 000 terningkast", source: SRC_O4,
    text: ["Du ønsker å sortere en tabell bestående av 100 000 verdier, hvor hver verdi er resultatet av å kaste en standard sekssidet terning. Hvilken av følgende sorteringsalgoritmer er mest effektiv i denne situasjonen?"],
    options: [{ t: "COUNTING-SORT" }, { t: "RADIX-SORT med COUNTING-SORT" }, { t: "BUCKET-SORT" }, { t: "INSERTION-SORT" }, { t: "MERGE-SORT" }]
  },
  {
    id: "o4-18", origin: { kind: "exercise" }, lecture: 4, theme: 2, practice: true, ovNo: "4", oppg: 18, year: 2026, term: "øving 4", support: false, ownOptions: true,
    title: "SELECT og RANDOMIZED-SELECT", source: SRC_O4, note: "Oppgaven er laget ut fra øving 4, oppgave 18. Ett alternativ er riktig.",
    text: ["SELECT og RANDOMIZED-SELECT har samme forventede kjøretid, men SELECT har en bedre kjøretid i verste tilfelle enn RANDOMIZED-SELECT. Hva skyldes dette?"],
    options: [
      { t: "RANDOMIZED-SELECT velger et tilfeldig element som pivot, mens SELECT velger et element nær medianen." },
      { t: "SELECT velger alltid det første elementet som pivot." },
      { t: "RANDOMIZED-SELECT bruker ikke partisjonering." },
      { t: "SELECT er alltid raskere enn RANDOMIZED-SELECT." }
    ]
  },
  {
    id: "e22d-15", origin: { kind: "original" }, lecture: 4, theme: 2, year: 2022, term: "19. desember 2022", oppg: 15,
    title: "Lurviks Randomized-Select: hva må fikses?", source: SRC_22D,
    text: [
      "Din venn Lurvik har prøvd å skrive ned pseudokode for randomized select etter hukommelsen. Resultatet (algoritme 1) er ikke helt rett. Beskriv hva som må fikses for at algoritmen skal bli korrekt."
    ],
    code: [
      "Randomized-Select(A, p, r, i)",
      "1  if r ⩽ p",
      "2    return A[p]",
      "3  q = Randomized-Partition(A, p, r)",
      "4  k = q − p + 1",
      "5  if i == k",
      "6    return A[q]",
      "7  elseif i < k",
      "8    Randomized-Select(A, p, q − 1, i)",
      "9  Randomized-Select(A, q + 1, r, i − k)"
    ],
    ownOptions: true,
    options: [
      { t: "Linje 8 og 9 må ha return og else, slik at resultatet fra det rekursive kallet returneres." },
      { t: "Randomized-Partition må byttes med Partition." },
      { t: "Linje 4 må være k = q − p." },
      { t: "Algoritmen er allerede korrekt." }
    ]
  },
  {
    id: "e23d-8", origin: { kind: "adapted", detail: "Dette er deloppgave b." }, lecture: 4, theme: 2, year: 2023, term: "12. desember 2023", oppg: 8,
    title: "Forventet kjøretid for Untitled", source: SRC_23D,
    text: [
      "Betrakt algoritmen Untitled, der A[1 : n] er en heltallstabell og algoritmen startes med kallet Untitled(A, 1, n, k).",
      "Hva er den forventede kjøretiden, som funksjon av n og k? Oppgi svaret i $\\Theta$-notasjon.",
      "Som en forenkling, kan du anta at q alltid havner midt mellom p og r."
    ],
    code: [
      "Untitled(A, p, r, k)",
      "1  if p < r",
      "2    q = Randomized-Partition(A, p, r)",
      "3    Untitled(A, p, q − 1, k)",
      "4    if q < k",
      "5      Untitled(A, q + 1, r, k)"
    ],
    ownOptions: true,
    options: [
      { t: "$\\Theta(n + k\\lg k)$" },
      { t: "$\\Theta(n)$" },
      { t: "$\\Theta(k\\lg k)$" },
      { t: "$\\Theta(n\\lg k)$" }
    ]
  },
  {
    id: "e16d-8", origin: { kind: "original" }, lecture: 4, theme: 6, year: 2016, term: "17. desember 2016", oppg: 8,
    title: "Forventet kjøretid for hvert kall til Insertion-Sort i Bucket-Sort", source: SRC_16D,
    text: [
      "Om man bruker Bucket-Sort på n uavhengig uniformt fordelte tall i området [0, 1), så får man en kjøretid på O(n). Underveis, som en del av Bucket-Sort, kalles Insertion-Sort flere ganger. Hva er den forventede kjøretiden til hvert enkelt av disse kallene til Insertion-Sort? (Det er her altså snakk om en forventningsverdi.) Bruk O-notasjon og uttrykk svaret som funksjon av n.",
      "Merk: Du skal ikke oppgi svaret som funksjon av input-størrelsen til Insertion-Sort, men som funksjon av input-størrelsen til Bucket-Sort."
    ],
    ownOptions: true,
    options: [
      { t: "$\\mathcal{O}(1)$" },
      { t: "$\\mathcal{O}(n)$" },
      { t: "$\\mathcal{O}(n^2)$" },
      { t: "$\\mathcal{O}(\\lg n)$" }
    ]
  },
  {
    id: "e20a-1", origin: { kind: "adapted", detail: "Oppgaven ba om en diskusjon av flere løsninger, og er gjort om til flervalg." }, lecture: 4, theme: 3, year: 2020, term: "7. august 2020", oppg: 1,
    title: "De k største tallene: hvilken metode gir O(n)?", source: SRC_20A,
    text: ["Du har en tabell med n heltall og skal finne de k største tallene. Hvilken av disse løsningene gir O(n) kjøretid?"],
    ownOptions: true,
    options: [
      { t: "Sorter tabellen med Merge-Sort, og velg de k siste elementene. Kjøretid $\\mathcal{O}(n\\lg n)$." },
      { t: "Bruk Select med parameter $n - k + 1$, og velg de k siste elementene. Kjøretid $\\mathcal{O}(n)$." },
      { t: "Hold k kandidater, og bytt ut den minste for hver verdi $x$. Kjøretid $\\mathcal{O}(kn)$." },
      { t: "Bruk en min-haug med k elementer. Kjøretid $\\mathcal{O}(n\\lg k)$." }
    ]
  },
  {
    id: "e24a-3", origin: { kind: "original" }, lecture: 4, theme: 4, year: 2024, term: "5. august 2024", oppg: 3,
    title: "Hva skjer om Counting-Sort går forover i stedet for baklengs?", source: SRC_24A,
    text: [
      "En av løkkene i Counting-Sort går fra n ned til 1 (for j = n downto 1). Hva er konsekvensen av å skifte retning på løkka (for j = 1 to n)?",
      "Merk: Her kreves ingen forklaring."
    ],
    ownOptions: true,
    options: [
      { t: "Sorteringen blir ustabil." },
      { t: "Kjøretiden øker til $\\mathcal{O}(n^2)$." },
      { t: "Algoritmen blir feil, og tallene blir ikke sortert." },
      { t: "Ingenting endres." }
    ]
  }
];
