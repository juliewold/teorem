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
      { t: "1, 2, 1, 2, 3, 1, 4, 4, 5, 6, 1, 11", ok: true },
      { t: "1, 2, 1, 2, 3, 3, 4, 4, 5, 6, 6, 11", ok: false },
      { t: "1, 2, 1, 2, 3, 1, 4, 4, 5, 6, 6, 11", ok: false },
      { t: "1, 2, 1, 2, 3, 6, 4, 4, 5, 6, 1, 11", ok: false }
    ],
    steps: [
      "Stien fra 11 til roten: A[11] = 6, A[6] = 3, A[3] = 1, og A[1] = 1. Roten er 1.",
      "Stikomprimering setter forelderen til alle nodene på stien til roten. Det gjelder 11, 6 og 3. Nodene 1 og 2 endres ikke.",
      "Nytt A: A[3] = 1, A[6] = 1 og A[11] = 1. Nodene 10 og 12 har samme forelder som før, altså 6 og 11."
    ],
    thinking: ["Hvilke noder ligger på stien opp fra 11, og hvilke av dem endrer forelder?"],
    traps: [
      { t: "A[6] = 3 og A[11] = 6 beholdes", why: "Find-Set komprimerer hele stien. Bare noden 6 og noden 11 har en forelder som ikke er roten, og de får begge 1." }
    ],
    answer: "[[green:1, 2, 1, 2, 3, 1, 4, 4, 5, 6, 1, 11.]] Find-Set(11) setter A[11], A[6] og A[3] til roten 1. A[12] er fortsatt 11."
  },
  {
    id: "e16d-14", lecture: 9, theme: 4, year: 2016, term: "17. desember 2016", oppg: 14,
    title: "Femte kant i MST-Kruskal", source: SRC_16D,
    text: ["Hvis du utfører MST-Kruskal på grafen i figur 1, hvilken kant vil velges som den femte i rekken? Oppgi kanten på formen (i, j), der i < j."],
    figure: <OppgKruskal16 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i eksamensoppgaven. Kantene med lik vekt kan komme i ulik rekkefølge, men den femte kanten blir den samme.",
    ownOptions: true,
    options: [
      { t: "(5, 6)", ok: true },
      { t: "(1, 5)", ok: false },
      { t: "(4, 5)", ok: false },
      { t: "(1, 2)", ok: false }
    ],
    steps: [
      "Sorter kantene: (1, 4) 10, (2, 5) 10, (3, 6) 13, (1, 5) 14, (4, 5) 14, (1, 2) 16, (5, 6) 16, (2, 3) 18, (2, 6) 19.",
      "De fire første blir med: (1, 4), (2, 5), (3, 6) og (1, 5). Etter (1, 5) er {1, 2, 4, 5} én mengde, og {3, 6} er en annen.",
      "(4, 5) og (1, 2) lager sykler, så de hoppes over. (5, 6) binder sammen de to mengdene, og er den femte kanten: [[green:(5, 6)]]."
    ],
    thinking: ["Hvilke noder er i samme mengde etter fire kanter?"],
    traps: [
      { t: "(1, 2)", why: "1 og 2 er allerede i samme mengde når (1, 5) og (2, 5) er valgt. Kanten lager en sykel." }
    ],
    answer: "[[green:(5, 6).]] Den femte kanten er den første som binder sammen de to mengdene {1, 2, 4, 5} og {3, 6}."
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
      { t: "(1, 5), (2, 4), (4, 5), (1, 3)", ok: true },
      { t: "(1, 5), (2, 4), (1, 2), (4, 5)", ok: false },
      { t: "(1, 5), (2, 4), (2, 5), (1, 3)", ok: false },
      { t: "(1, 5), (4, 5), (1, 2), (2, 4)", ok: false }
    ],
    steps: [
      "Kantene sortert etter vekt: (1, 5) 1, (2, 4) 2, (4, 5) 3, (1, 2) 4, (2, 5) 4, (1, 3) 5, (3, 4) 7, (3, 5) 8.",
      "(1, 5), (2, 4) og (4, 5) legges til. Etter (4, 5) er {1, 2, 4, 5} én mengde.",
      "(1, 2) og (2, 5) lager sykler. (1, 3) binder på node 3, og gir [[green:(1, 3)]] som fjerde kant."
    ],
    thinking: ["Hvilke noder er allerede koblet sammen når (4, 5) legges til?"],
    traps: [
      { t: "(1, 2)", why: "Etter (1, 5), (2, 4) og (4, 5) er 1 og 2 allerede i samme mengde. Kanten lager en sykel." }
    ],
    answer: "[[green:(1, 5), (2, 4), (4, 5), (1, 3).]] Når |V| − 1 = 4 kanter er valgt, er treet ferdig. Resten av kantene kan ikke bli valgt."
  },
  {
    id: "e17a-6", lecture: 9, theme: 5, year: 2017, term: "9. august 2017", oppg: 6,
    title: "Femte kant i MST-Prim fra rot 5", source: SRC_17A,
    text: ["Hvis du utfører MST-Prim på grafen i figur 1, med 5 som rot, hvilken kant vil velges som den femte i rekken? Oppgi kanten på formen (i, j), der i < j."],
    figure: <OppgPrim17 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i eksamensoppgaven. Node 5 er rot.",
    ownOptions: true,
    options: [
      { t: "(1, 2)", ok: true },
      { t: "(1, 4)", ok: false },
      { t: "(4, 5)", ok: false },
      { t: "(2, 6)", ok: false }
    ],
    steps: [
      "Start i 5. Naboene: 1 (14), 2 (19), 4 (16) og 6 (10). Den letteste er 6, så (5, 6) er den første kanten.",
      "Fra 6 blir key(3) = 10 og key(2) = 16. Så tas 3 ut med (3, 6), den andre kanten. Så er key(1) = 14 den letteste, og (1, 5) er den tredje.",
      "Fra 1 blir key(4) = 13 og key(2) = 14. Så tas 4 ut med (1, 4), den fjerde kanten. Til slutt er 2 den letteste med key 14, og [[green:(1, 2)]] er den femte kanten."
    ],
    thinking: ["Hva er den letteste kanten fra treet til hver node som ikke er med ennå?"],
    traps: [
      { t: "(1, 4)", why: "Det er den fjerde kanten, ikke den femte. Den kommer før (1, 2), siden key(4) = 13 er lavere enn key(2) = 14." }
    ],
    answer: "[[green:(1, 2).]] Treet blir (5, 6), (3, 6), (1, 5), (1, 4), (1, 2), med vekt 10 + 10 + 14 + 13 + 14 = 61."
  },
  {
    id: "e19n-5", lecture: 9, theme: 2, year: 2019, term: "28. november 2019", oppg: 15,
    title: "Lett kant over et snitt i et minimalt spenntre", source: SRC_19N,
    text: ["Vurder følgende utsagn om minimale spenntrær i en vektet, urettet graf G = (V, E) der alle kantene har forskjellig vekt. Hvis nodene V kan deles i mengdene X og Y, uten overlapp, så vil det minimale spenntreet nødvendigvis inneholde kanten mellom X og Y med lavest vekt. Stemmer dette? Svar ja eller nei, og forklar kort."],
    note: "Utsagnet stemmer når vektene er unike, og løsningsforslaget bruker samme argument.",
    ownOptions: true,
    options: [
      { t: "Ja. Kanten er trygg, fordi den er lettest over snittet. Hvis den ikke er med i treet, kan den erstatte en tyngre kant på sykelen.", ok: true },
      { t: "Nei. Den letteste kanten over et snitt er ikke alltid med i et minimalt spenntre.", ok: false },
      { t: "Ja, men bare hvis grafen er et tre.", ok: false },
      { t: "Nei. Det minimale spenntreet inneholder alltid den letteste kanten i hele grafen.", ok: false }
    ],
    steps: [
      "Sett at grafen har et spenntre. Kanten e er den entydig letteste kanten over snittet (X, Y).",
      "Anta at e ikke er med i et minimalt spenntre T. Da får T en sti mellom endene av e, og stien må krysse snittet i en annen kant f.",
      "Bytt f med e: treet blir lettere, siden w(e) < w(f). Det er en motsigelse, så e må være med."
    ],
    thinking: ["Hvilken kant på stien krysser snittet, og hva skjer med vekten hvis vi bytter den ut?"],
    traps: [
      { t: "Nei", why: "Når et spenntre finnes, tvinger utvekslingsargumentet den entydig letteste kanten over snittet inn i treet." }
    ],
    answer: "[[green:Ja.]] Med unike vekter er den letteste kanten over snittet alltid med i det minimale spenntreet."
  },
  {
    id: "e21d-3", lecture: 9, theme: 2, year: 2021, term: "14. desember 2021", oppg: 3,
    title: "Strategien i MST-algoritmene", source: SRC_21D,
    text: ["Når vi finner minimale spenntrær, bruker vi den samme strategien i begge pensumalgoritmene. Forklar denne strategien kort med egne ord. Merk: Her er vi ute etter noe mer spesifikt enn grådighet."],
    note: "Kjernen i fasiten er at kanten velges over et snitt som respekterer løsningen så langt.",
    ownOptions: true,
    options: [
      { t: "Vi velger hele tiden en av de korteste kantene over et snitt som respekterer løsningen så langt.", ok: true },
      { t: "Vi velger den korteste kanten i hele grafen som ikke lager en sykel, og ingen annen.", ok: false },
      { t: "Vi starter i en node og velger den korteste kanten fra startnoden hver gang.", ok: false },
      { t: "Vi går gjennom alle kantene én gang og tar med dem i den rekkefølgen de står i grafen.", ok: false }
    ],
    steps: [
      "Begge algoritmene holder en mengde kanter A som alltid er del av et minimalt spenntre.",
      "Hver gang velges en lett kant over et snitt som ikke krysser noen kant i A. Det er den trygge kanten.",
      "Kruskal og Prim velger snittet på ulike måter: Kruskal ut fra komponentene, og Prim ut fra treet som vokser."
    ],
    thinking: ["Hvilken egenskap må snittet ha i forhold til A, for at den letteste kanten over det skal være trygg?"],
    traps: [
      { t: "Korteste kant i hele grafen", why: "Det er en konkret beskrivelse av Kruskal, ikke strategien som deles av begge. Snittet er det som gjør at kanten er trygg." }
    ],
    answer: "[[green:Velg en lett kant over et snitt som respekterer løsningen så langt.]] Da er kanten trygg for A."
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
    id: "e24a-2", lecture: 9, theme: 6, year: 2024, term: "5. august 2024", oppg: 2,
    title: "MST-Prim og MST-Kruskal på usammenhengende graf", source: SRC_24A,
    text: [
      "Anta at du kjører MST-Prim og MST-Kruskal på en usammenhengende graf. Bruk her Prim-varianten som bygger ett tre fra startnoden. Hvilken av algoritmene vil konstruere et minimalt spenntre for hver av de sammenhengende komponentene i grafen, altså en usammenhengende løsning som dekker hele grafen? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "MST-Kruskal, fordi den alltid tar den billigste kanten som ikke danner en sykel, uansett hvor i grafen den er.", ok: true },
      { t: "MST-Prim, fordi den vokser fra én startnode til alle nodene.", ok: false },
      { t: "Begge gjør det like bra.", ok: false },
      { t: "Ingen av dem, siden grafen ikke er sammenhengende.", ok: false }
    ],
    steps: [
      "Prim-varianten i oppgaven dekker startnodens komponent. Pseudokoden som tømmer hele køen, kan i stedet starte et nytt tre når en node tas ut med uendelig nøkkel og NIL-forelder.",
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
    id: "e23d-10", lecture: 9, theme: 6, year: 2023, term: "12. desember 2023", oppg: 10,
    title: "Stier som minimerer en sum uten overlapp", source: SRC_23D,
    text: [
      "Din venn Smartnes leter etter stier i en sammenhengende vektet urettet graf, fra en startnode s til alle andre. Anta at kantvektene er ikke-negative. Han vil finne et sett med stier som minimerer summen der overlappende deler telles bare én gang. Hvordan kan han gjøre det? Forklar kort."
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
    id: "e25d-7", lecture: 9, theme: 3, year: 2025, term: "15. desember 2025", oppg: 7,
    title: "Path compression i disjunkte mengder", source: SRC_25D,
    text: ["I skog-implementasjonen av disjunkte mengder (disjoint-set forests), som brukt blant annet i Kruskal, hva skjer med foreldrepekerne når man bruker Find-Set?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Alle foreldrepekerne langs stien opp til roten peker direkte på roten etterpå (path compression).", ok: true },
      { t: "Ingen pekere endres. Bare rangen øker.", ok: false },
      { t: "Roten peker på den nye noden.", ok: false },
      { t: "Alle nodene i mengden får rang 0.", ok: false }
    ],
    steps: [
      "Find-Set går oppover fra noden til roten.",
      "Alle nodene på stien får [[green:forelderpekeren sin endret til roten]]. Det er path compression.",
      "Neste søk på en av disse nodene blir da kortere."
    ],
    thinking: ["Hva skjer med nodene på veien opp, og hvorfor blir neste søk raskere?"],
    traps: [
      { t: "Bare rangen øker", why: "Rang endres ved union, ikke ved find. Find-Set endrer pekerne på stien." }
    ],
    answer: "[[green:Alle foreldrepekerne langs stien opp til roten flyttes til å peke direkte på roten.]]"
  },
  {
    id: "e26a-16", lecture: 9, theme: 5, year: 2026, term: "3. august 2026", oppg: 16,
    title: "Prim med key + w i stedet for w", source: SRC_26A,
    text: ["Visdal vil finne spenntrær i en sammenhengende, urettet graf med positive kantvekter. Han prøver å implementere Prims algoritme (MST-Prim), men der algoritmen sammenligner eller tilordner w(u, v), skriver han u.key + w(u, v) i stedet. Beskriv hva denne modifiserte algoritmen produserer. Utgjør mengden av kanter på formen (v, v.π) fortsatt et spenntre? Er det i så fall alltid et minimalt spenntre? Forklar kort."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Det blir Dijkstra. Kantene (v, v.π) danner et spenntre, men ikke nødvendigvis et minimalt spenntre.", ok: true },
      { t: "Det blir et minimalt spenntre, fordi key + w er det samme som w.", ok: false },
      { t: "Det blir ikke et spenntre, fordi kantene danner en sykel.", ok: false },
      { t: "Det blir Kruskal.", ok: false }
    ],
    steps: [
      "Når vi bytter w(u, v) med u.key + w(u, v), får vi en prioritet som er summen av den kjente avstanden fra roten til u og vekten til kanten. Det er [[green:Dijkstra]].",
      "Kantene (v, v.π) danner et spenntre, fordi alle noder nås, og hver node utenom roten får en forgjenger som ble tatt ut tidligere.",
      "Men Dijkstra minimerer avstanden fra startnoden, ikke vekten av kantene. Treet er derfor [[green:ikke nødvendigvis et minimalt spenntre]]."
    ],
    thinking: ["Minimerer Prim summen av kantene, eller noe annet? Hva minimerer Dijkstra?"],
    traps: [
      { t: "Minimalt spenntre", why: "key + w er ikke det samme som w. Summen av avstander er ikke det samme som summen av kantevekter." }
    ],
    answer: "[[green:Det blir Dijkstra.]] Kantene (v, v.π) gir et spenntre, men ikke nødvendigvis et minimalt spenntre."
  },
  {
    id: "e24d-5", lecture: 9, theme: 4, year: 2024, term: "9. desember 2024", oppg: 1,
    title: "Kjøretiden til MST-Kruskal", source: SRC_24D,
    text: ["Hva er kjøretiden til MST-Kruskal? Oppgi svaret med O-notasjon."],
    note: "Løsningsforslaget gir full uttelling for O(E lg V). O(E lg E) gir 4 av 5 poeng i fasiten, selv om det er asymptotisk likt. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "O(E lg V)", ok: true },
      { t: "O(V²)", ok: false },
      { t: "O(V lg V)", ok: false },
      { t: "O(E + V lg V)", ok: false }
    ],
    steps: [
      "Sorteringen av kantene koster O(E lg E). Siden |E| < |V|², er lg E < 2 lg V, så den er O(E lg V).",
      "Find-Set og Union koster O(E · α(V)), som er mindre enn sorteringen.",
      "Totalt [[green:O(E lg V)]]. O(E + V lg V) er kjøretiden til Prim med Fibonacci-haug, ikke Kruskal."
    ],
    thinking: ["Hva er det dyreste steget i Kruskal?"],
    traps: [
      { t: "O(E + V lg V)", why: "Det er Prim med Fibonacci-haug. Kruskal har ikke en haug, så det kommer ikke fra Kruskal." }
    ],
    answer: "[[green:O(E lg V).]] Sorteringen dominerer, og lg E = O(lg V)."
  },
  {
    id: "e22a-4", lecture: 9, theme: 5, year: 2022, term: "9. august 2022", oppg: 4,
    title: "Build-Min-Heap eller Min-Heap-Insert i Prim", source: SRC_22A,
    text: ["Lurvik og Smartnes vil implementere Prims algoritme med en binærhaug (binary heap) som prioritetskø Q. Lurvik bygger Q ved å legge inn én og én node, med Min-Heap-Insert, mens Smartnes mener det gir bedre asymptotisk kjøretid totalt sett å bruke Build-Min-Heap. Hva mener du? Forklar kort."],
    note: "Svaralternativene er laget for kortet. Fasit: Build-Min-Heap er raskere isolert sett, men det dominerer ikke totalt.",
    ownOptions: true,
    options: [
      { t: "Smartnes har rett isolert sett, men den totale kjøretiden blir O(E lg V) med begge måtene å bygge Q, så det er ingen asymptotisk forskjell.", ok: true },
      { t: "Smartnes har rett: med Build-Min-Heap blir Prim O(E + V), fordi køen bygges i lineær tid og resten er konstant.", ok: false },
      { t: "Lurvik har rett: Min-Heap-Insert er O(1) for hver node, så oppbyggingen er lineær.", ok: false },
      { t: "Ingen av dem har rett, fordi Prim med en binærhaug alltid er O(V²).", ok: false }
    ],
    steps: [
      "Build-Min-Heap bygger køen i O(V). Å sette inn hver node med Min-Heap-Insert koster O(lg V) per node, altså O(V lg V) isolert sett.",
      "Prim tar ut hver node med Extract-Min (O(V lg V) totalt) og oppdaterer nøkler med Decrease-Key høyst én gang per kant (O(E lg V) totalt). Det er dette som dominerer.",
      "Derfor blir den totale kjøretiden [[green:O(E lg V)]] med begge måtene å bygge køen. Alle nøklene er ∞ unntatt r, så innsettingene er raske i praksis."
    ],
    thinking: ["Hvilket steg i Prim er det dyreste, og hvor mange ganger skjer det?"],
    traps: [
      { t: "Build-Min-Heap gir O(E + V)", why: "Build-Min-Heap sparer bare O(V lg V) isolert sett. Nøkkelreduksjonene har fortsatt en samlet øvre grense på O(E lg V)." }
    ],
    answer: "[[green:Det er ingen asymptotisk forskjell: totalt O(E lg V) med begge.]] Build-Min-Heap hjelper isolert sett, men det dominerer ikke."
  },
  {
    id: "o9-2", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 2, year: 2026, term: "øving 9", support: false,
    title: "Skog-implementasjonen av disjunkte mengder", source: SRC_O9,
    text: ["Hvilke påstander stemmer om skog-implementasjonen av disjunkte mengder (disjoint-set forests)?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget lf-09. Bare én påstand er riktig.",
    options: [
      { t: "Etter FIND-SET(x) vil alle noder i treet som x tilhører ha samme forelder.", ok: false },
      { t: "Rangen for en node u er en øvre grense for høyden til u.", ok: true },
      { t: "Uten stikomprimeringsheuristikken vil FIND-SET(x) ikke finne riktig representant.", ok: false },
      { t: "Rangen for en node u er nøyaktig lik høyden til u.", ok: false }
    ],
    steps: [
      "FIND-SET oppdaterer bare pekerne på stien opp til roten. Andre noder i treet kan ha en annen forelder enn før.",
      "FIND-SET finner riktig representant også uten stikomprimering. Stikomprimering gjør bare at vi slipper å gå opp samme sti flere ganger.",
      "Rangen er en [[green:øvre grense for høyden]]. Den kan være større enn høyden, fordi stikomprimering ikke endrer rangen."
    ],
    thinking: ["Hva endrer FIND-SET i pekerne, og hva endrer den i rangene?"],
    traps: [
      { t: "Rangen er nøyaktig høyden", why: "Stikomprimering flytter noder opp, men endrer ikke rangen. Rangen blir derfor bare en øvre grense." }
    ],
    answer: "[[green:Rangen for en node er en øvre grense for høyden.]]"
  },
  {
    id: "o9-3", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 3, year: 2026, term: "øving 9", support: false,
    title: "Antall minimale spenntrær når alle vektene er ulike", source: SRC_O9,
    text: ["Hvis alle kantene i en sammenhengende graf har forskjellige vekter, hvor mange ulike minimale spenntrær kan grafen ha?"],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "Alltid kun ett", ok: true },
      { t: "Noen ganger kun ett, andre ganger flere", ok: false },
      { t: "Alltid flere", ok: false }
    ],
    steps: [
      "Anta to ulike minimale spenntrær T1 og T2. Sorter kantene etter vekt, og finn den første kanten der de skiller seg.",
      "Legg den letteste av disse kantene i T2. Det gir en sykel. En tyngre kant på sykelen kan fjernes, og da blir T2 lettere enn et minimalt spenntre.",
      "Det er en motsigelse, så [[green:det finnes bare ett minimalt spenntre]]."
    ],
    thinking: ["Hva skjer med vekten når vi bytter en kant i sykelen?"],
    traps: [
      { t: "Noen ganger flere", why: "Like vekter kan gi flere. Men når alle vektene er ulike, er det ikke mulig." }
    ],
    answer: "[[green:Alltid kun ett.]] Med ulike vekter er det ett minimalt spenntre."
  },
  {
    id: "o9-4", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 4, year: 2026, term: "øving 9", support: false,
    title: "Antall minimale spenntrær når alle vektene er like", source: SRC_O9,
    text: ["Hvis alle kantene i en sammenhengende graf har samme vekt, hvor mange ulike minimale spenntrær kan grafen ha?"],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "Alltid kun ett", ok: false },
      { t: "Alltid flere", ok: false },
      { t: "Noen ganger kun ett, andre ganger flere", ok: true }
    ],
    steps: [
      "En graf med én kant har bare ett spenntre, nemlig seg selv.",
      "En trekant med like vekter har tre minimale spenntrær: alle tre par av to kanter har samme vekt.",
      "Det går altså begge veier: [[green:noen ganger kun ett, andre ganger flere]]."
    ],
    thinking: ["Hvor mange spenntrær har en trekant, og hvor mange har en enkelt kant?"],
    traps: [
      { t: "Alltid flere", why: "En graf med én kant har bare ett spenntre. Derfor er ikke «alltid flere» riktig." }
    ],
    answer: "[[green:Noen ganger kun ett, andre ganger flere.]]"
  },
  {
    id: "o9-5", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 5, year: 2026, term: "øving 9", support: false,
    title: "Den letteste kanten i grafen", source: SRC_O9,
    text: ["Hvis en kant (u, v) har strengt lavere kantvekt enn alle de andre kantene i en sammenhengende graf, vil denne kanten være med i et minimalt spenntre?"],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "I noen tilfeller", ok: false },
      { t: "Ja, alltid", ok: true },
      { t: "Nei, aldri", ok: false }
    ],
    steps: [
      "Anta at (u, v) ikke er med i et minimalt spenntre T. Legg den til T. Da får vi en sykel.",
      "Alle de andre kantene på sykelen er tyngre enn (u, v). Fjern en av dem.",
      "Da får vi et lettere spenntre enn T. Det er en motsigelse, så [[green:(u, v) er alltid med]]."
    ],
    thinking: ["Hvilken kant på sykelen kan fjernes, og hvordan endrer det vekten?"],
    traps: [
      { t: "I noen tilfeller", why: "Det er ikke et unntak. Den letteste kanten over et snitt er alltid trygg, og en lettest kant i hele grafen er et spesialtilfelle av det." }
    ],
    answer: "[[green:Ja, alltid.]] En strengt lettest kant er alltid med i et minimalt spenntre."
  },
  {
    id: "o9-6", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 6, year: 2026, term: "øving 9", support: false,
    title: "Den tyngste kanten i grafen", source: SRC_O9,
    text: ["Hvis en kant (u, v) har strengt høyere kantvekt enn alle de andre kantene i en sammenhengende graf G med |E| ≥ |V|, vil denne kanten være med i et minimalt spenntre?"],
    note: "Svaralternativene er fra øvingen. Fasiten viser to grafer: i den ene er den tyngste kanten ikke med, og i den andre er den med i alle minimale spenntrær.",
    options: [
      { t: "Ja, alltid", ok: false },
      { t: "I noen tilfeller", ok: true },
      { t: "Nei, aldri", ok: false }
    ],
    steps: [
      "Hvis kanten ligger i en sykel, kan den fjernes. Den er da ikke med i et minimalt spenntre.",
      "Hvis kanten er en bro, altså ingen sykel går gjennom den, må den være med i alle spenntrær.",
      "Begge kan skje. Derfor er svaret [[green:i noen tilfeller]]."
    ],
    thinking: ["Går det en sykel gjennom kanten, eller er den en bro?"],
    traps: [
      { t: "Ja, alltid", why: "Den tyngste kanten er ikke alltid med. Ligger den i en sykel, blir den fjernet." }
    ],
    answer: "[[green:I noen tilfeller.]] Den er med hvis den er en bro, og ikke med hvis den ligger i en sykel."
  },
  {
    id: "o9-7", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 7, year: 2026, term: "øving 9", support: false,
    title: "Vekten av et minimalt spenntre", source: SRC_O9,
    text: ["Hva er vekten av et minimalt spenntre i denne grafen?"],
    figure: <OppgMST7 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i øvingen. Svaralternativene er fra øvingen.",
    options: [
      { t: "14", ok: false },
      { t: "11", ok: false },
      { t: "13", ok: false },
      { t: "12", ok: true },
      { t: "15", ok: false }
    ],
    steps: [
      "Sorter kantene: BD 1, EB 2, BF 3, AB 3, EC 3, EF 4, EA 4, FC 5, CD 5, AD 5.",
      "Kruskal tar BD, EB, BF, AB og EC. Ingen av dem lager en sykel, og de binder sammen alle de seks nodene.",
      "Summen er 1 + 2 + 3 + 3 + 3 = [[green:12]]."
    ],
    thinking: ["Hvilke fem kanter binder sammen alle de seks nodene uten sykel?"],
    traps: [
      { t: "14", why: "Det er en tung kant for mye. EF 4 og EA 4 lager sykler etter at BF og AB er valgt." }
    ],
    answer: "[[green:12.]] Det minimale spenntreet er BD, EB, BF, AB og EC."
  },
  {
    id: "o9-8", lecture: 9, theme: 7, practice: true, multi: true, ovNo: "9", oppg: 8, year: 2026, term: "øving 9", support: false,
    title: "Egenskapene til kanten i Generic-MST", source: SRC_O9,
    text: ["I Generic-MST bygges et minimalt spenntre A gradvis ved at man i hver iterasjon velger en ny kant som blir lagt til i A. Hvilke egenskaper må kanten man velger ha?"],
    note: "Flere svar kan være riktige. Svaralternativene er fra øvingen.",
    options: [
      { t: "Det må finnes en oppdeling av nodene i to mengder, slik at kanten knytter sammen to noder som ikke er i samme mengde og har lavest vekt blant alle slike kanter. Kantene i A kan ikke knytte sammen to noder som kommer fra hver sin mengde.", ok: true },
      { t: "Den kan ikke knytte sammen to noder det allerede finnes en sti mellom i A.", ok: true },
      { t: "Det må finnes en oppdeling av nodene i to mengder, slik at kanten knytter sammen to noder som ikke er i samme mengde og har størst vekt blant alle slike kanter.", ok: false },
      { t: "Den må ha lavest vekt blant alle kanter som ikke er i A.", ok: false }
    ],
    steps: [
      "Kanten må være en lett kant over et snitt. Snittet må respektere A, så ingen kant i A krysser snittet.",
      "Kanten må binde sammen to ulike komponenter av A. To endepunkter i samme komponent ville lukket en sykel.",
      "Omvendt, hvis en ny kant er trygg, finnes et minimalt spenntre T som inneholder både A og kanten. Fjern kanten fra T for å få et snitt som respekterer A. En lettere kant over dette snittet ville gitt et lettere spenntre, så den valgte kanten er lett over snittet."
    ],
    thinking: ["Hvilke kanter krysser snittet, og hva skjer hvis kanten binder sammen to noder i samme komponent?"],
    traps: [
      { t: "Lavest vekt blant alle kanter utenfor A", why: "Det er ikke nødvendig. Kanten må bare være lettest over snittet som respekterer A." }
    ],
    answer: "[[green:Den må være den letteste kanten over et snitt som respekterer A, og den må binde sammen to ulike komponenter.]]"
  },
  {
    id: "o9-11", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 11, year: 2026, term: "øving 9", support: false,
    title: "Prim med maks-kø", source: SRC_O9,
    text: ["Vi lar Q være en maks-prioritetskø i stedet for en min-prioritetskø, og endrer MST-Prim slik at den bruker maks der den før brukte min. Hva vil algoritmen ende opp med? Anta at G er en sammenhengende graf."],
    note: "Kodevarianten fra INGInious er ikke gjengitt her. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Alltid et maksimalt spenntre", ok: true },
      { t: "Alltid et minimalt spenntre", ok: false },
      { t: "Ingen av de andre alternativene", ok: false }
    ],
    steps: [
      "Hvis vi bytter fortegn på alle vektene, blir et minimalt spenntre til et maksimalt spenntre.",
      "Maksvarianten må også speile nøkkeloppdateringen. Bruk −∞ for andre noder enn roten, oppdater når en kant er tyngre, og øk kønøkkelen. Da velger den samme type kant som vanlig Prim på negerte vekter.",
      "Derfor gir algoritmen [[green:et maksimalt spenntre]]."
    ],
    thinking: ["Hva skjer med nøklene hvis vi negerer vektene?"],
    traps: [
      { t: "Minimalt spenntre", why: "Det er bare Prim med min-kø. Med maks-kø og de tilhørende endringene i nøklene blir resultatet et maksimalt spenntre." }
    ],
    answer: "[[green:Alltid et maksimalt spenntre.]]"
  },
  {
    id: "o9-12", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 12, year: 2026, term: "øving 9", support: false,
    title: "Kruskal med kanter sortert synkende", source: SRC_O9,
    text: ["Hvis vi sorterer kantene i synkende rekkefølge i stedet for stigende i MST-KRUSKAL, hva vil vi ende opp med? Anta at input er en sammenhengende graf."],
    note: "Svaralternativene er fra øvingen.",
    options: [
      { t: "Alltid et minimalt spenntre", ok: false },
      { t: "Alltid et maksimalt spenntre", ok: true },
      { t: "Ingen av de andre alternativene", ok: false }
    ],
    steps: [
      "Hvis vi sorterer synkende, og velger kanter som ikke lager sykler, får vi et maksimalt spenntre.",
      "Algoritmen ser ikke på vektene etter sorteringen, så det er bare rekkefølgen som endres.",
      "Derfor gir den [[green:et maksimalt spenntre]]."
    ],
    thinking: ["Hvilken kant velges først når vi sorterer synkende?"],
    traps: [
      { t: "Minimalt spenntre", why: "Den velger den tyngste kanten først. Det er ikke det samme som den letteste." }
    ],
    answer: "[[green:Alltid et maksimalt spenntre.]]"
  },
  {
    id: "o9-16", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 16, year: 2026, term: "øving 9", support: false,
    title: "Splitt-og-hersk: delene av et minimalt spenntre", source: SRC_O9,
    text: ["Du ser på et minimalt spenntre, som vist i figuren. Du fjerner så kanten mellom u og v. Nodene som fortsatt kan nås fra henholdsvis u og v kaller vi V_u og V_v. Kantene som er igjen, representerer spenntrær for V_u og V_v, men er disse spenntrærne nødvendigvis minimale?"],
    figure: <OppgTre16 />,
    note: "Figuren er gjenskapt med de samme nodene og kantene som i øvingen. Svaralternativene er fra øvingen.",
    options: [
      { t: "Ja", ok: true },
      { t: "Nei", ok: false }
    ],
    steps: [
      "Anta at spenntreet for V_u ikke er minimalt, og at T'_u er lettere.",
      "Da gir (T − T_u) ∪ T'_u et lettere spenntre for hele grafen enn T. Det er en motsigelse, siden T er minimalt.",
      "Samme argument gjelder for V_v. Derfor er [[green:ja]] riktig svar."
    ],
    thinking: ["Hva er det som bevarer at helheten er et minimalt spenntre, når vi bytter ut delen av treet?"],
    traps: [
      { t: "Nei", why: "Hvis delene ikke var minimale, kunne vi byttet ut dem og fått et lettere spenntre for hele grafen. Det motsier at T er minimalt." }
    ],
    answer: "[[green:Ja.]] Begge delene er minimale, fordi et lettere spenntre for en del ville gitt et lettere spenntre for hele grafen."
  },
  {
    id: "o9-18", lecture: 9, theme: 7, practice: true, multi: false, ovNo: "9", oppg: 18, year: 2026, term: "øving 9", support: false,
    title: "Splitt-og-hersk-algoritmen for minimale spenntrær", source: SRC_O9,
    text: ["Algoritmen MST-D&C(G, V, w) deler V i to så like mengder V1 og V2, finner minimale spenntrær T1 og T2 for hver del rekursivt, og legger til den letteste kanten mellom V1 og V2 (linje 6–11). Vil algoritmen alltid finne et minimalt spenntre når input er en sammenhengende graf?"],
    figure: <OppgTrekant18 />,
    note: "Figuren er et motexempel fra løsningsforslaget: C–A og C–B har vekt 1, og A–B har vekt 2. Svaralternativene er fra øvingen.",
    options: [
      { t: "Ja", ok: false },
      { t: "Nei", ok: true }
    ],
    steps: [
      "Velg V1 = {A, B} og V2 = {C}. Rekursjonen gir T1 = {AB} med vekt 2, og T2 er tom.",
      "Den letteste kanten mellom V1 og V2 er AC med vekt 1. Algoritmen legger den til.",
      "Resultatet er {AB, AC} med vekt 3, men det minimale spenntreet er {AC, BC} med vekt 2. Svaret er [[green:nei]]."
    ],
    thinking: ["Hvilke kanter er med i T1 og T2, og hva er det minimale spenntreet?"],
    traps: [
      { t: "Ja", why: "Algoritmen tar ikke med alle kantene som må med. Den kjenner bare den letteste kanten mellom de to delene, ikke de andre kantene som binder dem sammen." }
    ],
    answer: "[[green:Nei.]] Med V1 = {A, B} og V2 = {C} gir algoritmen vekt 3, mens minimum er 2."
  }
];
