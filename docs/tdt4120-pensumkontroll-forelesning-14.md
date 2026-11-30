# Pensumkontroll: forelesning 14 (NP-komplette problemer)

**Status: godkjent av Julie 2026-11-30 med dokumenterte avvik.** Lokalt committet i små commits, ikke pushet.

Standarden står i `docs/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/visuell-standard-simulering.md` (avsnitt 24).

## Struktur

Temaene er:

1. Oversikt og bevisoppskriften
2. CIRCUIT-SAT og SAT
3. 3-CNF-SAT
4. CLIQUE
5. VERTEX-COVER
6. HAM-CYCLE og TSP
7. SUBSET-SUM og NP-harde problemer
8. Reduksjonskjeden
9. Eksamensrepetisjon

Forelesningen har ingen øving 14. Øving 1–13 er de eneste øvingene i kildene.

## Kilder

- **Pensumheftet 2026, forelesning 14** (side 16): CLRS 34.4 og 34.5, og læringsmål N1–N6. N1 og N2 er prioritert (!). Merknaden er: «Det kreves ikke grundig forståelse av de ulike NP-kompletthetsbevisene.»
- **CLRS 4. utgave:** 34.5.3 (HAM-CYCLE, side 1086–1088), 34.5.4 (TSP, side 1091–1092) og 34.5.5 (SUBSET-SUM, figur 34.19 på side 1093). CLRS-konstruksjonen for HAM-CYCLE har 12 noder per kant. Widgeten i lysarkene er en forenkling av den.
- **Lysark `forelesn14.pdf`:** alle sider er lest som tekst. Sidene 30, 70, 96 og 112 er sett som bilder.
- **Studentens eksamensforelesning** (`Eksamensforelesning.pdf`, bare bilder): sidene 508 (Karp-reduksjon: x ∈ A ⇔ f(x) ∈ B, pil fra A til B) og 514 (N1–N6) er sett. Teksten samsvarer med pensumheftet.
- **Tidligere eksamener med løsningsforslag:** kortene er kontrollert mot løsningsforslagene. Oppgavenumrene er bekreftet ved å rendere oppgavesidene for 2016 des. 20, 2023 aug. 18 og 2019 nov. 17, og ved å lese oppgavetekst for 2023 aug. 8, 2024 aug. 8 og 11, 2025 aug. 7 og 2023 des. 9. Oppgave 20 i 2026 aug. er lest i løsningsforslaget.
- **Ikke brukt:** Øving 14 og `lf-14`, fordi de ikke finnes i Algdat-mappen. Eksterne visualiseringer (VisuAlgo, OpenDSA, Kateter) er ikke undersøkt.

## Problemer i pensum

Pensumheftet krever disse NP-komplette problemene (N2): CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM. I tillegg krever pensum at det binære ryggsekkproblemet (N4) og lengste enkle vei (N5) er NP-harde.

| Problem | I pensum? | Hvordan det undervises |
|---|---|---|
| CIRCUIT-SAT | Ja (N2, M12) | Repetisjon i tema 2 |
| SAT, 3-CNF-SAT | Ja (N2) | Tema 2 og 3, med syntakstre og hjelpevariabler |
| CLIQUE | Ja (N2) | Tema 4, med graf fra lysark 70 |
| VERTEX-COVER | Ja (N2) | Tema 5, med komplementgraf og uavhengig mengde |
| HAM-CYCLE, TSP | Ja (N2) | Tema 6, med sykel, sti og Hamilton-sykel |
| SUBSET-SUM | Ja (N2) | Tema 7, med tabellen fra lysark 137 |
| Binært ryggsekkproblem | Ja (N4) | Tema 7, reduksjon fra SUBSET-SUM |
| Lengste enkle vei | Ja (N5) | Tema 7, reduksjon fra HAM-CYCLE |
| INDEPENDENT-SET | Nei, som eget problem | Bare som begrep i tema 5 |
| MAX-CLIQUE, MIN-VERTEX-COVER | Nei, som språk | Optimeringsproblemer. Tema 1 skiller dem fra beslutningsversjonen |
| DOMINATING-SET | Nei | Ikke i pensum. Eksamensoppgaven 2016 des. 20 er et eksamenskort i tema 5 |

## Dekning av N1–N6

Hvert mål er undervist, ikke bare nevnt:

