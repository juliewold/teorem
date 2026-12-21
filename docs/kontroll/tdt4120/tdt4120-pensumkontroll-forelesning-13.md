# Pensumkontroll: forelesning 13 (NP-kompletthet)

Temaene følger foreleserens inndeling (1. Reduksjon, 2. Verifikasjon, 3. Kompletthet, 4. Nyansering, 5. Oppfyllbarhet).

Standarden står i `docs/standarder/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/standarder/visuell-standard-simulering.md` (avsnitt 24).

## Kilder

- **Pensumheftet 2026, forelesning 13** (side 15): M1–M12, pensum CLRS 34.1–34.3 og appendiks E. Appendiks B.2 er støtte. Pensumheftet er bestemmende. Lysarkene nummererer målene M1–M11 på en annen måte, og er ikke brukt til å bestemme innhold.
- **CLRS 4. utgave, kapittel 34** (tekst med PDFKit): definisjonene i 34.2 (verifikasjon, NP, co-NP), 34.3 (reduksjon, Lemma 34.3, Lemma 34.8, CIRCUIT-SAT), og øvelsene 34.3-6 og 34.3-7. Øvelse 34.3-6 gir det presise P = NP-utsagnet: ∅ og {0,1}* er de eneste P-språkene som ikke er komplette for P under polynomiske reduksjoner. **CLRS-figurene er ikke sett som bilder.**
- **Lysark `forelesn13.pdf`**: sidene 17, 21, 133, 145, 153 og 186 er rendret og sett som bilder. Side 133 har fire scenarier for P, NP og co-NP. Side 142 sier at Karp-reduksjoner ikke kan gå til det tomme språket. Side 134 sier at NP-mellomproblemer finnes hvis P ≠ NP. Sidene 145 og 153 viser reduksjon fra NPC til P og til NP. Sidene 25–69 er lest som tekst, og side 69 er brukt som graf. Pseudokodene er fra lysarkene.
- **Eksamensforelesningen 2026** (student, bare bilder): sidene 500–514 er rendret og sett. Lysbildet «Skisse under antakelsen P ≠ NP» (side 510) tegner NPC som skjæringen av NP og NP-hard. Side 508 har Karp-reduksjonen med «x er en ja-instans ⇔ f(x) er en ja-instans». Side 514 er læringsmål N1–N6 for forelesning 14.
- **Tidligere eksamener med løsningsforslag**: oppgavenumrene er kontrollert ved å rendere oppgavesiden. 2017 aug. side 4 (flyt er oppgave 9, P ⊆ co-NP er oppgave 10). 2024 aug. side 3 (Lurvik er oppgave 18). 2019 aug. side 3 (Gløgsund er oppgave 14). 2025 des. side 5 (K3,3, oppgave 20).
- **Øving 13** (INGInious og `lf-13.pdf`): alle 22 spørsmål er lest.
- **Lysark-PDF for inndelingen** (`forelesn13.pdf`, 242 sider): side 5 er foreleserens egen inndeling: 1. Reduksjon, 2. Verifikasjon, 3. Kompletthet, 4. Nyansering, 5. Oppfyllbarhet. Tekstlagene for alle sidene er lest med PDFKit. Inndelingen er rekkefølgen i Teorem.

## Mengdediagrammene

Figuren `N13Scenarier` (`forelesning-13/lec13-figurer.tsx`) er tegnet med eksakte mengder.

- **NPC = NP ∩ NP-hard.** NPC er tegnet med klippsti, slik at skjæringen er nøyaktig NPC.
- **P ≠ NP:** P ligger inne i NP og er disjunkt fra NP-hard, og dermed fra NPC. NP-hard går utenfor NP. Stopp-problemet er et eksempel: NP-hardt, men ikke i NP.
- **P = NP:** NP og P er samme mengde, og alle ikke-trivielle språk i P er NP-komplette (CLRS 34.3-6). ∅ og Σ* er trivielle. De er i P og NP, men utenfor NP-hard og NPC. Det grønne området til venstre, utenfor NP-hard, inneholder bare disse to. NP-hard-ellipsen er derfor forskjøvet mot høyre.
- **2-SAT** (kan en 2-CNF-formel oppfylles?) er et eksempel i P.
- **CLIQUE** (beslutning) er et punkt i NPC. **MAX-CLIQUE** (optimering) er ikke et språk, og står ikke i figuren.
- **co-NP** står i tabellen og i teksten, men ikke som område i figuren.

