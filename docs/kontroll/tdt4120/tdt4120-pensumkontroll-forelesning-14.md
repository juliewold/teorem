# Pensumkontroll: forelesning 14 (NP-komplette problemer)

Temaene følger foreleserens inndeling i lysarkene.

Standarden står i `docs/standarder/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/standarder/visuell-standard-simulering.md` (avsnitt 24 og 27).

## Struktur

Temaene følger foreleserens inndeling i lysarkene (side 6), med samme navn og rekkefølge. Rekkefølgen innen hvert tema følger lysarkene.

1. CIRCUIT-SAT
2. SAT
3. 3-CNF-SAT
4. CLIQUE
5. VERTEX-COVER
6. HAM-CYCLE
7. TSP
8. SUBSET-SUM
9. Eksamensrepetisjon (ikke i lysarkene, sist)

Forelesningen har ingen øving 14. Øving 1–13 er de eneste øvingene i kildene, og det skal ikke opprettes en øving 14.

## Kilder

- **Pensumheftet 2026, forelesning 14** (side 16): CLRS 34.4 og 34.5, og læringsmål N1–N6. N1 og N2 er prioritert (!). Merknaden er: «Det kreves ikke grundig forståelse av de ulike NP-kompletthetsbevisene.»
- **CLRS 4. utgave:** 34.5.3 (HAM-CYCLE, side 1086–1088), 34.5.4 (TSP, side 1091–1092) og 34.5.5 (SUBSET-SUM, figur 34.19 på side 1093). CLRS-konstruksjonen for HAM-CYCLE har 12 noder per kant. Widgeten i lysarkene er en forenkling av den.
- **Lysark `forelesn14.pdf`** (153 sider): side 6 gir inndelingen i åtte problemer. Sidene 8–13 (bevisoppskriften), 16–28, 30–40, 41–60, 62–72, 74–87, 89–119, 122–128 og 131–152 er lest som tekst. Sett som bilder: 11, 30, 70, 96, 104, 107, 111, 112, 113, 137, 140 og 143.
- **Studentens eksamensforelesning** (`Eksamensforelesning.pdf`, bare bilder): sidene 508 (Karp-reduksjon: x ∈ A ⇔ f(x) ∈ B, pil fra A til B) og 514 (N1–N6) er sett. Teksten samsvarer med pensumheftet.
- **Tidligere eksamener med løsningsforslag:** kortene er kontrollert mot løsningsforslagene. Oppgavenumrene er bekreftet ved å rendere oppgavesidene for 2016 des. 20, 2023 aug. 18 og 2019 nov. 17, og ved å lese oppgavetekst for 2023 aug. 8, 2024 aug. 8 og 11, 2025 aug. 7 og 2023 des. 9. Oppgave 20 i 2026 aug. er lest i løsningsforslaget.
- Øving 14 og tilhørende løsningsforslag inngår ikke i denne kontrollen.

## Problemer i pensum

Pensumheftet krever disse NP-komplette problemene (N2): CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM. I tillegg krever pensum at det binære ryggsekkproblemet (N4) og lengste enkle vei (N5) er NP-harde.

| Problem | I pensum? | Hvordan det undervises |
|---|---|---|
| CIRCUIT-SAT | Ja (N2, M12 i forelesning 13) | Tema 1: repetisjon av Cook-Levin og bevisoppskriften |
| SAT | Ja (N2) | Tema 2, med syntakstre og reduksjonen fra krets |
| 3-CNF-SAT | Ja (N2) | Tema 3, med hjelpevariabler |
| CLIQUE | Ja (N2) | Tema 4, med graf fra lysark 70 |
| VERTEX-COVER | Ja (N2) | Tema 5, med komplementgraf og uavhengig mengde |
| HAM-CYCLE | Ja (N2) | Tema 6, med sykel, sti og Hamilton-sykel, og widgetene og selektorene |
| TSP | Ja (N2) | Tema 7 |
| SUBSET-SUM | Ja (N2) | Tema 8, med tabellen fra lysark 137–148 |
| Binært ryggsekkproblem | Ja (N4) | Tema 8, reduksjon fra SUBSET-SUM |
| Lengste enkle vei | Ja (N5) | Tema 6, fortsettelsen fra HAM-CYCLE (lysark 120) |
| INDEPENDENT-SET | Nei, som eget problem | Bare som begrep i tema 5 |
| MAX-CLIQUE, MIN-VERTEX-COVER | Nei, som språk | Optimeringsproblemer. Forelesning 13 skiller dem fra beslutningsversjonen |
| DOMINATING-SET | Nei | Ikke i pensum. Eksamensoppgaven 2016 des. 20 er et eksamenskort i tema 5 |

