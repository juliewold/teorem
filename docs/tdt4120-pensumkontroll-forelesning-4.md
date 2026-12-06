# Pensumkontroll: forelesning 4 (Rangering i lineær tid)

**Status: godkjent av Julie 2026-12-03 med dokumenterte avvik (nederst).** Kontrollen følger `docs/tdt4120-pensumkontroll-forelesning-1.md` og `docs/tdt4120-pensumkontroll-forelesning-3.md`.

## Kilder

- **Pensumheftet 2026:** D1–D7 og Z1–Z10 (side v).
- **Lysark `forelesn04_kort.pdf`:** alle 167 sider lest som tekst. Lokal kopi i `3.semester/Algdat`.
- **CLRS 4. utgave:** lokal PDF. Kap. 8.1–8.4 (PDF-sider 227–248), kap. 9.1–9.3 (PDF-sider 249–262). Drive-kopien gir bare et utdrag til app. A, så den ble ikke brukt.
- **Øving 4 med løsningsforslag `lf-04.pdf`:** alle oppgaver. Kortene i `ov4-kort.tsx` og `lec4-kort.tsx` er kontrollert mot løsningen.
- **Eksamener 2016–2026 med løsningsforslag (lokale PDF-er):** alle oppgaver er søkt etter lecture 4-stoff. De relevante er lest, og dekningen står under.

## Pensumdekning

| Mål | Status | Hvor |
|---|---|---|
| Z1 Problemdefinisjon | Dekket | Tema 1: «Problemet» |
| Z2 Tilleggskrav | Dekket | Tema 4 (heltall i lite område), tema 5 (siffer, stabil subrutine), tema 6 (uniform i [0, 1)) |
| Z3 Steg for steg | Dekket | Simuleringer for alle algoritmene |
| Z4 Korrekthet | Dekket | Counting: stabilitet. Radix: stabilitet gjennom sifrene. Bucket: bøttene er i rekkefølge. RS og Select: én side videre. Nedre grense: beslutningstre |
| Z5 Styrker og svakheter | Dekket | Counting krever lite k, Radix krever stabil subrutine, Bucket krever uniform input, RS har Θ(n²) i verste tilfelle |
| Z6 Kjøretid forklart | Dekket | Utregning for Counting, Radix, Bucket og RS. Select er ikke utledet, fordi pensum ikke krever det |
| Z9 og Z10 | Dekket | Input og returverdi i hver kallstripe |
| D1 Sorteringsgrensen | Dekket | Beslutningstre for ⟨4, 9, 2⟩. Utdyping: n! ≥ (n/2)^(n/2) gir Ω(n lg n) uten Stirling |
| D2 Stabilitet | Dekket | Tema 1 (eksempel), tema 4 og 5 |
| D3 Counting-Sort | Dekket | Tema 4: kjøretid, stabilitet og retningen i løkken |
| D4 Radix-Sort | Dekket | Tema 5: stabil subrutine forklart gjennom sifrene. Feilvariantene fra lysarkene vises |
| D5 Bucket-Sort | Dekket | Tema 6: forventet Θ(n) utledet med E[nᵢ] = 1 og E[nᵢ²] = 2 − 1/n (CLRS 8.4, likning 8.3) |
| D6 Randomized-Select | Dekket | Tema 2: intuisjon (midterste halvdel gir høyst ¾) og forventningsanalyse ved substitusjon |
| D7 Select | Dekket, statisk | Tema 3: grupper på fem, median av medianer, og de k minste (Select på det k-te, deretter Partition-Around). Ingen simulering, som i lysarkene |

## Eksamen og øving

| Oppgave | Dekning |
|---|---|
| 2016 des. 8, forventet kjøretid til hvert kall til Insertion-Sort i bøttene | Kort `e16d-8` (tema 6) |
| 2017 des. 1c, RS i verste tilfelle | Dekket i tema 2 |
| 2017 des. 1d, rekkefølge i Radix-Sort | Dekket i tema 5 |
| 2019 aug. 6 %4, stabilitet og løkkeretning i Counting-Sort | Dekket av `o4-10` (samme svar) og `e24a-3` |
| 2020 aug. 1, de k største tallene | Kort `e20a-1` (tema 3) |
| 2021 des. 1, definisjon av stabil sortering | Dekket av `o4-2` (samme spørsmål) |
| 2022 des. 15, Lurviks Randomized-Select | Kort `e22d-15` |
| 2023 aug. 5 %5, krav til input til Counting-Sort | Dekket i tema 4 |
| 2023 des. 5c, k i Counting-Sort | Dekket i tema 4 |
| 2023 des. 8, RS som finner de k minste | Kort `e23d-8` |
| 2024 aug. 3, løkke fra n ned til 1 | Kort `e24a-3` (tema 4) |
| 2024 des. 2, antagelser til Bucket-Sort | Kort `e24d-2` |
| 2024 des. 10, nedre grense | Kort `e24d-10` |
| 2025 des. 3, Counting-Sort mot Merge-Sort | Kort `e25d-3` |
| 2026 aug. 7, Radix-Sort etter andre runde | Kort `e26a-7` |
| 2020 nov. 4 og 2024 aug. 20 | Hører til andre forelesninger (trær og splitt og hersk) |

