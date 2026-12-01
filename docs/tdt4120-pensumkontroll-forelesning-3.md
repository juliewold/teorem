# Pensumkontroll: forelesning 3 (Splitt og hersk)

Status 2026-12-01: godkjent av Julie med de dokumenterte avvikene nedenfor. Kontrollen supplerer `docs/tdt4120-kvalitetssikring.md`.

**Kilder**

- Pensumheftet 2026 (Google Disk): innledningen til del II, kap. 2.3, kap. 4 (innledning og 4.3–4.5), kap. 7, appendiks C (iterasjon), appendiks D (binærsøk) og læringsmål C1–C7.
- Lysark 1–95 (`forelesn03_kort.pdf`, Google Disk). Lysark 96–243 er **ikke tilgjengelig** (se avvik).
- Øving 3 (INGInious-sandkassen) og løsningsforslaget `lf-03.pdf`, begge lest i sin helhet.
- Eksamensoppgaver og løsningsforslag 2022–2026 der de er tilgjengelige (se kapittel 3). Eksamen 2017 er ikke tilgjengelig som tekst.
- CLRS 4. utgave som referanse for begreper og figurer.

**Statusbegreper.** *Dekket*: undervist og kontrollert. *Delvis*: noe mangler, og avviket står i kapittel 5.

---

## 1. Læringsmål

| Mål | Innhold | Status | Hvor i forelesning 3 |
|---|---|---|---|
| C1 | Rekursiv dekomponering og induksjon over delinstanser | Dekket | Tema 1, tema 2 (substitusjon) |
| C2 | Splitt og hersk | Dekket | Tema 1 (DCSkjema) |
| C3 | Bisect og Bisect′ | Dekket for Bisect. Bisect′ følger appendiks D | Tema 3 |
| C4 | Merge-Sort | Dekket | Tema 4, med vaktposter og korrekthet |
| C5 | Quicksort og Randomized-Quicksort | **Delvis.** Quicksort dekket. Forventet kjøretid for Randomized-Quicksort er vist som intuisjon, ikke utledning | Tema 5 |
| C6 | Rekurrenser: substitusjon, rekursjonstrær, masterteorem | Dekket | Tema 2 og 6 |
| C7 | Iterasjonsmetoden | Dekket | Tema 2, avsnitt 10 (teleskopsum, multiplikativ, Bisect, kvadratrot-høyde) |
| A7 | Induksjon | Dekket | Tema 2 |
| Z1–Z10 | Gjelder alle algoritmer | **Ikke kontrollert** i denne runden | Se avvik |

**Forkunnskaper (Y-mål).** Gulv og tak (Y2) og rekkesummer (Y8) er forklart der de brukes. Logaritmer med ulike grunntall (Y6) er bare kort forklart: `log_b n = lg n / lg b`, og `lg b` er konstant.

## 2. Tema i forelesningen

Temaene følger foreleserens rekkefølge: hva splitt og hersk er, rekurrenser, binærsøk, Merge-Sort, Quicksort og masterteoremet. Tema 2 og 6 er skrevet på nytt. Hver gjennomregnet utregning har oppgave, hva som skal finnes, steg for steg med mellomregninger, markert endelig svar og en forklaring på hvorfor vi er ferdige.

## 3. Eksamenskort og øving

**Eksamenskort (`eksamen/lec3-eksamenskort.tsx`, `eksamen/rekurrenser-til-forelesning-3.tsx`).**

- Kortene er knyttet til tema 2, 5 og 6. Oppgavetekst og svar er kontrollert mot løsningsforslag for 2022 des., 2023 des., 2024 des., 2025 des. og 2026 aug. der de er tilgjengelige.
- Svarene i kortene er rendret som KaTeX. Verifisert i nettleseren på tema 2–7 (ingen `.katex-error`).
- **2017 des., oppg. 2 (`e17d-c`, `T(n) = T(n/3) + lg n`, svar Θ(lg² n)):** regnet gjennom på nytt med masterteoremet, tilfelle 2 med `k = 1` og `c = 0`. Svaret stemmer. **Originaloppgaven er ikke sjekket** (avvik 2).
- `e24a-14` (multiplikativ rekurrens, `T(n) = T(n−1)·2^{2^n}`): tekst, alternativer, tabell og svar er gjort om til KaTeX. Konkrete verdier for n = 0, 1, 2, 3 vises før formelen.

**Øving 3 (`eksamen/ov3-kort.tsx`, `eksamen/lec3-eksamenskort.tsx`).**

| Oppgave | Status |
|---|---|
| 1 | Refleksjon, ingen kort |
| 2–8, 10, 12–19 | Kontrollert mot `lf-03.pdf` |
| 20 `T(n) = 4T(⌊√n⌋) + n³`, høyde Θ(lg lg n) | **Undervist** i tema 2 (kvadratrot-eksempel med tallsjekk). Løst med iterasjon, ikke variabelskifte (ikke pensum) |
| 21 `T(n) ⩾ 7T(n/4) + Θ(n lg n)` | **Undervist** i tema 6, avsnitt 8 (ulikheter). Svar Ω(n^{log₄ 7}) og Ω(n lg n) |
| 22 `T(n) ⩽ 3T(n/4) + Θ(n lg n)` og `T(n) ⩾ 2T(n/3) + O(n)` | **Undervist** i tema 6, avsnitt 8. Svar O(n lg n) og Ω(n^{log₃ 2}). Den nedre grensen bruker at kjøretid ikke er negativ |
| 9, 11 | Ikke tatt med: Python-kode |
| 23, 24 | Ikke tatt med: ingen løsningsforslag, og oppgave 24 er ekstraoppgaver |