## Dekning av N1–N6

Hvert mål er undervist, ikke bare nevnt. Mappingen ligger i `laeringsmal.ts`, og læringsmålboksen vises øverst på hver temaside.

| Mål | Original ordlyd (pensumheftet) | Tema | Undervist slik |
|---|---|---|---|
| N1 (!) | Forstå hvordan NP-kompletthet kan bevises ved én reduksjon | 1 | Bevisoppskriften som steg-for-steg-figur (lysark 8–13), og reduksjonskartet |
| N2 (!) | Kjenne de NP-komplette problemene CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM | 1–8 | Ett tema per problem, med definisjonen før reduksjonen |
| N3 | Forstå NP-kompletthetsbevisene for disse problemene | 1–8 | Hver reduksjon har de sju stegene. VERTEX-COVER → HAM-CYCLE er vist med widgetene, nabolistene og selektorene (lysark 94–115) |
| N4 | Forstå at det binære ryggsekkproblemet er NP-hardt | 8 | SUBSET-SUM ≤ ryggsekk, med de sju stegene |
| N5 | Forstå at lengste-enkle-vei-problemet er NP-hardt | 6 | HAM-CYCLE ≤ LONG-PATH, med de sju stegene |
| N6 | Kjenne generelle reduksjonsstrategier og kunne konstruere enkle bevis for NP-hardhet og NP-kompletthet | 1 | Bevisoppskriften i tema 1. Samlet i eksamensrepetisjonen (tema 9) |

Z1–Z10 gjelder alle forelesninger, og er nevnt i oversikten.

## Reduksjoner: retning og bevis

Alle pilene går fra kjent NP-komplett problem til det nye. Hver reduksjon er kontrollert mot lysarkene, CLRS og oppgavene.

| Fra (kjent) | Til (nytt) | Tema | Kontroll |
|---|---|---|---|
| CIRCUIT-SAT | SAT | 2 | Én variabel per signal, ett ledd per port, og utgangen krever 1 |
| SAT | 3-CNF-SAT | 3 | Hjelpevariabler per delformel. Eksemplet er lysark 30. Det er kontrollert at `(y4 ↔ ¬y5)` er riktig |
| 3-CNF-SAT | CLIQUE | 4 | Ni noder for tre ledd. Kanter mellom ulike ledd, unntatt motsatte literaler. k = 3. Eksemplet er lysark 70 |
| CLIQUE | VERTEX-COVER | 5 | Komplement, med k′ = \|V\| − k. Eksemplet er lysark 83–87 |
| VERTEX-COVER | HAM-CYCLE | 6 | Widgeten på tre måter, nabolister og selektorer. Se egen merknad under |
| HAM-CYCLE | LONG-PATH | 6 | En kopi 1′ av node 1 med samme naboer, og mål k = n. Samme som forelesning 13 |
| HAM-CYCLE | TSP | 7 | Kanter i G får kostnad 0, andre 1, og k = 0. Samme som CLRS 34.5.4 |
| 3-CNF-SAT | SUBSET-SUM | 8 | Samme formel og samme mål som CLRS figur 34.19. Tabellen er regnet for hånd |
| SUBSET-SUM | binært ryggsekkproblem | 8 | v = w = a, W = t, k = t |