## Struktur etter forelesnings-PDF-en

Temanavnene og rekkefølgen er foreleserens egen inndeling (PDF side 5). Pensumheftet bestemmer hva som må dekkes, og de tre seksjonene under er det som er lagt inn i hvert tema.

| Tema | PDF-seksjon (lysarkets sider) | Innhold |
|---|---|---|
| 1. Reduksjon | 1. Reduksjon (5–84) | Skattekistene (animasjon), reduksjonsflyt, beslutning fra optimering (HAS-SHORT-PATH), HAM-CYCLE til LONG-PATH (animasjon), matching til hamiltonsykel (animasjon). Til slutt: input, koding og ryggsekk (pensum, ikke i lysarkenes innhold) |
| 2. Verifikasjon | 2. Verifikasjon (85–118) | NP og co-NP, sertifikat, VERIFY-SHORT/LONG-PATH (animasjon), formelt språk, tabell for P, NP og co-NP |
| 3. Kompletthet | 3. Kompletthet (119–165) | Universalnøkkel (animasjon), NP-hard og NPC, scenarier for P og NP, Karp-reduksjonen mot det tomme språket, fast fremgangsmåte for NPC-bevis, LONG-PATH som eksempel, hva vi vet og ikke vet |
| 4. Nyansering | 4. Nyansering (167–188) | Relasjoner og vitnerelasjon, søk, beslutning og optimering, terskling, søk med beslutning (FIND-PATH), binærsøk på verdiområdet (animasjon), FNP, faktorisering, MAX-CLIQUE mot CLIQUE |
| 5. Oppfyllbarhet | 5. Oppfyllbarhet (189–241) | CIRCUIT-SAT, CIRCUIT-SAT i NP, Cook-Levin-ideen |
| 6. Eksamensrepetisjon | ikke i PDF | Oppsummering av begreper, klasser, fremgangsmåte og eksamensfeller. Ikke en del av lysarkene |

## Pensumdekning

| Mål | Innhold (original ordlyd, pensumheftet) | Tema | Hvordan det undervises |
|---|---|---|---|
| M1 | Forstå koding (encoding) av en instans | 1 | Nabomatrisen som 9 bits |
| M2 | Forstå hvorfor løsningen på det binære ryggsekkproblemet ikke er polynomisk | 1 | W i bits, Θ(nW) |
| M3 | Forstå forskjellen på konkrete og abstrakte problemer | 1 | Regler og eksempel: graf (abstrakt) og nabomatrise (konkret) |
| M4 | Forstå representasjonen av beslutningsproblemer som formelle språk | 1, 2 | Beslutningsproblemet i tema 1, formelt språk i tema 2: L = {x: svar ja}, x ∈ L |
| M5 | Forstå definisjonen av klassene P, NP og co-NP | 2 | Tabell med eksempler, og regler |
| M6 | Forstå redusibilitets-relasjonen som relativ vanskegrad | 1 | Skattekistene (animasjon), pilretningen, reduksjonsfigur |
| M7 ! | Forstå definisjonen av NP-hardhet og NP-kompletthet | 3 | Universalnøkkel (animasjon), definisjoner, figur og fire steg |
| M8 | Forstå forholdet mellom NP-hardhet/NP-kompletthet og ulike problemtyper | 4 | Søk, beslutning, optimering, og MAX-CLIQUE mot CLIQUE |
| M9 | Forstå den konvensjonelle hypotesen om forholdet mellom P, NP og NPC | 3 | Hypotesen er P ≠ NP, ikke bevist. To scenarier |
| M10 | Forstå reduksjon begge veier mellom optimering og terskling | 4 | Terskling og binærsøk |
| M11 | Forstå reduksjon begge veier mellom søk og beslutning | 4 | FIND-PATH-variantene, og fire steg |
| M12 | Forstå beviset for at CIRCUIT-SAT er NP-komplett | 5 | Krets og Cook-Levin-ideen. Ikke detaljene, som målet krever |

**Dybde.** M5–M10 er gjennomgått med definisjon og figur. M12 er gjennomgått med ideen, ikke detaljene, slik målet krever.

**Ikke med i forelesning 13:** NP-kompletthetsbevisene for SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM (N1–N6, forelesning 14). HAM-CYCLE-reduksjonen i tema 1 og 3 brukes som eksempel på metoden.

## Eksamenskort og øvingskort

