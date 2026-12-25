// Se docs/fag/tdt4120-forelesninger.md.
import { SRC_23A, SRC_26A } from "./lec1-eksamenskort";
import { SRC_22D, SRC_23D, SRC_24D, SRC_25D, SRC_O3 } from "./eksamenKilder";

// 2017 desember: oppgavetekst og løsning er lest fra PDF-ene. Lenken til oppgaven mangler, fordi den ikke er i Drive-listen.
const SRC_19A = { oppg: "2019.aug.tdt4120.oppg.no.pdf", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_21D = { oppg: "2021.des.tdt4120.oppg.no.pdf", losn: "2021.des.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", losn: "2017.des.tdt4120.losn.no.pdf" };
// 2021 august: oppgavetekst og løsning er lest fra PDF-ene.
const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", losn: "2021.aug.tdt4120.losn.no.pdf" };

// Eksamenskort for forelesning 3 (splitt og hersk). Oppgavetekst er hentet fra eksamensfilene og øving 3 på Google Disk.
// multi: true betyr at flere svar kan være riktige (avkrysningsbokser).
// ovNo: øvingsnummer for øvingskort (practice: true).

export const EXAM_CARDS_PART_2 = [
  {
    id: "e26a-13", origin: { kind: "original" }, lecture: 3, theme: 6, year: 2026, term: "3. august 2026", oppg: 13,
    title: "Masterteoremet: T(n) = 3T(n/2) + n", source: SRC_26A,
    text: [
      "Løs rekurrensen T(n) = 3T(n/2) + n. Oppgi svaret i $\\Theta$-notasjon.",
      "Hint: log₂ 3 = 1.5496 …"
    ],
    ownOptions: true,
    options: [{ t: "$\\Theta(n \\lg n)$" }, { t: "$\\Theta(n^{\\log_2 3})$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(n^3)$" }]
  },
  {
    id: "e26a-14", origin: { kind: "original" }, lecture: 3, theme: 2, year: 2026, term: "3. august 2026", oppg: 14,
    title: "Rekursjonstre: T(n) = T(n/5) + T(4n/5) + n", source: SRC_26A,
    text: [
      "Løs rekurrensen T(n) = T(n/5) + T(4n/5) + n.",
      "Bruk et rekursjonstre og gi en kort, overordnet forklaring på hvordan treet gir både en øvre og nedre grense. Oppgi svaret i $\\Theta$-notasjon.",
      "Poenget er å bruke tankegangen bak rekursjonstrær. Du trenger ikke faktisk tegne opp eller oppgi selve treet."
    ],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(n \\lg n)$" }, { t: "$\\Theta(n^2)$" }, { t: "$\\Theta(\\lg n)$" }]
  },
  {
    id: "e26a-4", origin: { kind: "adapted", detail: "Pseudokoden til Partition er lagt til." }, lecture: 3, theme: 5, year: 2026, term: "3. august 2026", oppg: 4,
    title: "Quicksort på like elementer", source: SRC_26A,
    text: [
      "Om du utfører Quicksort (som beskrevet i læreboka) på en tabell der alle n elementer er like, hva blir kjøretiden, i $\\Theta$-notasjon? Hjelper det å bruke den randomiserte utgaven, Randomized-Quicksort? Forklar kort."
    ],
    ownOptions: true,
    options: [{ t: "$\\Theta(n \\lg n)$, og randomisering hjelper" }, { t: "$\\Theta(n^2)$, og randomisering hjelper ikke" }, { t: "$\\Theta(n)$, og randomisering hjelper ikke" }, { t: "$\\Theta(n^2)$, og randomisering hjelper" }],
    code: ["Partition(A, p, r)", "1  x = A[r]", "2  i = p − 1", "3  for j = p to r − 1", "4    if A[j] ≤ x", "5      i = i + 1", "6      exchange A[i] with A[j]", "7  exchange A[i + 1] with A[r]", "8  return i + 1"]
  },
  {
    id: "e25d-15", origin: { kind: "original" }, lecture: 3, theme: 6, year: 2025, term: "15. desember 2025", oppg: 15,
    title: "Ligningssett: T(n) = 2S(n/2) + (n lg n)²", source: SRC_25D,
    text: ["Hva blir T(n), om du løser følgende rekursive ligningssett?", "T(n) = 2S(n/2) + (n lg n)²", "S(n) = 8T(n/2) + n²", "Oppgi svaret i $\\Theta$-notasjon. Forklar kort.", "Bruk vanlige antagelser for algoritmiske rekurrenser."],
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2 \\lg^2 n)$" }, { t: "$\\Theta(n^2 \\lg^3 n)$" }, { t: "$\\Theta(n^3)$" }, { t: "$\\Theta(n \\lg^3 n)$" }]
  },
  {
    id: "e24d-11", origin: { kind: "original" }, lecture: 3, theme: 6, year: 2024, term: "9. desember 2024", oppg: 11,
    title: "Masterteoremet: T(n) = 2T(n/4) + √(n lg n)", source: SRC_24D,
    text: ["Løs rekurrensen T(n) = 2T(n/4) + √(n lg n). Oppgi svaret i $\\Theta$-notasjon.", "Husk at $\\sqrt{x} = x^{1/2}$ og $\\sqrt{xy} = \\sqrt{x} \\cdot \\sqrt{y}$."],
    ownOptions: true,
    options: [{ t: "$\\Theta(√n \\lg n)$" }, { t: "$\\Theta(√n \\lg^{3/2} n)$" }, { t: "$\\Theta(n \\lg n)$" }, { t: "$\\Theta(√n \\lg^2 n)$" }]
  },
  {
    id: "e23d-3b", origin: { kind: "adapted", detail: "Dette er deloppgave b." }, lecture: 3, theme: 6, year: 2023, term: "12. desember 2023", oppg: 3,
    title: "Masterteoremet: T(n) = 2T(n/4) + √n lg²n", source: SRC_23D,
    text: ["Løs følgende rekurrens. Oppgi svaret i $\\Theta$-notasjon.", "T(n) = 2T(n/4) + √n lg²n"],
    ownOptions: true,
    options: [{ t: "$\\Theta(\\sqrt{n}\\lg^2 n)$" }, { t: "$\\Theta(\\sqrt{n}\\lg^3 n)$" }, { t: "$\\Theta(n\\lg^3 n)$" }, { t: "$\\Theta(\\sqrt{n}\\lg n)$" }]
  },
  {
    id: "e22d-7", origin: { kind: "original" }, lecture: 3, theme: 6, year: 2022, term: "19. desember 2022", oppg: 7,
    title: "Masterteoremet: T(n) = 4T(n/2) + n² lg n", source: SRC_22D,
    text: ["Løs rekurrensen T(n) = 4T(n/2) + n² lg n. Uttrykk svaret med $\\Theta$-notasjon."],
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2\\lg n)$" }, { t: "$\\Theta(n^2\\lg^2 n)$" }, { t: "$\\Theta(n^2\\lg^3 n)$" }, { t: "$\\Theta(n^3)$" }]
  },
  {
    id: "e17d-c", origin: { kind: "original" }, lecture: 3, theme: 6, year: 2017, term: "4. desember 2017", oppg: 2,
    title: "Masterteoremet: T(n) = T(n/3) + lg n", source: SRC_17D,
    text: ["Løs rekurrensen T(n) = T(n/3) + lg n. Skriv svaret med $\\Theta$-notasjon."],
    ownOptions: true,
    options: [{ t: "$\\Theta(\\lg n)$" }, { t: "$\\Theta(\\lg^2 n)$" }, { t: "$\\Theta(n)$" }, { t: "$\\Theta(1)$" }]
  },
  {
    id: "e21a-6", origin: { kind: "original" }, lecture: 3, theme: 2, year: 2021, term: "11. august 2021", oppg: 6,
    title: "Iterasjonsmetoden: T(n) = T(n−1) + n − ½", source: SRC_21A,
    text: [
      "Løs følgende rekurrens eksakt, med iterasjonsmetoden:",
      "T(0) = 0",
      "T(n) = T(n − 1) + n − ½  (n ≥ 1)",
      "Oppgi svaret uten bruk av asymptotisk notasjon. Vis fremgangsmåten din, og forklar med egne ord hvordan den fungerer."
    ],
    ownOptions: true,
    options: [{ t: "$\\frac{n^2}{2}$" }, { t: "$n^2$" }, { t: "$\\frac{n^2}{2} + n$" }, { t: "$\\frac{n(n-1)}{2}$" }]
  },
  {
    id: "e24d-16", origin: { kind: "adapted", detail: "Figur 3, som viser treet for n = 15, er utelatt, og oppgaven er gjort om til flervalg." }, lecture: 3, theme: 5, year: 2024, term: "9. desember 2024", oppg: 16,
    title: "Rekkefølge på sorteringsalgoritmer", source: SRC_24D,
    text: [
      "Tabellen A = ⟨a₁, …, aₙ⟩ inneholder nøklene fra et komplett (dvs., perfekt balansert) binært søketre uten duplikater. Nøklene er hentet ut fra venstre mot høyre, nivå for nivå fra bunnen.",
      "Du skal sortere A ved å utføre alle følgende kall i en eller annen rekkefølge: Insertion-Sort(A, n), Merge-Sort(A, 1, n), Quicksort(A, 1, n), Reverse(A)",
      "Anta at Partition er modifisert så den bevarer rekkefølgen på elementene som havner i de to halvdelene, med samme kjøretid som den har originalt. (Dette kan gjøres f.eks. ved hjelp av en lenket liste.)",
      "I hvilken rekkefølge vil du utføre prosedyrene?",
      "Prosedyrene utføres etter hverandre, så A endres for hvert kall, og skal ende opp sortert til slutt. Målet er at hver av prosedyrene individuelt skal få så lav asymptotisk kjøretid som mulig. Du bør altså ikke bare se på den totale asymptotiske kjøretiden.",
      "Merk: Her brukes den deterministiske prosedyren Quicksort, som velger siste element som pivot, og ikke Randomized-Quicksort, som velger tilfeldig. Reverse reverserer tabellen i lineær tid, så første element blir sist, etc."
    ],
    multi: true,
    note: "Flere rekkefølger kan være riktige.",
    options: [
      { t: "Quicksort, Insertion-Sort, Reverse, Merge-Sort" },
      { t: "Quicksort, Reverse, Merge-Sort, Insertion-Sort" },
      { t: "Insertion-Sort, Merge-Sort, Quicksort, Reverse" },
      { t: "Reverse, Quicksort, Merge-Sort, Insertion-Sort" }
    ]
  },
  {
    id: "o3-4", origin: { kind: "exercise" }, lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 4, year: 2026, term: "øving 3", support: false,
    title: "Partition: hva er garantert?", source: SRC_O3,
    text: [
      "Hvilke av utsagnene er sant om å kjøre PARTITION(A,1,n) der n er lengden til A?"
    ],
    multi: true,
    options: [
      { t: "Etter vi har kjørt PARTITION, er vi garantert at A[1] ⩽ A[n]." },
      { t: "A vil være sortert etter å ha kjørt PARTITION uansett hvordan A ser ut før vi kjører metoden." },
      { t: "Hvis A er sortert før vi kaller PARTITION, vil kjøretiden til funksjonskallet være Θ(n²)." },
      { t: "A vil forbli uforandret dersom A[n] er ekte større enn alle de andre elementene i A før vi kjører PARTITION." }
    ]
  },
  {
    id: "o3-21", origin: { kind: "exercise" }, lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 21, year: 2026, term: "øving 3", support: false,
    title: "Rekurrens med ulikhet: T(n) ≥ 7T(n/4) + $\\Theta(n \\lg n)$", source: SRC_O3,
    text: ["La T(n) være en algoritmisk rekurrens, slik at T(n) ⩾ 7 ⋅ T(n/4) + $\\Theta(n \\lg n)$. Hva stemmer om T(n)?"],
    multi: true,
    options: [
      { t: "T(n) = $\\Omega(n^{\\log_4 7})$" },
      { t: "T(n) = $\\mathcal{O}(n^{\\log_4 7})$" },
      { t: "T(n) = $\\Theta(n^{\\log_4 7})$" },
      { t: "T(n) = $\\Omega(n \\lg n)$" },
      { t: "T(n) = $\\mathcal{O}(n \\lg n)$" },
      { t: "T(n) = $\\Theta(n \\lg n)$" }
    ]
  },
  {
    id: "o3-22", origin: { kind: "exercise" }, lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 22, year: 2026, term: "øving 3", support: false,
    title: "To ulikheter: T ≤ 3T(n/4) og T ≥ 2T(n/3)", source: SRC_O3,
    text: ["La T(n) være en algoritmisk rekurrens, slik at T(n) ⩽ 3 ⋅ T(n/4) + $\\Theta(n \\lg n)$ og T(n) ⩾ 2 ⋅ T(n/3) + O(√n). Hva stemmer om T(n)?"],
    multi: true,
    options: [
      { t: "$\\Theta(n^{\\log_3 2})$" },
      { t: "$\\Omega(n \\lg n)$" },
      { t: "$\\Omega(n^{\\log_3 2})$" },
      { t: "$\\mathcal{O}(n^{\\log_3 2})$" },
      { t: "$\\Theta(n \\lg n)$" },
      { t: "$\\mathcal{O}(n \\lg n)$" }
    ]
  },
  {
    id: "o3-12", origin: { kind: "exercise" }, lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 12, year: 2026, term: "øving 3", support: false,
    title: "Masterteoremet: T(n) = 32T(n/4) + 3n³ + 7n", source: SRC_O3,
    text: ["La T(n) = 32 · T(n/4) + 3n³ + 7n være en algoritmisk rekurrens. Hvilket tilfelle tilhører rekurrensen når du benytter masterteoremet?"],
    ownOptions: true,
    options: [{ t: "Tilfelle 2" }, { t: "Tilfelle 1" }, { t: "Ingen av dem" }, { t: "Tilfelle 3" }]
  },
  {
    id: "e23a-12", origin: { kind: "original" }, lecture: 3, theme: 2, year: 2023, term: "10. august 2023", oppg: 12,
    title: "Rekurrensen T(n) = 2T(n/2) + n/lg n", source: SRC_23A,
    text: ["Løs følgende rekurrens:", "T(n) = 2T(n/2) + n / lg n", "Oppgi svaret med asymptotisk notasjon."],
    note: "Oppgaven ble tatt ut av sensuren der det var til fordel for kandidaten.",
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$" }, { t: "$\\Theta(n\\lg n)$" }, { t: "$\\Theta(n\\lg\\lg n)$" }, { t: "$\\Theta(n^2)$" }]
  },
  {
    id: "e21d-7", origin: { kind: "original" }, lecture: 3, theme: 2, year: 2021, term: "14. desember 2021", oppg: 7,
    title: "Iterasjonsmetoden: $T(n) = T(n-1) + \\lg\\frac{n}{n-1}$", source: SRC_21D,
    text: [
      "Løs følgende rekurrens eksakt, med iterasjonsmetoden:",
      "T(1) = 0",
      "T(n) = T(n − 1) + lg n/(n − 1)  (n > 1)",
      "Oppgi svaret uten bruk av asymptotisk notasjon. Vis fremgangsmåten din. Vis hvordan du kan verifisere løsningen ved hjelp av induksjon (altså med substitusjonsmetoden).",
      "Hint: Husk at lg(a · b) = lg a + lg b."
    ],
    note: "Leddet $\\lg n/(n-1)$ i oppgaven skal leses som $\\lg\\frac{n}{n-1}$.",
    ownOptions: true,
    options: [{ t: "$T(n) = \\lg n$" }, { t: "$T(n) = n\\lg n$" }, { t: "$T(n) = n - 1$" }, { t: "$T(n) = \\lg^2 n$" }]
  },
  {
    id: "e19a-5", origin: { kind: "original" }, lecture: 3, theme: 3, year: 2019, term: "7. august 2019", oppg: 5,
    title: "Kort beskrivelse av binærsøk (Bisect)", source: SRC_19A,
    text: [
      "Gi en svært kort beskrivelse av hvordan binærsøk (Bisect) fungerer. Hva er kjøretiden? (Du trenger ikke bruke kode eller pseudokode. Det holder med en kort tekstlig forklaring.)"
    ],
    note: "Velg kjøretiden.",
    ownOptions: true,
    options: [{ t: "$\\Theta(1)$" }, { t: "$\\Theta(\\lg n)$" }, { t: "$\\Theta(n)$" }, { t: "$\\Theta(n\\lg n)$" }]
  },
];

