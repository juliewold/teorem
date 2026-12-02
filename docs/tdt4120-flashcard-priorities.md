# Prioritering av TDT4120-flashcards

Prioriteringen er en leseplan. Alle kort er fortsatt tilgjengelige. Jeg ga høyest vekt til kjøretider som trengs for å sammenligne metoder eller utlede kjøretiden til en større algoritme. Typiske oppgaver i eksamensarkivet ble brukt til å skille sentrale metoder fra beslektede detaljer.

- **Grunnleggende.** Hovedalgoritmer og kostnader som går igjen i analyser av sortering, dynamisk programmering, grafer og flyt. Fordelen med Fibonacci-haug er inkludert fordi pensumheftet nevner den uttrykkelig for Prim og Dijkstra. Pseudopolynomisk tid er med fordi den knytter dynamisk programmering til NP-pensum.
- **Utvidet.** Vanlige alternative implementasjoner, rekonstruksjon, representasjoner og verifikatorer. Dette bygger videre på hovedanalysene, for eksempel hvordan nabomatrise endrer prisen på graftraversering.
- **Avansert.** Spesifikke hjelpeoperasjoner, avleggere av hovedanalysene og deler av støttestoffet. Klassen beskriver eksamensprioritet. En enkel pekeroperasjon kan derfor ligge her.

