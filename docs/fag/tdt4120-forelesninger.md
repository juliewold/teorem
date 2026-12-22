# TDT4120 forelesninger

Forelesningene, simuleringene, algoritmebanken og eksamenskortene for TDT4120 ligger i
Teorem under `/fag/tdt4120/forelesninger`. Lenken finnes på fagsiden («Forelesninger»).

## Filstruktur

Alt ligger i `src/subjects/tdt4120/lectures/`. Hver fil er en ES-modul. Det finnes ingen globale variabler
og ingen Babel-kompilering i nettleseren.

| Sti | Innhold |
|---|---|
| `forelesning-01/` … `forelesning-14/` | Temaer, forklaringer, pseudokode og simuleringer for én forelesning. |
| `shared/felles-tallboks.tsx` | Felles tallbokser (`ValueBox`, `IndexLabel`, `TB_ROLE`) for alle forelesninger. |
| `forelesning-02a/`, `forelesning-02b/` | Forelesning 2a og 2b. Begge har støttestoff, se `lec2a.tsx` og `lec2b.tsx`. |
| `shared/` | Felles komponenter og simulatorer. Brukes av flere forelesninger. |
| `eksamen/` | Eksamenskort (`EXAM_CARDS_PART_*`). Kortene er delt etter kildefil, ikke etter forelesning. Feltet `lecture` sier hvilken forelesning kortet hører til. |
| `algoritmebank/` | Algoritmebanken og nivåene (`levels.ts`). |
| `oversikt.tsx` | Oversiktssiden for hver forelesning (`LEC_OVERVIEW`). |
| `forside-oppstart.tsx` | Forsiden for forelesningene og rutingen innenfor forelesningsmodulen. Forelesningssiden selv (temaer, sidepanel, fremdrift) er felles, se under. |
| `lectureApp.tsx` | Det forelesningssiden trenger fra modulen: adresse, rotklasse og innhold. Fagets `lectureApp` i konfigurasjonen velger denne. |
| `registry.ts` | Samler eksamenskortene (`getExamCards()`) og forelesningene (`getLectures()`). |
| `routes.ts` | Fagkode for fremdrift (`SUBJECT_ID`), adressene (`LECTURE_BASE`, `FL_BASE`) og tilbakelenken til fagsiden (`SUBJECT_HREF`). |
| `forelesninger.css` | Forelesningsmodulens stiler. Alle regler ligger under `.fl-root`, så de ikke påvirker resten av appen. |

Forelesningssiden er felles for alle fag med forelesninger: `src/components/lecture/LectureTopicPage/LectureTopicPage.tsx`. Den tar inn temaene, læringsmålene, oversikten og fagkoden for fremdrift, og står for sidepanelet, forrige/neste og lesestatus. Temanavigasjonen ligger i samme mappe (`temaNavigasjon.ts`).

Siden som vises er `src/pages/subjects/ForelesningerPage/ForelesningerPage.tsx`. Den velger forelesningsmodul etter `lectureApp` i fagets konfigurasjon. Den lastes med `lazy`
i `src/App.tsx`, så koden bare hentes når en forelesningsside åpnes.

## Forelesning 1 som referanse

Forelesning 1 er referansen for struktur, visuell standard og kildekontroll. Se:

- `docs/standarder/tdt4120-pedagogisk-standard.md`: prinsipper, struktur, kildekrav og arbeidsrutiner.
- `docs/standarder/visuell-standard-simulering.md`: visuell standard, tallbokser og kodevindu.
- `docs/kontroll/tdt4120/tdt4120-pensumkontroll-forelesning-1.md`: pensumkontroll med status per mål.

Filene i `forelesning-01/`: `lec1-temaer.tsx` (temaer og rekkefølge), `lec1-insertion-sim.tsx` (referansesimuleringen),
`lec1-mac-kode.tsx` (kodevindu), `lec1-kjoretid.tsx` (kjøretid), `lec1-asymptotikk.tsx` (asymptotisk notasjon),
`lec1-intro.tsx` (brute force og induksjonsstigen).

## Hvordan jobbe med én forelesning

1. Åpne `forelesning-NN/` for forelesningen. Forelesningen er objektet `LECTURE<NN>` (for eksempel `LECTURE14`
   i `forelesning-14/lec14.tsx`). Temaene ligger i feltet `themes`. Hvert tema har `id`, `title` og en komponent `C`.
2. Simuleringene ligger i samme mappe eller i `shared/`. Gjenbrukte simuleringer skal ligge i `shared/`.
3. Eksamenskortene for forelesningen finnes i `eksamen/`. Søk etter `lecture: NN` i filen.
4. Algoritmebanken kan vise simuleringer fra forelesningene. Importer dem fra mappen for forelesningen.
5. Kjør `npm run dev` og åpne `/#/fag/tdt4120/forelesninger/fNN` for å kontrollere endringen.

Interne lenker bruker `FL_BASE`, for eksempel `href={FL_BASE + "/f3/2"}`. Ikke skriv `#/f3/2` direkte.

## Teknisk gjeld

- **Typer.** De felles hjelpekomponentene (`lectures/shared/felles-*` og `exams/felles-eksamen.tsx`) er typesjekket.
  Typene for steg, figurer og kodelinjer ligger i `felles-typer.ts`. Bruk dem i nye simuleringer.
  Selve forelesningsfilene har fortsatt `// @ts-nocheck`. Fjern det fil for fil når en forelesning typesettes.
- **Store filer.** `shared/felles-simuleringer-clrs.tsx` og flere forelesninger er over 1000 linjer. Del dem
  i mindre komponenter når en forelesning skal kvalitetssikres.
- **Lint.** Noen React- og stilregler er slått av for `src/subjects/tdt4120/lectures/**` i `eslint.config.js`.
- **Matematikk.** Forelesningsmodulen bruker KaTeX. `\textcolor[rgb]{…}` er
  gjort om til hex-farger i `shared/felles-komponenter.tsx`.
- **Overlapp med temasidene.** TDT4120 har også temasider i `src/subjects/tdt4120/lessons/`. Innholdet
  overlapper delvis. Det er ikke samordnet.
- **Eksamensinnhold delvis kontrollert.** Forelesning 1 er kontrollert mot lysarkene, pensumet og alle kortene (se `docs/kontroll/tdt4120/tdt4120-pensumkontroll-forelesning-1.md`). Eksamenskortene for 2023 og 2024 er kontrollert mot løsningsforslagene. Kortene for 2022, 2025 og 2026 er ikke kontrollert i denne gjennomgangen.
## Opphavsrett og publisering

Materialet inneholder eksamensoppgaver, løsningsforslag og figurer fra NTNU. Bygget legger all kode, også
innholdet, i statiske JavaScript-filer. Innlogging i appen skjuler derfor ikke innholdet hvis appen publiseres
på GitHub Pages. Avklar publiseringsrettigheter før nytt kildemateriale legges til.
