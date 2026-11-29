# Pensumkontroll: forelesning 5 (Rotfestede trestrukturer)

Kontrollen er gjort 2026-11-29, etter omarbeidingen av forelesning 5. Den følger `docs/tdt4120-pensumkontroll-forelesning-4.md`.

**Kilder, i prioritert rekkefølge**

- Pensumheftet 2026: forelesning 5 (side 7 i heftet), læringsmål E1–E6, Z1–Z10 og X4. Pensum er innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 og kap. 12.
- Lysark `forelesn05_kort.pdf` (227 sider). Pseudokode for sidene 118–213 er lest som tekst og sjekket mot koden linje for linje. Sidene 4, 112, 118, 120 og 137 er sett som bilder. Heap-sidene er animerte trinn med få tekstlinjer, så de fleste er lest som tekst.
- CLRS 4. utgave: TREE-INSERT og ITERATIVE-TREE-SEARCH (kap. 12.2–12.3), HEAPSORT (kap. 6.4). Pseudokoden for disse er lik lysarkene.
- Øving 4 med løsningsforslag `lf-04.pdf`: oppgave 21 og 22.
- Øving 5 med løsningsforslag `05.pdf` (lf-05) og oppgavetekst fra INGInious: oppgave 2–25 er gjennomgått.
- Tidligere eksamener med løsningsforslag: 2022 des., 2023 aug., 2023 des., 2024 des., 2025 aug., 2025 des. og 2026 aug. Oppgavetekst og fasit er lest for alle kortene.
- Eksamensforelesningen (student) er ikke brukt som fasit.

**Pensumstatus**

| Mål | Status | Hvor |
|---|---|---|
| E1 Hauger, haugegenskapen, prioritetskø (Max-Heapify, Build-Max-Heap, Heap-Maximum, Extract-Max, Increase-Key, Insert) | Dekket | Tema 3 (MAX-HEAPIFY), tema 4 (BUILD-MAX-HEAP og prioritetskøen i to simuleringer) |
| E2 Heapsort | Dekket | Tema 5 |
| E3 Rotfaste trær med noder og pekere | Dekket | Tema 1: statisk figur med pekerfelt. Første barn og neste søsken er merket som lysark-only |
| E4 Binære søketrær, inkl. Inorder-Tree-Walk, Tree-Search, Iterative-Tree-Search, Tree-Minimum, Tree-Maximum, Tree-Successor, Tree-Predecessor, Tree-Insert | Dekket | Tema 2. Tree-Predecessor står i teksten. Transplant og Tree-Delete har en sammenleggbar forklaring, og krever ikke grundig forståelse |
| E5 Forventet høyde Θ(lg n) | Dekket | Tema 2: sammenligning av sortert og balansert innsetting (to trær med 5 nøkler) |
| E6 Søketrær med garantert høyde Θ(lg n) | Dekket som setning | Tema 2. AVL og rød-svarte trær nevnes, men gjennomgås ikke |
| Z1–Z10 | Dekket | Problem, input og output: tema 1 og 2. Korrekthet: induksjonsinvarianter i tema 3 og 5 (teksten) |
| X4 Korrekthet og effektivitet | Dekket | Heapsort-invarianten (tema 5), kjøretiden for MAX-HEAPIFY og BUILD-MAX-HEAP (tema 3 og 4) |

**Pseudokode**

- MAX-HEAPIFY, BUILD-MAX-HEAP, HEAPSORT, MAX-HEAP-INSERT, MAX-HEAP-INCREASE-KEY, MAX-HEAP-EXTRACT-MAX, TREE-INSERT og ITERATIVE-TREE-SEARCH følger lysarkene linje for linje. Navnene `m` og `Heapsort(A, n)` er lysarkets. CLRS er konsistent.
- Heapsort i kodevinduet er lysarkets versjon, med `exchange A[1] with A[i]` og `A.size = A.size − 1`.

**Simuleringenes kontroll**

- Generatoren er kjørt for alle steg i MAX-HEAPIFY (24), BUILD-MAX-HEAP (43), HEAPSORT (54), prioritetskøen (14 for innsetting, 21 for uttak), BST-innsetting (50), BST-søk (treff 8, bom 8) og høydesimuleringen. Teksten, variabelpanelet og sluttilstanden er lest for hvert steg. Invariantene holder: bytt skjer mellom de riktige plassene, heap-størrelsen reduseres, og den sorterte delen er korrekt.
- Nettleser, med automatisk overlapp- og kuttkontroll for hvert steg: alle heap-, BST- og søkesimuleringer, på 1180 × 820 (iPad liggende). Ingen overlapp eller kutting ble funnet. Alle simuleringene er under 820 px høye på 1180 × 820. Den statiske figuren for trebegreper og pekere er kontrollert visuelt, ikke med skriptet.
- Visuell kontroll med skjermbilder: MAX-HEAPIFY på 1180 × 820 i mørk modus, og sluttilstanden i HEAPSORT og BST-innsetting i lys modus.