**VERTEX-COVER → HAM-CYCLE.** Pensum krever at beviset forstås (N3), men merknaden sier at grundig forståelse ikke er nødvendig. Forelesningen viser widgeten på tre måter (lysark 95–98), nabolisten for x med widgetene xu, vx og xw, og selektorene 1 og 2 (lysark 104–113), og gjennomgangen for en hamiltonsykel (lysark 109–111). Den fulle konstruksjonen i CLRS (12 noder og 14 kanter per kant) er ikke vist. Det er et bevisst valg, i tråd med pensumets merknad.

**Pilretning.** Kartet i tema 1 og tabellen i eksamensrepetisjonen er kontrollert mot retningen i hver reduksjon. Retningen er aldri omvendt. Eksamen 2019 nov. 17 viser hvorfor: en reduksjon til TSP sier ingenting om at et problem er NP-komplett.

**Tabellen for SUBSET-SUM** er regnet for hånd. De valgte radene (x1, ¬x2, x3 og slakkene) gir 1 1 1 4 4 4 4 i hver kolonne. Formelen er den samme som i CLRS figur 34.19, og tilordningen x1 = 1, x2 = 0, x3 = 1 tilfredsstiller den.

## Eksamenskort

| Kort | Oppgave | Tema | Merknad |
|---|---|---|---|
| `e23a-18` | 2023 aug. 18: input til kretsen i Cook-Levin-beviset | 1 | |
| `e23a-20` | 2023 aug. 20: binærsøk med VERTEX-COVER | 5 | |
| `e24a-11` | 2024 aug. 11: hva er et nodedekke | 5 | |
| `e16d-20` | 2016 des. 20: DOMINATING-SET via VERTEX-COVER | 5 | Oppgavenummer bekreftet ved rendering. Figur 6 er tegnet. Fasit kontrollert |
| `e23a-8` | 2023 aug. 8: HAM-CYCLE i togruten | 6 | |
| `e26a-20` | 2026 aug. 20: spenntre med få løvnoder (hamiltonsti) | 6 | |
| `e24a-8` | 2024 aug. 8: lengste enkle vei | 6 | Fasit kontrollert |
| `e19n-17` | 2019 nov. 17: spenntre med vekt ≤ k via TSP | 7 | Oppgavenummer bekreftet ved rendering. Fasit kontrollert |
| `e25a-7` | 2025 aug. 7: euklidsk TSP der noder kan besøkes flere ganger | 7 | Fasit kontrollert |
| `e23d-9a` | 2023 des. 9: spilleliste fra SUBSET-SUM | 8 | |

Alle kort har oppgavetekst, figur der oppgaven har figur, svaralternativer, steg-for-steg-løsning og «Slik tenker du», som ikke er tom.

**Svaralternativene er laget for kortene** der eksamensoppgaven er fritekst. Dette er merket på hvert kort.

**Ikke tatt med:**
- 2025 aug. 8 (teleportasjon): kortet `e25a-7` nevner at oppgaven finnes, og hvorfor den er utelatt.
- 2023 aug. 17 og 19 (flyt og ordsplitting): hører til andre temaer (forelesning 12 og 6).

## e26a-19 (antenner i en tunnel)

**Beholdt i forelesning 7.** Hovedmetoden er grådig algoritme med binærsøk. Den kan refereres fra terskling (M10) i forelesning 13. Fasiten er kontrollert mot løsningsforslaget (binærsøk over d, og grådig test for d, Θ(n lg m)).

## Visuell og pedagogisk standard (2026-12-03)

Simuleringene bruker Sim13-oppsettet fra forelesning 13: figur til venstre, og knapper, ja/nei og gul boks til høyre. Hvert steg har en beregning (`eq`) og en forklaring (`txt`). Siste steg har «✓ Ferdig!». Ja-svar vises som grønn «Ja, sant» over den gule boksen. Stegtelleren står i tittelen.

