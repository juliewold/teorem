# TDT4120: faglig kvalitetssikring, én forelesning om gangen

Dette dokumentet er arbeidsinstruksen for å kvalitetssikre en forelesning i `src/data/tdt4120-forelesninger/`.
Det skal leses av fremtidige Claude Code-chatter før de endrer innholdet. Den synlige siden skal ikke ha
pensumsjekklister. Dekning, status og åpne punkter står her.

## Kilder, i prioritert rekkefølge

1. **Pensumheftet** (`pensumhefte.pdf` i Drive-mappen «01 Forelesninger» og «00 Pensum og eksamensinfo»).
   Gir læringsmålene: A1–A8 for hver forelesning, Z1–Z10 for alle algoritmer, datastrukturer og problemer.
2. **Forelesningsslidene** (`forelesnNN_kort.pdf`). Hovedgrunnlaget for innholdet og pseudokoden.
3. **Øvingen** (`Øving N` i «03 Ovinger og innleveringer»), og løsningsforslaget `lf-NN.pdf` i mappen «LF».
4. **Eksamener og løsningsforslag** i «04 Tidligere eksamener og fasit», filene `YYYY.mmm.tdt4120.losn.no.pdf`.
5. **Læreboka** (CLRS) for kapitler og pseudokode der slidene mangler den.

Tekstuttrekk fra PDF-er mister eksponenter og indekser (for eksempel står `n²` som `n`). Sjekk alle formler mot
en bilde av siden. Lag bilder med `scripts/tdt4120/pdfdump.swift` (se nedenfor), og les dem med `Read`.

### Hente og lese kilder

- Last ned med Drive-verktøyet (`download_file_content`). Filen havner i chat-mappen som `.pdf`.
- Kompiler og kjør verktøyet én gang: `swiftc -O scripts/tdt4120/pdfdump.swift -o /tmp/pdfdump` (bruk scratchpad, ikke repoet).
- `pdfdump <pdf> <utmappe> [bredde]` skriver `all.txt`, `pNNN.txt` og `pNNN.png` per side.

## Dekningsregler

- Alle læringsmål for forelesningen skal dekkes. Ikke fjern mål fordi de sjelden er på eksamen.
- Ikke ta med stoff utenfor pensum. Forkunnskapene (Y1–Y12) antas kjent, og bare de nødvendige er forklart.
- Forenkle forklaringene, ikke pensumet. Bruk korte setninger og konkrete eksempler.

## Pseudokode og simuleringer

- Pseudokoden skal være identisk med slidene: samme navn, linjenummer, indeksering og betingelser.
  Hvis slidene mangler pseudokode, bruk læreboka eller løsningsforslaget og si det i koden.
- Variabelfarger: `i` blå, `j` oransje, `key` lilla, `A` turkis, flytting rosa, ferdig grønn. Samme overalt.
- Den aktive pseudokodelinjen markeres i simuleringen. Simuleringen skal ikke ha unødvendig mange klikk.

## Eksamen og øving

- Kort i `eksamen/` har `lecture: N`. Kontroller hvert kort mot løsningsforslaget (`losn.no.pdf` eller `lf-NN.pdf`).
- Oppgaveteksten skal være fullstendig, med figurer. Løsningen skal vise alle steg.
- Rekurrenskortene e23d-3a, e24a-14 og e25d-14 ligger i `eksamen/rekurrenser-til-forelesning-3.tsx` (`REKURRENS_KORT_FOR_F3`).
  De er ikke i eksamensbanken før de flyttes til forelesning 3, og de må ikke slettes.
- Kodeoppgaver i øvinger (for eksempel Python-implementasjoner) legges bare inn hvis de lærer noe pensum og eksamen krever.
  Bevisoppgaver og oppgaver som bare trener kjente metoder, legges inn som tekst i øvingstemaet.

## Kodeplassering

- Forelesningen: `forelesning-NN/lecN*.tsx`. Temaene er `TemaN`-funksjoner, og `LECTURE1_THEMES` er listen.
- Filene har fortsatt `// @ts-nocheck`. Fjern det når en fil typesettes.
- Ikke endre navigasjon eller design. Ikke legg til nye avhengigheter.

## Fast struktur for alle forelesninger (1–14)

Hver forelesning har disse sidene, i denne rekkefølgen:

1. **Oversikt** (`oversikt.tsx`, `LEC_OVERVIEW`): hva forelesningen handler om, og begrepene.
2. **Temasider**: korte forklaringer, figurer, simuleringer og pseudokode. Hvert tema har eksamensoppgaver under (`ExamSection`).
3. **Øving**: egen side med øvingsoppgavene som kort og løsningsforslag. Øvingen står ikke i stedet for repetisjonen.
4. **Eksamensrepetisjon**: siste side. Den samler begreper, formler, kjøretider, huskeregler og vanlige feil.
   Den gjentar bevisst innhold fra temaene, for å kunne repetere hele forelesningen raskt før eksamen.

