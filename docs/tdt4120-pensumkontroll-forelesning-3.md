# Pensumkontroll: forelesning 3 (Splitt og hersk)

Denne kontrollen er gjort 2026-11-29, før endringer i læremiddelet. Den erstatter ikke `docs/tdt4120-kvalitetssikring.md`, men supplerer den for det som er nytt i denne runden.

**Kilder, i prioritert rekkefølge**

- Pensumheftet 2026: innledningen til del II, kap. 2.3, kap. 4 (innledning og 4.3–4.5), kap. 7, appendiks C (iterasjonsmetoden) og D (binærsøk), og læringsmål C1–C7.
- Lysark `forelesn03_kort.pdf` (243 sider). Alle sider er lest som tekst. Nøkkelsider er rendret som bilde: rekursjonstre (s. 52), Merge-Sort-tre (s. 148), masterteoremet (s. 204).
- CLRS 4. utgave: kap. 2.3, 4.3–4.5 og 7. Brukt til å sjekke begreper, ikke gjennomgått side for side.
- Eksamensoppgaver 2016–2026. Oppgavetekst er lest for alle år. Løsningsforslag er lest for 2023 des., 2024 aug., 2025 des. og 2026 aug.
- Øving 3 med løsningsforslag `lf-03.pdf`: ikke lest i denne runden. Kortene ble kontrollert mot den i en tidligere runde.
- Eksamensforelesningen (student) er ikke brukt som fasit.

**Status:** *Dekket* = undervist og sjekket. *Delvis* = noe mangler. *Forkunnskap* = antas kjent, men brukes.

---

## 1. Læringsmål C1–C7 (pensumheftet, forelesning 3)

| Mål | Innhold | Status | Hvor i forelesning 3 | Merknad |
|---|---|---|---|---|
| C1 | Rekursiv dekomponering og induksjon over delinstanser | Dekket | Tema 1 (DCSkjema), tema 2 (substitusjon) | Lysark s. 7–15 bruker induksjonsstigen. Kort i læremiddelet. |
| C2 | Splitt og hersk | Dekket | Tema 1 | Den generiske malen på lysark s. 16–27 er ikke vist som figur. Bare som DCSkjema. |
| C3 | Bisect og Bisect′ | Dekket | Tema 3 | Pensum app. D. Bisect′ er med. Lysark s. 78–88 viser rekursjonen trinn for trinn. |
| C4 | Merge-Sort | Dekket | Tema 4 | Pseudokoden følger lysark s. 110–129 (med vaktposter). |
| C5 | Quicksort og Randomized-Quicksort | **Delvis** | Tema 5 | Partition og Quicksort er dekket. Forventet kjøretid for Randomized-Quicksort står bare som påstand i tema 8. Utledningen mangler (lysark s. 199–202, CLRS 7.4). |
| C6 | Rekurrenser: substitusjon, rekursjonstrær, masterteorem | Dekket | Tema 2 og 6 | Lysark s. 42–73 og s. 204–243. |
| C7 | Iterasjonsmetoden | Dekket | Tema 2, avsnitt 5 | Pensum app. C. Ett eksempel med T(n) = T(n/2) + 1 og ett med Merge-Sort. Ingen eksamensoppgave for iterasjon er brukt (se kapittel 4). |
| A7 | Induksjon | Dekket | Tema 2 | |

## 2. Overordnede og generelle mål

| Mål | Status | Merknad |
|---|---|---|
| Z1–Z10 (gjelder alle algoritmer) | Ikke kontrollert i denne runden | Skal kontrolleres i samme runde som endringene. |
| X4 Korrekthet og effektivitet | Dekket | Tema 3, tema 4 (korrekthet av MERGE med vaktposter). |

## 3. Forkunnskaper (antas kjent, men brukes)

| Mål | Innhold | Hvor det brukes | Merknad |
|---|---|---|---|
| Y2 | Gulv og tak, ⌊(p+r)/2⌋ | Tema 3, tema 4 | Kort forklaring ved første bruk. |
| Y6 | Logaritmer med ulike grunntall | Tema 2, 3, 6 (lg 7, log₂ 3) | Ikke gjennomgått. Tema 6 har «lg 2 = 1», men ingen reglene for log. Forklares kort ved første bruk. |
| Y7 | Forventning | Tema 5, tema 8 | Brukes bare i påstander. Se C5. |
| Y8 | Rekkesummer | Tema 5 (1 + 2 + … + n), e24a-14 (2⁰ + … + 2ⁿ) | Brukes uten påminnelse. Gauss-summen bør vises med konkrete tall før formelen. |

## 4. Eksamensoppgaver i forelesning 3

### 4a. Rekurrenskortene som ble flyttet fra forelesning 1

Dette er kontrollen som ble bedt om. Oppgavetekst og svar er sammenlignet med løsningsforslaget.

| Kort | Oppgave | Oppgavetekst | Løsning (losn.) | Kort i læremiddelet | Status |
|---|---|---|---|---|---|
| `e25d-14` | 2025 des., oppg. 14 | T(n) = T(n−1) + 2n−1, T(0) = 0. Eksakt løsning | n² (summen av de n første oddetallene) | n² | **Kontrollert.** Svar og oppgavetekst stemmer. |
| `e24a-14` | 2024 aug., oppg. 14 | T(n) = T(n−1)·2^(2ⁿ), T(0) = 2. Eksakt løsning | T(n) = 2^(2ⁿ⁺¹ − 1) | 2^(2^(n+1) − 1) | **Svar kontrollert. Tekst må rettes.** Se 4c. |
| `e23d-3a` | 2023 des., oppg. 3a | T(n) = T(n−1) + n² − (n−1)². Θ-notasjon | Θ(n²). Teleskopsum, T(n) = n² + T(0) | Θ(n²) | **Kontrollert.** Svar og oppgavetekst stemmer. |

### 4b. Øvrige kort i forelesning 3

Disse er kontrollert i den tidligere runden (`docs/tdt4120-kvalitetssikring.md`, runde 2026-11-27 og 2026-11-28). De er ikke kontrollert på nytt her, bortsett fra det som er nevnt.

