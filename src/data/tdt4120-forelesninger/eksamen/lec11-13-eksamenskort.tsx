// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_23D, SRC_24D } from "./lec1-eksamenskort";
import { medTemaNummer11 } from "./lec11-kort";

// Eksamenskort for forelesning 11, 12 og 13 fra eksamen 9. desember 2024.
// Oppgavetekst og fasit er hentet fra 2024.des.tdt4120 (oppgave og løsningsforslag, Drive).
// Svaralternativene er laget for kortet (ikke hentet fra eksamen), derfor står note på hvert kort.

const EXAM_CARDS_PART_7_KILDE = [
  {
    id: "e24d-18", lecture: 11, theme: 3, year: 2024, term: "9. desember 2024", oppg: 18,
    title: "Floyd-Warshall for de m korteste stiene", source: SRC_24D,
    text: [
      "Hvordan vil du modifisere Floyd-Warshall for å finne de m korteste stiene mellom alle par med noder, heller enn bare den korteste? Du kan anta at m er en liten konstant.",
      "Det holder at du finner lengdene til de m korteste stiene. Du trenger altså ikke finne de faktiske stiene.",
      "Merk: Vi tar de m første når stiene sorteres etter lengde. Stiene kan inneholde sykler."
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen. Fasiten bruker den samme ideen: en liste med m verdier per par.",
    ownOptions: true,
    options: [
      { t: "Ta vare på en liste d_ij av de m minste lengdene for hvert par. For hver k blir d_ij de m minste verdiene av d_ij og alle summene x + y der x ∈ d_ik og y ∈ d_kj.", ok: true },
      { t: "Kjør Floyd-Warshall m ganger, og fjern den korteste stien hver gang.", ok: false },
      { t: "Multipliser avstandsmatrisen med seg selv m ganger.", ok: false },
      { t: "Legg til m kanter med vekt 0 i grafen, og kjør Floyd-Warshall én gang.", ok: false }
    ],
    steps: [
      "Start med listen {w_ij, ∞, …, ∞} for hvert par, altså kantvekten først og ellers ∞.",
      "En av de m korteste stiene fra i til j som bruker mellomnoder 1 til k, bruker enten ikke k, eller den består av en av de m korteste stiene fra i til k og en av de m korteste fra k til j. Ellers kunne vi ha forbedret løsningen.",
      "Derfor er d_ij etter runde k de m minste verdiene i d_ij og alle summene x + y der x ∈ d_ik og y ∈ d_kj. Stiene kan ha sykler, så forgjengerpekere holder ikke her.",
      "Med m konstant blir det en konstant mengde summer per celle, så kjøretiden er fortsatt Θ(n³)."
    ],
    thinking: ["Hvor mange verdier må vi ta vare på for hvert par, for at den m-te korteste stien skal være med?"],
    traps: [
      { t: "Bare én verdi", why: "Med bare én verdi per par får vi bare den korteste. Den nest korteste kan gå via en annen mellomnode." },
      { t: "Forgjengerpekere", why: "Én forgjenger per node rekonstruerer én korteste sti. Med flere lengder og sykler gir pekerne ikke stiene, og kortet trenger bare lengdene." }
    ],
    answer: "[[green:Ta vare på de m korteste lengdene for hvert par. For hver k blir d_ij de m minste verdiene av d_ij og alle parsummer fra listene d_ik og d_kj, med én verdi per sti.]]"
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
      { t: "Sett f′(u, v) = f(u, v) − b(u, v), legg til superkilde s og supersluk t med kanter som tar hensyn til b, og løs maks-flyt. Fyller kantene fra s, finnes en sirkulasjon.", ok: true },
      { t: "Maksimer summen av f(u, v), og bruk den største flyten som sirkulasjon.", ok: false },
      { t: "Fjern alle kanter med nedre grense større enn 0, og løs maks-flyt.", ok: false },
      { t: "Bruk Dijkstra med b(u, v) som kantvekt.", ok: false }
    ],
    steps: [
      "Sett f′(u, v) = f(u, v) − b(u, v). Da er f′(u, v) ≥ 0, og kapasiteten blir c(u, v) − b(u, v).",
      "For hver node u regner vi ut hvor mye de nedre grensene tvinger inn og ut: Σ b(v, u) inn og Σ b(u, v) ut.",
      "Legg til superkilde s og supersluk t. For hver u: kant (s, u) med kapasitet Σ b(v, u), og kant (u, t) med kapasitet Σ b(u, v).",
      "Finn maks-flyt f′. Hvis alle kantene fra s er fulle, gir f(u, v) = f′(u, v) + b(u, v) sirkulasjonen. Ellers finnes ingen."
    ],
    thinking: ["Hvor mye er tvunget inn i og ut av hver node av de nedre grensene?"],
    traps: [
      { t: "Maksimer summen", why: "Vi skal bare finne en gyldig flyt, ikke maksimere noe." },
      { t: "Fjern kantene", why: "Kantene med nedre grense må være med, ellers bryter vi kravet f(u, v) ≥ b(u, v)." }
    ],
    answer: "[[green:Trekk fra de nedre grensene, legg til superkilde og supersluk, og løs maks-flyt. Fyller den kantene fra s, finnes en sirkulasjon.]]"
  },
  {
    id: "e24d-13", lecture: 13, theme: 1, year: 2024, term: "9. desember 2024", oppg: 13,
    title: "Lurvik og reduksjonen til SUBSET-SUM", source: SRC_24D,
    text: [
      "Din venn Lurvik har støtt på et problem han er usikker på om kan løses i polynomisk tid. Han har tidligere vist at problemet er i NP, men har nå nettopp klart å redusere det til SUBSET-SUM i polynomisk tid, og spør deg om råd. Hva er din vurdering av situasjonen? Svar kort."
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Vi vet ingenting nytt. Alle NP-problemer reduserer til SUBSET-SUM, så reduksjonen sier ikke om problemet er NP-komplett eller lett.", ok: true },
      { t: "Problemet er NP-komplett, siden det er i NP og reduserer til SUBSET-SUM.", ok: false },
      { t: "Problemet kan løses i polynomisk tid, siden SUBSET-SUM kan det.", ok: false },
      { t: "Problemet er ikke i NP, siden reduksjonen er polynomisk.", ok: false }
    ],
    steps: [
      "Lurvik har vist at problemet er i NP. Det gjør ikke problemet NP-komplett.",
      "Reduksjonen til SUBSET-SUM viser bare at problemet ikke er vanskeligere enn SUBSET-SUM.",
      "SUBSET-SUM er NP-komplett, og alle problemer i NP reduserer til det. Derfor sier reduksjonen ingenting nytt.",
      "For å vise NP-hardhet må vi redusere fra SUBSET-SUM til problemet. Det har ikke Lurvik gjort, så [[green:vi vet fortsatt ikke om problemet er NP-komplett eller om det kan løses i polynomisk tid]]."
    ],
    thinking: ["For å vise NP-hardhet, hvilken retning skal reduksjonen gå?"],
    traps: [
      { t: "NP-komplett", why: "En reduksjon til et NP-komplett problem viser ikke at vårt problem er NP-hardt. Retningen er feil." },
      { t: "Polynomisk", why: "En reduksjon til SUBSET-SUM gir ingen løsning på problemet uten å kjenne løseren." }
    ],
    answer: "[[green:Vi vet ikke om problemet er NP-komplett eller om det kan løses i polynomisk tid. For NP-hardhet må Lurvik redusere fra SUBSET-SUM til sitt problem.]]"
  },
  {
    id: "e23d-12", lecture: 11, theme: 6, year: 2023, term: "12. desember 2023", oppg: 12,
    title: "Odde sykler i en rettet graf", source: SRC_23D,
    text: [
      "Konstruer og beskriv en algoritme som avgjør om en rettet graf har en odd sykel, altså en sykel med et oddetall kanter.",
      "Hint 1: Det kan være nyttig å se på stier. Hint 2: Du trenger ikke begrense deg til enkle stier og sykler. Hint 3: Finnes en odde sti fra i til j? Hva med en der antall kanter er et partall?"
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "En modifisert Floyd-Warshall med to matriser: a[i][j] for odde stier og b[i][j] for partallsstier. Det finnes en odde sykel hvis a[i][i] = 1 for noen i.", ok: true },
      { t: "Gjør en dybde-først-traversering og tofarg grafen.", ok: false },
      { t: "Kjør Bellman-Ford fra hver node og tell kantene i de korteste stiene.", ok: false },
      { t: "Kjør Dijkstra fra hver node, og se om avstanden til noden selv er odde.", ok: false }
    ],
    steps: [
      "Vi bruker stier, ikke bare sykler. Sett a[i][j] = 1 hvis det finnes en sti med oddetall kanter fra i til j, og b[i][j] = 1 hvis det finnes en med partallet antall kanter.",
      "For hver i, j og k oppdateres: a[i][j] = a[i][j] ∨ (b[i][k] ∧ a[k][j]) ∨ (a[i][k] ∧ b[k][j]), og b[i][j] = b[i][j] ∨ (a[i][k] ∧ a[k][j]) ∨ (b[i][k] ∧ b[k][j]).",
      "Til slutt: [[green:en odde sykel finnes hvis og bare hvis a[i][i] = 1 for noen i]]."
    ],
    thinking: ["Hva er paritet, altså om antall kanter er odde eller partall, på en sti som består av to delstier?"],
    traps: [
      { t: "Dybde-først", why: "Traversering finner ikke alle stiene, og den gir bare de enkle delene av problemet. Den gir høyst 2 poeng i fasiten." },
      { t: "Tofarging", why: "Tofarging fungerer for urettede grafer, ikke for rettede sykler med oddetall kanter." }
    ],
    answer: "[[green:En modifisert Floyd-Warshall med to matriser, a for odde og b for partall. Odde sykel finnes hvis a[i][i] = 1 for noen i.]]"
  }
];

export const EXAM_CARDS_PART_7 = EXAM_CARDS_PART_7_KILDE.map(medTemaNummer11);

