# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Svake farger i mørkt tema

Målt i alle temaene i startvisningen, 25. desember 2026. Bare de laveste verdiene per forelesning er tatt med.

| Tema | Hva som er svakt | Laveste kontrast |
|---|---|---|
| `f3/5`, `f3/8` | «Beste», «Gjennomsnittlig» og «Verste» i teksten | 2,4 |
| `f5/1` til `f5/3` | Navnene på delene av et tre, og heap-eksemplene | 1,6 |

**Årsak.** Teksten har en fast farge for lys bakgrunn. **Retting.** Fargestandarden brukes når forelesningen bygges om.

I de andre forelesningene er laveste kontrast 4,1:1, i indeksen `j` på gul og rosa bakgrunn i forelesning 11.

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
