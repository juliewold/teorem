# Delte referansedata

Denne mappen inneholder data som flere fag eller generelle komponenter bruker. Fagspesifikt innhold ligger i `src/subjects/<id>/`.

| Mappe eller fil | Innhold | Brukes av |
| --- | --- | --- |
| `programming/` | Programmeringsreferanse for Java, JavaScript, Python og TypeScript | `pages/programming` |
| `concepts/` | Typer for begreper i notater og begrepsoppslag | `components/concepts`, `components/notes` |
| `note-simulations/` | Registeret over interaktive komponenter som notater kan bygge inn | `components/notes/NoteEditor` |
| `exampleGraphs.ts` | Eksempelgrafene i forelesning 8 og 10. Figurer og animasjoner tegner fra samme data | `components/animations`, `subjects/tdt4120/lessons` |

## Hvor andre ting hører hjemme

- Fagdata som forelesninger, leksjoner, flashcards, eksamen, øvinger og oppgavebank ligger i `src/subjects/<id>/`. Innstillinger og lasting per fag ligger i `src/subjects/<id>/subject.ts`.
- Gjenbrukbare komponenter ligger i `src/components/`.
- Forretningslogikk og tjenester ligger i `src/services/`.

Legg bare ny data her når flere fag eller en generell komponent trenger den. Oppdater tabellen når du legger til noe. `tests/subject-data-folder.test.mjs` feiler hvis det dukker opp andre filer eller mapper på øverste nivå.
