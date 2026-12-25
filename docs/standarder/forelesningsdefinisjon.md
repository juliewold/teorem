# Forelesningsdefinisjon

Hver forelesning definerer seg selv i sin egen mappe. Plattformen, det vil si oversikt, temanavigasjon, pensumliste og
innholdsfortegnelse, er felles for alle fag og leser definisjonen herfra.

## Filer i en forelesningsmappe

| Fil | Innhold | Lastes når |
|---|---|---|
| `index.ts` | Nøkkel, overskrift, tittel, status, ingress og temaer med ID, etikett og tittel. Ingen komponenter. | Alltid: forelesningslisten, pensumlisten og innholdsfortegnelsen |
| `content.tsx` | Komponent for hvert tema (samme ID), eventuell egen oversikt og læringsmål | Bare når forelesningssiden åpnes |
| andre filer | Temainnhold, figurer, simuleringer og eksempler, importert fra `content.tsx` | Sammen med `content.tsx` |

En liten forelesning kan være én `content.tsx`-fil med alt innholdet. Store forelesninger deler opp temaene i flere filer.

## Regler

- Tittel, tema-ID-er og status står bare i `index.ts`.
- En tema-ID endres aldri og gjenbrukes aldri, fordi fremdriften og lenkene bruker den. Rekkefølgen styres av listen.
- `index.ts` skal ikke importere komponenter. Da lastes ikke innholdet når listene vises.
- Hvert tema i `index.ts` må ha en komponent under samme ID i `content.tsx`. Testen `tests/lecture-definitions.test.mjs` sjekker dette.
- Uten egen `Overview` vises standardoversikten: ingress, temaer og læringsmål.

## Legge til en forelesning

1. Opprett mappen `src/subjects/<fag>/lectures/forelesning-NN/`.
2. Skriv `index.ts` med `defineLecture({ key, heading, title, status: "ready", topics, loadContent })`.
3. Skriv `content.tsx` med `content: LectureContent`.
4. Legg definisjonen til i `LECTURES` i `lectures/lectureList.ts` for faget.
5. Kjør `npm run outlines`, og deretter `npm test`.

Pensum og innholdsfortegnelse oppdateres automatisk. Fagets forside og forelesningssiden trenger ingen endring.

## Fagbibliotek

Fagbiblioteket er valgfritt. Bruk det bare når en algoritme eller et begrep trengs av flere forelesninger, oversikter eller
flashcards. Innhold som bare brukes i én forelesning skrives direkte i forelesningsmappen.
