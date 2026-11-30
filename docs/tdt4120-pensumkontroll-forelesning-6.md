# Pensumkontroll: forelesning 6 (Dynamisk programmering)

Kontrollen er gjort 2026-11-29, etter omarbeidingen av forelesning 6. Den følger `docs/tdt4120-pensumkontroll-forelesning-5.md`.
Godkjent av Julie 2026-11-29. Lokalt committet i små commits, ikke pushet. Gjenstående mindre avvik står under «Gjenstående avvik ved godkjenning».

**Kilder, i prioritert rekkefølge**

- Pensumheftet 2026: forelesning 6 (side 8 i heftet), læringsmål F1–F9, Z1–Z10 og appendiks E (0-1 ryggsekk, side 33–34 i heftet).
- Lysark `forelesn06_kort.pdf` (270 sider, animerte). Teksten er lest med PDFKit, og pseudokoden for Cut-Rod, FUNC′, Bottom-Up-Cut-Rod, LCS-Length, Print-LCS og Knapsack er sjekket mot koden linje for linje. Sidene 35, 60, 85, 140 og 243 er sett som bilder. Lysark 25–31 (lengste vei) er brukt til figuren for optimal delstruktur.
- CLRS 4. utgave: kap. 14.1, 14.3–14.4 og appendiks E. CLRS 14.1 brukes for `s[j]` og PRINT-CUT-ROD-SOLUTION, som ikke står på lysarkene.
- Øving 6 med løsningsforslag `lf-06.pdf` og INGInious-oppgavene. Nummereringen er den samme, 1–24.
- Øvingsforelesning 6 (`of-06.pdf`): nevner eksamensoppgavene som brukes i øvingsforelesningen.
- Tidligere eksamener 2016–2026 med løsningsforslag, søkt etter DP-oppgaver. Oppgavene som står her, er lest i løsningsforslagene.
- Eksamensforelesningen (student) er ikke brukt som fasit.

**Pensumstatus**

| Mål | Innhold | Status | Hvor i forelesning 6 |
|---|---|---|---|
| F1 ! | Delinstansgraf | Dekket | Tema 1: statisk figur for n = 4 |
| F2 ! | Designmetoden dynamisk programmering | Dekket | Tema 1 (begreper og gjenkjenning), tema 9 (fremgangsmåten) |
| F3 ! | Memoisering (top-down) | Dekket | Tema 2: rekursjonstre og memo-tre med cache |
| F4 | Iterasjon (bottom-up) | Dekket | Tema 3: r-tabellen med piler og maks-valg |
| F5 | Rekonstruksjon fra lagrede valg | Dekket | Tema 4 (s-tabellen), tema 5 (pilene i LCS), tema 6 (K-tabellen) |
| F6 | Optimal delstruktur | Dekket | Tema 1: stavkapping og lengste enkle vei (statisk figur) |
| F7 | Overlappende delinstanser | Dekket | Tema 1 og 2: kalltrær med tellere |
| F8 | Stavkapping og LCS | Dekket | Tema 2–5 |
| F9 | Binært ryggsekkproblem (appendiks E) | Dekket | Tema 6: K-tabellen, valget, og statisk figur for Θ(nW) og bit |
| Z1–Z10 | Gjelder alle algoritmer | Dekket | Algoritmeintroduksjonen på hvert tema: formell problemdefinisjon, input, output, kjøretid |
| Z4 ! | Korrekthetsbevis | Delvis | Korrektheten er tekst i tema 3 og 5. Ingen egen figur |

**Eksamensoppgaver**

Kortene er kontrollert mot løsningsforslagene. Sammenlikning gjort med fasit for hver oppgave.

