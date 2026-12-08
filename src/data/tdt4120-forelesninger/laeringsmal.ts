// Felles datakilde for læringsmålene i TDT4120, med ordlyden fra pensumheftet 2026 (pensumheftet 2026, side ii–v og forelesningsoversiktene).
// Brukes av oversiktssidene, temasidene (LaeringsmalForTema) og pensumoppsummeringen. Ingen andre kopier skal finnes.
// Prioritet: «!» i pensumheftet står foran målet, og markeres her med prio: true.
// Merk: merk-feltet er pensumheftets «Merk:»-tekst. temaer er tema-nummerene i forelesningen der målet undervises.
// Kategorier: X = overordnede mål, Y = forkunnskaper (anbefalt, i hovedsak selvstudium), Z = mål som gjelder alle algoritmer,
// datastrukturer og problemer, og de øvrige tallene er ordinære læringsmål. Støttelitteratur (2a og 2b) er ikke ordinært eksamenspensum.

export type Laeringsmal = {
  kode: string;
  tekst: string;
  gruppe?: string;
  prio?: boolean;
  merk?: string;
  temaer?: number[];
};

export const OVERORDNEDE_MAL: Laeringsmal[] = [
  { kode: "X1", tekst: "Et bredt spekter av etablerte algoritmer og datastrukturer", gruppe: "Dere skal ha kunnskap om" },
  { kode: "X2", tekst: "Klassiske algoritmiske problemer med kjente effektive løsninger", gruppe: "Dere skal ha kunnskap om" },
  { kode: "X3", tekst: "Komplekse problemer uten kjente effektive løsninger", gruppe: "Dere skal ha kunnskap om" },
  { kode: "X4", tekst: "Analysere algoritmers korrekthet og effektivitet", gruppe: "Dere skal kunne" },
  { kode: "X5", tekst: "Formulere problemer så de kan løses av algoritmer", gruppe: "Dere skal kunne" },
  { kode: "X6", tekst: "Konstruere nye effektive algoritmer", gruppe: "Dere skal kunne", prio: true },
  { kode: "X7", tekst: "Å bruke eksisterende algoritmer og programvare på nye problemer", gruppe: "Dere skal være i stand til" },
  { kode: "X8", tekst: "Å utvikle nye løsninger på praktiske algoritmiske problemstillinger", gruppe: "Dere skal være i stand til" },
];

export const FORKUNNSKAPER: Laeringsmal[] = [
  { kode: "Y1", tekst: "Kjenne til begreper rundt monotone funksjoner", gruppe: "Dere bør" },
  { kode: "Y2", tekst: "Kjenne til notasjonene ⌈x⌉, ⌊x⌋, n! og a mod n", gruppe: "Dere bør" },
  { kode: "Y3", tekst: "Vite hva polynomer er", gruppe: "Dere bør" },
  { kode: "Y4", tekst: "Kjenne grunnleggende potensregning", gruppe: "Dere bør" },
  { kode: "Y5", tekst: "Ha noe kunnskap om grenseverdier", gruppe: "Dere bør" },
  { kode: "Y6", tekst: "Være godt kjent med logaritmer med ulike grunntall", gruppe: "Dere bør", prio: true },
  { kode: "Y7", tekst: "Kjenne enkel sannsynlighetsregning, indikatorvariable og forventning", gruppe: "Dere bør" },
  { kode: "Y8", tekst: "Ha noe kjennskap til rekkesummer (se også side 17 i dette heftet)", gruppe: "Dere bør" },
  { kode: "Y9", tekst: "Beherske helt grunnleggende mengdelære", gruppe: "Dere bør" },
  { kode: "Y10", tekst: "Kjenne grunnleggende terminologi for relasjoner, ordninger og funksjoner", gruppe: "Dere bør" },
  { kode: "Y11", tekst: "Kjenne grunnleggende terminologi for og egenskaper ved grafer og trær", gruppe: "Dere bør" },
  { kode: "Y12", tekst: "Kjenne til enkel kombinatorikk, som permutasjoner og kombinasjoner", gruppe: "Dere bør" },
];