| Kort | Oppgave (kontrollert) | Tema | Kontroll |
|---|---|---|---|
| `e24a-9` | 2024 aug. 9: binær ryggsekk | 1 | Mot losn |
| `e21a-9` | 2021 aug. 9: Lurvik og reduksjonsretningen | 1 | Mot losn |
| `e24a-ab` | 2024 aug. 18: Lurviks reduksjoner A til B og B til A | 1 | Mot losn. Oppgavenummer 18 bekreftet |
| `e24d-13` | 2024 des. 13: Lurvik og SUBSET-SUM | 1 | Mot losn |
| `e22a-8` | 2022 aug. 8: sertifikater | 2 | Mot losn |
| `o2b-4` | Øving 2b, spørsmål 4: verifisering mot søk | 2 | Støttekort fra forelesning 2b |
| `e19a-gl` | 2019 aug. 14: komplementet til HAM-CYCLE | 2 | Mot losn. Oppgavenummer 14 bekreftet |
| `e17a-10` | 2017 aug. 10: P ⊆ co-NP | 2 | Mot losn. Oppgavenummer 10 bekreftet |
| `e25d-20` | 2025 des. 20: grafhomomorfi til K3,3 | 3 | Mot losn: bipartitt gir polynomisk. Figuren er kontrollert mot originalen |
| `e26a-12` | 2026 aug. 12: NP-hardhet og NP-kompletthet | 3 | Tekst mot eksamen, løsning mot losn |
| `e23a-6` | 2023 aug. 6: konsekvensen av polynomisk NPC-løser | 3 | Mot losn: P = NP |
| `e18a-5` | 2018 aug. 5: (ii) følger av (i) | 3 | Mot losn: transitivitet |
| `ov13-2`, `ov13-3`, `ov13-4` | Øving 13, grunnleggende NPC | 3 | Mot lf-13 |
| `ov13-5`, `ov13-7`, `ov13-9` | Øving 13: konkrete og abstrakte problemer, koding, ryggsekk | 1 | Mot lf-13 |
| `ov13-14`, `ov13-18`, `ov13-19` | Øving 13: klasser, P og NP | 2 | Mot lf-13 |
| `ov13-15` | Øving 13: NP-reduksjon og NP-hardt | 1 | Mot lf-13 |
| `ov13-6`, `ov13-16`, `ov13-17` | Øving 13: optimering, terskling og søk | 4 | Mot lf-13 |
| `ov13-12` | Øving 13, spørsmål 12: stavkapping er NP-hardt | 3 | Mot lf-13. Svaralternativene er laget for kortet |
| `ov13-20`, `ov13-21` | Øving 13: NP-hardt og NPC | 3 | Mot lf-13 |

**Svaralternativer er laget for kortet** der eksamensoppgaven er fritekst. Dette er merket på hvert kort.

**Ikke tatt med, med begrunnelse:**
- Øving 13 spørsmål 1 (refleksjon), 8 (kodeoppgave TSP), 10 og 11 (lange kodekonstruksjoner for ryggsekk og PARTITION), 13 (formelle språk, alternativene er ikke entydige i kildeteksten) og 22 («alle riktige»).
- 2016 des. (DOMINATING-SET via VERTEX-COVER) og 2023 aug. (CIRCUIT-SAT-beviset) hører til forelesning 14.
- 2025 aug. (NP-hardhet med reduksjon) hører til forelesning 14.

## Rettelser i tidligere forelesninger

Disse er gjort etter konkret tillatelse, og er dokumentert i pensumkontrollen for den forelesningen.

- **Forelesning 6:** `e24a-9` er fjernet fra tema 6. Oppgaven hører til forelesning 13 og vises der (tema 1). Ingen annen endring i forelesning 6. Se `docs/kontroll/tdt4120/tdt4120-pensumkontroll-forelesning-6.md`.
- **Forelesning 12:** kortet `e17a-10` er rettet til `e17a-9` med `oppg: 9`. Teksten er oppgave 9 i 2017 aug. (flytspørsmålet). Oppgave 10 er «P ⊆ co-NP», som er `e17a-10` i forelesning 13. Referansen i `lec12.tsx` er oppdatert. Ingen annen endring i forelesning 12. Se `docs/kontroll/tdt4120/tdt4120-pensumkontroll-forelesning-12.md`.

## Avvik og gjenstående

