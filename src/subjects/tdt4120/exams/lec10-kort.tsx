// @ts-nocheck
// Eksamenskort og øvingskort for forelesning 10 (korteste vei fra én til alle).
// Oppgavetekst og fasit er kontrollert mot løsningsforslagene (losn). Svaralternativene er laget for kortene,
// merket «ownOptions» der oppgaven er fritekst. Kort som ble flyttet hit fra andre filer, står først.
import { SRC_26A } from "./lec1-eksamenskort";
import { OppgDijkstra17, OppgBF25, OppgDijkstra26 } from "../lectures/forelesning-10/lec10-oppgavefigurer";
import { SRC_22D, SRC_25D, SRC_O10 } from "./eksamenKilder";

const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2016.des.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.des.tdt4120.losn.no.pdf" };
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.nov.tdt4120.losn.no.pdf" };
const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.aug.tdt4120.losn.no.pdf" };
const SRC_23A = { oppg: "2023.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2023.aug.tdt4120.losn.no.pdf" };
const SRC_20A = { oppg: "2020.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2020.aug.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_LEC10 = [
  // ---- Flyttet hit fra andre filer ----
  {
    id: "e22d-10", origin: { kind: "adapted", detail: "Teorem har lagt til at grafen har minst to noder." }, lecture: 10, theme: 4, year: 2022, term: "19. desember 2022", oppg: 10,
    title: "Bellman-Ford med tidlig stopp", source: SRC_22D,
    text: ["Anta at du legger inn en sjekk i Bellman-Ford som avslutter algoritmen dersom ingen avstandsestimater endrer seg i løpet av en iterasjon. Hva blir den totale kjøretiden i beste tilfelle, om du antar at det er minst to noder og finnes stier fra startnoden til alle andre? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Θ(E). Høyst to gjennomløp holder i beste tilfelle: den første setter avstandene, og den andre finner ingen endring. Da blir kjøretiden Θ(V + E), som er Θ(E) når alle nodene kan nås." },
      { t: "Θ(VE), som i den vanlige versjonen." },
      { t: "Θ(V), fordi det er én iterasjon per node." },
      { t: "Θ(E lg V), som for Dijkstra." }
    ]
  },
  {
    id: "e25d-11", origin: { kind: "adapted", detail: "Teksten er litt forkortet." }, lecture: 10, theme: 5, year: 2025, term: "15. desember 2025", oppg: 11,
    title: "Dijkstra med negative kanter", source: SRC_25D,
    text: [
      "Hvorfor gir ikke Dijkstra nødvendigvis riktig svar dersom grafen inneholder kanter med negativ vekt? Forklar kort.",
      "Her må forklaringen være mer presis enn at «valgene algoritmen gjør blir gale». Hvorfor blir de gale?"
    ],
    ownOptions: true,
    options: [
      { t: "Dijkstra antar at en node med lavest avstandsestimat ikke kan få lavere estimat senere, og en negativ kant kan bryte dette." },
      { t: "Dijkstra kan ikke håndtere noder med flere naboer." },
      { t: "Køen blir feil når kanter har negativ vekt, og det gjør at noder ikke blir besøkt." },
      { t: "Dijkstra blir alltid for treg med negative kanter." }
    ]
  },
  {
    id: "e20a-4", origin: { kind: "adapted", detail: "Teksten er forkortet, og spørsmålet om maksimal flyt er utelatt." }, lecture: 10, theme: 6, year: 2020, term: "august 2020", oppg: 4,
    title: "BFS på vektede grafer ved å dele kanter", source: SRC_20A,
    text: ["Lurvik vil finne korteste vei i en vektet, rettet graf med positive heltallsvekter. Han erstatter hver kant (u, v) med vekt k med en sti ⟨u, x₁, …, xₖ₋₁, v⟩ med k kanter, og kjører BFS. Hvilke fordeler og ulemper har metoden? Diskuter slektskap med algoritmer i pensum."],
    ownOptions: true,
    options: [
      { t: "Metoden er enkel, men kjøretiden kan bli eksponentiell i vektenes bitlengde, fordi hver kant erstattes av like mange kanter som tallverdien." },
      { t: "Metoden er raskere enn Dijkstra, fordi BFS alltid er lineær." },
      { t: "Metoden fungerer bare når alle kantvektene er like." },
      { t: "Metoden gir feil svar hvis grafen har sykler." }
    ]
  },

  // ---- Nye eksamenskort (kontrollert mot løsningsforslag) ----
  {
    id: "e16d-5", origin: { kind: "adapted", detail: "Et engelsk faguttrykk er utelatt. Løsningsforslaget godtar 0, ∞ og begge. Oppgaven var tenkt med v ≠ s, men det sto ikke. Kortet tar med alle tre." }, lecture: 10, theme: 1, year: 2016, term: "17. desember 2016", oppg: 5,
    title: "Verdien av v.d når v.π er NIL", source: SRC_16D,
    text: ["Etter at vi har utført en algoritme for å finne korteste vei fra én node s til alle andre i en graf, har vi v.π = NIL for en gitt node v. Hva er da verdien til v.d?"],
    note: "Løsningsforslaget godtar 0, ∞ og begge. Oppgaven var tenkt med v ≠ s, men det sto ikke. Kortet tar med alle tre.",
    ownOptions: true,
    options: [
      { t: "v.d = 0 hvis v = s, og v.d = ∞ hvis v ikke kan nås fra s." },
      { t: "v.d = −∞, fordi en negativ sykel gjør alle avstander −∞." },
      { t: "v.d = w(s, v), fordi v må være nabo med s." },
      { t: "v.d er alltid lik antall kanter fra s til v." }
    ]
  },
  {
    id: "e17d-1e", origin: { kind: "original" }, lecture: 10, theme: 4, year: 2017, term: "4. desember 2017", oppg: 1,
    title: "Hva grafen har når Bellman-Ford feiler", source: SRC_17D,
    text: ["Hva har grafen hvis Bellman-Ford feiler (dvs. returnerer false)?"],
    ownOptions: true,
    options: [
      { t: "Negative sykler som kan nås fra startnoden." },
      { t: "En sykel med positiv vekt." },
      { t: "Ingen korteste vei til noen node." },
      { t: "Bare negative kanter, og ingen sykler." }
    ]
  },
  {
    id: "e17d-1f", origin: { kind: "original" }, lecture: 10, theme: 6, year: 2017, term: "4. desember 2017", oppg: 1,
    title: "Hva v.π representerer", source: SRC_17D,
    text: ["Hva representerer attributten v.π i (for eksempel) Prim og Dijkstra?"],
    ownOptions: true,
    options: [
      { t: "Forgjengeren eller forelderen til v i treet." },
      { t: "Den totale vekten av treet." },
      { t: "Avstanden fra startnoden til v." },
      { t: "Den minste kantvekten ut fra v." }
    ]
  },
  {
    id: "e19n-1", origin: { kind: "original" }, lecture: 10, theme: 5, year: 2019, term: "november 2019", oppg: 1,
    title: "Utsagn om negative kanter i Dijkstra", source: SRC_19N,
    text: ["Vurder følgende utsagn om Dijkstra: Kantvektene kan være negative, i motsetning til i Bellman-Ford. Stemmer dette? Svar ja eller nei og forklar kort."],
    ownOptions: true,
    options: [
      { t: "Nei. Det er Bellman-Ford som tillater negative kantvekter." },
      { t: "Ja. Dijkstra tåler negative kanter, men ikke negative sykler." },
      { t: "Ja, men bare hvis grafen er en DAG." },
      { t: "Nei, begge algoritmene tåler negative kanter." }
    ]
  },
  {
    id: "e19n-6", origin: { kind: "original" }, lecture: 10, theme: 6, year: 2019, term: "november 2019", oppg: 6,
    title: "Algoritmer for korteste vei fra én til alle", source: SRC_19N,
    text: ["Hvilke algoritmer i pensum finner korteste veier fra én til alle (single-source shortest paths) i vektede, rettede grafer? Ikke inkluder algoritmer som finner korteste veier fra alle til alle."],
    multi: true,
    ownOptions: true,
    options: [
      { t: "Bellman-Ford" },
      { t: "Dijkstra" },
      { t: "DAG-Shortest-Paths" },
      { t: "BFS" },
      { t: "Floyd-Warshall" }
    ]
  },
  {
    id: "e22d-1", origin: { kind: "original" }, lecture: 10, theme: 5, year: 2022, term: "19. desember 2022", oppg: 1,
    title: "Kjøretiden til Dijkstra med binærhaug", source: SRC_22D,
    text: ["Hva er kjøretiden til Dijkstra med en binærhaug som prioritetskø? Oppgi svaret i O-notasjon. Du kan anta at |E| = Ω(V)."],
    note: "Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "O(E lg V)" },
      { t: "O(V lg V)" },
      { t: "O(V + E)" },
      { t: "O(E)" }
    ]
  },
  {
    id: "e23a-4", origin: { kind: "original" }, lecture: 10, theme: 5, year: 2023, term: "10. august 2023", oppg: 4,
    title: "Hvilken node Dijkstra velger", source: SRC_23A,
    text: ["Dijkstra velger en node i hver iterasjon. Hvilken?"],
    ownOptions: true,
    options: [
      { t: "Den med lavest avstandsestimat v.d blant de gjenværende nodene i Q." },
      { t: "Den noden som har flest naboer." },
      { t: "Den noden som er lengst fra startnoden." },
      { t: "Den noden som DFS oppdaget først." }
    ]
  },
  {
    id: "e21a-2", origin: { kind: "original" }, lecture: 10, theme: 6, year: 2021, term: "august 2021", oppg: 2,
    title: "Krav til Dijkstra, Bellman-Ford og DAG-Shortest-Paths", source: SRC_21A,
    text: ["Dijkstra, Bellman-Ford og Dag-Shortest-Paths brukes alle for å finne korteste veier fra én til alle, i rettede vektede grafer. Forklar kort hvilke krav hver av algoritmene stiller for at den skal kunne finne rett svar."],
    multi: true,
    ownOptions: true,
    options: [
      { t: "Dijkstra krever at kantvektene er ikke-negative." },
      { t: "Bellman-Ford krever at det ikke finnes negative sykler som kan nås fra startnoden." },
      { t: "DAG-Shortest-Paths krever at grafen er en DAG." },
      { t: "Dijkstra krever at grafen er en DAG." },
      { t: "Bellman-Ford krever at alle kantvektene er positive." }
    ]
  },
  {
    id: "e17a-7", origin: { kind: "original", detail: "Figuren er tegnet på nytt med samme noder, kanter og vekter. Løsningsforslaget godtar begge svarene nedenfor." }, lecture: 10, theme: 5, year: 2017, term: "9. august 2017", oppg: 7,
    title: "Dijkstra med negative kanter (figur 3)", source: SRC_17A, figure: <OppgDijkstra17 />,
    text: ["Din venn Smartnes vil finne korteste vei fra node 1 til node 4 i grafen i figur 3, og har bestemt seg for å bruke Dijkstra, med 1 som startnode. Oppgi avstandene han finner til nodene 2, 3 og 4, i rekkefølge."],
    note: "Oppgaven er nummer 7 i eksamenssettet. Figuren er gjenskapt med samme noder, kanter og vekter. Løsningsforslaget godtar begge svarene nedenfor. Svaralternativene er laget for kortet.",
    ownOptions: true, multi: true,
    options: [
      { t: "6, 3, 5 (verdiene når nodene tas ut av køen)" },
      { t: "6, 2, 1 (verdiene etter at algoritmen er ferdig)" },
      { t: "6, 3, 1" },
      { t: "2, 3, 5" }
    ]
  },
  {
    id: "e25d-16", origin: { kind: "adapted", detail: "Spørsmålet til slutt er formulert på nytt, og figuren er tegnet på nytt med samme noder, kanter og vekter." }, lecture: 10, theme: 4, year: 2025, term: "15. desember 2025", oppg: 16,
    title: "Første iterasjon av Bellman-Ford (figur 1)", source: SRC_25D, figure: <OppgBF25 />,
    text: ["Utfør den første av de |V| − 1 iterasjonene til Bellman-Ford på grafen i figur 1, under følgende betingelser: 1. Bruk node 1 som startnode. 2. Anta at 8 er brukt i stedet for ∞ under initialiseringen. 3. Der du kan velge mellom kanter, velg den med lavest vekt. Hva blir v.d for hver node v = 1, …, 5 etterpå?"],
    note: "Løsningsforslaget gir samme svar. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "0, 3, 5, 8, 8" },
      { t: "0, 3, 7, 8, 8" },
      { t: "0, 3, 5, 5, 8" },
      { t: "0, 2, 5, 8, 8" }
    ]
  },
  {
    id: "e26a-8", origin: { kind: "adapted", detail: "En presisering til slutt i oppgaven er utelatt. Svaret skal ha alle verdiene i rekkefølge, fra startverdien." }, lecture: 10, theme: 5, year: 2026, term: "3. august 2026", oppg: 8,
    title: "Verdiene til c.d under Dijkstra (figur 1)", source: SRC_26A, figure: <OppgDijkstra26 />,
    text: ["Om du utfører Dijkstra på grafen i figur 1, med startnode s, hvilke ulike verdier får c.d under utførelsen?"],
    note: "Løsningsforslaget gir samme svar. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "∞, 17, 7" },
      { t: "∞, 7" },
      { t: "∞, 8, 7" },
      { t: "0, 17, 7" }
    ]
  },
];