| Kort | Oppgave | Tema | Status |
|---|---|---|---|
| `e26a-14` | 2026 aug., oppg. 14: T(n) = T(n/5) + T(4n/5) + n | 2 | Kontrollert i tidligere runde. Løsning Θ(n lg n). |
| `e26a-13` | 2026 aug., oppg. 13: T(n) = 3T(n/2) + n | 6 | Kontrollert. Løsning Θ(n^(log₂ 3)). Hintet «log₂ 3 ≈ 1,5496» er feil i løsningsforslaget. Riktig verdi er ≈ 1,585. Merknaden står i tema 6. |
| `e24d-11` | 2024 des., oppg. 11: T(n) = 2T(n/4) + √(n lg n) | 6 | Kontrollert på bilde av oppgaven. Teksteksporten mister rottegnet. Løsning Θ(√n lg^(3/2) n). |
| `e25d-15` | 2025 des., oppg. 15: T(n) = 2S(n/2) + (n lg n)², S(n) = 8T(n/2) + n² | 6 | Kontrollert i tidligere runde. Løsningsforslaget gir Θ(n² lg³ n). **Ikke sjekket på nytt her.** |
| `e26a-4` | 2026 aug., oppg. 4: Quicksort på tabell med like tall | 5 | Kontrollert i tidligere runde. |
| `e24d-16` | 2024 des., oppg. 16 | 5 | Kontrollert i tidligere runde. |

### 4c. Feil og svakheter i de flyttede kortene

- **`e24a-14`, tekst:** Setningen «Merk: i tekstfilen står faktoren som 2²ⁿ …» er en merknad til meg, ikke til eleven. Den må fjernes fra teksten og eventuelt flyttes til en kommentar i filen.
- **`e24a-14`, felle:** Forklaringen til «2^(n²+n+1)» er uklar. Den siste setningen («Sjekk med n = 2 …») gir ikke mening. Den må skrives om.
- **`e24a-14`, løsning:** Løsningsstegene er riktige, men hoppet fra summen av toerpotenser til eksponenten bør vises med konkrete tall (n = 0, 1, 2) før formelen.

### 4d. Kandidater til nye eksamensoppgaver (ikke lagt inn)

Dette er oppgaver som hører til forelesning 3 og som ikke er brukt i dag. De må kontrolleres mot løsningsforslaget før de legges inn.

| Oppgave | Tekst | Hvor den passer | Status |
|---|---|---|---|
| 2023 des., oppg. 3b | T(n) = 2T(n/4) + √n lg²n. Θ-notasjon | Tema 6, tilfelle 2 med k = 2 | **Kontrollert mot losn:** Θ(√n lg³ n). Sterk kandidat. Den passer med tema 6. |
| 2023 aug., oppg. 12 | T(n) = 2T(n/2) + n / lg n | Tema 2, som grense for masterteoremet | Masterteoremet gjelder ikke her. Rekursjonstreet gir Θ(n lg lg n). Ikke kontrollert. |
| 2022 des., oppg. 7 | T(n) = 4T(n/2) + n² lg n | Tema 6, tilfelle 2 | Ikke kontrollert. |
| 2017 des., oppg. (c) | T(n) = T(n/3) + lg n | Tema 6 eller 2 | Ikke kontrollert. |
| 2019 aug., oppg. 7 | T(n) = 3T(n/4) + n, med iterasjonsmetoden | Tema 2, C7 | Ikke kontrollert. |
| 2021 aug., oppg. 6 | T(n) = T(n−1) + n − ½, iterasjonsmetoden | Tema 2, C7 | Teksten er uklar i teksteksporten. Må sjekkes på bilde. |
| 2021 des., oppg. 7 | T(n) = T(n−1) + lg n/(n−1), iterasjonsmetoden | Tema 2, C7 | Ikke kontrollert. |
| 2019 aug., oppg. 5 | Kort beskrivelse av binærsøk | Tema 3 | Ikke kontrollert. |
| 2020 nov., oppg. 6 | Quicksort mot Randomized-Quicksort | Tema 5 | Ikke kontrollert. |
| 2021 des., oppg. 2 | Quicksort(A, 1, n) | Tema 5 | Ikke kontrollert. |

Eksamen 2019 nov. har samme rekurrens som 2025 des. oppg. 14 (T(n) = T(n−1) + 2n−1). Den trenger ikke egen kopi.

## 5. Øving 3

- Tema 7 viser 18 kort: 14 i `eksamen/ov3-kort.tsx` og 4 i `eksamen/lec3-eksamenskort.tsx` (o3-4, o3-12, o3-21, o3-22). Dokumentasjonen sier 17. Telling og dokumentasjon må samsvare.
- Utelatt med begrunnelse (dokumentert): 9, 11 (Python), 20 (variabelskifte, ikke pensum), 23, 24 (uten løsningsforslag).
- Oppgave 12 brukes som eksempel C i tema 6. Det er riktig.
- Ikke kontrollert mot `lf-03.pdf` i denne runden.

## 6. Figurer i lysarkene (kontrollert)

| Lysark | Hva som vises | Brukes i læremiddelet? |
|---|---|---|
| s. 52–57 | Rekursjonstre for T(n) = T(n−1) + 1, linje for linje | Tema 2 bruker en tilsvarende tabell, ikke et animert tre. |
| s. 147–148 | Merge-Sort-tre med bokser per nivå, «lg(n) + 1 rader, og summen av arbeidet i hver rad er n» | Tema 2 og 4 bruker en tabell. Figuren kan vises som animert tre. |
| s. 151–163 | Partition med x, i og j, steg for steg | Tema 5 (QsTreeSim og QsRuntimeFig). |
| s. 173–177 | Gode og dårlige splitt på annethvert nivå, og hvorfor summen blir n lg n | **Ikke brukt.** Kan gi intuisjonen for C5. |
| s. 204 | Masterteoremet med farger: a (blå), b (rød), f(n) (teal), n^(log_b a) som «vannskillefunksjon» | Tema 6 bruker formler og andre farger (a teal, b oransje, f rosa). Fargene bør samsvare med lysarkene, eller lysarkets bruk bør forklares. |
| s. 223–243 | De tre tilfellene som formler og tekst. Ingen figur. | Tema 6 har tre figurer (`MtCaseFig`). Dette er et bidrag. |

## 7. Funn i eksisterende forelesning 3

