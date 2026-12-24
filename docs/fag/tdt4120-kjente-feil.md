# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Svake farger i mørkt tema

Målt i alle temaene i startvisningen, 25. desember 2026. Laveste kontrast er 3,8:1, i ett tall i figuren i `f3/3` (også i lyst tema).
I `f3/5` og i indeksen `j` i forelesning 11 er den 4,1 til 4,4:1, på farget bakgrunn.

## Variabelfarger i lyst tema

Noen farger i den godkjente fargepaletten er for lyse som tekst på hvitt. De brukes i formler, tekst, pseudokode og figurer i alle
forelesningene, så de må rettes samlet ved å endre paletten.

| Farge | Variabler | Kontrast på hvitt og lys lilla |
|---|---|---|
| `--v-m` | `m`, `S`, `w` | 2,7–2,9 |
| `--v-y` | `y` | 2,8–3,1 |
| `--v-j` og `--orange` | `j`, `c` | 3,2–3,6 |
| `--v-ptr` | `top`, `x.next`, `h(k)` | 3,9–4,1 |
| `--v-n` og `--c11-j` | `n`, og `j` i forelesning 11 | 4,1–4,3 |

## Figurer i forelesning 3

- **Forventet kjøretid i Quicksort (`f3/5`).** Figuren viser gode og dårlige pivoter annenhver gang. Teksten sier at pivoten er god når
  den havner i den midterste halvdelen av den sorterte rekkefølgen. Figuren bør vise det samme.
- **Binærsøk (`f3/3`).** Figuren viser alltid 38 som verdien det søkes etter, også i eksemplene i algoritmebanken som søker etter et
  annet tall.
