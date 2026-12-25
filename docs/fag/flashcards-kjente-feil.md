# Kjente feil i flashcards

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 25. desember 2026 med bredde 375 px.

## Temasider med figur er for brede på mobil

**Hva studenten ser.** Hele siden er 577 px bred på en skjerm på 375 px, og må rulles sidelengs. Det gjelder ti temaer:

| Fag | Temaer |
|---|---|
| TDT4160 Datamaskiner | Enkeltsykelprosessor, Minnesystemet, Parallelle datamaskiner |
| TMA4240 Statistikk | Viktige diskrete fordelinger, Viktige kontinuerlige fordelinger, Funksjoner av stokastiske variabler, Parameterestimering, Konfidens- og prediksjonsintervaller, Hypotesetesting, Enkel lineær regresjon |

De andre temaene i disse fagene, og temaene i TDT4120, er 375 px brede.

**Årsak.** `Curriculum.css` gir `.lesson-figure-svg` en minste bredde på 540 px under 760 px. I pensumtekstene ligger figuren i en
ramme som kan rulles. På kortene ligger den i `.flashcard-plot`, som ikke har en slik ramme, så figuren gjør hele siden bredere.

**Forslag til retting.** La `.flashcard-plot` rulle sidelengs, eller fjern minste bredde der. Kontroller at teksten i figurene er
lesbar på 375 px før valget tas.
