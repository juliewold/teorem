// @ts-nocheck
// Eksamenskort og øvingskort for forelesning 10 (korteste vei fra én til alle).
// Oppgavetekst og fasit er kontrollert mot løsningsforslagene (losn). Svaralternativene er laget for kortene,
// merket «ownOptions» der oppgaven er fritekst. Kort som ble flyttet hit fra andre filer, står først.
import { SRC_22D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { OppgDijkstra17, OppgBF25, OppgDijkstra26 } from "../forelesning-10/lec10-oppgavefigurer";

const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2016.des.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.des.tdt4120.losn.no.pdf" };
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.nov.tdt4120.losn.no.pdf" };
const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.aug.tdt4120.losn.no.pdf" };
const SRC_23A = { oppg: "2023.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2023.aug.tdt4120.losn.no.pdf" };
const SRC_20A = { oppg: "2020.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2020.aug.tdt4120.losn.no.pdf" };
const SRC_O10 = { oppg: "Øving 10, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026/10", losn: "lf-10 (løsningsforslag til øving 10)" };

export const EXAM_CARDS_PART_LEC10 = [
  // ---- Flyttet hit fra andre filer ----
  {
    id: "e22d-10", lecture: 10, theme: 4, year: 2022, term: "19. desember 2022", oppg: 10,
    title: "Bellman-Ford med tidlig stopp", source: SRC_22D,
    text: ["Anta at du legger inn en sjekk i Bellman-Ford som avslutter algoritmen dersom ingen avstandsestimater endrer seg i løpet av en iterasjon. Hva blir den totale kjøretiden i beste tilfelle, om du antar at det er minst to noder og finnes stier fra startnoden til alle andre? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Θ(E). Høyst to gjennomløp holder i beste tilfelle: den første setter avstandene, og den andre finner ingen endring. Da blir kjøretiden Θ(V + E), som er Θ(E) når alle nodene kan nås.", ok: true },
      { t: "Θ(VE), som i den vanlige versjonen.", ok: false },
      { t: "Θ(V), fordi det er én iterasjon per node.", ok: false },
      { t: "Θ(E lg V), som for Dijkstra.", ok: false }
    ],
    steps: [
      "Hver iterasjon relaxer alle kantene én gang, så én iterasjon koster Θ(E).",
      "I beste fall setter første runde alle avstandene riktig. En eventuell neste runde finner da ingen endring. Et konstant antall gjennomganger gir Θ(E).",
      "Initialiseringen koster Θ(V), så totalt blir det Θ(V + E). [[green:Siden alle nodene kan nås, er E ≥ V − 1, så det blir Θ(E).]]"
    ],
    thinking: ["Hvor mange iterasjoner trenger vi i beste tilfelle, og hva koster én iterasjon?"],
    traps: [
      { t: "Θ(VE)", why: "Det er verste tilfelle uten tidlig stopp, med |V| − 1 iterasjoner. I beste tilfelle holder et konstant antall gjennomløp." }
    ],
    answer: "[[green:Θ(E).]] I beste tilfelle er to iterasjoner nok, og det blir Θ(V + E), som er Θ(E) når alle nodene kan nås. Løsningsforslaget gir samme svar."
  },
  {
    id: "e25d-11", lecture: 10, theme: 5, year: 2025, term: "15. desember 2025", oppg: 11,
    title: "Dijkstra med negative kanter", source: SRC_25D,
    text: [
      "Hvorfor gir ikke Dijkstra nødvendigvis riktig svar dersom grafen inneholder kanter med negativ vekt? Forklar kort.",
      "Her må forklaringen være mer presis enn at «valgene algoritmen gjør blir gale». Hvorfor blir de gale?"
    ],
    ownOptions: true,
    options: [
      { t: "Dijkstra antar at en node med lavest avstandsestimat ikke kan få lavere estimat senere, og en negativ kant kan bryte dette.", ok: true },
      { t: "Dijkstra kan ikke håndtere noder med flere naboer.", ok: false },
      { t: "Køen blir feil når kanter har negativ vekt, og det gjør at noder ikke blir besøkt.", ok: false },
      { t: "Dijkstra blir alltid for treg med negative kanter.", ok: false }
    ],
    steps: [
      "Dijkstra tar ut noden med lavest avstandsestimat, og antar at estimatet da er riktig.",
      "Ikke-negative kantvekter garanterer at estimatet ved uttak er riktig.",
      "Med en negativ kant kan en node u besøkt senere gi v et lavere estimat enn den v allerede har. Den valgte noden var derfor ikke riktig. Svaret er [[green:lavest estimat antas å være riktig, og en negativ kant kan senere gi lavere estimat]]."
    ],
    thinking: ["Hva må være sant om en node når den tas ut av køen?"],
    traps: [
      { t: "Køen blir feil", why: "Køen gjør akkurat det den skal. Feilen ligger i antagelsen om at den første utvelgelsen er endelig." }
    ],
    answer: "[[green:Dijkstra antar at en node med lavest estimat er ferdig. En negativ kant kan senere gi en lavere verdi.]] Løsningsforslaget sier det samme: noden med lavest estimat kan få et enda lavere estimat etter at andre noder er besøkt."
  },
  {
    id: "e20a-4", lecture: 10, theme: 6, year: 2020, term: "august 2020", oppg: 4,
    title: "BFS på vektede grafer ved å dele kanter", source: SRC_20A,
    text: ["Lurvik vil finne korteste vei i en vektet, rettet graf med positive heltallsvekter. Han erstatter hver kant (u, v) med vekt k med en sti ⟨u, x₁, …, xₖ₋₁, v⟩ med k kanter, og kjører BFS. Hvilke fordeler og ulemper har metoden? Diskuter slektskap med algoritmer i pensum."],
    note: "Kortet tar med hovedpoenget fra løsningsforslaget: ulempen er kjøretiden. Svaralternativene er laget for kortet. Diskusjonen om maksimal flyt med heltallskapasiteter er ikke med her.",
    ownOptions: true,
    options: [
      { t: "Metoden er enkel, men kjøretiden kan bli eksponentiell i vektenes bitlengde, fordi hver kant erstattes av like mange kanter som tallverdien.", ok: true },
      { t: "Metoden er raskere enn Dijkstra, fordi BFS alltid er lineær.", ok: false },
      { t: "Metoden fungerer bare når alle kantvektene er like.", ok: false },
      { t: "Metoden gir feil svar hvis grafen har sykler.", ok: false }
    ],
    steps: [
      "Kanten (u, v) med vekt k blir en sti med k kanter. Da kan BFS brukes, fordi alle kantene nå veier like mye.",
      "En positiv kantvekt k trenger ⌊lg k⌋ + 1 biter. Vi lager k − 1 nye noder for den kanten.",
      "Med store vekter blir grafen eksponentielt større enn input. Derfor er kjøretiden eksponentiell i inputstørrelsen."
    ],
    thinking: ["Hvor mange biter trengs for å skrive ned vekten k, og hvor mange noder må vi lage?"],
    traps: [
      { t: "Raskere enn Dijkstra", why: "BFS er lineær, men den nye grafen er ikke liten. Dijkstra kjører i O((V + E) lg V) på den opprinnelige grafen." }
    ],
    answer: "[[green:Enkel, med pseudopolynomisk kjøretid. Den vokser med vektenes tallverdi, som kan være eksponentiell i bitlengden.]] Dijkstra (forelesning 10) løser problemet uten å lage nye noder."
  },

  // ---- Nye eksamenskort (kontrollert mot løsningsforslag) ----
  {
    id: "e16d-5", lecture: 10, theme: 1, year: 2016, term: "17. desember 2016", oppg: 5,
    title: "Verdien av v.d når v.π er NIL", source: SRC_16D,
    text: ["Etter at vi har utført en algoritme for å finne korteste vei fra én node s til alle andre i en graf, har vi v.π = NIL for en gitt node v. Hva er da verdien til v.d?"],
    note: "Løsningsforslaget godtar 0, ∞ og begge. Oppgaven var tenkt med v ≠ s, men det sto ikke. Kortet tar med alle tre.",
    ownOptions: true,
    options: [
      { t: "v.d = 0 hvis v = s, og v.d = ∞ hvis v ikke kan nås fra s.", ok: true },
      { t: "v.d = −∞, fordi en negativ sykel gjør alle avstander −∞.", ok: false },
      { t: "v.d = w(s, v), fordi v må være nabo med s.", ok: false },
      { t: "v.d er alltid lik antall kanter fra s til v.", ok: false }
    ],
    steps: [
      "v.π = NIL betyr at v ikke har en forgjenger i korteste-vei-treet.",
      "Det er to tilfeller: v = s, eller v er ikke nådd fra s. Initialiseringen setter s.d = 0 og de andre d = ∞.",
      "Hvis v har en forgjenger, er v.π ikke NIL. Da er v nådd, og d er endelig."
    ],
    thinking: ["Hva setter initialiseringen d til, og når endrer d seg?"],
    traps: [
      { t: "−∞", why: "−∞ er ikke en verdi som d kan få. Relax setter d til en sum av endelige verdier, så d er alltid endelig eller ∞." }
    ],
    answer: "[[green:v.d = 0 hvis v = s, og v.d = ∞ hvis v ikke kan nås fra s.]]"
  },
  {
    id: "e17d-1e", lecture: 10, theme: 4, year: 2017, term: "4. desember 2017", oppg: 1,
    title: "Hva grafen har når Bellman-Ford feiler", source: SRC_17D,
    text: ["Hva har grafen hvis Bellman-Ford feiler (dvs. returnerer false)?"],
    note: "Løsningsforslaget sier bare «negative sykler». Kortet presiserer at sykelen må kunne nås fra startnoden.",
    options: [
      { t: "Negative sykler som kan nås fra startnoden.", ok: true },
      { t: "En sykel med positiv vekt.", ok: false },
      { t: "Ingen korteste vei til noen node.", ok: false },
      { t: "Bare negative kanter, og ingen sykler.", ok: false }
    ],
    steps: [
      "Bellman-Ford returnerer false når kontrollrunden fortsatt kan forbedre en kant.",
      "En forbedring i kontrollrunden er bare mulig hvis det finnes en sykel med negativ vekt som kan nås fra startnoden.",
      "Positive sykler gir ingen forbedring, og negative kanter alene gir ikke false."
    ],
    thinking: ["Hva må være sant for at en kant fortsatt kan forbedres etter |V| − 1 runder?"],
    traps: [
      { t: "Bare negative kanter", why: "Negative kanter er tillatt i Bellman-Ford. Det er negative sykler som gjør at den svarer false." }
    ],
    answer: "[[green:Negative sykler som kan nås fra startnoden.]]"
  },
  {
    id: "e17d-1f", lecture: 10, theme: 6, year: 2017, term: "4. desember 2017", oppg: 1,
    title: "Hva v.π representerer", source: SRC_17D,
    text: ["Hva representerer attributten v.π i (for eksempel) Prim og Dijkstra?"],
    note: "Løsningsforslaget: forgjengeren (predecessor) eller forelderen (parent) til v.",
    options: [
      { t: "Forgjengeren eller forelderen til v i treet.", ok: true },
      { t: "Den totale vekten av treet.", ok: false },
      { t: "Avstanden fra startnoden til v.", ok: false },
      { t: "Den minste kantvekten ut fra v.", ok: false }
    ],
    steps: [
      "π peker fra v til forelderen i treet. Det er en node, ikke en vekt.",
      "I Prim er forelderen i det minimale spenntreet. I Dijkstra er forelderen i korteste-vei-treet.",
      "Avstanden er v.d, ikke v.π. Den totale vekten av treet er ikke knyttet til én node."
    ],
    thinking: ["Er π en avstand, eller er det en peker?"],
    traps: [
      { t: "Avstanden", why: "Avstanden fra startnoden er v.d. π er bare hvilken node som er forelder i treet." }
    ],
    answer: "[[green:Forgjengeren (forelderen) til v i treet.]]"
  },
  {
    id: "e19n-1", lecture: 10, theme: 5, year: 2019, term: "november 2019", oppg: 1,
    title: "Utsagn om negative kanter i Dijkstra", source: SRC_19N,
    text: ["Vurder følgende utsagn om Dijkstra: Kantvektene kan være negative, i motsetning til i Bellman-Ford. Stemmer dette? Svar ja eller nei og forklar kort."],
    note: "Løsningsforslaget: «Nei. Det er Bellman-Ford som tillater negative kantvekter.»",
    options: [
      { t: "Nei. Det er Bellman-Ford som tillater negative kantvekter.", ok: true },
      { t: "Ja. Dijkstra tåler negative kanter, men ikke negative sykler.", ok: false },
      { t: "Ja, men bare hvis grafen er en DAG.", ok: false },
      { t: "Nei, begge algoritmene tåler negative kanter.", ok: false }
    ],
    steps: [
      "Dijkstra antar at kantene ikke er negative. Da er noden med lavest d ferdig.",
      "Bellman-Ford går gjennom alle kantene flere ganger, og tåler negative kanter.",
      "Svaret er [[green:nei]]."
    ],
    thinking: ["Hva antar Dijkstra om kantene?"],
    traps: [
      { t: "Ja", why: "Dijkstra kan ikke brukes med negative kanter, fordi en node kan få et lavere estimat etter at den er tatt ut." }
    ],
    answer: "[[green:Nei.]] Det er Bellman-Ford som tillater negative kantvekter."
  },
  {
    id: "e19n-6", lecture: 10, theme: 6, year: 2019, term: "november 2019", oppg: 6,
    title: "Algoritmer for korteste vei fra én til alle", source: SRC_19N,
    text: ["Hvilke algoritmer i pensum finner korteste veier fra én til alle (single-source shortest paths) i vektede, rettede grafer? Ikke inkluder algoritmer som finner korteste veier fra alle til alle."],
    note: "Fasit: Bellman-Ford, Dijkstra og DAG-Shortest-Paths. Løsningsforslaget trekker ikke for at BFS nevnes, men BFS er ikke et korrekt svar: den finner korteste vei med færrest kanter, og løser ikke vektede grafer. Derfor er BFS ikke med i fasiten.",
    multi: true,
    options: [
      { t: "Bellman-Ford", ok: true },
      { t: "Dijkstra", ok: true },
      { t: "DAG-Shortest-Paths", ok: true },
      { t: "BFS", ok: false },
      { t: "Floyd-Warshall", ok: false }
    ],
    steps: [
      "Problemet er én til alle, i vektede rettede grafer.",
      "BFS finner bare færrest mulig kanter, ikke lavest vekt.",
      "Floyd-Warshall finner korteste veier fra alle til alle, og er derfor utelukket. Svaret er [[green:Bellman-Ford, Dijkstra og DAG-Shortest-Paths]]."
    ],
    thinking: ["Hvilke algoritmer i pensum tar en startnode og gir avstander til alle andre noder?"],
    traps: [
      { t: "BFS", why: "BFS er riktig for uvektede grafer, men ikke for vektede grafer generelt." }
    ],
    answer: "[[green:Bellman-Ford, Dijkstra og DAG-Shortest-Paths.]]"
  },
  {
    id: "e22d-1", lecture: 10, theme: 5, year: 2022, term: "19. desember 2022", oppg: 1,
    title: "Kjøretiden til Dijkstra med binærhaug", source: SRC_22D,
    text: ["Hva er kjøretiden til Dijkstra med en binærhaug som prioritetskø? Oppgi svaret i O-notasjon. Du kan anta at |E| = Ω(V)."],
    note: "Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "O(E lg V)", ok: true },
      { t: "O(V lg V)", ok: false },
      { t: "O(V + E)", ok: false },
      { t: "O(E)", ok: false }
    ],
    steps: [
      "Hver node settes inn og tas ut én gang. Det gir O(V lg V).",
      "Hver kant kan føre til en Decr-Key, som koster O(lg V). Det gir O(E lg V).",
      "Siden |E| = Ω(V), er O(E lg V) det dominerende leddet."
    ],
    thinking: ["Hvor mange ganger kjøres EXTRACT-MIN, og hvor mange ganger DECR-KEY?"],
    traps: [
      { t: "O(V lg V)", why: "Det er bare kostnaden for EXTRACT-MIN. Kantene gir flere DECR-KEY-kall, og de dominerer når |E| = Ω(V)." }
    ],
    answer: "[[green:O(E lg V).]] Løsningsforslaget gir samme svar."
  },
  {
    id: "e23a-4", lecture: 10, theme: 5, year: 2023, term: "10. august 2023", oppg: 4,
    title: "Hvilken node Dijkstra velger", source: SRC_23A,
    text: ["Dijkstra velger en node i hver iterasjon. Hvilken?"],
    note: "Løsningsforslaget: lavest v.d. Ved likhet er valget en implementasjonsdetalj.",
    options: [
      { t: "Den med lavest avstandsestimat v.d blant de gjenværende nodene i Q.", ok: true },
      { t: "Den noden som har flest naboer.", ok: false },
      { t: "Den noden som er lengst fra startnoden.", ok: false },
      { t: "Den noden som DFS oppdaget først.", ok: false }
    ],
    steps: [
      "Dijkstra tar ut av Q noden med lavest estimat, med EXTRACT-MIN.",
      "Ved lik verdi kan en av dem velges. Det er en implementasjonsdetalj.",
      "Det er riktig fordi kantene er ikke-negative, så ingen senere kant kan gi en lavere verdi."
    ],
    thinking: ["Hva er Q, og hva sorteres den på?"],
    traps: [
      { t: "Flest naboer", why: "Antall naboer spiller ingen rolle. Dijkstra velger alltid etter avstandsestimatet." }
    ],
    answer: "[[green:Den med lavest v.d blant de gjenværende nodene i Q.]]"
  },
  {
    id: "e21a-2", lecture: 10, theme: 6, year: 2021, term: "august 2021", oppg: 2,
    title: "Krav til Dijkstra, Bellman-Ford og DAG-Shortest-Paths", source: SRC_21A,
    text: ["Dijkstra, Bellman-Ford og Dag-Shortest-Paths brukes alle for å finne korteste veier fra én til alle, i rettede vektede grafer. Forklar kort hvilke krav hver av algoritmene stiller for at den skal kunne finne rett svar."],
    note: "Svaralternativene er laget for kortet. Løsningsforslaget gir Bellman-Ford og DAG-Shortest-Paths samme krav som her.",
    multi: true,
    options: [
      { t: "Dijkstra krever at kantvektene er ikke-negative.", ok: true },
      { t: "Bellman-Ford krever at det ikke finnes negative sykler som kan nås fra startnoden.", ok: true },
      { t: "DAG-Shortest-Paths krever at grafen er en DAG.", ok: true },
      { t: "Dijkstra krever at grafen er en DAG.", ok: false },
      { t: "Bellman-Ford krever at alle kantvektene er positive.", ok: false }
    ],
    steps: [
      "Dijkstra krever ikke-negative kantvekter, fordi den ikke går tilbake til noder den har tatt ut.",
      "Bellman-Ford tåler negative kanter. Den kan også brukes med negative sykler, men da gir den bare beskjed om sykelen.",
      "DAG-Shortest-Paths krever en DAG, fordi den må ha en topologisk rekkefølge. Da kan den også tåle negative kanter."
    ],
    thinking: ["Hva må være sant om grafen for at hver algoritme skal gi rett svar?"],
    traps: [
      { t: "Dijkstra krever DAG", why: "Dijkstra krever ikke at grafen er asyklisk. Det er DAG-Shortest-Paths som krever det." }
    ],
    answer: "[[green:Dijkstra: ikke-negative vekter. Bellman-Ford: ingen negative sykler som kan nås. DAG-Shortest-Paths: grafen må være en DAG.]]"
  },
  {
    id: "e17a-7", lecture: 10, theme: 5, year: 2017, term: "9. august 2017", oppg: 7,
    title: "Dijkstra med negative kanter (figur 3)", source: SRC_17A, figure: <OppgDijkstra17 />,
    text: ["Din venn Smartnes vil finne korteste vei fra node 1 til node 4 i grafen i figur 3, og har bestemt seg for å bruke Dijkstra, med 1 som startnode. Oppgi avstandene han finner til nodene 2, 3 og 4, i rekkefølge."],
    note: "Oppgaven er nummer 7 i eksamenssettet. Figuren er gjenskapt med samme noder, kanter og vekter. Løsningsforslaget godtar begge svarene nedenfor. Svaralternativene er laget for kortet.",
    ownOptions: true, multi: true,
    options: [
      { t: "6, 3, 5 (verdiene når nodene tas ut av køen)", ok: true },
      { t: "6, 2, 1 (verdiene etter at algoritmen er ferdig)", ok: true },
      { t: "6, 3, 1", ok: false },
      { t: "2, 3, 5", ok: false }
    ],
    steps: [
      "Dijkstra tar ut 3 først, med d = 3. Kanten 3 → 4 (vekt 2) gir d(4) = 5.",
      "Så tas 4 ut (d = 5), og deretter 2 (d = 6). Kantene 2 → 3 (−4) og 2 → 4 (−5) gir d(3) = 2 og d(4) = 1, men nodene er da allerede ferdige.",
      "Svaret er [[green:6, 3, 5]] når nodene tas ut, eller [[green:6, 2, 1]] etter at algoritmen er ferdig."
    ],
    thinking: ["Hva er d-verdien til en node i det øyeblikket den tas ut av køen?"],
    traps: [
      { t: "Dijkstra gir alltid riktig svar", why: "Med negative kanter er riktig svar her bare flaks. Hadde vekten 2 → 4 vært høyere, ville node 4 fått feil verdi." }
    ],
    answer: "[[green:6, 3, 5]] eller [[green:6, 2, 1]]. Begge godtas. Med negative kanter er Dijkstra ikke garantert riktig."
  },
  {
    id: "e25d-16", lecture: 10, theme: 4, year: 2025, term: "15. desember 2025", oppg: 16,
    title: "Første iterasjon av Bellman-Ford (figur 1)", source: SRC_25D, figure: <OppgBF25 />,
    text: ["Utfør den første av de |V| − 1 iterasjonene til Bellman-Ford på grafen i figur 1, under følgende betingelser: 1. Bruk node 1 som startnode. 2. Anta at 8 er brukt i stedet for ∞ under initialiseringen. 3. Der du kan velge mellom kanter, velg den med lavest vekt. Hva blir v.d for hver node v = 1, …, 5 etterpå?"],
    note: "Løsningsforslaget gir samme svar. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "0, 3, 5, 8, 8", ok: true },
      { t: "0, 3, 7, 8, 8", ok: false },
      { t: "0, 3, 5, 5, 8", ok: false },
      { t: "0, 2, 5, 8, 8", ok: false }
    ],
    steps: [
      "Initialisering: d(1) = 0, og d(2) til d(5) = 8 i stedet for ∞.",
      "Kantene relakseres etter vekt: 3 → 5 (1), 2 → 4 (2), 1 → 2 (3), 2 → 3 (4), 1 → 3 (5), 4 → 5 (6), 3 → 4 (7).",
      "Bare 1 → 2, 2 → 3 og 1 → 3 gir en kortere vei. Det gir d(2) = 3, d(3) = 7, og til slutt d(3) = 5. Svaret er [[green:0, 3, 5, 8, 8]]."
    ],
    thinking: ["Hva er d-verdien til 3 når kanten 3 → 5 relakseres, og hvilken rekkefølge er det?"],
    traps: [
      { t: "d(5) = 5", why: "Kanten 3 → 5 relakseres først, før d(3) er endret. I første iterasjon blir d(5) fortsatt 8." }
    ],
    answer: "[[green:v.d = 0, 3, 5, 8, 8]] for v = 1, …, 5."
  },
  {
    id: "e26a-8", lecture: 10, theme: 5, year: 2026, term: "3. august 2026", oppg: 8,
    title: "Verdiene til c.d under Dijkstra (figur 1)", source: SRC_26A, figure: <OppgDijkstra26 />,
    text: ["Om du utfører Dijkstra på grafen i figur 1, med startnode s, hvilke ulike verdier får c.d under utførelsen?"],
    note: "Løsningsforslaget gir samme svar. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "∞, 17, 7", ok: true },
      { t: "∞, 7", ok: false },
      { t: "∞, 8, 7", ok: false },
      { t: "0, 17, 7", ok: false }
    ],
    steps: [
      "Initialisering: c.d = ∞.",
      "Nodene tas ut i rekkefølgen s (0), b (1), a (3), c (7). Når b tas ut, gir kanten b → c verdien 1 + 16 = 17.",
      "Når a tas ut, gir kanten a → c verdien 3 + 4 = 7, som er bedre. Svaret er [[green:∞, 17, 7]]."
    ],
    thinking: ["Hvilke kanter går inn til c, og når blir de relakserte?"],
    traps: [
      { t: "To verdier", why: "c.d endres to ganger etter initialisering: først via b, og så via a. Det gir tre verdier totalt." }
    ],
    answer: "[[green:∞, 17, 7.]]"
  },
];

