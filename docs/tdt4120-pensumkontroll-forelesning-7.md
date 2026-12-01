# Pensumkontroll: forelesning 7 (Grådige algoritmer)

**Status: godkjent av Julie 2026-12-02 med dokumenterte avvik.**

**Kilder, i prioritert rekkefølge**

- Pensumheftet 2026, forelesning 7 (side 9): læringsmål G1–G4, pensum kap. 15 i CLRS 4. utgave (innledning og 15.1–15.3). Overordnede mål X1–X8 og læringsmål for hver algoritme Z1–Z10 (side ii–v).
- Lysark `forelesn07_kort.pdf`. Innholdsfortegnelsen (side 4) gir temainndelingen. Pseudokoden for Greedy-Activity-Selector, Rec-Act-Sel, Huffman og Decode-PFC er fra lysarkene.
- Øving 7 (INGInious-oppgavene) og løsningsforslag `lf-07.pdf`. Oppgavene 7 og 9 er lest i original ordlyd, og løsningene er sjekket.
- Eksamen 2026 aug., oppgave 19 (antenner), med løsningsforslag `2026.aug.tdt4120.losn.no.pdf`.
- CLRS 4. utgave kap. 15: ikke lest i detalj.

**Temainndeling (lysark side 4)**

| Tema | Innhold |
|---|---|
| 1 Grådighet: hva er det? | Problemet (mynter), grådig valg, designmetoden, slik konstruerer du en grådig algoritme, motseksempler (mynter, verdi, tidsfrist, 0-1-ryggsekk) |
| 2 Fraksjonell ryggsekk | Drinkproblemet (animasjon), problemet og løsningen, bytteargumentet |
| 3 Aktivitetsutvelgelse | Problemet, Greedy-Activity-Selector, bytteargumentet, Rec-Act-Sel, antenner: grådig test og binærsøk |
| 4 Huffman-koder | Problemet (fast og variabel kodelengde), Decode-PFC, bygging av treet, bit, bevis |
| 5 Øving 7 | Oppgavene fra øving 7 |
| 6 Eksamensrepetisjon | Grådig eller DP?, begreper, algoritmer |

Stabil matching (Gale–Shapley) er ikke med. Det er ikke i G1–G4, og pensumheftet nevner det ikke i forelesning 7.

**Læringsmål G1–G4 (original ordlyd fra pensumheftet 2026)**

| Mål | Ordlyd | Dekning | Hvor i forelesningen |
|---|---|---|---|
| G1 ! | Forstå designmetoden grådighet | Dekket | Tema 1: designmetoden og fremgangsmåten i seks steg. Tema 6 |
| G2 ! | Forstå grådighetsegenskapen (the greedy-choice property) | Dekket | Tema 1: snubletråden og motseksemplene. Tema 2: bytte. Tema 3: bytte mot a1. Tema 4: Huffman-korrekthet |
| G3 | Forstå eksemplene aktivitetsutvelgelse og det kontinuerlige ryggsekkproblemet | Dekket | Tema 2 (drinkproblemet og simuleringen). Tema 3 (simulering og bytte) |
| G4 | Forstå Huffman og Huffman-koder | Dekket | Tema 4: problemet, Decode-PFC, bygging, bit og beviset i sammenleggbar boks |

**Overordnede og generelle mål.** Z1–Z10 gjelder hver algoritme: input og output er skrevet i hver simulering, og pseudokoden er lysarkenes. Z4 (korrekthet) er dekket av bytte- og forsprangsargumentene og beviset for Huffman.

- X4 (analysere korrekthet og effektivitet): dekket av kjøretidene og bevisene.
- X5 (formulere problemer): dekket av designmetoden og av omskrivingen til ja/nei-spørsmål i tema 1 og 3.
- X6 (konstruere nye effektive algoritmer, !): «Slik konstruerer du en grådig algoritme» i tema 1 er ny. Den gir fem steg, med motseksempel og bytte. Antennene i tema 3 viser en konstruksjon fra ende til ende: ja/nei-test, grådig sjekk og binærsøk, med kjøretid Θ(n lg m). Studenten skal kunne bruke samme mønster på en ny oppgave.
- X7 og X8: øvingene og eksamenskortene.

**Eksamenskort (`eksamen/lec7-kort.tsx`) og øvingskort**

