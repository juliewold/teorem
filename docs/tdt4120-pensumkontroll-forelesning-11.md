# Pensumkontroll: forelesning 11 (Korteste vei fra alle til alle)

**Status: godkjent av Julie 2026-11-30 med de dokumenterte avvikene nederst.**

Standarden for arbeidet står i `docs/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/visuell-standard-simulering.md`.

## Kilder

- **Pensumheftet 2026**, forelesning 11 (side 13): læringsmål K1–K3 og Z1–Z10 (side v). Pensum: kap. 23, «Innledning og 23.2».
- **Lysark `forelesn11_kort.pdf`** (109 sider): all tekst er lest, inkl. animasjonsrammene. Sidene 14, 17, 53, 62, 63, 64, 85, 97 og 106 er rendret og sett.
- **CLRS 4. utgave**: kap. 23 er lest som tekst (s. 648–661). Figur 23.4 (D(5) og Π(5)) stemmer med lysarkene. Prosedyren for utskrift står i innledningen til kap. 23.
- **Øving 11** (INGInious og `lf-11.pdf`): flervalgsoppgavene er lest mot løsningsforslaget. Kodeoppgavene er ikke med.
- **Tidligere eksamener 2016–2026** med løsningsforslag: relevante oppgaver er søkt opp, og kortene er kontrollert mot løsningsforslagene.
- **Eksamensforelesningen 2026** (`Eksamensforelesning.pdf`): bare bilder, uten tekst. Forelesning 11 er s. 418–432 (15 lysbilder). Alle er rendret og sett.

## Pensumdekning

| Mål | Innhold (original ordlyd) | Tema |
|---|---|---|
| K1 | Forstå forgjengerstrukturen for alle-til-alle-varianten av korteste-vei-problemet (Print-All-Pairs-Shortest-Path) | 4 |
| K2 | Forstå Floyd-Warshall | 1, 2, 3, 6 |
| K3 | Forstå Transitive-Closure | 5 |
| Z1–Z10 | Gjelder alle algoritmer. Input, output og pseudokode står i hver simulering og i algoritmeintroduksjonen | Alle |

**Ikke pensum, og derfor ikke undervist:**

- Matrisemultiplikasjon med min og + (SLOW-APSP og FASTER-APSP, CLRS kap. 23.1). Eksamensforelesningen nevner dem, men de er ikke pensum.
- Johnsons algoritme (CLRS kap. 23.3).
- Schulze-metoden (øving 11, oppgave 14), generell Floyd-Warshall som kode (oppgave 9), og korteste-vei-tre som oppgave (oppgave 13).

## Simuleringer og figurer

Alle steg genereres av algoritmene i `forelesning-11/lec11-algoritmer.ts`, som er testet i Node mot lysarkenes sluttverdier: D og Π for Floyd-Warshall, utskriften 1 5 4 3 2 og T* for transitiv lukning.

| Tema | Simulering | Steg | Merknad |
|---|---|---|---|
| 3 Floyd-Warshall | `SimFloyd` (lysark s. 407) | 125 | Rollene i, j og k er ringer rundt nodene. d_ij er svart, og d_ik og d_kj er grønne. Samme markering i grafen. Hopp mellom k-runder |
| 4 Forgjenger og utskrift | `SimFwPath` (lysark s. 433) | 14 | Stien bygges opp i grafen etter hvert som den er funnet. Kallstakk og utskrift |
| 5 Transitiv lukning | `SimTransClosure` (lysark s. 65) | 125 | Grafen med markeringer, og T med 0 og 1 |

Statiske figurer: graf og vektmatrise W (tema 1), sti fra 1 til 2 (tema 1), i, j og k (tema 2), negativ sykel med D(1) (tema 6).

**Felles regler for grafene:** alle bruker samme nodeplassering (`FW_LAYOUT` og `TC_LAYOUT` i `lec11-felles.tsx`), og de er tegnet uten kryssende kanter. Virtuelle veier bøyes automatisk, slik at de ikke går gjennom noder, ringer eller tall. Stiplede veier er overlegg oppå vanlige kanter, og de har aldri tall.

## Kontroller

