# Pensumkontroll: forelesning 2a (Datastrukturer, støttestoff)

**Status: godkjent av Julie 2026-11-30 med dokumenterte avvik.** Lokalt committet i små commits, ikke pushet. Forelesning 2b er ikke startet.

Standarden står i `docs/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/visuell-standard-simulering.md`.

## Struktur

1. Oversikt med læringsmål B1–B5 (originalordlyd, B3 med prioritet)
2. Tabeller og matriser
3. Stakk og kø
4. Lenkede lister
5. Hashtabeller
6. Dynamiske tabeller og amortisert analyse
7. Øving 2a (øvingsoppgaver)
8. Eksamensrepetisjon, med sammenligning av datastrukturer

## Kilder

- **Pensumheftet 2026, side 12.** B1–B5 er læringsmål. Støttelitteraturen er CLRS innledning til del III, kap. 10 (innledning, 10.1 og 10.2), kap. 11 (til 11.3.1) og kap. 16 (innledning, 16.1 og s. 460–463). Heftet sier at stoffet ikke testes direkte, utover det som dekkes av andre temaer. B1–B5 er likevel undervist.
- **Lysark `forelesn02a_kort.pdf`** (201 sider). Teksten er hentet med PDFKit. Sidene 94 (LIST-PREPEND), 102 (LIST-INSERT) og 188 (TABLE-INSERT) er rendret og sett som bilder. Pseudokoden i simuleringene er riktig. `if` og `NIL` forsvant bare i tekstuttrekket. Resten av lysarkene er kontrollert som tekst, ikke som bilder.
- **Øving 2a.** INGInious-oppgavene (sandkasse) og løsningsforslaget `2a.pdf`. Oppgave 2–8 i løsningsforslaget er lest. Oppgave 5 og 6 (matriser) er brukt i nye øvingskort.
- **Tidligere eksamener.** Alle 40 PDF-ene er tekstutrukket og søkt etter stakk, kø, hash, lenkede lister, dynamisk tabell og matrise. Kortene er kontrollert mot løsningsforslagene som er lest (se tabellen under).
- **Ikke kontrollert i denne runden:** CLRS 4. utgave (sidene 460–463, 10.1, 11.1–11.3 og 17.4), VisuAlgo, OpenDSA og Kateter. Det skal gjøres før godkjenning.

## Dekning av B1–B5

| Mål | Original ordlyd (pensumheftet 2026) | Tema | Undervist slik |
|---|---|---|---|
| B1 | Forstå hvordan tabeller (arrays), matriser, stakker og køer fungerer | 1, 2 | Adresseformel, radvis og kolonnevis lagring. PUSH/POP og ENQUEUE/DEQUEUE steg for steg, med sirkulær tabell |
| B2 | Forstå hvordan lenkede lister fungerer | 3 | LIST-PREPEND og LIST-INSERT (innsetting). LIST-SEARCH og LIST-DELETE (søk og sletting) |
| ! B3 | Forstå hvordan hashtabeller fungerer | 4 | Hashfunksjon, indeks, kollisjon, kjeding, divisjonsmetoden |
| B4 | Vite at man for statiske datasett kan ha worst-case O(1) for søk (såkalt perfekt hashing) | 4 | Forklart med tekst. Ingen pseudokode, fordi lysarkene og pensum har ingen |
| B5 | Forstå hvordan tabelldobling (array doubling) fungerer | 5 | TABLE-INSERT steg for steg med kostnad per innsetting, deretter summene. Verstefall, amortisert og gjennomsnitt skilles i en tabell |

## Ikke med, og hvorfor

- **Multiplikasjonsmetoden** for hashing (`h(k) = ⌊m(kA mod 1)⌋`), **rolling hash** for strenger og **kryptografisk hashing** står i lysarkene. Det er CLRS 11.3.2 og senere, utenfor støttelitteraturen som slutter på 11.3.1. Eksamen 2019 aug. oppg. 1 spør om multiplikasjonsmetoden, og den er derfor ikke tatt med.
- **Åpen adressering og universal hashing** (CLRS 11.4 og 11.3.3) er utenfor støttelitteraturen.
- **Øving 2a, oppgave 19 og 20** krever Python-kode. **Oppgave 22** er frempek. **Oppgave 3 og 4** har flere riktige svar, og kortformatet tar bare ett. Oppgave 15 har svaralternativet «Begge alternativene», som er tvetydig. Ingen av disse er med.
- **Eksamen 2024 des. oppg. 5** (stakk med makshaug) hører til forelesning 5 om heap. Den er ikke lagt til her.

## Avvik og gjenstående punkter