| Mål | Original ordlyd (pensumheftet) | Tema | Undervist slik |
|---|---|---|---|
| N1 (!) | Forstå hvordan NP-kompletthet kan bevises ved én reduksjon | 1, 8 | Bevisoppskriften i fire steg, og kjeden av reduksjoner |
| N2 (!) | Kjenne de NP-komplette problemene CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM | 2–7 | Ett tema per problem, med definisjonen før reduksjonen |
| N3 | Forstå NP-kompletthetsbevisene for disse problemene | 2–7 | Hver reduksjon har de sju stegene. VERTEX-COVER → HAM-CYCLE er vist som idé (se under) |
| N4 | Forstå at det binære ryggsekkproblemet er NP-hardt | 7 | SUBSET-SUM ≤ ryggsekk, med de sju stegene |
| N5 | Forstå at lengste-enkle-vei-problemet er NP-hardt | 7 | HAM-CYCLE ≤ LONG-PATH, med de sju stegene. Beviset er også i forelesning 13 |
| N6 | Kjenne generelle reduksjonsstrategier og kunne konstruere enkle bevis for NP-hardhet og NP-kompletthet | 1, 8 | De sju stegene brukes på alle reduksjonene, og tabellen i tema 8 samler dem |

Z1–Z10 gjelder alle forelesninger, og er nevnt i oversikten.

## Reduksjoner: retning og bevis

Alle pilene i kartet (tema 1 og 8) går fra kjent NP-komplett problem til det nye. Hver reduksjon er kontrollert mot lysarkene, CLRS og oppgavene.

| Fra (kjent) | Til (nytt) | Kontroll |
|---|---|---|
| CIRCUIT-SAT | SAT | Én variabel per signal, ett ledd per port, og utgangen krever 1 |
| SAT | 3-CNF-SAT | Hjelpevariabler per delformel. Eksemplet er lysark 30. Det er kontrollert at `(y4 ↔ ¬y5)` er riktig |
| 3-CNF-SAT | CLIQUE | Ni noder for tre ledd. Kanter mellom ulike ledd, unntatt motsatte literaler. k = 3. Eksemplet er lysark 70 |
| CLIQUE | VERTEX-COVER | Komplement, med k′ = \|V\| − k. Eksemplet er lysark 83–87 |
| VERTEX-COVER | HAM-CYCLE | Widgeten har tre måter å bli dekket på (lysark 96). Se egen merknad under |
| HAM-CYCLE | TSP | Kanter i G får kostnad 0, andre 1, og k = 0. Samme som CLRS 34.5.4 |
| 3-CNF-SAT | SUBSET-SUM | Samme formel og samme mål som CLRS figur 34.19. Tabellen er regnet for hånd |
| SUBSET-SUM | binært ryggsekkproblem | v = w = a, W = t, k = t |
| HAM-CYCLE | LONG-PATH | En kopi 1′ av node 1 med samme naboer, og mål k = n. Samme som forelesning 13 |

**VERTEX-COVER → HAM-CYCLE.** Pensum krever at beviset forstås (N3), men merknaden sier at grundig forståelse ikke er nødvendig. Forelesningen viser derfor widgeten på tre måter (via u, via begge, via v), og begrunner ja ⇔ ja med selektorene. Den fulle konstruksjonen i CLRS (12 noder og 14 kanter per kant) er ikke vist. Det er et bevisst valg, i tråd med pensumets merknad.

**Pilretning.** Kartet og tabellen i tema 8 er kontrollert mot retningen i hver reduksjon. Retningen er aldri omvendt. Eksamen 2019 nov. 17 viser hvorfor: en reduksjon til TSP sier ingenting om at et problem er NP-komplett.

**Tabellen for SUBSET-SUM** er regnet for hånd. De valgte radene (x1, ¬x2, x3 og slakkene) gir 1 1 1 4 4 4 4 i hver kolonne. Formelen er den samme som i CLRS figur 34.19, og tilordningen x1 = 1, x2 = 0, x3 = 1 tilfredsstiller den.

## Eksamenskort

| Kort | Oppgave | Tema | Merknad |
|---|---|---|---|
| `e23d-9a` | 2023 des. 9: spilleliste fra SUBSET-SUM | 7 | |
| `e23a-8` | 2023 aug. 8: HAM-CYCLE i togruten | 6 | |
| `e23a-20` | 2023 aug. 20: binærsøk med VERTEX-COVER | 5 | |
| `e23a-18` | 2023 aug. 18: input til kretsen i Cook-Levin-beviset | 2 | |
| `e24a-8` | 2024 aug. 8: lengste enkle vei | 7 | Fasit kontrollert |
| `e24a-11` | 2024 aug. 11: hva er et nodedekke | 5 | |
| `e26a-20` | 2026 aug. 20: spenntre med få løvnoder (hamiltonsti) | 6 | |
| `e16d-20` | 2016 des. 20: DOMINATING-SET via VERTEX-COVER | 5 | Oppgavenummer bekreftet ved rendering. Figur 6 er tegnet. Fasit kontrollert |
| `e25a-7` | 2025 aug. 7: euklidsk TSP der noder kan besøkes flere ganger | 6 | Fasit kontrollert |
| `e19n-17` | 2019 nov. 17: spenntre med vekt ≤ k via TSP | 6 | Oppgavenummer bekreftet ved rendering. Fasit kontrollert |

