# Pensumkontroll: forelesning 13 (NP-kompletthet)

**Status: godkjent av Julie 2026-11-30 med dokumenterte avvik.** Lokalt committet i små commits, ikke pushet. Forelesning 14 er ikke startet.

Standarden står i `docs/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/visuell-standard-simulering.md` (avsnitt 24).

## Kilder

- **Pensumheftet 2026, forelesning 13** (side 15): M1–M12, pensum CLRS 34.1–34.3 og appendiks E. Appendiks B.2 er støtte. Pensumheftet er bestemmende. Lysarkene nummererer målene M1–M11 på en annen måte, og er ikke brukt til å bestemme innhold.
- **CLRS 4. utgave, kapittel 34** (tekst med PDFKit): definisjonene i 34.2 (verifikasjon, NP, co-NP), 34.3 (reduksjon, Lemma 34.3, Lemma 34.8, CIRCUIT-SAT), og øvelsene 34.3-6 og 34.3-7. Øvelse 34.3-6 gir det presise P = NP-utsagnet: ∅ og {0,1}* er de eneste P-språkene som ikke er komplette for P under polynomiske reduksjoner. **CLRS-figurene er ikke sett som bilder.**
- **Lysark `forelesn13.pdf`**: sidene 17, 21, 133, 145, 153 og 186 er rendret og sett som bilder. Side 133 har fire scenarier for P, NP og co-NP. Side 142 sier at Karp-reduksjoner ikke kan gå til det tomme språket. Side 134 sier at NP-mellomproblemer finnes hvis P ≠ NP. Sidene 145 og 153 viser reduksjon fra NPC til P og til NP. Sidene 25–69 er lest som tekst, og side 69 er brukt som graf. Pseudokodene er fra lysarkene.
- **Eksamensforelesningen 2026** (student, bare bilder): sidene 500–514 er rendret og sett. Lysbildet «Skisse under antakelsen P ≠ NP» (side 510) tegner NPC som skjæringen av NP og NP-hard. Side 508 har Karp-reduksjonen med «x er en ja-instans ⇔ f(x) er en ja-instans». Side 514 er læringsmål N1–N6 for forelesning 14.
- **Tidligere eksamener med løsningsforslag**: oppgavenumrene er kontrollert ved å rendere oppgavesiden. 2017 aug. side 4 (flyt er oppgave 9, P ⊆ co-NP er oppgave 10). 2024 aug. side 3 (Lurvik er oppgave 18). 2019 aug. side 3 (Gløgsund er oppgave 14). 2025 des. side 5 (K3,3, oppgave 20).
- **Øving 13** (INGInious og `lf-13.pdf`): alle 22 spørsmål er lest.

## Mengdediagrammene

Figuren `N13Scenarier` (`forelesning-13/lec13-figurer.tsx`) er tegnet med eksakte mengder.

- **NPC = NP ∩ NP-hard.** NPC er tegnet med klippsti, slik at skjæringen er nøyaktig NPC.
- **P ≠ NP:** P ligger inne i NP og er disjunkt fra NP-hard, og dermed fra NPC. NP-hard går utenfor NP. Stopp-problemet er et eksempel: NP-hardt, men ikke i NP.
- **P = NP:** NP og P er samme mengde, og alle ikke-trivielle språk i P er NP-komplette (CLRS 34.3-6). ∅ og Σ* er trivielle. De er i P og NP, men utenfor NP-hard og NPC. Det grønne området til venstre, utenfor NP-hard, inneholder bare disse to. NP-hard-ellipsen er derfor forskjøvet mot høyre.
- **2-SAT** (kan en 2-CNF-formel oppfylles?) er et eksempel i P.
- **CLIQUE** (beslutning) er et punkt i NPC. **MAX-CLIQUE** (optimering) er ikke et språk, og står ikke i figuren.
- **co-NP** står i tabellen og i teksten, men ikke som område i figuren.

## Pensumdekning

