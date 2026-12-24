# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Svake farger i forelesning 11

Noen indekser og verdier i `f11/1` til `f11/5` har en kontrast på 3,5 til 4,3:1 mot en farget bakgrunn, blant annet `j` i rosa og
aktiv linje i pseudokoden. Fargene er de samme som før ombyggingen.

## Svake farger i forelesningene i mørkt tema

Målt i alle temaene i startvisningen. Bare tekst med kontrast under 3 er tatt med, og bare de tydeligste stedene per forelesning.

| Tema | Hva som er svakt | Laveste kontrast |
|---|---|---|
| `f1/2` | Hvite tall i runde nummermerker | 1,4 |
| `f1/5` | Valgt knapp i mengdefiguren, og `n₀` i figuren | 2,0 |
| `f10/1`, `f10/3`, `f10/4` | Negative kantvekter i figurene | 3,0 |

**Årsak.** Teksten har en fast farge for lys bakgrunn, eller hvit tekst på en farge som blir lys i mørkt tema.

**Forslag til retting.** Bruk standarden for farger i undervisningen når forelesningen bygges om. Det lyse temaet skal være uendret.

## Variabelfarger i pseudokode i lyst tema

`colorPseudo` i `lectures/shared/felles-komponenter.tsx` gir `m`, `y`, `j` og `n` en kontrast på 2,8 til 4,3:1 i lyst tema. Det gjelder
både kodeblokker og kode i tabeller, for eksempel i `f1/2`, `f1/4` og `f1/6`. Mørkt tema er i orden. Fargene brukes i alle
forelesningene, så de rettes samlet.

## Topologisk rekkefølge i forelesning 6

`f6/3` definerer topologisk rekkefølge som en rekkefølge der hver delinstans kommer etter delinstansene den trenger. Pilene i
delinstansgrafen går fra A til B når A trenger B, og da er dette en omvendt topologisk rekkefølge av grafen (CLRS 14.3). Selve
beregningsrekkefølgen er riktig, men begrepet må presiseres.

## Koden til øvingsoppgave 11 og 12 i forelesning 7

`o7-11` og `o7-12` viser en ferdig løsning i kodefeltet over svaralternativene. Løsningen bør vises først etter at studenten har svart.

## Figurer i forelesning 3

- **Forventet kjøretid i Quicksort (`f3/5`).** Figuren viser gode og dårlige pivoter annenhver gang. Teksten sier at pivoten er god når
  den havner i den midterste halvdelen av den sorterte rekkefølgen. Figuren bør vise det samme.
- **Binærsøk (`f3/3`).** Figuren viser alltid 38 som verdien det søkes etter, også i eksemplene i algoritmebanken som søker etter et
  annet tall.