**Feil som er funnet og rettet i denne runden**

- Heapsort-teksten sa at beste tilfelle er Θ(n). Øving 5, oppgave 10 gir O(n) når alle elementene er like, men Θ(n lg n) ellers. Teksten er rettet: Θ(n lg n) i verste tilfelle, med unntaket for like elementer.
- Teksten om Heapsort i tabellen i eksamensrepetisjonen ble rettet på samme måte.
- Prioritetskøsimuleringen lot det hentede elementet stå to ganger i tabellen. Uttaket flytter nå elementet ut av heapen, slik at hver id bare finnes én gang.
- Pekerfiguren hadde feil plassering og kuttet bokser. Den er tegnet på nytt.

**Eksamen**

| Kort | Oppgave | Kontroll mot løsningsforslag | Status |
|---|---|---|---|
| `e25a-4` | 2025 aug. 4: kjøretid for søk i et binært søketre bygd av tilfeldig rekkefølge | Beste Θ(1), verste Θ(n), gjennomsnitt Θ(lg n) | **Lagt inn** (manglet) |
| `e22d-8` | 2022 des. 8: Tree-Insert og Inorder-Tree-Walk | Utskrift 0 1 2 … 9 | Stemmer |
| `e22d-11` | 2022 des. 11: antall elementer i heap med høyde h | 2^h og 2^(h+1) − 1 | Stemmer |
| `e23a-13` | 2023 aug. 13: Heapsort, første iterasjon | ⟨8, 7, 5, 6, 1, 3, 2, 4, 9⟩ | Stemmer |
| `e23d-1e` | 2023 des. 1e: heapegenskapen i maks-heap | y, z ≤ x | Stemmer |
| `e24d-4` | 2024 des. 4: hva prosedyren finner | Tree-Minimum | Stemmer |
| `e24d-5` | 2024 des. 5: stakk med maks-heap | Nytt element får prioritet høyere enn alle andre | Stemmer |
| `e25d-1` | 2025 des. 1: kjøretid for Build-Max-Heap | Θ(n) | Stemmer |
| `e26a-15` | 2026 aug. 15: min-heap til maks-heap i O(n) | Ja, bruk Build-Max-Heap | Stemmer |

**Øving 5 (lf-05) og øving 4 (lf-04)**

| Kort | Status |
|---|---|
| o5-2, o5-3 (indekser), o5-6 (heap og søketre), o5-7, o5-8 (sortert tabell som heap), o5-9 (tabellen for en heap) | Stemmer med lf-05 |
| o5-10 (Heapsort: in-place, O(n) med like verdier, ikke stabil) | Stemmer, og teksten er rettet |
| o5-11 (min-prioritetskø), o5-12 (tre fra innsetting, tre riktige svar), o5-13 (BST med «?», 27 og 57) | Stemmer |
| o5-14, o5-15 (sortering med søketre: kjøretid og stabilitet) | Stemmer |
| o5-19 (høyde), o5-21 (forhold i binærtrær), o5-22 (høyde med 2048 barn) | Stemmer |
| o4-21 (datastruktur med innsetting, maks og fjerning) | Stemmer med lf-04. Beholdes, fordi det er E1 |

**Ikke lagt inn, med begrunnelse**

- Øving 5, oppgave 4, 5 og 18: Python.
- Øving 5, oppgave 16 og 20: sorteringsgrensen og lg(n!). Det er forelesning 4 (D1), og kortene ville gjenta det.
- Øving 5, oppgave 17: dynamisk programmering (forelesning 6).
- Øving 5, oppgave 23: Θ(lg lg n), hører til øving 3.
- Øving 5, oppgave 24–27: hashing, dynamiske tabeller, turnering og suffiks-trær. Kun deler av oppgavene er forelesning 5.
- Øving 4, oppgave 22 (`o4-22`): umulig å få alle tre operasjonene til O(1). Argumentet er sorteringsgrensen (forelesning 4, D1). Kortet ligger fortsatt i filen med forelesning 5, men vises ikke i temaene. Det bør vurderes flyttet til forelesning 4, som ikke er endret i denne runden.
- Eksamen 2025 des.: Gløgsund og rektangel-søketreet. Det er en annen datastruktur enn E4.

