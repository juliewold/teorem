// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_23A, SRC_24A, SRC_26A } from "./lec1-eksamenskort";
import { FigEksamen2023, FigEksamen2025 } from "../lectures/forelesning-12/lec12-oppgavefigurer";
import { SRC_22D, SRC_23D, SRC_25D } from "./eksamenKilder";

// Ekstra eksamenskort fra løsningsforslagene 2022 des., 2024 aug., 2025 des. og 2026 aug.
// Oppgavetekst og fasit er hentet fra Drive. Svaralternativene er laget for kortet (ikke fra eksamen).
// Oppgaver som krever en figur som ikke finnes i teksten, er utelatt.

export const EXAM_CARDS_PART_9 = [
  {
    id: "e22d-12", origin: { kind: "original" }, lecture: 12, theme: 3, year: 2022, term: "19. desember 2022", oppg: 12,
    title: "Heltallsteoremet", source: SRC_22D,
    text: ["Hva sier heltallsteoremet (the integrality theorem)? Forklar kort med egne ord."],
    ownOptions: true,
    options: [
      { t: "Med heltallskapasiteter finnes en maks-flyt der alle flytverdiene er heltall." },
      { t: "Med heltallskapasiteter er alle flytverdiene i enhver flyt heltall." },
      { t: "Maks-flyten er alltid mindre enn summen av kapasitetene." },
      { t: "Maks-flyten er alltid lik den minste kapasiteten i nettet." }
    ]
  },
  {
    id: "e22d-13", origin: { kind: "original" }, lecture: 12, theme: 2, year: 2022, term: "19. desember 2022", oppg: 13,
    title: "Restkapasitet", source: SRC_22D,
    text: [
      "Hva er restkapasitet (residual capacity) og hvordan regner man det ut? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "cf(u, v) = c(u, v) − f(u, v), og cf(v, u) = f(u, v)." },
      { t: "cf(u, v) = c(u, v) + f(u, v) for alle kanter." },
      { t: "cf(u, v) = f(u, v) for alle kanter." },
      { t: "cf(u, v) = c(u, v) for alle kanter, uavhengig av flyten." }
    ]
  },
  {
    id: "e25d-8", origin: { kind: "original" }, lecture: 12, theme: 2, year: 2025, term: "15. desember 2025", oppg: 8,
    title: "Restkapasitet: hva mangler i definisjonen?", source: SRC_25D,
    text: [
      "Dette er definisjonen av restkapasiteten (residual capacity) $c_f(u, v)$ i et flytnett (flow network) med flyt $f$:",
      "$c_f(u, v) = \\begin{cases} \\boxed{\\;?\\;} & \\text{if } (u, v) \\in E, \\\\ \\boxed{\\;?\\;} & \\text{if } (v, u) \\in E, \\\\ 0 & \\text{otherwise.} \\end{cases}$",
      "Hva er det som mangler? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "$c(u, v) - f(u, v)$ i det første tilfellet og $f(v, u)$ i det andre." },
      { t: "$c(u, v)$ i det første tilfellet og $c(v, u)$ i det andre." },
      { t: "$c(u, v) - f(u, v)$ i det første tilfellet og $c(v, u) - f(v, u)$ i det andre." },
      { t: "$f(u, v)$ i det første tilfellet og $c(v, u) - f(v, u)$ i det andre." }
    ]
  },
  {
    id: "e22d-17", origin: { kind: "original" }, lecture: 12, theme: 4, year: 2022, term: "19. desember 2022", oppg: 17,
    title: "Ford-Fulkerson med Dijkstra eller Transitive-Closure", source: SRC_22D,
    text: [
      "Din venn Gløgsund har laget to versjoner av Ford-Fulkerson-metoden der hun bruker henholdsvis Dijkstra og Transitive-Closure til å finne forøkende stier. Hvilke av disse to metodene vil garantert finne maks-flyt i polynomisk tid? Forklar kort.",
      "Anta at w(u, v) = 1 for alle kanter (u, v) i restnettet, og at Gløgsund vedlikeholder en Π-tabell med forgjengere i Transitive-Closure for å finne de faktiske stiene."
    ],
    ownOptions: true,
    options: [
      { t: "Dijkstra. Den finner korteste forøkende sti, så antall iterasjoner blir polynomisk, som i Edmonds-Karp." },
      { t: "Transitive-Closure, fordi den finner alle stier." },
      { t: "Begge, fordi restnettet alltid har polynomisk størrelse." },
      { t: "Ingen av dem, fordi Ford-Fulkerson alltid er eksponentiell." }
    ]
  },
  {
    id: "e22d-20", origin: { kind: "original" }, lecture: 12, theme: 5, year: 2022, term: "19. desember 2022", oppg: 20,
    title: "Kongens mur med minimalt snitt", source: SRC_22D,
    text: [
      "Et kongerike består av flere regioner. Kongen ønsker å bygge en mur som går rundt én eller flere av regionene, inkludert den som inneholder det kongelige slott. Byggekostnadene varierer med terrenget, og kongen har bedt deg om å finne den billigste løsningen. Hvordan vil du gå frem?",
      "Du kan anta at muren følger regiongrenser."
    ],
    ownOptions: true,
    options: [
      { t: "Lag en graf der hver region og utlandet er en node, og hver grense er en kant med kapasitet lik byggekostnaden. Finn minimalt snitt mellom slottet og utlandet med Edmonds-Karp." },
      { t: "Finn den billigste sykelen i regiongrafen, uten å bry seg om hvor slottet er." },
      { t: "Sorter grensene etter kostnad, og bygg muren med de billigste først." },
      { t: "Bruk Prim på regiongrafen." }
    ]
  },
  {
    id: "e26a-11", origin: { kind: "original" }, lecture: 12, theme: 3, year: 2026, term: "3. august 2026", oppg: 11,
    title: "Heltall i flyt og maks-flyt", source: SRC_26A,
    text: [
      "Gløgsund, Klokland og Flinckenhagen diskuterer flyt. De er enige om at i et flytnett (flow network) med heltallskapasiteter så vil den største mulige flytverdien være et heltall. Men:",
      "Gløgsund mener også at flyten i alle kantene da også må være heltall.",
      "Klokland mener at det stemmer for løsninger funnet med Ford-Fulkerson-metoden, men at det kan finnes andre optimale løsninger der noen av kantene ikke har heltallsflyt.",
      "Flinckenhagen mener også at det kan finnes optimale løsninger der noen kanter ikke har heltallsflyt, men hun mener også at Ford-Fulkerson-metoden også kan ende opp med noen av disse.",
      "Hvem av dem har rett? Gi en kort, intuitiv forklaring.",
      "Forklaringen trenger ikke være et bevis eller fullstendig argument."
    ],
    ownOptions: true,
    options: [
      { t: "Klokland har rett: Ford-Fulkerson gir heltallige kanter, men det kan finnes andre optimale løsninger der noen kanter ikke er heltallige." },
      { t: "Gløgsund har rett: alle kanter må ha heltallsflyt i enhver optimal løsning." },
      { t: "Flinckenhagen har rett: Ford-Fulkerson kan gi ikke-heltallige kanter." },
      { t: "Ingen av dem har rett." }
    ]
  },
  {
    id: "e26a-12", origin: { kind: "original" }, lecture: 13, theme: 3, year: 2026, term: "3. august 2026", oppg: 12,
    title: "NP-hard og NP-komplett", source: SRC_26A,
    text: ["Hva er forskjellen mellom NP-hardhet og NP-kompletthet? Forklar kort. Du kan anta at det her kun er snakk om beslutningsproblemer."],
    ownOptions: true,
    options: [
      { t: "NP-komplette problemer er også i NP. NP-harde problemer trenger ikke å være det." },
      { t: "NP-harde problemer er alltid i NP, men NP-komplette problemer er ikke det." },
      { t: "Det er ingen forskjell for beslutningsproblemer." },
      { t: "NP-komplette problemer kan løses i polynomisk tid, men NP-harde ikke." }
    ]
  },
  {
    id: "e24a-9", origin: { kind: "original" }, lecture: 13, theme: 1, year: 2024, term: "5. august 2024", oppg: 9,
    title: "Binær ryggsekk er ikke polynomisk", source: SRC_24A,
    text: ["Løsningen på det binære ryggsekkproblemet (0-1 knapsack) har kjøretid Θ(nW), der n er antall gjenstander og W er kapasiteten til ryggsekken. Er dette en polynomisk algoritme? Forklar kort."],
    ownOptions: true,
    options: [
      { t: "Nei: W kan være eksponentielt stor i forhold til antall bits i input." },
      { t: "Ja: n · W er polynomisk i n og W, så det er polynomisk." },
      { t: "Ja, fordi det er dynamisk programmering." },
      { t: "Nei, fordi n kan være stor." }
    ]
  }
];