1. **Gjentakelse.** Merge-Sort-rekurrensen løses tre ganger (tema 2 med tre metoder, tema 4 med tre nivåer, tema 6 eksempel A). Bisect løses tre ganger (tema 2, tema 3 og tema 6 eksempel E). Det bryter prinsipp 7 i `docs/tdt4120-pedagogisk-standard.md`.
2. **Mye tekst** i tema 1, 2 og 6. Kvalitetssikringen har allerede notert dette som restpunkt 9.
3. **Rekursjonstrær** i tema 2 er bokser i en tabell. De vises ikke trinn for trinn. Masterteoremet har ingen figur som forklarer hvorfor de tre tilfellene gir ulike svar. Det er akkurat det du ba om.
4. **Lysarkets farger** for a, b og f(n) avviker fra lysarkene. Lilla c i tema 6 og tema 8 er samme farge som `key` og pivot i andre simuleringer.
5. **Kortreferanse til eleven.** Tema 6 sier «se e25d-15 nederst». Det er en kortreferanse, ikke en forklaring.
6. **Eksamensrepetisjonen** (tema 8) er kontrollert som tekst, men ikke visuelt.
7. **Status i `docs/tdt4120-pedagogisk-standard.md`** sier at forelesning 3 ikke er startet. `docs/tdt4120-kvalitetssikring.md` sier at den er godkjent 2026-11-28. Statusen må samsvare.
8. **Konsollfeil** `MS_A` i `lec3-sim.tsx` er fortsatt åpen (importsyklus). Dokumentert i kvalitetssikringen.

## 8. Åpne spørsmål til Julie

1. Skal forelesning 3 revideres etter denne briefen, eller er den godkjente versjonen fra 2026-11-28 nok? Jeg foreslår revisjon. Simuleringene for Merge-Sort, Binærsøk og Quicksort beholdes.
2. Skal forventet kjøretid for Randomized-Quicksort vises som utledning (CLRS 7.4.2, indikatorvariabler), eller som intuisjon med gode og dårlige splitt?
3. Skal kandidatene i 4d legges inn etter kontroll mot løsningsforslagene? Jeg anbefaler 2023 des. 3b først.

---

## Oppdatering 2026-11-29: etter godkjenning av planen

Julie godkjente planen med disse presiseringene: Kateter som pedagogisk tilleggsressurs, forelesning 3 gjennomgås på nytt etter den nye standarden, Randomized-Quicksort skal ha intuitiv forklaring først og formell utledning etter pensum, og eksamensoppgaver skal legges inn etter kontroll mot løsningsforslag.

**Endret i denne runden**

- **C5 (Quicksort og Randomized-Quicksort):** Nå dekket. Tema 5 har en intuisjonsfigur med n = 16 (jevne og ujevne splitt, halvparten gode, Σ = n per nivå), og en formell utledning av forventet antall sammenligninger, med kontroll for n = 4 (4,83 ≤ 16,7). Pensum er Kap. 7 i sin helhet, og utledningen er CLRS 7.4.2.
- **Eksamenskort lagt inn** (`eksamen/lec3-eksamenskort.tsx`), alle i tema 6:
  - `e23d-3b`: 2023 des., oppg. 3b. T(n) = 2T(n/4) + √n lg²n, Θ(√n lg³ n). Kontrollert mot løsningsforslaget.
  - `e22d-7`: 2022 des., oppg. 7. T(n) = 4T(n/2) + n² lg n, Θ(n² lg² n). Kontrollert mot løsningsforslaget.
  - `e17d-c`: 2017 des., oppg. 2c. T(n) = T(n/3) + lg n, Θ(lg² n). Kontrollert mot løsningsforslaget. Lenken til oppgaven mangler, fordi PDF-en ikke er i Drive-listen.
- **Rettet:** `e24a-14` har fått fjernet merknaden til meg i oppgaveteksten, og fellen «2^(n²+n+1)» er skrevet om. Formelen stemmer for n = 0, 1 og 2, men gir 2¹³ for n = 3, mens T(3) = 2¹⁵.
- **Gjentakelser fjernet:** Eksempel E (Bisect) i tema 6 er tatt ut, fordi det var samme rekurrens som i tema 2 og 3. Den generelle utregningen av Merge-Sort i tema 4 er tatt ut, fordi den var lik tema 2. Linje-for-linje-kjøretiden for Merge-Sort er beholdt.
- **Binærsøk:** større elementbokser, indekser som piller, og figuren kan skaleres opp til 1,25 på brede skjermer.
- **Merge-Sort:** bruker Kateters array `38, 27, 43, 10`. Figuren kan skaleres opp til 1,3 på brede skjermer.
- **Kateter:** dokumentert i `docs/tdt4120-pedagogisk-standard.md`.

**Ikke gjort, og åpent**

- **Kateter-videoer:** Jeg fant ingen videoer på de åtte temasidene jeg sjekket (Problemer og algoritmer, Datastrukturer, Splitt og hersk, Sortering i lineær tid, Rotfaste trestrukturer, Dynamisk programmering, Grådige algoritmer og Traversering av grafer). Sidene har tekst og interaktive illustrasjoner. Videoinnhold er derfor ikke gjennomgått, og ingen videolenke er lagt inn.
- **Visuell standard ikke nådd fullt ut:** Quicksort, Randomized-Quicksort og Merge-Sort bruker fortsatt trestrukturen. Den er ikke bygget om til samme horisontale layout som Insertion-Sort. Merge-Sort-figuren har fortsatt tom plass over arbeidsområdet. På mobil ligger det sticky topbar over øverste del av figuren.
- **Masterteoremet:** Fargene for a, b og f(n) er ikke endret til lysarkets farger. Det er ikke laget en egen figur for hvorfor tilfellet velges.
- **Tema 2:** Rekursjonstrærne er fortsatt tabeller med bokser, ikke animerte trær.
- **Kandidater ikke lagt inn:** 2023 aug. 12 (T(n) = 2T(n/2) + n/lg n, der masterteoremet ikke gjelder), 2019 aug. 7, 2021 aug. 6 og des. 7 (iterasjon), 2019 aug. 5 (binærsøk), 2020 nov. 6 og 2021 des. 2 (Quicksort).
- **Ikke kontrollert på nytt:** Z1–Z10, øving 3 mot `lf-03`, og tema 8 visuelt.