**Åpent**

- Kateter er ikke undersøkt for forelesning 5. Ingen videolenke er lagt inn.
- Eksterne visualiseringer: VisuAlgo (binær heap) og USFCA Galles (HeapSort) er åpnet i nettleseren. Oakland-demoen, en BST-visualiserer og OpenDSA-øvelsen er funnet, men ikke åpnet. AlgoMonster ga ingen treff.
- Balanserte søketrær (AVL og rød-svarte) gjennomgås ikke, fordi pensum bare krever E6 som setning.
- BST-figuren plasserer nodene etter inorder-rekkefølge. Root står derfor ikke midt i bildet. Det er et valg for å vise at nøklene er sortert.

## Oppdatering etter gjennomgang 2 (2026-11-29)

Julie gjennomgikk siden i nettleseren, og fant flere problemer. Disse er rettet i denne runden.

**Endret**
- **Oversikt:** Lange læringsmål brytes over flere linjer. Tabellen har klassen `goals`, og er kontrollert på 1440 px og 375 px uten horisontal scrolling.
- **Tema 1:** Trebegreper er erstattet av sju statiske figurer (rot, forelder og barn, løv, intern node, deltre, dybde og høyde) med samme lille tre. Ingen simulering.
- **Pekere (E3):** Ny figur som viser sammenhengen mellom det tegnede treet og postene med nøkkel og pekere, med fargematchende piler og forklaring av NIL. Første barn og neste søsken er med som lysark-stoff.
- **Runde noder:** Trenoder er sirkler i heap-treet, BST og høydefiguren. Arrayelementer er firkanter, og indekser er piller.
- **Algoritmeintro:** Teksten om hva algoritmen gjør, hvorfor, input, parametre, returnerer og endrer står på temasiden før simuleringen. Kallstripen i simuleringen er fjernet.
- **Pseudokode:** Hele koden vises uten intern scrolling. Simuleringen er under 820 px høy på 1180 × 820.
- **Steggrupper:** MAX-HEAPIFY, BUILD-MAX-HEAP, TREE-INSERT og HEAPSORT grupperer linjer som hører sammen. TREE-INSERT er nå 29 steg, mot 50 før.
- **Plassering i BST:** Hver forelder står midt over barna sine. Løvene står i inorder-rekkefølge.

**Feil som er rettet**
- `$i$` og lignende ble vist som rå tekst i heap-introduksjonen og i Tree-Delete-notatet.
- Enkelte læringsmål ble kuttet i oversikten.
- Heapsort-linjen i tabellen i eksamensrepetisjonen sa Θ(n) i beste tilfelle, og er rettet til O(n) med unntak for like elementer.

**Kontroll i nettleseren**
- Actual nettside (`http://localhost:5182/studienotater/#/fag/tdt4120/forelesninger/f5`) er åpnet før endringer og etter hver endring.
- Alle simuleringssteg er gjennomgått med automatisk overlapp- og kuttkontroll. Ingen funnet.
- Temasidene er kontrollert på 1440 × 900 og 1180 × 820. Temasidene 1 og 2 og oversikten er også kontrollert på 375 px: ingen horisontal scrolling for hele siden. Utregningstabellene i sammenleggbare felt har fortsatt egen scrollbar på mobil, som før.
- Konsollen viste ved siste sjekk bare gamle feilmeldinger fra en tidligere modulfeil. Ny sjekk etter fullstendig innlasting er ikke gjort.

**Ikke gjort**
- Kateter er fortsatt ikke undersøkt for forelesning 5.

## Oppdatering etter visuell kvalitetssikring (2026-11-29)

**Fargematching**
- Hver variabel har én farge, som er den samme i pseudokoden, variabelpanelet, figuren, markørene, den gule boksen og algoritmeintroduksjonen. Tabellen står i `docs/visuell-standard-simulering.md`.
- Rettet: `x` var rosa i pseudokoden, lilla i panelet og turkis i figuren. Nå er den rosa overalt.
- Rettet: `m` i BUILD-MAX-HEAP var hvit i pseudokoden. Nå er den gul-amber overalt.
- Når to variabler peker på samme plass eller node, vises begge som egne markører. Indekser i treet står som piller ved siden av noden.