Alle kort har oppgavetekst, figur der oppgaven har figur, svaralternativer, steg-for-steg-løsning og «Slik tenker du», som ikke er tom.

**Svaralternativene er laget for kortene** der eksamensoppgaven er fritekst. Dette er merket på hvert kort.

**Ikke tatt med:**
- 2025 aug. 8 (teleportasjon): kortet `e25a-7` nevner at oppgaven finnes, og hvorfor den er utelatt.
- 2023 aug. 17 og 19 (flyt og ordsplitting): hører til andre temaer (forelesning 12 og 6).

## e26a-19 (antenner i en tunnel)

**Beholdt i forelesning 7, etter Julies avgjørelse.** Hovedmetoden er grådig algoritme med binærsøk. Den kan refereres fra terskling (M10) i forelesning 13. Fasiten er kontrollert mot løsningsforslaget (binærsøk over d, og grådig test for d, Θ(n lg m)).

## Gjenstående avvik

1. **Øving 14 finnes ikke i kildene.** Den er ikke laget, og det finnes ingen plassholder i læremiddelet.
2. **VERTEX-COVER → HAM-CYCLE** er vist som widgetens tre måter og selektorene, ikke som CLRS-konstruksjonen med 12 noder per kant. Det er godkjent av Julie, forutsatt at det samsvarer med pensumets krav.
3. **Lysark 97–103 og 113–119** (widgeten) er lest som tekst, ikke sett som bilder.
4. **Eksterne visualiseringer** (VisuAlgo, OpenDSA, Kateter) er ikke undersøkt.
5. **Den faktiske nettsiden** krever innlogging. Visuell kontroll er gjort i en midlertidig forhåndsvisning med samme `ForelesningerApp`, som er fjernet. Julie bør se den faktiske siden etter innlogging.

## Kontroller

- **Build:** `npm run build` passerer (`tsc -b` og `vite build`).
- **Lint:** `npm run lint` gir 0 feil og 4 advarsler, de samme som før (forelesning 1 og 3, `react-hooks/exhaustive-deps`).
- **Tester:** `npm test` gir 100 av 100.
- **Nettleser, forhåndsvisning:**
  - Alle ni temaene er kontrollert i lys og mørk modus, på Mac-bredde (1440 px), liggende iPad (1180 px) og telefon (375 px).
  - Alle trinn i alle steppere er gått gjennom automatisk, med overlapp, tekst utenfor figuren og vannrett overflyt. Ingen feil.
  - Kontrast for tekst, og for SVG-tekst mot fyll, er målt i lys og mørk modus. Alle er over 4,5:1.
  - Skjermbilder er sett av reduksjonskjeden, CIRCUIT-SAT-steget, widgeten på alle tre måtene, selektorsteget, logikksymbolene, SUBSET-SUM-tabellen i mørk modus og eksamenskortet for dominerende mengde.

## Erfaringer

- **Samme sju steg for hver reduksjon.** Start, instans, konstruksjon, ny instans, ja ⇔ ja, polynomisk tid og konklusjon. Retningen står i steg 1 og 7.
- **Oransje er bare NP-hard, rød er ugyldig, grønn er valgt eller gyldig.** Ingen av disse betyr noe annet i samme figur.
- **Kontrast i mørk modus.** Globale tokens som er lysere i mørk modus blir for svake på hvitt, og omvendt. Den globale oransjen (`--orange`) gav 3,1:1 på hvitt, og den brune reduksjonsfargen (`c-brown`) gav under 4,5:1 i mørk modus. Reduksjonen bruker derfor `--amber`. Tekst i figurer bruker egne farger under `.n14-root`, og nodene har faste fyllfarger.
- **Figurtekst skal være innenfor viewBox, og ikke over linjer.** Etiketter som lå over en pil eller utenfor figuren, skal finnes av kontrollen i nettleseren og flyttes.