---

## Oppdatering 2026-11-29 (runde 2): visuelle forbedringer og kvalitetssikring

**Visualisering**

- Trestrukturen for Merge-Sort og Quicksort er beholdt. Simuleringene bruker nå samme mørke Mac-kodevindu, samme kompakte variabelpanel (indekser som piller, verdier som firkanter) og samme gule forklaringsboks som Insertion-Sort. Felles ramme: `lec3-mac.tsx`.
- Merge-Sort og Quicksort (og Randomized-Quicksort) bruker Kateters videoeksempler: `58, 1, 3, 20, 5, 8, 19, 7` og `3, 8, 7, 5, 9, 4, 2, 6`. Merge-Sort-treet er generalisert til 8 elementer.
- Ekte rekursjonstrær (`lec3-rectree.tsx`) i tema 2 for Bisect, Merge-Sort og Quicksort i verste tilfelle. Figurene viser størrelse per kall, kostnad per kall, kostnad per nivå, høyde og total kostnad.
- Masterteoremet (tema 6): tre rekursjonstrær med n = 8 som viser hvorfor hvert tilfelle gir sin kjøretid: Θ(n²) i bunnen, Θ(n lg n) med lik kostnad per nivå, og Θ(n²) i roten.

**Kateter**

- Videoene er funnet. De ligger på underseksjonene, for eksempel `/kurs/algdat/splitt-og-hersk/merge-sort`, og er Vimeo-spillere som lastes inn dynamisk etter at siden er åpnet. Videoinnholdet er ikke lest. Dokumentert i `docs/tdt4120-pedagogisk-standard.md`.
- Funnet faglig avvik: Quicksort-videoen viser `3, 5, 4, 2, 6, 8, 7, 9` etter den første partisjonen. Pseudokoden i lysarkene gir `3, 5, 4, 2, 6, 7, 8, 9`. Dette er skrevet i standarden og må kontrolleres før videoen anbefales.

**Eksamen**

- Nytt kort `e21a-6` (2021 aug., oppg. 6): T(n) = T(n−1) + n − ½, Θ-løsning n²/2. Kontrollert mot løsningsforslaget.
- `e23d-3b`, `e22d-7` og `e17d-c` er lagt inn i runde 1 (2017 des. er oppgave 2c, ikke 3c).
- Ikke lagt inn: 2023 aug. 12 (T(n) = 2T(n/2) + n/lg n). Masterteoremet gjelder ikke der, og løsningen Θ(n lg lg n) bruker harmoniske summer, som ikke er tatt i pensum.

**Øving 3 mot `lf-03`**

- Oppgave 10, 13, 14, 15, 16, 17, 18 og 19 er kontrollert mot løsningsforslaget. Svarene stemmer.
- Oppgave 2, 3, 5, 7 og 8 er bare delvis kontrollert. Svaralternativene er sjekket mot løsningsforslagets forklaring, men ikke mot oppgaveteksten. Oppgave 6 er ikke sjekket i denne runden.

**Ikke gjort ennå**

- Partition som egen figur (den finnes som tre i Quicksort-simuleringen).
- Fargene for a, b og f(n) i masterteoremet er ikke endret til lysarkets farger.
- Z1–Z10 er ikke kontrollert i denne runden.
- Tema 8 er ikke sjekket visuelt.
- Mobil: sticky topbar overlapper øverste del av Merge-Sort-treet ved visning på 375 px.

---

## Oppdatering 2026-11-29 (runde 3): Binærsøk

Binærsøk er skrevet om etter Insertion-Sort-standarden. Julie skal godkjenne før Merge-Sort.

- Én horisontal rad med tallboksene. Søkeområdet [p..r] vises med en bøyle under, og elementene utenfor dimmes slik at søkeområdet krymper.
- Søkeverdien v vises som en indigo tallboks, og en pil peker fra v til midten når vi sammenligner.
- p, q og r har faste farger (brun, turkis, grønn) i figur, pseudokode, variabelpanel og utregninger.
- Indekser er avrundede piller, og verdier er firkanter. Ingen overlapp.
- Kodevinduet er mørkt med tre prikker. Den gule forklaringsboksen er lys i begge moduser.
- Ekstern kontroll: USFCA Galles (binary search) er studert i nettleseren. VisuAlgo (sorting, bars og pseudokodepanel) er studert i nettleseren. AlgoMonster og Algorithm Visualizer er ikke tilgjengelige fra nettleseren, siden de er blokkert av sidepolicy.

---

## Oppdatering 2026-11-29 (runde 4): Binærsøk finjustert, Merge-Sort

**Binærsøk.** Fyllfarger i søkeverdien og i variabelpanelet. Indekspillene i utregningen (5, 7 og 6 i q) har samme form og farge som p, r og q i variabelpanelet. Mindre tomrom mellom v og arrayet. Venter på godkjenning.

**Merge-Sort.** Trestrukturen er beholdt. Ny figur i `lec3-msort.tsx`:

- Ett steg per element i flettingen, der sammenligningen og flyttingen vises sammen. Totalt 44 steg (tidligere 162).
- Gul stiplet ramme rundt delarrayet som behandles. Grønn ramme rundt ferdig sortert delarray. Foreldrenodene står uendret.
- L og R under treet, med i- og j-piller og k-markør i målplassen. Pilen viser hvilket tall som flyttes.
- Samme farger i pseudokode, variabelpanel og gul boks: p brun, q turkis, r grønn, i blå, j oransje, k fuchsia, L cyan, R rose.

Eksterne kilder for Merge-Sort: VisuAlgo (merge sort, bar-visualisering med depth-visning) er studert i nettleseren. USFCA Galles har ingen merge sort-side tilgjengelig (404). Algorithm Visualizer og AlgoMonster er blokkert av sidepolicy.

---

## Oppdatering 2026-11-29 (runde 5): Merge-Sort med fire elementer