// Forelesning 12: nye eksamenskort fra eksamen 5. august 2024 og 10. august 2023 (oppgavetekst og løsningsforslag fra Drive).
// Svaralternativene er laget for kortet (ikke hentet fra eksamen), derfor står note på hvert kort.
export const EXAM_CARDS_PART_10 = [
  {
    id: "e24a-12", origin: { kind: "original" }, lecture: 12, theme: 1, year: 2024, term: "5. august 2024", oppg: 12,
    title: "Antiparallelle kanter", source: SRC_24A,
    text: [
      "I pensumdefinisjonen av flytnett (flow networks) tillates ikke antiparallelle kanter, altså at vi har en kant både fra v1 til v2 og fra v2 til v1. Dersom vi likevel har slike kanter, hvordan kan vi håndtere det?"
    ],
    ownOptions: true,
    options: [
      { t: "Vi setter inn en ny node v′ på én av kantene: (v1, v′) og (v′, v2) får samme kapasitet som (v1, v2)." },
      { t: "Vi sletter begge kantene, fordi flytnettet ikke kan ha antiparallelle kanter." },
      { t: "Vi slår sammen de to kantene til én med kapasitet lik summen av de to kapasitetene." },
      { t: "Vi legger til en kant med kapasitet 0 mellom v1 og v2 for å gjøre grafen symmetrisk." }
    ]
  },
  {
    id: "e23a-14", origin: { kind: "original" }, lecture: 12, theme: 1, year: 2023, term: "10. august 2023", oppg: 14,
    title: "Hvor stor begrensning er antiparallelle kanter?", source: SRC_23A,
    text: ["Flytnett (flow networks) kan defineres på litt forskjellige vis, men i versjonen i pensum tillates ikke antiparallelle kanter (dvs., at man både har en kant fra u til v og en kant fra v til u). Hvor stor begrensning er dette? Forklar kort."],
    ownOptions: true,
    options: [
      { t: "Ingen egentlig begrensning: vi kan splitte én av kantene i hvert par med en ny node, og få et ekvivalent nettverk." },
      { t: "Stor begrensning: maks-flyten blir alltid mindre uten antiparallelle kanter." },
      { t: "Stor begrensning: restnettet kan ikke defineres uten antiparallelle kanter." },
      { t: "Begrensningen gjelder bare når kapasitetene er heltall." }
    ]
  },
  {
    id: "e23a-17", origin: { kind: "original" }, lecture: 12, theme: 6, year: 2023, term: "10. august 2023", oppg: 17,
    title: "Fordele ansatte på prosjekter som flyt", source: SRC_23A,
    text: ["Et byggefirma har flere store oppdrag og skal fordele sine ansatte på disse. Hvert prosjekt har et sett med roller (tømrer, elektriker, rørlegger, etc.) og et antall som trengs av hver av disse. Hver ansatt er kompetent til å fylle én eller flere slike roller, men kan maksimalt delta i ett prosjekt, og fyller da nøyaktig én rolle. For å holde reiseavstandene nede kan hver ansatt bare bli tilordnet et prosjekt innenfor en gitt avstand fra hjemstedet.", "Hvordan ville du ha funnet en gyldig fordeling?"],
    ownOptions: true,
    options: [
      { t: "Lag et flytnett: kilde til hver ansatt (kapasitet 1), ansatt til rolle i prosjekt der vedkommende kan delta (kapasitet 1), rolle til prosjekt (kapasitet lik antall som trengs), prosjekt til sluk (ubegrenset). Løs maks-flyt." },
      { t: "Sorter de ansatte etter avstand, og gi hver ansatt det nærmeste ledige prosjektet." },
      { t: "Bruk Bellman-Ford fra hver ansatt for å finne korteste vei til prosjektene." },
      { t: "Gjør en tilfeldig tildeling, og test alle kombinasjoner." }
    ]
  },
  {
    id: "e23d-6", origin: { kind: "adapted", detail: "Kilden og sluket er oppgitt i teksten, og eksempelet på svarformatet er tatt ut." }, lecture: 12, theme: 4, year: 2023, term: "12. desember 2023", oppg: 6,
    title: "Edmonds-Karp på et nett med gitt flyt", source: SRC_23D, figure: <FigEksamen2023 />,
    text: [
      "Hvilke forøkende stier vil Edmonds-Karp finne i flytnettet i figur 2?",
      "Det er altså meningen at du skal utføre Edmonds-Karp på flytnettet, men uten initialiseringen (u, v).f = 0. Oppgi stiene som sekvenser av noder. Skriv én sti per linje, i den rekkefølgen de finnes.",
      "Kilden er 4 og sluket er 6."
    ],
    note: "Figuren er gjenskapt med samme noder og tall som i oppgaven.",
    ownOptions: true,
    options: [
      { t: "4, 5, 3, 6 og deretter 4, 7, 8, 9, 6." },
      { t: "4, 5, 6 og deretter 4, 7, 8, 9, 6." },
      { t: "4, 1, 2, 3, 6 og deretter 4, 7, 8, 9, 6." },
      { t: "Bare 4, 7, 8, 9, 6, fordi den er den eneste som ikke bruker en baklengs kant." }
    ]
  },
  {
    id: "e25d-17", origin: { kind: "original" }, lecture: 12, theme: 4, year: 2025, term: "15. desember 2025", oppg: 17,
    title: "Én iterasjon av Edmonds-Karp", source: SRC_25D, figure: <FigEksamen2025 />,
    text: [
      "Figur 2 viser et flytnett (flow network) med flyt. Utfør én iterasjon av Edmonds-Karp på flytnettet for å finne en forøkende sti (augmenting path). Oppgi nodene i den resulterende stien, i rekkefølge. Forklar kort."
    ],
    note: "Figuren er gjenskapt med samme noder og tall som i oppgaven.",
    ownOptions: true,
    options: [
      { t: "s, 2, 5, t" },
      { t: "s, 1, 5, t" },
      { t: "s, 3, 7, t" },
      { t: "s, 2, 6, 3, 7, t" }
    ]
  }
];