Kortet for oppgave 20 har en kommentar i kildefilen som sa at det var utelatt. Kommentaren er rettet.

## 4. Figurer og simuleringer

| Figur | Kontrollert | Status |
|---|---|---|
| Binærsøk | Steg 1–3 i nettleser, Mac 1440×900 og iPad 1180×820 | Dekket. Steg 4 og videre ikke gjennomgått |
| Merge-Sort | Layout Mac og iPad, steg 1, pseudokode og gul boks | Dekket for layout. Steg-for-steg-kontroll ikke fullført |
| Quicksort | Layout Mac og iPad, steg 1 | Dekket for layout. Steg-for-steg-kontroll ikke fullført |
| Randomized-Quicksort | Layout Mac 1440 og iPad 1180, mørk modus, knapper på én rad | Dekket for layout og mørk modus. Steg-for-steg-kontroll ikke fullført |
| Rekursjonstrær (`RekTreeFig`) | Størrelse per nivå er `n − i` for Quicksort, `n/b^i` for halvering | Dekket |
| Masterteoremets tre tilfeller (`MtCasesFig`) | Vannskille og kostnad per nivå | Dekket |

Mørk modus er kontrollert for Randomized-Quicksort og for tema 2 og 6. Ikke for alle simuleringer.

## 5. Avvik og gjenstående arbeid

Dette er det som ikke er gjort, og det Julie må vite før hun bruker forelesningen til eksamen.

1. **Lysark 96–243 er ikke lest.** Drive har bare lysark 1–95. Lysarkene for masterteoremet (s. 204–243) er derfor ikke sjekket mot læremiddelet. Tema 6 bygger på pensumheftet, lysark 1–95 og løsningsforslagene.
2. **Eksamen 2017 (`e17d-c`) er ikke sjekket mot originaloppgaven.**
3. **Z1–Z10** er ikke kontrollert i denne runden.
4. **C5, Randomized-Quicksort:** forventet kjøretid vises som intuisjon med gode og dårlige splitt. Utledningen med indikatorvariabler (CLRS 7.4.2) er ikke med.
5. **Simuleringer:** steg-for-steg-kontroll av overlapp og fargekoder er ikke gjort for alle steg i Merge-Sort, Quicksort og Randomized-Quicksort.
6. **Mørk modus** er ikke kontrollert for alle simuleringer.
7. **Delt fil:** `forelesning-01/lec1-mac-kode.tsx` har fått en valgfri `lineH`-prop i `MacKode` med standardverdi 1,6. Oppførselen i forelesning 1 er uendret. Dette er den eneste endringen utenfor forelesning 3, og den ligger i en egen commit slik at den kan reverteres.
8. **Gjentakelse:** Merge-Sort-rekurrensen vises i tema 2, 4 og 6 med ulik dybde. Det er bevisst, men det er ikke samlet i én gjennomgang.
9. **Linjeskift og repetisjon** er ikke gjennomgått systematisk for hele forelesningen.
10. **Eksamen 2026 hint:** oppgaven oppgir `log₂ 3 ≈ 1,5496`. Riktig verdi er ≈ 1,585. Det er merket i tema 6.

## 6. Endringer i denne versjonen

- **Tema 1:** lagt til «hva problemet er», «hvorfor metoden» og «hvordan vet jeg at jeg er ferdig».
- **Tema 2:** rekurrenser skrevet på nytt. Konkret verdi, eksakt formel og asymptotisk svar skilles. Fire metoder med tabell. Rekursjonstrær for konkrete `n`. Iterasjon med teleskopsum, multiplikativ rekurrens og kvadratrot-høyde. Substitusjon med konstant `c` og feilslutningen fra lysark 74–83. Ulike delproblemstørrelser.
- **Tema 4:** vaktpost-setningen er gjort tydeligere.
- **Tema 5:** regelboks for like elementer.
- **Tema 6:** masterteoremets begrensninger, harmonisk sum for `n/lg n`, ligningssett, og ulikheter med Ω og O (øving 21 og 22).
- **Simuleringer:** Merge-Sort og Quicksort har kompakt layout på Mac og iPad. Quicksort-treet viser `n − i`.
- **Tabeller:** nye rekurrenstabeller bryter cellene over linjer (`rek3`-klassen i `forelesninger.css`).
- **LaTeX:** alle formler i forelesning 3 er KaTeX. Escaping er rettet i både JSX-attributter (enkel backslash) og JavaScript-strenger (dobbel backslash).

## 7. Kontroller (2026-12-01)

- `npx tsc -b`: 0 feil.
- `npx eslint` på forelesningsmappene: 0 feil. Advarsler er eldre og ligger i filer utenfor denne endringen.
- `npm test`: 113 av 113.
- `npx vite build`: bygger.
- Nettleser, lokal side på `http://localhost:5180/studienotater/`: ingen konsollfeil på tema 2–7. Skript kontrollerer at alle formler rendres uten `.katex-error` og uten rå LaTeX-tekst utenfor KaTeX.
