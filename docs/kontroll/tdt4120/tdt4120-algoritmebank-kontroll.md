# TDT4120: kontroll av Algoritmebanken (2026-11-30)

Dette dokumentet beskriver hvordan oppføringene og kjøretidene i Algoritmebanken er kontrollert, og hva som gjenstår.
Det er ikke en ny kvalitetssikring av forelesningene.

## 1. Kilder

- **Pensumheftet 2026** (`pensumhefte.pdf`, Google Drive). Læringsmål A–N, og Z1–Z10 for alle algoritmer.
  Punkter merket `D` er pensum. «Merk: det kreves ikke grundig forståelse» betyr at det bare skal kjennes til.
  Appendiks B.2 og forelesning 2a og 2b er støttelitteratur.
- **Forelesningene 1–14** (`src/data/tdt4120-forelesninger/forelesning-*/`). Lysarkene er bakgrunnen for simuleringene og tabellene.
  Der står tabeller som sammenligner Beste, Gjennomsnittlig og Verste (forelesning 1, 3, 4, 5), og utregninger og
  forklaringer om forventet og amortisert kjøretid (forelesning 2a, 3, 4, 9).
- **CLRS** er ikke brukt som kilde til ekstra kjøretider. Den er bare brukt når undervisningen var uklar.

## 2. Oppføringer

Metoden var:

1. Hvert læringsmål og appendiks i pensumheftet ble gått gjennom, og knyttet til en oppføring. Målene som er nevnt
   eksplisitt, står som søkeord, slik at prosedyrer som Link, Max-Heap-Increase-Key og Bisect′ kan finnes.
2. Nivå settes per oppføring:
   - **Må kunne i detalj**: læringsmål som «forstå» eller «kunne», uten «det kreves ikke grundig forståelse».
   - **Må kjenne til**: «Merk»-punktene, Select, Tree-Delete og Transplant, og NP-problemene i N2, N4 og N5.
   - **Støttestoff**: 2a, 2b og B.1. Reduksjoner er støttestoff etter B.7.
3. Hver oppføring får en type: algoritme, hjelpeprosedyre, datastruktur, teoretisk problem eller reduksjon.
   Teoretiske problemer og reduksjoner får ingen kunstig kjøretid.
4. Dubletter er slått sammen, og oppføringer som ikke står i pensum er fjernet. Se avsnitt 6.

Resultat: 76 oppføringer. 65 er pensum (51 må kunne i detalj og 14 må kjenne til). 11 er støttestoff.

Automatisk kontroll: alle oppføringer har nivå, type, kjøretidsrader, forklaring og figur. Ingen navn er duplisert.
Alle 76 detaljsider er åpnet i nettleseren uten feil.

## 3. Kjøretider

**Typer som faktisk inngår i faget**

| Type | Brukes til | Kilde |
|---|---|---|
| Beste, Gjennomsnittlig, Verste | Deterministiske algoritmer | Forelesning 1, 3, 4, 5 (tabeller) |
| Gjennomsnittlig (over tilfeldig input) | Insertion-Sort, Quicksort, Bucket-Sort, Bisect, trær | Forelesning 1, 4, 5 |
| Forventet (over algoritmens egne valg) | Randomized-Quicksort og Randomized-Select | Forelesning 3, 4 |
| Forventet (uniform hashing) | Hashtabell med kjeding | Forelesning 2a |
| Amortisert | Tabelldobling, union-find, Fibonacci-haug (`decrease-key`) | Forelesning 2a, 9 |
| Alle tilfeller | Merge-Sort, Counting-Sort, Radix-Sort, BFS, DFS og andre | Forelesning 3, 4, 8 |
| Pseudopolynomisk | Knapsack, Θ(nW) | Forelesning 6 |
| Ingen kjent polynomisk | NP-problemer | Forelesning 13, 14 |

Forventet og gjennomsnittlig er skilt slik: Forventet gjelder over algoritmens egne tilfeldige valg, og gjelder for alle
input. Gjennomsnittlig gjelder over tilfeldig input. Randomized-Quicksort har forventet Θ(n lg n) for alle input.
Quicksort har gjennomsnittlig Θ(n lg n) for tilfeldig input.

**Notasjon**

- Θ brukes der forelesningene bruker Θ.
- O brukes der forelesningene bruker O: heap-operasjoner (`O(lg n)`), MAX-HEAPIFY, union-find, Kruskal, Prim og Dijkstra.
- Ω brukes ikke som kjøretidsrad. Sorteringens nedre grense Ω(n lg n) er nevnt i forklaringen for Counting-Sort.

**Forutsetninger** står under kjøretidstabellen. For grafalgoritmer er det nabolister, og for Prim og Dijkstra er det
binær haug. For Bellman-Ford er det at alle noder kan nås fra s.

**Variabler** står under tabellen for hver oppføring. De bruker samme symboler som forelesningene (n, V, E, k, h, W).

**Forklaringer til radene** er korte begrunnelser, og de bygger på utregningen i forelesningen.

## 4. Visuell kontroll

- Detaljsidene vises i to kolonner fra 700 px innholdsbredde: forklaring til venstre og kjøretid til høyre. Simuleringen
  vises i full bredde under. På smale skjermer stables kolonnene.
- Mørk modus er kontrollert på detaljsidene for Insertion-Sort, Merge-Sort, Bisect og H9. Lys modus er kontrollert på Bisect. Liggende iPad (1194 px) og telefonbredde (375 px) er testet.
- Gul forklaringsboks og aktiv kodelinje er rettet med delt styling (se [visuell standard](../../standarder/visuell-standard-simulering.md), avsnitt 25).
- Simuleringene er ikke bygget om. Bare stilen er endret.

## 5. Endringer i denne runden

- Brute-force-kjøretider for NP-problemer er fjernet. Der står «ingen kjent polynomisk».
- «Typisk» er fjernet. Quicksort bruker nå Beste, Gjennomsnittlig og Verste.
- Trær har Gjennomsnittlig Θ(lg n) og Verste Θ(n), i stedet for «balansert tre».
- Hashing er «Forventet» O(1 + α), i stedet for «gjennomsnitt».
- Dynamisk tabell er Amortisert Θ(1) per innsetting.
- H9 er lagt til som «Generell graftraversering (prioritetskø)», med den eksisterende simuleringen fra forelesning 8.

## 6. Avvik og åpne punkter

- **INITIALIZE-SINGLE-SOURCE** er ikke en egen oppføring. Pensumheftet nevner den ikke eksplisitt. Den finnes i forelesning 10.
- **Bellman-Ford** er Θ(VE), som i forelesning 10. CLRS skriver O(VE).
- **Fibonacci-haug** (I6, J11) er med som formel fra forelesning 9 og 10. Mekanikken i haugen er ikke med, fordi pensum sier at den ikke skal kunnes.
- **Min-heap-varianter** (Build-Min-Heap, Min-Heap-Extract-Min) er bare søkeord. De har ingen egen simulering eller pseudokode.
- **Figurene på kortene** er statiske, nye figurer. De er ikke utdrag fra simuleringene.
- **Eksamensoppgaver** er knyttet til oppføringene med søkeord. De er ikke gjennomgått på nytt.
- **Lecture-filer** er endret bare i stil, for den gule forklaringsboksen og for aktiv kodelinje. Ingen undervisningsinnhold er endret.