**Duplikatsjekk.** Fem eksamensoppgaver manglet kort. Tre er lagt til. To ble ikke lagt til, fordi spørsmålene allerede finnes: 2019 aug. 6 %4 er dekket av `o4-10`, og 2021 des. 1 er dekket av `o4-2`. Eksamensbanken har ingen kort med de samme ID-ene.

Øving 4: alle kort stemmer med `lf-04`. Oppgave 11, 17 og 19 (Python) og 21–23 (datastrukturer og CLRS uten løsning) er utelatt, med begrunnelse i kortfilen.

## Simuleringer

- **Randomized-Select** (`RS(A, 1, 5, 4)`): sporet for hånd. Pivotene 2, 4 og 3 gir rang 4 → 2 → 2, og svaret er 4. Verste tilfelle (`[1..5]`, i = 5) gir fem kall og svaret 5.
- **Counting-Sort:** utdata ⟨0, 0′, 1, 2, 2′, 3⟩, og tellingene stemmer.
- **Radix-Sort:** riktig ⟨329, 451, 457, 839⟩. Feil retning ⟨451, 457, 329, 839⟩. Ustabil subrutine ⟨329, 457, 451, 839⟩. Alle regnet for hånd.
- **Bucket-Sort:** utdata stemmer. Verste tilfelle (alle tall i én bøtte) stemmer.
- **Beslutningstreet for ⟨4, 9, 2⟩:** alle seks løv er konsistente med sammenligningene.

## Endringer i denne godkjenningsrunden

- **Tema 1:** problemdefinisjon (Z1). Utdyping av Ω(n lg n) uten Stirling. Stabil/ustabil-eksempelet har fått mørk bakgrunn og tekstfarger som matcher figuren.
- **Tema 2:** intuisjon og riktig forventningsanalyse. Den forenklede T(n) = T(n/2) + n er merket som idealisering. Verste tilfelle-advarselen viste rå `$`, og er rettet.
- **Tema 3:** de k minste er forklart. Figurteksten er rettet der i er lik pivotens rang. Kort `e20a-1` er lagt til.
- **Tema 4:** forover-løkke gir ustabil sortering. Kort `e24a-3` er lagt til.
- **Tema 5:** stabilitet forklart gjennom sifrene (Z4).
- **Tema 6:** korrekthet (bøttene er i rekkefølge), utledning av forventet Θ(n), og kort `e16d-8`.
- **Tema 8:** overskriftene for Beste, Gjennomsnittlig og Verste bruker variablene.
- **Kontrast i mørk modus:** målt med skript for temaene 1–8. Brikkefargene for grønn og oransje er mørkere. Variabelnavnene i variabelpanelet og linjenummeret i kodevinduet er rettet.
- **Delte filer:** `forelesninger.css` har fått `--on-accent`, slik at aktive temaknapper har mørk tekst i mørk modus. Lysmodus-tokenene `--v-r`, `--v-d`, `--v-A` og `--teal` er mørkere, for at teksten skal nå 4,5:1. Fargetonene er beholdt.

## Endringer 2026-12-06 (pedagogisk omstrukturering)

- Hvert tema starter med et læringsmål-merke: «Må kunne» (D1–D6) eller «Kjenn til» (D7). Deretter kommer en oversikt med tre punkter, figur eller simulering, en egenskapstabell (kjøretid og stabilitet), og så utregninger og eksamen. Turkise bokser er fjernet, og begreper defineres før de brukes.
- «Hva» og «Hvorfor» er slått sammen til én «Idé»-linje. Stabil sortering er definert én gang, i tema 1.
- Utregninger og bevis for Ω(n lg n), Randomized-Select, Select, Bucket-Sort og Counting/Radix ligger i sammenleggbare bokser. Kjøretiden står synlig i hvert tema.
- Overskriftene i simuleringene har færre linjer, siden forklaringen står i temaet.
- Beslutningstreet forklarer hva ja/nei gjør, og hva løvene viser.
- Select er lagt til i sammendragstabellen i tema 8 (verste tilfelle O(n)). Pseudokoden for Select ligger i en sammenleggbar boks i tema 3.
- Kontroll: forelesningen er gjennomgått i nettleseren i lys og mørk modus, og i 375 px bredde uten sideutflyt. Innholdet er kontrollert mot læringsmålene og lysarkene for sorteringsgrensen, Select og de tre sorteringsalgoritmene. CLRS er ikke lest på nytt i denne runden, og utregningene er ikke kontrollert side for side.

## Dokumenterte avvik

1. **Select er en statisk figur**, uten steg-for-steg-simulering. Lysarkene har heller ingen simulering av Select (lysark s. 111).
2. **Lysmodus i andre forelesninger:** etter token-endringen er det fortsatt kontrastavvik i forelesning 7 (grått `--muted` på teal-bakgrunn, og grønn `#16a34a` i Best/Gjennomsnittlig) og forelesning 10 (olivengrønn `w`, gull `π`). Disse fargene er ikke delte tokens, og er ikke rettet her.
3. **Lysmodus i forelesning 4:** rettet. Tabellen i tema 8 bruker nå vanlig tekst i overskriftene, i stedet for `--green` (4,43:1 på lys bakgrunn).
4. **Mobil (375 px) er ikke kontrollert** i denne godkjenningsrunden.
5. **Berkeley-demoen** for Radix-Sort krever CalNet-innlogging, og er ikke åpnet.
6. **Lysarkets sider 92–167** er lest som tekst, uten visuell kontroll av hver side.