| Kort | Oppgave | Status |
|---|---|---|
| `e22d-3` | 2022 des. 3: memoisering og splitt og hersk | Stemmer |
| `e23a-15` | 2023 aug. 15: permutasjoner med memoisering | Stemmer |
| `e23a-16` | 2023 aug. 16: rekursiv avstand i en graf | Stemmer, relevant som rekursjon og memoisering |
| `e26a-10` | 2026 aug. 10: stavkapping, hente ut biter | Stemmer: lengder 2, 3, 3 og verdi 31 |
| `e25d-5` | 2025 des. 5: LCS-rekurrensen | Stemmer |
| `e24d-20` | 2024 des. 20: stabil matching, løst med LCS | Stemmer. Tung oppgave, men den bruker LCS direkte |
| `e22d-19` | 2022 des. 19: delsumproblemet i entallssystemet | Stemmer |
| `e23d-9` | 2023 des. 9: spilleliste, oppgave b | Stemmer. Kortet viser bare oppgave b. Oppgave a (NP-kompletthet) hører til forelesning 13 |
| `e23a-19` | 2023 aug. 19: dele tekst i gyldige ord | Stemmer |
| `e25d-19` | 2025 des. 19: splitt av streng med minst kopiering | Stemmer |
| `e26a-18` | 2026 aug. 18: boder på en ring | Stemmer |
| `e25a-12` | 2025 aug. 12: maksimin-fordeling av kontorer | Stemmer. Rekursjon og memoisering på en sti |
| `e17a-4` | 2017 aug. 4: når passer DP | **Nytt.** Stemmer med fasit, med trap for rekkefølgen |
| `e17d-1b` | 2017 des. 1b: den andre nøkkelingrediensen | **Nytt.** Stemmer |
| `e18d-8` | 2018 des. 8: kjøretid for 0-1 ryggsekk | **Nytt.** Stemmer: Θ(nm) |
| `e21a-4` | 2021 aug. 4: hva er memoisering | **Nytt.** Stemmer |
| `e24a-9` | 2024 aug. 9: Θ(nW) er ikke polynomisk | Brukes fra tema 6. Kortet ligger i `ekstra-eksamenskort.tsx` med `lecture: 13`, og er ikke flyttet |

Ikke lagt inn, med begrunnelse:

- 2026 aug. 9 (kontinuerlig ryggsekk, grådig): hører til forelesning 7.
- 2016 des., 2017 des., 2018 aug. og 2019–2020: DP-oppgaver som ikke gir nytt stoff, eller som er tekstlige krav uten fasit i den rette formen. Oppgavenummeret for 2018 aug. (memoisering) er ikke bekreftet, og kortet er derfor ikke lagt inn.
- 2024 des. 9 og 2025 des. 5 er allerede med.

**Øvingsoppgaver**

- 14 kort fantes fra før, og alle er kontrollert mot `lf-06.pdf`. Svarene stemmer: o6-2, o6-3, o6-4, o6-5, o6-6, o6-8, o6-10, o6-11, o6-12, o6-13, o6-14, o6-17, o6-18 og o6-19.
- Nytt: `o6-9` (varianter av stavkappingsproblemet). Variant 3 er den eneste som ikke kan løses med DP, fordi delløsningene ikke er uavhengige.
- Ikke med: oppgave 1 (refleksjon), 7, 15, 16 og 23 (krever kodeinnlevering), 20 og 21 (grådig og ubegrenset ryggsekk), 22 (argument om umulighet), og 24 (ekstraoppgaver).

**Endringer i denne runden**

- Oversikten er omskrevet til `goals`-formatet med F1–F9, original ordlyd, prioritet og lenker til temaene.
- Forelesningen har 9 temaer. Det er ett tema mer enn før: rekonstruksjon (tema 4) er skilt fra verdien (tema 3), i tråd med standarden.
- Alle simuleringene er bygget på nytt, med ett felles eksempel per algoritme. Fire simuleringer for stavkapping bruker stav 4 med priser 1, 5, 8, 9. LCS bruker ABCB og BDCB. Ryggsekken bruker tre gjenstander med kapasitet 5.
- Stegene genereres ved å kjøre algoritmene. Det gir tall, kall og cache som stemmer med pseudokoden.
- Hjelpevariabelen i stavkapping er `t` («t temp» i lysarkene), ikke `q′`, slik at fargen i kodevinduet stemmer med variabelpanelet.
- De gamle filene `lec6-rod-sim.tsx`, `lec6-lcs-sim.tsx`, `lec6-knapsack-sim.tsx` og `lec6-dp-figurer.tsx` er fjernet. De ligger i git-historikken.