**Farger.** Fargene følger forelesning 13 (`ROLLE13`) og er utvidet med én rolle (`f`):
- rosa (A): kjent NP-komplett problem, startinstansen vi reduserer fra
- gul-brun (B): nytt problem, målinstansen vi bygger
- blå (i): variabler og literaler
- fiolett (m3): hjelpevariabler og syntaksnoder
- oransje (p): slakk
- fuchsia (k): ledd
- skifer (n): parametere, som k, t og |V|
- grønn (ok): valgt, sann, gyldig, ja og ferdig
- rød (bad): falsk, nei og ugyldig
- amber (f): reduksjonsfunksjonen, samme farge som reduksjonspilene

Hver variabel i formler og tekst i den gule boksen har samme farge som i figuren. Fargereglene ligger i `R14_*` i `lec14.tsx`, én liste per simulering. Den gule boksen bruker de lyse fargene, og figuren bruker de mørke i mørk modus. Symboler som ikke er variabler, er ufarget: `φ` (formelens navn) og `NP` (klassenavnet).

**Tilstand har forrang over rolle i figuren.** Valgte noder og rader er grønne. Der den siste formelen viser de valgte variablene, er de også grønne (`eqRules`).

**Eksempler.** Hver reduksjon bruker ett eksempel gjennom hele stegene: kretsen i CIRCUIT-SAT → SAT, syntakstreet i SAT → 3-CNF-SAT, grafen i CLIQUE → VERTEX-COVER, stjernen G med senter x og k = 1 i VERTEX-COVER → HAM-CYCLE, og tabellen i 3-CNF-SAT → SUBSET-SUM. Den gule boksen er det eneste stedet der likheter står. De er ikke gjentatt i figuren.

**Kontroll.** Teksten i den gule boksen, «Ferdig!», overlapp og høyde er sjekket programmatisk i alle steg i alle åtte simuleringene. Fargene er sjekket visuelt i lys og mørk modus på den faktiske siden. Horisontal overflow er sjekket på 1180 px for temaene 1, 2, 6 og 8.

## Gjenstående avvik

1. **Øving 14 finnes ikke i kildene.** Den er ikke laget, og det finnes ingen plassholder i læremiddelet.
2. **VERTEX-COVER → HAM-CYCLE** er vist som widgetens tre måter, nabolister og selektorer, ikke som CLRS-konstruksjonen med 12 noder per kant. Figuren er forenklet.
3. **Lysark 97–103, 105–106, 108–110 og 114–119** er lest som tekst, ikke sett som bilder.
4. **Lysark 133–135, 149 og 150–152** er lest som tekst. Figurene for disse er ikke tegnet, bortsett fra tabellen.
6. **Telefonbredde (375 px)** er ikke kontrollert.
7. **Kontrast i mørk modus** for de fargede teksterne i den gule boksen er ikke målt med verktøy. Den er kontrollert visuelt.

## Kontroller

- **Build:** `npm run build` passerer.
- **Lint:** `eslint` på `lec14.tsx` gir 0 feil.
- **Tester:** `npm test` gir 122 av 122.
- **Steg-for-steg-figurer (visuell standard, avsnitt 28):**
  - Hver figur viser den faktiske utviklingen. Tilstanden i hvert steg er kontrollert mot forklaringen:
    - CIRCUIT-SAT → SAT: signalene får navn, OR, NOT og AND får hver sin likhet, og til slutt kreves y = 1.
    - SAT → 3-CNF-SAT: syntakstreet får variablene y1–y6, og likhetene kommer til node for node.
    - 3-CNF-SAT → CLIQUE: nodene kommer til ledd for ledd, kantene kommer til mellom ledd 1–2, 1–3 og 2–3, og klikken markeres til slutt.
    - CLIQUE → VERTEX-COVER: G, klikken i grønt, Ḡ i gul-brun mens G dempes, nodedekket {3, 6} i gul-brun, og til slutt bare Ḡ.
    - VERTEX-COVER → HAM-CYCLE: widgeten på tre måter, nabolisten bygges widget for widget, selektorene kobles til, og sykelen velger x.
    - HAM-CYCLE → TSP: kantene i G får kostnad 0, de andre parene kommer til som buer med kostnad 1, og til slutt står bare hamiltonsykelen igjen.
    - Bevisoppskriften og SUBSET-SUM-tabellen er steg-for-steg-figurer som også bygges opp.
  - Ingen figur viser den ferdige konstruksjonen i første steg.