// ---- Øvingsoppgaver for øving 10 (løsningsforslag lf-10). Oppgave 1 er refleksjon og er ikke med. ----
export const OVING_KORT_FOR_F10 = [
  {
    id: "o10-2", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 2, year: 2026, term: "øving 10", support: false,
    title: "Hva korteste-vei-problemet fra én til alle går ut på", source: SRC_O10,
    text: ["Hva går korteste-vei-problemet (fra én til alle) ut på?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Finne stier med færrest mulig kanter.", ok: false },
      { t: "Finne stier som minimerer summen av kantvektene.", ok: true },
      { t: "Finne sykler som minimerer summen av kantvektene.", ok: false },
      { t: "Finne sykler med færrest mulig kanter.", ok: false }
    ],
    steps: [
      "Input er en graf med vekter og en startnode s. Output er en sti fra s til hver node med minst mulig vektsum.",
      "Færrest kanter er det BFS finner i uvektede grafer, ikke vektsummen.",
      "Svaret er [[green:stier som minimerer summen av kantvektene]]."
    ],
    thinking: ["Hva er det som skal minimeres: antall kanter, eller summen av vektene?"],
    traps: [
      { t: "Færrest kanter", why: "Det er BFS for uvektede grafer. Med vekter er det vektsummen som teller." }
    ],
    answer: "[[green:Finne stier som minimerer summen av kantvektene.]]"
  },
  {
    id: "o10-3", lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 3, year: 2026, term: "øving 10", support: false,
    title: "Påstander om korteste vei fra én til alle", source: SRC_O10,
    text: ["Hvilke påstander er korrekte?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "Det finnes aldri mer enn én kortest vei mellom to noder.", ok: false },
      { t: "Ved å snu alle kantene i en graf kan man finne korteste veier fra alle til én, gitt at man vet hvordan man finner korteste veier fra én til alle.", ok: true },
      { t: "Et dybde-først-søk vil finne korteste vei til alle noder i en graf.", ok: false },
      { t: "Selv om man har en kortest vei fra A til B og en kortest vei fra B til C, kan man ikke garantere at det finnes en kortest vei fra A til C som går via B.", ok: true },
      { t: "Korteste-vei-problemet har ikke optimal delstruktur hvis vi har positive kantvekter.", ok: false }
    ],
    steps: [
      "Snu kantene: stiene som gikk fra noden til alle andre, går nå den andre veien. Vektene er de samme, så stiene er fortsatt korteste.",
      "En korteste vei fra A til B og en fra B til C gir ikke nødvendigvis en korteste vei fra A til C via B. I eksempelet er A → C direkte med vekt 1, mens A → B → C har vekt 2.",
      "Påstanden om ett enkelt korteste vei-antall og påstanden om optimal delstruktur med positive vekter er feil. [[green:Riktige påstander er snu-kantene og at A → C ikke nødvendigvis går via B.]]"
    ],
    thinking: ["Hva endrer det seg for veiene når vi snur alle kantene?"],
    traps: [
      { t: "DFS", why: "DFS kan gå gjennom kanter som ikke hører til en korteste vei. Den finner ikke korteste veier med vekter." }
    ],
    answer: "[[green:To påstander er riktige: å snu kantene, og at delstrukturen ikke garanterer en kortest vei via B.]]"
  },
  {
    id: "o10-4", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 4, year: 2026, term: "øving 10", support: false,
    title: "Hva som følger av at kortestevei A → C går via B", source: SRC_O10,
    text: ["Anta at du har funnet korteste vei mellom nodene A og C, og at den går gjennom node B. Hvilken påstand er korrekt?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Vi har også funnet korteste vei mellom A og B og mellom B og C.", ok: true },
      { t: "Vi har også funnet korteste vei mellom A og B, men ikke mellom B og C.", ok: false },
      { t: "Vi har også funnet korteste vei mellom B og C, men ikke mellom A og B.", ok: false },
      { t: "Ingen av de andre påstandene er korrekte.", ok: false }
    ],
    steps: [
      "Hvis delstien A → B ikke var korteste, fantes det en kortere sti fra A til B.",
      "Den kunne erstattet delstien i stien A → C, og gitt en kortere sti fra A til C.",
      "Det er ikke mulig når A → C allerede er korteste. Derfor er [[green:begge delstiene korteste]]."
    ],
    thinking: ["Hva skjer med total vekt hvis en del av en kortest vei kan forbedres?"],
    traps: [
      { t: "Bare én del", why: "Argumentet gjelder begge delstiene. Det er optimal delstruktur, som er CLRS lemma 22.1." }
    ],
    answer: "[[green:Vi har også funnet korteste vei mellom A og B og mellom B og C.]]"
  },
  {
    id: "o10-5", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 5, year: 2026, term: "øving 10", support: false,
    title: "Hvorfor vi ikke ser på korteste vei fra én til én", source: SRC_O10,
    text: ["Hvorfor ser vi ikke på korteste vei fra én til én i pensum?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Man har ikke algoritmer som i verste tilfelle løser dette problemet raskere enn korteste vei fra én til alle.", ok: true },
      { t: "Det er aldri et relevant problem å løse.", ok: false },
      { t: "Det er aldri raskere å løse dette enn å løse fra én til alle.", ok: false }
    ],
    steps: [
      "Ingen kjente algoritmer er raskere i verste tilfelle enn å løse fra én til alle.",
      "Det er ikke et ubrukelig problem. Fra én til én er relevant, for eksempel i et veinett.",
      "Det kan være raskere i praksis, fordi Dijkstra kan stoppes når målnoden tas ut. Verste tilfelle er likevel det samme."
    ],
    thinking: ["Hva skjer i Dijkstra hvis vi stopper når målnoden tas ut av køen?"],
    traps: [
      { t: "Aldri raskere", why: "Dijkstra kan stoppes tidlig. Det gjør at problemet kan gå raskere, men ikke i verste tilfelle." }
    ],
    answer: "[[green:Man har ikke algoritmer som i verste tilfelle løser dette raskere enn fra én til alle.]]"
  },
  {
    id: "o10-6", lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 6, year: 2026, term: "øving 10", support: false,
    title: "Negative kanter, negative sykler og 0-vektede sykler", source: SRC_O10,
    text: ["Hvilke påstander er korrekte?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "Dijkstra finner alltid korteste vei med både negative kanter og negative sykler.", ok: false },
      { t: "Det er umulig å detektere om en graf har negative sykler.", ok: false },
      { t: "Vi kan fjerne 0-vektede sykler fra en sti for å lage en ny sti med samme vekt.", ok: true },
      { t: "Bellman-Ford finner alltid korteste vei med negative kanter, men ikke negative sykler.", ok: true },
      { t: "Dijkstra finner alltid korteste vei med negative kanter, men ikke negative sykler.", ok: false }
    ],
    steps: [
      "En 0-vektet sykel kan fjernes uten å endre vekten. Stien blir fortsatt gyldig.",
      "Bellman-Ford gir riktig svar med negative kanter, men ikke med negative sykler. Den oppdager dem derimot.",
      "Dijkstra gir ikke nødvendigvis riktig svar med negative kanter, og den håndterer ikke negative sykler. [[green:Riktige er 0-sykel-påstanden og påstanden om Bellman-Ford.]]"
    ],
    thinking: ["Hva gjør Bellman-Ford med en negativ sykel som kan nås, og hva gjør Dijkstra?"],
    traps: [
      { t: "Umulig å oppdage", why: "Bellman-Ford oppdager negative sykler som kan nås fra startnoden, ved kontrollrunden." }
    ],
    answer: "[[green:Vi kan fjerne 0-vektede sykler, og Bellman-Ford finner korteste vei med negative kanter men ikke negative sykler.]]"
  },
  {
    id: "o10-7", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 7, year: 2026, term: "øving 10", support: false,
    title: "Verdier etter RELAX", source: SRC_O10,
    text: ["Vi har u.d = 3, v.d = 7 og w(u, v) = 3. Hva blir u.d og v.d etter et kall til RELAX(u, v, w)?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "u.d = 3, v.d = 6", ok: true },
      { t: "u.d = 3, v.d = 7", ok: false },
      { t: "u.d = 6, v.d = 6", ok: false },
      { t: "u.d = 10, v.d = 6", ok: false }
    ],
    steps: [
      "RELAX sammenligner v.d = 7 med u.d + w(u, v) = 3 + 3 = 6.",
      "6 er mindre enn 7, så v.d blir 6.",
      "u.d endres ikke. Svaret er [[green:u.d = 3, v.d = 6]]."
    ],
    thinking: ["Hvilken variabel endres i RELAX, og hvilken er bare lest?"],
    traps: [
      { t: "u.d = 6", why: "RELAX endrer bare v.d. u.d er den verdien vi bruker i utregningen." }
    ],
    answer: "[[green:u.d = 3, v.d = 6.]]"
  },
  {
    id: "o10-8", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 8, year: 2026, term: "øving 10", support: false,
    title: "Forgjenger etter RELAX", source: SRC_O10,
    text: ["Vi har u.d = 3, v.d = 7 og w(u, v) = 3. Hva blir u.π og v.π etter et kall til RELAX(u, v, w)?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Vi kan ikke vite hva u.π er gitt informasjonen i oppgaven, men v.π = u.", ok: true },
      { t: "u.π = v og v.π = NIL.", ok: false },
      { t: "u.π = NIL og v.π = u.", ok: false },
      { t: "u.π = u og v.π = v.", ok: false }
    ],
    steps: [
      "RELAX endrer bare v.π, og bare hvis veien blir kortere. Her blir 6 < 7, så v.π = u.",
      "u.π blir ikke endret, men vi vet ikke hva den var før kallet.",
      "Svaret er [[green:v.π = u, og u.π er ukjent]]."
    ],
    thinking: ["Hvilke felt skriver RELAX til, og hvilke felt leser den bare?"],
    traps: [
      { t: "u.π = NIL", why: "Vi vet ikke hva u.π er. RELAX endrer ikke u.π." }
    ],
    answer: "[[green:v.π = u. Vi kan ikke vite hva u.π er.]]"
  },
  {
    id: "o10-9", lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 9, year: 2026, term: "øving 10", support: false,
    title: "Mulige verdier for a.d", source: SRC_O10,
    text: ["Anta at du har kjørt en av algoritmene i pensum som løser korteste-vei-problemet fra én til alle for grafen G = (V, E), med startnode s og vekter w(u, v) ∈ ℝ. Hvilke av disse er mulige verdier for a.d for en a ∈ V?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "NIL", ok: false },
      { t: "−∞", ok: false },
      { t: "0", ok: true },
      { t: "−1", ok: true },
      { t: "∞", ok: true },
      { t: "Summen av w(u, v) over kantene i den korteste stien P mellom s og a", ok: true }
    ],
    steps: [
      "d-verdiene settes bare av initialiseringen (0 eller ∞) og av RELAX (en sum av endelige vekter, eller ∞).",
      "Derfor er d alltid i ℝ ∪ {∞}. Verdien NIL er ikke et tall, og −∞ kan ikke oppstå.",
      "Verdiene 0, −1, ∞ og summen over den korteste stien er mulige. [[green:Riktige er 0, −1, ∞ og summen over den korteste stien.]]"
    ],
    thinking: ["Når settes d, og hva settes den til?"],
    traps: [
      { t: "−∞", why: "−∞ kan ikke være verdien til d. Den ville bare vært riktig i en negativ sykel, og da settes den ikke." }
    ],
    answer: "[[green:0, −1, ∞ og summen av vektene langs den korteste stien mellom s og a.]]"
  },
  {
    id: "o10-10", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 10, year: 2026, term: "øving 10", support: false,
    title: "Byggetid: den lengste stien i en DAG", source: SRC_O10,
    text: ["Oppgaven er å beregne hvor lang tid det tar å bygge et bygg, med oppgaver som har avhengigheter og ubegrenset arbeidskraft. Hvilken algoritme og hvilken verdi trenger du, og hva er kjøretiden?"],
    note: "Dette er den konseptuelle delen av kodeoppgaven. Koden skrives ikke her. Kjøretiden er Θ(V + E).",
    ownOptions: true,
    options: [
      { t: "Topologisk sortering av oppgavene, deretter lengste sti i DAG-en (kritisk sti). Kjøretid Θ(V + E).", ok: true },
      { t: "BFS fra den første oppgaven. Kjøretid Θ(V + E).", ok: false },
      { t: "Dijkstra fra den første oppgaven, med kortest vei som svar. Kjøretid O(E lg V).", ok: false },
      { t: "Bellman-Ford, fordi avhengighetene kan ha negative vekter. Kjøretid Θ(VE).", ok: false }
    ],
    steps: [
      "Avhengighetene danner en DAG. Vi sorterer topologisk, slik at en oppgave kommer etter oppgavene den avhenger av.",
      "Hver oppgave får tidligste sluttid lik største sluttid av avhengighetene pluss sin egen tid. Det er samme dynamiske programmering som DAG-Shortest-Paths, men med maks i stedet for min.",
      "Svaret er den største sluttiden. Det er [[green:lengste sti i DAG-en, kalt kritisk sti. Kjøretiden er Θ(V + E).]]"
    ],
    thinking: ["Hva er den lengste stien i en DAG, og hvilken rekkefølge må nodene behandles i?"],
    traps: [
      { t: "Dijkstra", why: "Dijkstra finner korteste vei med ikke-negative vekter. Her ser vi etter den lengste stien, og da gir topologisk sortering den rette rekkefølgen." }
    ],
    answer: "[[green:Topologisk sortering og lengste sti i DAG-en (kritisk sti). Kjøretid Θ(V + E).]]"
  },
  {
    id: "o10-11", lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 11, year: 2026, term: "øving 10", support: false,
    title: "Dag-Shortest-Paths mot Dijkstra", source: SRC_O10,
    text: ["Dag-Shortest-Paths krever at grafen er rettet og asyklisk. Dijkstra krever ikke dette. Hva er likevel fordeler med å bruke Dag-Shortest-Paths? Anta at vi bruker Dijkstra med Fibonacci-haug."],
    note: "Fasiten og utledningen i løsningsforslaget bruker Dijkstra med Fibonacci-haug. Resultatet gjelder sammenligningen av verste fall på grafer med |E| = o(V lg V).",
    options: [
      { t: "Dag-Shortest-Paths har bedre asymptotisk tidskompleksitet enn Dijkstra i verste tilfelle uansett hva |E| er.", ok: false },
      { t: "Dag-Shortest-Paths har bedre asymptotisk tidskompleksitet enn Dijkstra i verste tilfelle om |E| = o(V lg V).", ok: true },
      { t: "Dag-Shortest-Paths fungerer også med negative kantvekter, mens Dijkstra gjør ikke det.", ok: true },
      { t: "Dag-Shortest-Paths fungerer ikke på rettede asykliske grafer, selv om de har positive kantvekter.", ok: false }
    ],
    steps: [
      "Dag-Shortest-Paths er Θ(V + E). Dijkstra med Fibonacci-haug er O(V lg V + E).",
      "Når |E| = o(V lg V), er Θ(V + E) = o(V lg V), og det er bedre enn Dijkstra. Ellers er de like.",
      "Dag-Shortest-Paths tåler negative kanter, fordi den ikke bruker en grådig regel. [[green:Riktige er den om |E| = o(V lg V) og den om negative kanter.]]"
    ],
    thinking: ["Når er Θ(V + E) mindre enn V lg V + E?"],
    traps: [
      { t: "Uansett |E|", why: "Når E er stor, er Θ(V + E) = Θ(E), og O(V lg V + E) = O(E). De er da like." }
    ],
    answer: "[[green:Bedre tidskompleksitet når |E| = o(V lg V), og DAG-Shortest-Paths fungerer med negative kanter.]]"
  },
  {
    id: "o10-12", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 12, year: 2026, term: "øving 10", support: false,
    title: "Operasjonen med amortisert O(1) i Fibonacci-haug", source: SRC_O10,
    text: ["Hvilken operasjon i en prioritetskø har amortisert kjøretid Θ(lg n) med en binærhaug, men amortisert O(1) med en Fibonacci-haug?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "DECREASE-KEY", ok: true },
      { t: "EXTRACT-MIN", ok: false },
      { t: "MINIMUM", ok: false }
    ],
    steps: [
      "Med binærhaug er DECREASE-KEY Θ(lg n), og med Fibonacci-haug er den amortisert O(1).",
      "EXTRACT-MIN har logaritmisk amortisert kostnad i begge analysene. Ett enkelt uttak fra en Fibonacci-haug kan koste mer.",
      "Svaret er [[green:DECREASE-KEY]]. Det er amortisert nøkkelreduksjon vi bruker i kjøretidsanalysen av Dijkstra."
    ],
    thinking: ["Hvilken operasjon i Dijkstra kalles en gang per kant?"],
    traps: [
      { t: "EXTRACT-MIN", why: "EXTRACT-MIN har amortisert O(lg n) også med Fibonacci-haug. Det er DECREASE-KEY som blir billigere." }
    ],
    answer: "[[green:DECREASE-KEY.]]"
  },
  {
    id: "o10-13", lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 13, year: 2026, term: "øving 10", support: false,
    title: "Minst energi: hvilken algoritme", source: SRC_O10,
    text: ["Du skal finne den måten å fremstille et stoff på som krever lavest netto energitilførsel. Reaksjonene kan være både endoterme (positive) og eksoterme (negative). Anta at det ikke finnes en negativ energisyklus som kan nås fra startstoffet. Hvilken algoritme i pensum passer?"],
    note: "Oppgaven er en kodeoppgave. Kortet tar bare med valget av algoritme. Løsningsforslaget bruker Bellman-Ford.",
    ownOptions: true,
    options: [
      { t: "Bellman-Ford, fordi kantvektene kan være negative.", ok: true },
      { t: "Dijkstra, fordi den er raskere.", ok: false },
      { t: "BFS, fordi den finner færrest reaksjoner.", ok: false },
      { t: "DAG-Shortest-Paths, fordi reaksjonene ikke har sykler.", ok: false }
    ],
    steps: [
      "Reaksjonene kan gi negative vekter, fordi eksoterme reaksjoner frigjør energi.",
      "Dijkstra krever ikke-negative vekter, og BFS finner ikke korteste vei med vekter.",
      "Svaret er [[green:Bellman-Ford]]. Standardversjonen relakserer kantene |V| − 1 ganger og bruker ett ekstra gjennomløp til sykluskontroll."
    ],
    thinking: ["Kan kantvektene være negative her?"],
    traps: [
      { t: "Dijkstra", why: "Dijkstra gir feil svar når kantene kan være negative, og eksoterme reaksjoner gir negative kanter." }
    ],
    answer: "[[green:Bellman-Ford, fordi kantvektene kan være negative.]]"
  }
];
