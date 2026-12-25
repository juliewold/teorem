# Pensumtekstene i TDT4120

TDT4120 har elleve ferdige pensumtekster i `src/subjects/tdt4120/lessons/`. Studentene ser dem ikke i dag.
Dette dokumentet beskriver hva de inneholder, hvorfor de er skjult, og hva som må avklares. Tekstene skal verken slettes
eller publiseres før det er bestemt.

## Hvorfor de ikke vises

- `LegacyTemaRedirect` sender alle adresser under `/fag/tdt4120/tema` videre til forelesningene. Den gjelder fag
  med `staticLectures: true`, og TDT4120 er det eneste faget med den innstillingen.
- Omdirigeringen kom 30. november 2026, da forelesningsmodulen erstattet temasidene.
- Formelsamlingen, symbolene og begrepsoversikten ligger under samme adresse og er derfor også skjult i TDT4120.
- TMA4240 bruker samme format og de samme sidene, og der vises tekstene.

## Hva de inneholder

| Fil | Tekstavsnitt | Bokser | Formler | Pseudokode | Tabeller | Eksempler | Figurer |
|---|---|---|---|---|---|---|---|
| `01.ts` | 26 | 10 | 10 | 1 | 4 | 6 | 6 |
| `02a.ts` | 19 | 7 | 7 | 6 | 5 | 2 | 6 |
| `02b.ts` | 15 | 5 | 4 | 4 | 2 | 3 | 6 |
| `03.ts` | 32 | 13 | 9 | 9 | 8 | 8 | 7 |
| `04.ts` | 25 | 12 | 8 | 5 | 9 | 6 | 10 |
| `05.ts` | 24 | 10 | 4 | 15 | 7 | 8 | 12 |
| `06.ts` | 29 | 11 | 10 | 12 | 2 | 12 | 6 |
| `07.ts` | 26 | 12 | 6 | 6 | 4 | 11 | 7 |
| `08.ts` | 36 | 18 | 7 | 8 | 4 | 20 | 9 |
| `09.ts` | 19 | 9 | 5 | 4 | 3 | 13 | 5 |
| `10.ts` | 26 | 11 | 6 | 4 | 5 | 13 | 6 |

Hver fil har også ett sett kontrollspørsmål. Feltet `reviewed` er 2. eller 3. november 2026. Forelesning 11–14 har ingen pensumtekst.

## Hva koden bruker dem til

- `subject.ts` lister dem, så de bygges med appen. De lastes ikke av noen side studentene kan åpne.
- Pseudokoden for Insertion-Sort og Dijkstra hentes fra [fagbiblioteket](../standarder/fagbibliotek.md).
- Tester leser dem: `algorithm-bank.test.mjs` og `pensumgjennomgang-structure.test.mjs`.

## Må avklares

1. Skal tekstene vises, for eksempel som et sammendrag per forelesning, eller skal de fjernes?
2. Hvilke forklaringer og eksempler finnes bare her og ikke i forelesningene? Det er ikke undersøkt.
3. Skal formelsamlingen, symbolene og begrepene bli tilgjengelige igjen i TDT4120?

Legg ikke mer arbeid i tekstene før dette er bestemt. Faglige feil rettes likevel når de oppdages.
