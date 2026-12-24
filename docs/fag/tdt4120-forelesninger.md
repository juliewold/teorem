# TDT4120 forelesninger

Forelesningene, simuleringene, algoritmebanken og eksamenskortene for TDT4120 ligger i
Teorem under `/fag/tdt4120/forelesninger`. Lenken finnes på fagsiden («Forelesninger»).

## Filstruktur

Alt ligger i `src/subjects/tdt4120/lectures/`. Hver fil er en ES-modul. Det finnes ingen globale variabler
og ingen Babel-kompilering i nettleseren.

| Sti | Innhold |
|---|---|
| `forelesning-01/` … `forelesning-14/` | Temaer, forklaringer, pseudokode og simuleringer for én forelesning. |
| `../bibliotek/` | [Fagbiblioteket](../standarder/fagbibliotek.md): algoritmer og tegninger som brukes flere steder. Insertion-Sort og Dijkstra ligger her. |
| `forelesning-02a/`, `forelesning-02b/` | Forelesning 2a og 2b. Begge har støttestoff, se `lec2a.tsx` og `lec2b.tsx`. |
| `shared/` | Felles komponenter og simulatorer. Brukes av flere forelesninger. |
| `../exams/` | Eksamenskort (`EXAM_CARDS_PART_*`). Kortene er delt etter kildefil, ikke etter forelesning. Feltet `lecture` sier hvilken forelesning kortet hører til. |
| `algoritmebank/` | Algoritmebanken og nivåene (`levels.ts`). Faginnholdet hentes fra fagbiblioteket når algoritmen er flyttet dit. |
| `oversikt.tsx` | Oversiktssiden for hver forelesning (`LEC_OVERVIEW`). |
| `forside-oppstart.tsx` | Forsiden for forelesningene og rutingen innenfor forelesningsmodulen. Forelesningssiden selv (temaer, sidepanel, fremdrift) er felles, se under. |
| `lectureApp.tsx` | Det forelesningssiden trenger fra modulen: adresse, rotklasse og innhold. Fagets `lectureApp` i konfigurasjonen velger denne. |
| `registry.ts` | Samler eksamenskortene (`getExamCards()`) og forelesningene (`getLectures()`). |
| `routes.ts` | Fagkode for fremdrift (`SUBJECT_ID`), adressene (`LECTURE_BASE`, `FL_BASE`) og tilbakelenken til fagsiden (`SUBJECT_HREF`). |
| `forelesninger.css` | Forelesningsmodulens stiler. Alle regler ligger under `.fl-root`, så de ikke påvirker resten av appen. |

Forelesningssiden er felles for alle fag med forelesninger: `src/components/lecture/LectureTopicPage/LectureTopicPage.tsx`. Den tar inn temaene, læringsmålene, oversikten og fagkoden for fremdrift, og står for sidepanelet, forrige/neste og lesestatus. Temanavigasjonen ligger i samme mappe (`temaNavigasjon.ts`).

Siden som vises er `src/pages/subjects/ForelesningerPage/ForelesningerPage.tsx`. Den velger forelesningsmodul etter `lectureApp` i fagets konfigurasjon. Den lastes med `lazy`
i `src/App.tsx`, så koden bare hentes når en forelesningsside åpnes.

## Standarder

Forelesning 1 er referansen for struktur og utseende. Følg [den pedagogiske standarden](../standarder/tdt4120-pedagogisk-standard.md) og
[den visuelle standarden](../standarder/visuell-standard-simulering.md).

## Hvordan jobbe med én forelesning

1. Åpne `forelesning-NN/` for forelesningen. Forelesningen er objektet `LECTURE_ENTRY_<NN>` (for eksempel `LECTURE_ENTRY_14`
   i `forelesning-14/lec14.tsx`). Temaene ligger i feltet `themes`. Hvert tema har `id`, `title` og en komponent `C`.
2. Simuleringene ligger i samme mappe eller i `shared/`. Det som brukes flere steder, skal ligge i [fagbiblioteket](../standarder/fagbibliotek.md) når det bygges om.
3. Eksamenskortene for forelesningen finnes i `src/subjects/tdt4120/exams/`. Søk etter `lecture: NN` i filen.
   Sett `origin` på et kort når teksten er sammenlignet med eksamenssettet. Når alle kortene i en `ExamSection` har `origin`, vises de i den felles formen.
