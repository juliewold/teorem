// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { medTemaNummer11 } from "./lec11-kort";
import { SRC_23D, SRC_24D } from "./eksamenKilder";

// Eksamenskort for forelesning 11, 12 og 13 fra eksamen 9. desember 2024.
// Oppgavetekst og fasit er hentet fra 2024.des.tdt4120 (oppgave og løsningsforslag, Drive).
// Svaralternativene er laget for kortet (ikke hentet fra eksamen), derfor står note på hvert kort.

const EXAM_CARDS_PART_7_KILDE = [
  {
    id: "e24d-18", origin: { kind: "original" }, lecture: 11, theme: 3, year: 2024, term: "9. desember 2024", oppg: 18,
    title: "Floyd-Warshall for de m korteste stiene", source: SRC_24D,
    text: [
      "Hvordan vil du modifisere Floyd-Warshall for å finne de m korteste stiene mellom alle par med noder, heller enn bare den korteste? Du kan anta at m er en liten konstant.",
      "Det holder at du finner lengdene til de m korteste stiene. Du trenger altså ikke finne de faktiske stiene.",
      "Merk: Her er det ikke snakk om å finne m stier fra u til v, der alle har minimal lengde, og følgelig er like lange! Om man sorterer stiene fra u til v etter lengde, er vi ute etter de m første."
    ],
    ownOptions: true,
    options: [
      { t: "Ta vare på en liste d_ij av de m minste lengdene for hvert par. For hver k blir d_ij de m minste verdiene av d_ij og alle summene x + y der x ∈ d_ik og y ∈ d_kj." },
      { t: "Kjør Floyd-Warshall m ganger, og fjern den korteste stien hver gang." },
      { t: "Multipliser avstandsmatrisen med seg selv m ganger." },
      { t: "Legg til m kanter med vekt 0 i grafen, og kjør Floyd-Warshall én gang." }
    ]
  },
  {
    id: "e24d-19", lecture: 12, theme: 6, year: 2024, term: "9. desember 2024", oppg: 19,
    title: "Sirkulasjon med nedre grenser", source: SRC_24D,
    text: [
      "Du har et flytnett G = (V, E) uten kilde og sluk. Hver kant (u, v) har en kapasitet og i tillegg en nedre grense b(u, v). I stedet for f(u, v) ≥ 0 krever vi f(u, v) ≥ b(u, v), og flyt inn er lik flyt ut i alle noder. Det kalles en sirkulasjon.",
      "Hvordan kan du redusere dette til et vanlig flytproblem? Forklar kort."
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen. Sirkulasjon med nedre grenser er utenfor pensum 2026 (ikke i forelesning 1–13 eller D kap. 24). Kortet er ekstra øving og er ikke med i forelesningen.",
    ownOptions: true,
    options: [
      { t: "Sett f′(u, v) = f(u, v) − b(u, v), legg til superkilde s og supersluk t med kanter som tar hensyn til b, og løs maks-flyt. Fyller kantene fra s, finnes en sirkulasjon." },
      { t: "Maksimer summen av f(u, v), og bruk den største flyten som sirkulasjon." },
      { t: "Fjern alle kanter med nedre grense større enn 0, og løs maks-flyt." },
      { t: "Bruk Dijkstra med b(u, v) som kantvekt." }
    ]
  },
  {
    id: "e24d-13", origin: { kind: "original" }, lecture: 13, theme: 1, year: 2024, term: "9. desember 2024", oppg: 13,
    title: "Lurvik og reduksjonen til SUBSET-SUM", source: SRC_24D,
    text: [
      "Din venn Lurvik har støtt på et problem han er usikker på om kan løses i polynomisk tid. Han har tidligere vist at problemet er i NP, men har nå nettopp klart å redusere det til SUBSET-SUM i polynomisk tid, og spør deg om råd. Hva er din vurdering av situasjonen? Svar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Vi vet ingenting nytt. Alle NP-problemer reduserer til SUBSET-SUM, så reduksjonen sier ikke om problemet er NP-komplett eller lett." },
      { t: "Problemet er NP-komplett, siden det er i NP og reduserer til SUBSET-SUM." },
      { t: "Problemet kan løses i polynomisk tid, siden SUBSET-SUM kan det." },
      { t: "Problemet er ikke i NP, siden reduksjonen er polynomisk." }
    ]
  },
  {
    id: "e23d-12", origin: { kind: "original" }, lecture: 11, theme: 6, year: 2023, term: "12. desember 2023", oppg: 12,
    title: "Odde sykler i en rettet graf", source: SRC_23D,
    text: [
      "Konstruer og beskriv en algoritme som avgjør om en rettet graf har en odde sykel, altså en sykel med et antall kanter som er et oddetall.",
      "Her får du full uttelling med kjøretid O(V³).",
      "Hint 1: Det kan være nyttig å se på stier som en del av løsningen.",
      "Hint 2: Du trenger ikke begrense deg til enkle (simple) stier og sykler.",
      "Hint 3: Finnes en odde sti fra i til j? Hva med en der antall kanter er et partall?"
    ],
    ownOptions: true,
    options: [
      { t: "En modifisert Floyd-Warshall med to matriser: a[i][j] for odde stier og b[i][j] for partallsstier. Det finnes en odde sykel hvis a[i][i] = 1 for noen i." },
      { t: "Gjør en dybde-først-traversering og tofarg grafen." },
      { t: "Kjør Bellman-Ford fra hver node og tell kantene i de korteste stiene." },
      { t: "Kjør Dijkstra fra hver node, og se om avstanden til noden selv er odde." }
    ]
  }
];

export const EXAM_CARDS_PART_7 = EXAM_CARDS_PART_7_KILDE.map(medTemaNummer11);