1. **Tabelldobling (B5) står i lysarkene, men ikke i støttelitteraturen.** Heftet sier kap. 16, som bare dekker aggregert analyse. Løsningsforslaget for 2016 des. oppg. 7 henviser til CLRS 17.4. Stoffet er tatt med, og avviket er dokumentert.
2. **Perfekt hashing (B4) er i CLRS 11.5,** utenfor «til og med 11.3.1». Målet er likevel pensum, og det er undervist i tekst.
3. **Kø uten full-sjekk.** Lysarkets kø har ingen full-sjekk, og `head = tail` kan bety både tom og full. Simuleringen viser ikke full kø. Teksten under køen sier det.
4. **Eksamenskort `e24d-3`.** Oppgaveteksten står som `2k`, men løsningsforslaget bruker `2^k` (log₂ m-argumentet). Kortet bruker `2^k`, og det står en merknad på kortet.
5. **Hashsimuleringen bruker et eget eksempel** (m = 5, h(k) = k mod 5). Det er ikke hentet fra lysarkene.
6. **Øvingskortene** lenker til Drive-filer fra tidligere arbeid. Lenkene er ikke kontrollert i denne runden.
7. **Eksamenskort ikke kontrollert mot løsningsforslag i denne runden:** `e24a-5`, `e24a-6` og `e25a-1`. De er fra tidligere arbeid.
8. **Visuelle kontroller som ikke er gjort:** overlappskriptet per steg, og visuell gjennomgang av alle steg i alle simuleringer i mørk modus.

## Eksamenskort og øvingskort

| Kort | Oppgave | Tema | Status |
|---|---|---|---|
| `e16d-4` | 2016 des. oppg. 4: Pop og Push på en tabell | 2 | Nytt. Fasit fra løsningsforslaget |
| `e18d-11` | 2018 des. oppg. 11: head og tail i en full kø | 2 | Nytt. Fasit fra løsningsforslaget. Figurene er ikke gjengitt, og eksempeltabellen er laget for kortet |
| `e23d-1b` | 2023 des. oppg. 1b: fordelen med en tabell | 1 | Kontrollert mot løsningsforslaget |
| `e22d-2` | 2022 des. oppg. 2: hvordan ser køen ut | 2 | Kontrollert mot løsningsforslaget |
| `e24a-1` | 2024 aug. oppg. 1: sensurert linje i Enqueue | 2 | Kontrollert mot løsningsforslaget |
| `e25a-1` | 2025 aug. oppg. 1: lenkede lister mot tabeller | 3 | Ikke kontrollert i denne runden |
| `e24d-3` | 2024 des. oppg. 3: dårlig hashfunksjon | 4 | Kontrollert. Merknad om `2k` og `2^k` |
| `e24a-5` | 2024 aug. oppg. 5: kollisjon | 4 | Ikke kontrollert i denne runden |
| `e22d-4` | 2022 des. oppg. 4: hva kjeding brukes til | 4 | Kontrollert mot løsningsforslaget |
| `e24a-6` | 2024 aug. oppg. 6: amortisert Table-Insert | 5 | Ikke kontrollert i denne runden |
| `o2a-5`, `o2a-6` | Øving 2a oppg. 5 og 6: radvis og kolonnevis lagring | 6 | Nye. Fra løsningsforslaget |
| `o2a-7`, `o2a-9`, `o2a-13`, `o2a-14`, `o2a-16`, `o2a-21` | Øving 2a | 6 | Flyttet til tema 6. Svarene er kontrollert mot løsningsforslaget der det er lest |

Temanumrene på øvingskortene er satt til tema 6. Før lå de i temaene 2–7, og det var feil.

## Endringer i denne runden

- **Oversikt:** B1–B5 i originalordlyd, B3 med prioritet, og lenker til temaene.
- **Temaer:** hver side starter med hva, hvorfor, input og output. Hver side har en eksamenstrikset-linje. Kjøretider har en synlig setning, og utregninger står under.
- **Simuleringer:** listen er delt i to. Innsetting med LIST-PREPEND og LIST-INSERT, og søk og sletting med LIST-SEARCH og LIST-DELETE. Hode-merket står nå over riktig node. Eldre rader er dempet. Kodepanelet scroller ikke internt. Tabelldoblingen viser kostnaden per innsetting.
- **Repetisjon:** sammenligningstabell for datastrukturer med forutsetninger.
- **Algoritmebanken:** lenkede lister er to oppføringer.
- **Mørk modus:** den aktive kodelinjen har lys tekst. Det gjelder bare forelesning 2a (`.lec2a-code` i `forelesninger.css`). Den gule forklaringsboksen har mørk tekst.
- **Smal skjerm:** tabeller er i egne containere med vannrett rulling. En lang formel er flyttet til egen linje.

## Kontroller

- **Build:** `npm run build` passerer.
- **Lint:** 0 feil. 4 advarsler, de samme som før (forelesning 1 og 3, `react-hooks/exhaustive-deps`).
- **Tester:** `npm test` gir 100 av 100.
- **Simuleringer i Node:** innsetting, søk og sletting, stakk, kø, hash og tabelldobling er kjørt, og tilstandene er sjekket mot hånd-regning. Tabelldoblingen gir 15 kopieringer og kostnad 24 for de 9 innsettingene, som i kortet.
- **Nettleser** (lokal server, ingen innlogging):
  - Mac 1440 × 900: temaene 2, 3, 4 og 5 er sjekket visuelt på siste steg.
  - Liggende iPad 1180 × 820: tema 3.
  - Telefon 375 px: alle temaene 1–7 er sjekket for vannrett overflyt. Ingen etter rettelsene.
  - Lys og mørk modus: tema 3. Den gule boksen og den aktive kodelinjen er lesbare i mørk modus.
  - Konsollen er ren.
