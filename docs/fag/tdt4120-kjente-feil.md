# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Forelesning 13 og 14 om NP-kompletthet

- `f13/1`: Teksten sier $k = |V| - 1$ i reduksjonen fra HAM-CYCLE til LONG-PATH. Det stemmer bare når $V$ er nodene i den nye grafen.
  Med nodene i den opprinnelige grafen er $k = |V|$, slik `f14/6` sier.
- `f13/3`: Bildeteksten sier at steg 2 og 3 viser at $B$ er NP-hard. Figuren over sier steg 2 til 4, og det er riktig.
- `f14/6`: Fordypningen sier at konstruksjonen fra VERTEX-COVER er lineær i størrelsen på $G$. Selektorene har kanter til alle nodelistene,
  så antall kanter er $16|E| + (2k - 1)|V|$. Det er polynomisk, men ikke lineært (CLRS 34.5.3).
- `f14/6`: Simuleringen sier at sykelen starter i selektor 1 og slutter i selektor 2. En sykel går gjennom begge selektorene og tilbake.
- Reduksjonskartet i `f14` sier at LONG-PATH ikke er vist NP-komplett i forelesningene. `f13/3` og `f14/6` viser at den er det.

## Eksamenskortet om restkapasitet fra desember 2025

I `e25d-8` er uttrykkene i de to første tilfellene skjult i eksamenssettet, og det er dem oppgaven spør etter. Kortet viser
uttrykkene og spør etter en forklaring i stedet. Det er merket som bearbeidet. Kortet og løsningen i databasen må rettes samtidig.

## Svake farger i forelesning 11

Noen indekser og verdier i `f11/1` til `f11/5` har en kontrast på 3,5 til 4,3:1 mot en farget bakgrunn, blant annet `j` i rosa og
aktiv linje i pseudokoden. Fargene er de samme som før ombyggingen.

## Svake farger i forelesningene i mørkt tema

Målt i alle temaene i startvisningen. Bare tekst med kontrast under 3 er tatt med, og bare de tydeligste stedene per forelesning.

| Tema | Hva som er svakt | Laveste kontrast |
|---|---|---|
| `f1/2` | Hvite tall i runde nummermerker | 1,4 |
| `f1/5` | Valgt knapp i mengdefiguren, og `n₀` i figuren | 2,0 |
| `f3/5`, `f3/8` | «Beste», «Gjennomsnittlig» og «Verste» i teksten | 2,4 |
| `f5/1` til `f5/3` | Navnene på delene av et tre, og heap-eksemplene | 1,6 |
| `f6/1`, `f6/2`, `f6/4`, `f6/5` | Lyse tall på hvite celler, og hvit tekst på oransje | 1,5 |
| `f7/3` | Røde tall i figuren | 2,5 |
| `f8/2`, `f8/3` | Nodenavn i teksten, «start» og `d=∞` i figuren | 2,4 |
| `f10/1`, `f10/3`, `f10/4` | Negative kantvekter i figurene | 3,0 |

**Årsak.** Teksten har en fast farge for lys bakgrunn, eller hvit tekst på en farge som blir lys i mørkt tema.

**Forslag til retting.** Bruk standarden for farger i undervisningen når forelesningen bygges om. Det lyse temaet skal være uendret.

## Variabelfarger i pseudokode i lyst tema

`colorPseudo` i `lectures/shared/felles-komponenter.tsx` gir `m`, `y`, `j` og `n` en kontrast på 2,8 til 4,3:1 i lyst tema. Det gjelder
både kodeblokker og kode i tabeller, for eksempel i `f1/2`, `f1/4` og `f1/6`. Mørkt tema er i orden. Fargene brukes i alle
forelesningene, så de rettes samlet.