1. **Lysark:** bare sidene 17, 21, 133, 145, 153 og 186 er sett som bilder. Resten er lest som tekst.
2. **CLRS-figurer** i kapittel 34 er ikke sett som bilder. Definisjonene og øvelsene er lest som tekst.
3. **Eksamensforelesningen:** bare sidene 500–514 er sett. Resten av forelesningen er ikke gjennomgått.
5. **Lysarkets nummerering av læringsmål** (M1–M11) er annerledes enn pensumheftets. Pensumheftet er brukt.
6. **co-NP og NP-mellomproblemer** er ikke tegnet i mengdediagrammene. Co-NP står i tabellen og i teksten. NP-mellomproblemer er bare nevnt, fordi det ikke finnes et konkret eksempel.
7. **Lysarkets VERIFY-SHORT-PATH** bruker u = 3, v = 8, k = 3. Simuleringen bruker grafen fra side 69 med u = 1, v = 7, k = 4.
8. **HAS-LONG-PATH** er fortsatt en svart boks. Lysarkene har ingen kode (side 70).
9. **Øvingskort uten «Slik tenker du»:** flere øvingskort har tomme seksjoner, der løsningsforslaget ikke gir en egen forklaring.
10. **Mørk modus** er sjekket på temaene 1, 2, 3, 5, 6 og 8 (figurer og tabeller). Ikke alle steg i alle temaer.
11. **Algoritmebanken:** oppføringene for forelesning 13 er gjennomgått i tekst. CIRCUIT-SAT og listen er sett visuelt. De øvrige er ikke sett som skjermbilder.
12. **Øving 13:** spørsmålene 1, 8, 10, 11, 13 og 22 har ikke kort (se over).
13. **Nye animasjoner:** skattekistene (tema 1, lysark 17–23), matching til hamiltonsykel (tema 1, lysark 74–83), universalnøkkelen (tema 3, lysark 120–125 og 156–165) og binærsøk på verdiområdet (tema 4, lysark 172–176). Lysarkene viser dem som en rekke lysbilder eller kode. Animasjonene følger samme rekkefølge og samme tekst som lysarkene, og er laget for Teorem. De er ikke kopier av lysarkbildene. Matching-gadgeten er en forenklet gjengivelse: rader, stubber og matching-kantene følger lysarkene, men stubbenes nøyaktige kobling er ikke tegnet som i lysarkene.
14. **Maks-flyt til matching** (lysark 34–38) er ikke animert her. Det er allerede dekket i forelesning 12 (L11 og L13).
15. **Lysark 172 og 175** er punktlister, og er tatt inn i teksten og i animasjonen. Lysark 173–174 og 176 er pseudokode, som er vist i temaet.
16. **Eksamensrepetisjon** (tema 6) er ikke en del av lysarkene. Den er plassert etter de fem temaene i PDF-en, og er merket som oppsummering.

## Kontroller

- **Build:** `npm run build` passerer.
- **Lint:** `npm run lint` gir 0 feil og 4 kjente advarsler i forelesning 1 og 3.
- **Tester:** `npm test` gir 113 av 113.
- **Kort:** de 28 kortene vises under de nye temaene: 8 under tema 1, 7 under tema 2, 10 under tema 3, 3 under tema 4 og ingen under tema 5. Kortene i forelesning 13 er de samme som før.
- **Nettleser:** temaene 1–6 lastes uten feil. Hvert tema har sin læringsmålboks. Alle fire animasjonene er kontrollert automatisk på alle steg, i lys og mørk modus. Visuelt er alle steg sjekket i lys modus, og utvalgte steg i mørk modus. Høyden er lik i alle steg, med 1 px avrunding i HAM-CYCLE-simuleringen som ikke er endret. Automatisk geometrikontroll (tekst mot linjer, piler, lokk, nøkler og intervaller, tekst mot tekst, noder mot bokser og utenfor svgen) er ren på alle steg. Kontrollen er testet ved å flytte inn overlapp og sjekke at den blir rapportert. Noder og bokser har egne roller i kontrollen, slik at en node over en boks blir funnet.
- **Nettleser, Mac (1440 × 900):** temaene 1–10 er lastet med full sideinnlasting. Begge mengdediagrammene er sett i lys og mørk modus.
- **Nettleser, liggende iPad (1180 × 820):** temaene 5 og 6 er kontrollert. Ingen vannrett overflyt.
- **Nettleser, 375 px:** temaene 3, 5 og 8 er kontrollert. Ingen overflyt.
- **Overlapp og kanter i figurene:** i nettleseren per tema, med tekst mot tekst, tekst utenfor viewBox og former utenfor bakgrunnsrektangelet. Siste kjøring er ren for temaene 2, 3, 5, 6, 7 og 8.
- **Konsoll:** ingen feil på forelesningssidene eller Algoritmebanken.
- **Faglig:** definisjoner, reduksjonsretninger og P = NP-utsagnet er kontrollert mot CLRS og lysark. Oppgavenumrene er kontrollert mot oppgavesidene.

