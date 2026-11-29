# Pensumkontroll: forelesning 4 (Rangering i lineær tid)

Kontrollen er gjort 2026-11-29, etter at forelesning 4 er omarbeidet. Den følger `docs/tdt4120-pensumkontroll-forelesning-1.md` og `docs/tdt4120-pensumkontroll-forelesning-3.md`.

**Kilder, i prioritert rekkefølge**

- Pensumheftet 2026: forelesning 4 (side 15 i heftet), læringsmål D1–D7 og Z1–Z10.
- Lysark `forelesn04_kort.pdf`. Sidene 41, 98, 111, 129, 141 og 157 er rendret som bilder og sjekket mot pseudokoden. Andre sider er lest som tekst.
- CLRS 4. utgave: kap. 8.1–8.4 (s. 207–220) og kap. 9.1–9.3 (s. 221–239). Brukt til å sjekke pseudokode og begreper. Teorem 8.1, 8.2, 8.3 og Lemma 8.3 er lest.
- Øving 4 med løsningsforslag `lf-04.pdf`: alle 16 kort i `ov4-kort.tsx` og `lec4-kort.tsx` er kontrollert mot løsningen.
- Eksamener med løsningsforslag: 2022 des. 15, 2023 des. 8, 2024 des. 2 og 10, 2025 des. 3, 2026 aug. 7. Alle seks kort er kontrollert.
- Eksamensforelesningen (student) er ikke brukt som fasit.

**Pensumstatus**

| Mål | Status | Hvor |
|---|---|---|
| D1 Sorteringsgrensen | Dekket | Tema 1: beslutningstre for n = 3 med konkret input ⟨4, 9, 2⟩, og tabell for n!, lg n! og n lg n |
| D2 Stabilitet | Dekket | Tema 1 (definisjon), tema 4 og tema 5 (stabilitet visuelt) |
| D3 Counting-Sort | Dekket | Tema 4: A, C og B med identitetsmarkører (2′, 0′) |
| D4 Radix-Sort | Dekket | Tema 5: aktivt siffer i tallboksen, og feilvariantene fra lysarkene (side 225 og 235) |
| D5 Bucket-Sort | Dekket | Tema 6: bøtteindeks ⌊n · A[i]⌋, insertion-sort i bøtter, sammenslåing |
| D6 Randomized-Select | Dekket | Tema 2: én side videre, rangen oppdateres (i − k) |
| D7 Select | Dekket, statisk | Tema 3: grupper på fem, medianer og median av medianer. Ingen steg-for-steg-simulering, slik lysarket gjør. Pensum krever ikke grundig forståelse |
| Z1–Z10 | Dekket | Tema 8 og oppgavene i hvert tema |

**Pseudokode**

- Counting-Sort, Radix-Sort og Bucket-Sort følger lysarkene linje for linje. Bucket-Sort har linje 8 og 9 fra side 162 i lysarket.
- Randomized-Select følger lysark side 41: `RS(A, p, r, i)`, `Rand-Partition`, `k = q − p + 1`, og `RS(A, q + 1, r, i − k)`.
- Lysarket bruker `Rand-Sel` på side 31–33 og `RS` på side 41–53. Koden bruker `RS`, og avviket står her.
- Select er gjengitt med lysarkets linjer 12–18 (side 109). Linjene 1–11 vises ikke i lysarkene, og simuleringen er statisk.
- Beslutningstreet har ingen pseudokode i lysarkene. Kodevinduet viser reglene for treet.

**Kontroll av kortene**

- Øving 4: alle 16 kort stemmer med `lf-04`. Oppgave 11, 17, 19 (Python) og 21–23 (datastrukturer og CLRS uten løsning) er utelatt, med begrunnelse i kortfilen.
- Eksamenskort: `e26a-7`, `e25d-3`, `e24d-2`, `e24d-10`, `e22d-15` og `e23d-8` stemmer med løsningene. Ingen tekst er endret.

**Endringer i denne runden**

- Forelesning 4 er bygget på nytt med fem simuleringer: beslutningstre, Randomized-Select, Counting-Sort, Radix-Sort og Bucket-Sort. Select er en statisk figur.
- Teksten i tema 1 sa at hver sammenligning halverer mulighetene. Det er rettet: ett ja/nei-spørsmål deler mulighetene i to, men delene kan være ulike.
- Randomized-Select bruker fem elementer: ⟨5, 2, 4, 1, 3⟩, i = 4. Tre kall viser at rangen går fra 4 til 2, og fra 2 til 2 i venstre del. Den andre siden forkastes og vises grå.
- Radix-Sort bruker ⟨457, 329, 451, 839⟩. 451 og 457 har samme to første siffer, så stabiliteten må være på plass for å få riktig rekkefølge.
- Simuleringene er kontrollert med en generator som kjører alle steg, og med en nettleserkontroll for overlapp og kutting på 1180 × 820 (lys modus) og 1440 × 900 (mørk modus). Overlapp i Radix-Sort var overgangsanimasjoner, og de forsvant med animasjonen av.

**Oversikt og undervisningsdybde (runde 2)**

