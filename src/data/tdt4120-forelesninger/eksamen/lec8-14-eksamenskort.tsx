// Migrert fra TDT4120-artifacten (07-lec8-14-eksamenskort.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { SRC_24A, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { OppgDAG, OppgBFS, OppgSCC, OppgSti, OppgUrettet, OppgPuslespill } from "../forelesning-08/lec8-oppgavefigurer";

// Øving 8 (INGInious-arkivet) og løsningsforslaget lf-08.
const SRC_O8 = { oppg: "Øving 8, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026-ARKIV/08", losn: "lf-08 (løsningsforslag til øving 8)" };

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
    id: "e25d-20", lecture: 13, later: "Vurderes på nytt i forelesning 13 eller 14 (NP-status). Flyttet ut av forelesning 8", theme: 4, year: 2025, term: "15. desember 2025", oppg: 20,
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
    id: "e16d-2", lecture: 8, theme: 4, year: 2016, term: "desember 2016", oppg: 2,
    title: "DFS uten rekursjon", source: { oppg: "2016.des.tdt4120.oppg.no.pdf", losn: "2016.des.tdt4120.losn.no.pdf" },
    text: ["I læreboka er dybde-først-søk (DFS) implementert med rekursjon. Det er også mulig å implementere dybde-først-søk uten rekursjon. Hvordan da?"],
    note: "Løsningsforslaget godtar at du nevner stakken. Svaret «med iterasjon» alene gir ingen poeng. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "Med en stakk (LIFO) som holder oppdagede, ubesøkte noder.", ok: true },
      { t: "Med en FIFO-kø, slik som i BFS.", ok: false },
      { t: "Med en prioritetskø, der noden med lavest d tas først.", ok: false },
      { t: "Med en løkke som går gjennom alle nodene én gang, uten å legge noe i en datastruktur.", ok: false }
    ],
    steps: [
      "Rekursjonen bruker kallstakken til å huske hvor vi er. Vi kan lage den samme huskelisten selv.",
      "Legg startnoden på en stakk. Ta ut den nyeste noden, og legg inn de hvite naboene. Den siste som ble lagt inn, besøkes først.",
      "Da får vi samme besøksrekkefølge som DFS-Visit. Bruker vi en FIFO-kø i stedet, blir det BFS."
    ],
    thinking: ["Hvilken node skal besøkes først: den eldste eller den nyeste av dem vi har oppdaget?"],
    traps: [
      { t: "Kø", why: "En FIFO-kø gir BFS. Svaret «kø» er upresist, og gir bare delvis uttelling. Skriv stakk." },
      { t: "Prioritetskø", why: "Det går, men det er en unødvendig komplikasjon. DFS trenger ikke sammenligne prioriteter." }
    ],
    answer: "[[green:Med en stakk (LIFO).]] Den nyeste oppdagede noden besøkes først, og det gir dybde først."
  },
  {
    id: "e17d-1a", lecture: 8, theme: 3, year: 2017, term: "desember 2017", oppg: "1a",
    title: "Traversering for korteste vei uten vekter", source: { oppg: "2017.des.tdt4120.oppg.no.pdf", losn: "2017.des.tdt4120.losn.no.pdf" },
    text: ["Hvilken traverseringsalgoritme i pensum kan brukes til å finne korteste vei i uvektede grafer?"],
    note: "Svaralternativene er laget for kortet. Dijkstra finner også korteste vei uten vekter, men er ikke traverseringen i pensum for dette, og den kommer i forelesning 10.",
    ownOptions: true,
    options: [
      { t: "BFS (bredde-først-søk).", ok: true },
      { t: "DFS (dybde-først-søk).", ok: false },
      { t: "Prims algoritme.", ok: false },
      { t: "Topologisk sortering.", ok: false }
    ],
    steps: [
      "Vi vil besøke nodene etter avstand fra startnoden: først alle som er ett steg unna, så to steg, og så videre.",
      "BFS gjør dette med en FIFO-kø. Da er d = antall kanter fra startnoden, og forgjengerne gir den korteste veien."
    ],
    thinking: ["Hvilken rekkefølge gir at nodene som er nærmest startnoden, besøkes først?"],
    traps: [
      { t: "DFS", why: "DFS går dypt først, og finner ikke nødvendigvis korteste vei." }
    ],
    answer: "[[green:BFS.]] Med en FIFO-kø finner den korteste vei målt i antall kanter."
  },
  {
    id: "e18a-6", lecture: 8, theme: 2, year: 2018, term: "august 2018", oppg: 6,
    title: "BFS med en vilkårlig kø", source: { oppg: "2018.aug.tdt4120.oppg.no.pdf", losn: "2018.aug.tdt4120.losn.no.pdf" },
    text: ["Du prøver å implementere BFS for urettede grafer, men på grunn av en kodefeil er rekkefølgen på nodene i køen din ikke lenger FIFO, men helt vilkårlig. Kan du nå være sikker på å besøke alle nodene? Forklar."],
    note: "Svaralternativene er laget for kortet. Svaret «ja, dersom grafen er sammenhengende» er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "Ja, dersom grafen er sammenhengende.", ok: true },
      { t: "Ja, alltid, fordi køen bare inneholder noder vi har oppdaget.", ok: false },
      { t: "Nei, fordi en vilkårlig rekkefølge hindrer oss i å besøke nodene på ett nivå av gangen.", ok: false },
      { t: "Nei, fordi en vilkårlig rekkefølge gjør at noen noder aldri blir lagt i køen.", ok: false }
    ],
    steps: [
      "En node blir lagt i køen bare når en av nabonodene er besøkt. Rekkefølgen i køen endrer ikke hvilke noder som blir oppdaget.",
      "Hvis en node ikke er besøkt, må minst én av nodene vi har besøkt, ha henne som nabo. Dermed er hun i køen, og blir plukket ut før eller senere.",
      "Derfor er alle nodene besøkt når køen er tom, også med vilkårlig rekkefølge. Det gjelder hvis grafen er sammenhengende. Hvis ikke, får vi bare nodene som kan nås fra startnoden."
    ],
    thinking: ["Må en node som er i køen, bli besøkt, og hva skjer hvis ingen nabo er besøkt?"],
    traps: [
      { t: "Nei, på grunn av rekkefølgen", why: "Rekkefølgen endrer d og π, ikke hvilke noder som besøkes. Det som gjør at en node blir besøkt, er at den er nabo med en besøkt node." },
      { t: "Ja, alltid", why: "Usammenhengende grafer blir ikke besøkt helt, også med FIFO-kø. Startnoden når bare sin komponent." }
    ],
    answer: "[[green:Ja, dersom grafen er sammenhengende.]] Rekkefølgen endrer hvilken node som besøkes først, og hva d og π blir, men ikke hvilke noder som nås."
  },
  {
    id: "e18d-10", lecture: 8, theme: 5, year: 2018, term: "desember 2018", oppg: 10,
    title: "Kanttyper i DFS på en DAG", source: { oppg: "2018.des.tdt4120.oppg.no.pdf", losn: "2018.des.tdt4120.losn.no.pdf" },
    text: ["Din venn Smartnes utfører DFS på en DAG. Hvilke typer kanter kan hun få? Her refererer typer til DFS sin kantklassifisering."],
    note: "Svaralternativene er laget for kortet. Svaret er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "Tre-kanter, forover-kanter og kryss-kanter.", ok: true },
      { t: "Bare tre-kanter.", ok: false },
      { t: "Tre-kanter og bakoverkanter.", ok: false },
      { t: "Alle fire typene, også bakoverkanter.", ok: false }
    ],
    steps: [
      "Bakoverkanter lager en sykel, så de kan ikke finnes i en DAG.",
      "Tre-kanter, forover-kanter og kryss-kanter kan finnes. Det er de tre typene som ikke går til en grå node.",
      "Finner DFS en bakoverkant, er grafen ikke en DAG. Det er derfor kantklassifiseringen kan brukes til å finne sykler."
    ],
    thinking: ["Hvilken kant ville gjort at en node peker tilbake til en node som fortsatt er grå?"],
    traps: [
      { t: "Bakoverkant", why: "En bakoverkant er en kant til en grå node. Den finnes bare i grafer med sykel." }
    ],
    answer: "[[green:Tre-kanter, forover-kanter og kryss-kanter.]] Bakoverkanter finnes ikke i en DAG."
  },
  {
    id: "e19n-4", lecture: 8, theme: 6, year: 2019, term: "november 2019", oppg: 4,
    title: "Hvilken rekkefølge gir Topological-Sort?", source: { oppg: "2019.nov.tdt4120.oppg.no.pdf", losn: "2019.nov.tdt4120.losn.no.pdf" },
    text: ["Vurder følgende utsagn om Topological-Sort: «Nodene sorteres etter synkende starttid (discover-time).» Stemmer dette? Svar ja eller nei og forklar kort."],
    note: "Svaralternativene er laget for kortet. Løsningsforslaget sier at økende sluttid også gir full uttelling, fordi kantene da peker den andre veien.",
    ownOptions: true,
    options: [
      { t: "Nei. Nodene sorteres etter synkende sluttid (finish-time).", ok: true },
      { t: "Ja. Synkende starttid gir alltid en topologisk sortering.", ok: false },
      { t: "Ja, for alle DAG-er er starttiden økende langs kantene.", ok: false },
      { t: "Nei. Topologisk sortering bruker ikke DFS.", ok: false }
    ],
    steps: [
      "En node kan bli oppdaget før en annen, selv om den må komme etter den i sorteringen. Starttiden gir ingen garanti.",
      "Sluttiden er slik at en node med kant til en annen blir ferdig etter den andre. Sorterer vi etter synkende f, kommer kantene fremover.",
      "Derfor er svaret nei: sorteringen er etter synkende sluttid."
    ],
    thinking: ["Hva skjer med f for nodene i en kjede a → b → c?"],
    traps: [
      { t: "Starttid", why: "Start- og sluttid er forskjellige. Starttid er ikke en garanti for at kantene peker fremover." },
      { t: "DFS unødvendig", why: "Topologisk sortering i pensum bruker DFS. Utsagnet om at DFS ikke brukes, er feil." }
    ],
    answer: "[[green:Nei.]] Nodene sorteres etter synkende sluttid (f), ikke starttid (d)."
  },
  {
    id: "e21d-2", lecture: 8, theme: 6, year: 2021, term: "desember 2021", oppg: 2,
    title: "Hva er topologisk sortering?", source: { oppg: "2021.des.tdt4120.oppg.no.pdf", losn: "2021.des.tdt4120.losn.no.pdf" },
    text: ["Hva er topologisk sortering? Forklar kort med egne ord."],
    note: "Samme begrep spørres i 2019 nov. (oppgave 4) og i 2023 des. (oppgave 1d). Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "En rekkefølge av nodene i en DAG, der hver kant peker fra en node til en node som kommer senere i rekkefølgen.", ok: true },
      { t: "En sortering av nodene etter verdi, slik at minste node kommer først.", ok: false },
      { t: "En sortering som bare kan brukes på trær.", ok: false },
      { t: "En rekkefølge der alle nodene har samme antall naboer.", ok: false }
    ],
    steps: [
      "Topologisk sortering gjelder en rettet, asyklisk graf (DAG).",
      "Hver kant u → v skal ha u før v i rekkefølgen. Da peker alle kantene fremover.",
      "Det finnes oftest flere gyldige rekkefølger. DFS kan gi en: sorter etter synkende f."
    ],
    thinking: ["Hva må være sant om to noder som har en kant mellom seg?"],
    traps: [
      { t: "Sortering etter verdi", why: "Det er ikke det samme. Det som avgjør, er kantene, ikke verdiene i nodene." }
    ],
    answer: "[[green:En rekkefølge av nodene i en DAG der alle kanter peker fremover.]] Den kan finnes med DFS ved å sortere etter synkende sluttid."
  },
  {
    id: "e22a-5", lecture: 8, theme: 2, year: 2022, term: "august 2022", oppg: 5,
    title: "BFS, Prim og Dijkstra", source: { oppg: "2022.aug.tdt4120.oppg.no.pdf", losn: "2022.aug.tdt4120.losn.no.pdf" },
    text: ["Diskuter kort likheter og forskjeller mellom BFS, Prim og Dijkstra."],
    note: "Svaralternativene er laget for kortet. Prim og Dijkstra kommer i forelesning 9 og 10. Kortet gjelder ideen om prioritetskø (H9).",
    ownOptions: true,
    options: [
      { t: "Alle tre tar ut noder fra en kø eller prioritetskø. BFS bruker FIFO, mens Prim og Dijkstra prioriterer etter en nøkkel.", ok: true },
      { t: "Alle tre finner korteste vei fra en node til alle andre, også med negative vekter.", ok: false },
      { t: "BFS og Prim er like, fordi begge alltid finner korteste vei.", ok: false },
      { t: "Ingen av dem bruker en mengde av noder som er oppdaget men ikke behandlet.", ok: false }
    ],
    steps: [
      "Felles: en mengde av noder som er oppdaget men ikke behandlet, og en regel for hvilken node som tas ut neste gang.",
      "BFS: prioriteten er avstanden til startnoden, og FIFO-køen gir den implisitt.",
      "Prim: prioriteten er lengden på den letteste kanten til treet som er bygget så langt. Dijkstra: prioriteten er det beste avstandsestimatet så langt."
    ],
    thinking: ["Hva blir prioriteten i hver av de tre, og hvordan endrer den seg underveis?"],
    traps: [
      { t: "Korteste vei med negative vekter", why: "Dijkstra finner ikke alltid korteste vei med negative vekter. Det er en begrensning, og et tema i forelesning 10." }
    ],
    answer: "[[green:Felles kø eller prioritetskø. Forskjellen er hva prioriteten er.]] BFS: avstand. Prim: lett kant. Dijkstra: avstandsestimat."
  },
  {
    id: "e24d-6", lecture: 8, theme: 4, year: 2024, term: "desember 2024", oppg: 6,
    title: "DFS med start i y", source: { oppg: "2024.des.tdt4120.oppg.no.pdf", losn: "2024.des.tdt4120.losn.no.pdf" },
    text: ["Utfør DFS på grafen nedenfor, slik at første kall til DFS-Visit starter i node y. Hva blir v.d og v.f for hver node v?"],
    figure: <OppgSti />,
    note: "Svaret er fra løsningsforslaget, der både første rekke og andre rekke er gitt. Svaralternativene er laget for kortet. Node x er ikke nådd fra y, så den får sitt eget DFS-Visit-kall etterpå.",
    ownOptions: true,
    options: [
      { t: "x.d = 7, y.d = 1, z.d = 2, w.d = 3, og x.f = 8, y.f = 6, z.f = 5, w.f = 4.", ok: true },
      { t: "x.d = 1, y.d = 2, z.d = 3, w.d = 4, og x.f = 8, y.f = 7, z.f = 6, w.f = 5.", ok: false },
      { t: "x.d = 7, y.d = 1, z.d = 2, w.d = 3, og x.f = 4, y.f = 6, z.f = 5, w.f = 8.", ok: false },
      { t: "x.d = 1, y.d = 2, z.d = 3, w.d = 4, og x.f = 4, y.f = 3, z.f = 2, w.f = 1.", ok: false }
    ],
    steps: [
      "DFS-Visit(y) først: y.d = 1. Nabo z er hvit, så z.d = 2. Nabo w er hvit, så w.d = 3.",
      "w har ingen naboer, så w.f = 4. Tilbake i z: z.f = 5. Tilbake i y: y.f = 6.",
      "DFS fortsetter med x, som ennå er hvit: x.d = 7. Naboen y er svart, så ingen nye kall. x.f = 8."
    ],
    thinking: ["Hvilke noder kan nås fra y? Og hvilke noder kan nås fra x?"],
    traps: [
      { t: "Start i x", why: "Oppgaven sier at første kall starter i y. Da blir y.d = 1, og x får tidsstempler sist." }
    ],
    answer: "[[green:x.d = 7, y.d = 1, z.d = 2, w.d = 3; x.f = 8, y.f = 6, z.f = 5, w.f = 4.]]"
  },
  {
    id: "e24a-10", lecture: 8, theme: 1, year: 2024, term: "august 2024", oppg: 10,
    title: "Nabomatrise for en urettet graf", source: { oppg: "2024.aug.tdt4120.oppg.no.pdf", losn: "2024.aug.tdt4120.losn.no.pdf" },
    text: ["Du skal representere grafen i figur 1 som en nabomatrise. Fyll inn 0 og 1 i tabellen."],
    figure: <OppgUrettet />,
    note: "Kortet tar bare raden for node 1. Hele tabellen står i løsningsforslaget. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "0 1 1 1 1", ok: true },
      { t: "0 1 1 0 1", ok: false },
      { t: "1 1 1 1 1", ok: false },
      { t: "0 1 0 1 1", ok: false }
    ],
    steps: [
      "Grafen er urettet, så matrisen er symmetrisk: A[u, v] = A[v, u] = 1 for hver kant.",
      "Node 1 har kanter til 2, 3, 4 og 5. Diagonalen er 0, fordi det ikke er noen løkke på 1.",
      "Raden for 1 er derfor 0 1 1 1 1."
    ],
    thinking: ["Hvor mange 1-tall skal være i raden for node 1, og hvilke kolonner?"],
    traps: [
      { t: "1 1 1 1 1", why: "Diagonalen A[1, 1] er 0. Det er ingen kant fra 1 til seg selv." }
    ],
    answer: "[[green:0 1 1 1 1]] Raden for node 1: kolonnene 2, 3, 4 og 5 er 1."
  },
  {
    id: "e20a-4", lecture: 10, later: "Gjennomgås i forelesning 10 (korteste vei med vekter)", year: 2020, term: "august 2020", oppg: 4,
    title: "BFS på vektede grafer ved å dele kanter", source: { oppg: "2020.aug.tdt4120.oppg.no.pdf", losn: "2020.aug.tdt4120.losn.no.pdf" },
    text: ["Lurvik vil finne korteste vei i en vektet, rettet graf med positive heltallsvekter. Han erstatter hver kant (u, v) med vekt k med en sti ⟨u, x1, …, xk−1, v⟩ med k kanter, og kjører BFS. Hvilke fordeler og ulemper har metoden? Diskuter slektskap med algoritmer i pensum."],
    note: "Kortet tar med hovedpoenget fra løsningsforslaget: ulempen er kjøretiden. Svaralternativene er laget for kortet. Diskusjonen om maksimal flyt med heltallskapasiteter er ikke med her.",
    ownOptions: true,
    options: [
      { t: "Metoden er enkel, men kjøretiden kan bli eksponentiell i størrelsen på vektene, fordi grafen kan få eksponentielt mange noder.", ok: true },
      { t: "Metoden er raskere enn Dijkstra, fordi BFS alltid er lineær.", ok: false },
      { t: "Metoden fungerer bare når alle kantvektene er like.", ok: false },
      { t: "Metoden gir feil svar hvis grafen har sykler.", ok: false }
    ],
    steps: [
      "Kanten (u, v) med vekt k blir en sti med k kanter. Da kan BFS brukes, fordi alle kantene nå veier like mye.",
      "Vekten er et tall, så størrelsen på input er lg k. Men vi lager k − 1 nye noder per kant.",
      "Med store vekter blir grafen eksponentielt større enn input. Derfor er kjøretiden eksponentiell i inputstørrelsen."
    ],
    thinking: ["Hvor mange biter trengs for å skrive ned vekten k, og hvor mange noder må vi lage?"],
    traps: [
      { t: "Raskere enn Dijkstra", why: "BFS er lineær, men den nye grafen er ikke liten. Dijkstra kjører i O((V + E) lg V) på den opprinnelige grafen." }
    ],
    answer: "[[green:Enkel, men eksponentiell kjøretid i størrelsen på vektene.]] Dijkstra (forelesning 10) løser problemet uten å lage nye noder."
  },
  {
    id: "o8-7", lecture: 8, theme: 2, practice: true, multi: false, ovNo: "8", oppg: 7, year: 2026, term: "øving 8", support: false,
    title: "Prioritetskøer i BFS og DFS", source: SRC_O8,
    text: ["Hvilke typer prioritetskøer bruker vi i BFS og i DFS til å holde styr på rekkefølgen vi skal besøke nodene i?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "BFS bruker en kø, mens DFS bruker en stakk.", ok: true },
      { t: "BFS bruker en stakk, mens DFS bruker en kø.", ok: false },
      { t: "Begge bruker en kø.", ok: false },
      { t: "Begge bruker en stakk.", ok: false }
    ],
    steps: [
      "BFS besøker nodene i samme rekkefølge som de oppdages. Det gir en kø: først inn, først ut.",
      "DFS besøker den nyest oppdagede noden først. Det gir en stakk: sist inn, først ut."
    ],
    thinking: ["Hvilken node besøkes først i BFS, og hvilken i DFS, når to nye noder er oppdaget?"],
    traps: [
      { t: "Byttet om", why: "Kø gir BFS og stakk gir DFS. Bytter du, får du feil rekkefølge." }
    ],
    answer: "[[green:BFS bruker en kø, og DFS bruker en stakk.]]"
  },
  {
    id: "o8-8", lecture: 8, theme: 2, practice: true, multi: false, ovNo: "8", oppg: 8, year: 2026, term: "øving 8", support: false,
    title: "Stakk som prioritetskø i BFS", source: SRC_O8,
    text: ["Hva gjør BFS hvis vi bruker en stakk som prioritetskø i algoritmen?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Et dybde-først-søk av nodene som kan nås fra startnoden.", ok: true },
      { t: "Et dybde-først-søk av alle nodene i grafen.", ok: false },
      { t: "Et bredde-først-søk av alle nodene i grafen.", ok: false },
      { t: "Et bredde-først-søk av nodene som kan nås fra startnoden.", ok: false },
      { t: "En topologisk sortering av nodene i grafen.", ok: false }
    ],
    steps: [
      "Stakken gir sist inn, først ut. Den nyest oppdagede noden tas ut først, og det er DFS-oppførsel.",
      "BFS starter fra én node, så vi besøker bare nodene som kan nås fra startnoden. Vi besøker ikke alle nodene i grafen."
    ],
    thinking: ["Hvilken node er på toppen av stakken etter at startnoden er besøkt?"],
    traps: [
      { t: "Alle nodene i grafen", why: "BFS starter fra én node. Den besøker bare det som kan nås derfra." }
    ],
    answer: "[[green:Et dybde-først-søk av nodene som kan nås fra startnoden.]]"
  },
  {
    id: "o8-10", lecture: 8, theme: 1, practice: true, multi: false, ovNo: "8", oppg: 10, year: 2026, term: "øving 8", support: false,
    title: "Minnekompleksitet for nabolister og nabomatrise", source: SRC_O8,
    text: ["Hva er minnekompleksiteten til en graf representert med henholdsvis nabolister og nabomatrise?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Θ(V + E) med nabolister og Θ(V²) med nabomatrise.", ok: true },
      { t: "Θ(E) med nabolister og Θ(V²) med nabomatrise.", ok: false },
      { t: "Θ(V + E) med nabolister og Θ(E) med nabomatrise.", ok: false },
      { t: "Θ(E) med nabolister og Θ(E) med nabomatrise.", ok: false }
    ],
    steps: [
      "Nabolister: én liste per node, så Θ(V). Hver kant lagres to ganger i de to nabolistene, så Θ(E). Til sammen Θ(V + E).",
      "Nabomatrise: én verdi for hvert par av noder, så Θ(V²)."
    ],
    thinking: ["Hvor mange verdier lagres for hver kant i nabolistene, og hvor mange i matrisen?"],
    traps: [
      { t: "Θ(E) for matrisen", why: "Matrisen lagrer alle nodeparene, også dem uten kant. Det gir V², ikke E." }
    ],
    answer: "[[green:Θ(V + E) med nabolister og Θ(V²) med nabomatrise.]]"
  },
  {
    id: "o8-11", lecture: 8, theme: 1, practice: true, multi: false, ovNo: "8", oppg: 11, year: 2026, term: "øving 8", support: false,
    title: "Tidskompleksitet for å sjekke en kant", source: SRC_O8,
    text: ["Du skal sjekke om det finnes en kant (u, v) i en graf. Hva er tidskompleksiteten med henholdsvis nabolister og nabomatrise?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "O(1) med nabolister og O(V) med nabomatrise.", ok: false },
      { t: "O(V) med nabolister og O(1) med nabomatrise.", ok: true },
      { t: "Θ(E) med nabolister og O(1) med nabomatrise.", ok: false },
      { t: "O(1) med nabolister og O(1) med nabomatrise.", ok: false }
    ],
    steps: [
      "Nabolister: vi må gå gjennom hele Adj[u] for å se om v er der. Den kan være lang, så det er O(V).",
      "Nabomatrise: vi slår opp A[u, v] direkte, så det er O(1)."
    ],
    thinking: ["Hvor mange naboer kan u ha, og hvor mange oppslag trengs i matrisen?"],
    traps: [
      { t: "O(1) med nabolister", why: "Nabolister gir ikke direkte oppslag. Vi må lete i listen til u." }
    ],
    answer: "[[green:O(V) med nabolister og O(1) med nabomatrise.]]"
  },
  {
    id: "o8-12", lecture: 8, theme: 3, practice: true, multi: false, ovNo: "8", oppg: 12, year: 2026, term: "øving 8", support: false,
    title: "Flytte brikker med færrest mulig flytt", source: SRC_O8,
    text: ["Et 3 × 3-spill med åtte brikker og én tom rute. Du kan skyve en brikke som er over, under eller ved siden av den tomme ruten inn i den tomme ruten. Målet er en gitt sluttform. Du vil finne ut hvordan man får til dette med færrest mulig flytt. Hvilken algoritme kan du bruke?"],
    figure: <OppgPuslespill />,
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget: hver tilstand er en node, og hvert flytt er en kant.",
    options: [
      { t: "BFS", ok: true },
      { t: "DFS", ok: false },
      { t: "Topologisk sortering", ok: false }
    ],
    steps: [
      "Hver mulige plassering av brikkene er en node. Ett flytt er en kant til neste tilstand.",
      "Vi vil ha færrest mulig flytt, altså korteste vei målt i antall kanter. Det er BFS."
    ],
    thinking: ["Hva måler antall kanter i stien: antall flytt, eller noe annet?"],
    traps: [
      { t: "DFS", why: "DFS finner en vei, men ikke nødvendigvis den korteste. Bare BFS gir færrest kanter, siden den går lagvis." }
    ],
    answer: "[[green:BFS.]] Hver tilstand er en node, og korteste vei i antall kanter er færrest flytt."
  },
  {
    id: "o8-13", lecture: 8, theme: 6, practice: true, multi: false, ovNo: "8", oppg: 13, year: 2026, term: "øving 8", support: false,
    title: "Rekkefølge for emner med forkunnskapskrav", source: SRC_O8,
    text: ["Du skal ta en liste med emner der noen emner er forkunnskap til andre. Du vil ha en rekkefølge der forkunnskapene alltid tas først. Hvilken algoritme passer best?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget: lag en graf der hvert emne er en node, og en kant går fra forkunnskap til emnet.",
    options: [
      { t: "Topologisk sortering", ok: true },
      { t: "BFS", ok: false },
      { t: "DFS", ok: false }
    ],
    steps: [
      "Lag en rettet graf: emnene er noder, og en kant a → b betyr at a er forkunnskap til b. Grafen er en DAG.",
      "En topologisk sortering gir en rekkefølge der alle kanter peker framover. Da er forkunnskapene alltid før emnet."
    ],
    thinking: ["Hvilken rekkefølge gjør at alle kanter peker framover?"],
    traps: [
      { t: "DFS", why: "DFS er en del av metoden, men svaret er den rekkefølgen DFS gir: topologisk sortering." }
    ],
    answer: "[[green:Topologisk sortering.]] Forkunnskapene kommer alltid før emnet som krever dem."
  },
  {
    id: "o8-14", lecture: 8, theme: 4, practice: true, multi: false, ovNo: "8", oppg: 14, year: 2026, term: "øving 8", support: false,
    title: "Hierarki med sjefer", source: SRC_O8,
    text: ["Konglomeratet har en hierarkisk struktur der hver ansatt har én sjef. Du vil at tiden for å sjekke om en ansatt er underordnet en annen skal være konstant. Hvilken algoritme passer best for å lage denne datastrukturen?"],
    note: "Svaralternativene er fra øvingen. Oppgaven er basert på en eksamensoppgave. Fasit er fra løsningsforslaget.",
    options: [
      { t: "DFS", ok: true },
      { t: "BFS", ok: false },
      { t: "Topologisk sortering", ok: false }
    ],
    steps: [
      "Kjør DFS fra toppen. Gi hver ansatt d og f. Da er a en ekte etterkommer av b hvis b.d < a.d og a.f < b.f.",
      "Det er n noder og n − 1 kanter, så DFS tar Θ(n). Sjekken er konstant: sammenlign tidsstemplene."
    ],
    thinking: ["Hva må være sant om tidsstemplene for at a er en etterkommer av b?"],
    traps: [
      { t: "BFS", why: "BFS gir avstander, ikke et intervall som viser at en node ligger inne i en annen. Det trengs d- og f-tider fra DFS." }
    ],
    answer: "[[green:DFS.]] Med d- og f-tider sjekkes etterkommere i konstant tid (parentesteoremet)."
  },
  {
    id: "o8-15", lecture: 8, theme: 3, practice: true, multi: false, ovNo: "8", oppg: 15, year: 2026, term: "øving 8", support: false,
    title: "Hva gjelder for BFS?", source: SRC_O8,
    text: ["Hva er sant om BFS?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Fungerer ikke om grafen har sykler.", ok: false },
      { t: "Kan brukes til å finne korteste vei fra en node til en annen dersom alle kantvektene er like og ikke-negative.", ok: true },
      { t: "Man er garantert at alle nodene blir besøkt i traverseringen.", ok: false }
    ],
    steps: [
      "BFS fungerer med sykler. Den besøker hver node én gang.",
      "Med like og ikke-negative kantvekter gir korteste vei i antall kanter også korteste vei i vekt.",
      "BFS starter fra én node, så nodene som ikke kan nås fra den, blir ikke besøkt."
    ],
    thinking: ["Blir alle nodene besøkt, hvis grafen ikke er sammenhengende?"],
    traps: [
      { t: "Sykler", why: "Sykler stopper ikke BFS, fordi hver node bare oppdages én gang." }
    ],
    answer: "[[green:Den kan brukes til korteste vei når alle kantvektene er like og ikke-negative.]]"
  },
  {
    id: "o8-16", lecture: 8, theme: 4, practice: true, multi: true, ovNo: "8", oppg: 16, year: 2026, term: "øving 8", support: false,
    title: "Hva gjelder for DFS?", source: SRC_O8,
    text: ["Hva er sant om DFS? Kryss av alle riktige påstander."],
    note: "Flere svar kan være riktige. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Fungerer ikke om grafen har sykler.", ok: false },
      { t: "Kan brukes til kantklassifisering.", ok: true },
      { t: "Kan brukes til å finne korteste vei fra en node til en annen dersom alle kantvektene er like og ikke-negative.", ok: false },
      { t: "Man er garantert at alle nodene blir besøkt i traverseringen.", ok: true }
    ],
    steps: [
      "DFS fungerer med sykler. En bakoverkant viser nettopp at det er en sykel.",
      "Kantklassifisering bruker de fire kanttypene, og det gjør DFS.",
      "Den ytre løkken starter en DFS-Visit fra hver hvit node, så alle nodene blir besøkt.",
      "DFS finner ikke korteste vei, fordi den kan gå en lang vei først."
    ],
    thinking: ["Hva gjør den ytre løkken i DFS, og hvorfor er det viktig for alle nodene?"],
    traps: [
      { t: "Korteste vei", why: "DFS kan gå en omvei, og den finner ikke korteste vei. Det er BFS som gjør det når kantene er like." }
    ],
    answer: "[[green:Kan brukes til kantklassifisering, og alle nodene blir besøkt.]]"
  },
  {
    id: "o8-19", lecture: 8, theme: 7, practice: true, multi: false, ovNo: "8", oppg: 19, year: 2026, term: "øving 8", support: false,
    title: "Legg til en kant i en rettet graf", source: SRC_O8,
    text: ["En rettet graf har n noder og like mange sterke komponenter. Hva skjer med antallet sterke komponenter hvis vi legger til en kant?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Antallet vil aldri endre seg.", ok: false },
      { t: "Antallet vil minke med opptil n − 1.", ok: true },
      { t: "Antallet vil øke med 1.", ok: false },
      { t: "Antallet vil minke med 1.", ok: false }
    ],
    steps: [
      "En ny kant kan lukke en sykel mellom flere komponenter, og da slås de sammen.",
      "Er grafen en sti med n komponenter, og vi legger til kanten fra enden til starten, blir alt én komponent. Det er n − 1 færre.",
      "Men hvis den nye kanten ikke lukker en sykel, endres ingenting. Antallet kan altså gå ned med opptil n − 1, men aldri opp."
    ],
    thinking: ["Kan en ny kant dele en sterk komponent?"],
    traps: [
      { t: "Øke med 1", why: "En ny kant kan ikke dele en komponent. Den kan bare slå sammen komponenter." }
    ],
    answer: "[[green:Antallet kan minke med opptil n − 1.]]"
  },
  {
    id: "o8-20", lecture: 8, theme: 7, practice: true, multi: false, ovNo: "8", oppg: 20, year: 2026, term: "øving 8", support: false,
    title: "Antall sterke komponenter og antall kanter", source: SRC_O8,
    text: ["Vi har en graf med n > 1 noder og m kanter. Hva stemmer om antallet sterke komponenter?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Hvis m < n − 1, vil antall sterke komponenter alltid være større enn 1.", ok: true },
      { t: "Hvis m ⩾ n − 1, vil antall sterke komponenter alltid være større enn 1.", ok: false },
      { t: "Det finnes en konfigurasjon der antallet sterke komponenter er større enn n.", ok: false },
      { t: "Det finnes en konfigurasjon der antallet sterke komponenter er 0.", ok: false }
    ],
    steps: [
      "Alle noder ligger i minst én komponent, og det er minst én komponent. Det er høyst n komponenter.",
      "For at alt skal være én komponent, må alle nodene være med i en sykel. Det krever minst n kanter, og i hvert fall n − 1.",
      "Med færre enn n − 1 kanter kan ikke alle være i en sykel, så det er mer enn én komponent. Med m ⩾ n − 1 er det ikke nødvendigvis mer enn én."
    ],
    thinking: ["Hvor mange kanter trengs minst for at alle nodene skal være i én sykel?"],
    traps: [
      { t: "m ⩾ n − 1", why: "Med n − 1 kanter kan vi lage en sykel med alle nodene, og da er det én komponent. Det er ikke alltid mer enn én." }
    ],
    answer: "[[green:Hvis m < n − 1, er det alltid mer enn én sterk komponent.]]"
  },
  {
    id: "o8-23", lecture: 8, theme: 5, practice: true, multi: false, ovNo: "8", oppg: 23, year: 2026, term: "øving 8", support: false,
    title: "Kantklassifisering i et tre", source: SRC_O8,
    text: ["Du kjører kantklassifisering på et tre. Hvilke typer kanter kan du ende opp med?"],
    note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Bakoverkanter (back edges)", ok: false },
      { t: "Krysskanter (cross edges)", ok: false },
      { t: "Tre-kanter (tree edges)", ok: true },
      { t: "Foroverkanter (forward edges)", ok: false }
    ],
    steps: [
      "Det er bare én sti mellom to noder i et tre. Når DFS går til en node, er den hvit, så kanten blir en trekant.",
      "Ingen andre kanter kan finnes, fordi det ville gitt en annen sti eller en sykel."
    ],
    thinking: ["Hva må være sant om en kant i et tre, når den første gangen blir sjekket?"],
    traps: [
      { t: "Forover-kant", why: "En forover-kant går til en node som allerede er besøkt. I et tre finnes det ikke andre veier fram." }
    ],
    answer: "[[green:Bare tre-kanter.]]"
  },
  {
    id: "o8-24", lecture: 8, theme: 5, practice: true, multi: true, ovNo: "8", oppg: 24, year: 2026, term: "øving 8", support: false,
    title: "Kantklassifisering i en DAG", source: SRC_O8,
    text: ["Du kjører kantklassifisering på en rettet asyklisk graf (en DAG). Hvilke typer kanter kan du ende opp med? Kryss av alle riktige."],
    note: "Flere svar kan være riktige. Fasit er fra løsningsforslaget.",
    options: [
      { t: "Krysskanter (cross edges)", ok: true },
      { t: "Tre-kanter (tree edges)", ok: true },
      { t: "Bakoverkanter (back edges)", ok: false },
      { t: "Foroverkanter (forward edges)", ok: true }
    ],
    steps: [
      "En DAG har ingen sykler, og en bakoverkant lager en sykel. Derfor finnes det ingen bakoverkanter.",
      "De tre andre typene kan finnes i en DAG."
    ],
    thinking: ["Hva betyr en bakoverkant for grafen?"],
    traps: [
      { t: "Bakoverkant", why: "En bakoverkant er en kant til en grå node, og det betyr en sykel. En DAG har ingen sykler." }
    ],
    answer: "[[green:Tre-kanter, forover-kanter og kryss-kanter.]] Ingen bakoverkanter."
  },
  {
    id: "o8-4", lecture: 8, theme: 6, practice: true, multi: true, ovNo: "8", oppg: 4, year: 2026, term: "øving 8", support: false,
    title: "Hvilke sekvenser er topologiske sorteringer?", source: SRC_O8,
    text: ["Hvilke sekvenser er topologiske sorteringer av denne grafen? (Originalfiguren står i øving 8, spørsmål 4.)"],
    figure: <OppgDAG />,
    note: "Flere svar kan være riktige. Fasit er fra løsningsforslaget: tre sekvenser er gyldige.",
    options: [
      { t: "⟨4, 5, 6, 1, 3, 2⟩", ok: false },
      { t: "⟨3, 4, 5, 6, 1, 2⟩", ok: true },
      { t: "⟨4, 5, 1, 6, 3, 2⟩", ok: false },
      { t: "⟨3, 4, 5, 1, 2, 6⟩", ok: true },
      { t: "⟨3, 1, 2, 4, 5, 6⟩", ok: false },
      { t: "⟨4, 5, 6, 3, 2, 1⟩", ok: false },
      { t: "⟨4, 3, 5, 1, 6, 2⟩", ok: true }
    ],
    steps: [
      "En sekvens er en topologisk sortering når hver kant u → v har u før v i sekvensen.",
      "⟨4, 5, 6, 1, 3, 2⟩ og ⟨4, 5, 1, 6, 3, 2⟩ feiler: 3 → 1, men 1 står før 3.",
      "⟨3, 1, 2, 4, 5, 6⟩ feiler: 4 → 1, men 1 står før 4.",
      "⟨4, 5, 6, 3, 2, 1⟩ feiler: 1 → 2, men 2 står før 1.",
      "De tre gyldige er ⟨3, 4, 5, 6, 1, 2⟩, ⟨3, 4, 5, 1, 2, 6⟩ og ⟨4, 3, 5, 1, 6, 2⟩."
    ],
    thinking: ["Sjekk hver kant mot sekvensen: står u før v?"],
    traps: [
      { t: "Bare første kant", why: "Sekvensen må oppfylle alle kantene, ikke bare de første du sjekker." }
    ],
    answer: "[[green:⟨3, 4, 5, 6, 1, 2⟩, ⟨3, 4, 5, 1, 2, 6⟩ og ⟨4, 3, 5, 1, 6, 2⟩.]]"
  },
  {
    id: "o8-5", lecture: 8, theme: 3, practice: true, multi: true, ovNo: "8", oppg: 5, year: 2026, term: "øving 8", support: false,
    title: "Mulige besøksrekkefølger for BFS", source: SRC_O8,
    text: ["Du kjører BFS fra node 1 i grafen i figuren. Nabolistene har tilfeldig rekkefølge. I hvilke rekkefølger kan nodene besøkes? (Originalfiguren står i øving 8, spørsmål 5.)"],
    figure: <OppgBFS />,
    note: "Flere svar kan være riktige. Fasit er fra løsningsforslaget.",
    options: [
      { t: "⟨1, 2, 5, 3, 6, 4⟩", ok: true },
      { t: "⟨1, 5, 3, 2, 4, 6⟩", ok: true },
      { t: "⟨1, 2, 5, 3, 4, 6⟩", ok: true },
      { t: "⟨1, 5, 2, 3, 6, 4⟩", ok: false },
      { t: "⟨1, 3, 5, 2, 4, 6⟩", ok: false },
      { t: "⟨1, 3, 2, 5, 6, 4⟩", ok: true },
      { t: "⟨1, 2, 3, 4, 5, 6⟩", ok: false }
    ],
    steps: [
      "Etter 1 ligger {2, 3, 5} i køen, i en rekkefølge som avhenger av nabolisten til 1. Alle seks rekkefølger starter med 1 og fortsetter med en permutasjon av 2, 3 og 5.",
      "Nodene 4 og 6 oppdages fra 2, 3 og 5. Rekkefølgen mellom dem avhenger av hvilken av 2, 3 og 5 som besøkes først.",
      "⟨1, 2, 3, 4, 5, 6⟩ er ugyldig: 5 oppdages fra 1 før 4 oppdages fra 2, så 5 besøkes før 4.",
      "⟨1, 5, 2, 3, 6, 4⟩ er ugyldig: 5 oppdager 4 før 2 oppdager 6, så 4 står i køen foran 6 og besøkes først.",
      "⟨1, 3, 5, 2, 4, 6⟩ er ugyldig på samme måte: 3 oppdager 6 før 5 oppdager 4, så 6 besøkes før 4.",
      "De fire gyldige er ⟨1, 2, 5, 3, 6, 4⟩, ⟨1, 5, 3, 2, 4, 6⟩, ⟨1, 2, 5, 3, 4, 6⟩ og ⟨1, 3, 2, 5, 6, 4⟩."
    ],
    thinking: ["Hvilke noder er i køen etter at node 1 er besøkt? Og hva blir lagt til etter hver av dem?"],
    traps: [
      { t: "⟨1, 2, 3, 4, 5, 6⟩", why: "Det er tallrekkefølgen, ikke BFS-rekkefølgen. 5 oppdages fra 1, så den må besøkes før 4." }
    ],
    answer: "[[green:⟨1, 2, 5, 3, 6, 4⟩, ⟨1, 5, 3, 2, 4, 6⟩, ⟨1, 2, 5, 3, 4, 6⟩ og ⟨1, 3, 2, 5, 6, 4⟩.]]"
  },
  {
    id: "o8-17", lecture: 8, theme: 7, practice: true, multi: true, ovNo: "8", oppg: 17, year: 2026, term: "øving 8", support: false,
    title: "Den første sterke komponenten som oppdages", source: SRC_O8,
    text: ["Kjør Strongly-Conn-Comp på grafen i figuren. Node A besøkes først. Hvilke noder inngår i den første sterke komponenten som oppdages? (Originalfiguren står i øving 8, spørsmål 17.)"],
    figure: <OppgSCC />,
    note: "Flere svar kan være riktige. Fasit er fra løsningsforslaget.",
    options: [
      { t: "A", ok: true },
      { t: "B", ok: true },
      { t: "C", ok: false },
      { t: "D", ok: false },
      { t: "E", ok: false },
      { t: "F", ok: true },
      { t: "G", ok: true },
      { t: "H", ok: false }
    ],
    steps: [
      "Den første komponenten som oppdages, er den med høyest f. Når A besøkes først, får A høyest f i sin komponent.",
      "A → B → G → F → A er en sykel, så A, B, F og G er i samme sterke komponent.",
      "C, D, E og H er ikke i sykelen, så de er egne komponenter."
    ],
    thinking: ["Hvilke noder kan nås fra A, og kan alle av dem nå tilbake til A?"],
    traps: [
      { t: "C eller H", why: "C og H er på veien mot D, men det finnes ingen vei tilbake til C eller H fra A." }
    ],
    answer: "[[green:A, B, F og G.]] Sykelen A → B → G → F → A er den første komponenten."
  },
  {
    id: "o8-18", lecture: 8, theme: 7, practice: true, multi: false, ovNo: "8", oppg: 18, year: 2026, term: "øving 8", support: false,
    title: "Antall sterke komponenter i grafen", source: SRC_O8,
    text: ["Hvor mange sterke komponenter finnes det i grafen i figuren? (Originalfiguren står i øving 8, spørsmål 18.)"],
    figure: <OppgSCC />,
    note: "Svaralternativene er de fire som er synlige i øvingen. Fasit er fra løsningsforslaget.",
    options: [
      { t: "3", ok: false },
      { t: "5", ok: true },
      { t: "6", ok: false },
      { t: "1", ok: false }
    ],
    steps: [
      "Sykelen A → B → G → F → A er én komponent: {A, B, F, G}.",
      "C, D, E og H er hver for seg, fordi det ikke er noen sykel som inneholder dem.",
      "Det gir fem komponenter: {A, B, F, G}, {C}, {D}, {E} og {H}."
    ],
    thinking: ["Hvilke noder kan nå tilbake til seg selv?"],
    traps: [
      { t: "6", why: "Det ville vært riktig hvis A, B, F og G var fire egne komponenter. Men de ligger i én sykel." }
    ],
    answer: "[[green:5 sterke komponenter: {A, B, F, G}, {C}, {D}, {E} og {H}.]]"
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