Kilder er [pensumheftet 2026](https://algdat.idi.ntnu.no/pensumhefte.pdf), [forelesningslysarkene](https://algdat.idi.ntnu.no/forelesn.html), samt [eksamensarkivet med løsningsforslag](https://algdat.idi.ntnu.no/eksamen.html). Teorems pensumkontroller gir konkrete oppgaveeksempler. Desember 2024 oppgave 6 og august 2026 oppgave 17 illustrerer DFS og topologisk sortering. Desember 2024 oppgave 7 bruker flytnett. NP-oppgavene fra november 2019 (oppgave 17) og august 2026 (oppgave 20) gir kontekst for reduksjoner og modellering, mens de spesifikke verifikatorkostnadene er støtte til denne analysen. Eksamenene vekter problemforståelse og utledning i tillegg til å kjenne en kjøretid.

## Grunnleggende (59 kort)

| Forelesning | Kjøretid som testes | Fasit |
| --- | --- | --- |
| 1 | Hva er kjøretiden til Insertion-Sort i beste tilfelle? | $\Theta(n)$ |
| 1 | Hva er kjøretiden til Insertion-Sort i gjennomsnitt for en uniformt tilfeldig permutasjon? | $\Theta(n^2)$ |
| 1 | Hva er kjøretiden til Insertion-Sort i verste tilfelle? | $\Theta(n^2)$ |
| 3 | Hva er kjøretiden til Bisect i verste tilfelle på en sortert tabell med $n$ elementer? | $\Theta(\lg n)$ |
| 3 | Hva er kjøretiden til Merge når de to sorterte deltabellene har $n$ elementer til sammen? | $\Theta(n)$ |
| 3 | Hva er kjøretiden til Merge-Sort på $n$ elementer med fletting i lineær tid? | $\Theta(n\lg n)$ |
| 3 | Hva er kjøretiden til Partition på en deltabell med $n$ elementer? | $\Theta(n)$ |
| 3 | Hva er kjøretiden til Quicksort i beste tilfelle? | $\Theta(n\lg n)$ |
| 3 | Hva er kjøretiden til Quicksort i gjennomsnitt over uniforme permutasjoner av ulike elementer? | $\Theta(n\lg n)$ |
| 3 | Hva er kjøretiden til Quicksort i verste tilfelle? | $\Theta(n^2)$ |
| 3 | Hva er kjøretiden til Randomized-Quicksort i forventning med ulike nøkler og uniformt tilfeldig pivot? | $\Theta(n\lg n)$ |
| 4 | Hva er den skarpe nedre grensen for sammenligningssortering i verste tilfelle med $n$ ulike nøkler? | $\Omega(n\lg n)$ |
| 4 | Hva er kjøretiden til Counting-Sort på $n$ heltall i intervallet $0,\ldots,k$? | $\Theta(n+k)$ |
| 4 | Hva er kjøretiden til Radix-Sort med $d$ sifre og Counting-Sort på hvert siffer med $k$ mulige verdier? | $\Theta(d(n+k))$ |
| 4 | Hva er kjøretiden til Bucket-Sort i gjennomsnitt når $n$ tall trekkes uavhengig og uniformt fra $[0,1)$ og fordeles i $n$ bøtter? | $\Theta(n)$ |
| 4 | Hva er kjøretiden til Randomized-Select i forventning med ulike nøkler og uniformt tilfeldig pivot? | $\Theta(n)$ |
| 4 | Hva er kjøretiden til Select i verste tilfelle med median av medianer i femmergrupper? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Max-Heapify i verste tilfelle fra roten av en binær maks-haug med $n$ noder? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Build-Max-Heap med bunn-opp-bygging fra $n$ elementer? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Heapsort i verste tilfelle? | $\Theta(n\lg n)$ |
| 5 | Hva er kjøretiden til Max-Heap-Insert i verste tilfelle i en binær maks-haug med ledig plass? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Max-Heap-Extract-Max i verste tilfelle i en binær maks-haug? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Max-Heap-Increase-Key i verste tilfelle i en binær maks-haug? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Inorder-Tree-Walk på et binært tre med $n$ noder? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Tree-Search i verste tilfelle i et binært søketre med $n$ noder? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Tree-Insert i verste tilfelle i et binært søketre med høyde $h$? | $\Theta(h+1)$ |
| 6 | Hva er kjøretiden til Cut-Rod uten memoisering for en stav av lengde $n$? | $\Theta(2^n)$ |
| 6 | Hva er kjøretiden til Memoized-Cut-Rod for en stav av lengde $n$? | $\Theta(n^2)$ |
| 6 | Hva er kjøretiden til Bottom-Up-Cut-Rod for en stav av lengde $n$? | $\Theta(n^2)$ |
| 6 | Hva er kjøretiden til LCS-Length for sekvenser med lengde $m$ og $n$? | $\Theta(mn)$ |
| 6 | Hva er kjøretiden til Knapsack i verste tilfelle uten memoisering med $n$ gjenstander og kapasitet til alle? | $\Theta(2^n)$ |
| 6 | Hva er kjøretiden til Knapsack′ for $n$ gjenstander og positiv heltallskapasitet $W$? | $\Theta(nW)$ |
| 7 | Hva er kjøretiden til Greedy-Activity-Selector når de $n$ aktivitetene allerede er sortert etter sluttid? | $\Theta(n)$ |
| 7 | Hva er kjøretiden til Greedy-Activity-Selector inkludert sortering med Merge-Sort etter sluttid for $n$ aktiviteter? | $\Theta(n\lg n)$ |
| 7 | Hva er kjøretiden til Fractional knapsack for $n$ gjenstander når de først sorteres etter verdi per vektenhet med Merge-Sort? | $\Theta(n\lg n)$ |
| 7 | Hva er kjøretiden til Huffman som øvre grense for $n$ symboler med en binær min-haug? | $O(n\lg n)$ |
| 8 | Hva er kjøretiden til BFS i verste tilfelle med nabolister? | $\Theta(V+E)$ |
| 8 | Hva er kjøretiden til DFS med nabolister? | $\Theta(V+E)$ |
| 8 | Hva er kjøretiden til Topological-Sort med DFS på en rettet asyklisk graf med nabolister? | $\Theta(V+E)$ |
| 8 | Hva er kjøretiden til Strongly-Conn-Comp med nabolister? | $\Theta(V+E)$ |
| 9 | Hva er den strammeste oppgitte øvre grensen for kjøretiden til Find-Set amortisert med union etter rang og pekerkomprimering og $n$ elementer? | $O(\alpha(n))$ |
| 9 | Hva er den strammeste oppgitte øvre grensen for kjøretiden til Union amortisert med union etter rang og pekerkomprimering og $n$ elementer? | $O(\alpha(n))$ |
| 9 | Hva er kjøretiden til MST-Kruskal som øvre grense på en sammenhengende graf med sammenligningssortering i $O(E\lg E)$ og union-find med rang og pekerkomprimering? | $O(E\lg E)$ |
| 9 | Hva er kjøretiden til MST-Prim som øvre grense med binær haug og nabolister i en sammenhengende graf? | $O(E\lg V)$ |
| 9 | Hva er kjøretiden til MST-Prim som øvre grense med Fibonacci-haug og nabolister? | $O(E+V\lg V)$ |
| 10 | Hva er kjøretiden til Relax for én kant med direkte oppslag av vekt og avstander? | $\Theta(1)$ |
| 10 | Hva er kjøretiden til Bellman-Ford som øvre grense med kantliste og $E\ge 1$? | $O(VE)$ |
| 10 | Hva er kjøretiden til Dag-Shortest-Paths med nabolister? | $\Theta(V+E)$ |
| 10 | Hva er kjøretiden til Dijkstra som øvre grense med nabolister og en binær haug som initialt inneholder alle nodene? | $O((V+E)\lg V)$ |
| 10 | Hva er kjøretiden til Dijkstra som øvre grense med nabolister og Fibonacci-haug? | $O(E+V\lg V)$ |
| 11 | Hva er kjøretiden til Floyd-Warshall med en $n\times n$ avstandsmatrise? | $\Theta(n^3)$ |
| 11 | Hva er kjøretiden til Transitive-Closure med boolsk matrise og $n$ noder? | $\Theta(n^3)$ |
| 12 | Hva er kjøretiden til Residual network for å bygge restnettets nabolister fra et flytnett med $V$ noder og $E$ kanter? | $\Theta(V+E)$ |
| 12 | Hva er kjøretiden til BFS i verste tilfelle for å finne én forøkende sti i restnettet med nabolister? | $\Theta(V+E)$ |
| 12 | Hva er kjøretiden til Ford-Fulkerson som øvre grense når kapasitetene er heltall, $V=O(E)$ og $\lvert f^*\rvert\ge 1$ er maksimal flyt? | $O(E\cdot \lvert f^*\rvert)$ |
| 12 | Hva er kjøretiden til Edmonds-Karp som øvre grense med nabolister når $V=O(E)$? | $O(VE^2)$ |
| 12 | Hva er kjøretiden til Maximum bipartite matching som øvre grense med Ford-Fulkerson på det vanlige enhetskapasitetsnettet med $V$ noder og $E$ kanter etter reduksjonen? | $O(VE)$ |
| 13 | Hva er kjøretiden til Verify-Short-Path i verste tilfelle for et sertifikat med $n$ noder og konstant tid per kantoppslag? | $\Theta(n)$ |
| 14 | Hva er kjøretiden til SUBSET-SUM for tabellmetoden når input har $n$ ikke-negative heltall og positivt mål $t$? | $\Theta(nt)$ |

## Utvidet (63 kort)

| Forelesning | Kjøretid som testes | Fasit |
| --- | --- | --- |
| 2a | Hva er kjøretiden til Array access ved oppslag på en kjent indeks? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Push på en tabellbasert stakk med ledig plass? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Pop på en ikke-tom tabellbasert stakk? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Enqueue i en sirkulær tabellkø med ledig plass? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Dequeue i en ikke-tom sirkulær tabellkø? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til List-Search i verste tilfelle i en usortert lenket liste? | $\Theta(n)$ |
| 2a | Hva er kjøretiden til List-Delete i en dobbeltlenket liste når noden er gitt? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Chained-Hash-Search i forventning med uniform hashing og lastfaktor $\alpha=n/m$? | $\Theta(1+\alpha)$ |
| 2a | Hva er kjøretiden til Chained-Hash-Search i verste tilfelle med konstant tid for hashfunksjonen? | $\Theta(n)$ |
| 2a | Hva er kjøretiden til Table-Insert amortisert per innsetting når tabellen dobles ved behov? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Table-Insert for en innsetting som dobler en full tabell med $n$ elementer? | $\Theta(n)$ |
| 2a | Hva er den strammeste oppgitte øvre grensen for kjøretiden til Multipop amortisert per operasjon i en sekvens med Push, Pop og Multipop fra tom stakk? | $O(1)$ |
| 3 | Hva er kjøretiden til Bisect′ i verste tilfelle på en sortert tabell med $n$ elementer? | $\Theta(\lg n)$ |
| 3 | Hva er kjøretiden til Randomized-Partition på en deltabell med $n$ elementer? | $\Theta(n)$ |
| 3 | Hva er kjøretiden til Randomized-Quicksort i verste tilfelle over pivotvalgene? | $\Theta(n^2)$ |
| 3 | Hva er kjøretiden til Bisect i beste tilfelle på en ikke-tom sortert tabell? | $\Theta(1)$ |
| 4 | Hva er kjøretiden til Bucket-Sort i verste tilfelle med Insertion-Sort i hver bøtte? | $\Theta(n^2)$ |
| 4 | Hva er kjøretiden til Randomized-Select i verste tilfelle over input og pivotvalg? | $\Theta(n^2)$ |
| 4 | Hva er kjøretiden til Select for å finne de $k$ minste av $n$ ulike nøkler i usortert rekkefølge, med ett gjennomløp etter utvelgelsen? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Max-Heapify i beste tilfelle? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Min-Heapify i verste tilfelle fra roten av en binær min-haug med $n$ noder? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Build-Min-Heap med bunn-opp-bygging fra $n$ elementer? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Heapsort i beste tilfelle når like nøkler er tillatt? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Heapsort i gjennomsnitt over uniforme permutasjoner av ulike nøkler? | $\Theta(n\lg n)$ |
| 5 | Hva er kjøretiden til Max-Heap-Maximum i en ikke-tom binær maks-haug? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Min-Heap-Insert i verste tilfelle i en binær min-haug med ledig plass? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Min-Heap-Extract-Min i verste tilfelle i en binær min-haug? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Min-Heap-Decrease-Key i verste tilfelle i en binær min-haug? | $\Theta(\lg n)$ |
| 5 | Hva er kjøretiden til Tree-Search i beste tilfelle i et binært søketre? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Iterative-Tree-Search i verste tilfelle i et binært søketre med høyde $h$? | $\Theta(h+1)$ |
| 5 | Hva er kjøretiden til Tree-Minimum i verste tilfelle i et binært søketre med høyde $h$, fra roten? | $\Theta(h+1)$ |
| 5 | Hva er kjøretiden til Tree-Maximum i verste tilfelle i et binært søketre med høyde $h$, fra roten? | $\Theta(h+1)$ |
| 5 | Hva er kjøretiden til Tree-Successor i verste tilfelle i et binært søketre med høyde $h$? | $\Theta(h+1)$ |
| 5 | Hva er kjøretiden til Tree-Delete i verste tilfelle med en gitt node i et binært søketre med høyde $h$? | $\Theta(h+1)$ |
| 5 | Hva er kjøretiden til Tree-Search i forventning for søk etter en uniformt valgt lagret nøkkel i et binært søketre bygget fra en uniform permutasjon? | $\Theta(\lg n)$ |
| 6 | Hva er kjøretiden til Extended-Bottom-Up-Cut-Rod for en stav av lengde $n$? | $\Theta(n^2)$ |
| 6 | Hva er kjøretiden til Print-LCS som øvre grense for rekonstruksjon fra en ferdig tabell for lengder $m$ og $n$? | $O(m+n)$ |
| 6 | Hva er kjøretiden til Knapsack som øvre grense med memoisering, $n$ gjenstander og positiv heltallskapasitet $W$? | $O(nW)$ |
| 7 | Hva er kjøretiden til Rec-Act-Sel i verste tilfelle når de $n$ aktivitetene allerede er sortert etter sluttid? | $\Theta(n)$ |
| 7 | Hva er kjøretiden til Decode-PFC når kodestrengen har $n$ biter og kodetreet er gitt? | $\Theta(n)$ |
| 8 | Hva er kjøretiden til Adjacency list i verste tilfelle for å sjekke om en utkant fra $u$ finnes ved å skanne listen til $u$? | $\Theta(1+\deg^+(u))$ |
| 8 | Hva er kjøretiden til Adjacency matrix for å sjekke én kant når begge nodeindeksene er kjent? | $\Theta(1)$ |
| 8 | Hva er kjøretiden til BFS i verste tilfelle med nabomatrise? | $\Theta(V^2)$ |
| 8 | Hva er kjøretiden til DFS med nabomatrise? | $\Theta(V^2)$ |
| 8 | Hva er kjøretiden til DFS-Visit med nabolister når alle de $V$ nodene nås i dette kallet og ingen var besøkt på forhånd? | $\Theta(V+E)$ |
| 8 | Hva er kjøretiden til Print-Path som øvre grense med $V$ noder og ferdige forgjengerpekere fra BFS? | $O(V)$ |
| 8 | Hva er kjøretiden til Graph traversal som øvre grense med nabolister og binær haug, med høyst én prioritetsoppdatering per kant? | $O((V+E)\lg V)$ |
| 9 | Hva er kjøretiden til Make-Set i en skog for disjunkte mengder med union etter rang? | $\Theta(1)$ |
| 9 | Hva er kjøretiden til Connected-Components som øvre grense med kantliste, union etter rang og pekerkomprimering? | $O(V+E\alpha(V))$ |
| 9 | Hva er kjøretiden til MST-Prim med nabomatrise og lineært søk etter neste node i en sammenhengende graf? | $\Theta(V^2)$ |
| 10 | Hva er kjøretiden til Dijkstra i verste tilfelle med nabolister og lineært søk etter minste avstand blant gjenværende noder? | $\Theta(V^2+E)$ |
| 10 | Hva er kjøretiden til Dijkstra som øvre grense med binær haug og nabolister når alle noder kan nås fra start og $V\ge 2$? | $O(E\lg V)$ |
| 11 | Hva er kjøretiden til BFS fra hver av $V$ noder i en uvektet, sammenhengende graf med nabolister? | $\Theta(V(V+E))$ |
| 11 | Hva er kjøretiden til Print-All-Pairs-Shortest-Path i verste tilfelle med $n$ noder og ferdig forgjengermatrise? | $\Theta(n)$ |
| 12 | Hva er kjøretiden til Minimum cut i verste tilfelle for å finne nodesidene fra et ferdig restnett med maksimal flyt og nabolister? | $\Theta(V+E)$ |
| 13 | Hva er kjøretiden til Find-Shortest-Path som øvre grense for lineært terskelsøk med $V$ noder når hvert Find-Path-kall tar $T(V,E)\ge 1$ tid? | $O(VT(V,E))$ |
| 14 | Hva er kjøretiden til CLIQUE i verste tilfelle for å sjekke kantene i et sertifikat med $k$ ulike noder og en nabomatrise? | $\Theta(k^2)$ |
| 14 | Hva er kjøretiden til VERTEX-COVER i verste tilfelle for å sjekke alle kantene i en kantliste mot en ferdig markering av valgte noder? | $\Theta(1+E)$ |
| 14 | Hva er kjøretiden til HAM-CYCLE i verste tilfelle for å sjekke en rundtur med $V$ noder, nabomatrise og en boolsk tabell for besøk? | $\Theta(V)$ |
| 14 | Hva er kjøretiden til TSP i verste tilfelle for å kontrollere en oppgitt rundtur med $V$ noder, vektmatrise og en boolsk tabell for besøk? | $\Theta(V)$ |
| 14 | Hva er kjøretiden til CIRCUIT-SAT i verste tilfelle for å evaluere en tilordning i en krets med $n$ porter med konstant antall innganger, gitt i topologisk rekkefølge? | $\Theta(n)$ |
| 14 | Hva er kjøretiden til SAT i verste tilfelle for å evaluere en gitt tilordning i et formeltre med $n$ noder og konstant antall barn per node? | $\Theta(n)$ |
| 14 | Hva er kjøretiden til 3-CNF-SAT i verste tilfelle for å sjekke en gitt tilordning mot $m$ klausuler med tre literaler hver? | $\Theta(m)$ |

## Avansert (35 kort)

| Forelesning | Kjøretid som testes | Fasit |
| --- | --- | --- |
| 2a | Hva er kjøretiden til List-Prepend i en lenket liste med peker til hodet? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til List-Insert etter en gitt node i en dobbeltlenket liste? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til List-Delete i verste tilfelle i en enkeltlenket liste når noden er gitt og forgjengeren må finnes? | $\Theta(n)$ |
| 2a | Hva er kjøretiden til Direct-Address-Search med direkte adressering? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Direct-Address-Insert med direkte adressering? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Direct-Address-Delete med direkte adressering? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Chained-Hash-Insert når hashfunksjonen tar konstant tid og elementet settes først uten duplikatsjekk? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Chained-Hash-Delete når elementet er gitt, kjeden er dobbeltlenket og hashfunksjonen tar konstant tid? | $\Theta(1)$ |
| 2a | Hva er den strammeste oppgitte øvre grensen for kjøretiden til Perfect hashing for oppslag i verste tilfelle med et ferdig oppsett for et statisk nøkkelsett? | $O(1)$ |
| 2a | Hva er kjøretiden til Multipop for en stakk med $s$ elementer når opptil $k$ elementer fjernes? | $\Theta(1+\min(k,s))$ |
| 2a | Hva er kjøretiden til Stack-Empty på en tabellbasert stakk? | $\Theta(1)$ |
| 2a | Hva er kjøretiden til Rolling-Hash på en streng med $n$ tegn når moduloregning tar konstant tid? | $\Theta(n)$ |
| 2b | Hva er kjøretiden til Is-Sorted i beste tilfelle for en tabell med $n$ elementer? | $\Theta(1)$ |
| 2b | Hva er kjøretiden til Is-Sorted i verste tilfelle for en tabell med $n$ elementer? | $\Theta(n)$ |
| 2b | Hva er kjøretiden til Sorts i verste tilfelle for å sjekke om en gitt permutasjon sorterer en tabell med $n$ elementer? | $\Theta(n)$ |
| 3 | Hva er kjøretiden til Bisect′ i beste tilfelle på en ikke-tom sortert tabell? | $\Theta(1)$ |
| 4 | Hva er kjøretiden til Partition-Around på en tabell med $n$ elementer når en pivotverdi fra tabellen er oppgitt? | $\Theta(n)$ |
| 5 | Hva er kjøretiden til Parent i en tabellrepresentert binær haug? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Left i en tabellrepresentert binær haug? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Right i en tabellrepresentert binær haug? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Min-Heap-Minimum i en ikke-tom binær min-haug? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Tree-Predecessor i verste tilfelle i et binært søketre med høyde $h$? | $\Theta(h+1)$ |
| 5 | Hva er kjøretiden til Transplant i et binært søketre med foreldrepekere når begge nodereferansene er gitt? | $\Theta(1)$ |
| 5 | Hva er kjøretiden til Heap-Selection-Sort i verste tilfelle med binær maks-haug og separat resultattabell? | $\Theta(n\lg n)$ |
| 5 | Hva er forventet kjøretid for siste Tree-Insert når $n$ ulike nøkler settes inn i et tomt binært søketre i uniformt tilfeldig rekkefølge? | $\Theta(\lg n)$ |
| 6 | Hva er kjøretiden til Print-Cut-Rod-Solution inkludert Extended-Bottom-Up-Cut-Rod for en stav av lengde $n$? | $\Theta(n^2)$ |
| 6 | Hva er kjøretiden til Print-Cut-Rod-Solution i verste tilfelle for bare utskriftsfasen, når kuttene for en stav av lengde $n$ er beregnet? | $\Theta(n)$ |
| 9 | Hva er kjøretiden til Link med union etter rang når de to røttene er gitt? | $\Theta(1)$ |
| 9 | Hva er kjøretiden til Find-Set som øvre grense for ett enkelt kall med union etter rang, uten å bruke et amortisert argument? | $O(\lg n)$ |
| 9 | Hva er den strammeste oppgitte øvre grensen for kjøretiden til Same-Component amortisert med ferdig union-find-skog, union etter rang og pekerkomprimering? | $O(\alpha(V))$ |
| 10 | Hva er kjøretiden til Initialize-Single-Source når grafen har $V$ noder? | $\Theta(V)$ |
| 12 | Hva er kjøretiden til Ford-Fulkerson som øvre grense med rasjonale kapasiteter, $V=O(E)$ og positiv maksimal flyt $\lvert f^*\rvert$, når $D$ er en fellesnevner? | $O(ED\lvert f^*\rvert)$ |
| 13 | Hva er kjøretiden til Verify-Long-Path i verste tilfelle for et sertifikat med $n$ noder og konstant tid per kantoppslag? | $\Theta(n)$ |
| 13 | Hva er den strammeste oppgitte øvre grensen for kjøretiden til Find-Shortest-Weighted-Path for antall terskelsøk, med positiv heltallsvekt $w(p)$ som øvre grense? | $O(\lg(1+w(p)))$ |
| 14 | Hva er kjøretiden til SUBSET-SUM for å summere et sertifikat med $k$ oppgitte, gyldige indekser når hver addisjon tar konstant tid? | $\Theta(k)$ |