**Kontroll**

- Automatisk: `npm run build`, `npm test` (100 av 100) og `eslint` for forelesning 6, oversikt, eksamenskort og algoritmebanken gir ingen feil.
- Automatisk, i nettleseren: alle steg i alle simuleringene for tema 2–6 er kontrollert for tekst som kuttes utenfor figuren, og for overlapp mellom tekstelementer. Kontrollen er gjort på desktop-pane og på 375 px. Ingen funn etter rettingene. Sidene har heller ingen vannrett scrolling på 375 px.
- Visuelt, i nettleseren: rekursjonstre og memo-tre (tema 2), bottom-up (tema 3, også i mørk modus på 1180 × 820), LCS-tabellen (tema 5, med piler etter rettingen), ryggsekktabellen (tema 6), og de statiske figurene i tema 1.
- Konsollen var ren på tema 2. Den er ikke kontrollert på de andre temaene ennå.
- Tallene i de siste stegene er lest i nettleseren og stemmer med fasit: stavkapping 10 (2 + 2), LCS BCB med lengde 3, ryggsekk 7 (gjenstand 1 og 2).

**Åpent**

- Ikke sjekket: Mac-bredde 1440 px er ikke kontrollert på nytt etter siste endring. Panet i nettleseren er ca. 800 px bredt, så skjermbildene er skalert.
- Ikke sjekket: alle steg visuelt. Det er gjort med automatisk kontroll og stikkprøver. Julie bør gjøre en visuell gjennomgang.
- Ikke gjort: Kateter. Temasiden for dynamisk programmering inneholder bare definisjoner, og videoene ligger på underseksjoner som ikke er funnet i denne runden.
- VisuAlgo: ikke funnet et DP-modul, og ikke undersøkt videre.
- USFCA/Galles: `DPLCS.html` er åpnet. Den viser tabellen og den røde rammen rundt cellene som brukes, men den bruker indeksen −1 for grunntilfeller og har ingen piler. Brukt som inspirasjon, ikke kopi.
- AlgoMonster-videoen (`66hDgWottdA`, cirka 1 time og 40 minutter): bare fire rammer er sett, ved 10, 40, 70 og 100 minutter. Videoen er ikke gjennomgått. Det som er brukt: tellere på gjentatte delproblemer i kalltreet, en cache-boks som viser nøkkel → verdi, og tabellceller med markerte avhengigheter.
- Lysark: 5 av 270 sider er sett som bilder.
- Eksamenskort som ligger i andre forelesningers filer (`e24a-9`) er ikke flyttet. Det må avgjøres når forelesning 13 tas opp.

## Runde 2: tema 1 (2026-11-29)

Tema 1 er omarbeidet først, slik Julie ba om. Resten av forelesningen er ikke endret i denne runden. Forelesningen er ikke godkjent.

**AlgoMonster-videoen, faktisk gjennomgang**

- Kapitlene (fra videoen): intro 0:00, fundamentals 0:33, trappeproblemet 1:14, rekursjon 4:13, ineffektiv rekursjon 6:26, memoisering 7:32, tabulering 11:39, sammenligning 14:09.
- Undertekster er lest for 0:00 til cirka 15:00. Det dekker hele introduksjonen, memoisering og tabulering.
- Rekkefølgen er: trappen og tellingen for små n → regelen f(n) = f(n−1) + f(n−2) → rekursjon, trinn for trinn → rekursjonstreet med gjentatte noder → lagring med hashmap (sjekk lageret først) → bottom-up-løkke med tabell → sammenligning (rekkefølge og minnebruk).
- Rammer er sett ved 2:00, 4:30, 7:00, 8:20, 13:10 og 14:30. Stigen med «1 step» og «1 way», rekursjonstreet for n = 6 med «No Memory», storage-boksen, tabellen under trappen, og bottom-up mot top-down side om side.
- Det som er overført: konkret trapp først, regel som avledes av små tall, tre-figur med gjentatte noder, lager-boks som nøkkel → verdi, og tabell med piler fra de to foregående cellene.