**Gul boks**
- Tallene i forklaringene er tallbokser i variabelens farge. Forklaringene er korte, og sammenligninger og utregninger viser konkrete verdier.

**Overlapp og kutting**
- Pekerfiguren i tema 1 er tegnet på nytt. Overskriftene står inne i postene, og teksten under figuren har plass.
- Automatisk overlapp- og kuttkontroll er kjørt for alle steg i alle simuleringer i forelesning 5. Ingen overlapp eller kutting ble funnet.
- Automatisk fargekontroll er kjørt for alle steg. Ingen avvik ble funnet mellom pseudokode, variabelpanel og figur.

**Kode og layout**
- Pseudokodevinduet bryter lange linjer i stedet for å kutte dem. Høyre kolonne er bredere (440 px).
- Alle simuleringer er under 820 px høye på liggende iPad (1180 × 820).
- Simuleringene er gjennomgått i den faktiske nettsiden, i lys og mørk modus.

**Kontroll**
- `npm run build`, `npm test` (100/100) og `eslint` for forelesning 5 er kjørt. Konsollkontroll i nettleseren, med alle steg i temaene 2–5 gjennomgått: ingen feil. Serverlogg: ingen feil. Tema 1 (statiske figurer) er lastet uten feil.
- Ikke gjort: Kateter er fortsatt ikke undersøkt for forelesning 5.

## Status og gjenstående avvik (2026-11-29)

**Status: godkjent av Julie 2026-11-29.**

**Læringsmål: dekning og undervisningsdybde**
- E1 (haug, MAX-HEAPIFY, BUILD-MAX-HEAP, prioritetskø): dekket med simuleringer. Min-heap nevnes i tekst. Build-Min-Heap og Min-Heap-Extract-Min er ikke simulert.
- E2 (Heapsort): dekket med simulering.
- E3 (rotfaste trær med noder og pekere): dekket med statiske figurer. Første barn og neste søsken er med som lysark-stoff.
- E4 (binære søketrær): Tree-Search (rekursiv og iterativ), Tree-Insert og Tree-Minimum/Maximum er dekket. Tree-Successor og Tree-Predecessor er bare i tekst. Transplant og Tree-Delete er i sammenleggbart felt og krever ikke grundig forståelse.
- E5 (forventet høyde Θ(lg n)): dekket med høydesimulering.
- E6 (søketrær med garantert høyde): dekket som setning. AVL og rød-svarte trær er ikke gjennomgått.
- Z1–Z10: Z1, Z2, Z9 og Z10 er dekket i tekst og innganger og utganger. Z3 og Z6 er dekket med simuleringer og kjøretider. Z4 er dekket for Heapsort og BST-innsetting. Z5 er dekket for Heapsort. Z8 er dekket med pekerfiguren.
- X4 (korrekthet og effektivitet): dekket.

**Gjenstående kontroller og avvik**
- Kateter er ikke undersøkt for forelesning 5. Ingen videolenke er lagt inn.
- Visuell kontroll: alle steg er kontrollert automatisk for farger, overlapp og kutting. Skjermbilder er tatt av et utvalg steg, ikke alle. Lys og mørk modus er ikke automatisk kontrollert for alle steg; mørk modus er sjekket visuelt på utvalgte steg og figurer.
- Eksterne visualiseringer: VisuAlgo heap og USFCA Galles HeapSort er åpnet. Oakland-demoen, en BST-visualiserer og OpenDSA-øvelsen er funnet, men ikke åpnet. AlgoMonster ga ingen treff.
- Eksamen: 2025 aug. oppg. 4 er lagt inn. De andre eksamenskortene er kontrollert mot løsningsforslagene.
- Øvinger: øving 4 oppgave 22 (`o4-22`) ligger fortsatt i filen med forelesning 5, men vises ikke i temaene. Den hører til sorteringsgrensen i forelesning 4, og bør flyttes der etter Julies valg. Øving 5 oppgave 16, 17, 20, 23 og 24–27 er utelatt av grunnene som står over.
- Oversikten: læringsmåltabellen er endret i delt stil (`forelesninger.css`). Forelesning 4 får samme layout, men innholdet er uendret.
- Forelesning 4 har kallstripe inne i simuleringen, mens forelesning 5 har algoritmeintroduksjonen utenfor. Forelesning 4 er ikke endret, og kan samordnes senere.
- Pensumkontrollen for forelesning 1, 3 og 4 er ikke gjort på nytt i denne runden.

