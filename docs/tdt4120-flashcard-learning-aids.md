# Læringshjelp for TDT4120

De 157 kortene lastes fra Supabase i den vanlige flashcard-visningen. De har
en faglig utregning som åpnes etter at et svar er valgt.
Eksempelspor for gjennomsnitt og forventning viser én kjøring. Utregningen
etterpå forklarer hvilke input eller tilfeldige valg forventningen gjelder.

Kjøretider og forutsetninger er gjennomgått etter NTNUs
[pensumhefte for 2026](https://algdat.idi.ntnu.no/pensumhefte.pdf) og
[oversikt over forelesningslysark](https://algdat.idi.ntnu.no/forelesn.html).
Presise forutsetninger som konstant oppslagskostnad, representasjon og
uforandret kort-ID følger det eksisterende kortsettet. Støttestoffet i 2a og
2b er tatt med slik det er representert på kortene.

| Forelesning | Kort | Pseudokode | Simulering | Utregning |
| --- | ---: | ---: | ---: | ---: |
| 1 | 3 | 3 | 3 | 3 |
| 2a | 24 | 20 | 10 | 24 |
| 2b | 3 | 3 | 0 | 3 |
| 3 | 13 | 13 | 10 | 13 |
| 4 | 10 | 8 | 6 | 10 |
| 5 | 33 | 18 | 8 | 33 |
| 6 | 11 | 8 | 6 | 11 |
| 7 | 6 | 5 | 3 | 6 |
| 8 | 11 | 6 | 6 | 11 |
| 9 | 11 | 10 | 6 | 11 |
| 10 | 8 | 6 | 5 | 8 |
| 11 | 4 | 4 | 4 | 4 |
| 12 | 7 | 2 | 6 | 7 |
| 13 | 4 | 4 | 1 | 4 |
| 14 | 9 | 0 | 0 | 9 |
| **Totalt** | **157** | **110** | **74** | **157** |

## Integrasjon og administrasjon

Læringshjelpen kobles til kortets eksisterende ID. Supabase leverer
kortinnhold og progresjon via de vanlige tjenestene. Funksjonen krever ingen
migrering, ny policy eller oppdatering av kortene i databasen.

Admin → Flashcards redigerer kortene som før. Endringer i spørsmål eller
fasit skjuler den tilhørende læringshjelpen for å unngå en utdatert
utregning. En endret forklaring i Supabase brukes foran den visuelle
forklaringen. Selve koblingene til pseudokode og simulering vedlikeholdes i
kode per kort-ID.

## Dekning per forelesning

### Forelesning 1

Alle tre bruker Insertion-Sort med input tilpasset spørsmålet. Sporet for gjennomsnitt er ett eksempel. Forventningen beregnes etter svaret.

### Forelesning 2a

Direkte adressering, Multipop og enkelte kjedeoperasjoner har kode. De tilgjengelige figurene viser andre operasjoner eller mangler inputen for valgt tilfelle.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Array access ved oppslag på en kjent indeks? · pseudokode og simulering.
- Hva er kjøretiden til List-Search i verste tilfelle i en usortert lenket liste? · simulering.
- Hva er kjøretiden til List-Delete i verste tilfelle i en enkeltlenket liste når noden er gitt og forgjengeren må finnes? · pseudokode og simulering.
- Hva er kjøretiden til Direct-Address-Search med direkte adressering? · simulering.
- Hva er kjøretiden til Direct-Address-Insert med direkte adressering? · simulering.
- Hva er kjøretiden til Direct-Address-Delete med direkte adressering? · simulering.
- Hva er kjøretiden til Chained-Hash-Search i forventning med uniform hashing og lastfaktor $\alpha=n/m$? · simulering.
- Hva er kjøretiden til Chained-Hash-Search i verste tilfelle med konstant tid for hashfunksjonen? · simulering.
- Hva er kjøretiden til Chained-Hash-Delete når elementet er gitt, kjeden er dobbeltlenket og hashfunksjonen tar konstant tid? · simulering.
- Hva er den strammeste oppgitte øvre grensen for kjøretiden til Perfect hashing for oppslag i verste tilfelle med et ferdig oppsett for et statisk nøkkelsett? · pseudokode og simulering.
- Hva er kjøretiden til Multipop for en stakk med $s$ elementer når opptil $k$ elementer fjernes? · simulering.
- Hva er den strammeste oppgitte øvre grensen for kjøretiden til Multipop amortisert per operasjon i en sekvens med Push, Pop og Multipop fra tom stakk? · simulering.
- Hva er kjøretiden til Stack-Empty på en tabellbasert stakk? · simulering.
- Hva er kjøretiden til Rolling-Hash på en streng med $n$ tegn når moduloregning tar konstant tid? · pseudokode og simulering.

</details>

### Forelesning 2b

Is-Sorted og Sorts har kode i forelesningen. Reduksjonssimulatoren utfører andre algoritmer.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Is-Sorted i beste tilfelle for en tabell med $n$ elementer? · simulering.
- Hva er kjøretiden til Is-Sorted i verste tilfelle for en tabell med $n$ elementer? · simulering.
- Hva er kjøretiden til Sorts i verste tilfelle for å sjekke om en gitt permutasjon sorterer en tabell med $n$ elementer? · simulering.

</details>

### Forelesning 3

Iterativ Bisect har egen kode, mens det interaktive sporet er rekursivt. For Merge alene viser flettekoden jobben, mens simulatoren går gjennom hele Merge-Sort. Forventet og gjennomsnittlig kjøretid utledes etter ett illustrerende spor.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Bisect′ i verste tilfelle på en sortert tabell med $n$ elementer? · simulering.
- Hva er kjøretiden til Merge når de to sorterte deltabellene har $n$ elementer til sammen? · simulering.
- Hva er kjøretiden til Bisect′ i beste tilfelle på en ikke-tom sortert tabell? · simulering.

</details>

### Forelesning 4

Sorteringsgrensen gjelder en klasse algoritmer. Partition-Around har ikke egen kodeblokk i Teorem, og Select vises med en statisk figur fremfor et interaktivt spor.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er den skarpe nedre grensen for sammenligningssortering i verste tilfelle med $n$ ulike nøkler? · pseudokode og simulering.
- Hva er kjøretiden til Select i verste tilfelle med median av medianer i femmergrupper? · simulering.
- Hva er kjøretiden til Select for å finne de $k$ minste av $n$ ulike nøkler i usortert rekkefølge, med ett gjennomløp etter utvelgelsen? · simulering.
- Hva er kjøretiden til Partition-Around på en tabell med $n$ elementer når en pivotverdi fra tabellen er oppgitt? · pseudokode og simulering.

</details>

### Forelesning 5

Maks- og min-haug behandles som ulike implementasjoner. Flere rutiner har bare et passende kodevindu, eller forelesningens eksempel viser en annen input eller et annet tilfelle. Heapsort har eget bestefall med like nøkler. Verstegrensen utledes etter svar.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Parent i en tabellrepresentert binær haug? · pseudokode og simulering.
- Hva er kjøretiden til Left i en tabellrepresentert binær haug? · pseudokode og simulering.
- Hva er kjøretiden til Right i en tabellrepresentert binær haug? · pseudokode og simulering.
- Hva er kjøretiden til Min-Heapify i verste tilfelle fra roten av en binær min-haug med $n$ noder? · pseudokode og simulering.
- Hva er kjøretiden til Build-Min-Heap med bunn-opp-bygging fra $n$ elementer? · pseudokode og simulering.
- Hva er kjøretiden til Heapsort i verste tilfelle? · simulering.
- Hva er kjøretiden til Max-Heap-Maximum i en ikke-tom binær maks-haug? · pseudokode og simulering.
- Hva er kjøretiden til Min-Heap-Minimum i en ikke-tom binær min-haug? · pseudokode og simulering.
- Hva er kjøretiden til Max-Heap-Insert i verste tilfelle i en binær maks-haug med ledig plass? · simulering.
- Hva er kjøretiden til Min-Heap-Insert i verste tilfelle i en binær min-haug med ledig plass? · pseudokode og simulering.
- Hva er kjøretiden til Max-Heap-Extract-Max i verste tilfelle i en binær maks-haug? · simulering.
- Hva er kjøretiden til Min-Heap-Extract-Min i verste tilfelle i en binær min-haug? · pseudokode og simulering.
- Hva er kjøretiden til Max-Heap-Increase-Key i verste tilfelle i en binær maks-haug? · simulering.
- Hva er kjøretiden til Min-Heap-Decrease-Key i verste tilfelle i en binær min-haug? · pseudokode og simulering.
- Hva er kjøretiden til Tree-Search i beste tilfelle i et binært søketre? · pseudokode og simulering.
- Hva er kjøretiden til Tree-Search i verste tilfelle i et binært søketre med $n$ noder? · pseudokode og simulering.
- Hva er kjøretiden til Iterative-Tree-Search i verste tilfelle i et binært søketre med høyde $h$? · simulering.
- Hva er kjøretiden til Tree-Maximum i verste tilfelle i et binært søketre med høyde $h$, fra roten? · simulering.
- Hva er kjøretiden til Tree-Predecessor i verste tilfelle i et binært søketre med høyde $h$? · pseudokode og simulering.
- Hva er kjøretiden til Tree-Insert i verste tilfelle i et binært søketre med høyde $h$? · simulering.
- Hva er kjøretiden til Transplant i et binært søketre med foreldrepekere når begge nodereferansene er gitt? · simulering.
- Hva er kjøretiden til Tree-Delete i verste tilfelle med en gitt node i et binært søketre med høyde $h$? · simulering.
- Hva er kjøretiden til Tree-Search i forventning for søk etter en uniformt valgt lagret nøkkel i et binært søketre bygget fra en uniform permutasjon? · pseudokode og simulering.
- Hva er kjøretiden til Heap-Selection-Sort i verste tilfelle med binær maks-haug og separat resultattabell? · pseudokode og simulering.
- Hva er forventet kjøretid for siste Tree-Insert når $n$ ulike nøkler settes inn i et tomt binært søketre i uniformt tilfeldig rekkefølge? · simulering.

</details>

### Forelesning 6

Rekursiv og memoisert stavkapping bruker hvert sitt spor. Noen spørsmål gjelder andre faser eller varianter enn det eksisterende sporet, særlig rekursiv ryggsekk, kombinert utskrift og verste fall for rekonstruksjon.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Extended-Bottom-Up-Cut-Rod for en stav av lengde $n$? · pseudokode og simulering.
- Hva er kjøretiden til Print-Cut-Rod-Solution inkludert Extended-Bottom-Up-Cut-Rod for en stav av lengde $n$? · simulering.
- Hva er kjøretiden til Print-Cut-Rod-Solution i verste tilfelle for bare utskriftsfasen, når kuttene for en stav av lengde $n$ er beregnet? · simulering.
- Hva er kjøretiden til Knapsack i verste tilfelle uten memoisering med $n$ gjenstander og kapasitet til alle? · pseudokode og simulering.
- Hva er kjøretiden til Knapsack som øvre grense med memoisering, $n$ gjenstander og positiv heltallskapasitet $W$? · pseudokode og simulering.

</details>

### Forelesning 7

Forelesningen viser grådig utvelgelse etter sortering. Kortet om total tid må også regne med sortering. Det interaktive ryggsekkeksemplet viser grådig fylling, mens kortet spør om total tid med Merge-Sort.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Rec-Act-Sel i verste tilfelle når de $n$ aktivitetene allerede er sortert etter sluttid? · simulering.
- Hva er kjøretiden til Greedy-Activity-Selector inkludert sortering med Merge-Sort etter sluttid for $n$ aktiviteter? · simulering.
- Hva er kjøretiden til Fractional knapsack for $n$ gjenstander når de først sorteres etter verdi per vektenhet med Merge-Sort? · pseudokode og simulering.

</details>

### Forelesning 8

Grafsporet for BFS og DFS bruker nabolister og brukes ved spørsmål som forutsetter nabolister. Matriseoppslag og matriseskanning har egne utregninger. H9 har en prioritetskøfigur uten eget kodevindu.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Adjacency list i verste tilfelle for å sjekke om en utkant fra $u$ finnes ved å skanne listen til $u$? · pseudokode og simulering.
- Hva er kjøretiden til Adjacency matrix for å sjekke én kant når begge nodeindeksene er kjent? · pseudokode og simulering.
- Hva er kjøretiden til BFS i verste tilfelle med nabomatrise? · pseudokode og simulering.
- Hva er kjøretiden til DFS med nabomatrise? · pseudokode og simulering.
- Hva er kjøretiden til Graph traversal som øvre grense med nabolister og binær haug, med høyst én prioritetsoppdatering per kant? · pseudokode og simulering.

</details>

### Forelesning 9

Haugvariantene har samme Prim-pseudokode. Det eksisterende køsporet brukes til å telle uttak og oppdateringer. Nabomatrise og Fibonacci-haug krever andre implementasjonsdetaljer, og én enkelt Find-Set i verste fall krever en egen rangsti.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er den strammeste oppgitte øvre grensen for kjøretiden til Find-Set amortisert med union etter rang og pekerkomprimering og $n$ elementer? · simulering.
- Hva er kjøretiden til Find-Set som øvre grense for ett enkelt kall med union etter rang, uten å bruke et amortisert argument? · simulering.
- Hva er den strammeste oppgitte øvre grensen for kjøretiden til Same-Component amortisert med ferdig union-find-skog, union etter rang og pekerkomprimering? · simulering.
- Hva er kjøretiden til MST-Prim som øvre grense med Fibonacci-haug og nabolister? · simulering.
- Hva er kjøretiden til MST-Prim med nabomatrise og lineært søk etter neste node i en sammenhengende graf? · pseudokode og simulering.

</details>

### Forelesning 10

Dijkstra-figuren viser køoperasjoner, og utregningen knytter dem til binær haug. Lineært søk og Fibonacci-haug har egne utregninger per operasjon.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Initialize-Single-Source når grafen har $V$ noder? · pseudokode og simulering.
- Hva er kjøretiden til Dijkstra i verste tilfelle med nabolister og lineært søk etter minste avstand blant gjenværende noder? · pseudokode og simulering.
- Hva er kjøretiden til Dijkstra som øvre grense med nabolister og Fibonacci-haug? · simulering.

</details>

### Forelesning 11

BFS fra alle kilder bruker ett eksisterende BFS-spor som eksempel på én kjøring. Utregningen etter svar ganger med antall kilder.

### Forelesning 12

Restnett, stisøk, snitt og matching har figurer uten egen pseudokode for det aktuelle delproblemet. Rasjonale kapasiteter bruker Ford–Fulkerson-koden. Skalering til heltall forklares etter svar.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Residual network for å bygge restnettets nabolister fra et flytnett med $V$ noder og $E$ kanter? · pseudokode.
- Hva er kjøretiden til BFS i verste tilfelle for å finne én forøkende sti i restnettet med nabolister? · pseudokode.
- Hva er kjøretiden til Edmonds-Karp som øvre grense med nabolister når $V=O(E)$? · pseudokode.
- Hva er kjøretiden til Minimum cut i verste tilfelle for å finne nodesidene fra et ferdig restnett med maksimal flyt og nabolister? · pseudokode.
- Hva er kjøretiden til Maximum bipartite matching som øvre grense med Ford-Fulkerson på det vanlige enhetskapasitetsnettet med $V$ noder og $E$ kanter etter reduksjonen? · pseudokode.
- Hva er kjøretiden til Ford-Fulkerson som øvre grense med rasjonale kapasiteter, $V=O(E)$ og positiv maksimal flyt $\lvert f^*\rvert$, når $D$ er en fellesnevner? · simulering.

</details>

### Forelesning 13

Verify-Short-Path har et eksisterende spor med et gyldig sertifikat. De øvrige kodestykkene har andre terskler eller søkeløkker enn det sporet.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til Find-Shortest-Path som øvre grense for lineært terskelsøk med $V$ noder når hvert Find-Path-kall tar $T(V,E)\ge 1$ tid? · simulering.
- Hva er kjøretiden til Verify-Long-Path i verste tilfelle for et sertifikat med $n$ noder og konstant tid per kantoppslag? · simulering.
- Hva er den strammeste oppgitte øvre grensen for kjøretiden til Find-Shortest-Weighted-Path for antall terskelsøk, med positiv heltallsvekt $w(p)$ som øvre grense? · simulering.

</details>

### Forelesning 14

Kortene gjelder verifikatorer og en delsumtabell. De eksisterende interaktive figurene viser primært reduksjoner, som utfører en annen operasjon enn den det spørres om.

<details>
<summary>Kort med ett eller begge hjelpemidler utelatt</summary>

- Hva er kjøretiden til CLIQUE i verste tilfelle for å sjekke kantene i et sertifikat med $k$ ulike noder og en nabomatrise? · pseudokode og simulering.
- Hva er kjøretiden til VERTEX-COVER i verste tilfelle for å sjekke alle kantene i en kantliste mot en ferdig markering av valgte noder? · pseudokode og simulering.
- Hva er kjøretiden til HAM-CYCLE i verste tilfelle for å sjekke en rundtur med $V$ noder, nabomatrise og en boolsk tabell for besøk? · pseudokode og simulering.
- Hva er kjøretiden til TSP i verste tilfelle for å kontrollere en oppgitt rundtur med $V$ noder, vektmatrise og en boolsk tabell for besøk? · pseudokode og simulering.
- Hva er kjøretiden til CIRCUIT-SAT i verste tilfelle for å evaluere en tilordning i en krets med $n$ porter med konstant antall innganger, gitt i topologisk rekkefølge? · pseudokode og simulering.
- Hva er kjøretiden til SAT i verste tilfelle for å evaluere en gitt tilordning i et formeltre med $n$ noder og konstant antall barn per node? · pseudokode og simulering.
- Hva er kjøretiden til 3-CNF-SAT i verste tilfelle for å sjekke en gitt tilordning mot $m$ klausuler med tre literaler hver? · pseudokode og simulering.
- Hva er kjøretiden til SUBSET-SUM for å summere et sertifikat med $k$ oppgitte, gyldige indekser når hver addisjon tar konstant tid? · pseudokode og simulering.
- Hva er kjøretiden til SUBSET-SUM for tabellmetoden når input har $n$ ikke-negative heltall og positivt mål $t$? · pseudokode og simulering.

</details>
