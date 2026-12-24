# Fagbibliotek

Undervisningsinnholdet i Teorem har tre lag. Avhengighetene går bare én vei: forelesning → fagbibliotek → felles grunnmur.

| Lag | Mappe | Innhold |
|---|---|---|
| Felles grunnmur | `src/components/lesson/` | Det alle fag kan bruke, for eksempel stegavspilleren og kodevinduet. Kjenner ingen fag eller algoritmer. |
| Fagbibliotek | `src/subjects/<id>/bibliotek/` | Én kilde for hver algoritme eller hvert begrep i faget. |
| Forelesning | `src/subjects/<id>/lectures/` | Rekkefølge, introduksjon, overganger og valgte eksempler. |

Forsiden, algoritmebanken, pensumoppsummeringen og flashcards henter fra fagbiblioteket, ikke fra en forelesning.
`tests/subject-library.test.mjs` sjekker retningen. Modellen prøves ut i TDT4120, og Insertion-Sort er det første eksempelet.

## En algoritme i biblioteket

`src/subjects/tdt4120/bibliotek/algoritmer/insertion-sort/`:

| Fil | Ansvar |
|---|---|
| `fakta.ts` | Det som er sant om algoritmen: hva den gjør, problem, idé, krav, kjøretider, korrekthet og egenskaper. Formen er `AlgorithmFacts` i `algoritmer/fakta.ts`. |
| `pseudokode.ts` | Linjene, likt lysarkene. |
| `kjoring.ts` | Kjører algoritmen på en vilkårlig tabell og gir én tilstand per steg. Bare fakta, ingen tekst eller farger. |
| `forklaring.ts` | Forklaringen til et steg, og hvilken linje en test hopper til. |
| `Figur.tsx` | Tegner ett steg. |
| `Kodevindu.tsx` | Pseudokoden i det felles kodevinduet. |
| `Simulering.tsx` | Setter delene inn i `StepPlayer`. `values` velger tabellen. |

Trenger en forelesning bare antall operasjoner, eller en kortere versjon, leser den det fra kjøringen. Ikke skriv algoritmen på nytt.
Tegninger som flere algoritmer deler, ligger i `bibliotek/visninger/` (`ValueBox`).

## Felles byggeklosser

- **`StepPlayer`** eier knappene, plasseringen, telleren og den stabile høyden. Den som bruker den, tegner hver del av steget:
  `figure`, `code`, `variables`, `explanation` og `footer`. Den skal ikke ha valg som bare gjelder én algoritme.
  Grensesnittet er foreløpig til Dijkstra også bruker det.
- **`PseudocodeWindow`** viser pseudokode i alle forelesningene i TDT4120. `colors` gir variabelfargene, og `colorLine` erstatter
  fargeleggingen når notasjonen krever det (F11 og F12). Lange linjer brytes, og fortsettelsen
  står to tegn lenger inn enn linjen den hører til.
- **`SimulationPresentation`** lar siden rundt skjule kode eller forklaring, for eksempel på flashcards.

## Algoritmebanken

Banken eier rekkefølgen, nivåene, søkeordene og visningen. Det faglige innholdet henter den med `factsOf` i
`lectures/algoritmebank/fakta.ts`. Er algoritmen flyttet, kommer det fra biblioteket. Ellers kommer det fra tabellene i
`kjoretid.ts` og `hvordan.ts`. Når en algoritme flyttes:

1. Lag `fakta.ts` i mappen til algoritmen, og legg den til i `FROM_LIBRARY`.
2. Slett radene i `kjoretid.ts` og `hvordan.ts`, og beskrivelsen (`d`) i `algoritmebanken.tsx`. En test feiler hvis de blir stående.

Når alle er flyttet, slettes tabellene.

Forelesninger og pensumtekster forklarer stoffet med egne ord og i egen rekkefølge. Pseudokode, kjøretider, krav og egenskaper henter
de fra biblioteket når teksten er den samme. Flashcards ligger i databasen, så en test sjekker at svarene stemmer med biblioteket.
