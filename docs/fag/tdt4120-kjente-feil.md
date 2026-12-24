# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Svake farger i forelesningene i mørkt tema

Målt i alle temaene i startvisningen. Bare tekst med kontrast under 3 er tatt med, og bare de tydeligste stedene per forelesning.

| Tema | Hva som er svakt | Laveste kontrast |
|---|---|---|
| `f1/2`, `f13/1` | Hvite tall i runde nummermerker | 1,4 |
| `f1/5` | Vekstklassene i tabellen, og `n₀` i figuren | 2,0 |
| `f3/5`, `f3/8` | «Beste», «Gjennomsnittlig» og «Verste» i teksten | 2,4 |
| `f5/1` til `f5/3` | Navnene på delene av et tre, og heap-eksemplene | 1,6 |
| `f6/1`, `f6/2`, `f6/4`, `f6/5` | Lyse tall på hvite celler, og hvit tekst på oransje | 1,5 |
| `f7/3` | Røde tall i figuren | 2,5 |
| `f8/2`, `f8/3` | Nodenavn i teksten, «start» og `d=∞` i figuren | 2,4 |
| `f13/2`, `f13/3` | Tall på pastell, og «NP» og «co-NP» i figuren | 1,3 |
| `f14/2`, `f14/6` | Fortegn og bildetekster under figurene | 2,2 |

**Årsak.** Teksten har en fast farge for lys bakgrunn, eller hvit tekst på en farge som blir lys i mørkt tema.

**Forslag til retting.** Bruk standarden for farger i undervisningen når forelesningen bygges om. Det lyse temaet skal være uendret.

## Symbolfarger i forelesning 10

Formlene i forelesning 10 bruker faste mellomtoner fra `src/subjects/tdt4120/lectures/forelesning-10/lec10-farger.tsx`. Kontrasten i
mørkt tema er 2,8 til 4,5:1. I lyst tema er `d` (2,8:1), `w` (2,3:1) og `u` (3,7:1) også under kravet. Tema 5 er rettet med `pathText` i
`bibliotek/korteste-vei/formler.ts`. Bruk den i de andre temaene. Da endres også det lyse temaet litt, så fargene må godkjennes.

## Eksamenskort som avviker fra eksamen

`e24a-4` (F1, tema 4) spør om O, o eller Θ. Eksamen 5. august 2024, oppgave 4, spør om O, Ω eller Θ. Svaret er det samme. Kortet er
merket som bearbeidet. Rettes det, må svaralternativene og løsningen i databasen endres samtidig.
