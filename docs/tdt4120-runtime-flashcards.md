# Kjøretidskort for TDT4120

Oversikten viser de 157 kortene i migrasjonen. Fasitene bygger på Teorems
forelesninger, pensumoppsummering og algoritmebank, kontrollert mot NTNUs
[pensumhefte for 2026](https://algdat.idi.ntnu.no/pensumhefte.pdf) og
[forelesningslysark](https://algdat.idi.ntnu.no/forelesn.html).

Forelesning 2a og 2b er støttestoff hos NTNU. Kortene der følger operasjonene og
eksemplene som behandles i Teorem og på lysarkene. For NP-komplette problemer
gjelder kjøretidene de angitte verifikatorene eller tabellmetoden. Generic-MST
overlater arbeidet med å finne trygge kanter til implementasjonen. De konkrete
variantene er dekket under Kruskal og Prim.

## Innlegging i Supabase

[Importfilen](../database/migrations/20261202_tdt4120_runtime_flashcards.sql)
legger inn 157 rader i den eksisterende `flashcards`-tabellen. Den bruker
`subtopic_id` på samme måte som flashcard-administrasjonen i Teorem.
Oppslaget er avgrenset til eksisterende undertemaer i TDT4120. I dagens
fagstruktur får 131 kort en undertemakobling.

De 26 øvrige kortene er tilgjengelige i «Hele faget». Dette gjelder de to
Bucket-Sort-kortene og kortene fra forelesning 11–14, som mangler en passende
plassering i Supabase. Forelesningsoversikten nedenfor viser hvor de hører til.

Innleggingen kjøres som én transaksjon. Gjentatt kjøring hopper over
eksisterende TDT4120-kort med samme slug eller kort-ID. Dermed beholdes
kort-ID-er, innhold og brukervurderinger. Importen krever ingen
skjemaendring. En godkjent kjøring mot den delte Supabase-databasen gjør
kortene tilgjengelige for brukere med tilgang til faget.

## 1. Algoritmer og kompleksitet (3 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Insertion-Sort | i beste tilfelle | $\Theta(n)$ |
| Insertion-Sort | i gjennomsnitt for en uniformt tilfeldig permutasjon | $\Theta(n^2)$ |
| Insertion-Sort | i verste tilfelle | $\Theta(n^2)$ |

[Lysark for forelesning 1](https://algdat.idi.ntnu.no/lysark/forelesn01.pdf)

## 2a. Datastrukturer (24 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Array access | ved oppslag på en kjent indeks | $\Theta(1)$ |
| Push | på en tabellbasert stakk med ledig plass | $\Theta(1)$ |
| Pop | på en ikke-tom tabellbasert stakk | $\Theta(1)$ |
| Enqueue | i en sirkulær tabellkø med ledig plass | $\Theta(1)$ |
| Dequeue | i en ikke-tom sirkulær tabellkø | $\Theta(1)$ |
| List-Search | i verste tilfelle i en usortert lenket liste | $\Theta(n)$ |
| List-Prepend | i en lenket liste med peker til hodet | $\Theta(1)$ |
| List-Insert | etter en gitt node i en dobbeltlenket liste | $\Theta(1)$ |
| List-Delete | i en dobbeltlenket liste når noden er gitt | $\Theta(1)$ |
| List-Delete | i verste tilfelle i en enkeltlenket liste når noden er gitt og forgjengeren må finnes | $\Theta(n)$ |
| Direct-Address-Search | med direkte adressering | $\Theta(1)$ |
| Direct-Address-Insert | med direkte adressering | $\Theta(1)$ |
| Direct-Address-Delete | med direkte adressering | $\Theta(1)$ |
| Chained-Hash-Insert | når hashfunksjonen tar konstant tid og elementet settes først uten duplikatsjekk | $\Theta(1)$ |
| Chained-Hash-Search | i forventning med uniform hashing og lastfaktor $\alpha=n/m$ | $\Theta(1+\alpha)$ |
| Chained-Hash-Search | i verste tilfelle med konstant tid for hashfunksjonen | $\Theta(n)$ |
| Chained-Hash-Delete | når elementet er gitt, kjeden er dobbeltlenket og hashfunksjonen tar konstant tid | $\Theta(1)$ |
| Perfect hashing | for oppslag i verste tilfelle med et ferdig oppsett for et statisk nøkkelsett | $O(1)$ |
| Table-Insert | amortisert per innsetting når tabellen dobles ved behov | $\Theta(1)$ |
| Table-Insert | for en innsetting som dobler en full tabell med $n$ elementer | $\Theta(n)$ |
| Multipop | for en stakk med $s$ elementer når opptil $k$ elementer fjernes | $\Theta(1+\min(k,s))$ |
| Multipop | amortisert per operasjon i en sekvens med Push, Pop og Multipop fra tom stakk | $O(1)$ |
| Stack-Empty | på en tabellbasert stakk | $\Theta(1)$ |
| Rolling-Hash | på en streng med $n$ tegn når moduloregning tar konstant tid | $\Theta(n)$ |

[Lysark for forelesning 2a](https://algdat.idi.ntnu.no/lysark/forelesn02a.pdf)

## 2b. Problemer og reduksjoner (3 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Is-Sorted | i beste tilfelle for en tabell med $n$ elementer | $\Theta(1)$ |
| Is-Sorted | i verste tilfelle for en tabell med $n$ elementer | $\Theta(n)$ |
| Sorts | i verste tilfelle for å sjekke om en gitt permutasjon sorterer en tabell med $n$ elementer | $\Theta(n)$ |

[Lysark for forelesning 2b](https://algdat.idi.ntnu.no/lysark/forelesn02b.pdf)

## 3. Splitt og hersk (13 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Bisect | i verste tilfelle på en sortert tabell med $n$ elementer | $\Theta(\lg n)$ |
| Bisect′ | i verste tilfelle på en sortert tabell med $n$ elementer | $\Theta(\lg n)$ |
| Merge | når de to sorterte deltabellene har $n$ elementer til sammen | $\Theta(n)$ |
| Merge-Sort | på $n$ elementer med fletting i lineær tid | $\Theta(n\lg n)$ |
| Partition | på en deltabell med $n$ elementer | $\Theta(n)$ |
| Quicksort | i beste tilfelle | $\Theta(n\lg n)$ |
| Quicksort | i gjennomsnitt over uniforme permutasjoner av ulike elementer | $\Theta(n\lg n)$ |
| Quicksort | i verste tilfelle | $\Theta(n^2)$ |
| Randomized-Partition | på en deltabell med $n$ elementer | $\Theta(n)$ |
| Randomized-Quicksort | i forventning med ulike nøkler og uniformt tilfeldig pivot | $\Theta(n\lg n)$ |
| Randomized-Quicksort | i verste tilfelle over pivotvalgene | $\Theta(n^2)$ |
| Bisect | i beste tilfelle på en ikke-tom sortert tabell | $\Theta(1)$ |
| Bisect′ | i beste tilfelle på en ikke-tom sortert tabell | $\Theta(1)$ |

[Lysark for forelesning 3](https://algdat.idi.ntnu.no/lysark/forelesn03.pdf)

## 4. Rangering i lineær tid (10 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Comparison sort | som skarp nedre grense i verste tilfelle for $n$ ulike nøkler | $\Omega(n\lg n)$ |
| Counting-Sort | på $n$ heltall i intervallet $0,\ldots,k$ | $\Theta(n+k)$ |
| Radix-Sort | med $d$ sifre og Counting-Sort på hvert siffer med $k$ mulige verdier | $\Theta(d(n+k))$ |
| Bucket-Sort | i gjennomsnitt når $n$ tall trekkes uavhengig og uniformt fra $[0,1)$ og fordeles i $n$ bøtter | $\Theta(n)$ |
| Bucket-Sort | i verste tilfelle med Insertion-Sort i hver bøtte | $\Theta(n^2)$ |
| Randomized-Select | i forventning med ulike nøkler og uniformt tilfeldig pivot | $\Theta(n)$ |
| Randomized-Select | i verste tilfelle over input og pivotvalg | $\Theta(n^2)$ |
| Select | i verste tilfelle med median av medianer i femmergrupper | $\Theta(n)$ |
| Select | for å finne de $k$ minste av $n$ ulike nøkler i usortert rekkefølge, med ett gjennomløp etter utvelgelsen | $\Theta(n)$ |
| Partition-Around | på en tabell med $n$ elementer når en pivotverdi fra tabellen er oppgitt | $\Theta(n)$ |

[Lysark for forelesning 4](https://algdat.idi.ntnu.no/lysark/forelesn04.pdf)

## 5. Rotfaste trestrukturer (33 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Parent | i en tabellrepresentert binær haug | $\Theta(1)$ |
| Left | i en tabellrepresentert binær haug | $\Theta(1)$ |
| Right | i en tabellrepresentert binær haug | $\Theta(1)$ |
| Max-Heapify | i beste tilfelle | $\Theta(1)$ |
| Max-Heapify | i verste tilfelle fra roten av en binær maks-haug med $n$ noder | $\Theta(\lg n)$ |
| Min-Heapify | i verste tilfelle fra roten av en binær min-haug med $n$ noder | $\Theta(\lg n)$ |
| Build-Max-Heap | med bunn-opp-bygging fra $n$ elementer | $\Theta(n)$ |
| Build-Min-Heap | med bunn-opp-bygging fra $n$ elementer | $\Theta(n)$ |
| Heapsort | i beste tilfelle når like nøkler er tillatt | $\Theta(n)$ |
| Heapsort | i verste tilfelle | $\Theta(n\lg n)$ |
| Heapsort | i gjennomsnitt over uniforme permutasjoner av ulike nøkler | $\Theta(n\lg n)$ |
| Max-Heap-Maximum | i en ikke-tom binær maks-haug | $\Theta(1)$ |
| Min-Heap-Minimum | i en ikke-tom binær min-haug | $\Theta(1)$ |
| Max-Heap-Insert | i verste tilfelle i en binær maks-haug med ledig plass | $\Theta(\lg n)$ |
| Min-Heap-Insert | i verste tilfelle i en binær min-haug med ledig plass | $\Theta(\lg n)$ |
| Max-Heap-Extract-Max | i verste tilfelle i en binær maks-haug | $\Theta(\lg n)$ |
| Min-Heap-Extract-Min | i verste tilfelle i en binær min-haug | $\Theta(\lg n)$ |
| Max-Heap-Increase-Key | i verste tilfelle i en binær maks-haug | $\Theta(\lg n)$ |
| Min-Heap-Decrease-Key | i verste tilfelle i en binær min-haug | $\Theta(\lg n)$ |
| Inorder-Tree-Walk | på et binært tre med $n$ noder | $\Theta(n)$ |
| Tree-Search | i beste tilfelle i et binært søketre | $\Theta(1)$ |
| Tree-Search | i verste tilfelle i et binært søketre med $n$ noder | $\Theta(n)$ |
| Iterative-Tree-Search | i verste tilfelle i et binært søketre med høyde $h$ | $\Theta(h+1)$ |
| Tree-Minimum | i verste tilfelle i et binært søketre med høyde $h$, fra roten | $\Theta(h+1)$ |
| Tree-Maximum | i verste tilfelle i et binært søketre med høyde $h$, fra roten | $\Theta(h+1)$ |
| Tree-Successor | i verste tilfelle i et binært søketre med høyde $h$ | $\Theta(h+1)$ |
| Tree-Predecessor | i verste tilfelle i et binært søketre med høyde $h$ | $\Theta(h+1)$ |
| Tree-Insert | i verste tilfelle i et binært søketre med høyde $h$ | $\Theta(h+1)$ |
| Transplant | i et binært søketre med foreldrepekere når begge nodereferansene er gitt | $\Theta(1)$ |
| Tree-Delete | i verste tilfelle med en gitt node i et binært søketre med høyde $h$ | $\Theta(h+1)$ |
| Tree-Search | i forventning for søk etter en uniformt valgt lagret nøkkel i et binært søketre bygget fra en uniform permutasjon | $\Theta(\lg n)$ |
| Heap-Selection-Sort | i verste tilfelle med binær maks-haug og separat resultattabell | $\Theta(n\lg n)$ |
| Tree-Insert | forventet for siste innsetting i et tomt binært søketre under en uniform permutasjon av $n$ ulike nøkler | $\Theta(\lg n)$ |

[Lysark for forelesning 5](https://algdat.idi.ntnu.no/lysark/forelesn05.pdf)

## 6. Dynamisk programmering (11 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Cut-Rod | uten memoisering for en stav av lengde $n$ | $\Theta(2^n)$ |
| Memoized-Cut-Rod | for en stav av lengde $n$ | $\Theta(n^2)$ |
| Bottom-Up-Cut-Rod | for en stav av lengde $n$ | $\Theta(n^2)$ |
| Extended-Bottom-Up-Cut-Rod | for en stav av lengde $n$ | $\Theta(n^2)$ |
| Print-Cut-Rod-Solution | inkludert Extended-Bottom-Up-Cut-Rod for en stav av lengde $n$ | $\Theta(n^2)$ |
| Print-Cut-Rod-Solution | i verste tilfelle for bare utskriftsfasen, når kuttene for en stav av lengde $n$ er beregnet | $\Theta(n)$ |
| LCS-Length | for sekvenser med lengde $m$ og $n$ | $\Theta(mn)$ |
| Print-LCS | som øvre grense for rekonstruksjon fra en ferdig tabell for lengder $m$ og $n$ | $O(m+n)$ |
| Knapsack | i verste tilfelle uten memoisering med $n$ gjenstander og kapasitet til alle | $\Theta(2^n)$ |
| Knapsack | som øvre grense med memoisering, $n$ gjenstander og positiv heltallskapasitet $W$ | $O(nW)$ |
| Knapsack′ | for $n$ gjenstander og positiv heltallskapasitet $W$ | $\Theta(nW)$ |

[Lysark for forelesning 6](https://algdat.idi.ntnu.no/lysark/forelesn06.pdf)

## 7. Grådighet (6 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Rec-Act-Sel | i verste tilfelle når de $n$ aktivitetene allerede er sortert etter sluttid | $\Theta(n)$ |
| Greedy-Activity-Selector | når de $n$ aktivitetene allerede er sortert etter sluttid | $\Theta(n)$ |
| Greedy-Activity-Selector | inkludert sortering med Merge-Sort etter sluttid for $n$ aktiviteter | $\Theta(n\lg n)$ |
| Fractional knapsack | for $n$ gjenstander når de først sorteres etter verdi per vektenhet med Merge-Sort | $\Theta(n\lg n)$ |
| Huffman | som øvre grense for $n$ symboler med en binær min-haug | $O(n\lg n)$ |
| Decode-PFC | når kodestrengen har $n$ biter og kodetreet er gitt | $\Theta(n)$ |

[Lysark for forelesning 7](https://algdat.idi.ntnu.no/lysark/forelesn07.pdf)

## 8. Traversering av grafer (11 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Adjacency list | i verste tilfelle for å sjekke om en utkant fra $u$ finnes ved å skanne listen til $u$ | $\Theta(1+\deg^+(u))$ |
| Adjacency matrix | for å sjekke én kant når begge nodeindeksene er kjent | $\Theta(1)$ |
| BFS | i verste tilfelle med nabolister | $\Theta(V+E)$ |
| BFS | i verste tilfelle med nabomatrise | $\Theta(V^2)$ |
| DFS | med nabolister | $\Theta(V+E)$ |
| DFS | med nabomatrise | $\Theta(V^2)$ |
| DFS-Visit | med nabolister når alle de $V$ nodene nås i dette kallet og ingen var besøkt på forhånd | $\Theta(V+E)$ |
| Print-Path | som øvre grense med $V$ noder og ferdige forgjengerpekere fra BFS | $O(V)$ |
| Topological-Sort | med DFS på en rettet asyklisk graf med nabolister | $\Theta(V+E)$ |
| Strongly-Conn-Comp | med nabolister | $\Theta(V+E)$ |
| Graph traversal | som øvre grense med nabolister og binær haug, med høyst én prioritetsoppdatering per kant | $O((V+E)\lg V)$ |

[Lysark for forelesning 8](https://algdat.idi.ntnu.no/lysark/forelesn08.pdf)

## 9. Minimale spenntrær (11 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Make-Set | i en skog for disjunkte mengder med union etter rang | $\Theta(1)$ |
| Link | med union etter rang når de to røttene er gitt | $\Theta(1)$ |
| Find-Set | amortisert med union etter rang og pekerkomprimering og $n$ elementer | $O(\alpha(n))$ |
| Union | amortisert med union etter rang og pekerkomprimering og $n$ elementer | $O(\alpha(n))$ |
| Find-Set | som øvre grense for ett enkelt kall med union etter rang, uten å bruke et amortisert argument | $O(\lg n)$ |
| Same-Component | amortisert med ferdig union-find-skog, union etter rang og pekerkomprimering | $O(\alpha(V))$ |
| Connected-Components | som øvre grense med kantliste, union etter rang og pekerkomprimering | $O(V+E\alpha(V))$ |
| MST-Kruskal | som øvre grense på en sammenhengende graf med sammenligningssortering i $O(E\lg E)$ og union-find med rang og pekerkomprimering | $O(E\lg E)$ |
| MST-Prim | som øvre grense med binær haug og nabolister i en sammenhengende graf | $O(E\lg V)$ |
| MST-Prim | som øvre grense med Fibonacci-haug og nabolister | $O(E+V\lg V)$ |
| MST-Prim | med nabomatrise og lineært søk etter neste node i en sammenhengende graf | $\Theta(V^2)$ |

[Lysark for forelesning 9](https://algdat.idi.ntnu.no/lysark/forelesn09.pdf)

## 10. Korteste vei fra én til alle (8 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Initialize-Single-Source | når grafen har $V$ noder | $\Theta(V)$ |
| Relax | for én kant med direkte oppslag av vekt og avstander | $\Theta(1)$ |
| Bellman-Ford | som øvre grense med kantliste og $E\ge 1$ | $O(VE)$ |
| Dag-Shortest-Paths | med nabolister | $\Theta(V+E)$ |
| Dijkstra | i verste tilfelle med nabolister og lineært søk etter minste avstand blant gjenværende noder | $\Theta(V^2+E)$ |
| Dijkstra | som øvre grense med nabolister og en binær haug som initialt inneholder alle nodene | $O((V+E)\lg V)$ |
| Dijkstra | som øvre grense med nabolister og Fibonacci-haug | $O(E+V\lg V)$ |
| Dijkstra | som øvre grense med binær haug og nabolister når alle noder kan nås fra start og $V\ge 2$ | $O(E\lg V)$ |

[Lysark for forelesning 10](https://algdat.idi.ntnu.no/lysark/forelesn10.pdf)

## 11. Korteste vei mellom alle par (4 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| BFS | fra hver av $V$ noder i en uvektet, sammenhengende graf med nabolister | $\Theta(V(V+E))$ |
| Floyd-Warshall | med en $n\times n$ avstandsmatrise | $\Theta(n^3)$ |
| Transitive-Closure | med boolsk matrise og $n$ noder | $\Theta(n^3)$ |
| Print-All-Pairs-Shortest-Path | i verste tilfelle med $n$ noder og ferdig forgjengermatrise | $\Theta(n)$ |

[Lysark for forelesning 11](https://algdat.idi.ntnu.no/lysark/forelesn11.pdf)

## 12. Maksimal flyt (7 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Residual network | for å bygge restnettets nabolister fra et flytnett med $V$ noder og $E$ kanter | $\Theta(V+E)$ |
| BFS | i verste tilfelle for å finne én forøkende sti i restnettet med nabolister | $\Theta(V+E)$ |
| Ford-Fulkerson | som øvre grense når kapasitetene er heltall, $V=O(E)$ og $\lvert f^*\rvert\ge 1$ er maksimal flyt | $O(E\cdot \lvert f^*\rvert)$ |
| Edmonds-Karp | som øvre grense med nabolister når $V=O(E)$ | $O(VE^2)$ |
| Minimum cut | i verste tilfelle for å finne nodesidene fra et ferdig restnett med maksimal flyt og nabolister | $\Theta(V+E)$ |
| Maximum bipartite matching | som øvre grense med Ford-Fulkerson på det vanlige enhetskapasitetsnettet med $V$ noder og $E$ kanter etter reduksjonen | $O(VE)$ |
| Ford-Fulkerson | som øvre grense med rasjonale kapasiteter, $V=O(E)$ og positiv maksimal flyt $\lvert f^*\rvert$, når $D$ er en fellesnevner | $O(ED\lvert f^*\rvert)$ |

[Lysark for forelesning 12](https://algdat.idi.ntnu.no/lysark/forelesn12.pdf)

## 13. NP-kompletthet (4 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| Verify-Short-Path | i verste tilfelle for et sertifikat med $n$ noder og konstant tid per kantoppslag | $\Theta(n)$ |
| Find-Shortest-Path | som øvre grense for lineært terskelsøk med $V$ noder når hvert Find-Path-kall tar $T(V,E)\ge 1$ tid | $O(VT(V,E))$ |
| Verify-Long-Path | i verste tilfelle for et sertifikat med $n$ noder og konstant tid per kantoppslag | $\Theta(n)$ |
| Find-Shortest-Weighted-Path | som øvre grense for antall terskelsøk, med positiv heltallsvekt $w(p)$ som øvre grense | $O(\lg(1+w(p)))$ |

[Lysark for forelesning 13](https://algdat.idi.ntnu.no/lysark/forelesn13.pdf)

## 14. NP-komplette problemer (9 kort)

| Algoritme eller operasjon | Tilfelle og forutsetning | Fasit |
| --- | --- | --- |
| CLIQUE | i verste tilfelle for å sjekke kantene i et sertifikat med $k$ ulike noder og en nabomatrise | $\Theta(k^2)$ |
| VERTEX-COVER | i verste tilfelle for å sjekke alle kantene i en kantliste mot en ferdig markering av valgte noder | $\Theta(1+E)$ |
| HAM-CYCLE | i verste tilfelle for å sjekke en rundtur med $V$ noder, nabomatrise og en boolsk tabell for besøk | $\Theta(V)$ |
| TSP | i verste tilfelle for å kontrollere en oppgitt rundtur med $V$ noder, vektmatrise og en boolsk tabell for besøk | $\Theta(V)$ |
| CIRCUIT-SAT | i verste tilfelle for å evaluere en tilordning i en krets med $n$ porter med konstant antall innganger, gitt i topologisk rekkefølge | $\Theta(n)$ |
| SAT | i verste tilfelle for å evaluere en gitt tilordning i et formeltre med $n$ noder og konstant antall barn per node | $\Theta(n)$ |
| 3-CNF-SAT | i verste tilfelle for å sjekke en gitt tilordning mot $m$ klausuler med tre literaler hver | $\Theta(m)$ |
| SUBSET-SUM | for å summere et sertifikat med $k$ oppgitte, gyldige indekser når hver addisjon tar konstant tid | $\Theta(k)$ |
| SUBSET-SUM | for tabellmetoden når input har $n$ ikke-negative heltall og positivt mål $t$ | $\Theta(nt)$ |

[Lysark for forelesning 14](https://algdat.idi.ntnu.no/lysark/forelesn14.pdf)