// ---- Øvingsoppgaver for øving 10 (løsningsforslag lf-10). Oppgave 1 er refleksjon og er ikke med. ----
export const OVING_KORT_FOR_F10 = [
  {
    id: "o10-2", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 2, year: 2026, term: "øving 10", support: false,
    title: "Hva korteste-vei-problemet fra én til alle går ut på", source: SRC_O10,
    text: ["Hva går korteste-vei-problemet (fra én til alle) ut på?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Finne stier med færrest mulig kanter." },
      { t: "Finne stier som minimerer summen av kantvektene." },
      { t: "Finne sykler som minimerer summen av kantvektene." },
      { t: "Finne sykler med færrest mulig kanter." }
    ]
  },
  {
    id: "o10-3", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 3, year: 2026, term: "øving 10", support: false,
    title: "Påstander om korteste vei fra én til alle", source: SRC_O10,
    text: ["Hvilke påstander er korrekte?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "Det finnes aldri mer enn én kortest vei mellom to noder." },
      { t: "Ved å snu alle kantene i en graf kan man finne korteste veier fra alle til én, gitt at man vet hvordan man finner korteste veier fra én til alle." },
      { t: "Et dybde-først-søk vil finne korteste vei til alle noder i en graf." },
      { t: "Selv om man har en kortest vei fra A til B og en kortest vei fra B til C, kan man ikke garantere at det finnes en kortest vei fra A til C som går via B." },
      { t: "Korteste-vei-problemet har ikke optimal delstruktur hvis vi har positive kantvekter." }
    ]
  },
  {
    id: "o10-4", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 4, year: 2026, term: "øving 10", support: false,
    title: "Hva som følger av at kortestevei A → C går via B", source: SRC_O10,
    text: ["Anta at du har funnet korteste vei mellom nodene A og C, og at den går gjennom node B. Hvilken påstand er korrekt?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Vi har også funnet korteste vei mellom A og B og mellom B og C." },
      { t: "Vi har også funnet korteste vei mellom A og B, men ikke mellom B og C." },
      { t: "Vi har også funnet korteste vei mellom B og C, men ikke mellom A og B." },
      { t: "Ingen av de andre påstandene er korrekte." }
    ]
  },
  {
    id: "o10-5", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 5, year: 2026, term: "øving 10", support: false,
    title: "Hvorfor vi ikke ser på korteste vei fra én til én", source: SRC_O10,
    text: ["Hvorfor ser vi ikke på korteste vei fra én til én i pensum?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Man har ikke algoritmer som i verste tilfelle løser dette problemet raskere enn korteste vei fra én til alle." },
      { t: "Det er aldri et relevant problem å løse." },
      { t: "Det er aldri raskere å løse dette enn å løse fra én til alle." }
    ]
  },
  {
    id: "o10-6", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 6, year: 2026, term: "øving 10", support: false,
    title: "Negative kanter, negative sykler og 0-vektede sykler", source: SRC_O10,
    text: ["Hvilke påstander er korrekte?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "Dijkstra finner alltid korteste vei med både negative kanter og negative sykler." },
      { t: "Det er umulig å detektere om en graf har negative sykler." },
      { t: "Vi kan fjerne 0-vektede sykler fra en sti for å lage en ny sti med samme vekt." },
      { t: "Bellman-Ford finner alltid korteste vei med negative kanter, men ikke negative sykler." },
      { t: "Dijkstra finner alltid korteste vei med negative kanter, men ikke negative sykler." }
    ]
  },
  {
    id: "o10-7", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 7, year: 2026, term: "øving 10", support: false,
    title: "Verdier etter RELAX", source: SRC_O10,
    text: ["Vi har u.d = 3, v.d = 7 og w(u, v) = 3. Hva blir u.d og v.d etter et kall til RELAX(u, v, w)?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "u.d = 3, v.d = 6" },
      { t: "u.d = 3, v.d = 7" },
      { t: "u.d = 6, v.d = 6" },
      { t: "u.d = 10, v.d = 6" }
    ]
  },
  {
    id: "o10-8", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 8, year: 2026, term: "øving 10", support: false,
    title: "Forgjenger etter RELAX", source: SRC_O10,
    text: ["Vi har u.d = 3, v.d = 7 og w(u, v) = 3. Hva blir u.π og v.π etter et kall til RELAX(u, v, w)?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Vi kan ikke vite hva u.π er gitt informasjonen i oppgaven, men v.π = u." },
      { t: "u.π = v og v.π = NIL." },
      { t: "u.π = NIL og v.π = u." },
      { t: "u.π = u og v.π = v." }
    ]
  },
  {
    id: "o10-9", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 9, year: 2026, term: "øving 10", support: false,
    title: "Mulige verdier for a.d", source: SRC_O10,
    text: ["Anta at du har kjørt en av algoritmene i pensum som løser korteste-vei-problemet fra én til alle for grafen G = (V, E), med startnode s og vekter w(u, v) ∈ ℝ. Hvilke av disse er mulige verdier for a.d for en a ∈ V?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "NIL" },
      { t: "−∞" },
      { t: "0" },
      { t: "−1" },
      { t: "∞" },
      { t: "Summen av w(u, v) over kantene i den korteste stien P mellom s og a" }
    ]
  },
  {
    id: "o10-10", origin: { kind: "exercise", detail: "Dette er den konseptuelle delen av kodeoppgaven. Koden skrives ikke her." }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 10, year: 2026, term: "øving 10", support: false,
    title: "Byggetid: den lengste stien i en DAG", source: SRC_O10,
    text: ["Oppgaven er å beregne hvor lang tid det tar å bygge et bygg, med oppgaver som har avhengigheter og ubegrenset arbeidskraft. Hvilken algoritme og hvilken verdi trenger du, og hva er kjøretiden?"],
    note: "Dette er den konseptuelle delen av kodeoppgaven. Koden skrives ikke her. Kjøretiden er Θ(V + E).",
    ownOptions: true,
    options: [
      { t: "Topologisk sortering av oppgavene, deretter lengste sti i DAG-en (kritisk sti). Kjøretid Θ(V + E)." },
      { t: "BFS fra den første oppgaven. Kjøretid Θ(V + E)." },
      { t: "Dijkstra fra den første oppgaven, med kortest vei som svar. Kjøretid O(E lg V)." },
      { t: "Bellman-Ford, fordi avhengighetene kan ha negative vekter. Kjøretid Θ(VE)." }
    ]
  },
  {
    id: "o10-11", origin: { kind: "exercise", detail: "Fasiten og utledningen i løsningsforslaget bruker Dijkstra med Fibonacci-haug. Resultatet gjelder sammenligningen av verste fall på grafer med |E| = o(V lg V)." }, lecture: 10, theme: 7, practice: true, multi: true, ovNo: "10", oppg: 11, year: 2026, term: "øving 10", support: false,
    title: "Dag-Shortest-Paths mot Dijkstra", source: SRC_O10,
    text: ["Dag-Shortest-Paths krever at grafen er rettet og asyklisk. Dijkstra krever ikke dette. Hva er likevel fordeler med å bruke Dag-Shortest-Paths? Anta at vi bruker Dijkstra med Fibonacci-haug."],
    note: "Fasiten og utledningen i løsningsforslaget bruker Dijkstra med Fibonacci-haug. Resultatet gjelder sammenligningen av verste fall på grafer med |E| = o(V lg V).",
    options: [
      { t: "Dag-Shortest-Paths har bedre asymptotisk tidskompleksitet enn Dijkstra i verste tilfelle uansett hva |E| er." },
      { t: "Dag-Shortest-Paths har bedre asymptotisk tidskompleksitet enn Dijkstra i verste tilfelle om |E| = o(V lg V)." },
      { t: "Dag-Shortest-Paths fungerer også med negative kantvekter, mens Dijkstra gjør ikke det." },
      { t: "Dag-Shortest-Paths fungerer ikke på rettede asykliske grafer, selv om de har positive kantvekter." }
    ]
  },
  {
    id: "o10-12", origin: { kind: "exercise" }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 12, year: 2026, term: "øving 10", support: false,
    title: "Operasjonen med amortisert O(1) i Fibonacci-haug", source: SRC_O10,
    text: ["Hvilken operasjon i en prioritetskø har amortisert kjøretid Θ(lg n) med en binærhaug, men amortisert O(1) med en Fibonacci-haug?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "DECREASE-KEY" },
      { t: "EXTRACT-MIN" },
      { t: "MINIMUM" }
    ]
  },
  {
    id: "o10-13", origin: { kind: "exercise", detail: "Oppgaven er en kodeoppgave. Kortet tar bare med valget av algoritme." }, lecture: 10, theme: 7, practice: true, multi: false, ovNo: "10", oppg: 13, year: 2026, term: "øving 10", support: false,
    title: "Minst energi: hvilken algoritme", source: SRC_O10,
    text: ["Du skal finne den måten å fremstille et stoff på som krever lavest netto energitilførsel. Reaksjonene kan være både endoterme (positive) og eksoterme (negative). Anta at det ikke finnes en negativ energisyklus som kan nås fra startstoffet. Hvilken algoritme i pensum passer?"],
    note: "Oppgaven er en kodeoppgave. Kortet tar bare med valget av algoritme. Løsningsforslaget bruker Bellman-Ford.",
    ownOptions: true,
    options: [
      { t: "Bellman-Ford, fordi kantvektene kan være negative." },
      { t: "Dijkstra, fordi den er raskere." },
      { t: "BFS, fordi den finner færrest reaksjoner." },
      { t: "DAG-Shortest-Paths, fordi reaksjonene ikke har sykler." }
    ]
  }
];
