// Migrert fra TDT4120-artifacten (07-lec8-14-eksamenskort.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { SRC_24A, SRC_25D, SRC_26A } from "./lec1-eksamenskort";

// Eksamenskort for forelesning 8 (grafer) og 14 (NP-komplette problemer).
// Oppgavetekst og fasit er hentet fra løsningsforslagene i Drive: 2024 aug., 2025 des., 2026 aug.
// Svaralternativene er laget for kortet (ikke hentet fra eksamen), derfor står note på hvert kort.

export const EXAM_CARDS_PART_8 = [
  {
    id: "e24a-7", lecture: 8, theme: 3, year: 2024, term: "5. august 2024", oppg: 7,
    title: "Korteste veier fra alle noder til én node", source: SRC_24A,
    text: ["Du har en rettet, uvektet graf G = (V, E), og skal finne korteste veier fra alle noder i V til én gitt node t. Hvordan vil du gå frem?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Snu retningen på alle kantene i G, og kjør BFS fra t.", ok: true },
      { t: "Kjør BFS fra hver node til t, og velg den korteste veien.", ok: false },
      { t: "Kjør Dijkstra fra t med vekt 1 på hver kant.", ok: false },
      { t: "Kjør DFS fra t, og bruk tidsstemplene til å finne veiene.", ok: false }
    ],
    steps: [
      "Vi vil ha avstanden fra hver node til t. Det er det samme som avstanden fra t i grafen der alle kantene er snudd.",
      "Snu alle kantene, og kjør BFS fra t. BFS gir korteste vei uten vekter, så d[v] er avstanden fra v til t i den opprinnelige grafen.",
      "Kjøretiden er [[green:O(V + E)]] med nabolister."
    ],
    thinking: ["Hvilken retning har kantene når vi starter fra t?"],
    traps: [
      { t: "BFS fra hver node", why: "Det gir riktig svar, men koster O(V(V + E)). Snu kantene og kjør BFS én gang." },
      { t: "Dijkstra fra t", why: "Dijkstra fra t gir avstand fra t til andre noder, ikke fra andre noder til t." }
    ],
    answer: "[[green:Snu alle kantene og kjør BFS fra t.]] Da får vi korteste veier fra alle noder til t i O(V + E)."
  },
  {
    id: "e26a-1", lecture: 8, theme: 3, year: 2026, term: "3. august 2026", oppg: 1,
    title: "Kjøretiden til BFS", source: SRC_26A,
    text: ["Hva er kjøretiden til BFS? Oppgi svaret i O-notasjon. Anta at grafen er representert med nabolister."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "$O(V + E)$", ok: true },
      { t: "$O(V^2)$", ok: false },
      { t: "$O(E \\lg V)$", ok: false },
      { t: "$O(V \\lg V)$", ok: false }
    ],
    steps: [
      "BFS besøker hver node én gang, og sjekker hver kant én gang fra hver ende.",
      "Med nabolister er summen av gradene $\\Theta(E)$, så totalt blir det [[green:$O(V + E)$]]."
    ],
    thinking: ["Hvor mange ganger blir hver node og hver kant behandlet?"],
    traps: [
      { t: "$O(V^2)$", why: "Det gjelder for nabomatrise, der vi må sjekke hele raden for hver node. Med nabolister er det $O(V + E)$." }
    ],
    answer: "[[green:$O(V + E)$]] med nabolister."
  },
  {
    id: "e25d-6", lecture: 8, theme: 2, year: 2025, term: "15. desember 2025", oppg: 6,
    title: "Forgjengerfeltet i traverseringer", source: SRC_25D,
    text: ["Felles for disse algoritmene er at hver node v har et felt av typen v.x (med et annet navn), som representerer en del av løsningen: DFS-Visit, BFS, Dag-Shortest-Paths, Dijkstra, Bellman-Ford og Prim.", "Hvilket felt er det snakk om, og hva representerer det? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen. Dijkstra, Bellman-Ford, Dag-Shortest-Paths og Prim kommer i forelesning 9 og 10. For nå er det nok å kjenne BFS og DFS.",
    ownOptions: true,
    options: [
      { t: "v.π, forgjengeren til v i treet som konstrueres.", ok: true },
      { t: "v.d, det nåværende avstandsestimatet til v.", ok: false },
      { t: "v.color, hvit, grå eller svart.", ok: false },
      { t: "v.key, den letteste kanten sett så langt.", ok: false }
    ],
    steps: [
      "Feltet er forgjengeren, [[green:v.π]]. Det peker fra v til den noden som v ble besøkt eller oppdaget fra.",
      "I BFS og DFS blir π et traverseringstre. I Dijkstra og Bellman-Ford blir det et korteste-vei-tre. I Prim blir det et minimalt spenntre.",
      "Det er altså samme felt i alle algoritmene, men treet betyr ulike ting."
    ],
    thinking: ["Hva representerer treet som bygges, i hver av algoritmene?"],
    traps: [
      { t: "v.d", why: "d er avstandsestimatet. Det er viktig for korteste veier, men det er ikke forgjengeren." },
      { t: "v.key", why: "key brukes i Prim, men ikke i BFS, DFS eller Dijkstra. Feltet som er felles for alle, er π." }
    ],
    answer: "[[green:v.π]]: forgjengeren til v i treet som algoritmen bygger."
  },
  {
    id: "e25d-10", lecture: 8, theme: 7, year: 2025, term: "15. desember 2025", oppg: 10,
    title: "Sterke komponenter når en kant legges til", source: SRC_25D,
    text: ["Hvordan kan antall sterke komponenter (strongly connected components) i en rettet graf endres hvis man legger til en ny kant? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Det kan gå fra n ned til 1, men også ned med mindre, eller være uendret.", ok: true },
      { t: "Det øker alltid med 1.", ok: false },
      { t: "Det minsker alltid med 1.", ok: false },
      { t: "Det endrer seg aldri, fordi komponentene bare avhenger av nodene.", ok: false }
    ],
    steps: [
      "En ny kant kan gjøre at to komponenter kan nå hverandre begge veier, slik at de slås sammen.",
      "Er grafen en rettet sti 1 → 2 → … → n, har den n komponenter. Legger vi til kanten n → 1, blir alt én sykel og dermed én komponent.",
      "Men hvis den nye kanten ikke lager en ny vei tilbake, endres ingenting. Antallet kan altså gå fra [[green:n ned til 1]], eller stå uendret."
    ],
    thinking: ["Hva må den nye kanten gjøre for at to komponenter skal slås sammen?"],
    traps: [
      { t: "Øker med 1", why: "En kant kan aldri gjøre at komponenter deles, så antallet kan ikke øke." },
      { t: "Endres aldri", why: "Det gjelder ikke når den nye kanten lukker en sykel mellom flere komponenter." }
    ],
    answer: "[[green:Antallet kan gå fra n ned til 1, men også falle mindre, eller være uendret.]] Det avhenger av om den nye kanten lukker en sykel."
  },
  {
    id: "e25d-20", lecture: 8, theme: 4, year: 2025, term: "15. desember 2025", oppg: 20,
    title: "Grafhomomorfi til K3,3", source: SRC_25D,
    text: ["For to grafer G og H er en grafhomomorfi f: G → H en funksjon fra G.V til H.V som bevarer naboskap: hvis (u, v) er en kant i G, så er (f(u), f(v)) en kant i H. Det er NP-komplett generelt å avgøre om en homomorfi finnes.", "Anta at H alltid er K3,3. Input er nå bare G, og vi skal avgjøre om det finnes en homomorfi f: G → K3,3. Enten vis at denne begrensede versjonen fortsatt er NP-komplett, eller vis hvordan problemet kan løses i polynomisk tid. Kan du trekke generelle konklusjoner? Forklar."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Problemet er polynomisk: en homomorfi finnes hvis og bare hvis G er bipartitt, og det kan sjekkes med traversering.", ok: true },
      { t: "Problemet er NP-komplett, fordi det er en variant av 3-farging.", ok: false },
      { t: "Problemet er NP-komplett, fordi K3,3 har seks noder.", ok: false },
      { t: "Problemet er polynomisk, fordi G alltid kan avbildes på K3,3.", ok: false }
    ],
    steps: [
      "Hvis f finnes, kan vi slå sammen alle nodene på den ene siden av K3,3 til én node, og alle på den andre siden til én. Vi får en homomorfi til K2, som er to noder med en kant.",
      "Dermed finnes f hvis og bare hvis G har en homomorfi til K2.",
      "Bygg f ved å traversere G, og gi hver node verdi 1 eller 2 ut fra verdiene til naboene. Mislykkes det, har G en odde sykel, og da finnes ingen homomorfi.",
      "Dette virker fordi K3,3 er bipartitt. Generelt: hvis H er bipartitt, kan vi i lineær tid avgjøre om G → H finnes, ved å sjekke om G er bipartitt. [[green:Problemet er altså polynomisk.]]"
    ],
    thinking: ["Hvilke verdier kan naboene til en node ha, hvis f skal være en homomorfi til K2?"],
    traps: [
      { t: "NP-komplett", why: "Det er NP-komplett for en generell H, men ikke når H er fast og bipartitt." },
      { t: "Alltid mulig", why: "En homomorfi finnes ikke alltid. Hvis G har en odde sykel, finnes ingen." }
    ],
    answer: "[[green:Polynomisk. Sjekk om G er tofargbar ved traversering, i lineær tid.]] Det fungerer fordi K3,3 er bipartitt."
  },
  {
    id: "e26a-17", lecture: 8, theme: 6, year: 2026, term: "3. august 2026", oppg: 17,
    title: "Topologiske sorteringer og hamiltonsti", source: SRC_26A,
    text: ["Lurvik har tegnet en rettet, asyklisk graf (DAG). Han påstår (a) at den har minst to ulike topologiske sorteringer, og (b) at den inneholder en rettet hamiltonsti, altså en sti som besøker hver node nøyaktig én gang. Tror du han har rett? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Nei. En hamiltonsti gir en entydig topologisk sortering, så (a) og (b) kan ikke begge være sanne.", ok: true },
      { t: "Ja. En DAG med en hamiltonsti har alltid minst to topologiske sorteringer.", ok: false },
      { t: "Ja. Begge påstandene gjelder for alle DAG-er.", ok: false },
      { t: "Nei. En DAG kan ikke ha noen topologisk sortering.", ok: false }
    ],
    steps: [
      "En hamiltonsti er en rettet sti gjennom alle nodene. Den gir en fullstendig rekkefølge, der hver node kommer før den neste.",
      "Da kan det bare finnes én topologisk sortering: den som følger stien. Alle kanter peker fremover i den rekkefølgen.",
      "Derfor kan (a) og (b) ikke være sanne samtidig. [[green:Nei, Lurvik tar feil.]]"
    ],
    thinking: ["Hvor mange topologiske sorteringer finnes, hvis det finnes en hamiltonsti?"],
    traps: [
      { t: "Ja", why: "Det må være omvendt: hamiltonstien gjør rekkefølgen entydig, så to forskjellige sorteringer er ikke mulig." }
    ],
    answer: "[[green:Nei.]] Hamiltonstien gir en fullstendig ordning, og da finnes det bare én topologisk sortering."
  },
  {
    id: "e24a-8", lecture: 14, theme: 5, year: 2024, term: "5. august 2024", oppg: 8,
    title: "Lengste enkle vei", source: SRC_24A,
    text: ["Du ønsker å finne lengste enkle vei fra node s til node t i en vektet graf. Hvordan kan du gjøre det? Er det tilfeller der metoden ikke vil fungere? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Gang alle vektene med −1 og kjør Bellman-Ford. Metoden feiler hvis en vei fra s til t kan gå gjennom en positiv sykel.", ok: true },
      { t: "Kjør Dijkstra med vektene som de er. Det virker alltid.", ok: false },
      { t: "Kjør BFS fra s, siden den finner lengste vei.", ok: false },
      { t: "Lengste enkle vei finnes i polynomisk tid med Floyd-Warshall.", ok: false }
    ],
    steps: [
      "Vi snur fortegnet på vektene. Da blir lengste enkle vei til korteste enkle vei.",
      "Korteste vei kan vi finne med Bellman-Ford, så lenge det ikke finnes negative sykler.",
      "Hvis en positiv sykel kan brukes på en vei fra s til t, blir den en negativ sykel i den nye grafen. Da feiler metoden.",
      "Problemet er NP-hardt. Hvis P = NP, kan det likevel løses i polynomisk tid."
    ],
    thinking: ["Hva skjer med en positiv sykel når vi snur fortegnet på vektene?"],
    traps: [
      { t: "Dijkstra", why: "Dijkstra krever ikke-negative vekter, og etter at vi har snudd fortegnet, er vektene negative." },
      { t: "Floyd-Warshall", why: "Floyd-Warshall finner korteste veier, og lengste enkle vei er NP-hardt. Den løser ikke problemet." }
    ],
    answer: "[[green:Gang alle vektene med −1 og kjør Bellman-Ford. Det feiler hvis en positiv sykel kan brukes på en vei fra s til t.]]"
  },
  {
    id: "e24a-11", lecture: 14, theme: 2, year: 2024, term: "5. august 2024", oppg: 11,
    title: "Hva er et nodedekke?", source: SRC_24A,
    text: ["Hva er et nodedekke (vertex cover)?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "En delmengde av nodene der minst ett av endepunktene til hver kant er med i delmengden.", ok: true },
      { t: "En delmengde der alle nodene er med, og ingen kanter går mellom dem.", ok: false },
      { t: "En mengde kanter som dekker alle nodene, med én kant per node.", ok: false },
      { t: "En sykel som besøker alle nodene.", ok: false }
    ],
    steps: [
      "Et nodedekke er en delmengde V′ av nodene.",
      "For hver kant (u, v) må minst én av u og v være med i V′.",
      "VERTEX-COVER spør om det finnes et nodedekke med høyst k noder. Problemet er NP-komplett."
    ],
    thinking: ["Hva må være sant om hver kant, hvis en delmengde skal være et nodedekke?"],
    traps: [
      { t: "Uavhengig mengde", why: "Der ingen kanter går mellom nodene, er det en uavhengig mengde. Det er ikke et nodedekke." },
      { t: "Sykel", why: "En sykel som besøker alle nodene er en hamiltonsykel. Det er et annet problem." }
    ],
    answer: "[[green:En delmengde av nodene der hver kant har minst ett endepunkt i delmengden.]]"
  },
  {
    id: "e26a-20", lecture: 14, theme: 6, year: 2026, term: "3. august 2026", oppg: 20,
    title: "Spenntre med få løvnoder", source: SRC_26A,
    text: ["Du får oppgitt en sammenhengende, urettet graf G, og vil finne et spenntre for G med så få løvnoder som mulig. Forklar enten hvordan dette kan gjøres effektivt, eller hvorfor det trolig ikke kan gjøres effektivt."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Trolig ikke effektivt. Det er NP-hardt, siden en hamiltonsti kan reduseres fra HAM-CYCLE ved å duplisere en node.", ok: true },
      { t: "Effektivt med MST-Kruskal, med vekt 1 på alle kanter.", ok: false },
      { t: "Effektivt med BFS fra en vilkårlig node.", ok: false },
      { t: "Effektivt med DFS, siden DFS alltid gir et spenntre med færrest løvnoder.", ok: false }
    ],
    steps: [
      "Et spenntre med to løvnoder er en sti som besøker alle nodene. Hvis en slik sti finnes, er den et spenntre med færrest løvnoder.",
      "Å avgjøre om det finnes en hamiltonsti er NP-hardt.",
      "Reduksjon fra HAM-CYCLE: dupliser én node i grafen. Grafen har da en hamiltonsti hvis og bare hvis den opprinnelige grafen har en hamiltonsykel.",
      "Derfor er det [[green:trolig ikke mulig å løse effektivt]], med mindre P = NP."
    ],
    thinking: ["Hva må en sti gjennom alle nodene være, hvis et spenntre bare har to løvnoder?"],
    traps: [
      { t: "MST-Kruskal", why: "Kruskal finner et minimalt spenntre, med vektene, men ikke et spenntre med færrest løvnoder." },
      { t: "DFS", why: "DFS gir et traverseringstre, men ikke et tre med færrest mulig løvnoder." }
    ],
    answer: "[[green:Trolig ikke effektivt.]] Problemet er NP-hardt, siden en hamiltonsti kan reduseres fra HAM-CYCLE ved å duplisere en node."
  }
];