- **Høyde:** høyden er lik i alle steg for hver stepper, med unntak av 1 px i VERTEX-COVER → HAM-CYCLE.
- **Pensumoppsummeringen:** N1–N6 vises med riktige temaer, og figurene for lysarkene vises.
- **Lenker:** temaene, forelesningsoversikten og pensumoppsummeringen fungerer.

## Forenkling (2026-12-08)

Forelesningen er forenklet før eksamen. Læringsmål N1–N6, temaene, figurene, simuleringene og eksamenskortene er beholdt.

- **Ny oversikt:** tabellen i tema 1 har nå input, spørsmål, ja-svar og «kjenn igjen på eksamen» for alle problemene. Reduksjonskartet er beholdt.
- **Kortere reduksjoner:** den syv-radige beviskortet er erstattet med tre rader per reduksjon: idé, ja ⇔ ja og tid/NP. Konstruksjonen er den samme. Formuleringene i SAT → 3-CNF-SAT, VERTEX-COVER → HAM-CYCLE og 3-CNF-SAT → SUBSET-SUM er gjort enklere for nybegynnere.
- **Pseudokode:** forelesning 14 har ingen pseudokode og ingen kodepaneler.
- **SAT → 3-CNF-SAT:** de tre trinnene med hjelpevariabler er slått sammen til ett. Syntakstreet er beholdt.
- **Fjernet:** lysark-notatet om euklidsk TSP i tema 7 (flyttet til «kjenne til»), og notatet om tallstørrelse i SUBSET-SUM.
- **Tema 9:** oppsummeringen er delt i «Dette må du kunne», «Dette bør du forstå» og «Dette holder det å kjenne til».

**Kontroll:** `eslint` ren for filen, `npm test` 186 av 186, `npm run build` passerer. Visuell kontroll: tabellen i tema 1 er sjekket i lys og mørk modus i nettleseren. Simuleringene i forelesning 14 er ikke sjekket steg for steg etter denne endringen.

## Standardvisning (siste forenkling, 2026-12-08)

- Standardvisningen viser definisjoner, reduksjonsretning, hovedideen i én eller to setninger, en enkel figur for hver reduksjon og oversikten over alle ti problemene.
- Stegvise simuleringer, de tre-radige reduksjonsbeskrivelsene og sannhetstabellene ligger bak «Vis detaljert reduksjon». Eksamensoppgavene er i standardvisningen.
- Pseudokode finnes ikke i forelesningen. Læringsmål N1–N6 har en kort forklaring i standardvisningen.
- **Introduksjon og problemoversikt (tema-ID 10, ikke nummerert):** felles innhold ligger nå i eget innledende tema først i forelesningen: metodeoppskriften (N1, N6), reduksjonsretningen, snubletråden, oversikten over alle problemene (N2) og reduksjonskartet. ID-en er ny, og temaene 1–9 beholder sine ID-er og URL-er.
- **CIRCUIT-SAT (tema 1):** inneholder nå bare definisjonen, en kort setning om Cook–Levin og NP-kompletthet, og eksamensoppgaven.
- **Læringsmål:** N1 og N6 er koblet til tema 10, og N2 til tema 10 og temaene 1–8. Læringsmålboksen i tema 10 viser derfor N1, N2 og N6. N2 vises også i tema 1–8, og N3 er fortsatt koblet til temaene 1–8.
- **Mørk modus:** sammenleggbare blokker («Vis detaljert reduksjon») er sjekket i mørk modus på tema 4. Boksens tekst og sammendrag har kontrast 13,6:1. Enkelte statusetiketter inne i simuleringene ligger på ca. 4,5:1.
