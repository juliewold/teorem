// @ts-nocheck
// Eksamenskort for forelesning 9 (minimale spenntrær og disjunkte mengder).
// Oppgavetekst og fasit er kontrollert mot løsningsforslagene (lf-XX.pdf i eksamensarkivet). Svaralternativene er laget for kortene.
// Kort som ligger i eksamensarkivet uten Drive-lenke, peker til emnesiden, som i forelesning 7.
import { SRC_23D, SRC_24A, SRC_24D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
const SRC_22A = { oppg: "2022.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2022.aug.tdt4120.losn.no.pdf" };
const SRC_O9 = { oppg: "Øving 9, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026/09", losn: "lf-09 (løsningsforslag til øving 9)" };
import { OppgKruskal16, OppgPrim17, OppgSnitt24, OppgMST7, OppgTre16, OppgTrekant18 } from "../forelesning-09/lec9-oppgavefigurer";

const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2016.des.tdt4120.losn.no.pdf" };
const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_19A = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.nov.tdt4120.losn.no.pdf" };
const SRC_21D = { oppg: "2021.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.des.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_LEC9 = [
  {
    id: "e23d-5", lecture: 9, theme: 3, year: 2023, term: "12. desember 2023", oppg: 5,
    title: "Find-Set med stikomprimering i en tabell", source: SRC_23D,
    text: [
      "Disjunkte mengder kan representeres med en tabell A, der A[v] = v.p er forelderen til v. Her er A = ⟨1, 2, 1, 2, 3, 3, 4, 4, 5, 6, 6, 11⟩.",
      "Utfør Find-Set(11) og oppdater A. Hvordan ser A ut etterpå? Svar ved å liste opp tallene i A."
    ],
    note: "Oppgaven spør om Find-Set(11), ikke 12. Stien er 11 → 6 → 3 → 1, og alle nodene på stien får roten 1 som forelder.",
    ownOptions: true,
    options: [
      { t: "1, 2, 1, 2, 3, 1, 4, 4, 5, 6, 1, 11" },
      { t: "1, 2, 1, 2, 3, 3, 4, 4, 5, 6, 6, 11" },
      { t: "1, 2, 1, 2, 3, 1, 4, 4, 5, 6, 6, 11" },
      { t: "1, 2, 1, 2, 3, 6, 4, 4, 5, 6, 1, 11" }
    ]
  },
  {
    id: "e16d-14", lecture: 9, theme: 4, year: 2016, term: "17. desember 2016", oppg: 14,
    title: "Femte kant i MST-Kruskal", source: SRC_16D,
    text: ["Hvis du utfører MST-Kruskal på grafen i figur 1, hvilken kant vil velges som den femte i rekken? Oppgi kanten på formen (i, j), der i < j."],
    figure: <OppgKruskal16 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i eksamensoppgaven. Kantene med lik vekt kan komme i ulik rekkefølge, men den femte kanten blir den samme.",
    ownOptions: true,
    options: [
      { t: "(5, 6)" },
      { t: "(1, 5)" },
      { t: "(4, 5)" },
      { t: "(1, 2)" }
    ]
  },
  {
    id: "e19a-6", lecture: 9, theme: 4, year: 2019, term: "7. august 2019", oppg: 6,
    title: "MST-Kruskal på en graf gitt som nabomatrise", source: SRC_19A,
    text: [
      "Utfør Kruskals algoritme (MST-Kruskal) på grafen G, gitt som nabomatrisen under. Liste opp kantene i den rekkefølgen de legges til i løsningen. Oppgi kanter på formen (i, j), der i < j.",
      "W = [[0, 4, 5, ∞, 1], [4, 0, ∞, 2, 4], [5, ∞, 0, 7, 8], [∞, 2, 7, 0, 3], [1, 4, 8, 3, 0]]"
    ],
    note: "Oppgaven har ingen figur. Grafen er entydig gitt av matrisen.",
    ownOptions: true,
    options: [
      { t: "(1, 5), (2, 4), (4, 5), (1, 3)" },
      { t: "(1, 5), (2, 4), (1, 2), (4, 5)" },
      { t: "(1, 5), (2, 4), (2, 5), (1, 3)" },
      { t: "(1, 5), (4, 5), (1, 2), (2, 4)" }
    ]
  },
  {
    id: "e17a-6", lecture: 9, theme: 5, year: 2017, term: "9. august 2017", oppg: 6,
    title: "Femte kant i MST-Prim fra rot 5", source: SRC_17A,
    text: ["Hvis du utfører MST-Prim på grafen i figur 1, med 5 som rot, hvilken kant vil velges som den femte i rekken? Oppgi kanten på formen (i, j), der i < j."],
    figure: <OppgPrim17 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i eksamensoppgaven. Node 5 er rot.",
    ownOptions: true,
    options: [
      { t: "(1, 2)" },
      { t: "(1, 4)" },
      { t: "(4, 5)" },
      { t: "(2, 6)" }
    ]
  },
  {
    id: "e19n-5", lecture: 9, theme: 2, year: 2019, term: "28. november 2019", oppg: 15,
    title: "Lett kant over et snitt i et minimalt spenntre", source: SRC_19N,
    text: ["Vurder følgende utsagn om minimale spenntrær i en vektet, urettet graf G = (V, E) der alle kantene har forskjellig vekt. Hvis nodene V kan deles i mengdene X og Y, uten overlapp, så vil det minimale spenntreet nødvendigvis inneholde kanten mellom X og Y med lavest vekt. Stemmer dette? Svar ja eller nei, og forklar kort."],
    note: "Utsagnet stemmer når vektene er unike. Løsningsforslaget bruker bytteargumentet: svaret må knytte kanten til trygge kanter for å gi full uttelling.",
    ownOptions: true,
    options: [
      { t: "Ja. Kanten er trygg, fordi den er lettest over snittet. Hvis den ikke er med i treet, kan den erstatte en tyngre kant på sykelen." },
      { t: "Nei. Den letteste kanten over et snitt er ikke alltid med i et minimalt spenntre." },
      { t: "Ja, men bare hvis grafen er et tre." },
      { t: "Nei. Det minimale spenntreet inneholder alltid den letteste kanten i hele grafen." }
    ]
  },
  {
    id: "e21d-3", lecture: 9, theme: 2, year: 2021, term: "14. desember 2021", oppg: 3,
    title: "Strategien i MST-algoritmene", source: SRC_21D,
    text: ["Når vi finner minimale spenntrær, bruker vi den samme strategien i begge pensumalgoritmene. Forklar denne strategien kort med egne ord. Merk: Her er vi ute etter noe mer spesifikt enn grådighet."],
    note: "Kjernen i fasiten er at kanten velges over et snitt som respekterer løsningen så langt.",
    ownOptions: true,
    options: [
      { t: "Vi velger hele tiden en av de korteste kantene over et snitt som respekterer løsningen så langt." },
      { t: "Vi velger den korteste kanten i hele grafen som ikke lager en sykel, og ingen annen." },
      { t: "Vi starter i en node og velger den korteste kanten fra startnoden hver gang." },
      { t: "Vi går gjennom alle kantene én gang og tar med dem i den rekkefølgen de står i grafen." }
    ]
  },
  {
    id: "e24d-12", lecture: 9, theme: 2, year: 2024, term: "9. desember 2024", oppg: 12,
    title: "Snittet i en minimal spenntre-algoritme", source: SRC_24D,
    text: [
      "Du bygger et minimalt spenntre gradvis, ved å legge til kanter i mengden A. Du vurderer å legge til den letteste kanten som krysser snittet (S, V − S). Figur 2 i oppgaven viser A (de tykke kantene) og snittet (den stiplede linjen).",
      "Hvilket krav stiller vi normalt til forholdet mellom nåværende A og dette snittet for at det skal være trygt å legge til denne kanten?"
    ],
    figure: <OppgSnitt24 />,
    ownOptions: true,
    options: [
      { t: "Ingen av kantene i A krysser snittet." },
      { t: "Alle kantene i A krysser snittet." },
      { t: "Minst én kant i A krysser snittet, og den må være den letteste." },
      { t: "Snittet må være det største mulige." }
    ]
  },
  {
    id: "e24a-2", lecture: 9, theme: 6, year: 2024, term: "5. august 2024", oppg: 2,
    title: "MST-Prim og MST-Kruskal på usammenhengende graf", source: SRC_24A,
    text: [
      "Anta at du kjører MST-Prim og MST-Kruskal på en usammenhengende graf. Bruk her Prim-varianten som bygger ett tre fra startnoden. Hvilken av algoritmene vil konstruere et minimalt spenntre for hver av de sammenhengende komponentene i grafen, altså en usammenhengende løsning som dekker hele grafen? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "MST-Kruskal, fordi den alltid tar den billigste kanten som ikke danner en sykel, uansett hvor i grafen den er." },
      { t: "MST-Prim, fordi den vokser fra én startnode til alle nodene." },
      { t: "Begge gjør det like bra." },
      { t: "Ingen av dem, siden grafen ikke er sammenhengende." }
    ]
  },
  {
    id: "e23d-10", lecture: 9, theme: 6, year: 2023, term: "12. desember 2023", oppg: 10,
    title: "Stier som minimerer en sum uten overlapp", source: SRC_23D,
    text: [
      "Din venn Smartnes leter etter stier i en sammenhengende vektet urettet graf, fra en startnode s til alle andre. Anta at kantvektene er ikke-negative. Han vil finne et sett med stier som minimerer summen der overlappende deler telles bare én gang. Hvordan kan han gjøre det? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Han finner et minimalt spenntre med MST-Prim eller MST-Kruskal." },
      { t: "Han finner korteste sti fra s til hver node med Dijkstra." },
      { t: "Han finner den lengste stien fra s, og summerer kantene." },
      { t: "Han kjører Floyd-Warshall på grafen." }
    ]
  },
  {
    id: "e25d-7", lecture: 9, theme: 3, year: 2025, term: "15. desember 2025", oppg: 7,
    title: "Path compression i disjunkte mengder", source: SRC_25D,
    text: ["I skog-implementasjonen av disjunkte mengder (disjoint-set forests), som brukt blant annet i Kruskal, hva skjer med foreldrepekerne når man bruker Find-Set?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Alle foreldrepekerne langs stien opp til roten peker direkte på roten etterpå (path compression)." },
      { t: "Ingen pekere endres. Bare rangen øker." },
      { t: "Roten peker på den nye noden." },
      { t: "Alle nodene i mengden får rang 0." }
    ]
  },
  {
    id: "e26a-16", lecture: 9, theme: 5, year: 2026, term: "3. august 2026", oppg: 16,
    title: "Prim med key + w i stedet for w", source: SRC_26A,
    text: ["Visdal vil finne spenntrær i en sammenhengende, urettet graf med positive kantvekter. Han prøver å implementere Prims algoritme (MST-Prim), men der algoritmen sammenligner eller tilordner w(u, v), skriver han u.key + w(u, v) i stedet. Beskriv hva denne modifiserte algoritmen produserer. Utgjør mengden av kanter på formen (v, v.π) fortsatt et spenntre? Er det i så fall alltid et minimalt spenntre? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Det blir Dijkstra. Kantene (v, v.π) danner et spenntre, men ikke nødvendigvis et minimalt spenntre." },
      { t: "Det blir et minimalt spenntre, fordi key + w er det samme som w." },
      { t: "Det blir ikke et spenntre, fordi kantene danner en sykel." },
      { t: "Det blir Kruskal." }
    ]
  },
  {
    id: "e24d-1", lecture: 9, theme: 4, year: 2024, term: "9. desember 2024", oppg: 1,
    title: "Kjøretiden til MST-Kruskal", source: SRC_24D,
    text: ["Hva er kjøretiden til MST-Kruskal? Oppgi svaret med O-notasjon."],
    note: "Løsningsforslaget gir full uttelling for O(E lg V). O(E lg E) gir 4 av 5 poeng i fasiten, selv om det er asymptotisk likt. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "O(E lg V)" },
      { t: "O(V²)" },
      { t: "O(V lg V)" },
      { t: "O(E + V lg V)" }
    ]
  },
  {
    id: "e22a-4", lecture: 9, theme: 5, year: 2022, term: "9. august 2022", oppg: 4,
    title: "Build-Min-Heap eller Min-Heap-Insert i Prim", source: SRC_22A,
    text: ["Lurvik og Smartnes vil implementere Prims algoritme med en binærhaug (binary heap) som prioritetskø Q. Lurvik bygger Q ved å legge inn én og én node, med Min-Heap-Insert, mens Smartnes mener det gir bedre asymptotisk kjøretid totalt sett å bruke Build-Min-Heap. Hva mener du? Forklar kort."],
    note: "Svaralternativene er laget for kortet. Fasit: Build-Min-Heap er raskere isolert sett, men det dominerer ikke totalt.",
    ownOptions: true,
    options: [
      { t: "Smartnes har rett isolert sett, men den totale kjøretiden blir O(E lg V) med begge måtene å bygge Q, så det er ingen asymptotisk forskjell." },
      { t: "Smartnes har rett: med Build-Min-Heap blir Prim O(E + V), fordi køen bygges i lineær tid og resten er konstant." },
      { t: "Lurvik har rett: Min-Heap-Insert er O(1) for hver node, så oppbyggingen er lineær." },
      { t: "Ingen av dem har rett, fordi Prim med en binærhaug alltid er O(V²)." }
    ]
  },
  {
    id: "o9-2", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 2, year: 2026, term: "øving 9", support: false,
    title: "Skog-implementasjonen av disjunkte mengder", source: SRC_O9,
    text: ["Hvilke påstander stemmer om skog-implementasjonen av disjunkte mengder (disjoint-set forests)?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget lf-09. Bare én påstand er riktig.",
    options: [
      { t: "Etter FIND-SET(x) vil alle noder i treet som x tilhører ha samme forelder." },
      { t: "Rangen for en node u er en øvre grense for høyden til u." },
      { t: "Uten stikomprimeringsheuristikken vil FIND-SET(x) ikke finne riktig representant." },
      { t: "Rangen for en node u er nøyaktig lik høyden til u." }
    ]
  },
  {
    id: "o9-3", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 3, year: 2026, term: "øving 9", support: false,
    title: "Antall minimale spenntrær når alle vektene er ulike", source: SRC_O9,
    text: ["Hvis alle kantene i en sammenhengende graf har forskjellige vekter, hvor mange ulike minimale spenntrær kan grafen ha?"],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "Alltid kun ett" },
      { t: "Noen ganger kun ett, andre ganger flere" },
      { t: "Alltid flere" }
    ]
  },
  {
    id: "o9-4", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 4, year: 2026, term: "øving 9", support: false,
    title: "Antall minimale spenntrær når alle vektene er like", source: SRC_O9,
    text: ["Hvis alle kantene i en sammenhengende graf har samme vekt, hvor mange ulike minimale spenntrær kan grafen ha?"],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "Alltid kun ett" },
      { t: "Alltid flere" },
      { t: "Noen ganger kun ett, andre ganger flere" }
    ]
  },
  {
    id: "o9-5", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 5, year: 2026, term: "øving 9", support: false,
    title: "Den letteste kanten i grafen", source: SRC_O9,
    text: ["Hvis en kant (u, v) har strengt lavere kantvekt enn alle de andre kantene i en sammenhengende graf, vil denne kanten være med i et minimalt spenntre?"],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "I noen tilfeller" },
      { t: "Ja, alltid" },
      { t: "Nei, aldri" }
    ]
  },
  {
    id: "o9-6", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 6, year: 2026, term: "øving 9", support: false,
    title: "Den tyngste kanten i grafen", source: SRC_O9,
    text: ["Hvis en kant (u, v) har strengt høyere kantvekt enn alle de andre kantene i en sammenhengende graf G med |E| ≥ |V|, vil denne kanten være med i et minimalt spenntre?"],
    note: "Svaralternativene er fra øvingen. Fasiten viser to grafer: i den ene er den tyngste kanten ikke med, og i den andre er den med i alle minimale spenntrær.",
    options: [
      { t: "Ja, alltid" },
      { t: "I noen tilfeller" },
      { t: "Nei, aldri" }
    ]
  },
  {
    id: "o9-7", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 7, year: 2026, term: "øving 9", support: false,
    title: "Vekten av et minimalt spenntre", source: SRC_O9,
    text: ["Hva er vekten av et minimalt spenntre i denne grafen?"],
    figure: <OppgMST7 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i øvingen. Svaralternativene er fra øvingen.",
    options: [
      { t: "14" },
      { t: "11" },
      { t: "13" },
      { t: "12" },
      { t: "15" }
    ]
  },
  {
    id: "o9-8", lecture: 9, theme: 7, practice: true, multi: true, ovNo: "9", oppg: 8, year: 2026, term: "øving 9", support: false,
    title: "Egenskapene til kanten i Generic-MST", source: SRC_O9,
    text: ["I Generic-MST bygges et minimalt spenntre A gradvis ved at man i hver iterasjon velger en ny kant som blir lagt til i A. Hvilke egenskaper må kanten man velger ha?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "Det må finnes en oppdeling av nodene i to mengder, slik at kanten knytter sammen to noder som ikke er i samme mengde og har lavest vekt blant alle slike kanter. Kantene i A kan ikke knytte sammen to noder som kommer fra hver sin mengde." },
      { t: "Den kan ikke knytte sammen to noder det allerede finnes en sti mellom i A." },
      { t: "Det må finnes en oppdeling av nodene i to mengder, slik at kanten knytter sammen to noder som ikke er i samme mengde og har størst vekt blant alle slike kanter." },
      { t: "Den må ha lavest vekt blant alle kanter som ikke er i A." }
    ]
  },
  {
    id: "o9-11", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 11, year: 2026, term: "øving 9", support: false,
    title: "Prim med maks-kø", source: SRC_O9,
    text: ["Vi lar Q være en maks-prioritetskø i stedet for en min-prioritetskø, og endrer MST-Prim slik at den bruker maks der den før brukte min. Hva vil algoritmen ende opp med? Anta at G er en sammenhengende graf."],
    note: "Kodevarianten fra INGInious er ikke gjengitt her. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Alltid et maksimalt spenntre" },
      { t: "Alltid et minimalt spenntre" },
      { t: "Ingen av de andre alternativene" }
    ]
  },
  {
    id: "o9-12", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 12, year: 2026, term: "øving 9", support: false,
    title: "Kruskal med kanter sortert synkende", source: SRC_O9,
    text: ["Hvis vi sorterer kantene i synkende rekkefølge i stedet for stigende i MST-KRUSKAL, hva vil vi ende opp med? Anta at input er en sammenhengende graf."],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "Alltid et minimalt spenntre" },
      { t: "Alltid et maksimalt spenntre" },
      { t: "Ingen av de andre alternativene" }
    ]
  },
  {
    id: "o9-16", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 16, year: 2026, term: "øving 9", support: false,
    title: "Splitt-og-hersk: delene av et minimalt spenntre", source: SRC_O9,
    text: ["Du ser på et minimalt spenntre, som vist i figuren. Du fjerner så kanten mellom u og v. Nodene som fortsatt kan nås fra henholdsvis u og v kaller vi V_u og V_v. Kantene som er igjen, representerer spenntrær for V_u og V_v, men er disse spenntrærne nødvendigvis minimale?"],
    figure: <OppgTre16 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i øvingen. Svaralternativene er fra øvingen.",
    options: [
      { t: "Ja" },
      { t: "Nei" }
    ]
  },
  {
    id: "o9-18", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 18, year: 2026, term: "øving 9", support: false,
    title: "Splitt-og-hersk-algoritmen for minimale spenntrær", source: SRC_O9,
    text: ["Algoritmen MST-D&C(G, V, w) deler V i to mengder V1 og V2, finner minimale spenntrær T1 og T2 for hver del rekursivt, og legger til den letteste kanten mellom V1 og V2. Vil algoritmen alltid finne et minimalt spenntre når input er en sammenhengende graf?"],
    figure: <OppgTrekant18 />,
    note: "Figuren er et motexempel fra løsningsforslaget: C–A og C–B har vekt 1, og A–B har vekt 2. Svaralternativene er fra øvingen.",
    options: [
      { t: "Ja" },
      { t: "Nei" }
    ]
  }
];