- Eksempel: `[38, 27, 43, 10]`, i stedet for åtte elementer. Dette viser oppdeling, rekursive kall og fletting.
- 18 steg (tidligere 44). L og R vises først når de tas i bruk. Tomme sammenslåtte noder vises først når flettingen starter.
- Figur til venstre, og kodevindu, variabelpanel og gul forklaringsboks til høyre, slik som i Insertion-Sort.
- Standarden for eksempelvalg og gjennomgående regler står i `docs/tdt4120-pedagogisk-standard.md`.
- Venter på godkjenning. Quicksort er ikke startet.

---

## Oppdatering 2026-11-29 (runde 6): Merge-Sort, fargekoding og synkronisering

- Indekser p, q og r vises som fargede piller over tallboksene i treet. Under flettingen vises i, j og k på samme måte, over L, R og målplassen.
- Fyll: delarrayet som behandles, venstre (cyan) og høyre (rose) halvdel, sammenlignede elementer (blå for i, oransje for j), flyttet element (grønt når det er skrevet), og ferdige delarrayer (grønt fyll).
- Indekser er piller, verdier er firkanter, i alle steg.
- Synkronisering: steget der to kall grupperes viser hver verdi med kallets navn (venstre/høyre). Variabelpanelet, pseudokoden, forklaringen og figuren viser samme tilstand i alle 18 steg.
- Venter på godkjenning. Quicksort er ikke startet.

---

## Oppdatering 2026-11-29 (runde 7): Farger styrer oppmerksomheten

- Sterke halvdelsfarger (L cyan, R rose) vises bare på delarrayet og elementene i det aktive steget. Tidligere delarrayer er grå, men beholdes i treet.
- Gul forklaringsboks: kort overskrift, fargekodet sammenligning eller utregning, resultat, og én setning ved behov.
- L og R ligger rett under det øverste flettede nivået. Figuren er full bredde på smale skjermer, slik at tallboksene forblir store.
- Prinsippet er dokumentert i `docs/tdt4120-pedagogisk-standard.md` og gjelder alle senere algoritmer.
- Venter på godkjenning. Quicksort er ikke startet.

---

## Oppdatering 2026-11-29 (runde 8): faglig kontroll av Merge-Sort, Quicksort og Randomized-Quicksort

**Merge-Sort, alle 18 steg** er kjørt gjennom generatoren og lest steg for steg. Pseudokodelinjene, variabelpanelet, forklaringen og figuren stemmer i alle steg. Én formulering («1 går til 2») var tvetydig og er endret til «pekeren i går fra 1 til 2».

**Quicksort** (`lec3-qsort.tsx`), eksempel `[5, 2, 4, 3]`, 14 steg. Pivot er siste element. Partisjonen er vist steg for steg: pivot og i-startpunkt, én sammenligning per j, bytte der det trengs, og plassering av pivot. Resultatet er `[2, 3, 4, 5]`. Sjekket: partisjonen gir q = 2, og delarrayene [2] og [4, 5] er riktig.

**Randomized-Quicksort**, samme eksempel, 26 steg. Tilfeldige valg er faste: 2, 4 og 2, slik at figuren kan gjentas. Sjekket: RANDOM-valget og bytten før partisjonen, og de tre partisjonene gir samme sluttresultat.

Begge er sjekket med generatoren. Visuell kontroll i nettleser er gjort for Quicksort (steg 5 og 9, og sluttilstand) og Randomized-Quicksort (sluttilstand). Ikke alle steg er sjekket visuelt.

- Venter på godkjenning. Forelesning 4 er ikke startet.

---

## Oppdatering 2026-11-29 (runde 9): Quicksort og Randomized-Quicksort bygget om

Treet beholder historikken, som Merge-Sort:

- Øverst: inputraden med det opprinnelige segmentet. Den endres ikke senere.
- Under: partisjonsraden der PARTITION utføres. Den viser bånd for ≤ x (blått) og > x (fiolett), pivot x (rosa), i og j som piller, og ferdig plassert pivot (grønn).
- Bytt vises som to piler med verdiene som flyttes. Pilene starter under indeksnumrene.
- Under partisjonsraden: barnas inputrader, som får egne partisjonsrader. Enkeltelementer tegnes ikke som egne noder.
- Nederst: resultatraden, som er et eget nivå og ikke en overskriving av tidligere noder.

**Randomized-Quicksort:** det tilfeldige valget vises som i-markør i partisjonsraden. Elementet byttes med A[r] før PARTITION, og bytten vises som to piler. Inputraden over viser fortsatt den opprinnelige rekkefølgen.

**Faglig kontroll med generatoren:**

- Quicksort, 14 steg, `[5, 2, 4, 3]`. Pivot 3 gir q = 2. Venstre [2] er ferdig, og høyre [4, 5] sorteres. Resultat `[2, 3, 4, 5]`.
- Randomized-Quicksort, 26 steg. Tilfeldige valg er faste: 2, 4 og 2. Tekst, variabelpanel og pseudokode er kontrollert steg for steg. Bytt før PARTITION vises i steg 3–4.
- Feil som er rettet i denne runden: en tekst sa «5 går til venstre» når 5 faktisk går til høyre. Bytt av pivot i steg der pivot er ferdig plassert, manglet piler og forklaring. Markører utenfor raden (i = p − 1) vises ikke; verdien står i variabelpanelet.

**Visuell kontroll i nettleser:** Quicksort steg 1, 3, 5, 8 og 14, og Randomized-Quicksort steg 4 og 26, på skrivebord. Quicksort steg 1 er også sjekket på mobil (375 px). Ikke alle steg er sjekket visuelt. Steg 9–13 og 15–25 er kontrollert via generatoren, men ikke i nettleseren.

**Ikke gjort:** ingen commit, push, merge eller publisering. Forelesning 4 er ikke startet. Midlertidige forhåndsvisningsfiler er slettet.

- Venter på godkjenning av Quicksort og Randomized-Quicksort.

---

## Oppdatering 2026-11-29 (runde 10): pseudokode mot kildene, fargematching og områder

**Kilder for pseudokoden**