4. Algoritmebanken kan vise simuleringer fra forelesningene. Importer dem fra mappen for forelesningen.
5. Kjør `npm run dev` og åpne `/#/fag/tdt4120/forelesninger/fNN` for å kontrollere endringen.

Interne lenker bruker `FL_BASE`, for eksempel `href={FL_BASE + "/f3/2"}`. Ikke skriv `#/f3/2` direkte.

## Teknisk gjeld

- **Typer.** De felles hjelpekomponentene (`lectures/shared/felles-*` og `exams/felles-eksamen.tsx`) er typesjekket.
  Typene for steg, figurer og kodelinjer ligger i `felles-typer.ts`. Bruk dem i nye simuleringer.
  Selve forelesningsfilene har fortsatt `// @ts-nocheck`. Et tema som flyttes til de felles undervisningskomponentene, får sin egen
  typesjekkede fil i mappen til forelesningen, slik `lec1-insertion-sort.tsx` og `lec10-dijkstra.tsx` har. Alle temaene i forelesning 1, 2a, 2b og 6 til 14 er flyttet.
  Figurene og simuleringene i 6 til 9 og 11 til 14 er også typesjekket. I de andre har de fortsatt `// @ts-nocheck`.
- **Store filer.** `shared/felles-simuleringer-clrs.tsx` og flere forelesninger er over 1000 linjer. Del dem
  i mindre komponenter når en forelesning skal kvalitetssikres.
- **Lint.** Noen React- og stilregler er slått av for `src/subjects/tdt4120/lectures/**` i `eslint.config.js`.
- **Matematikk.** Forelesningsmodulen bruker KaTeX. `\textcolor[rgb]{…}` er
  gjort om til hex-farger i `components/lesson/TeX.tsx`. Farger som skal følge temaet, lages med `formulaColour`.
- **Overlapp med temasidene.** TDT4120 har også temasider i `src/subjects/tdt4120/lessons/`. Innholdet
  overlapper delvis. Det er ikke samordnet. Temasidene er skjult for studentene, se
  [pensumtekstene](tdt4120-pensumtekster.md).
- **Eksamenskort.** Kortene for 2022, 2025 og 2026 er ikke kontrollert mot løsningsforslagene.

## Læringshjelp på flashcards

Kort om kjøretid kan vise pseudokode, simulering og utregning etter at et svar er valgt. Hjelpen er koblet til kortets ID i
`src/subjects/tdt4120/flashcards/runtimeAids.tsx`. Endres spørsmålet eller fasiten i admin, skjules hjelpen til koblingen er oppdatert,
så en gammel utregning aldri vises. Simuleringen utelates når den viser et annet tilfelle enn det kortet spør om.

## Opphavsrett og publisering

Materialet inneholder eksamensoppgaver, løsningsforslag og figurer fra NTNU. Bygget legger all kode, også
innholdet, i statiske JavaScript-filer. Innlogging i appen skjuler derfor ikke innholdet hvis appen publiseres
på GitHub Pages. Avklar publiseringsrettigheter før nytt kildemateriale legges til.

## Kjente problemer

Målt på 375 px bredde 24. desember 2026. Problemene fantes før fagbiblioteket, og rettes i egne PR-er.

**For brede sider på mobil**

| Side | Bredde |
|---|---|
| Flashcards for ett tema (`/fag/tdt4120/flashcards/<tema>`) med en åpen simulering | 620 px |
| Algoritmebanken: INORDER-TREE-WALK | 522 px |
| Algoritmebanken: MAX-HEAPIFY | 437 px |
| Algoritmebanken: LCS-Length | 397 px |
| Algoritmebanken: Perfekt hashing | 387 px |
| Algoritmebanken: Connected-Components og Same-Component | 383 px |

På flashcard-siden vokser rutenettet med innholdet. `grid-template-columns: minmax(0, 1fr)` på `.flashcard-tema-cards` og
`.flashcard-tema-item` gir riktig bredde (prøvd i nettleseren, ikke lagt inn). Årsaken på de andre sidene er ikke undersøkt.

**Pseudokode og simuleringer i flashcards er vanskelige å finne**

Hjelpemidlene vises bare på flashcard-siden for ett tema. Ingen side lenker dit, og den vanlige øvingen (`FlashcardDrill`) viser dem ikke.
Det må avklares om øvingen skal vise dem, eller om temaoversikten skal lenke til siden.