**Det som ble endret i tema 1**

- Figurene kommer først. Teksten er én setning per figur.
- Eksempelet er trappen (f(n) = antall måter å gå opp n trinn på). Stavkapping er ikke i tema 1.
- Overlappende delproblemer, memoisering, bottom-up, sammenligning av top-down og bottom-up, og optimal delstruktur har hver sin figur.
- Optimal delstruktur bruker en kostnadsvariant av trappen (1, 5, 2, 1 kr). Den billigste veien til trinn 4 er 4 kr, via trinn 1 og 3.
- Gjenkjenning av DP-problemer er en egen figur med tre spørsmål, og eksamenskortene er `e17a-4`, `e17d-1b` og `e21a-4`.

**Kontroll**

- Automatisk: alle SVG-er i tema 1 er kontrollert for tekst utenfor figuren og for overlapp mellom tekst. Ingen funn. Tema 2 er kontrollert på nytt etter at teksten under memo-nodene ble fjernet, og ingen funn.
- Konsollen er ren. Ingen vannrett overflyt på 375 px.
- Visuelt: jeg har sett figurene for trappen, overlappende delproblemer, lagring, bottom-up, sammenligning og optimal delstruktur i nettleseren.

**Ikke gjort**

- Kateter og VisuAlgo er ikke undersøkt videre i denne runden.
- Videoen er ikke sett fra 15 minutter og fremover. Ryggsekk og LCS i videoen er ikke undersøkt.
- Resten av forelesningen (tema 2–9) bruker fortsatt stavkapping som innledning og er ikke omarbeidet etter ny tema 1.

## Runde 3 (2026-11-29): tema 1 og stavkappingssimuleringene

- **Tema 1:** Trappen er tegnet ut for alle veiene: 1, 2 og 3 veier, og 5 veier for trinn 4, gruppert etter siste steg (3 fra trinn 3 og 2 fra trinn 2). Delproblem og svar er skilt, delinstansgrafen er fargekodet, og lagringen er vist som en tidslinje der oppslag kommer etter lagringen. Rekursjon og memoisering vises ved siden av hverandre med samme tall (9 kall mot 5 utregninger og 2 oppslag), og top-down og bottom-up har samme verdier og farger.
- **Optimal delstruktur:** Eksemplet er lysark 25–29: korteste vei fra 1 til 4 i en firkant med vekter. Den bruker de korteste veiene 1 → 2 og 2 → 4. Vektene (1, 2, 3, 1) er valgt av oss, og de står på figuren.
- **Stavkapping:** Prisene vises øverst, staven vises som en linje, og kalltreet viser hvilke kall som er gjort, verdiene som kommer oppover, og cache-boksen i memoiseringen. Pseudokoden for memoiseringen er CUT-ROD med FUNC′ fra lysark 344–347, og det står i tittelen.
- **Kontroll:** Automatisk kontroll for tekst som kuttes og overlapp er ren for alle simuleringer i tema 2, 3, 5 og 6, og for alle figurer i tema 1. Ingen vannrett overflyt på 375 px.
- **AlgoMonster, utover intro:** Chapter «Two Sequences» (cirka 45 min) bruker et rutenett med prefikser som indekser og ordene over og under. Kapittelet «Pattern 7: Knapsack-like Problems» (cirka 1 t 27 min) bruker en rad med indekser under cellene, og en målverdi som er markert. Begge er brukt som inspirasjon for rutenett og indeksering. Resten av videoen er ikke gjennomgått.
- **Ikke gjort:** Kateter og VisuAlgo er ikke undersøkt videre. Mac-bredde 1440 og liggende iPad er ikke kontrollert etter siste endring for tema 2–9. Julie bør gjøre en visuell gjennomgang før godkjenning.

## Runde 4 (2026-11-29): forenkling etter tilbakemelding

