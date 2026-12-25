# Forelesningsdefinisjon

Hver forelesning definerer seg selv i sin egen mappe. Plattformen, det vil si oversikt, temanavigasjon, pensumliste og
innholdsfortegnelse, er felles for alle fag og leser definisjonen herfra.

## Filer i en forelesningsmappe

| Fil | Innhold | Lastes når |
|---|---|---|
| `index.ts` | Nøkkel, overskrift, tittel, status, ingress og temaer med ID, etikett og tittel. Ingen komponenter. | Alltid: forelesningslisten, pensumlisten og innholdsfortegnelsen |
| `content.tsx` | Komponent for hvert tema (samme ID) og eventuell egen oversikt | Bare når forelesningssiden åpnes |
| `laeringsmal.ts` | Læringsmålene med kode, tekst, tema, kilde og kunnskapstype | Bare når forelesningssiden åpnes |
| andre filer | Temainnhold, figurer, simuleringer og eksempler, importert fra `content.tsx` | Sammen med `content.tsx` |

En liten forelesning kan være én `content.tsx`-fil med alt innholdet. Store forelesninger deler opp temaene i flere filer.

## Regler

- Tittel, tema-ID-er og status står bare i `index.ts`.
- En tema-ID endres aldri og gjenbrukes aldri, fordi fremdriften og lenkene bruker den. Rekkefølgen styres av listen.
- `index.ts` skal ikke importere komponenter. Da lastes ikke innholdet når listene vises.
- Hvert tema i `index.ts` må ha en komponent under samme ID i `content.tsx`. Testen `tests/lecture-definitions.test.mjs` sjekker dette.
- Uten egen `Overview` vises standardoversikten: ingress, temaer og læringsmål.
- Læringsmålene ligger i `laeringsmal.ts` i forelesningens mappe. Fagets felles mål er ikke samlet i én fil.

## Legge til en forelesning

1. Opprett mappen `src/subjects/<fag>/lectures/forelesning-NN/`.
2. Skriv `index.ts` med `defineLecture({ key, heading, title, status: "ready", topics, loadContent })`.
3. Skriv `content.tsx` med `content: LectureContent`.
4. Legg definisjonen til i `LECTURES` i `lectures/lectureList.ts` for faget.
5. Kjør `npm test`. Hvis forelesningen endrer utseende, gjør visuell kontroll etter [Visuell kontroll](#visuell-kontroll).

Pensum og innholdsfortegnelse oppdateres automatisk. Fagets forside og forelesningssiden trenger ingen endring.

### Eksempel: en ny forelesning med to temaer

```ts
// src/subjects/tdt4xyz/lectures/forelesning-01/index.ts
import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

export const LECTURE_F1 = defineLecture({
  key: "f1",
  heading: "Forelesning 1",
  title: "Første emne",
  status: "ready",
  topics: [
    { id: 1, label: "1.1", title: "Første tema" },
    { id: 2, label: "", title: "Oppsummering" },
  ],
  loadContent: () => import("./content.tsx").then(module => module.content),
});
```

```tsx
// src/subjects/tdt4xyz/lectures/forelesning-01/content.tsx
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { FørsteTema } from "./forste-tema";
import { Oppsummering } from "./oppsummering";

export const content: LectureContent = {
  topics: { 1: FørsteTema, 2: Oppsummering },
};
```

Deretter legges `LECTURE_F1` til i `lectures/lectureList.ts`, og fagets `subject.ts` bruker listen.

## Fagbibliotek

Fagbiblioteket er valgfritt. Bruk det bare når en algoritme eller et begrep trengs av flere forelesninger, oversikter eller
flashcards. Innhold som bare brukes i én forelesning skrives direkte i forelesningsmappen.

## Visuell kontroll

Identisk HTML betyr ikke identisk utseende. Stiler ligger i CSS-filer, og HTML-sammenligning ser dem ikke. Dette ble
erfaringen da ITGK mistet stilarket for kodeblokker, tabeller og oppgavekort i produksjon (PR #420).

- En ombygging som skal bevare design, kontrolleres visuelt i både lys og mørk modus, ikke bare med HTML-sammenligning.
  Sjekk minst én side med kodeblokker, tabell, illustrasjon og interaktive oppgaver per forelesning.
- Et fag med egne stilark legger dem i `styles` i `subject.ts`. Stilarket må være med når forelesningene lastes.
- Nettlesertester skal ikke importere stilark for hånd hvis produksjonskoden selv skal laste dem. Testen må bruke samme
  inngang som produksjon, ellers skjuler den feil som produksjon har.
- Testoppsettet skal etterligne produksjon så nøyaktig som mulig: samme stilark, samme rute og samme tema.