- **Geometrisk kontroll i nettleseren**, på alle steg: tekst (vekter og node-tall) på en kant, tekst på en node, kant gjennom en node eller en ring, og tekst mot tekst. Ingen funn i de endelige figurene. Skriptet ligger ikke i repoet. Metoden er beskrevet i `docs/visuell-standard-simulering.md`, avsnitt 18.
- **Visuell kontroll i nettleseren:**
  - Floyd-Warshall: Mac 1440 × 900 i lys og mørk modus, liggende iPad 1180 × 820 i mørk modus, og 375 px.
  - Print: Mac i lys modus og liggende iPad i mørk modus.
  - Transitiv lukning: Mac i lys modus.
  - Alle åtte temasider, oversikten og Algoritmebanken: uten KaTeX-feil, uten vannrett overflow, og uten bakgrunn bak formler (mørk modus).
- **Eksamens- og øvingskort** er kontrollert mot løsningsforslagene (se under).
- **Build, lint og tester:** `npm run build` passerer. `npm run lint` gir 0 feil og 4 kjente advarsler i forelesning 1 og 3. `npm test` gir 100 av 100.

## Eksamens- og øvingskort

Kortfilen er `src/data/tdt4120-forelesninger/eksamen/lec11-kort.tsx`, registrert i `registry.ts`. De eldre kortene `e24d-18` og `e23d-12` er i `eksamen/lec11-13-eksamenskort.tsx`.

| Kort | Oppgave | Tema | Kontroll |
|---|---|---|---|
| `e23a-3` | 2023 aug. 3: hvilket problem Floyd-Warshall løser | 1 | Mot losn |
| `e16d-16` | 2016 des. 16: D(3) og Π(3) fra figur 3 | 3 | Mot losn |
| `e17a-8` | 2017 aug. 8: D(4) og Π(4) fra figur 4 | 3 | Mot losn. Oppgaven er tatt ut av sensur der det gir økt poeng |
| `e19a-3` | 2019 aug. 3: linje 7 i Floyd-Warshall | 3 | Mot losn |
| `e24d-18` | 2024 des. 18: m korteste stier | 3 | Mot losn, med merknad om m stier og tabellbruk |
| `e17d-4` | 2017 des. 4: T(4) fra figur 1 | 5 | Mot losn |
| `e24a-15` | 2024 aug. 15: transitiv lukning som teller stier | 5 | Mot losn. Flyttet fra `ekstra-eksamenskort.tsx` |
| `e19n-14` | 2019 nov. 14: π ved oppdatering | 4 | Mot losn |
| `e21a-7` | 2021 aug. 7: hvordan Π konstrueres | 4 | Mot losn |
| `e26a-3` | 2026 aug. 3: krav til Floyd-Warshall med negative kanter | 6 | Mot losn |
| `e23d-12` | 2023 des. 12: odde sykel med to matriser | 6 | Mot losn, med hint 1–3 |
| `o11-2` til `o11-12` | Øving 11, unntatt 9 og 14 (ti kort) | 7 | Mot lf-11: ett riktig svar per kort |

Svaralternativene er laget for kortene der oppgaven er fritekst eller spør om én celle. De er merket «ownOptions». Figurene i kortene er gjenskapt med samme tall og kanter som i oppgaven, men er ikke sammenlignet bilde for bilde.

## Eksamensforelesningen 2026

- **Eksempelgrafen A–D** med Π-baklengs: Π[A,D] = C, Π[A,C] = B, Π[A,B] = A gir veien A → B → C → D. Eksempelet er med i tema 4.
- **Floyd-Warshall:** eksamensforelesningen bruker en ny tabell D[k] per runde (CLRS). Vår simulering bruker én tabell (lysark), med samme svar.
- **Transitiv lukning:** eksamensforelesningen bruker T[k] per runde. Vår simulering bruker én tabell, med samme svar.
- **Ikke med:** lysbildet om Slow og Faster APSP, som ikke er pensum.

## Avvik godkjent av Julie

