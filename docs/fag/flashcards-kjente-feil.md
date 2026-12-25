# Kjente feil i flashcards

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 25. desember 2026 med bredde 375 px.

## Kjøretidskort uten markert linje i pseudokoden

**Hva studenten ser.** Etter svaret viser kortet pseudokoden, men ingen linje er markert som den som avgjør kjøretiden. Det gjelder 17
kort i TDT4120, etter ID uten `runtime-`:

| Tema | Kort |
|---|---|
| Datastrukturer | `dequeue`, `list-prepend`, `list-insert`, `list-delete-double`, `hash-delete`, `table-insert-amortized`, `table-insert-worst` |
| Rangering i lineær tid | `randomized-select-expected`, `randomized-select-worst` |
| Rotfaste trestrukturer | `max-heap-insert`, `transplant`, `tree-delete` |
| Andre | `print-lcs`, `knapsack-recursive`, `print-path`, `link`, `print-all-pairs` |

**Årsak.** Når kortet ikke oppgir linjene, velger `setAlgorithm` i `runtimeAids.tsx` løkker og noen navngitte kall. Disse prosedyrene
har ingen slike linjer.

**Forslag til retting.** Oppgi linjene med `active`, for eksempel partisjoneringen og de rekursive kallene i Randomized-Select. For
kort med konstant kjøretid må det avgjøres om noen linje skal markeres.

## Lang formel i kortet om Build-Max-Heap er for bred på mobil

**Hva studenten ser.** Når begrunnelsen på kortet `runtime-build-max-heap` er åpen, blir siden 382 px bred på en skjerm på 375 px.

**Årsak.** Summen i siste steg av begrunnelsen er én lang formel som ikke kan brytes.

**Forslag til retting.** Del formelen i to, eller la den rulle i sin egen ramme.

## Temasider med figur er for brede på mobil

**Hva studenten ser.** Hele siden er 577 px bred på en skjerm på 375 px, og må rulles sidelengs. Det gjelder ti temaer:

| Fag | Temaer |
|---|---|
| TDT4160 Datamaskiner | Enkeltsykelprosessor, Minnesystemet, Parallelle datamaskiner |
| TMA4240 Statistikk | Viktige diskrete fordelinger, Viktige kontinuerlige fordelinger, Funksjoner av stokastiske variabler, Parameterestimering, Konfidens- og prediksjonsintervaller, Hypotesetesting, Enkel lineær regresjon |

De andre temaene i disse fagene er 375 px brede. I TDT4120 gjelder det bare «Rotfaste trestrukturer», av en annen grunn (se under).

**Årsak.** `Curriculum.css` gir `.lesson-figure-svg` en minste bredde på 540 px under 760 px. I pensumtekstene ligger figuren i en
ramme som kan rulles. På kortene ligger den i `.flashcard-plot`, som ikke har en slik ramme, så figuren gjør hele siden bredere.

**Forslag til retting.** La `.flashcard-plot` rulle sidelengs, eller fjern minste bredde der. Kontroller at teksten i figurene er
lesbar på 375 px før valget tas.
