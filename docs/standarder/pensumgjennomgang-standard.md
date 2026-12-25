# Standard for pensumgjennomganger

Dette dokumentet beskriver hvordan innholdet i en pensumgjennomgang bygges opp, uansett fag. Det beskriver de to
formatene som finnes i dag, hva de må inneholde, og hvordan nytt innhold legges til. Faglige krav står i fagets egen
pedagogiske standard, for eksempel [TDT4120](tdt4120-pedagogisk-standard.md), [TDT4160](tdt4160-pedagogisk-standard.md) og [TDT4109](tdt4109-pedagogisk-standard.md).

Standarden setter krav til form, kilder og struktur. Den setter ikke krav til faglig innhold.
Navn, form og utseende på undervisningskomponentene er felles, og står i [undervisningskomponenter](undervisningskomponenter.md).
Tester i `tests/pensumgjennomgang-structure.test.mjs` sjekker de delene som kan kontrolleres automatisk.

## Begreper

- **Pensumgjennomgang**: fagets pensumfunksjon i Teorem. Den vises som «forelesninger» i fag med forelesningsmodul
  og som «tema» i øvrige fag (`src/subjects/features.ts`).
- **Forelesning**: en samling temaer, for eksempel forelesning 4 i TDT4120.
- **Tema**: en enhet med egen side, læringsmål og oppgaver. Et tema er en del av en forelesning eller et pensumområde.
- **Lesson**: den typede beskrivelsen av ett pensumområde (`Lesson` i `src/components/lesson/types.ts`).

## Formater

| Format | Brukes når | Plassering | Innhold |
|---|---|---|---|
| A: Lesson | Pensumområdet skrives som sammenhengende notat | `src/subjects/<fagkode>/lessons/<unitId>.ts` | Ett `Lesson`-objekt per pensumområde |
| B: Forelesningsmodul | Faget har en side for hver forelesning og tema | `src/subjects/<fagkode>/lectures/` | Se [nytt fag](../fag/nytt-fag.md) |

Et fag kan ha begge formatene. Velg format per pensumområde.

## Felles krav

1. **Kilder i rekkefølge.** Pensumkilden er fasit for læringsmål. Forelesningsmaterialet brukes for temainndeling og
   notasjon. En supplerende lærebok brukes der pensumkilden ikke er nok, med kapittel oppgitt. Avvik fra kilden
   merkes. Format A lister kildene i feltet `sources`. Format B oppgir dem i kortene og på temasidene.
2. **Hvert læringsmål har en plass.** Målene dekkes av minst én side eller ett avsnitt, og dekningen kan etterprøves.
3. **Det konkrete først.** En figur, simulering eller et eksempel kommer før teorien, slik fagenes pedagogiske
   standarder beskriver.
4. **Ett begrep om gangen.** Forklaringen bygger på det leseren allerede har forstått. Nye begreper forklares der de
   introduseres.
5. **Eksempler med konkrete verdier, deretter begrunnelse.** Gjennomregninger bruker samme navn, indekser og
   forutsetninger som pseudokoden.
6. **Kunnskapsmerker.** Der det hjelper studenten, merkes stoffet «Må kunne selv», «Kan slå opp», «Grunnforståelse» eller
   «Ikke pensum». Merkene følger eksamensformen og hjelpemidlene i faget, se [undervisningskomponenter](undervisningskomponenter.md).
7. **Figurer og formler kontrolleres mot kilden.** Figurer er SVG som følger lys og mørk modus. Tekst kopiert fra PDF
   kan miste eksponenter og symboler, så formler kontrolleres visuelt.
8. **Gjennomgangsdato.** Feltet `reviewed` settes når innholdet er kontrollert mot kildene.
9. **Fagspesifikt ligger i fagets mappe.** Felles komponenter ligger i `shared/` eller `components/`. Se
   [nytt fag](../fag/nytt-fag.md).

## Format A: Lesson

Feltene følger typen `Lesson`:

- `subjectId` er fagkoden og må være lik navnet på mappen.
- `unitId` er id-en til pensumområdet og må være lik filnavnet uten `.ts`. Id-en brukes i adressen og i
  fremdriften, så den endres ikke etter at den er tatt i bruk.
- `reviewed` er datoen for siste kontroll, på formen `ÅÅÅÅ-MM-DD`.
- `summary` og `overview` kommer først. De inneholder det viktigste for eksamen.
- `keyFormulas` er formlene som må kunne utenat.
- `goals`, `concepts`, `notes` og `sources` knytter pensumområdet til læringsmål, sider og kilder.
- `sections` er innholdet, bygget av blokkene i `LessonBlock`.
- Filen eksporterer `lesson`. Fagmodulen (`src/subjects/<fagkode>/subject.ts`) lister filen under `lessons`, og `services/curriculum/lessons.ts` laster den derfra.

## Format B: Forelesningsmodul

- Hver forelesning har en oversikt over temaene. Fag med forelesningsmoduler (`lectureCourse()`) leser temaene fra forelesningens `index.ts`. Fag med egen `outline.ts`, som TDT4120 og TDT4160, får temaene fra den genererte filen, som lages med `npm run outlines`.
- Hvert tema har en id, en etikett og en tittel. Etiketten er nummeret som vises, for eksempel `1.2`, eller tom for
  oppsummeringer. Id-en er unik innenfor forelesningen og endres ikke, fordi den brukes i fremdriften.
- En oppsummering er siste tema i forelesningen og har ingen etikett.
- Modulene skriver temaene på ulike måter. TDT4160 bruker `temaer.ts` med `TEMA_*`-objekter. TDT4120 bruker
  `registry.ts`. Begge er lovlige. Kravene til id, etikett og rekkefølge gjelder likt for dem.

## Ny pensumgjennomgang

**Format A:**

1. Kopier en eksisterende fil fra samme fag, og lag `src/subjects/<fagkode>/lessons/<unitId>.ts`.
2. Sett `subjectId`, `unitId` og `reviewed`.
3. Legg til filen i `lessons` i `src/subjects/<fagkode>/subject.ts`, med `unitId` som nøkkel og en dynamisk import.
4. Kjør `npm test` og `npx tsc -b`.

**Format B, nytt tema eller ny forelesning i et eksisterende fag:**

1. Legg temaet til i fagets `temaer.ts` eller `registry.ts`, med en ny, unik id.
2. Kjør `npm run outlines` og `npm test`.
3. Kontroller siden i nettleseren med vanlig innlogging.

**Format B, nytt fag:** følg [nytt fag](../fag/nytt-fag.md).

## Hva standarden ikke bestemmer

- Faglig innhold, pedagogisk rekkefølge og valg av eksempler. Dette bestemmes i fagets egen standard.
- Fagspesifikke simuleringer. De ligger i fagets mappe og følger fagets visuelle standard.
- Stilen på figurene. Det finnes to figurbiblioteker med ulike farger. `src/subjects/tdt4160/flashcards/tdt4160FigureKit.tsx`
  bruker fargene fra fagets palett. `components/lesson/figureKit.tsx` bruker CSS-klassene `lf-*`. Begge er lovlige,
  og de følger de visuelle standardene i sine fag.