- Lysark: `forelesn03_kort.pdf` (lokal kopi i `3.semester/Algdat`). Sidene er PDF-sider. Gjennomgått i tekst og som renderte sidebilder.
  - PARTITION: PDF-side 154–161. Linjene 1–8 er `x = A[r]`, `i = p − 1`, `for j = p to r − 1`, `if A[j] ≤ x`, `i = i + 1`, `exchange A[i] with A[j]`, `exchange A[i + 1] with A[r]`, `return i + 1`.
  - QUICKSORT: PDF-side 164–170. Linjene 1–4 er `if p < r`, `q = Partition(A, p, r)`, `Quicksort(A, p, q − 1)`, `Quicksort(A, q + 1, r)`.
  - RANDOMIZED-PARTITION og RANDOMIZED-QUICKSORT: PDF-side 196–197. `i = Random(p, r)`, `exchange A[r] and A[i]`, `return Partition(A, p, r)`.
  - MERGE-SORT: PDF-side 123–129, med `if p ≥ r`, `q = ⌊(p + r)/2⌋` og `Merge(A, p, q, r)`. MERGE med vaktposter: PDF-side 110–119. Sidebildet for MERGE-SORT (PDF-side 124, `p ≥ r`) er kontrollert visuelt. MERGE er kontrollert i tekst.
  - BISECT: PDF-side 78–92. `if p ≤ r`, `q = ⌊(p + r)/2⌋`, `if v == A[q]`, `elseif v < A[q]`, `else return`, `return nil`.
- CLRS 4. utgave (lokal PDF), bokens sider: QUICKSORT s. 183, PARTITION s. 184, RANDOMIZED-PARTITION og RANDOMIZED-QUICKSORT s. 192 (avsnitt 7.3). Linjene i CLRS er like lysarkene.

**Rettet i denne runden**

- PARTITION: `bytt A[i] og A[j]` og `bytt A[i + 1] og A[r]` er erstattet med lysarkets `exchange A[i] with A[j]` og `exchange A[i + 1] with A[r]`.
- RANDOMIZED-PARTITION: `RANDOM(p, r)` er `Random(p, r)`, `bytt A[r] og A[i]` er `exchange A[r] and A[i]`, og `PARTITION` er `Partition` i returlinjen, som i lysarkene.
- BISECT: `else if` er `elseif`, slik lysarket har det.
- MERGE-SORT og MERGE er uendret. Teksten i `MS_CODE` samsvarer med lysarket.

**Fargematching i Quicksort og Randomized-Quicksort**

- Én rolle, én farge: i blå, j oransje, x rosa, > x fiolett, ferdig grønn. Ikke undersøkt er grå og stiplet.
- Samme farge i tallboksen, i bytte-pilen, i variabelpanelet og i den gule forklaringen. Element som skifter rolle etter et bytte får ny farge, og teksten sier hvilken plass det nå står på.
- Tallboksene er firkanter. Indeksene er piller. Bytte-verdiene er firkantede bokser ved pilene.
- Ingen permanent fargelegend. Områdene har korte etiketter: ≤ x, > x og ikke undersøkt.
- Tidligere rader dempes. Resultatraden står sterkt nederst.
- Den gule boksen er kortere: en sammenligning, ett svar, én handling.

**Kontroll**

- Generatoren: Quicksort 18 steg, Randomized-Quicksort 30 steg. Alle steg er lest for tekst, variabler og markører. Pseudokodelinjene følger stegene.
- Nettleser, lys og mørk modus: Quicksort steg 5, 6, 9 og 18 (lys), og steg 6 (mørk). Randomized-Quicksort steg 4 (mørk). Ikke alle steg er sjekket visuelt.
- `npm test`: 100/100.

**Ikke gjort:** ingen commit, push, merge eller publisering. Forelesning 4 er ikke startet. Midlertidige forhåndsvisningsfiler er slettet.

- Venter på godkjenning av Quicksort og Randomized-Quicksort.

---

## Oppdatering 2026-11-29 (runde 11): kompakt tre, pivotvalg og fullstendig nettleserkontroll

**Endringer i treet (Quicksort og Randomized-Quicksort)**

- Inputradene for delarrayene er fjernet. Et delarray vises som partisjonsraden sin rett under forelderen. Verdiene i den raden er det delarrayet hadde etter forelderens partisjon, så historikken er bevart uten duplikate rader.
- Øverst står fortsatt det opprinnelige arrayet, og nederst resultatet.
- Tallbokser (56 px), avstand mellom cellene og kodevinduet er uendret. Radavstanden er 140 px.
- Randomized-Quicksort: de faste tilfeldige indeksene er endret fra `2, 4, 2` til `3, 1`. Treet blir 4 nivåer (2 partisjonsnivåer) i stedet for 7 rader. Første valg (indeks 3) byttes med A[r] og gir delene `[2, 3]`, `4`, `5`. Andre valg (indeks 1) i `[2, 3]` gir `2` og `3`. Begge bytter ut elementet før PARTITION.
- Quicksort (deterministisk pivot, siste element): 18 steg, samme resultat.

**Andre rettelser**

- Bytte-etiketter er plassert på hver sin side av midtpunktet, slik at to labels mellom naboceller ikke overlapper.
- Etiketten for ikke-undersøkte elementer er endret fra «ikke undersøkt» til «ikke sett», fordi den må få plass i ett-cellers bånd. Dette er en bevisst endring.
- Etiketter for bånd (≤ x, > x, ikke sett) ligger nederst i båndet, under indeksene. Pilene starter under båndene.
- Tellere for sammenligninger og bytt står på samme linje som stegnummeret, så høyre kolonne blir lavere.
- Knappen «Start på nytt» heter «Start».
- Pseudokoden, fargene, Mac-kodevinduet og trestrukturen er ikke endret.

**Kontroll**

- Generatoren: alle steg er kontrollert for bånd (≤ x / > x i riktige celler), at bytte-labelene samsvarer med verdiene i cellene før bytte, at markører står innenfor raden, og at resultatet er sortert.
- Nettleser: for hvert steg er det målt overlapp mellom tallbokser, indeksplasser, markører, etiketter og båndrammer, og om noe er kuttet utenfor figuren. Dette er gjort for alle 18 steg i Quicksort og alle 26 steg i Randomized-Quicksort, på Mac-bredde (1440×900) og liggende iPad (1180×820), i lys og mørk modus. Ingen overlapp eller kutting ble funnet.
- Visuell gjennomgang med skjermbilder: alle steg i begge simuleringene på liggende iPad i lys modus. Pilretning, farger og teksten er sjekket. Mac og mørk modus er kontrollert automatisk, ikke visuelt steg for steg.
- Høyde: hele simuleringen (figur, pseudokode, variabelpanel og forklaring) er synlig samtidig. Quicksort er 664 px høy, og Randomized-Quicksort er 760 px høy.
- `npm test`: 100/100.