export const GENERELLE_MAL: Laeringsmal[] = [
  { kode: "Z1", tekst: "Kjenne den formelle definisjonen av det generelle problemet den løser", gruppe: "Læringsmål for hver algoritme" },
  { kode: "Z2", tekst: "Kjenne til eventuelle tilleggskrav den stiller for å være korrekt", gruppe: "Læringsmål for hver algoritme" },
  { kode: "Z3", tekst: "Vite hvordan den oppfører seg; kunne utføre algoritmen, trinn for trinn", gruppe: "Læringsmål for hver algoritme" },
  { kode: "Z4", tekst: "Forstå korrekthetsbeviset; hvordan og hvorfor virker algoritmen egentlig?", gruppe: "Læringsmål for hver algoritme", prio: true },
  { kode: "Z5", tekst: "Kjenne til eventuelle styrker eller svakheter, sammenlignet med andre", gruppe: "Læringsmål for hver algoritme" },
  { kode: "Z6", tekst: "Kjenne kjøretidene under ulike omstendigheter, og forstå utregningen", gruppe: "Læringsmål for hver algoritme" },
  { kode: "Z7", tekst: "Forstå algoritmene (jf. mål Z01–Z06) for de ulike operasjonene på strukturen", gruppe: "Læringsmål for hver datastruktur" },
  { kode: "Z8", tekst: "Forstå hvordan strukturen representeres i minnet", gruppe: "Læringsmål for hver datastruktur" },
  { kode: "Z9", tekst: "Kunne angi presist hva input er", gruppe: "Læringsmål for hvert problem" },
  { kode: "Z10", tekst: "Kunne angi presist hva output er og hvilke egenskaper det må ha", gruppe: "Læringsmål for hvert problem" },
];