| Kort | Oppgave | Tema | Vurdering |
|---|---|---|---|
| `e26a-19` | 2026 aug. 19, antenner i tunnel | 3 | Dekket. Løsningsforslaget bruker grådig test på et gitt d og binærsøk over d. Det er det samme mønsteret som tema 3 lærer. Oppgavetekst og alternativ er kontrollert mot oppgaven og løsningsforslaget |
| `e18a-4` | Grådighetsegenskapen er ikke nok | 1 | Dekket |
| `e23d-11` | Konsertserie med én scene | 3 | Dekket |
| `e26a-9` | Kontinuerlig ryggsekk | 2 | Dekket |
| `e23d-4`, `e17a-5`, `e18d-2`, `e24d-8`, `e20n-1` | Huffman-koder og trær | 4 | Dekket. Kortene bruker sine egne tall. Forelesningens fireletter-eksempel har samme metode |
| `o7-2`, `o7-3`, `o7-4` | Grådighet og egenskaper | 5 (øving) | Dekket av tema 1 |
| `o7-5`, `o7-6` | Aktivitetsutvelgelse | 5 (øving) | Dekket av tema 3 |
| `o7-7` | Aktivitetsutvelgelse med verdi | 5 (øving) | Kontrollert mot øving 7, oppgave 7 og `lf-07`. Svaret er nei, med motseksemplet (1, 4, 3) og (2, 5, 5). Mønsteret er i tema 1 («Verdi endrer regelen») |
| `o7-9` | Vasking av hotellrom | 5 (øving) | Kontrollert mot øving 7, oppgave 9 og `lf-07`. Svaret er nei, med motseksemplet (8, 3), (11, 8), (7, 2), (4, 3) og optimum ⟨4, 3, 1⟩. Mønsteret er i tema 1 («Tidsfrist») |
| `o7-13`, `o7-14`, `o7-15` | Huffman | 5 (øving) | Dekket av tema 4 |

Kortene er ikke flyttet i denne runden.

**Endringer i denne runden**
- Huffman-simuleringen bruker fire tegn (A 5, B 9, C 12, D 35). Algoritmen har tre sammenslåinger, og treet og kø-visningen passer på én skjerm. Eksamenskortene beholder sine egne tall.
- Decode-PFC bruker bitstrengen for DACB, som følger samme tre.
- Problemfiguren for Huffman bruker de fire tegnene: fast lengde 122 bit, variabel lengde 101 bit.
- Fargene er samlet i én palett (`VCOL7`). Hver variabel har sin egen fargefamilie. Blå og turkis brukes ikke i samme simulering. Gul er bare for aktivt steg.
- Pseudokode, variabelpanel, figur og gul forklaring bruker samme farge for samme variabel. Legacy-klassene i `lec7.css` er oppdatert til samme palett, og den gule boksen har mørke varianter av variabelfargene.
- Huffman: `Extract-Min` viser køen etter uttaket, og de utdratte nodene vises i x- og y-rollen. Sammenslåtte noder dempes.
- Nye tekster: motseksempler med verdi og tidsfrist (samme tall som øvingen), «Slik konstruerer du en grådig algoritme», og antenneseksjonen med figur.

**Avvik**
- Fraksjonell ryggsekk har ingen Mac-kodevindu, fordi lysarkene ikke har pseudokode for den.
- Gale–Shapley er ikke med, og det er riktig etter pensumheftet.
- Mørk modus er kontrollert for Huffman, Decode-PFC og aktivitetsutvelgelse (overlapp og høyde i alle steg, og visuelt for Huffman og Decode-PFC). Drinkproblemet og fraksjonell ryggsekk er ikke kontrollert i mørk modus etter fargeendringene.
- 375 px er ikke kontrollert.
- CLRS 15.1 og 15.3 er ikke lest i detalj.
- Konsollen: feilmeldinger i nettleseren etter siste endring kan ikke skilles fra gamle hot-reload-meldinger. Simuleringene rendres uten feil, og det er ingen nye feil i Huffman og Decode-PFC.

**Kontroll (nettleser, Mac 1440 × 900)**
- Overlapp og kutting: ingen funn i alle steg i drinkproblemet, fraksjonell ryggsekk, aktivitetsutvelgelse, Decode-PFC og Huffman.
- Høyder, stabile i alle steg: drinkproblemet 512 px, fraksjonell ryggsekk 590 px, aktivitetsutvelgelse 567 px, Decode-PFC 553 px, Huffman 623 px.
- `npm run build`, `npm run lint` (0 feil, de samme fire advarslene som før, i forelesning 1 og 3) og `npm test` (113 av 113) er grønne etter siste endring.