**Ikke gjort:** ingen commit, push, merge eller publisering. Forelesning 4 er ikke startet. Midlertidige forhåndsvisningsfiler er slettet.

- Venter på godkjenning av Quicksort og Randomized-Quicksort.

---

## Oppdatering 2026-11-29 (runde 12): fullført pensumkontroll, rekursjonstrær og masterteoremet

Denne runden fullfører kontrollen. Den erstatter statusene i kapittel 1, 2, 4, 5 og 7 der de er i strid med det som står her.

**Kilder brukt i denne runden**
- Pensumheftet 2026: læringsmål C1–C7, Z1–Z10, og appendiks C (iterasjon) og D (Bisect og Bisect′).
- Lysark `forelesn03_kort.pdf`: sidene for rekursjonstreet (s. 52), masterteoremet med farger (s. 204) og de tre tilfellene (s. 223–243).
- CLRS 4. utgave, lokal PDF: QUICKSORT s. 183, PARTITION og løkkeinvarianten s. 184–185, RANDOMIZED-QUICKSORT s. 192.
- Øving 3 med løsningsforslag `lf-03.pdf`: alle oppgaver med fasit.
- Tidligere eksamener med løsningsforslag (`Tidligere eksamener/`): 2017 des., 2021 aug., 2022 des., 2023 des., 2024 aug., 2024 des., 2025 des., 2026 aug.
- Eksterne visualiseringer, søk i juni 2026: Oakland-kurset «Master Theorem: Visual Proof» (per-nivå-kostnad og vannskillen), Cornell CS 3110 recitation 18 (rekursjonstre og masterteorem), VisuAlgo recursion (rekursjonstre). Søkeresultatene er lest, men sidene er ikke åpnet fullt ut.

**1. Læringsmål C1–C7 (pensumheftet)**

| Mål | Status | Hvor | Merknad |
|---|---|---|---|
| C1 Rekursiv dekomponering og induksjon | Dekket | Tema 1 og 2 | Induksjonsstigen i tema 1, substitusjon i tema 2. |
| C2 Splitt og hersk | Dekket | Tema 1 | DCSkjema. |
| C3 Bisect og Bisect′ | Dekket | Tema 3 | Bisect′ er med, og korrektheten står nå som induksjon. |
| C4 Merge-Sort | Dekket | Tema 4 | Pseudokoden er lik lysark s. 110–129. Korrekthet er lagt til. |
| C5 Quicksort og Randomized-Quicksort | **Dekket** | Tema 5 | Forventet kjøretid for Randomized-Quicksort er utledet med indikatorvariabler (CLRS 7.4.2), med kontroll for n = 4. Tidligere «delvis» var utdatert. |
| C6 Rekurrenser: substitusjon, rekursjonstre, masterteorem | Dekket | Tema 2 og 6 | Rekursjonstrærne er nå store, med konkrete tall først. Masterteoremets tre tilfeller har figur med vannskille og kostnad per nivå. |
| C7 Iterasjonsmetoden | Dekket | Tema 2, avsnitt 5 | Pensum appendiks C. Ett eksempel for Bisect og ett for Merge-Sort. |
| A7 Induksjon | Dekket | Tema 2 og korrektheten i tema 3–5 | |

**2. Overordnede og generelle mål (Z1–Z10, gjelder hver algoritme)**

| Mål | Status | Hvor |
|---|---|---|
| Z1 Formell definisjon av problemet | Dekket | Tema 8, tabellen «Input, forutsetninger og korrekthet», og oppgaven i hver algoritme. |
| Z2 Tilleggskrav | Dekket | Bisect krever sortert A. Tema 3 og tema 8. |
| Z3 Utføre algoritmen trinn for trinn | Dekket | Simuleringene i tema 3, 4 og 5. |
| Z4 Korrekthetsbevis | **Dekket nå** | Bisect (induksjon, tema 3), Merge-Sort (induksjon, tema 4), Quicksort (løkkeinvarianten i PARTITION, tema 5). |
| Z5 Styrker og svakheter | **Dekket nå** | Merge-Sort og Quicksort i tema 4 og 5, og tabellen i tema 8. |
| Z6 Kjøretider under ulike omstendigheter | Dekket | Tema 3, 4, 5 og tema 8. |
| Z7–Z8 Datastrukturer | Ikke relevant | Ingen datastrukturer utover tabeller i forelesning 3. |
| Z9–Z10 Input og output | Dekket | Tema 8, tabellen. |

**3. Øving 3 (`lf-03.pdf`)**
- Alle 18 kort er kontrollert mot fasiten: oppgave 2–8, 10, 12–19, 21 og 22. Riktige svar og oppgavetekst er sammenlignet med fasit.
- Utelatt med begrunnelse: oppgave 9 og 11 (Python-kode, ikke i simuleringene), 20 (variabelskifte, ikke pensum etter CLRS 4), 23 og 24 (ingen offisiell fasit).
- Oppgave 20 har en løsning uten variabelskifte i fasiten, som bruker rekursjonstreets høyde. Den er ikke lagt inn. Det er et valg for Julie.
- Kommentaren i `ov3-kort.tsx` er rettet. Den sa at oppgave 10 var utelatt, men kortet finnes.

**4. Eksamenskort i forelesning 3, mot løsningsforslagene**

