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