- **Tema 1** har fem figurer: trappen med alle fem veiene til trinn 4 (grupperte etter siste steg), delinstansgrafen (F1), kalltreet og lagringstabellen i samme figur (F3, F7), bottom-up-regnestykket for f(2)–f(4), og optimal delstruktur fra lysark 25–29 (F6). Tidslinjen med tolv bokser er fjernet.
- **Stavkapping:** Én simulering for kalltreet med valget «uten lagring» eller «med lagring». Staven er en bar med like cm. Et kutt deler den, og regnestykket står under. Én bottom-up-simulering inkluderer utskriften av bitene.
- **LCS og ryggsekk:** Én simulering hver. Fyllingen og hentingen av løsningen er samme simulering.
- **Kontroll:** Lint og bygg er grønne, og tekst som kuttes eller overlapper er sjekket automatisk for tema 1, 4, 7, 8 og 9. Tema 2, 3, 5 og 6 er sjekket visuelt i nettleseren. Automatisk sjekk er ikke nok alene, og det er gjort visuelle stikkprøver etter hver endring.
- **Ikke gjort:** Full visuell gjennomgang av alle steg, Mac 1440 og liggende iPad for alle simuleringer. Kateter er ikke undersøkt. Tema 7–9 er ikke endret i denne runden, og det er ikke gjort en ny kontroll av eksamens- og øvingskortene utover runden før.

## Sluttkontroll (2026-11-29): status og avvik

- **Pseudokode mot kilder:** CUT-ROD og BOTTOM-UP-CUT-ROD er lysarkenes linjer. FUNC′ (lysark 344–347) er brukt på CUT-ROD, og grunntilfellet n = 0 returneres uten å lagres. LCS-LENGTH og PRINT-LCS er lysarkenes linjer. KNAPSACK′ er lysarkets. PRINT-CUT-ROD-SOLUTION og FIND-ITEMS er ikke på lysarkene: den første er CLRS 14.1, og den andre er laget for forelesningen. Begge er merket i kodevinduet.
- **Gul linje:** Utskriftssteg peker på utskriftskoden, og trace-steg peker på FIND-ITEMS. Dette var en feil i runde 4, og er rettet.
- **Visuelt funnet og rettet:** Pilen i bottom-up gikk gjennom indeksene (flyttet over cellene). Teksten «1 cm igjen» lå oppå kuttlinjen. «j =» lå oppå indeksen 0 i LCS. Den nederste LCS-raden var kuttet av figuren. Løvnoder i kalltreet overlappet cache-boksen. Rutenettene var for små på iPad, og er gjort smalere.
- **Sjekket visuelt i nettleseren:** Tema 1 (trappen, delinstansgrafen, kalltreet og lagringstabellen, bottom-up-regnestykket). Stavkapping med og uten lagring, med cache-boks og gul boks. Bottom-up-tabell og utskrift. LCS-tabellen i lys modus på 1180 × 820. Ryggsekktabellen i lys modus.
- **Ikke sjekket steg for steg:** Ikke alle simuleringsstegene er sett visuelt. Stikkprøver er gjort etter hver endring. Mac 1440 er ikke sjekket etter siste endring. Julie bør gå gjennom tema 1–6 selv før godkjenning.
- **Eksamen og øving:** Eksamenskort er kontrollert mot løsningsforslagene (se runde 1 og 2). Oppgavetekstene er fullstendige. Øvingskort 2–19 er kontrollert mot lf-06, og o6-9 er lagt til.
- **Ikke brukt:** Kateter og VisuAlgo. Referansene fra AlgoMonster, lysarkene og tidligere forelesninger er vurdert som tilstrekkelige, jf. oppdraget.
- **Dekning F1–F9:** F1 delinstansgraf (tema 1). F2 designmetoden (tema 1 og tema 9). F3 memoisering (tema 2). F4 bottom-up (tema 3). F5 rekonstruksjon (tema 3 utskrift, tema 5 og 6). F6 optimal delstruktur (tema 1). F7 overlapp (tema 1 og 2). F8 stavkapping og LCS (tema 2–5). F9 ryggsekk (tema 6).
- **Flytting:** `e24a-9` ligger i `ekstra-eksamenskort.tsx` med `lecture: 13`, men refereres fra tema 6. Den bør flyttes når forelesning 13 tas opp.
- **Fra andre forelesninger:** 2026 aug. 9 (kontinuerlig ryggsekk, grådig) hører til forelesning 7.