- Oversiktssiden har nå læringsmålene D1–D7 med original ordlyd, nummer, prioritet (! på D1 og D4), og lenke til temaet. Den gamle begrepslisten er fjernet for forelesning 4. Dette er den nye standarden, beskrevet i `docs/tdt4120-pedagogisk-standard.md`.
- Skrivemåten i pensumheftet er beholdt. Det betyr «lgn» i D1, som står i pensumheftet.
- Select (D7): den tekniske utdypingen er tatt bort fra hovedteksten. Pseudokoden ligger i et sammenleggbart felt, og den rekursive utregningen av kjøretiden er fjernet. Pensum krever bare at Select finner det i-te minste i O(n), og at den kan brukes til de k minste elementene.
- Teksten «Må kunne til eksamen» i tema 1 er fjernet, fordi målene nå står på oversikten.
- Randomized-Select og de andre algoritmene har fortsatt utledningene i sammenleggbare felt (`Utregning: …`).
- Counting-Sort: formlene i de gule boksene bruker tallbokser og indekspiller, slik som i Insertion-Sort. Fargene er de samme som i figuren og variabelpanelet.
- Visuell kontroll i lys og mørk modus: overlappskontroll for alle steg i alle fem simuleringene, på 1180 × 820 og 1440 × 900. Ingen overlapp eller kutting ble funnet.

**Pedagogisk runde 3 (hva, hvorfor, hvordan)**

- Hvert tema starter med en statisk figur som viser hva algoritmen løser: konkret input, spørsmål og output. Eksempelet for Randomized-Select er ⟨5, 2, 4, 1, 3⟩ og «det fjerde minste», med svar 4. Figurene ligger i `lec4-intro.tsx`.
- Beslutningstreet har ikke lenger kodevindu. Hver node viser de to tallene som sammenlignes, grenen som følges, og rekkefølgen i løvet.
- Teksten er kortet ned. Punktlister og definisjonslister er fjernet, og begrepene forklares i figurene. Tabellen over variablene i Counting-Sort er fjernet, fordi variablene vises i variabelpanelet.
- «Må kunne til eksamen»-blokken i tema 1 er fjernet, fordi målene står på oversikten. Select-teksten gjentar ikke lenger målet.
- Counting-Sort har tallbokser og indekspiller i de gule forklaringene, slik som i Insertion-Sort.
- Overlappskontroll er kjørt på nytt i lys og mørk modus for beslutningstreet og Randomized-Select. Ingen overlapp ble funnet.

**Trimming (runde 4)**

- Figurene for «hva» er fjernet. Hvert tema starter nå med én konkret setning før simuleringen.
- Sorteringsgrensen er et statisk beslutningstre for ⟨4, 9, 2⟩, og simuleringen er fjernet. Figuren viser de to tallene i hver node, den følgte stien og løvet 2, 4, 9. Teksten viser 3! = 6, to sammenligninger gir 4 utfall, og tre gir 8 ≥ 6. Tabellen over n!, lg n! og n lg n er i en sammenleggbar utdyping.
- Randomized-Select har én simulering, Treg-figuren for halvering og den sammenleggbare utregningen. Den dobbelte utregningen er fjernet.
- Select har én setning, den statiske figuren og den sammenleggbare pseudokoden.
- Radix-Sort, Bucket-Sort og Counting-Sort har én setning og simuleringen, samt sammenleggbar kjøretid og eksamen. Stabilitet er én setning.
- Eksamensrepetisjonen har tabellen over algoritmene og formlene. Fremgangsmåter er fjernet, fordi de gjentok simuleringene.
- Øving 4 har én setning om hva som er utelatt.

**Nybegynnergjennomgang (runde 5)**

- Hver algoritmesimulering har nå en kallstrip med kallet, parametere, variabler, hovedidé og returverdi. Variabelpanelet forklarer hver variabel der den brukes.
- Randomized-Select har et oppsettssteg: RS(A, 1, 5, 4), og svaret 4 vises før partisjonen starter.
- Begreper som brukes første gang, forklares der de står: pivot, rang, partisjon, siffer, bøtte, lineær tid, i forventning, [0, 1), lg og Ω.
- Pseudokodevinduet har tittelen «gul linje er steget», slik at det er tydelig hvordan simuleringen henger sammen med pseudokoden.

**Avslutning (runde 6)**

- Mac-kodevinduene har algoritmenavnet som tittel, slik som i forelesning 1 og 3.
- Kallstripen bruker samme farger for variablene som resten av simuleringen.
- Mørk modus er kontrollert for alle simuleringene med overlapp- og kuttkontroll. Ingen overlapp eller kutt ble funnet.
- Forelesning 4 er committet lokalt, i flere små commits. Ingenting er pushet, merget eller publisert.

**Åpent**

- Kateter: sidene for sortering i lineær tid lastes i Chrome, men undersøkelsesdelen og videoene for de enkelte algoritmene ble ikke funnet. Det brukes ikke som kilde i denne runden.
- Visualgo sin Counting-Sort er ikke stabil. Den brukes ikke som mal.
- Berkeley-demoen for Radix-Sort krever CalNet-innlogging, og den er ikke åpnet.
- Galles-visualiseringene for Counting og Radix er JavaScript-baserte, og de ble bare vurdert som layoutinspirasjon.
