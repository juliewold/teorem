// Migrert fra TDT4120-artifacten (05-lec7-kort.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { SRC_23D, SRC_24A, SRC_24D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";

// Eksamens- og øvingskort for forelesning 7 (grådige algoritmer).
// Oppgavetekst og fasit er hentet fra eksamenssettene 2023 des., 2024 aug. og des., 2025 des., 2026 aug.
// (de øvrige settene gir ingen grådige oppgaver) og øving 7 med løsningsforslaget lf-07.
// Svaralternativene er laget av meg (ownOptions eller tilsvarende). Kjøretider som ikke står i fasiten, er merket som analyse.

export const SRC_O7 = { oppg: "Øving 7, INGInious (arkiv)", oppgUrl: "https://drive.google.com/file/d/1Kj6HfGppIc8jDov59sqYympJKU-yc9Cq/view", losn: "lf-07 (løsningsforslag til øving 7)" };
// Eksamenssett 2017 aug., 2018 aug., 2018 des. og 2020 nov. har ingen Drive-lenke i arkivet, så kilden peker til emnesiden.
const SRC_18A = { oppg: "2018.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.aug.tdt4120.losn.no.pdf" };
const SRC_20N = { oppg: "2020.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2020.nov.tdt4120.losn.no.pdf" };
const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.des.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_6 = [
  {
    id: "o7-4", lecture: 7, theme: 5, practice: true, multi: true, ovNo: "7", oppg: 4, year: 2026, term: "øving 7", support: false,
    title: "Hvilke problemer kan løses grådig?", source: SRC_O7,
    text: ["Hvilke av problemene under kan løses med en grådig algoritme?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Det kontinuerlige ryggsekkproblemet (fractional knapsack)", ok: true },
      { t: "Stavkutting (rod-cutting)", ok: false },
      { t: "Det binære ryggsekkproblemet (0-1 knapsack)", ok: false },
      { t: "Aktivitetsutvelgelse (activity selection)", ok: true },
      { t: "Lengste felles delsekvens (LCS)", ok: false }
    ],
    steps: [
      "Det kontinuerlige ryggsekkproblemet kan løses grådig: ta gjenstander etter kilopris, og bare en brøkdel av den siste.",
      "Aktivitetsutvelgelse kan løses grådig: ta alltid den som slutter tidligst og ikke overlapper de valgte.",
      "Stavkutting, 0-1-ryggsekk og LCS har ingen slik enkel regel. Der kan et stort valg blokkere den beste løsningen, og de løses med dynamisk programmering.",
      "Svaret er [[green:det kontinuerlige ryggsekkproblemet og aktivitetsutvelgelse]]."
    ],
    thinking: ["Hva skjer med 0-1-ryggsekken hvis den største gjenstanden tar opp hele sekken, sammenlignet med den kontinuerlige?"],
    traps: [
      { t: "0-1 knapsack", why: "Den ligner den kontinuerlige, men hele gjenstander gjør at den grådige regelen kan gi feil svar." }
    ],
    answer: "[[green:Det kontinuerlige ryggsekkproblemet og aktivitetsutvelgelse.]] Stavkutting, 0-1-ryggsekk og LCS krever dynamisk programmering."
  },
  {
    id: "o7-2", lecture: 7, theme: 1, practice: true, multi: true, ovNo: "7", oppg: 2, year: 2026, term: "øving 7", support: false,
    title: "Egenskaper for grådige algoritmer", source: SRC_O7,
    text: ["Hvilke egenskaper trenger vi for at et problem kan løses av en grådig algoritme?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Optimal delstruktur", ok: true },
      { t: "Kun én optimal løsning på problemet", ok: false },
      { t: "Grådighetsegenskapen (the greedy-choice property)", ok: true },
      { t: "Overlappende delinstanser", ok: false }
    ],
    steps: [
      "Grådighetsegenskapen: vi kan gjøre et lokalt optimalt valg uten å miste muligheten til en optimal løsning.",
      "Optimal delstruktur: den resterende instansen løses optimalt, og sammen med valget gir det en optimal løsning.",
      "Én optimal løsning er ikke nødvendig. I Huffman kan vi bytte om 0 og 1 og få en annen optimal løsning.",
      "Overlappende delinstanser trengs ikke. Vi løser aldri samme delinstans to ganger. Det er et kjennetegn på dynamisk programmering. Svaret er [[green:optimal delstruktur og grådighetsegenskapen]]."
    ],
    thinking: ["Hvilke av egenskapene må være sanne for at det trygge første valget skal føre til en optimal løsning?"],
    traps: [
      { t: "Overlappende delinstanser", why: "Det er et kjennetegn på dynamisk programmering. Grådige algoritmer trenger ikke å lagre delløsninger." }
    ],
    answer: "[[green:Optimal delstruktur og grådighetsegenskapen.]] Grådighet alene er ikke nok: det må også være optimal delstruktur."
  },
  {
    id: "e24d-12", lecture: 9, theme: 2, year: 2024, term: "9. desember 2024", oppg: 12,
    title: "Snittet i en minimal spenntre-algoritme", source: SRC_24D,
    text: [
      "Du bygger et minimalt spenntre gradvis, ved å legge til kanter i mengden A. Du vurderer å legge til den letteste kanten som krysser snittet (S, V − S).",
      "Hvilket krav stiller vi normalt til forholdet mellom nåværende A og dette snittet for at det skal være trygt å legge til denne kanten?"
    ],
    ownOptions: true,
    options: [
      { t: "Ingen av kantene i A krysser snittet.", ok: true },
      { t: "Alle kantene i A krysser snittet.", ok: false },
      { t: "Minst én kant i A krysser snittet, og den må være den letteste.", ok: false },
      { t: "Snittet må være det største mulige.", ok: false }
    ],
    steps: [
      "Vi vil legge til en lett kant (u, v) som krysser snittet. Den er trygg bare hvis den ikke bryter med det vi allerede har valgt.",
      "Hvis snittet respekterer A, altså ingen kant i A krysser det, er en lett kant over snittet trygg for A.",
      "Svaret er [[green:ingen av kantene i A krysser snittet]]. Da respekterer snittet A, og vi kan legge til den lette kanten."
    ],
    thinking: ["Hva skjer med kantene i A hvis en av dem krysser snittet?"],
    traps: [
      { t: "Alle kantene i A krysser snittet", why: "Da er A spredt over snittet, og det er ingen grunn til å tro at den nye kanten er trygg. Det er A som ikke skal krysse snittet." }
    ],
    answer: "[[green:Ingen av kantene i A krysser snittet.]] Da respekterer snittet A, og den letteste kanten over snittet er trygg."
  },
  {
    id: "e24a-2", lecture: 9, theme: 5, year: 2024, term: "5. august 2024", oppg: 2,
    title: "MST-Prim og MST-Kruskal på usammenhengende graf", source: SRC_24A,
    text: [
      "Anta at du kjører MST-Prim og MST-Kruskal på en usammenhengende graf. Hvilken av algoritmene vil konstruere et minimalt spenntre for hver av de sammenhengende komponentene i grafen, altså en usammenhengende løsning som dekker hele grafen? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "MST-Kruskal, fordi den alltid tar den billigste kanten som ikke danner en sykel, uansett hvor i grafen den er.", ok: true },
      { t: "MST-Prim, fordi den vokser fra én startnode til alle nodene.", ok: false },
      { t: "Begge gjør det like bra.", ok: false },
      { t: "Ingen av dem, siden grafen ikke er sammenhengende.", ok: false }
    ],
    steps: [
      "MST-Prim vokser ett tre fra én startnode. Den kan aldri hoppe over til en annen komponent, så den dekker bare startnodens komponent.",
      "MST-Kruskal sorterer alle kantene og tar den billigste som ikke danner en sykel. Den bryr seg ikke om hvilken komponent kanten ligger i.",
      "Resultatet er et minimalt spenntre per komponent, altså en skog som dekker hele grafen. Svaret er [[green:MST-Kruskal]]."
    ],
    thinking: ["Kan Prim nå en node som ligger i en annen komponent enn startnoden?"],
    traps: [
      { t: "MST-Prim", why: "Prim er knyttet til én startnode og et voksende tre. Det hjelper ikke når grafen har flere komponenter." }
    ],
    answer: "[[green:MST-Kruskal.]] Den finner et minimalt spenntre i hver komponent, mens Prim bare dekker startnodens komponent."
  },
  {
    id: "e23d-10", lecture: 9, theme: 5, year: 2023, term: "12. desember 2023", oppg: 10,
    title: "Stier som minimerer en sum uten overlapp", source: SRC_23D,
    text: [
      "Din venn Smartnes leter etter stier i en sammenhengende vektet urettet graf, fra en startnode s til alle andre. Han vil finne et sett med stier som minimerer summen der overlappende deler telles bare én gang. Hvordan kan han gjøre det? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Han finner et minimalt spenntre med MST-Prim eller MST-Kruskal.", ok: true },
      { t: "Han finner korteste sti fra s til hver node med Dijkstra.", ok: false },
      { t: "Han finner den lengste stien fra s, og summerer kantene.", ok: false },
      { t: "Han kjører Floyd-Warshall på grafen.", ok: false }
    ],
    steps: [
      "Vi vil minimere kantsummen i en delgraf som kobler s til alle nodene, der hver kant telles én gang.",
      "Stiene fra s til alle nodene danner tilsammen en sammenhengende delgraf som dekker alle nodene. Den inneholder et spenntre, og et minimalt spenntre har minst mulig vekt av alle slike.",
      "MST-Prim eller MST-Kruskal finner det. Korteste stier (Dijkstra) teller overlappende deler flere ganger, så de er ikke svaret. Svaret er [[green:minimalt spenntre med MST-Prim eller MST-Kruskal]]."
    ],
    thinking: ["Hvilken delgraf har alle nodene, og minst mulig kantsum?"],
    traps: [
      { t: "Dijkstra", why: "Korteste stier er ikke det samme som minst mulig total kant-sum, fordi overlappende deler telles flere ganger." }
    ],
    answer: "[[green:Minimalt spenntre med MST-Prim eller MST-Kruskal.]] Det er den delgrafen med minst total kantvekt som kobler alle nodene."
  },
  {
    id: "e23d-11", lecture: 7, theme: 3, year: 2023, term: "12. desember 2023", oppg: 11,
    title: "Konsertserie med én scene", source: SRC_23D,
    text: [
      "Klokland er ansvarlig for en konsertserie, men har bare én scene. Flere av konsertene kolliderer tidsmessig, og noen må avlyses. Hun vil avlyse så få som mulig. Hun har bare starttidspunktene, og en urettet graf der konsertene er noder og kollisjoner er kanter.",
      "Konstruer og beskriv en algoritme som løser problemet generelt."
    ],
    ownOptions: true,
    options: [
      { t: "Reduser til aktivitetsutvelgelse: finn intervallene ut fra starttidene og kollisjonene, sorter etter sluttid, og velg grådig de konsertene som ikke kolliderer.", ok: true },
      { t: "Prøv alle delmengder av konsertene og velg den største som ikke kolliderer.", ok: false },
      { t: "Fjern konserten med flest kollisjoner, og gjenta til ingen kolliderer.", ok: false },
      { t: "Fjern alle konserter som kolliderer med en annen.", ok: false }
    ],
    steps: [
      "Hun vil beholde så mange konserter som mulig uten kollisjoner. Det er det samme som å finne en største mengde av ikke-kolliderende konserter.",
      "Intervallene kan konstrueres: sorter etter starttid, og sett sluttiden til hver konsert slik at den akkurat rekker å kollidere med alle den har kant til.",
      "Da er dette aktivitetsutvelgelse. Grådig valg etter sluttid gir den optimale løsningen. Svaret er [[green:reduser til aktivitetsutvelgelse og velg grådig etter sluttid]]."
    ],
    thinking: ["Hvilken konsert bør vi velge først for å la mest være igjen?"],
    traps: [
      { t: "Fjern konserten med flest kollisjoner", why: "Det er en fristende grådig regel, men den gir ikke alltid færrest avlysninger. Den grådige regelen i aktivitetsutvelgelse er sluttidspunktet." }
    ],
    answer: "[[green:Reduser til aktivitetsutvelgelse og velg grådig etter sluttid.]] Det gir flest konserter uten kollisjon, og dermed færrest avlysninger."
  },
  {
    id: "o7-5", lecture: 7, theme: 3, practice: true, ovNo: "7", oppg: 5, year: 2026, term: "øving 7", support: false,
    title: "Aktivitetsutvelgelse med RECURSIVE-ACTIVITY-SELECTOR", source: SRC_O7,
    text: [
      "Du ønsker å velge ut så mange aktiviteter som mulig fra åtte aktiviteter uten at de overlapper. Starttidene er s = 2, 2, 5, 10, 8, 1, 4, 5, og sluttidene er f = 3, 4, 8, 12, 16, 5, 7, 11.",
      "Dersom du hadde brukt RECURSIVE-ACTIVITY-SELECTOR til å løse problemet, hvilken aktivitet ville vært nummer to i løsningsmengden A?"
    ],
    ownOptions: true,
    options: [
      { t: "a7", ok: true },
      { t: "a2", ok: false },
      { t: "a3", ok: false },
      { t: "a6", ok: false }
    ],
    steps: [
      "Sorter etter sluttid: a1, a2, a6, a7, a3, a8, a4, a5. Den første aktiviteten, a1, slutter kl. 3.",
      "Det første kallet velger a1. Så leter vi etter den første aktiviteten i tabellen som starter etter kl. 3.",
      "a2 og a6 starter før kl. 3. a7 starter kl. 4, og er den første som passer. Svaret er [[green:aktivitet 7]]. Algoritmen velger til slutt tre aktiviteter, så det er maksimalt."
    ],
    thinking: ["Hvilke aktiviteter starter etter at a1 er ferdig, og hvilken av dem står først i tabellen?"],
    traps: [
      { t: "a2", why: "a2 starter kl. 2, altså før a1 er ferdig kl. 3. Den overlapper." }
    ],
    answer: "[[green:Aktivitet 7.]] Første valg er a1, og den første aktiviteten som starter etter kl. 3 er a7."
  },
  {
    id: "e23d-4", lecture: 7, theme: 4, year: 2023, term: "12. desember 2023", oppg: 4,
    title: "Huffman-koden for e", source: SRC_23D,
    text: [
      "Du har oppgitt følgende frekvenser for alfabetet a, …, h: a:1 b:1 c:2 d:3 e:5 f:8 g:13 h:21.",
      "I en Huffman-kode for disse tegnene, hva er antall siffer for tegnet e? Her er vi ute etter antall binære siffer som trengs for å kode én e, ikke det totale antallet siffer i teksten."
    ],
    ownOptions: true,
    options: [
      { t: "2", ok: false },
      { t: "3", ok: false },
      { t: "4", ok: true },
      { t: "5", ok: false }
    ],
    steps: [
      "Huffman slår sammen de to minste: a og b gir 2. Så slås c (2) og det nye treet (2) sammen til 4.",
      "Så slås d (3) og treet 4 sammen til 7. Deretter slås e (5) og treet 7 sammen til 12.",
      "Videre blir 8 og 12 til 20, og 13 og 20 til 33. Til slutt blir 21 og 33 til 54. Treet har e på dybde 4, så koden for e har [[green:4 siffer]]."
    ],
    thinking: ["Hvor mange kanter er det fra roten ned til e?"],
    traps: [
      { t: "3", why: "Det er bare hvis e hadde blitt slått sammen med et tre som var like stort som d. Her er e lenger ned i treet." }
    ],
    answer: "[[green:4 siffer.]] Koden for e har lengde 4, fordi e ligger på dybde 4 i Huffman-treet."
  },
  {
    id: "o7-13", lecture: 7, theme: 4, practice: true, ovNo: "7", oppg: 13, year: 2026, term: "øving 7", support: false,
    title: "Huffman-koden for C", source: SRC_O7,
    text: ["Du har en tekstfil som kun bruker bokstavene A, B, C og D, med frekvenser A = 2, B = 2, C = 5 og D = 10. Hva blir koden for C når du bruker Huffman?"],
    ownOptions: true,
    options: [
      { t: "01", ok: true },
      { t: "100", ok: false },
      { t: "00", ok: false },
      { t: "10000", ok: false }
    ],
    steps: [
      "Første iterasjon slår sammen A og B til 4.",
      "Så slås 4 og C (5) sammen til 9. Da er C det høyre barnet i 9, med kode 1.",
      "Til slutt slås 9 og D (10) sammen til 19. 9 er venstre barn, med kode 0. Koden for C er [[green:0 1 = 01]]."
    ],
    thinking: ["Hvilke to trær slås sammen i andre iterasjon?"],
    traps: [
      { t: "00", why: "C ligger i treet 9, og ikke i treet 4. Derfor har den én bit mer." }
    ],
    answer: "[[green:01]]. C ligger i venstre barn av roten, og der er det høyre barnet med kode 1."
  },
  {
    id: "o7-14", lecture: 7, theme: 4, practice: true, ovNo: "7", oppg: 14, year: 2026, term: "øving 7", support: false,
    title: "Lengden på en Huffman-kodet fil", source: SRC_O7,
    text: ["Du har en tekstfil som bruker bokstavene A til F, med frekvenser A = 86, B = 253, C = 127, D = 53, E = 210 og F = 116. Hva blir lengden på den huffmankodede filen i bit?"],
    ownOptions: true,
    options: [
      { t: "2072", ok: true },
      { t: "972", ok: false },
      { t: "845", ok: false },
      { t: "1943", ok: false }
    ],
    steps: [
      "Køen starter med D = 53, A = 86, F = 116, C = 127, E = 210 og B = 253.",
      "Sammenslåingene blir D + A = 139, F + C = 243, 139 + E = 349, 243 + B = 496, og til slutt 349 + 496 = 845.",
      "B og E får kode med lengde 2. A, C, D og F får kode med lengde 3.",
      "Total lengde: $2 \\cdot (253 + 210) + 3 \\cdot (86 + 127 + 53 + 116) = 926 + 1146 = 2072$, altså [[green:2072 bit]]."
    ],
    thinking: ["Hvilke tegn ligger på dybde 2 i treet, og hvilke på dybde 3?"],
    traps: [
      { t: "972", why: "Det er bare for lav kodelengde. Summen må regnes med de faktiske kodelengdene, ikke en fast lengde for alle." }
    ],
    answer: "[[green:2072 bit.]] B og E har kode med 2 bit, og de andre har 3 bit."
  },
  {
    id: "e25d-11", lecture: 10, theme: 3, year: 2025, term: "15. desember 2025", oppg: 11,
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
      "Det er riktig bare hvis alle kantene er ikke-negative. Da kan ingen annen vei til noden bli kortere senere.",
      "Med en negativ kant kan en node u besøkt senere gi v et lavere estimat enn den v allerede har. Den valgte noden var derfor ikke riktig. Svaret er [[green:lavest estimat antas å være riktig, og en negativ kant kan senere gi lavere estimat]]."
    ],
    thinking: ["Hva må være sant om en node når den tas ut av køen?"],
    traps: [
      { t: "Køen blir feil", why: "Køen gjør akkurat det den skal. Feilen ligger i antagelsen om at den første utvelgelsen er endelig." }
    ],
    answer: "[[green:Dijkstra antar at en node med lavest estimat er ferdig. En negativ kant kan senere gi en lavere verdi.]]"
  },
  {
    id: "e26a-19", lecture: 7, theme: 0, later: "Gjennomgås etter forelesning 14", year: 2026, term: "3. august 2026", oppg: 19,
    title: "Antenner i en tunnel", source: SRC_26A,
    text: [
      "I en m meter lang tunnel finnes det n monteringspunkter, x1, x2, …, xn meter fra inngangen. Du skal velge ut k av disse der det skal monteres antenner. Den minste avstanden mellom to antenner skal være så stor som mulig.",
      "Beskriv en algoritme for problemet med kjøretid Θ(n lg m). Du kan anta at x1, …, xn er sortert, og at xi og m er positive heltall."
    ],
    ownOptions: true,
    options: [
      { t: "Binærsøk over d i intervallet 1…m. For hvert d: ta første punkt, og deretter det første punktet som er minst d lenger fremme. Sjekk om vi får minst k punkter.", ok: true },
      { t: "Dynamisk programmering med tabell A[i, j] over posisjoner og antall antenner.", ok: false },
      { t: "Prøv alle kombinasjoner av k punkter.", ok: false },
      { t: "Sorter avstandene mellom naboene, og velg de k minste.", ok: false }
    ],
    steps: [
      "Løs først det enklere problemet der «størst mulig» er erstattet med «minst d meter». For et gitt d sjekker vi om vi kan velge k punkter med avstand minst d.",
      "Den grådige testen: ta første punkt, og deretter det første punktet som er minst d lenger fremme. Å ta det første punktet er trygt, og det gir flest mulige punkter.",
      "Binærsøk over d i 1…m tar $\\lg m$ steg. Hvert steg kjører den grådige testen i $\\Theta(n)$, så totalt blir det $\\Theta(n \\lg m)$. Svaret er [[green:binærsøk over d, med grådig sjekk av om det finnes k punkter med avstand minst d]]."
    ],
    thinking: ["Hvorfor er det trygt å alltid velge det første punktet?"],
    traps: [
      { t: "Dynamisk programmering", why: "Det gir Θ(nk), som ikke er det oppgaven spør etter. Grådighet med binærsøk gir Θ(n lg m)." }
    ],
    answer: "[[green:Binærsøk over d, med grådig test for k punkter med avstand minst d.]] Hver test er $\\Theta(n)$, og det er $\\lg m$ tester."
  },
  {
    id: "e26a-9", lecture: 7, theme: 2, year: 2026, term: "3. august 2026", oppg: 9,
    title: "Kontinuerlig ryggsekk", source: SRC_26A,
    text: [
      "I en instans av det kontinuerlige ryggsekkproblemet (fractional knapsack) har du tre gjenstander med verdier v = ⟨32, 30, 45⟩ og vekter w = ⟨8, 12, 15⟩. Kapasiteten W er 20.",
      "Hva blir den optimale totalverdien? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "68", ok: true },
      { t: "62", ok: false },
      { t: "77", ok: false },
      { t: "45", ok: false }
    ],
    steps: [
      "Kiloprisene er $\\frac{32}{8} = 4$, $\\frac{30}{12} = 2{,}5$ og $\\frac{45}{15} = 3$.",
      "Vi tar først hele gjenstand 1: 8 kg og verdi 32. Igjen er 12 kg.",
      "Gjenstand 3 har neste høyeste kilopris, 3. Vi tar 12 av de 15 kg, altså $\\frac{12}{15} \\cdot 45 = 36$. Verdien blir $32 + 36 = 68$.",
      "Svaret er [[green:68]]. Med 0-1-ryggsekk ville vi fått 62, fordi vi ikke kan dele gjenstand 3."
    ],
    thinking: ["Hvorfor er det best å ta en brøkdel av gjenstand 3, og ikke gjenstand 2?"],
    traps: [
      { t: "62", why: "Det er den beste 0-1-løsningen, med gjenstand 1 og 2. Den kontinuerlige kan dele gjenstand 3." }
    ],
    answer: "[[green:68.]] Ta hele gjenstand 1, og 12/15 av gjenstand 3."
  },
  {
    id: "o7-9", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 9, year: 2026, term: "øving 7", support: false,
    title: "Vasking av hotellrom", source: SRC_O7,
    text: [
      "Hotellet vil vaske så mange rom som mulig mens gjestene er ute. Hver gjest er ute til en seneste sluttid, og hvert rom tar en viss tid å vaske. Én ansatt. Algoritmen er: sorter etter tidsfrist synkende, og sett hvert rom inn på det seneste ledige tidsintervallet før fristen.",
      "Vil denne algoritmen garantert finne optimal løsning?"
    ],
    ownOptions: true,
    options: [
      { t: "Nei", ok: true },
      { t: "Ja", ok: false },
      { t: "Ja, hvis alle rommene tar like lang tid å vaske.", ok: false }
    ],
    steps: [
      "Prøv med fire rom, gitt som (frist, lengde): rom 1 (8, 3), rom 2 (11, 8), rom 3 (7, 2) og rom 4 (4, 3).",
      "Algoritmen sorterer etter frist: rom 2, rom 1, rom 3, rom 4. Rom 2 settes inn sist mulig, og tar det meste av tiden. Rom 1 får plass tidlig, og resten blir ikke plass til.",
      "Algoritmen får derfor bare to rom. Men rom 4 (0–3), rom 3 (3–5) og rom 1 (5–8) passer alle, så tre rom er mulig. Svaret er [[green:nei]]."
    ],
    thinking: ["Hvilke rom kan algoritmen ikke få plass til, og hvorfor?"],
    traps: [
      { t: "Ja, hvis like lange", why: "Lengdene gjør ikke at valget av det siste rommet blir riktig. Det er rekkefølgen som er feil."}
    ],
    answer: "[[green:Nei.]] Med rom 4, 3 og 1 blir det tre rom, mens algoritmen bare finner to."
  },
  {
    id: "o7-3", lecture: 7, theme: 1, practice: true, ovNo: "7", oppg: 3, year: 2026, term: "øving 7", support: false,
    title: "Hva betyr grådighetsegenskapen?", source: SRC_O7,
    text: ["Hva vil det si at et problem har grådighetsegenskapen (the greedy-choice property)?"],
    ownOptions: true,
    options: [
      { t: "At vi kan sette sammen en globalt optimal løsning på problemet ved å gjøre lokalt optimale valg.", ok: false },
      { t: "At det finnes en optimal løsning der første valg er grådig.", ok: true },
      { t: "At det å velge det største/minste elementet alltid vil være optimalt.", ok: false },
      { t: "At problemet er et optimeringsproblem.", ok: false },
      { t: "At problemet er løselig uten å bruke dynamisk programmering.", ok: false }
    ],
    steps: [
      "Grådighetsegenskapen sier at det første grådige valget er trygt: det finnes en optimal løsning som tar det med.",
      "Det er lett å tro at den også sier at lokalt optimale valg gir en global løsning. Men det er konklusjonen vi får når vi også har optimal delstruktur. Grådighetsegenskapen alene gjelder bare det første valget.",
      "Svaret er [[green:at det finnes en optimal løsning der første valg er grådig]]."
    ],
    thinking: ["Gjelder setningen alle valgene, eller bare det første?"],
    traps: [
      { t: "Lokalt optimale valg gir global løsning", why: "Det er riktig bare sammen med optimal delstruktur. Grådighetsegenskapen gjelder bare det første valget." }
    ],
    answer: "[[green:At det finnes en optimal løsning der første valg er grådig.]] Grådighetsegenskapen gjelder bare det første valget."
  },
  {
    id: "o7-6", lecture: 7, theme: 3, practice: true, ovNo: "7", oppg: 6, year: 2026, term: "øving 7", support: false,
    title: "Hvor mange aktiviteter velges?", source: SRC_O7,
    text: ["Bruk tabellen fra forrige oppgave: aktivitet 1–8 med starttider 2, 2, 5, 10, 8, 1, 4, 5 og sluttider 3, 4, 8, 12, 16, 5, 7, 11. Hvor mange aktiviteter kan man maksimalt velge?"],
    ownOptions: true,
    options: [
      { t: "3", ok: true },
      { t: "4", ok: false },
      { t: "2", ok: false },
      { t: "1", ok: false }
    ],
    steps: [
      "Sorter etter sluttid: a1, a2, a6, a7, a3, a8, a4, a5. Første valg er a1, som slutter kl. 3.",
      "Den første aktiviteten etter kl. 3 er a7, som starter kl. 4 og slutter kl. 7. Den velges.",
      "Etter kl. 7 er a4 den første som starter, kl. 10. a4 slutter kl. 12, og ingen aktivitet starter etter det. Svaret er [[green:3 aktiviteter]]: a1, a7 og a4. Algoritmen er optimal, så det er maksimalt."
    ],
    thinking: ["Hvilken aktivitet er den første i tabellen som starter etter at den siste valgte er ferdig?"],
    traps: [
      { t: "4", why: "Etter a4 (slutt kl. 12) starter ingen aktivitet. Det blir altså tre, ikke fire." }
    ],
    answer: "[[green:3.]] Den grådige algoritmen velger a1, a7 og a4, og den er optimal."
  },
  {
    id: "o7-7", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 7, year: 2026, term: "øving 7", support: false,
    title: "Aktivitetsutvelgelse med verdi", source: SRC_O7,
    text: ["Et hotell leier ut en konferansehall. Hver aktivitet har en verdi, og målet er å maksimere summen av verdiene, ikke antall aktiviteter. Vil RECURSIVE-ACTIVITY-SELECTOR alltid finne en optimal løsning?"],
    ownOptions: true,
    options: [
      { t: "Ja", ok: false },
      { t: "Nei", ok: true }
    ],
    steps: [
      "Algoritmen velger etter sluttid, ikke etter verdi. Den tar den aktiviteten som slutter tidligst, uansett hva den er verdt.",
      "Et motseksempel: to aktiviteter med (start 1, slutt 4, verdi 3) og (start 2, slutt 5, verdi 5). De overlapper, så vi kan bare ta én.",
      "Algoritmen tar den første, som slutter tidligst, med verdi 3. Den andre gir verdi 5. Svaret er [[green:nei]]."
    ],
    thinking: ["Hva må algoritmen se på for å maksimere verdi, og ikke antall?"],
    traps: [
      { t: "Ja", why: "Sluttid er riktig når vi teller antall. Når aktivitetene har verdi, kan en tidlig slutt gi lavere total verdi." }
    ],
    answer: "[[green:Nei.]] Et motseksempel er to overlappende aktiviteter, der den som slutter tidligst har lavest verdi."
  },
  {
    id: "o7-15", lecture: 7, theme: 4, practice: true, multi: true, ovNo: "7", oppg: 15, year: 2026, term: "øving 7", support: false,
    title: "Hva er sant om Huffman?", source: SRC_O7,
    text: ["Hva er sant om Huffman-koding?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "To tegn som har samme frekvens vil alltid få like lang kode.", ok: false },
      { t: "Et huffmantre vil alltid ha høyde Θ(lg n), der n er antall tegn.", ok: false },
      { t: "Man er garantert at resultatet er en optimal prefiksfri kode.", ok: true },
      { t: "Hvis et tegn har strengt større frekvens enn de andre tegnene til sammen, vil dette tegnet få en kode med lengde 1.", ok: true },
      { t: "Et tegn vil aldri få en lengre kode enn et annet tegn med strengt lavere frekvens.", ok: true }
    ],
    steps: [
      "Huffman gir en optimal prefiksfri kode. Det er hele poenget med algoritmen.",
      "Et tegn med frekvens større enn summen av de andre, slås sammen sist, og blir et blad rett under roten. Kodelengden er 1.",
      "Et tegn med høyere frekvens får aldri lengre kode enn et tegn med strengt lavere frekvens.",
      "Likt frekvens gir ikke garantert lik lengde. Høyden kan også bli stor, opptil n − 1, og ikke Θ(lg n). Svaret er [[green:tre påstander]]."
    ],
    thinking: ["Hvilke påstander er egenskaper ved selve algoritmen, og hvilke er antagelser om høyden?"],
    traps: [
      { t: "Høyden er Θ(lg n)", why: "Treet kan bli skjevt. Med frekvenser som Fibonacci-tall blir høyden n − 1." }
    ],
    answer: "[[green:Riktig: optimal prefiksfri kode, tegn med frekvens større enn resten til sammen får lengde 1, og et tegn får aldri lengre kode enn et tegn med strengt lavere frekvens.]]"
  },
  {
    id: "e17a-5", lecture: 7, theme: 4, year: 2017, term: "9. august 2017", oppg: 5,
    title: "Huffman-kodeordet for b", source: SRC_17A,
    text: [
      "Du skal konstruere en Huffman-kode for tegnene a–d, med frekvenser: a 4, b 1, c 6, d 2. Hva blir kodeordet for b?",
      "Merk: venstre barn plukkes ut først, og kanten til venstre barn får verdien 0."
    ],
    ownOptions: true,
    options: [
      { t: "100", ok: true },
      { t: "011", ok: false },
      { t: "001", ok: false },
      { t: "101", ok: false }
    ],
    steps: [
      "Slå sammen de to minste: b (1) og d (2) gir treet med frekvens 3.",
      "Så slås treet 3 og a (4) sammen til 7. Til slutt slås c (6) og treet 7 sammen til roten, 13.",
      "Roten: venstre barn er c (0), høyre barn er treet 7 (1). I treet 7: venstre er treet 3 (0), høyre er a (1). I treet 3: venstre er b (0), høyre er d (1). Kodeordet for b er [[green:1, 0, 0]]."
    ],
    thinking: ["Hvilke to trær slås sammen først?"],
    traps: [
      { t: "011", why: "Da har du byttet om 0 og 1 på kantene. Oppgaven sier at venstre kant gir 0." }
    ],
    answer: "[[green:100.]] Veien fra roten: høyre (1), venstre (0), venstre (0)."
  },
  {
    id: "e18d-2", lecture: 7, theme: 4, year: 2018, term: "10. desember 2018", oppg: 2,
    title: "Minste og største kodelengde i Huffman", source: SRC_18D,
    text: ["I en Huffman-kode for et alfabet med n ≥ 1 tegn, hva er den minste og største lengden et kodeord for ett tegn kan ha?"],
    note: "Merknad: n = 1 er et særtilfelle. Da får ett tegn en tom kode, og oppgaven er upresis. Svaret under gir full uttelling i fasiten.",
    ownOptions: true,
    options: [
      { t: "1 og n − 1", ok: true },
      { t: "0 og n − 1", ok: false },
      { t: "1 og n", ok: false },
      { t: "1 og lg n", ok: false }
    ],
    steps: [
      "Hvert tegn er et blad, og kodeordet er stien fra roten ned til bladet.",
      "Hvert kodeord har minst ett bit når det er mer enn ett tegn. Minste lengde er altså 1.",
      "Største lengde er når treet blir en kjede. Da er det n − 1 kanter fra roten til det dypeste bladet. Svaret er [[green:1 og n − 1]]."
    ],
    thinking: ["Hvor dypt kan treet bli, når det har n blad?"],
    traps: [
      { t: "1 og lg n", why: "Det gjelder ikke i verste tilfelle. Et skjevt tre kan ha høyde n − 1." }
    ],
    answer: "[[green:1 og n − 1.]] For n > 1 har alle kodeord minst ett bit, og det lengste er n − 1 bit."
  },
  {
    id: "e24d-8", lecture: 7, theme: 4, year: 2024, term: "9. desember 2024", oppg: 8,
    title: "Hvilke trær er Huffman-trær?", source: SRC_24D,
    text: [
      "Du har frekvensene a = 8, b = 4, c = 2 og d = 4. Hvilke av trærne 1–5 i figur 1 er korrekte Huffman-trær for disse tegnene, med disse frekvensene?",
      "Figur 1 står på side 3 i eksamenssettet. Trærne er: (1) d på dybde 1, c på dybde 2, a og b på dybde 3. (2) fire tegn alle på dybde 2. (3) a på dybde 1, b på dybde 2, c og d på dybde 3. (4) a på dybde 1, d på dybde 2, b og c på dybde 3. (5) d på dybde 1, a på dybde 2, b og c på dybde 3."
    ],
    note: "Svar som en liste av tall, for eksempel 1, 2, 3, 4, 5. Det er minst ett korrekt tre.",
    ownOptions: true,
    options: [
      { t: "1, 2", ok: false },
      { t: "3, 4", ok: true },
      { t: "3", ok: false },
      { t: "1, 3, 5", ok: false }
    ],
    steps: [
      "Huffman slår alltid sammen de to laveste frekvensene først. Her er det c (2) og en av b eller d (4), og den siste slås sammen med a.",
      "Tre 1 har a dypt (dybde 3), og a har høyest frekvens, så den skal stå grunt. Tre 2 er fast lengde, og det er ikke Huffman. Tre 5 har d grunt og a dypere, og det er også feil.",
      "Trær 3 og 4 har a på dybde 1, og de to sjeldneste nederst. Svaret er [[green:3, 4]]."
    ],
    thinking: ["Hvilket tegn skal stå grunnest i et Huffman-tre, og hvilke to skal stå lengst ned?"],
    traps: [
      { t: "Tre 5", why: "Her står d (frekvens 4) grunnere enn a (frekvens 8). Det bryter med at høyest frekvens skal stå grunnest." }
    ],
    answer: "[[green:3, 4.]] Begge har a på dybde 1, og de to sjeldneste lengst nede."
  },
  {
    id: "e18a-4", lecture: 7, theme: 1, year: 2018, term: "15. august 2018", oppg: 4,
    title: "Grådighetsegenskapen er ikke nok", source: SRC_18A,
    text: ["Om vi viser at grådighetsegenskapen (the greedy-choice property) holder, har vi likevel ikke vist at grådighet er korrekt. Forklar."],
    ownOptions: true,
    options: [
      { t: "Feil: grådighetsegenskapen alene viser at grådighet er korrekt.", ok: false },
      { t: "Riktig: vi må også vise optimal delstruktur, og bruke induksjon for å kunne velge grådig videre.", ok: true },
      { t: "Feil: optimal delstruktur er ikke nødvendig for en grådig algoritme.", ok: false },
      { t: "Riktig: grådighetsegenskapen gjelder for alle valg, ikke bare det første.", ok: false }
    ],
    steps: [
      "Grådighetsegenskapen viser at vi kan gjøre ett grådig valg uten å miste muligheten til en optimal løsning.",
      "Men den sier ikke at vi kan fortsette å velge grådig. For det trenger vi optimal delstruktur.",
      "Vi må vise at etter det grådige valget sitter vi igjen med et problem av samme form, og bruke induksjon på dette. Svaret er [[green:optimal delstruktur, med induksjon]]."
    ],
    thinking: ["Gjelder grådighetsegenskapen bare det første valget, eller alle?"],
    traps: [
      { t: "Feil: grådighetsegenskapen alene viser korrekthet", why: "Den viser bare at det første valget er trygt. Korrekthet krever også at resten løses grådig." }
    ],
    answer: "[[green:Vi må også vise optimal delstruktur og bruke induksjon.]] Grådighetsegenskapen alene viser bare det første valget."
  },
  {
    id: "e20n-1", lecture: 7, theme: 4, year: 2020, term: "november 2020", oppg: 1,
    title: "Forklar Huffman med egne ord", source: SRC_20N,
    text: ["Forklar Huffmans algoritme med egne ord. Det holder med en beskrivelse av hvilket problem den løser og hvilke trinn den utfører. Du trenger ikke forklare hvorfor den gir korrekt svar eller diskutere kjøretid."],
    note: "Fritekst-oppgave. Kortet viser de elementene fasiten godtar, og stegene for en full forklaring.",
    ownOptions: true,
    multi: true,
    options: [
      { t: "Symboler vektes med frekvens, og det lages én node per symbol.", ok: true },
      { t: "De to billigste nodene slås sammen gjentatte ganger, med vektsummen i roten.", ok: true },
      { t: "Kantene til venstre og høyre barn merkes med 0 og 1.", ok: true },
      { t: "Algoritmen bruker dynamisk programmering med en tabell over delproblemer.", ok: false },
      { t: "Alle koder får samme lengde.", ok: false }
    ],
    steps: [
      "Problemet: å kode tekst som binærstrenger med variabel lengde, slik at den forventede lengden er minst mulig.",
      "Trinn 1: lag én node per symbol, vektet med frekvensen til symbolet.",
      "Trinn 2: slå gjentatte ganger sammen de to billigste nodene. Den nye noden har vektsummen, og settes tilbake blant nodene.",
      "Trinn 3: når det bare er én node igjen, er den roten. Merk kantene til venstre og høyre barn med 0 og 1. Kodeordet for et symbol er bitene fra roten ned til bladet.",
      "Det er grådig, fordi vi alltid velger de to billigste nodene og aldri ser tilbake. Godt besvart også forklarer dekoding, eller at treet gir minimal forventet tegnlengde."
    ],
    thinking: ["Hvilke to noder velges i hvert trinn, og hvorfor?"],
    traps: [
      { t: "Dynamisk programmering", why: "Huffman er grådig. Den tar ett valg om gangen og lager ikke en tabell over delproblemer." }
    ],
    answer: "[[green:Symboler vektes med frekvens. De to billigste slås sammen gjentatte ganger, og kantene merkes 0 og 1.]]"
  },
];