export const LAERINGSMAL_PER_FORELESNING: Record<string, Laeringsmal[]> = {
  "1": [
  { kode: "A1", tekst: "Forstå bokas pseudokode-konvensjoner", temaer: [3, 4] },
  { kode: "A2", tekst: "Kjenne egenskapene til random-access machine-modellen (RAM)", temaer: [1, 2] },
  { kode: "A3", tekst: "Kunne definere problem, instans og problemstørrelse", temaer: [1] },
  { kode: "A4", tekst: "Kunne definere og bruke asymptotisk notasjon, O, Ω, Θ, o og ω", prio: true, temaer: [5] },
  { kode: "A5", tekst: "Kunne definere best-case, average-case og worst-case", prio: true, temaer: [4] },
  { kode: "A6", tekst: "Forstå at alle av O, Ω, Θ, o og ω kan beskrive best-, worst-og average-case", prio: true, temaer: [4, 5] },
  { kode: "A7", tekst: "Forstå løkkeinvarianter og induksjon", prio: true, temaer: [3] },
  { kode: "A8", tekst: "Forstå Insertion-Sort", temaer: [4] },
  ],
  "2a": [
  { kode: "B1", tekst: "Forstå hvordan tabeller (arrays), matriser, stakker og køer fungerer", temaer: [1, 2] },
  { kode: "B2", tekst: "Forstå hvordan lenkede lister fungerer", temaer: [3] },
  { kode: "B3", tekst: "Forstå hvordan hashtabeller fungerer", prio: true, temaer: [4] },
  { kode: "B4", tekst: "Vite at man for statiske datasett kan ha worst-case O(1) for søk (såkalt perfekt hashing)", temaer: [4] },
  { kode: "B5", tekst: "Forstå hvordan tabelldobling (array doubling) fungerer", temaer: [5] },
  ],
  "2b": [
  { kode: "B6", tekst: "Forstå definisjonene av søkeproblemer, beslutningsproblemer og optimeringsproblemer", temaer: [1] },
  { kode: "B7", tekst: "Forstå ulike typer reduksjoner (Turing, Cook, Levin og Karp), og forholdet mellom dem", temaer: [2] },
  ],
  "3": [
  { kode: "C1", tekst: "Forstå rekursiv dekomponering og induksjon over delinstanser", prio: true, temaer: [1] },
  { kode: "C2", tekst: "Forstå designmetoden divide-and-conquer (splitt og hersk)", prio: true, temaer: [1] },
  { kode: "C3", tekst: "Forstå Bisect og Bisect′ (se appendiks D i dette heftet)", temaer: [3] },
  { kode: "C4", tekst: "Forstå Merge-Sort", temaer: [4] },
  { kode: "C5", tekst: "Forstå Quicksort og Randomized-Quicksort", temaer: [5] },
  { kode: "C6", tekst: "Kunne løse rekurrenser med substitusjon, rekursjonstrær og masterteoremet", prio: true, temaer: [2, 6] },
  { kode: "C7", tekst: "Kunne løse rekurrenser med iterasjonsmetoden (se appendiks C i dette heftet)", prio: true, temaer: [2] },
  ],
  "4": [
  { kode: "D1", tekst: "Forstå hvorfor sammenligningsbasert sortering har en worst-case på Ω(nlgn)", prio: true, temaer: [1] },
  { kode: "D2", tekst: "Vite hva en stabil sorteringsalgoritme er", temaer: [1] },
  { kode: "D3", tekst: "Forstå Counting-Sort, og hvorfor den er stabil", temaer: [4] },
  { kode: "D4", tekst: "Forstå Radix-Sort, og hvorfor den trenger en stabil subrutine", prio: true, temaer: [5] },
  { kode: "D5", tekst: "Forstå Bucket-Sort", temaer: [6] },
  { kode: "D6", tekst: "Forstå Randomized-Select", temaer: [2] },
  { kode: "D7", tekst: "Kjenne til Select (Inkl. å vite at den kan brukes til å finne de k minste elementene med kjøretid O(n).)", merk: "Det kreves ikke grundig forståelse av virkemåten til Select.", temaer: [3] },
  ],
  "5": [
  { kode: "E1", tekst: "Forstå hvordan hauger fungerer, inkl. haugegenskapen (the heap property), og hvordan de kan brukes som prioritetskøer (Parent, Left, Right, Max-Heapify, Build-Max-Heap, Heapsort, Max-Heap-Insert, Max-Heap-Extract-Max, Max-Heap-Increase-Key, Max-Heap-Maximum. Også tilsvarende for min-heaps, f.eks., Build-Min-Heap og Min-Heap-Extract-Min.)", prio: true, temaer: [3, 4] },
  { kode: "E2", tekst: "Forstå Heapsort", temaer: [5] },
  { kode: "E3", tekst: "Forstå hvordan rotfaste trær kan implementeres med noder og pekere (inkl. med pekere til første barn og neste søsken)", merk: "Kun på lysark, ikke i læreboka.", temaer: [1] },
  { kode: "E4", tekst: "Forstå hvordan binære søketrær fungerer, inkl. binær-søketre-egenskapen (the binary-search-tree property) (Inorder-Tree-Walk, Tree-Search, Iterative-Tree-Search, Tree-Minimum, Tree-Maximum, Tree-Successor, Tree-Predecessor, Tree-Insert, Transplant, Tree-Delete)", prio: true, merk: "Det kreves ikke grundig forståelse av Transplant og Tree-Delete.", temaer: [2] },
  { kode: "E5", tekst: "Vite at forventet høyde for et tilfeldig binært søketre er Θ(lg n)", temaer: [2] },
  { kode: "E6", tekst: "Vite at det finnes søketrær med garantert høyde på Θ(lg n)", temaer: [2] },
  ],
  "6": [
  { kode: "F1", tekst: "Forstå ideen om en delinstansgraf", prio: true, temaer: [1, 2, 3] },
  { kode: "F2", tekst: "Forstå designmetoden dynamisk programmering", prio: true, temaer: [3, 7] },
  { kode: "F3", tekst: "Forstå løsning ved memoisering (top-down)", prio: true, temaer: [2, 3] },
  { kode: "F4", tekst: "Forstå løsning ved iterasjon (bottom-up)", temaer: [2, 3] },
  { kode: "F5", tekst: "Forstå hvordan man rekonstruerer en løsning fra lagrede beslutninger", temaer: [2, 4, 5] },
  { kode: "F6", tekst: "Forstå hva optimal delstruktur er", temaer: [1] },
  { kode: "F7", tekst: "Forstå hva overlappende delinstanser er", temaer: [2, 3] },
  { kode: "F8", tekst: "Forstå eksemplene stavkapping og LCS", temaer: [2, 4] },
  { kode: "F9", tekst: "Forstå løsningen på det binære ryggsekkproblemet (appendiks E i dette heftet) (Knapsack, Knapsack′)", temaer: [5] },
  ],
  "7": [
  { kode: "G1", tekst: "Forstå designmetoden grådighet", prio: true, temaer: [1, 6] },
  { kode: "G2", tekst: "Forstå grådighetsegenskapen (the greedy-choice property)", prio: true, temaer: [1, 2, 3, 4] },
  { kode: "G3", tekst: "Forstå eksemplene aktivitetsutvelgelse og det kontinuerlige ryggsekkproblemet", temaer: [2, 3] },
  { kode: "G4", tekst: "Forstå Huffman og Huffman-koder", temaer: [4] },
  ],
  "8": [
  { kode: "H1", tekst: "Forstå hvordan grafer kan implementeres", temaer: [1] },
  { kode: "H2", tekst: "Forstå BFS, også for å finne korteste vei uten vekter (Inkl. Print-Path)", temaer: [3] },
  { kode: "H3", tekst: "Forstå DFS, parentesteoremet og hvit-sti-teoremet", temaer: [4] },
  { kode: "H4", tekst: "Forstå hvordan DFS klassifiserer kanter", temaer: [5] },
  { kode: "H5", tekst: "Forstå Topological-Sort", temaer: [6] },
  { kode: "H6", tekst: "Forstå Strongly-Connected-Components", temaer: [7] },
  { kode: "H7", tekst: "Forstå hvordan DFS kan implementeres med en stakk", temaer: [4] },
  { kode: "H8", tekst: "Forstå hva traverseringstrær (som bredde-først-og dybde-først-trær) er", temaer: [2, 3, 4] },
  { kode: "H9", tekst: "Forstå traversering med vilkårlig prioritetskø", prio: true, temaer: [2] },
  ],
  "9": [
  { kode: "I1", tekst: "Forstå skog-implementasjonen av disjunkte mengder (Connected-Components, Same-Component, Make-Set, Union, Link, Find-Set)", temaer: [3] },
  { kode: "I2", tekst: "Vite hva spenntrær og minimale spenntrær er", temaer: [1, 2] },
  { kode: "I3", tekst: "Forstå Generic-MST", prio: true, temaer: [2] },
  { kode: "I4", tekst: "Forstå når og hvorfor lette kanter er trygge kanter", temaer: [2] },
  { kode: "I5", tekst: "Forstå MST-Kruskal", temaer: [4, 6] },
  { kode: "I6", tekst: "Forstå MST-Prim, inkl. kjøretid med Fibonacci-haug", merk: "Det forventes ikke at dere skal vite hvordan Fibonacci-hauger fungerer.", temaer: [5, 6] },
  ],
  "10": [
  { kode: "J1", tekst: "Forstå ulike varianter av korteste-vei-eller korteste-sti-problemet (Single-source, single-destination, single-pair, all-pairs)", temaer: [1] },
  { kode: "J2", tekst: "Forstå strukturen til korteste-vei-problemet", temaer: [1] },
  { kode: "J3", tekst: "Forstå at korteste enkle vei (simple path) kan eksistere selv om en negativ sykel for-hindrer at korteste vei gjør det", temaer: [1] },
  { kode: "J4", tekst: "Forstå reduksjoner mellom korteste enkle vei og lengste enkle vei", temaer: [1] },
  { kode: "J5", tekst: "Forstå hvordan man kan representere et korteste-vei-tre", temaer: [1, 6] },
  { kode: "J6", tekst: "Forstå kant-oppdatering (edge relaxation) og Relax", prio: true, temaer: [2] },
  { kode: "J7", tekst: "Forstå ulike egenskaper ved korteste veier og oppdatering (Triangle inequality, upper-bound property, no-path property, convergence property, path-relaxation property, predecessor-subgraph property)", temaer: [2] },
  { kode: "J8", tekst: "Forstå Bellman-Ford", temaer: [4] },
  { kode: "J9", tekst: "Forstå Dag-Shortest-Paths", temaer: [3] },
  { kode: "J10", tekst: "Forstå kobling mellom Dag-Shortest-Paths og dynamisk programmering", prio: true, temaer: [3] },
  { kode: "J11", tekst: "Forstå Dijkstra, inkl. kjøretid med Fibonacci-haug", merk: "Det forventes ikke at dere skal vite hvordan Fibonacci-hauger fungerer.", temaer: [5, 6] },
  ],
  "11": [
  { kode: "K1", tekst: "Forstå forgjengerstrukturen for alle-til-alle-varianten av korteste-vei-problemet (Print-All-Pairs-Shortest-Path)", temaer: [4] },
  { kode: "K2", tekst: "Forstå Floyd-Warshall", temaer: [1, 2, 3, 6] },
  { kode: "K3", tekst: "Forstå Transitive-Closure", temaer: [5] },
  ],
  "12": [
  { kode: "L1", tekst: "Kunne definere flytnett, flyt og maks-flyt-problemet", temaer: [1] },
  { kode: "L2", tekst: "Kunne håndtere antiparallelle kanter og flere kilder og sluk", temaer: [1] },
  { kode: "L3", tekst: "Kunne definere restnettet til et flytnett med en gitt flyt", prio: true, temaer: [2] },
  { kode: "L4", tekst: "Forstå hvordan man kan oppheve (cancel) flyt", temaer: [2] },
  { kode: "L5", tekst: "Forstå hva en forøkende sti (augmenting path) er", temaer: [2, 3] },
  { kode: "L6", tekst: "Forstå hva snitt, snitt-kapasitet og minimalt snitt er", temaer: [5] },
  { kode: "L7", tekst: "Forstå maks-flyt/min-snitt-teoremet", prio: true, temaer: [5] },
  { kode: "L8", tekst: "Forstå Ford-Fulkerson-Method og Ford-Fulkerson", temaer: [3] },
  { kode: "L9", tekst: "Forstå Edmonds-Karp-algoritmen (Ford-Fulkerson med BFS)", temaer: [4] },
  { kode: "L10", tekst: "Forstå hvordan Ford-Fulkerson kan finne et minimalt snitt", temaer: [5] },
  { kode: "L11", tekst: "Forstå hvordan maks-flyt kan finne en maksimum bipartitt matching", temaer: [6] },
  { kode: "L12", tekst: "Forstå heltallsteoremet (integrality theorem)", prio: true, temaer: [3] },
  { kode: "L13", tekst: "Være i stand til å konstruere reduksjoner til maks-flyt-problemet", prio: true, temaer: [6] },
  ],
  "13": [
  { kode: "M1", tekst: "Forstå koding (encoding) av en instans", temaer: [1] },
  { kode: "M2", tekst: "Forstå hvorfor løsningen på det binære ryggsekkproblemet ikke er polynomisk", temaer: [1] },
  { kode: "M3", tekst: "Forstå forskjellen på konkrete og abstrakte problemer", temaer: [1] },
  { kode: "M4", tekst: "Forstå representasjonen av beslutningsproblemer som formelle språk", temaer: [1, 2] },
  { kode: "M5", tekst: "Forstå definisjonen av klassene P, NP og co-NP", temaer: [2] },
  { kode: "M6", tekst: "Forstå redusibilitets-relasjonen som relativ vanskegrad", temaer: [1] },
  { kode: "M7", tekst: "Forstå definisjonen av NP-hardhet og NP-kompletthet", prio: true, temaer: [3] },
  { kode: "M8", tekst: "Forstå forholdet mellom NP-hardhet/NP-kompletthet og ulike problemtyper (søkeproblemer, beslutningsproblemer og optimeringsproblemer)", temaer: [4] },
  { kode: "M9", tekst: "Forstå den konvensjonelle hypotesen om forholdet mellom P, NP og NPC", temaer: [3] },
  { kode: "M10", tekst: "Forstå reduksjon begge veier mellom optimering og terskling", temaer: [4] },
  { kode: "M11", tekst: "Forstå reduksjon begge veier mellom søk og beslutning", temaer: [4] },
  { kode: "M12", tekst: "Forstå beviset for at CIRCUIT-SAT er NP-komplett", merk: "Det kreves ikke grundig forståelse av NP-kompletthetsbeviset.", temaer: [5] },
  ],
  "14": [
  { kode: "N1", tekst: "Forstå hvordan NP-kompletthet kan bevises ved én reduksjon", prio: true, temaer: [10] },
  { kode: "N2", tekst: "Kjenne de NP-komplette problemene CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM", prio: true, temaer: [10, 1, 2, 3, 4, 5, 6, 7, 8] },
  { kode: "N3", tekst: "Forstå NP-kompletthetsbevisene for disse problemene", merk: "Det kreves ikke grundig forståelse av de ulike NP-kompletthetsbevisene.", temaer: [1, 2, 3, 4, 5, 6, 7, 8] },
  { kode: "N4", tekst: "Forstå at det binære ryggsekkproblemet er NP-hardt", temaer: [8] },
  { kode: "N5", tekst: "Forstå at lengste-enkle-vei-problemet er NP-hardt", temaer: [6] },
  { kode: "N6", tekst: "Kjenne generelle reduksjonsstrategier og kunne konstruere enkle bevis for NP-hardhet og NP-kompletthet", temaer: [10] },
  ],
};

// Alle læringsmål i ett oppslag, for å finne et mål fra koden (for eksempel «E4»).
export const ALLE_LAERINGSMAL: Laeringsmal[] = [
  ...OVERORDNEDE_MAL,
  ...FORKUNNSKAPER,
  ...GENERELLE_MAL,
  ...Object.values(LAERINGSMAL_PER_FORELESNING).flat(),
];

export function finnMal(kode: string): Laeringsmal | undefined {
  return ALLE_LAERINGSMAL.find(m => m.kode === kode);
}

// Læringsmålene som undervises i ett tema i en forelesning (tomt for generelle mål og repetisjon).
export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL_PER_FORELESNING[lecKey] || []).filter(m => (m.temaer || []).includes(temaId));
}
