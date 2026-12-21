// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_23D, SRC_24A, SRC_24D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { OvWellFig, OvCoinFig } from "../forelesning-07/lec7-ovingfigurer";

// Eksamens- og øvingskort for forelesning 7 (grådige algoritmer).
// Oppgavetekst og fasit er hentet fra eksamenssettene 2023 des., 2024 aug. og des., 2025 des., 2026 aug.
// (de øvrige settene gir ingen grådige oppgaver) og øving 7 med løsningsforslaget lf-07.
// Svaralternativene er utarbeidet av Teorem (ownOptions eller tilsvarende). Kjøretider som ikke står i fasiten, er merket som analyse.

export const SRC_O7 = { oppg: "Øving 7, INGInious (arkiv)", oppgUrl: "https://drive.google.com/file/d/1Kj6HfGppIc8jDov59sqYympJKU-yc9Cq/view", losn: "lf-07 (løsningsforslag til øving 7)" };
// Eksamenssett 2017 aug., 2018 aug., 2018 des. og 2020 nov. har ingen Drive-lenke i arkivet, så kilden peker til emnesiden.
const SRC_18A = { oppg: "2018.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.aug.tdt4120.losn.no.pdf" };
const SRC_20N = { oppg: "2020.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2020.nov.tdt4120.losn.no.pdf" };
const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_19A7 = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.des.tdt4120.losn.no.pdf" };
const SRC_22A7 = { oppg: "2022.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2022.aug.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_6 = [
  {
    id: "o7-4", lecture: 7, theme: 5, practice: true, multi: true, ovNo: "7", oppg: 4, year: 2026, term: "øving 7", support: false,
    title: "Hvilke problemer kan løses grådig?", source: SRC_O7,
    text: ["Hvilke av problemene under kan løses med en grådig algoritme?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Det kontinuerlige ryggsekkproblemet (fractional knapsack)" },
      { t: "Stavkutting (rod-cutting)" },
      { t: "Det binære ryggsekkproblemet (0-1 knapsack)" },
      { t: "Aktivitetsutvelgelse (activity selection)" },
      { t: "Lengste felles delsekvens (LCS)" }
    ]
  },
  {
    id: "o7-2", lecture: 7, theme: 5, practice: true, multi: true, ovNo: "7", oppg: 2, year: 2026, term: "øving 7", support: false,
    title: "Egenskaper for grådige algoritmer", source: SRC_O7,
    text: ["Hvilke egenskaper trenger vi for at et problem kan løses av en grådig algoritme?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Optimal delstruktur" },
      { t: "Kun én optimal løsning på problemet" },
      { t: "Grådighetsegenskapen (the greedy-choice property)" },
      { t: "Overlappende delinstanser" }
    ]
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
      { t: "Reduser til aktivitetsutvelgelse: finn intervallene ut fra starttidene og kollisjonene, sorter etter sluttid, og velg grådig de konsertene som ikke kolliderer." },
      { t: "Prøv alle delmengder av konsertene og velg den største som ikke kolliderer." },
      { t: "Fjern konserten med flest kollisjoner, og gjenta til ingen kolliderer." },
      { t: "Fjern alle konserter som kolliderer med en annen." }
    ]
  },
  {
    id: "e19a-9", lecture: 7, theme: 3, year: 2019, term: "august 2019", oppg: 9,
    title: "Videokanaler med aldersintervaller", source: SRC_19A7,
    text: [
      "Du skal velge ut videokanaler til forsiden på et videonettsted. Hver kanal har en estimert målgruppe, oppgitt som et aldersintervall (f.eks. fra 10 til 25 år). Du skal velge ut flest mulig kanaler, men får ikke velge noen som har overlappende målgrupper.",
      "Hvordan vil du gå frem? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Sorter etter høyeste alder, og velg kanalene fra starten én og én, og hopp over dem der målgruppene overlapper." },
      { t: "Velg den kanalen med minste aldersintervall først, og gjenta for de som ikke overlapper." },
      { t: "Prøv alle delmengder av kanalene og velg den største uten overlapp." },
      { t: "Velg den kanalen som har størst aldersintervall, og fjern alle som overlapper med den. Gjenta." }
    ]
  },
  {
    id: "o7-5", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 5, year: 2026, term: "øving 7", support: false,
    title: "Aktivitetsutvelgelse med RECURSIVE-ACTIVITY-SELECTOR", source: SRC_O7,
    text: [
      "Du ønsker å velge ut så mange aktiviteter som mulig fra åtte aktiviteter uten at de overlapper. Starttidene er s = 2, 2, 5, 10, 8, 1, 4, 5, og sluttidene er f = 3, 4, 8, 12, 16, 5, 7, 11.",
      "Dersom du hadde brukt RECURSIVE-ACTIVITY-SELECTOR til å løse problemet, hvilken aktivitet ville vært nummer to i løsningsmengden A?"
    ],
    ownOptions: true,
    options: [
      { t: "a7" },
      { t: "a2" },
      { t: "a3" },
      { t: "a6" }
    ]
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
      { t: "2" },
      { t: "3" },
      { t: "4" },
      { t: "5" }
    ]
  },
  {
    id: "o7-13", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 13, year: 2026, term: "øving 7", support: false,
    title: "Huffman-koden for C", source: SRC_O7,
    text: ["Du har en tekstfil som kun bruker bokstavene A, B, C og D, med frekvenser A = 2, B = 2, C = 5 og D = 10. Hva blir koden for C når du bruker Huffman?"],
    ownOptions: true,
    options: [
      { t: "01" },
      { t: "100" },
      { t: "00" },
      { t: "10000" }
    ]
  },
  {
    id: "o7-14", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 14, year: 2026, term: "øving 7", support: false,
    title: "Lengden på en Huffman-kodet fil", source: SRC_O7,
    text: ["Du har en tekstfil som bruker bokstavene A til F, med frekvenser A = 86, B = 253, C = 127, D = 53, E = 210 og F = 116. Hva blir lengden på den huffmankodede filen i bit?"],
    ownOptions: true,
    options: [
      { t: "2072" },
      { t: "972" },
      { t: "845" },
      { t: "1943" }
    ]
  },
  {
    id: "e26a-19", lecture: 7, theme: 1, year: 2026, term: "3. august 2026", oppg: 19,
    title: "Antenner i en tunnel", source: SRC_26A,
    text: [
      "I en m meter lang tunnel finnes det n monteringspunkter, x1, x2, …, xn meter fra inngangen. Du skal velge ut k av disse der det skal monteres antenner. Den minste avstanden mellom to antenner skal være så stor som mulig.",
      "Beskriv en algoritme for problemet med kjøretid Θ(n lg m). Du kan anta at x1, …, xn er sortert, og at xi og m er positive heltall."
    ],
    ownOptions: true,
    options: [
      { t: "Binærsøk over d i intervallet 1…m. For hvert d: ta første punkt, og deretter det første punktet som er minst d lenger fremme. Sjekk om vi får minst k punkter." },
      { t: "Dynamisk programmering med tabell A[i, j] over posisjoner og antall antenner." },
      { t: "Prøv alle kombinasjoner av k punkter." },
      { t: "Sorter avstandene mellom naboene, og velg de k minste." }
    ]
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
      { t: "68" },
      { t: "62" },
      { t: "77" },
      { t: "45" }
    ]
  },
  {
    id: "o7-9", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 9, year: 2026, term: "øving 7", support: false,
    title: "Vasking av hotellrom", source: SRC_O7,
    text: [
      "Hotellet vil vaske så mange rom som mulig mens gjestene er ute. Hver gjest er ute til en seneste sluttid, og hvert rom tar en viss tid å vaske. Én ansatt. Hver aktivitet har en tidsfrist (seneste sluttid) og en varighet. Algoritmen er: sorter etter tidsfrist synkende, og sett hvert rom inn på det seneste ledige tidsintervallet før fristen.",
      "Vil denne algoritmen garantert finne optimal løsning?"
    ],
    ownOptions: true,
    options: [
      { t: "Nei" },
      { t: "Ja" },
      { t: "Ja, hvis alle rommene tar like lang tid å vaske." }
    ]
  },
  {
    id: "o7-3", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 3, year: 2026, term: "øving 7", support: false,
    title: "Hva betyr grådighetsegenskapen?", source: SRC_O7,
    text: ["Hva vil det si at et problem har grådighetsegenskapen (the greedy-choice property)?"],
    ownOptions: true,
    options: [
      { t: "At vi kan sette sammen en globalt optimal løsning på problemet ved å gjøre lokalt optimale valg." },
      { t: "At det finnes en optimal løsning der første valg er grådig." },
      { t: "At det å velge det største/minste elementet alltid vil være optimalt." },
      { t: "At problemet er et optimeringsproblem." },
      { t: "At problemet er løselig uten å bruke dynamisk programmering." }
    ]
  },
  {
    id: "o7-6", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 6, year: 2026, term: "øving 7", support: false,
    title: "Hvor mange aktiviteter velges?", source: SRC_O7,
    text: ["Bruk tabellen fra forrige oppgave: aktivitet 1–8 med starttider 2, 2, 5, 10, 8, 1, 4, 5 og sluttider 3, 4, 8, 12, 16, 5, 7, 11. Hvor mange aktiviteter kan man maksimalt velge?"],
    ownOptions: true,
    options: [
      { t: "3" },
      { t: "4" },
      { t: "2" },
      { t: "1" }
    ]
  },
  {
    id: "o7-7", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 7, year: 2026, term: "øving 7", support: false,
    title: "Aktivitetsutvelgelse med verdi", source: SRC_O7,
    text: ["Et hotell leier ut en konferansehall. Hver aktivitet har en verdi, og målet er å maksimere summen av verdiene, ikke antall aktiviteter. Vil RECURSIVE-ACTIVITY-SELECTOR alltid finne en optimal løsning på dette problemet, uten at algoritmen endres?"],
    ownOptions: true,
    options: [
      { t: "Ja" },
      { t: "Nei" }
    ]
  },
  {
    id: "o7-15", lecture: 7, theme: 5, practice: true, multi: true, ovNo: "7", oppg: 15, year: 2026, term: "øving 7", support: false,
    title: "Hva er sant om Huffman?", source: SRC_O7,
    text: ["Hva er sant om Huffman-koding?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "To tegn som har samme frekvens vil alltid få like lang kode." },
      { t: "Et huffmantre vil alltid ha høyde Θ(lg n), der n er antall tegn." },
      { t: "Man er garantert at resultatet er en optimal prefiksfri kode." },
      { t: "Hvis et tegn har strengt større frekvens enn de andre tegnene til sammen, vil dette tegnet få en kode med lengde 1." },
      { t: "Et tegn vil aldri få en lengre kode enn et annet tegn med strengt lavere frekvens." }
    ]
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
      { t: "100" },
      { t: "011" },
      { t: "001" },
      { t: "101" }
    ]
  },
  {
    id: "e18d-2", lecture: 7, theme: 4, year: 2018, term: "10. desember 2018", oppg: 2,
    title: "Minste og største kodelengde i Huffman", source: SRC_18D,
    text: ["I en Huffman-kode for et alfabet med n ≥ 1 tegn, hva er den minste og største lengden et kodeord for ett tegn kan ha?"],
    note: "Merknad: n = 1 er et særtilfelle. Da får ett tegn en tom kode, og oppgaven er upresis. Svaret under gir full uttelling i fasiten.",
    ownOptions: true,
    options: [
      { t: "1 og n − 1" },
      { t: "0 og n − 1" },
      { t: "1 og n" },
      { t: "1 og lg n" }
    ]
  },
  {
    id: "e24d-8", lecture: 7, theme: 4, year: 2024, term: "9. desember 2024", oppg: 8,
    title: "Hvilke trær er Huffman-trær?", source: SRC_24D,
    text: [
      "Du har frekvensene a = 8, b = 4, c = 2 og d = 4. Hvilke av trærne 1–5 i figur 1 er korrekte Huffman-trær for disse tegnene, med disse frekvensene?",
      "Venstre og høyre barn kan bytte plass ved hver sammenslåing. Trærne er: (1) d på dybde 1, c på dybde 2, a og b på dybde 3. (2) fire tegn alle på dybde 2. (3) a på dybde 1, b på dybde 2, c og d på dybde 3. (4) a på dybde 1, d på dybde 2, b og c på dybde 3. (5) d på dybde 1, a på dybde 2, b og c på dybde 3."
    ],
    note: "Svar som en liste av tall, for eksempel 1, 2, 3, 4, 5. Det er minst ett korrekt tre.",
    ownOptions: true,
    options: [
      { t: "1, 2" },
      { t: "3, 4" },
      { t: "3" },
      { t: "1, 3, 5" }
    ]
  },
  {
    id: "e18a-4", lecture: 7, theme: 1, year: 2018, term: "15. august 2018", oppg: 4,
    title: "Grådighetsegenskapen er ikke nok", source: SRC_18A,
    text: ["Om vi viser at grådighetsegenskapen (the greedy-choice property) holder, har vi likevel ikke vist at grådighet er korrekt. Forklar."],
    ownOptions: true,
    options: [
      { t: "Feil: grådighetsegenskapen alene viser at grådighet er korrekt." },
      { t: "Riktig: vi må også vise optimal delstruktur, og bruke induksjon for å kunne velge grådig videre." },
      { t: "Feil: optimal delstruktur er ikke nødvendig for en grådig algoritme." },
      { t: "Riktig: grådighetsegenskapen gjelder for alle valg, ikke bare det første." }
    ]
  },
  {
    id: "e20n-1", lecture: 7, theme: 4, year: 2020, term: "november 2020", oppg: 1,
    title: "Forklar Huffman med egne ord", source: SRC_20N,
    text: ["Forklar Huffmans algoritme med egne ord. Det holder med en beskrivelse av hvilket problem den løser og hvilke trinn den utfører. Du trenger ikke forklare hvorfor den gir korrekt svar eller diskutere kjøretid."],
    note: "Fritekst-oppgave. Kortet viser de elementene fasiten godtar, og stegene for en full forklaring.",
    ownOptions: true,
    multi: true,
    options: [
      { t: "Symboler vektes med frekvens, og det lages én node per symbol." },
      { t: "De to billigste nodene slås sammen gjentatte ganger, med vektsummen i roten." },
      { t: "Kantene til venstre og høyre barn merkes med 0 og 1." },
      { t: "Algoritmen bruker dynamisk programmering med en tabell over delproblemer." },
      { t: "Alle koder får samme lengde." }
    ]
  },
  {
    id: "o7-8", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 8, year: 2026, term: "øving 7", support: false,
    title: "Alternativ aktivitetsutvelgelse: bevis eller motseksempel", source: SRC_O7,
    text: ["Hotellet fra oppgave 7 vil maksimere verdien av de valgte aktivitetene. Bevis at algoritmen alltid finner en optimal løsning, eller finn et eksempel der den ikke gjør det."],
    note: "Oppgaven rettes ikke automatisk. Kortet viser hva et godt svar gjør.",
    ownOptions: true,
    options: [
      { t: "Finn et motseksempel: ett eksempel der regelen feiler er nok, fordi påstanden gjelder alle instanser." },
      { t: "Bevis at algoritmen alltid gir høyest verdi, ved å se på første aktivitet." },
      { t: "Sjekk at algoritmen fungerer for antall aktiviteter, og anta at verdiene er like." },
      { t: "Bruk induksjon over antall aktiviteter, og se bort fra verdiene." }
    ]
  },
  {
    id: "o7-10", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 10, year: 2026, term: "øving 7", support: false,
    title: "Rom med tidsfrist: bevis eller motseksempel", source: SRC_O7,
    text: ["Algoritmen i oppgave 9 sorterer rommene synkende etter tidsfrist, og setter hvert rom inn på det seneste ledige tidsintervallet før fristen. Bevis at den gir en optimal løsning, eller kom med et eksempel der den ikke gjør det."],
    note: "Oppgaven rettes ikke automatisk. Kortet viser motseksemplet fra oppgave 9 og hvorfor et bevis ikke kan holde.",
    ownOptions: true,
    options: [
      { t: "Motseksempel: rom (frist 8, lengde 3), (11, 8), (7, 2) og (4, 3). Algoritmen får 2 rom, men 3 er mulig." },
      { t: "Beviset holder, fordi det seneste ledige intervallet alltid er det beste." },
      { t: "Det holder å sortere etter lengde, da er algoritmen optimal." },
      { t: "Algoritmen er optimal, fordi den setter inn de lengste rommene først." }
    ]
  },
  {
    id: "o7-11", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 11, year: 2026, term: "øving 7", support: false,
    title: "Kode en tekst med en gitt Huffman-tabell", source: SRC_O7,
    text: [
      "Du skal implementere encode(data, encoding). Her er data en tekststreng, og encoding er en ordbok med tegn som nøkler og binære strenger som verdier. Funksjonen returnerer den kodede strengen.",
      "Eksempel: data = \"nabn\" og encoding = {\"n\": \"1\", \"a\": \"00\", \"b\": \"01\"} gir \"100011\"."
    ],
    code: ["def encode(data, encoding):", "    return \"\".join(encoding[i] for i in data)"],
    note: "Kodeoppgave i øvingen. Kortet viser ideen, ikke innleveringen.",
    ownOptions: true,
    options: [
      { t: "Gå gjennom data tegn for tegn, slå opp koden i encoding, og sett kodene sammen i rekkefølge." },
      { t: "Bygg et Huffman-tre fra data, og returner treet." },
      { t: "Returner koden til det første tegnet i data." },
      { t: "Tell antall tegn i data, og returner tallet som streng." }
    ]
  },
  {
    id: "o7-12", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 12, year: 2026, term: "øving 7", support: false,
    title: "Hent kodene ut av et Huffman-tre", source: SRC_O7,
    text: [
      "Du får roten i et Huffman-tre. Hver node har left_child og right_child. Bare løvnodene har tegnet i character. Skriv encoding(node), som returnerer en ordbok med tegn som nøkler og kodestrenger som verdier. Kanten til venstre barn er 0, og kanten til høyre barn er 1.",
      "Eksempel: et tre som gir {\"n\": \"00\", \"b\": \"01\", \"a\": \"1\"}."
    ],
    code: [
      "def encoding(node, code=\"\"):",
      "    if node.left_child is None:",
      "        return {node.character: code}",
      "    result = encoding(node.left_child, code + \"0\")",
      "    result.update(encoding(node.right_child, code + \"1\"))",
      "    return result"
    ],
    note: "Kodeoppgave i øvingen. Kortet viser ideen, ikke innleveringen.",
    ownOptions: true,
    options: [
      { t: "Gå rekursivt ned treet. Legg til 0 for venstre barn og 1 for høyre. Når vi treffer et blad, lagres tegnet med koden så langt." },
      { t: "Gå bare til høyre barn, og legg til 0 hver gang." },
      { t: "Hent tegnene fra rotnoden, og gi dem koden 0 eller 1 etter alfabetisk rekkefølge." },
      { t: "Sorter bladene etter frekvens, og bruk posisjonen i listen som kode." }
    ]
  },
  {
    id: "o7-16", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 16, year: 2026, term: "øving 7", support: false,
    title: "Beslutningstre med sannsynligheter", source: SRC_O7,
    text: ["Du skal bygge et beslutningstre der hver beslutning har en sannsynlighet, og forventet antall spørsmål skal være minst mulig. Eksempel: decisions = [(\"a\", 0.5), (\"b\", 0.25), (\"c\", 0.25)]. Et optimalt tre gir {\"a\": \"0\", \"b\": \"10\", \"c\": \"11\"}."],
    note: "Oppgaven er en variant av Huffman. Den rettes ikke automatisk.",
    ownOptions: true,
    options: [
      { t: "Bruk Huffman: slå sammen de to minst sannsynlige gjentatte ganger, og merk kantene 0 og 1." },
      { t: "Del beslutningene i to like store grupper i hver runde." },
      { t: "Sorter etter navn, og lag en kjede der hver beslutning er barn av den forrige." },
      { t: "Gi alle beslutninger samme antall spørsmål, slik at treet blir balansert." }
    ]
  },
  {
    id: "o7-17", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 17, year: 2026, term: "øving 7", support: false,
    title: "Myntveksling med mynter 1–100", source: SRC_O7,
    text: ["Du har mynter med verdiene 1, 2, 5, 10, 20, 50 og 100. Du skal betale et beløp med færrest mulig mynter. En grådig algoritme velger stadig den høyeste mynten som ikke er større enn det som gjenstår.", "Vil den alltid finne en optimal løsning?"],
    ownOptions: true,
    options: [
      { t: "Ja" },
      { t: "Nei" }
    ]
  },
  {
    id: "o7-18", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 18, year: 2026, term: "øving 7", support: false,
    title: "Myntveksling med mynter 1, 15, 30, 45, 50, 60, 100", source: SRC_O7,
    text: ["Samme grådige algoritme som i oppgave 17, men myntverdiene er 1, 15, 30, 45, 50, 60 og 100. Vil den fortsatt alltid finne optimal løsning?"],
    figure: <OvCoinFig />,
    ownOptions: true,
    options: [
      { t: "Nei" },
      { t: "Ja" }
    ]
  },
  {
    id: "o7-20", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 20, year: 2026, term: "øving 7", support: false,
    title: "Brønner langs en vei", source: SRC_O7,
    text: ["Langs en hovedvei ligger landsbyer på avstander x1, …, xn fra starten. Brønner skal plasseres langs veien, og hver landsby skal ha en brønn høyst r unna. Finn en grådig algoritme som bruker færrest mulig brønner, og plasserer dem. Kjøretiden bør være o(n²)."],
    figure: <OvWellFig />,
    ownOptions: true,
    options: [
      { t: "Sorter landsbyene. Sett en brønn r lenger enn første landsby som ikke er dekket, og hopp over dekkede landsbyer. Gjenta." },
      { t: "Sett en brønn ved hver landsby, og slå sammen brønner som er nær hverandre." },
      { t: "Prøv alle plasseringer av brønnene, og velg den med færrest." },
      { t: "Del veien i like lange deler, og sett en brønn midt i hver del." }
    ]
  },
  {
    id: "o7-21", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 21, year: 2026, term: "øving 7", support: false,
    title: "Minste avstand med k brønner", source: SRC_O7,
    text: ["Du skal løse det samme problemet som i oppgave 20, men har bare ressurser til å bygge k brønner. Finn den minste avstanden d slik at alle landsbyer har en brønn innen d. Du kan anta at landsbyene har heltallig avstand fra starten av veien, og at veien har lengde ℓ."],
    ownOptions: true,
    options: [
      { t: "Binærsøk over d. For hvert d kjører vi den grådige algoritmen fra oppgave 20, og sjekker om vi trenger høyst k brønner." },
      { t: "Sett brønnene jevnt fordelt over veien, med avstand 2d mellom dem." },
      { t: "Velg d lik gjennomsnittet av avstandene mellom naboene." },
      { t: "Sorter avstandene mellom naboene, og bruk den største som d." }
    ]
  },
  {
    id: "e22a-9", lecture: 7, theme: 3, year: 2022, term: "9. august 2022", oppg: 9,
    title: "E-post med høyst k timer forsinkelse", source: SRC_22A7,
    text: [
      "I en nettavis legges nyhetssaker ut med ujevne mellomrom. Brukerne skal få e-post om sakene, og hver e-post kan inneholde flere saker. Det skal aldri gå mer enn k timer fra en sak publiseres til den er med i en e-post, og det skal sendes ut så få e-poster som mulig.",
      "Hvordan løser du problemet når du vet publiseringstidspunktene? Hva om du ikke vet dem? Forklar hvorfor løsningen blir riktig."
    ],
    note: "Fritekst-oppgave. Svar relativt grundig (ca. 100–200 ord). Kortet viser de elementene løsningsforslaget godtar.",
    ownOptions: true,
    multi: true,
    options: [
      { t: "Dekk tidspunktene med intervaller av lengde k, og start hvert nytt intervall ved den første saken som ikke er dekket." },
      { t: "Det lønner seg ikke å starte et intervall før første nyhetssak (grådighetsegenskapen)." },
      { t: "Når sakene i et intervall er fjernet, gjenstår et ekvivalent problem (optimal delstruktur)." },
      { t: "Send en e-post for hver sak. Da er kravet om k timer alltid oppfylt, og det er bare én grense å holde." },
      { t: "Del døgnet i faste intervaller, uavhengig av når sakene kommer." }
    ]
  },
];