Ikke fjern eksisterende sider eller funksjonalitet uten å avklare det med Julie. Å forenkle innhold betyr ikke å fjerne sider.

## Fremdrift

- **2026-11-27:** Forelesning 1 er kvalitetssikret (commits `e59d46b`, `d7405ea`, `7b2c423`).
- **2026-11-28:** Eksamensrepetisjonen er gjenopprettet som siste side i forelesning 1, med begreper, formler, kjøretider, huskeregler
  og vanlige feil. Øving 1 er en egen side før den. Rekurrenskortene er flyttet til `eksamen/rekurrenser-til-forelesning-3.tsx`,
  som skal inn i forelesning 3 når den gjennomgås. Øving 1 spørsmål 8 og 11 (kodeoppgaver) er ikke lagt inn: de lærer ikke pensum
  som eksamen krever. Spørsmål 10 (Dual-Sort-beviset) er med i øvingssiden.

- **2026-11-28 (forelesning 2):** Layout for hele læremiddelet er rettet i felles stiler og komponenter (bredde følger innholdsområdet, kort og figurer
  står under hverandre på smale skjermer, ingen skjult overflow). Forelesning 2a og 2b er gjennomgått mot pensum, lysark, øvinger og
  løsningsforslag. Rettelser: stakk- og kø-pseudokode, LIST-PREPEND, kjedet hashing og TABLE-INSERT er gjort lik lysarkene.
  Multiplikasjonsmetoden og strenghashing er tatt ut, fordi de er utenfor pensum (11.3.1). Eksamenskortet e24d-3 var feil (`2k` skulle være `2^k`).
  Øving 2a og 2b har egne sider.

## Kvalitetskrav for alle forelesninger

Disse kravene skal være oppfylt før en forelesning godkjennes:

1. **Læringsmål:** Alle relevante læringsmål for forelesningen (A, B, C, M og Z i pensumheftet 2026) er dekket. Dekningen står i en tabell i dokumentet, ikke i læremiddelet.
2. **Pensum:** Ingen teori utenfor pensum. Støttestoff er merket som støttestoff. Forkunnskaper (Y-målene) antas kjent.
3. **Pseudokode:** Hver pseudokode er kontrollert linje for linje mot originalsidene. Navn, variabler, linjenumre, indeksering, innrykk, betingelser, symboler og operasjoner er identiske. Hvis slidene mangler pseudokoden, brukes den offisielle pensumversjonen, og det står i kommentaren i koden.
4. **Simuleringer:** Hvert steg følger pseudokoden. Riktig linje er markert. Variabelverdier og farger er riktige, og alle nødvendige operasjoner vises. Simuleringene skal være enkle å forstå.
5. **Figurer og tabeller:** Faglig innhold som bare finnes i figurer, illustrasjoner, tabeller og pseudokoder, er gjennomgått visuelt.
6. **Eksamen og øving:** Hvert kort er kontrollert mot løsningsforslaget. Kodeoppgaver legges bare inn hvis de lærer noe pensum og eksamen krever.
7. **Forklaringer:** Så enkle, korte og visuelle som mulig. Pedagogiske eksempler beholdes, også når de ikke står i slidene.
8. **Struktur:** Oversikt, temasider, egen øvingsside og egen eksamensrepetisjon. Repetisjonen er alltid den siste siden.

## Slik kontrolleres pseudokode og simuleringer

- **Sidene:** Finn sidene med pseudokode i tekstuttrekket (`all.txt`). Les den siste sidebildet for hver prosedyre, fordi den viser hele pseudokoden. Sjekk alle linjer på bildet, ikke i teksten.
- **Koden:** Sammenlign med kodearrayene (`*_CODE`) i `shared/felles-simuleringer-clrs.tsx`, og med `PseudoBlock` i temasidene.
- **Simuleringen:** Gå gjennom alle steg. For hvert steg: bannertekst, aktiv kodelinje og tellere skal stemme med prosedyren. Ett steg med `cond` viser en ja/nei-boks i stedet for banner. Dette er forventet.
- **Kjente forskjeller:** Stakkens `if S.top == S.size`-steg vises som en ja/nei-boks.

Sjekket i forelesning 2a og 2b: STACK-EMPTY, PUSH, POP, ENQUEUE, DEQUEUE, LIST-SEARCH, LIST-PREPEND, LIST-INSERT, LIST-DELETE,
CHAINED-HASH-SEARCH/INSERT/DELETE, DIRECT-ADDRESS-SEARCH/INSERT/DELETE, TABLE-INSERT, MULTIPOP, IS-SORTED, SORTS, UNIQUE og SOLVE-X.
Simuleringene for stakk, kø, lenket liste, hashtabell og tabelldobling er gått gjennom steg for steg.

