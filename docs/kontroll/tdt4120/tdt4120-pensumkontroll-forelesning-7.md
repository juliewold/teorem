# Pensumkontroll: forelesning 7 (Grådige algoritmer)

**Kilder, i prioritert rekkefølge**

- Pensumheftet 2026, forelesning 7 (side 9): læringsmål G1–G4, pensum kap. 15 i CLRS 4. utgave (innledning og 15.1–15.3). Overordnede mål X1–X8 og læringsmål for hver algoritme Z1–Z10 (side ii–v).
- Lysark `forelesn07_kort.pdf`. Innholdsfortegnelsen (side 4) gir temainndelingen. Pseudokoden for Greedy-Activity-Selector, Rec-Act-Sel, Huffman og Decode-PFC er fra lysarkene.
- Øving 7 (INGInious-oppgavene) og løsningsforslag `lf-07.pdf`. Oppgavene 7 og 9 er lest i original ordlyd, og løsningene er sjekket.
- Eksamen 2026 aug., oppgave 19 (antenner), med løsningsforslag `2026.aug.tdt4120.losn.no.pdf`.
- CLRS 4. utgave kap. 15: ikke lest i detalj.

**Temainndeling (lysark side 4)**

| Tema | Innhold |
|---|---|
| 1 Grådighet: hva er det? | Problemet (mynter), grådig valg, designmetoden, slik konstruerer du en grådig algoritme, motseksempler (mynter, verdi, tidsfrist, 0-1-ryggsekken) |
| 2 Fraksjonell ryggsekk | Drinkproblemet (simulering med flasker og glass), problemet og løsningen, bytteargumentet |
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
| G3 | Forstå eksemplene aktivitetsutvelgelse og det kontinuerlige ryggsekkproblemet | Dekket | Tema 2 (drinkproblemet og fraksjonell ryggsekk med simulering). Tema 3 (simulering og bytte) |
| G4 | Forstå Huffman og Huffman-koder | Dekket | Tema 4: problemet, Decode-PFC, bygging, bit og beviset i sammenleggbar boks |

**Overordnede og generelle mål.** Z1–Z10 gjelder hver algoritme: input og output er skrevet i hver simulering, og pseudokoden er lysarkenes. Z4 (korrekthet) er dekket av bytte- og forsprangsargumentene og beviset for Huffman.

- X4 (analysere korrekthet og effektivitet): dekket av kjøretidene og bevisene.
- X5 (formulere problemer): dekket av designmetoden og av omskrivingen til ja/nei-spørsmål i tema 1 og 3.
- X6 (konstruere nye effektive algoritmer, !): «Slik konstruerer du en grådig algoritme» i tema 1 gir fem steg, med motseksempel og bytte. Antennene i tema 3 viser en konstruksjon fra ende til ende: ja/nei-test, grådig sjekk og binærsøk, med kjøretid Θ(n lg m). Studenten skal kunne bruke samme mønster på en ny oppgave.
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
| `o7-16` | Beslutningstre med sannsynligheter | 5 (øving) | Dekket av G4 (tema 4). Det er Huffman med sannsynligheter i stedet for frekvenser, og forventet antall spørsmål er summen av sannsynlighet · dybde |

**Implementasjon**

- Simuleringene bruker én rollepalett (`CHIP7` i `forelesning-07/lec7-farger.tsx`). Figur, pseudokode, variabelpanel, tabell og gul boks leser fargene fra samme sted. Ord direkte på sidens bakgrunn bruker `--t7-*`-variabler, som er lysere i mørk modus.
- Layouten følger Insertion-Sort: figur og knapper til venstre, og pseudokode, variabelpanel og gul boks til høyre. Simuleringer uten pseudokode (drink og fraksjonell ryggsekk) har samme høyre kolonne, med variabelpanel, gul boks og en liten tabell der det trengs.
- Alle simuleringer har et sluttsteg med «Ferdig!» i gul boks, grønt endelig resultat og siste utførte kodelinje.
- Drinkproblemet viser faktiske liter i flaskene, som tømmes etter hvert som glasset fylles. Fraksjonell ryggsekk viser sekken og gjenstandene på samme kilo-skala, hel gjenstand som ensfarget og brøkdelen stripet. Decode-PFC viser bitstrengen som en rad med brikker, og kanten som følges, noden vi kommer til og tegnet som skrives ut i samme steg.
- Huffman bruker fire tegn (A 5, B 9, C 12, D 35), slik at algoritmen og treet får plass på én skjerm. Eksamenskortene beholder sine egne tall.
- Decode-PFC bruker bitstrengen for DACB (101000011), som følger samme tre som Huffman-simuleringen.
- Gul forklaringsboks: alle variabler, verdier, indekser og gjenstander har rollefarge. Sanne sammenligninger er grønne og falske røde. Kontrollmetoden er beskrevet i den visuelle standarden, avsnitt 33.

**Avvik**

- Drinkproblemet og fraksjonell ryggsekk har ingen pseudokode, fordi lysarkene ikke har pseudokode for dem.
- Gale–Shapley er ikke med, og det er riktig etter pensumheftet.
- Huffman-simuleringen bruker fire tegn i stedet for lysarkenes seks (A–F). Det er en forenkling for å få algoritmen og treet på én skjerm.
- Aktivitetsutvelgelse bruker lysarkets data: starttiden til a8 er 8 i lysarkene, mens CLRS 15.1 har 7. Lysarkets verdi er valgt, og avviket er kjent.
- CLRS 15.1 og 15.3 er ikke lest i detalj.
- De statiske figurene (mynter, bytteargument, tidslinjer, antenner) er ikke simuleringer, og de bruker ikke rollepaletten fullt ut.
- Enheter (l, kr, kg) i den gule boksen er vanlig tekst, ikke fargekodet.

**Kontroll (nettleser, Mac 1440 × 900, lys og mørk modus, siste versjon)**

- Overlapp, kutt og vannrett scrolling: ingen funn i noen av stegene.
- Rollefarger: ingen konflikter mellom figur, pseudokode, variabelpanel, tabell og gul boks i noen av stegene.
- Gul boks, lest som tekst: ingen variabler, verdier eller indekser står som vanlig tekst. Det som gjenstår er enheter og ordet «i».
- Høyder, stabile i alle steg: drinkproblemet 459 px, fraksjonell ryggsekk 458 px, aktivitetsutvelgelse 551 px, Decode-PFC 525 px, Huffman 612 px.
- Liggende iPad (1180 px) og stående telefon (375 px), siste versjon: ingen overlapp, ingen kutt, ingen vannrett scrolling og ingen rollefargekonflikter på alle tre sidene. Høyder i iPad-visning: drinkproblemet 423 px, fraksjonell ryggsekk 444 px, aktivitetsutvelgelse 551 px, Decode-PFC 565 px, Huffman 612 px.
- `npm test`: 113 av 113 grønne.
- `npm run build`: grønn.
- `npm run lint`: 10 feil og 4 advarsler, alle i filer utenfor forelesning 7. Feilene er i `src/components/auth/ContentAccess/ContentAccess.tsx`, `src/components/subjects/SubjectNavigation/SubjectBackContext.tsx` og `src/components/subjects/SubjectNavigation/SubjectNavigation.tsx`. Advarslene er i `forelesning-01/lec1-temaer.tsx` (2) og `forelesning-03/lec3-rectree.tsx` og `lec3-splitt-og-hersk.tsx` (1 hver). Forelesning 7 har ingen lint-feil.