## Sluttrunde (2026-11-29): visuell gjennomgang og eksamensbarhet

- **Visuell gjennomgang i nettleseren:** Tema 1 (alle figurer), tema 2 (kalltre, stav og cache, både uten og med lagring), tema 3 (bottom-up og utskrift), tema 5 (LCS) og tema 6 (ryggsekk, både fyllingen og valget). Stegene som er sjekket, er stikkprøver fra hvert steg. Alle steg er ikke sett på skjerm.
- **Feil som er rettet i sluttrunden:** Den gule linjen i kodevinduet pekte på feil kode i utskriften (bottom-up, LCS og ryggsekk). Etiketten «1 cm igjen» lå oppå kuttlinjen. Teksten under delinstansgrafen overlappet nodene. Radindeksen i LCS var tegnet to ganger. Utskriften i LCS lå oppå den siste radetiketten. Piler i ryggsekken krysset tall, og er nå ført gjennom mellomrommene mellom radene. Prisen og resten under staven overlappet når første bit var kort.
- **Automatisk kontroll:** Tekst som kuttes, og overlapp mellom tekster, er kontrollert for alle simuleringssteg. Ingen funn etter rettingene. Dette er et supplement til den visuelle gjennomgangen.
- **Eksamen mot undervisning:** Oppgavene `e22d-19` (delsum med entallssystem), `e25d-19` (splitting), `e23a-19` (segmentering av ord), `e26a-18` (boder på en ring) og `e25a-12` (maksimin) krever mønstre som ikke var nevnt før. Det er lagt inn en setning om hvert av dem i tema 6 og 7. Oppgavene `e24d-20` (stabil matching med LCS) og `e23a-16` (rekursjon i graf) er løsbare med det som er undervist.
- **Læringsmål F1–F9:** Alle er dekket. F1 delinstansgraf (tema 1). F2 designmetoden (tema 1 og tema 9). F3 memoisering (tema 2). F4 bottom-up (tema 3). F5 rekonstruksjon (tema 3 utskrift, tema 5 og 6). F6 optimal delstruktur (tema 1). F7 overlapp (tema 1 og 2). F8 stavkapping og LCS (tema 2–5). F9 ryggsekk og Θ(nW) (tema 6).
- **Pseudokode:** CUT-ROD og BOTTOM-UP-CUT-ROD er lysarkenes linjer. FUNC′ er brukt på CUT-ROD (lysark 344–347). LCS-LENGTH, PRINT-LCS og KNAPSACK′ er lysarkets. PRINT-CUT-ROD-SOLUTION (CLRS 14.1) og FIND-ITEMS er merket som ikke fra lysarkene.
- **Ikke gjort:** Kateter og VisuAlgo. Mac 1440 er ikke sjekket etter siste endring. Julie bør gjøre en siste gjennomgang av alle steg på skjerm.

## Endelig sluttkontroll (2026-11-29)

| Mål | Dekning | Hvor |
|---|---|---|
| F1 delinstansgraf (!) | Dekket | Tema 1: `DelGraf` (trappen), tema 9 |
| F2 designmetoden (!) | Dekket | Tema 1 (gjenkjenning), tema 9 (fremgangsmåte) |
| F3 memoisering, top-down (!) | Dekket | Tema 1 (lager-tabell), tema 2 (CUT-ROD med cache) |
| F4 bottom-up | Dekket | Tema 1 (regnestykket), tema 3 (r-tabellen) |
| F5 rekonstruksjon | Dekket | Tema 3 (utskrift med s), tema 5 (pilene i LCS), tema 6 (FIND-ITEMS) |
| F6 optimal delstruktur | Dekket | Tema 1: korteste vei i lysark 25–29 |
| F7 overlappende delinstanser | Dekket | Tema 1 (kalltre med tellere), tema 2 |
| F8 stavkapping og LCS | Dekket | Tema 2–5 |
| F9 binært ryggsekkproblem | Dekket | Tema 6: K-tabellen, valget, Θ(nW) og bit-argumentet |
| Z1–Z10 | Dekket | Pseudokode og input/output i hver simulering. Korrektheten er tekst i tema 3 og 5 |