## Forelesning 2a og 2b (støttestoff)

Pensumheftet 2026 sier at 2a og 2b er støttelitteratur. Eksamen spør ikke direkte om stoffet, med unntak av det som dekkes av andre temaer.
Stoffet er likevel med, fordi det brukes i senere forelesninger.

| Mål | Dekket i | Merknad |
|---|---|---|
| B1 Tabeller, matriser, stakker, køer | 2a: tema 1, 2 | Radvis og kolonnevis lagring |
| B2 Lenkede lister | 2a: tema 3 | LIST-SEARCH, LIST-PREPEND, LIST-DELETE |
| B3 Hashtabeller | 2a: tema 4 | Divisjonsmetoden og kjeding |
| B4 Perfekt hashing, O(1) for statiske data | 2a: tema 4 | Kort |
| B5 Tabelldobling | 2a: tema 5 | Kostnad per innsetting og amortisert analyse |
| B6 Søk-, beslutnings- og optimeringsproblemer | 2b: tema 1 | Fire typer, verifikasjon |
| B7 Typer reduksjoner | 2b: tema 2 | Karp, Cook og Levin kort |
| A7 Løkkeinvarianter og induksjon | 2b: tema 3 | Dekomponering |
| C1, M6 | 2b: tema 2 og 3 | Støtter andre forelesninger |

**Ikke med, med begrunnelse:** multiplikasjonsmetoden for hashing, strenghashing (rolling hash), Python-kode fra Øving 2a (spørsmål 19 og 20),
BFS-oppgaven i øving 2a (spørsmål 22, forelesning 8), Nim-spillet i øving 2b (spørsmål 10 og 11) og Dijkstra-oppgaven i øving 2b (spørsmål 12).

**Simuleringen IS → CLIQUE** (`lec2b-reduksjon-sim.tsx`) er ikke fra lysarkene. Den er fra øving 2b, spørsmål 9, og er beholdt.

**Eksamenskort som er kontrollert mot løsninger:** e23d-1b, e25a-1, e22d-2, e24a-1, e24a-5, e24d-3 (rettet), e22d-4, e24a-6, e25d-9, e22d-14, e24a-18 (svaret rettet), og øvingskortene o2a-7, o2a-9, o2a-13, o2a-14, o2a-16, o2a-21, o2b-2, o2b-3, o2b-4, o2b-6, o2b-7 og o2b-9.

**Lærdom om kildene:** tekstuttrekk fra PDF-ene mister eksponenter. Slik ble `h(k) = min{m, 2^k}` lest som `2k`. Kontroller alle formler mot bildet av siden.

## Status: forelesning 1

Kilder: pensumheftet (læringsmål og pensum), alle 215 slides som tekst, og bilder av sidene 107, 116, 149 og 190.
Eksamenskort 2022–2026 og alle Øving 1-kort er kontrollert mot løsningsforslagene.

| Mål | Dekket i | Merknad |
|---|---|---|
| A1 Pseudokode-konvensjoner | Tema 1: pseudokode-tabell | Inkl. `A[1 : i − 1]` |
| A2 RAM-modellen | Tema 1: RAM | Konstant tid, `c·lg n` bits |
| A3 Problem, instans, størrelse | Tema 1 | |
| A4 O, Ω, Θ, o, ω | Tema 4: vekst, Θ-regler, O, o og ω | Eksamen og øving i tema 4 og 5 |
| A5 Beste, verste, gjennomsnitt | Tema 3 og tema 4 | |
| A6 O og Ω for alle tilfeller | Tema 3 (tabell), Tema 4 | |
| A7 Løkkeinvariant og induksjon | Tema 2, og Dual-Sort i tema 5 | Svak og sterk induksjon |
| A8 Insertion-Sort | Tema 3: simulering, kode, analyse | |
| Z1–Z6 for algoritmer | Tema 1 og 3 | Brute force som sammenligning |
| Z9–Z10 for problemer | Tema 1 | Input og output |
| Pensum Ch 1, 2.1–2.2, 3.1–3.2, 25 (intro) | Tema 1 og 4, matchingeksempel | |

**Åpne punkter i forelesning 1:**
- Øving 1 spørsmål 8 (Insertion-Sort i Python) og spørsmål 11 (max_permutations) er ikke lagt inn, av grunnene over.
- Figurer i slidene som er animasjoner (sortering av kort, matching) er ikke gjennomgått bilde for bilde.
- Simuleringen for Insertion-Sort har 26 steg for `[3, 1, 4, 2]`. Den er ikke kortet ned.
- Rekurrenskortene (e23d-3a, e24a-14, e25d-14) venter i `eksamen/rekurrenser-til-forelesning-3.tsx` til forelesning 3 gjennomgås.