## Visuell kontroll av simuleringene (2026-12-03)

Simuleringene bruker `Sim13` med Insertion-Sort-oppsettet (visuell standard, avsnitt 40). Rollefargene står i `lec13-farger.tsx`.

- **Farger:** lo, hi, k og p har faste farger i figur, kode, variabelpanel og gul boks. Grønt betyr ja og ferdig, og rødt betyr nei. Matching bruker ikke rødt eller grønt.
- **Ferdig:** alle simuleringer slutter med «✓ Ferdig!» og sluttresultatet.
- **Feil kant:** kanten (2, 6) i VERIFY-SHORT-PATH buer utenom node 4.
- **HAM-CYCLE:** node 1' vises bare der den finnes, og er borte i det endelige steget.
- **Kontroll:** alle steg i alle simuleringer er kjørt i nettleseren uten SVG-overlapp eller kutt. Utvalgte steg er sjekket visuelt i lys og mørk modus.
- **Avvik som gjenstår:** matchingsfiguren er en forenklet gjengivelse av lysarkenes gadget. Figurer og tabeller utenom simuleringene er ikke endret.

## Forenkling (2026-12-08)

Forelesningen er forenklet før eksamen. Læringsmål (M1–M12, tema-tilordning i `laeringsmal.ts`), temaene, navigasjonen og alle eksamens- og øvingskort er beholdt i sine temaer.

- **Fjernet fra forelesningen:** pseudokode-blokkene (HAS-SHORT-PATH, FIND-PATH, FIND-SHORTEST-PATH, FIND-SHORTEST-WEIGHTED-PATH, rekursiv FIND-PATH, HAS-HAM-CYCLE, VERIFY-SHORT-PATH og VERIFY-LONG-PATH). Konstantene er beholdt i `lec13.tsx`, fordi algoritmebanken og flashcard-hjelpemidlene importerer dem. Kodepanelene i de tre simuleringene (VERIFY-SHORT-PATH, HAM-CYCLE-reduksjonen og binærsøk) er fjernet, fordi pseudokode ikke er påkrevd i læringsmålene for 2026. Simuleringene og eksportene er beholdt.
- **Fjernet:** BFS-eksempelgrafen, MATCH-til-HAM-CYCLE-animasjonen (nå én setning med advarsel om motsatt retning), Turing- og Levin-figuren, reduksjonsflyt-figuren og de to ekstra verifikasjonseksemplene.
- **Forenklet:** verifikasjonssimuleringen viser bare det gyldige sertifikatet (`validOnly`). Søk og optimering er beskrevet i tre punkter, uten pseudokode.
- **Lagt til:** oppsummeringen i tema 6 er delt i «Dette må du kunne», «Dette bør du forstå» og «Dette holder det å kjenne til».
- **Flyttet til «kjenne til»:** P = NP-detaljer, NP-mellomproblemer, Karp-reduksjoner til det tomme språket, FNP og Levin, faktorisering.

**Kontroll:** `npm run lint` ren for filen, `npm test` 186 av 186, `npm run build` passerer. Lys og mørk modus er ikke sjekket etter denne endringen for lecture 13.

## Standardvisning (siste forenkling, 2026-12-08)

- Standardvisningen viser definisjoner, reduksjonsretning, hovedidéen bak hvert eksempel, figurer og alle eksamensoppgaver.
- Simuleringene (skattekistene, HAM-CYCLE → LONG-PATH, verifisering, binærsøk og den universelle nøkkelen), bevisfiguren for Cook-Levin og bitfiguren for ryggsekk ligger bak «Vis detaljert reduksjon».
- Avstikkere er fjernet fra standardvisningen: MATCH-animasjonen, Levin-formalismen, faktorisering, 2-SAT-eksempelet, eksemplet med LONG-PATH-tabellen og detaljert tekst om stien i verifikatoren. Alle M1–M12 har fortsatt en kort forklaring.
