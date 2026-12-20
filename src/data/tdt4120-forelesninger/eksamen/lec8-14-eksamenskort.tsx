import { N13K33Fig } from "../forelesning-13/lec13-figurer";
// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_24A, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { OppgDAG, OppgBFS, OppgSCC, OppgSti, OppgUrettet, OppgPuslespill } from "../forelesning-08/lec8-oppgavefigurer";

// Øving 8 (INGInious-arkivet) og løsningsforslaget lf-08.
const SRC_O8 = { oppg: "Øving 8, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026-ARKIV/08", losn: "Løsningsforslag til øving 8" };

// Eksamenskort for forelesning 8 (grafer) og 14 (NP-komplette problemer).
// Oppgavetekst og fasit er hentet fra løsningsforslagene i Drive: 2024 aug., 2025 des., 2026 aug.
// Alternativene er skrevet for denne repetisjonen (ikke hentet fra eksamen), derfor står note på hvert kort.

export const EXAM_CARDS_PART_8 = [
  {
    id: "e24a-7", lecture: 8, theme: 3, year: 2024, term: "5. august 2024", oppg: 7,
    title: "Korteste veier fra alle noder til én node", source: SRC_24A,
    text: ["Du har en rettet, uvektet graf G = (V, E), og skal finne korteste veier fra alle noder i V til én gitt node t. Hvordan vil du gå frem?"],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "Snu retningen på alle kantene i G, og kjør BFS fra t." },
      { t: "Kjør BFS fra hver node til t, og velg den korteste veien." },
      { t: "Kjør Dijkstra fra t med vekt 1 på hver kant." },
      { t: "Kjør DFS fra t, og bruk tidsstemplene til å finne veiene." }
    ]
  },
  {
    id: "e26a-1", lecture: 8, theme: 3, year: 2026, term: "3. august 2026", oppg: 1,
    title: "Kjøretiden til BFS", source: SRC_26A,
    text: ["Hva er kjøretiden til BFS? Oppgi svaret i O-notasjon. Anta at grafen er representert med nabolister."],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "$O(V + E)$" },
      { t: "$O(V^2)$" },
      { t: "$O(E \\lg V)$" },
      { t: "$O(V \\lg V)$" }
    ]
  },
  {
    id: "e25d-6", lecture: 8, theme: 2, year: 2025, term: "15. desember 2025", oppg: 6,
    title: "Forgjengerfeltet i traverseringer", source: SRC_25D,
    text: ["Felles for disse algoritmene er at hver node v har et felt av typen v.x (med et annet navn), som representerer en del av løsningen: DFS-Visit, BFS, Dag-Shortest-Paths, Dijkstra, Bellman-Ford og Prim.", "Hvilket felt er det snakk om, og hva representerer det? Forklar kort."],
    note: "Alternativene er skrevet for denne repetisjonen. Dijkstra, Bellman-Ford, Dag-Shortest-Paths og Prim tas opp senere i kurset.",
    ownOptions: true,
    options: [
      { t: "v.π, forgjengeren til v i treet som konstrueres." },
      { t: "v.d, det nåværende avstandsestimatet til v." },
      { t: "v.color, hvit, grå eller svart." },
      { t: "v.key, den letteste kanten sett så langt." }
    ]
  },
  {
    id: "e25d-10", lecture: 8, theme: 7, year: 2025, term: "15. desember 2025", oppg: 10,
    title: "Sterke komponenter når en kant legges til", source: SRC_25D,
    text: ["Hvordan kan antall sterke komponenter (strongly connected components) i en rettet graf endres hvis man legger til en ny kant? Forklar kort."],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "Det kan gå fra n ned til 1, men også ned med mindre, eller være uendret." },
      { t: "Det øker alltid med 1." },
      { t: "Det minsker alltid med 1." },
      { t: "Det endrer seg aldri, fordi komponentene bare avhenger av nodene." }
    ]
  },
  {
    id: "e25d-20", lecture: 13, theme: 3, year: 2025, term: "15. desember 2025", oppg: 20,
    title: "Grafhomomorfi til K3,3", source: SRC_25D, figure: <N13K33Fig />,
    text: ["For to grafer G og H er en grafhomomorfi f: G → H en funksjon fra G.V til H.V som bevarer naboskap: hvis (u, v) er en kant i G, så er (f(u), f(v)) en kant i H. Det er NP-komplett generelt å avgøre om en homomorfi finnes.", "Anta at H alltid er K3,3. Input er nå bare G, og vi skal avgjøre om det finnes en homomorfi f: G → K3,3. Enten vis at denne begrensede versjonen fortsatt er NP-komplett, eller vis hvordan problemet kan løses i polynomisk tid. Kan du trekke generelle konklusjoner? Forklar."],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "Problemet er polynomisk: en homomorfi finnes hvis og bare hvis G er bipartitt, og det kan sjekkes med traversering." },
      { t: "Problemet er NP-komplett, fordi det er en variant av 3-farging." },
      { t: "Problemet er NP-komplett, fordi K3,3 har seks noder." },
      { t: "Problemet er polynomisk, fordi G alltid kan avbildes på K3,3." }
    ]
  },
  {
    id: "e26a-17", lecture: 8, theme: 6, year: 2026, term: "3. august 2026", oppg: 17,
    title: "Topologiske sorteringer og hamiltonsti", source: SRC_26A,
    text: ["Lurvik har tegnet en rettet, asyklisk graf (DAG). Han påstår (a) at den har minst to ulike topologiske sorteringer, og (b) at den inneholder en rettet hamiltonsti, altså en sti som besøker hver node nøyaktig én gang. Tror du han har rett? Forklar kort."],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "Nei. En hamiltonsti gir en entydig topologisk sortering, så (a) og (b) kan ikke begge være sanne." },
      { t: "Ja. En DAG med en hamiltonsti har alltid minst to topologiske sorteringer." },
      { t: "Ja. Begge påstandene gjelder for alle DAG-er." },
      { t: "Nei. En DAG kan ikke ha noen topologisk sortering." }
    ]
  },
  {
    id: "e16d-2", lecture: 8, theme: 4, year: 2016, term: "desember 2016", oppg: 2,
    title: "DFS uten rekursjon", source: { oppg: "2016.des.tdt4120.oppg.no.pdf", losn: "2016.des.tdt4120.losn.no.pdf" },
    text: ["I læreboka er dybde-først-søk (DFS) implementert med rekursjon. Det er også mulig å implementere dybde-først-søk uten rekursjon. Hvordan da?"],
    note: "Løsningsforslaget godtar at du nevner stakken. Svaret «med iterasjon» alene gir ingen poeng. Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "Med en stakk (LIFO) som holder oppdagede, ubesøkte noder." },
      { t: "Med en FIFO-kø, slik som i BFS." },
      { t: "Med en prioritetskø, der noden med lavest d tas først." },
      { t: "Med en løkke som går gjennom alle nodene én gang, uten å legge noe i en datastruktur." }
    ]
  },
  {
    id: "e17d-1a", lecture: 8, theme: 3, year: 2017, term: "desember 2017", oppg: "1a",
    title: "Traversering for korteste vei uten vekter", source: { oppg: "2017.des.tdt4120.oppg.no.pdf", losn: "2017.des.tdt4120.losn.no.pdf" },
    text: ["Hvilken traverseringsalgoritme i pensum kan brukes til å finne korteste vei i uvektede grafer?"],
    note: "Alternativene er skrevet for denne repetisjonen. Dijkstra finner også korteste vei uten vekter, men er ikke traverseringen i pensum for dette.",
    ownOptions: true,
    options: [
      { t: "BFS (bredde-først-søk)." },
      { t: "DFS (dybde-først-søk)." },
      { t: "Prims algoritme." },
      { t: "Topologisk sortering." }
    ]
  },
  {
    id: "e18a-6", lecture: 8, theme: 2, year: 2018, term: "august 2018", oppg: 6,
    title: "BFS med en vilkårlig kø", source: { oppg: "2018.aug.tdt4120.oppg.no.pdf", losn: "2018.aug.tdt4120.losn.no.pdf" },
    text: ["Du prøver å implementere BFS for urettede grafer, men på grunn av en kodefeil er rekkefølgen på nodene i køen din ikke lenger FIFO, men helt vilkårlig. Kan du nå være sikker på å besøke alle nodene? Forklar."],
    note: "Alternativene er skrevet for denne repetisjonen. Svaret «ja, dersom grafen er sammenhengende» er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "Ja, dersom grafen er sammenhengende." },
      { t: "Ja, alltid, fordi køen bare inneholder noder vi har oppdaget." },
      { t: "Nei, fordi en vilkårlig rekkefølge hindrer oss i å besøke nodene på ett nivå av gangen." },
      { t: "Nei, fordi en vilkårlig rekkefølge gjør at noen noder aldri blir lagt i køen." }
    ]
  },
  {
    id: "e18d-10", lecture: 8, theme: 5, year: 2018, term: "desember 2018", oppg: 10,
    title: "Kanttyper i DFS på en DAG", source: { oppg: "2018.des.tdt4120.oppg.no.pdf", losn: "2018.des.tdt4120.losn.no.pdf" },
    text: ["Din venn Smartnes utfører DFS på en DAG. Hvilke typer kanter kan hun få? Her refererer typer til DFS sin kantklassifisering."],
    note: "Alternativene er skrevet for denne repetisjonen. ",
    ownOptions: true,
    options: [
      { t: "Tre-kanter, forover-kanter og kryss-kanter." },
      { t: "Bare tre-kanter." },
      { t: "Tre-kanter og bakoverkanter." },
      { t: "Alle fire typene, også bakoverkanter." }
    ]
  },
  {
    id: "e19n-4", lecture: 8, theme: 6, year: 2019, term: "november 2019", oppg: 4,
    title: "Hvilken rekkefølge gir Topological-Sort?", source: { oppg: "2019.nov.tdt4120.oppg.no.pdf", losn: "2019.nov.tdt4120.losn.no.pdf" },
    text: ["Vurder følgende utsagn om Topological-Sort: «Nodene sorteres etter synkende starttid (discover-time).» Stemmer dette? Svar ja eller nei og forklar kort."],
    note: "Alternativene er skrevet for denne repetisjonen. Løsningsforslaget sier at økende sluttid også gir full uttelling, fordi kantene da peker den andre veien.",
    ownOptions: true,
    options: [
      { t: "Nei. Nodene sorteres etter synkende sluttid (finish-time)." },
      { t: "Ja. Synkende starttid gir alltid en topologisk sortering." },
      { t: "Ja, for alle DAG-er er starttiden økende langs kantene." },
      { t: "Nei. Topologisk sortering bruker ikke DFS." }
    ]
  },
  {
    id: "e21d-2", lecture: 8, theme: 6, year: 2021, term: "desember 2021", oppg: 2,
    title: "Hva er topologisk sortering?", source: { oppg: "2021.des.tdt4120.oppg.no.pdf", losn: "2021.des.tdt4120.losn.no.pdf" },
    text: ["Hva er topologisk sortering? Forklar kort med egne ord."],
    note: "Samme begrep spørres i 2019 nov. (oppgave 4) og i 2023 des. (oppgave 1d). Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "En rekkefølge av nodene i en DAG, der hver kant peker fra en node til en node som kommer senere i rekkefølgen." },
      { t: "En sortering av nodene etter verdi, slik at minste node kommer først." },
      { t: "En sortering som bare kan brukes på trær." },
      { t: "En rekkefølge der alle nodene har samme antall naboer." }
    ]
  },
  {
    id: "e22a-5", lecture: 8, theme: 2, year: 2022, term: "august 2022", oppg: 5,
    title: "BFS, Prim og Dijkstra", source: { oppg: "2022.aug.tdt4120.oppg.no.pdf", losn: "2022.aug.tdt4120.losn.no.pdf" },
    text: ["Diskuter kort likheter og forskjeller mellom BFS, Prim og Dijkstra."],
    note: "Alternativene er skrevet for denne repetisjonen. Kortet gjelder ideen om prioritetskø (H9).",
    ownOptions: true,
    options: [
      { t: "Alle tre tar ut noder fra en kø eller prioritetskø. BFS bruker FIFO, mens Prim og Dijkstra prioriterer etter en nøkkel." },
      { t: "Alle tre finner korteste vei fra en node til alle andre, også med negative vekter." },
      { t: "BFS og Prim er like, fordi begge alltid finner korteste vei." },
      { t: "Ingen av dem bruker en mengde av noder som er oppdaget men ikke behandlet." }
    ]
  },
  {
    id: "e24d-6", lecture: 8, theme: 4, year: 2024, term: "desember 2024", oppg: 6,
    title: "DFS med start i y", source: { oppg: "2024.des.tdt4120.oppg.no.pdf", losn: "2024.des.tdt4120.losn.no.pdf" },
    text: ["Utfør DFS på grafen nedenfor, slik at første kall til DFS-Visit starter i node y. Hva blir v.d og v.f for hver node v?"],
    figure: <OppgSti />,
    note: "Svaret er fra løsningsforslaget, der både første rekke og andre rekke er gitt. Alternativene er skrevet for denne repetisjonen. Node x er ikke nådd fra y, så den får sitt eget DFS-Visit-kall etterpå.",
    ownOptions: true,
    options: [
      { t: "x.d = 7, y.d = 1, z.d = 2, w.d = 3, og x.f = 8, y.f = 6, z.f = 5, w.f = 4." },
      { t: "x.d = 1, y.d = 2, z.d = 3, w.d = 4, og x.f = 8, y.f = 7, z.f = 6, w.f = 5." },
      { t: "x.d = 7, y.d = 1, z.d = 2, w.d = 3, og x.f = 4, y.f = 6, z.f = 5, w.f = 8." },
      { t: "x.d = 1, y.d = 2, z.d = 3, w.d = 4, og x.f = 4, y.f = 3, z.f = 2, w.f = 1." }
    ]
  },
  {
    id: "e24a-10", lecture: 8, theme: 1, year: 2024, term: "august 2024", oppg: 10,
    title: "Nabomatrise for en urettet graf", source: { oppg: "2024.aug.tdt4120.oppg.no.pdf", losn: "2024.aug.tdt4120.losn.no.pdf" },
    text: ["Du skal representere grafen i figur 1 som en nabomatrise. Fyll inn 0 og 1 i tabellen."],
    figure: <OppgUrettet />,
    note: "Kortet tar bare raden for node 1. Hele tabellen står i løsningsforslaget. Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "0 1 1 1 1" },
      { t: "0 1 1 0 1" },
      { t: "1 1 1 1 1" },
      { t: "0 1 0 1 1" }
    ]
  },
  {
    id: "o8-7", lecture: 8, theme: 2, practice: true, multi: false, ovNo: "8", oppg: 7, year: 2026, term: "øving 8", support: false,
    title: "Prioritetskøer i BFS og DFS", source: SRC_O8,
    text: ["Hvilke typer prioritetskøer bruker vi i BFS og i DFS til å holde styr på rekkefølgen vi skal besøke nodene i?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "BFS bruker en kø, mens DFS bruker en stakk." },
      { t: "BFS bruker en stakk, mens DFS bruker en kø." },
      { t: "Begge bruker en kø." },
      { t: "Begge bruker en stakk." }
    ]
  },
  {
    id: "o8-8", lecture: 8, theme: 2, practice: true, multi: false, ovNo: "8", oppg: 8, year: 2026, term: "øving 8", support: false,
    title: "Stakk som prioritetskø i BFS", source: SRC_O8,
    text: ["Hva gjør BFS hvis vi bruker en stakk som prioritetskø i algoritmen?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "Et dybde-først-søk av nodene som kan nås fra startnoden." },
      { t: "Et dybde-først-søk av alle nodene i grafen." },
      { t: "Et bredde-først-søk av alle nodene i grafen." },
      { t: "Et bredde-først-søk av nodene som kan nås fra startnoden." },
      { t: "En topologisk sortering av nodene i grafen." }
    ]
  },
  {
    id: "o8-10", lecture: 8, theme: 1, practice: true, multi: false, ovNo: "8", oppg: 10, year: 2026, term: "øving 8", support: false,
    title: "Minnekompleksitet for nabolister og nabomatrise", source: SRC_O8,
    text: ["Hva er minnekompleksiteten til en graf representert med henholdsvis nabolister og nabomatrise?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "Θ(V + E) med nabolister og Θ(V²) med nabomatrise." },
      { t: "Θ(E) med nabolister og Θ(V²) med nabomatrise." },
      { t: "Θ(V + E) med nabolister og Θ(E) med nabomatrise." },
      { t: "Θ(E) med nabolister og Θ(E) med nabomatrise." }
    ]
  },
  {
    id: "o8-11", lecture: 8, theme: 1, practice: true, multi: false, ovNo: "8", oppg: 11, year: 2026, term: "øving 8", support: false,
    title: "Tidskompleksitet for å sjekke en kant", source: SRC_O8,
    text: ["Du skal sjekke om det finnes en kant (u, v) i en graf. Hva er tidskompleksiteten med henholdsvis nabolister og nabomatrise?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "O(1) med nabolister og O(V) med nabomatrise." },
      { t: "O(V) med nabolister og O(1) med nabomatrise." },
      { t: "Θ(E) med nabolister og O(1) med nabomatrise." },
      { t: "O(1) med nabolister og O(1) med nabomatrise." }
    ]
  },
  {
    id: "o8-12", lecture: 8, theme: 3, practice: true, multi: false, ovNo: "8", oppg: 12, year: 2026, term: "øving 8", support: false,
    title: "Flytte brikker med færrest mulig flytt", source: SRC_O8,
    text: ["Et 3 × 3-spill med åtte brikker og én tom rute. Du kan skyve en brikke som er over, under eller ved siden av den tomme ruten inn i den tomme ruten. Målet er en gitt sluttform. Du vil finne ut hvordan man får til dette med færrest mulig flytt. Hvilken algoritme kan du bruke?"],
    figure: <OppgPuslespill />,
    note: "Svaralternativene er fra øvingen. Løsningen: hver tilstand er en node, og hvert flytt er en kant.",
    options: [
      { t: "BFS" },
      { t: "DFS" },
      { t: "Topologisk sortering" }
    ]
  },
  {
    id: "o8-13", lecture: 8, theme: 6, practice: true, multi: false, ovNo: "8", oppg: 13, year: 2026, term: "øving 8", support: false,
    title: "Rekkefølge for emner med forkunnskapskrav", source: SRC_O8,
    text: ["Du skal ta en liste med emner der noen emner er forkunnskap til andre. Du vil ha en rekkefølge der forkunnskapene alltid tas først. Hvilken algoritme passer best?"],
    note: "Svaralternativene er fra øvingen. Løsningen: lag en graf der hvert emne er en node, og en kant går fra forkunnskap til emnet.",
    options: [
      { t: "Topologisk sortering" },
      { t: "BFS" },
      { t: "DFS" }
    ]
  },
  {
    id: "o8-14", lecture: 8, theme: 4, practice: true, multi: false, ovNo: "8", oppg: 14, year: 2026, term: "øving 8", support: false,
    title: "Hierarki med sjefer", source: SRC_O8,
    text: ["Konglomeratet har en hierarkisk struktur der hver ansatt har én sjef. Du vil at tiden for å sjekke om en ansatt er underordnet en annen skal være konstant. Hvilken algoritme passer best for å lage denne datastrukturen?"],
    note: "Svaralternativene er fra øvingen. Oppgaven er basert på en eksamensoppgave. ",
    options: [
      { t: "DFS" },
      { t: "BFS" },
      { t: "Topologisk sortering" }
    ]
  },
  {
    id: "o8-15", lecture: 8, theme: 3, practice: true, multi: false, ovNo: "8", oppg: 15, year: 2026, term: "øving 8", support: false,
    title: "Hva gjelder for BFS?", source: SRC_O8,
    text: ["Hva er sant om BFS?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "Fungerer ikke om grafen har sykler." },
      { t: "Kan brukes til å finne korteste vei fra en node til en annen dersom alle kantvektene er like og ikke-negative." },
      { t: "Man er garantert at alle nodene blir besøkt i traverseringen." }
    ]
  },
  {
    id: "o8-16", lecture: 8, theme: 4, practice: true, multi: true, ovNo: "8", oppg: 16, year: 2026, term: "øving 8", support: false,
    title: "Hva gjelder for DFS?", source: SRC_O8,
    text: ["Hva er sant om DFS? Kryss av alle riktige påstander."],
    note: "Flere svar kan være riktige. ",
    options: [
      { t: "Fungerer ikke om grafen har sykler." },
      { t: "Kan brukes til kantklassifisering." },
      { t: "Kan brukes til å finne korteste vei fra en node til en annen dersom alle kantvektene er like og ikke-negative." },
      { t: "Man er garantert at alle nodene blir besøkt i traverseringen." }
    ]
  },
  {
    id: "o8-19", lecture: 8, theme: 7, practice: true, multi: false, ovNo: "8", oppg: 19, year: 2026, term: "øving 8", support: false,
    title: "Legg til en kant i en rettet graf", source: SRC_O8,
    text: ["En rettet graf har n noder og like mange sterke komponenter. Hva skjer med antallet sterke komponenter hvis vi legger til en kant?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "Antallet vil aldri endre seg." },
      { t: "Antallet vil minke med opptil n − 1." },
      { t: "Antallet vil øke med 1." },
      { t: "Antallet vil minke med 1." }
    ]
  },
  {
    id: "o8-20", lecture: 8, theme: 7, practice: true, multi: false, ovNo: "8", oppg: 20, year: 2026, term: "øving 8", support: false,
    title: "Antall sterke komponenter og antall kanter", source: SRC_O8,
    text: ["Vi har en rettet graf med n > 1 noder og m kanter. Hva stemmer om antallet sterke komponenter?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "Hvis m < n − 1, vil antall sterke komponenter alltid være større enn 1." },
      { t: "Hvis m ⩾ n − 1, vil antall sterke komponenter alltid være større enn 1." },
      { t: "Det finnes en konfigurasjon der antallet sterke komponenter er større enn n." },
      { t: "Det finnes en konfigurasjon der antallet sterke komponenter er 0." }
    ]
  },
  {
    id: "o8-23", lecture: 8, theme: 5, practice: true, multi: false, ovNo: "8", oppg: 23, year: 2026, term: "øving 8", support: false,
    title: "Kantklassifisering i et tre", source: SRC_O8,
    text: ["Du kjører kantklassifisering på et tre. Hvilke typer kanter kan du ende opp med?"],
    note: "Alternativene er fra øvingen.",
    options: [
      { t: "Bakoverkanter (back edges)" },
      { t: "Krysskanter (cross edges)" },
      { t: "Tre-kanter (tree edges)" },
      { t: "Foroverkanter (forward edges)" }
    ]
  },
  {
    id: "o8-24", lecture: 8, theme: 5, practice: true, multi: true, ovNo: "8", oppg: 24, year: 2026, term: "øving 8", support: false,
    title: "Kantklassifisering i en DAG", source: SRC_O8,
    text: ["Du kjører kantklassifisering på en rettet asyklisk graf (en DAG). Hvilke typer kanter kan du ende opp med? Kryss av alle riktige."],
    note: "Flere svar kan være riktige. ",
    options: [
      { t: "Krysskanter (cross edges)" },
      { t: "Tre-kanter (tree edges)" },
      { t: "Bakoverkanter (back edges)" },
      { t: "Foroverkanter (forward edges)" }
    ]
  },
  {
    id: "o8-4", lecture: 8, theme: 6, practice: true, multi: true, ovNo: "8", oppg: 4, year: 2026, term: "øving 8", support: false,
    title: "Hvilke sekvenser er topologiske sorteringer?", source: SRC_O8,
    text: ["Hvilke sekvenser er topologiske sorteringer av denne grafen? (Originalfiguren står i øving 8, spørsmål 4.)"],
    figure: <OppgDAG />,
    note: "Flere svar kan være riktige. Løsningen: tre sekvenser er gyldige.",
    options: [
      { t: "⟨4, 5, 6, 1, 3, 2⟩" },
      { t: "⟨3, 4, 5, 6, 1, 2⟩" },
      { t: "⟨4, 5, 1, 6, 3, 2⟩" },
      { t: "⟨3, 4, 5, 1, 2, 6⟩" },
      { t: "⟨3, 1, 2, 4, 5, 6⟩" },
      { t: "⟨4, 5, 6, 3, 2, 1⟩" },
      { t: "⟨4, 3, 5, 1, 6, 2⟩" }
    ]
  },
  {
    id: "o8-5", lecture: 8, theme: 3, practice: true, multi: true, ovNo: "8", oppg: 5, year: 2026, term: "øving 8", support: false,
    title: "Mulige besøksrekkefølger for BFS", source: SRC_O8,
    text: ["Du kjører BFS fra node 1 i grafen i figuren. Nabolistene har tilfeldig rekkefølge. I hvilke rekkefølger kan nodene besøkes? (Originalfiguren står i øving 8, spørsmål 5.)"],
    figure: <OppgBFS />,
    note: "Flere svar kan være riktige. ",
    options: [
      { t: "⟨1, 2, 5, 3, 6, 4⟩" },
      { t: "⟨1, 5, 3, 2, 4, 6⟩" },
      { t: "⟨1, 2, 5, 3, 4, 6⟩" },
      { t: "⟨1, 5, 2, 3, 6, 4⟩" },
      { t: "⟨1, 3, 5, 2, 4, 6⟩" },
      { t: "⟨1, 3, 2, 5, 6, 4⟩" },
      { t: "⟨1, 2, 3, 4, 5, 6⟩" }
    ]
  },
  {
    id: "o8-17", lecture: 8, theme: 7, practice: true, multi: true, ovNo: "8", oppg: 17, year: 2026, term: "øving 8", support: false,
    title: "Den første sterke komponenten som oppdages", source: SRC_O8,
    text: ["Kjør Strongly-Conn-Comp på grafen i figuren. Node A besøkes først. Hvilke noder inngår i den første sterke komponenten som oppdages? (Originalfiguren står i øving 8, spørsmål 17.)"],
    figure: <OppgSCC />,
    note: "Flere svar kan være riktige. ",
    options: [
      { t: "A" },
      { t: "B" },
      { t: "C" },
      { t: "D" },
      { t: "E" },
      { t: "F" },
      { t: "G" },
      { t: "H" }
    ]
  },
  {
    id: "o8-18", lecture: 8, theme: 7, practice: true, multi: false, ovNo: "8", oppg: 18, year: 2026, term: "øving 8", support: false,
    title: "Antall sterke komponenter i grafen", source: SRC_O8,
    text: ["Hvor mange sterke komponenter finnes det i grafen i figuren? (Originalfiguren står i øving 8, spørsmål 18.)"],
    figure: <OppgSCC />,
    note: "Svaralternativene er de fire som er synlige i øvingen. ",
    options: [
      { t: "3" },
      { t: "5" },
      { t: "6" },
      { t: "1" }
    ]
  },
  {
    id: "e24a-8", lecture: 14, theme: 6, year: 2024, term: "5. august 2024", oppg: 8,
    title: "Lengste enkle vei", source: SRC_24A,
    text: ["Du ønsker å finne lengste enkle vei fra node s til node t i en vektet graf. Hvordan kan du gjøre det? Er det tilfeller der metoden ikke vil fungere? Forklar kort."],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "Gang alle vektene med −1 og kjør Bellman-Ford. Metoden feiler hvis en vei fra s til t kan gå gjennom en positiv sykel." },
      { t: "Kjør Dijkstra med vektene som de er. Det virker alltid." },
      { t: "Kjør BFS fra s, siden den finner lengste vei." },
      { t: "Lengste enkle vei finnes i polynomisk tid med Floyd-Warshall." }
    ]
  },
  {
    id: "e24a-11", lecture: 14, theme: 5, year: 2024, term: "5. august 2024", oppg: 11,
    title: "Hva er et nodedekke?", source: SRC_24A,
    text: ["Hva er et nodedekke (vertex cover)?"],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "En delmengde av nodene der minst ett av endepunktene til hver kant er med i delmengden." },
      { t: "En delmengde der alle nodene er med, og ingen kanter går mellom dem." },
      { t: "En mengde kanter som dekker alle nodene, med én kant per node." },
      { t: "En sykel som besøker alle nodene." }
    ]
  },
  {
    id: "e26a-20", lecture: 14, theme: 6, year: 2026, term: "3. august 2026", oppg: 20,
    title: "Spenntre med få løvnoder", source: SRC_26A,
    text: ["Du får oppgitt en sammenhengende, urettet graf G, og vil finne et spenntre for G med så få løvnoder som mulig. Forklar enten hvordan dette kan gjøres effektivt, eller hvorfor det trolig ikke kan gjøres effektivt."],
    note: "Alternativene er skrevet for denne repetisjonen.",
    ownOptions: true,
    options: [
      { t: "Trolig ikke effektivt. Det er NP-hardt, siden en hamiltonsti kan reduseres fra HAM-CYCLE ved å duplisere en node." },
      { t: "Effektivt med MST-Kruskal, med vekt 1 på alle kanter." },
      { t: "Effektivt med BFS fra en vilkårlig node." },
      { t: "Effektivt med DFS, siden DFS alltid gir et spenntre med færrest løvnoder." }
    ]
  }
];