1. **Navnet på utskriftsprosedyren.** Lysarkene bruker både «Print-All-Pairs-Shortest-Path» og «Print-Path». Simuleringen bruker K1-navnet.
2. **Transitiv lukning** i simuleringen bruker én tabell (lysark s. 53–54). T(k)-versjonen står i teksten.
3. **Kjøretid for Bellman-Ford fra alle noder:** lysarkene skriver Θ(V²E), og øving 11 skriver O(V²E). Begge er brukt, og de er konsistente.
4. **Dijkstra med tabell, O(V³ + VE):** hentet fra lysark s. 59. Ikke kontrollert mot CLRS.
5. **Johnson og matrisemultiplikasjon** er utelatt, fordi de ikke er pensum.
6. **Eldre kort:** `e24d-18` og `e23d-12` er kontrollert mot løsningsforslagene, men ikke ordlyd for ordlyd.
7. **Eksterne visualiseringer** (VisuAlgo, Galles, Kateter, OpenDSA) er ikke undersøkt.
8. **Ikke sett med øyet:** de fleste av de 125 stegene. Den geometriske kontrollen er gjort på alle steg.

## Endringer

- `forelesning-11/`: `lec11.tsx` (åtte temaer), `lec11-algoritmer.ts` (algoritmene), `lec11-sim.tsx` (simuleringene), `lec11-figurer.tsx` og `lec11-oppgavefigurer.tsx` (figurer), `lec11-felles.tsx` (ramme, graf, matrise og kodevindu), `lec11-farger.tsx` (farger og formler).
- `eksamen/lec11-kort.tsx`: nye eksamenskort og øvingskort.
- `eksamen/lec11-13-eksamenskort.tsx`: merknader og hint for `e24d-18` og `e23d-12`.
- `eksamen/ekstra-eksamenskort.tsx`: fjernet `e24a-15`, som er flyttet.
- `registry.ts`: registrerer kortene.
- `oversikt.tsx`: forelesning 11 er i målformatet med original ordlyd.
- `forelesninger.css`: formler uten bakgrunn (`.c11-math`), og tabeller som bryter lange celler (`.c11-tab`).

## Visuell kontroll

**Gjort:**
- **Gul boks, alle steg.** Forklaringsteksten er lest for alle steg i Floyd-Warshall (126), utskrift (15) og transitiv lukning (126).
  Automatisk fargekontroll etter visuell standard, avsnitt 33, finner ingen ufargede variabler, indekser eller tall, og ingen
  markup-rester. Kontrollen er kjørt i lys og mørk modus.
- **Brikker.** Verdier er firkanter og indekser er piller. Brikkene er like i variabelpanel og gul boks, og samme tint, kant og
  tekst gjelder i lys og mørk modus.
- **Én kilde for rollefarger.** `ROLLE11` i `lec11-farger.tsx` er eneste liste over rollefarger. SVG, KaTeX, pseudokode, brikker og
  gul boks leser derfra. En gammel CSS-regel som oversatte KaTeX-farger er fjernet.
- **Palett.** i blå, j rosa, k violett, d grønn, π brungull, t lime, w skifer og negative tall rød. Hver rolle har én farge i formler,
  subskript, SVG og brikker. Automatisk kontroll i nettleseren bekrefter dette.
- **Kanter.** Markerte kanter og relevante veier har samme strek, pilspiss og plassering som vanlige kanter. Bare fargen endres.
- **Sluttsteg.** «Ferdig!» står først i gul boks. Floyd-Warshall gir D og Π med d₁₂ = 1 og π₁₂ = 3, og diagonalen er 0.
  Utskriften er 1 5 4 3 2. T* er ferdig.
- **Ja og nei.** Sann sammenligning er grønn (`#166534`), og falsk er rød (`#b91c1c`).
- **Statiske figurer.** W-figuren, i/j/k-figuren, stifiguren og den negative sykelen er sjekket i nettleseren. Ingen av dem er kuttet.
- **Den vanlige forelesningssiden** (port 5180) er sjekket i lys og mørk modus for tema 1 til 5, inkludert sluttsteg og
  steg 17 i Floyd-Warshall, steg 30 i transitiv lukning og utskrift.

**Avvik som gjenstår:**
- Kodevinduet er mørkt i begge moduser, og bruker lysere varianter av rollene. Det er et bevisst unntak for kontrast.
- Grønn «ja» (`#166534`) og grønn d (`#15803d`) ligger nær hverandre i fargen.
- Lime for t ligger nær grønn for d. De forekommer ikke i samme simulering.
- Aktive matrisecellene har stiplet kant. Det er ikke en kant, så det er ikke endret.
- Liggende iPad og telefon er ikke kontrollert, etter avtale.
- Pensumkontroll er ikke gjort på nytt, etter avtale.