| Kort | Årgang og oppgave | Fasit | Status |
|---|---|---|---|
| `e25d-14` | 2025 des. 14 | n² | Stemmer. |
| `e24a-14` | 2024 aug. 14 | 2^(2^(n+1) − 1) | Stemmer. Teksten er rettet tidligere. |
| `e23d-3a` | 2023 des. 3a | Θ(n²) | Stemmer. |
| `e26a-14` | 2026 aug. 14 | Θ(n lg n) | Stemmer. |
| `e21a-6` | 2021 aug. 6 | n²/2 | Stemmer. |
| `e26a-4` | 2026 aug. 4 | Θ(n²), randomisering hjelper ikke | Stemmer. |
| `e24d-16` | 2024 des. 16 | To rekkefølger er riktige | Stemmer. |
| `e26a-13` | 2026 aug. 13 | Θ(n^(log₂ 3)) | Stemmer. **Merk:** hintet «log₂ 3 = 1.5496» står i den offisielle oppgaven, men er feil. Riktig verdi er 1,585. Kortet viser hintet som i oppgaven, og tema 6 har en merknad om det. |
| `e25d-15` | 2025 des. 15 | Θ(n² lg³ n) | Stemmer. |
| `e24d-11` | 2024 des. 11 | Θ(√n lg^(3/2) n) | Stemmer. |
| `e23d-3b` | 2023 des. 3b | Θ(√n lg³ n) | Stemmer. |
| `e22d-7` | 2022 des. 7 | Θ(n² lg² n) | Stemmer. |
| `e17d-c` | 2017 des. 2c | Θ(lg² n) | Stemmer. |

Alle 13 er kontrollert mot offisiell oppgavetekst og fasit. Kandidatene i kapittel 4d er fortsatt ikke lagt inn.

**5. Figurer og læremiddel**
- Rekursjonstrærne i tema 2 er omarbeidet: konkrete tall, nummererte nivåer, og generell formel etterpå.
- Masterteorem-figuren i tema 6 erstatter de gamle tre figurene og `MtCasesTrees`. Den viser vannskillen, sammenligningen og kostnaden per nivå.
- Fargene i formlene er nå lysarkets: a blå, b rød, f(n) teal, vannskillen fiolett. Tidligere var de andre.
- Tema 6 peker ikke lenger til eksamenskort som referanse («se e25d-15 nederst»).

**6. Åpne punkter (for Julie)**
1. Kandidatene i kapittel 4d (for eksempel 2023 des. 3b er allerede lagt inn). Skal de andre legges inn?
2. Oppgave 20 i øving 3 uten variabelskifte. Skal den legges inn?
3. Merge-Sort-rekurrensen løses fortsatt flere ganger: i tema 2 (tre metoder), i tema 4 (kjøretid linje for linje) og i tema 6 (eksempel A). Det er bevisst fordi hver metode har sitt formål, men det kan forkortes.
4. Eksamensforelesningen (`Eksamensforelesning.pdf`) er ikke brukt som fasit.

**Ikke gjort:** ingen commit, push, merge eller publisering. Forelesning 4 er ikke startet.

---

## Oppdatering 2026-11-29 (runde 13): kandidater, øving 3 oppgave 20, gjentakelser og sluttkontroll

**Nye eksamenskort** (`eksamen/lec3-eksamenskort.tsx`). Hver nye oppgave dekker en type som ikke var representert før.

| Kort | Type | Fasit | Hvorfor den er lagt inn |
|---|---|---|---|
| `e23a-12` (august 2023, oppg. 12) | T(n) = 2T(n/2) + n/lg n. Masterteoremet gjelder ikke, og rekursjonstreet gir Θ(n lg lg n) | Θ(n lg lg n) | Ingen kort viste at masterteoremet kan falle utenfor. Rekursjonstreet gir en harmonisk sum. |
| `e21d-7` (desember 2021, oppg. 7) | Iterasjon med teleskopsum, T(n) = T(n−1) + lg(n/(n−1)), T(1) = 0, og induksjon | T(n) = lg n | Eneste iterasjonskort med telescoping. `e21a-6` er en sumoppgave. |
| `e19a-5` (august 2019, oppg. 5) | Kort beskrivelse av binærsøk og kjøretiden | Θ(lg n) i verste tilfelle | Tema 3 hadde ingen eksamensoppgave. Dekker C3. |

**Rettelser merket tydelig.** `e21d-7` har en merknad om at oppgaven skriver `lg n/(n−1)`, mens fasiten tolker det som `lg(n/(n−1))`. Originalteksten er beholdt. `e26a-13` har merknaden «Rettelse: hintet i eksamensoppgaven er feil». `e23a-12` har merknaden om at oppgaven ble tatt ut av sensur der det var til fordel for kandidaten.

**Øving 3 oppgave 20** (`eksamen/ov3-kort.tsx`). Oppgaven er `T(n) = 4T(⌊√n⌋) + n³`, `T(2) = 1`, og høyden på treet er Θ(lg lg n). Den løses med rekursjonstreet, uten variabelskifte, slik at den er innenfor pensum. Kortet er lagt inn. Oppgave 9, 11, 23 og 24 er fortsatt utelatt, fordi 9 og 11 er Python-kode, og 23 og 24 mangler offisiell fasit.

**Fargekoding.** `xc` i eksamenskortene brukte tidligere andre farger enn figurene. Nå bygger den på `MK` i `lec3-splitt-og-hersk-farger.tsx`, slik at a er blå, b rød, f(n) teal, vannskillen fiolett, og summer grønne. Det samme gjelder formler i tema 2, 6 og 8.

**Gjentakelser av Merge-Sort-rekurrensen.** Iterasjonseksemplet for Merge-Sort i tema 2 er fjernet, fordi det gjentok rekursjonstreet og substitusjonen uten nytt innhold. Substitusjonen beholdes, fordi den viser metoden. Eksempel A i tema 6 beholdes, fordi det viser masterteoremet. Sammenhengen mellom algoritme og kjøretid er i tema 4 (kjøretid linje for linje) og i treet i tema 2.

**Sluttkontroll**
- Masterteorem-figuren er kontrollert i mørk modus og på liggende iPad (1180×820). Tre kort står side om side, og tallene er lesbare.
- Eksamenskortene har fullstendig oppgavetekst og steg-for-steg-løsning, og alle 16 kort i forelesning 3 har steg og fasit.
- Den automatiske overlappskontrollen er gjort for alle steg i Quicksort og Randomized-Quicksort i forrige runde. De godkjente simuleringene er ikke endret i denne runden.
- `npm test`: 100/100. Alle temaene gjengis uten feil.

**Dokumentasjon.** Sjekklisten for neste forelesning ligger i [docs/tdt4120-pedagogisk-standard.md](docs/tdt4120-pedagogisk-standard.md). Den visuelle standarden, med kontrollmetoden, ligger i [docs/visuell-standard-simulering.md](docs/visuell-standard-simulering.md).