| Mål | Innhold (original ordlyd, pensumheftet) | Tema | Hvordan det undervises |
|---|---|---|---|
| M1 | Forstå koding (encoding) av en instans | 1 | Nabomatrisen som 9 bits |
| M2 | Forstå hvorfor løsningen på det binære ryggsekkproblemet ikke er polynomisk | 1 | W i bits, Θ(nW) |
| M3 | Forstå forskjellen på konkrete og abstrakte problemer | 1 | Regler og eksempel: graf (abstrakt) og nabomatrise (konkret) |
| M4 | Forstå representasjonen av beslutningsproblemer som formelle språk | 1, 3 | L = {x: svar ja}, x ∈ L |
| M5 | Forstå definisjonen av klassene P, NP og co-NP | 4 | Tabell med eksempler, og regler |
| M6 | Forstå redusibilitets-relasjonen som relativ vanskegrad | 5 | Skattekistene, pilretningen, reduksjonsfigur |
| M7 ! | Forstå definisjonen av NP-hardhet og NP-kompletthet | 6, 8 | Definisjoner, figur og fire steg |
| M8 | Forstå forholdet mellom NP-hardhet/NP-kompletthet og ulike problemtyper | 2, 6 | Søk, beslutning, optimering, og MAX-CLIQUE mot CLIQUE |
| M9 | Forstå den konvensjonelle hypotesen om forholdet mellom P, NP og NPC | 6 | Hypotesen er P ≠ NP, ikke bevist. To scenarier |
| M10 | Forstå reduksjon begge veier mellom optimering og terskling | 2 | Terskling og binærsøk |
| M11 | Forstå reduksjon begge veier mellom søk og beslutning | 2, 8 | FIND-PATH-variantene, og fire steg |
| M12 | Forstå beviset for at CIRCUIT-SAT er NP-komplett | 7 | Krets og Cook-Levin-ideen. Ikke detaljene, som målet krever |

**Dybde.** M5–M10 er gjennomgått med definisjon og figur. M12 er gjennomgått med ideen, ikke detaljene, slik målet krever.

**Ikke med i forelesning 13:** NP-kompletthetsbevisene for SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM (N1–N6, forelesning 14). HAM-CYCLE-reduksjonen i tema 5 og 8 brukes som eksempel på metoden.

## Eksamenskort og øvingskort

| Kort | Oppgave (kontrollert) | Tema | Kontroll |
|---|---|---|---|
| `e24a-9` | 2024 aug. 9: binær ryggsekk | 1 | Mot losn |
| `e22a-8` | 2022 aug. 8: sertifikater | 3 | Mot losn |
| `o2b-4` | Øving 2b, spørsmål 4: verifisering mot søk | 3 | Støttekort fra forelesning 2b |
| `e19a-gl` | 2019 aug. 14: komplementet til HAM-CYCLE | 4 | Mot losn. Oppgavenummer 14 bekreftet |
| `e17a-10` | 2017 aug. 10: P ⊆ co-NP | 4 | Mot losn. Oppgavenummer 10 bekreftet |
| `e21a-9` | 2021 aug. 9: Lurvik og reduksjonsretningen | 5 | Mot losn |
| `e24a-ab` | 2024 aug. 18: Lurviks reduksjoner A til B og B til A | 5 | Mot losn. Oppgavenummer 18 bekreftet |
| `e24d-13` | 2024 des. 13: Lurvik og SUBSET-SUM | 5 | Mot losn |
| `e25d-20` | 2025 des. 20: grafhomomorfi til K3,3 | 6 | Mot losn: bipartitt gir polynomisk. Figuren er kontrollert mot originalen |
| `e26a-12` | 2026 aug. 12: NP-hardhet og NP-kompletthet | 6 | Tekst mot eksamen, løsning mot losn |
| `e23a-6` | 2023 aug. 6: konsekvensen av polynomisk NPC-løser | 6 | Mot losn: P = NP |
| `e18a-5` | 2018 aug. 5: (ii) følger av (i) | 8 | Mot losn: transitivitet |
| `ov13-2` … `ov13-21` | Øving 13, flervalgsspørsmål 2–7, 9, 14–21 | 9 | Mot lf-13 |
| `ov13-12` | Øving 13, spørsmål 12: stavkapping er NP-hardt | 9 | Mot lf-13. Svaralternativene er laget for kortet |

**Svaralternativer er laget for kortet** der eksamensoppgaven er fritekst. Dette er merket på hvert kort.

