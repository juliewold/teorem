# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Feil linje markeres i Heapsort

I simuleringen av Heapsort viser steget som bytter roten med siste plass, og steget som krymper heapen, til linje 2, 3 og 4 i MAX-HEAPIFY.
De skal vise til linje 2, 3 og 4 i HEAPSORT. Teksten, figuren og resultatet er riktige.

**Forslag til retting.** Bruk `H2`, `H3` og `H4` i `bibliotek/algoritmer/heapsort/steg.ts`.

## Svak kontrast på farget bakgrunn

Målt i startvisningen i alle temaene, 25. desember 2026. Laveste kontrast er 3,8:1, i ett tall i figuren i `f3/3`. Ellers gjelder det
enkelte tall og bokstaver på en lys flate i samme farge, i `f1/4`, `f1/5`, `f2a/1`, `f3/5`, `f6/4`, `f6/5`, `f7/2`, `f9/5` og `f10/5`
(4,1 til 4,4:1). I mørkt tema gjelder det også indeksen `j` i forelesning 11 (4,1:1).

Bokstaven `L` over tabellen i Merge-Sort har kontrast 3,7:1. Den er stor nok til at kravet er 3:1, og er beholdt fordi en mørkere
turkis blir lik fargen til `q`.