- **Gule bokser:** Stikkprøver er sjekket i nettleseren mot figur, variabelpanel og pseudokode. Ikke alle steg er gjennomgått én for én.
- **Eksamen:** Kortene er relevante for eksamensoppgavene i lysark og tidligere eksamener. Mønstrene som oppgavene krever, er undervist i tema 6 og 7.
- **Automatisk kontroll:** Tekst som kuttes, og overlapp mellom tekster, er ren for alle simuleringer og for tema 1. Konsollen er ren på knapsack (tema 6) og øving (tema 8). Tema 2, 7 og 9 er ikke konsollsjekket i denne runden.
- **Ikke gjort:** Ikke alle simuleringssteg er sett på skjerm. Mac 1440 er ikke testet direkte, fordi nettleserpanelet er smalere. Mørk modus er ikke sjekket for alle temaer.
- **Flytting:** `e24a-9` ligger i en fil for forelesning 13, og bør flyttes når den tas opp.

## Gjenstående avvik ved godkjenning (2026-11-29)

Julie godkjente forelesning 6 etter sluttkontrollen. Dette er det som ikke er kontrollert fullt ut, eller som er bevisst avveket fra standarden.

**Visuelle kontroller som ikke er gjort**
- Ikke alle simuleringssteg er gjennomgått på skjerm. Det er gjort stikkprøver og automatisk overlapp- og kuttkontroll. Steg for steg-gjennomgang i lys og mørk modus gjenstår.
- Mac 1440 × 900 er ikke testet direkte, fordi nettleserpanelet er smalere. Liggende iPad 1180 × 820 er sjekket på stikkprøver.
- Mørk modus er ikke sjekket for alle temaer.
- Konsollen er ikke lest for tema 2, 7 og 9. Den er ren for tema 6 (knapsack) og tema 8 (øving).

**Faglige og pedagogiske avvik**
- Tema 4 har ingen simulering. Det er bevisst: teksten og avslutningen av stavkappingssimuleringen i tema 3 dekker det.
- Kateter-videoene er ikke lest. Bare undertekster, illustrasjoner og kommentarer er gjennomgått.

**Eksamenskort**
- `e24a-9` ligger i `eksamen/ekstra-eksamenskort.tsx` under forelesning 13, men vises også i tema 6 (`forelesning-06/lec6.tsx`). Kortet skal bare ligge i forelesning 13 når den tas opp. Forelesning 13 viser det allerede (`forelesning-13/lec13.tsx`). Julie varsles før flytting.

**Fargeavvik mot standarden**
- `x` er grønnturkis i forelesning 6, mens `x` er rosa i forelesning 3–5. Se `docs/visuell-standard-simulering.md`, punkt 11.

**Kvalitet og teknisk**
- `npm run build`: fullført uten feil.
- `npm test`: 100 av 100 tester passerer.
- `npm run lint`: 0 feil. Fire advarsler, alle i forelesning 1 og 3. Ingen advarsler i forelesning 6.
- `TDT4120-pakke-til-studienotater.zip` i rotmappen er ikke en del av endringene, og er ikke committet. Julie bør avgjøre om den skal beholdes.

## Rettelse 2026-11-30 (forelesning 13-runden)

- Kortet `e24a-9` (2024 aug. 9, binær ryggsekk) er fjernet fra tema 6. Oppgaven hører til forelesning 13 og vises der (tema 1). Det er gjort etter Julies tillatelse. Ingen annen endring i forelesning 6.