**Ikke tatt med, med begrunnelse:**
- Øving 13 spørsmål 1 (refleksjon), 8 (kodeoppgave TSP), 10 og 11 (lange kodekonstruksjoner for ryggsekk og PARTITION), 13 (formelle språk, alternativene er ikke entydige i kildeteksten) og 22 («alle riktige»).
- 2016 des. (DOMINATING-SET via VERTEX-COVER) og 2023 aug. (CIRCUIT-SAT-beviset) hører til forelesning 14.
- 2025 aug. (NP-hardhet med reduksjon) hører til forelesning 14.

## Rettelser i tidligere forelesninger

Disse er gjort etter konkret tillatelse, og er dokumentert i pensumkontrollen for den forelesningen.

- **Forelesning 6:** `e24a-9` er fjernet fra tema 6. Oppgaven hører til forelesning 13 og vises der (tema 1). Ingen annen endring i forelesning 6. Se `docs/tdt4120-pensumkontroll-forelesning-6.md`.
- **Forelesning 12:** kortet `e17a-10` er rettet til `e17a-9` med `oppg: 9`. Teksten er oppgave 9 i 2017 aug. (flytspørsmålet). Oppgave 10 er «P ⊆ co-NP», som er `e17a-10` i forelesning 13. Referansen i `lec12.tsx` er oppdatert. Ingen annen endring i forelesning 12. Se `docs/tdt4120-pensumkontroll-forelesning-12.md`.

## Avvik og gjenstående

1. **Lysark:** bare sidene 17, 21, 133, 145, 153 og 186 er sett som bilder. Resten er lest som tekst.
2. **CLRS-figurer** i kapittel 34 er ikke sett som bilder. Definisjonene og øvelsene er lest som tekst.
3. **Eksamensforelesningen:** bare sidene 500–514 er sett. Resten av forelesningen er ikke gjennomgått.
4. **Eksterne visualiseringer** (VisuAlgo, OpenDSA, Kateter) er ikke undersøkt.
5. **Lysarkets nummerering av læringsmål** (M1–M11) er annerledes enn pensumheftets. Pensumheftet er brukt.
6. **co-NP og NP-mellomproblemer** er ikke tegnet i mengdediagrammene. Co-NP står i tabellen og i teksten. NP-mellomproblemer er bare nevnt, fordi det ikke finnes et konkret eksempel.
7. **Lysarkets VERIFY-SHORT-PATH** bruker u = 3, v = 8, k = 3. Simuleringen bruker grafen fra side 69 med u = 1, v = 7, k = 4.
8. **HAS-LONG-PATH** er fortsatt en svart boks. Lysarkene har ingen kode (side 70).
9. **Øvingskort uten «Slik tenker du»:** flere øvingskort har tomme seksjoner, der løsningsforslaget ikke gir en egen forklaring.
10. **Mørk modus** er sjekket på temaene 1, 2, 3, 5, 6 og 8 (figurer og tabeller). Ikke alle steg i alle temaer.
11. **Algoritmebanken:** oppføringene for forelesning 13 er gjennomgått i tekst. CIRCUIT-SAT og listen er sett visuelt. De øvrige er ikke sett som skjermbilder.
12. **Øving 13:** spørsmålene 1, 8, 10, 11, 13 og 22 har ikke kort (se over).

## Kontroller

- **Build:** `npm run build` passerer.
- **Lint:** `npm run lint` gir 0 feil og 4 kjente advarsler i forelesning 1 og 3.
- **Tester:** `npm test` gir 100 av 100.
- **Nettleser, Mac (1440 × 900):** temaene 1–10 er lastet med full sideinnlasting. Begge mengdediagrammene er sett i lys og mørk modus.
- **Nettleser, liggende iPad (1180 × 820):** temaene 5 og 6 er kontrollert. Ingen vannrett overflyt.
- **Nettleser, 375 px:** temaene 3, 5 og 8 er kontrollert. Ingen overflyt.
- **Overlapp og kanter i figurene:** i nettleseren per tema, med tekst mot tekst, tekst utenfor viewBox og former utenfor bakgrunnsrektangelet. Siste kjøring er ren for temaene 2, 3, 5, 6, 7 og 8.
- **Konsoll:** ingen feil på forelesningssidene eller Algoritmebanken.
- **Faglig:** definisjoner, reduksjonsretninger og P = NP-utsagnet er kontrollert mot CLRS og lysark. Oppgavenumrene er kontrollert mot oppgavesidene.
