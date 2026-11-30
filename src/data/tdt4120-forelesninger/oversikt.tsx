// Migrert fra TDT4120-artifacten (48-oversikt.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { getLectures } from "./registry";

// ---------- Oversiktssider: første side i hver forelesning (etter mønster fra Oversikt.pdf) ----------
// Hver forelesning har: hva den handler om, spørsmålet den svarer på, og en tabell med begrepene.

export const LEC_OVERVIEW = {
  "1": {
    intro: "Algoritmer er oppskrifter. Vi vil vite hvor raskt de blir når input blir større, og at de alltid gir riktig svar.",
    q: "Hvordan måler vi hvor rask en algoritme er?",
    showQ: true,
    goals: [
      { code: "A1", tema: [3, 4], text: "Forstå bokas pseudokode-konvensjoner" },
      { code: "A2", tema: [1, 2], text: "Kjenne egenskapene til random-access machine-modellen (RAM)" },
      { code: "A3", tema: [1], text: "Kunne definere problem, instans og problemstørrelse" },
      { code: "A4", prio: true, tema: [5], text: "Kunne definere og bruke asymptotisk notasjon, O, Ω, Θ, o og ω" },
      { code: "A5", prio: true, tema: [4], text: "Kunne definere best-case, average-case og worst-case" },
      { code: "A6", prio: true, tema: [4, 5], text: "Forstå at alle av O, Ω, Θ, o og ω kan beskrive best-, worst- og average-case" },
      { code: "A7", prio: true, tema: [3], text: "Forstå løkkeinvarianter og induksjon" },
      { code: "A8", tema: [4], text: "Forstå Insertion-Sort" }
    ],
    note: "Ordinært eksamenspensum. Pensum: innledningen til del I, kap. 1, kap. 2.1–2.2, kap. 3.1–3.2 og innledningen til kap. 25. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "2a": {
    intro: "Her ser vi på hvordan data ligger i minnet, og hvordan vi legger til, finner og fjerner elementer. Valget av datastruktur bestemmer hvor raskt algoritmene blir.",
    q: "Hvilken datastruktur passer til operasjonene vi trenger?",
    goals: [
      { code: "B1", tema: [1, 2], text: "Forstå hvordan tabeller (arrays), matriser, stakker og køer fungerer" },
      { code: "B2", tema: [3], text: "Forstå hvordan lenkede lister fungerer" },
      { code: "B3", prio: true, tema: [4], text: "Forstå hvordan hashtabeller fungerer" },
      { code: "B4", tema: [4], text: "Vite at man for statiske datasett kan ha worst-case O(1) for søk (såkalt perfekt hashing)" },
      { code: "B5", tema: [5], text: "Forstå hvordan tabelldobling (array doubling) fungerer" }
    ],
    note: "Støttelitteratur: pensumheftet side 12 sier at stoffet ikke testes direkte, utover det som dekkes av andre temaer. B1–B5 er likevel læringsmål, og de er undervist her. Kilder: CLRS kap. 10, 11 til 11.3.1 og 16 (s. 460–463). Lysarkene forelesn02a_kort.pdf er kilden for pseudokoden. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "2b": {
    intro: "Her lærer du å skille mellom ulike typer problemer. Mange problemer kan gjøres om til andre problemer, og den ideen bruker vi senere til å vise hvor vanskelige de er.",
    q: "Hvordan beskriver vi problemer, og sammenligner dem?",
    showQ: true,
    goals: [
      { code: "B6", tema: [1], text: "Forstå definisjonene av søkeproblemer, beslutningsproblemer og optimeringsproblemer" },
      { code: "B7", tema: [2], text: "Forstå ulike typer reduksjoner (Turing, Cook, Levin og Karp), og forholdet mellom dem" }
    ],
    note: "Støttelitteratur: appendiks B.1 i pensumheftet. Disse læringsmålene vil ikke bli testet direkte på eksamen, ut over det som dekkes av andre temaer. Forelesningen støtter også A7, C1 og M6, som er undervist i forelesning 1, 3 og 13. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "3": {
    intro: "Her ser vi på splitt og hersk: vi deler et problem i mindre deler, løser delene, og setter sammen svaret. Vi bruker rekurrenser til å beskrive kjøretiden, og lærer metoder for å løse dem.",
    q: "Hvordan løser vi problemer ved å dele dem opp?",
    showQ: true,
    goals: [
      { code: "C1", prio: true, tema: [1], text: "Forstå rekursiv dekomponering og induksjon over delinstanser" },
      { code: "C2", prio: true, tema: [1], text: "Forstå designmetoden divide-and-conquer (splitt og hersk)" },
      { code: "C3", tema: [3], text: "Forstå Bisect og Bisect′(se appendiks D i dette heftet)" },
      { code: "C4", tema: [4], text: "Forstå Merge-Sort" },
      { code: "C5", tema: [5], text: "Forstå Quicksort og Randomized-Quicksort" },
      { code: "C6", prio: true, tema: [2, 6], text: "Kunne løse rekurrenser med substitusjon, rekursjonstrær og masterteoremet" },
      { code: "C7", prio: true, tema: [2], text: "Kunne løse rekurrenser med iterasjonsmetoden (se appendiks C i dette heftet)" }
    ],
    note: "Ordinært eksamenspensum. Pensum: innledningen til del II, kap. 2.3, kap. 4 (innledning og 4.3–4.5), kap. 7, og appendiks C og D i pensumheftet. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  },
  "4": {
    intro: "Hvor raskt kan vi sortere, og når kan vi slå sammenligningsgrensen n lg n?",
    goals: [
      { code: "D1", prio: true, tema: [1], text: "Forstå hvorfor sammenligningsbasert sortering har en worst-case på Ω(n lgn)" },
      { code: "D2", tema: [1], text: "Vite hva en stabil sorteringsalgoritme er" },
      { code: "D3", tema: [4], text: "Forstå Counting-Sort, og hvorfor den er stabil" },
      { code: "D4", prio: true, tema: [5], text: "Forstå Radix-Sort, og hvorfor den trenger en stabil subrutine" },
      { code: "D5", tema: [6], text: "Forstå Bucket-Sort" },
      { code: "D6", tema: [2], text: "Forstå Randomized-Select" },
      { code: "D7", tema: [3], text: "Kjenne til Select (Inkl. å vite at den kan brukes til å finne de k minste elementene med kjøretid O(n).)", merk: "Merk i pensumheftet: Det kreves ikke grundig forståelse av virkemåten til Select." }
    ],
    note: "Pensum: kap. 8 (Sorting in linear time) og kap. 9 (Medians and order statistics). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). ! markerer prioriterte mål i pensumheftet."
  },
  "5": {
    intro: "Her ser vi på trær der hver node har en forelder, og på hauger, som gir raskt tilgang til det største elementet.",
    goals: [
      { code: "E1", prio: true, tema: [3, 4], text: "Forstå hvordan hauger fungerer, inkl. haugegenskapen (the heap property), og hvordan de kan brukes som prioritetskøer (Parent, Left, Right, Max-Heapify, Build-Max-Heap, Heapsort, Max-Heap-Insert, Max-Heap-Extract-Max, Max-Heap-Increase-Key, Max-Heap-Maximum. Også tilsvarende for min-heaps, f.eks. Build-Min-Heap og Min-Heap-Extract-Min.)" },
      { code: "E2", tema: [5], text: "Forstå Heapsort" },
      { code: "E3", tema: [1], text: "Forstå hvordan rotfaste trær kan implementeres med noder og pekere (inkl. med pekere til første barn og neste søsken).", merk: "∗ Kun på lysark, ikke i læreboka." },
      { code: "E4", prio: true, tema: [2], text: "Forstå hvordan binære søketrær fungerer, inkl. binær-søketre-egenskapen (the binary-search-tree property) (Inorder-Tree-Walk, Tree-Search, Iterative-Tree-Search, Tree-Minimum, Tree-Maximum, Tree-Successor, Tree-Predecessor, Tree-Insert, Transplant, Tree-Delete).", merk: "Merk i pensumheftet: Det kreves ikke grundig forståelse av Transplant og Tree-Delete." },
      { code: "E5", tema: [2], text: "Vite at forventet høyde for et tilfeldig binært søketre er Θ(lg n)" },
      { code: "E6", tema: [2], text: "Vite at det finnes søketrær med garantert høyde på Θ(lg n)" }
    ],
    note: "Pensum: innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 og kap. 12. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). ! markerer prioriterte mål i pensumheftet."
  },
  "6": {
    intro: "Her ser vi på dynamisk programmering: vi løser delproblemer én gang, lagrer svaret, og bruker det når vi trenger det igjen.",
    goals: [
      { code: "F1", prio: true, tema: [1], text: "Forstå ideen om en delinstansgraf" },
      { code: "F2", prio: true, tema: [1, 9], text: "Forstå designmetoden dynamisk programmering" },
      { code: "F3", prio: true, tema: [2], text: "Forstå løsning ved memoisering (top-down)" },
      { code: "F4", tema: [3], text: "Forstå løsning ved iterasjon (bottom-up)" },
      { code: "F5", tema: [4, 5, 6], text: "Forstå hvordan man rekonstruerer en løsning fra lagrede beslutninger" },
      { code: "F6", tema: [1], text: "Forstå hva optimal delstruktur er" },
      { code: "F7", tema: [1, 2], text: "Forstå hva overlappende delinstanser er" },
      { code: "F8", tema: [2, 3, 4, 5], text: "Forstå eksemplene stavkapping og LCS" },
      { code: "F9", tema: [6], text: "Forstå løsningen på det binære ryggsekkproblemet (Knapsack, Knapsack′)", merk: "Se appendiks E i pensumheftet." }
    ],
    note: "Pensum: innledningen til del IV, kap. 14.1 og 14.3–14.4, appendiks E. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "7": {
    intro: "Her ser vi på grådige algoritmer: vi tar alltid det som ser best ut akkurat nå, og løser en mindre instans. Det er raskt, men fungerer bare når vi kan vise at det første valget er trygt.",
    goals: [
      { code: "G1", prio: true, tema: [1, 6], text: "Forstå designmetoden grådighet" },
      { code: "G2", prio: true, tema: [1, 2, 3, 4, 5], text: "Forstå grådighetsegenskapen (the greedy-choice property)" },
      { code: "G3", tema: [2, 3], text: "Forstå eksemplene aktivitetsutvelgelse og det kontinuerlige ryggsekkproblemet" },
      { code: "G4", tema: [4], text: "Forstå Huffman og Huffman-koder" }
    ],
    note: "Pensum: kap. 15 i CLRS 4. utgave (innledning og 15.1–15.3). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "8": {
    intro: "Her lærer vi å besøke alle nodene i en graf. Vi bruker bredde-først og dybde-først, og ser hvordan de kan brukes til å finne korteste vei uten vekter, og til å ordne noder etter avhengigheter.",
    q: "Hvordan besøker vi alle noder i en graf?",
    goals: [
      { code: "H1", tema: [1], text: "Forstå hvordan grafer kan implementeres" },
      { code: "H2", tema: [3], text: "Forstå BFS, også for å finne korteste vei uten vekter (Inkl. Print-Path)" },
      { code: "H3", tema: [4], text: "Forstå DFS, parentesteoremet og hvit-sti-teoremet" },
      { code: "H4", tema: [5], text: "Forstå hvordan DFS klassifiserer kanter" },
      { code: "H5", tema: [6], text: "Forstå Topological-Sort" },
      { code: "H6", tema: [7], text: "Forstå Strongly-Connected-Components" },
      { code: "H7", tema: [4], text: "Forstå hvordan DFS kan implementeres med en stakk" },
      { code: "H8", tema: [2, 3, 4], text: "Forstå hva traverseringstrær (som bredde-først- og dybde-først-trær) er" },
      { code: "H9", prio: true, tema: [2], text: "Forstå traversering med vilkårlig prioritetskø" }
    ],
    note: "Pensum: innledningen til del VI, kap. 20 i CLRS 4. utgave (Elementary graph algorithms) og appendiks F i pensumheftet. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "9": {
    intro: "Her ser vi på hvordan vi kobler alle nodene i en vektet graf billigst mulig. Det er et grådig problem: vi velger én kant om gangen, og bare trygge kanter er lov. Kruskal og Prim løser det, og begge bruker en datastruktur som gjør valget raskt.",
    q: "Hvordan kobler vi alle noder med lavest mulig vektsum?",
    goals: [
      { code: "I1", tema: [3], text: "Forstå skog-implementasjonen av disjunkte mengder (Connected-Components, Same-Component, Make-Set, Union, Link, Find-Set)" },
      { code: "I2", tema: [1, 2], text: "Vite hva spenntrær og minimale spenntrær er" },
      { code: "I3", prio: true, tema: [2], text: "Forstå Generic-MST" },
      { code: "I4", tema: [2], text: "Forstå når og hvorfor lette kanter er trygge kanter" },
      { code: "I5", tema: [4, 6], text: "Forstå MST-Kruskal" },
      { code: "I6", tema: [5, 6], text: "Forstå MST-Prim, inkl. kjøretid med Fibonacci-haug", merk: "Det forventes ikke at dere skal vite hvordan Fibonacci-hauger fungerer." }
    ],
    note: "Pensum: kap. 19 i CLRS 4. utgave (innledning, 19.1 og 19.3) og kap. 21 (Minimum spanning trees). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "10": {
    intro: "Her ser vi på hvordan vi finner korteste vei fra én node til alle andre, i vektede grafer. Vi må være forsiktige med negative kanter, og derfor finnes det flere algoritmer. Vi bruker det samme prinsippet i alle tilfellene: RELAX.",
    q: "Hvordan finner vi korteste vei fra én node til alle andre?",
    goals: [
      { code: "J1", tema: [1], text: "Forstå ulike varianter av korteste-vei- eller korteste-sti-problemet (Single-source, single-destination, single-pair, all-pairs)" },
      { code: "J2", tema: [1], text: "Forstå strukturen til korteste-vei-problemet" },
      { code: "J3", tema: [1], text: "Forstå at korteste enkel vei (simple path) kan eksistere selv om en negativ sykel hindrer at korteste vei gjør det" },
      { code: "J4", tema: [1], text: "Forstå reduksjoner mellom korteste enkel vei og lengste enkel vei" },
      { code: "J5", tema: [1, 6], text: "Forstå hvordan man kan representere et korteste-vei-tre" },
      { code: "J6", prio: true, tema: [2], text: "Forstå kant-oppdatering (edge relaxation) og Relax" },
      { code: "J7", tema: [2], text: "Forstå ulike egenskaper ved korteste veier og oppdatering (Triangle inequality, upper-bound property, no-path property, convergence property, path-relaxation property, predecessor-subgraph property)" },
      { code: "J8", tema: [3], text: "Forstå Bellman-Ford" },
      { code: "J9", tema: [4], text: "Forstå Dag-Shortest-Paths" },
      { code: "J10", prio: true, tema: [4], text: "Forstå kobling mellom Dag-Shortest-Paths og dynamisk programmering" },
      { code: "J11", tema: [5, 6], text: "Forstå Dijkstra, inkl. kjøretid med Fibonacci-haug", merk: "Det forventes ikke at dere skal vite hvordan Fibonacci-hauger fungerer." }
    ],
    note: "Pensum: kap. 22 i CLRS 4. utgave (innledning og 22.1–22.3). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. ! markerer prioriterte mål i pensumheftet."
  },
  "11": {
    intro: "Her ser vi på korteste vei mellom alle par av noder. Vi kan kjøre Dijkstra fra hver node, men Floyd-Warshall er ofte enklere og tåler negative kanter.",
    q: "Hvordan finner vi korteste vei mellom alle par av noder?",
    goals: [
      { code: "K1", tema: [4], text: "Forstå forgjengerstrukturen for alle-til-alle-varianten av korteste-vei-problemet (Print-All-Pairs-Shortest-Path)" },
      { code: "K2", tema: [1, 2, 3, 6], text: "Forstå Floyd-Warshall" },
      { code: "K3", tema: [5], text: "Forstå Transitive-Closure" }
    ],
    note: "Pensum: kap. 23 i CLRS 4. utgave (innledning og 23.2). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v), med Z4 prioritert. Matrisemultiplikasjon (23.1) og Johnsons algoritme (23.3) er ikke pensum."
  },
  "12": {
    intro: "Her ser vi på hvor mye vi kan sende gjennom et nettverk. Kantene har kapasiteter, og vi vil finne flyten med størst verdi fra kilden til sluket. Det er et av de viktigste verktøyene i algoritmefaget.",
    goals: [
      { code: "L1", tema: [1], text: "Kunne definere flytnett, flyt og maks-flyt-problemet" },
      { code: "L2", tema: [1], text: "Kunne håndtere antiparallelle kanter og flere kilder og sluk" },
      { code: "L3", prio: true, tema: [2], text: "Kunne definere restnettet til et flytnett med en gitt flyt" },
      { code: "L4", tema: [2], text: "Forstå hvordan man kan oppheve (cancel) flyt" },
      { code: "L5", tema: [2, 3], text: "Forstå hva en forøkende sti (augmenting path) er" },
      { code: "L6", tema: [5], text: "Forstå hva snitt, snitt-kapasitet og minimalt snitt er" },
      { code: "L7", prio: true, tema: [5], text: "Forstå maks-flyt/min-snitt-teoremet" },
      { code: "L8", tema: [3], text: "Forstå Ford-Fulkerson-Method og Ford-Fulkerson" },
      { code: "L9", tema: [4], text: "Forstå Edmonds-Karp-algoritmen (Ford-Fulkerson med BFS)" },
      { code: "L10", tema: [5], text: "Forstå hvordan Ford-Fulkerson kan finne et minimalt snitt" },
      { code: "L11", tema: [6], text: "Forstå hvordan maks-flyt kan finne en maksimum bipartitt matching" },
      { code: "L12", prio: true, tema: [3], text: "Forstå heltallsteoremet (integrality theorem)" },
      { code: "L13", prio: true, tema: [6], text: "Være i stand til å konstruere reduksjoner til maks-flyt-problemet" }
    ],
    note: "Pensum: kap. 24 i CLRS 4. utgave (hele kapitlet: 24.1, 24.2 og 24.3). Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). Dualitet og primal–dual-metoden, Hopcroft-Karp og baseball-eliminasjon er ikke pensum, og er ikke undervist her."
  },
  "13": {
    intro: "Her lærer vi å vurdere hvor vanskelige problemer er. Vi skiller mellom problemer som kan løses raskt, og problemer der vi bare kan sjekke et ja-svar raskt. Mange vanlige problemer ligger i den siste gruppen.",
    goals: [
      { code: "M1", tema: [1], text: "Forstå koding (encoding) av en instans" },
      { code: "M2", tema: [1], text: "Forstå hvorfor løsningen på det binære ryggsekkproblemet ikke er polynomisk" },
      { code: "M3", tema: [1], text: "Forstå forskjellen på konkrete og abstrakte problemer" },
      { code: "M4", tema: [1, 3], text: "Forstå representasjonen av beslutningsproblemer som formelle språk" },
      { code: "M5", tema: [4], text: "Forstå definisjonen av klassene P, NP og co-NP" },
      { code: "M6", tema: [5], text: "Forstå redusibilitets-relasjonen som relativ vanskegrad" },
      { code: "M7", prio: true, tema: [6, 8], text: "Forstå definisjonen av NP-hardhet og NP-kompletthet" },
      { code: "M8", tema: [2, 6], text: "Forstå forholdet mellom NP-hardhet/NP-kompletthet og ulike problemtyper (søkeproblemer, beslutningsproblemer og optimeringsproblemer)" },
      { code: "M9", tema: [6], text: "Forstå den konvensjonelle hypotesen om forholdet mellom P, NP og NPC" },
      { code: "M10", tema: [2], text: "Forstå reduksjon begge veier mellom optimering og terskling" },
      { code: "M11", tema: [2, 8], text: "Forstå reduksjon begge veier mellom søk og beslutning" },
      { code: "M12", tema: [7], text: "Forstå beviset for at CIRCUIT-SAT er NP-komplett", merk: "Det kreves ikke grundig forståelse av NP-kompletthetsbeviset." }
    ],
    note: "Pensum: kap. 34 i CLRS 4. utgave (34.1–34.3), og appendiks E i pensumheftet (ryggsekk). Appendiks B.2 er støttelitteratur. Lysarkene forelesn13.pdf er kilden for pseudokodene. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v). Læringsmålene er original ordlyd fra pensumheftet 2026. Øving 13 står i tema 9."
  },
  "14": {
    intro: "Her ser vi på de NP-komplette problemene som pensum krever, og hvordan vi viser at et nytt problem er NP-komplett. Det gjør vi ved å redusere et kjent NP-komplett problem til det nye, og bevare svaret begge veier.",
    q: "Hvordan viser vi at et problem er like vanskelig som de vanskeligste?",
    goals: [
      { code: "N1", prio: true, tema: [1, 8], text: "Forstå hvordan NP-kompletthet kan bevises ved én reduksjon" },
      { code: "N2", prio: true, tema: [2, 3, 4, 5, 6, 7], text: "Kjenne de NP-komplette problemene CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM" },
      { code: "N3", tema: [2, 3, 4, 5, 6, 7], text: "Forstå NP-kompletthetsbevisene for disse problemene", merk: "Det kreves ikke grundig forståelse av de ulike NP-kompletthetsbevisene." },
      { code: "N4", tema: [7], text: "Forstå at det binære ryggsekkproblemet er NP-hardt" },
      { code: "N5", tema: [7], text: "Forstå at lengste-enkle-vei-problemet er NP-hardt" },
      { code: "N6", tema: [1, 8], text: "Kjenne generelle reduksjonsstrategier og kunne konstruere enkle bevis for NP-hardhet og NP-kompletthet" }
    ],
    note: "Pensum: kap. 34.4 og 34.5 i CLRS 4. utgave. Lysarkene forelesn14.pdf er kilden. Gjelder alle forelesninger: læringsmål Z1–Z10 (pensumheftet, side v)."
  }
};

// Hvilke begreper som hører til hvilket tema (rekkefølge som i temaene; tom liste betyr ingen nye begreper).
export const LEC_MAP = {
  "1": [["Algoritme", "Problem", "Instans"], ["n", "Operasjon", "RAM-modellen"], ["Induksjon", "Løkkeinvariant"], ["Insertion-Sort", "Best-case, worst-case, average-case"], ["O", "Ω", "Θ", "o og ω"], [], []],
  "2a": [["Tabell", "Matrise", "Adresse"], ["Stakk (stack)", "Kø (queue)"], ["Lenket liste"], ["Hashtabell"], ["Tabelldobling", "Amortisert analyse"], [], []],
  "2b": [["Søkeproblem", "Beslutningsproblem", "Optimeringsproblem"], ["Reduksjon"], ["Dekomponering"], []],
  "3": [["Rekursjon", "Divide-and-Conquer"], ["Rekurrens", "Substitusjon", "Rekursjonstre"], ["Binærsøk (Bisect)"], ["Merge-Sort"], ["Quicksort", "Randomized-Quicksort"], ["Masterteoremet"], []],
  "5": [["Rotfestet tre"], ["Binært søketre"], ["Max-Heap", "Min-Heap", "MAX-HEAPIFY"], ["BUILD-MAX-HEAP", "Prioritetskø"], ["Heapsort"], []],
  "6": [["Delinstansgraf", "Optimal delstruktur", "Overlappende delinstanser"], ["Memorisering (top-down)", "Iterasjon (bottom-up)"], ["Stavkapping (Rod-Cutting)", "Rekonstruksjon"], ["LCS"], ["0-1 ryggsekk"], []],
  "7": [["Grådig algoritme", "Grådighetsegenskap"], ["Fraksjonell ryggsekk"], ["Aktivitetsutvelgelse"], ["Huffman-koder"], []],
  "8": [["Nabolister", "Nabomatrise"], ["Generell traversering", "Traverseringstre", "Prioritetskø"], ["BFS (bredde-først)", "Korteste vei uten vekter", "PRINT-PATH"], ["DFS (dybde-først)", "Tidsstempler d og f", "Kantklassifisering", "Bipartitt"], ["DAG", "Topologisk sortering"], ["SCC", "G^T"]],
  "9": [["Spenntre", "MST (minimalt spenntre)", "Korteste-vei-tre"], ["Snitt", "Lett kant", "Trygg kant", "Generic-MST"], ["Disjoint Sets", "Rang", "Stikomprimering"], ["Kruskal"], ["Prim"], ["Kruskal og Prim"], []],
  "10": [["RELAX", "DAG-Shortest-Paths", "Topologisk sortering", "DP-koblingen"], ["Bellman-Ford", "Negativ sykel som kan nås"], ["Dijkstra", "Prim og Dijkstra"], [], [], []],
  "11": [["Korteste vei mellom alle par", "Vektmatrise W", "Avstandsmatrise D"], ["i, j og k", "Tillatt mellomnode"], ["Floyd-Warshall", "Rekurrensen", "Negativ sykel"], ["Forgjengermatrise π", "PRINT-ALL-PAIRS-SHORTEST-PATH"], ["Transitiv lukning"], [], []],
  "12": [["Flytnett", "Kilde og sluk", "Kapasitet", "Antiparallelle kanter"], ["Restkapasitet", "Restnett", "Forøkende sti", "Bakoverkant"], ["Ford-Fulkerson", "Heltallsteoremet"], ["Edmonds-Karp"], ["Minimalt snitt", "Maks-flyt/min-snitt"], ["Bipartitt matching", "Reduksjon til flyt"], ["Kjøretid", "Korrekthet"], [], []],
  "13": [[], ["NP"], ["Polynomisk tid", "Pseudopolynomisk tid"], ["Polynomisk reduksjon"], ["P", "Co-NP", "NP-hard", "P = NP?"], [], ["NP-komplett"], []],
  "14": [["Bevisoppskriften", "Reduksjon"], ["CIRCUIT-SAT", "SAT"], ["3-CNF-SAT"], ["CLIQUE"], ["VERTEX-COVER", "Uavhengig mengde"], ["HAM-CYCLE", "TSP"], ["SUBSET-SUM", "Binært ryggsekkproblem", "Lengste enkle vei"], ["Reduksjonskjeden"], ["Eksamensrepetisjon"]]
};

export const OV_COLORS = ["c-blue", "c-purple", "c-teal", "c-orange", "c-pink", "c-green", "c-amber", "c-sky"];

// Standard for oversiktssiden (fra forelesning 4): læringsmålene fra pensumheftet, med original ordlyd, nummer og
// prioritet (!), og en lenke til temaet der målet undervises. Temaoversikten er ikke gjentatt.
function GoalOverview({ o, L, base }) {
  const titleOf = id => { const t = L.themes.find(x => x.id === id); return t ? t.title : ""; };
  return (
    <div>
      {o.intro && <p className="lead" style={{ marginTop: 6 }}>{o.intro}</p>}
      {o.showQ && o.q && <div className="rule"><b>Spørsmålet vi svarer på:</b> {o.q}</div>}
      <h3>Læringsmål (pensumheftet 2026)</h3>
      <table className="tab goals">
        <colgroup><col style={{ width: "4.5rem" }} /><col /><col style={{ width: "11rem" }} /></colgroup>
        <thead><tr><th>Mål</th><th>Læringsmål</th><th>Tema</th></tr></thead>
        <tbody>
          {o.goals.map(g => (
            <tr key={g.code}>
              <td style={{ fontWeight: 800, whiteSpace: "nowrap" }}>{g.prio ? "! " : ""}{g.code}</td>
              <td>{g.text}{g.merk && <div className="small muted" style={{ marginTop: 3 }}>{g.merk}</div>}</td>
              <td>{g.tema.map(t => <div key={t}><a href={base + "/" + t} style={{ fontWeight: 800, textDecoration: "none" }}>{t}. {titleOf(t)}</a></div>)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {o.note && <p className="small muted" style={{ marginTop: 8 }}>{o.note}</p>}
      <a href={base + "/1"} className="navbtn next" style={{ marginTop: 10 }}>Start med tema 1 ▶</a>
    </div>
  );
}

// Oversikten er temaene: hver rad er et tema, og begrepene i temaet står under. Hele raden kan klikkes.
export function OverviewPage({ lecKey, base }) {
  const o = LEC_OVERVIEW[lecKey];
  const L = getLectures()[lecKey];
  if (!o) return null;
  if (o.goals) return <GoalOverview o={o} L={L} base={base} />;
  const Oversikt = L.oversikt;
  const forklar = {};
  o.rows.forEach(r => { forklar[r[0]] = r[1]; });
  const map = LEC_MAP[lecKey] || [];
  return (
    <div>
      <p className="lead" style={{ marginTop: 6 }}>{o.intro}</p>
      <div className="rule"><b>Spørsmålet vi svarer på:</b> {o.q}</div>
      {Oversikt && <Oversikt />}
      <h3>Temaene i forelesningen</h3>
      <div style={{ overflowX: "auto" }}>
        <table className="tab">
          <thead><tr><th>Tema</th><th>Begreper i temaet</th></tr></thead>
          <tbody>
            {L.themes.map((t, i) => {
              const terms = map[i] || [];
              return (
                <tr key={t.id} onClick={() => { window.location.hash = base + "/" + t.id; }} style={{ cursor: "pointer" }}>
                  <td style={{ minWidth: 170 }}><a href={base + "/" + t.id} style={{ fontWeight: 800, textDecoration: "none" }}>{t.numbered === false ? t.title : t.id + ". " + t.title}</a></td>
                  <td>
                    {terms.length === 0 && <span className="muted small">{t.beskrivelse || "Ingen nye begreper"}</span>}
                    {terms.map((term, k) => (
                      <div key={term} style={{ marginBottom: 4 }}>
                        <b className={OV_COLORS[(i + k) % OV_COLORS.length]}>{term}</b>{forklar[term] ? ": " + forklar[term] : ""}
                      </div>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <a href={base + "/1"} className="navbtn next" style={{ marginTop: 10 }}>Start med tema 1 ▶</a>
    </div>
  );
}

