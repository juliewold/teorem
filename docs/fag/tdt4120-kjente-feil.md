# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Kostnaden ved tabelldobling

`f2a/5` sier at $n$ innsettinger kopierer høyst $n - 1$ elementer, og at snittet er under 2. Det stemmer bare når $n$ er en toerpotens.
Eksempelet i samme tema har 9 innsettinger, 15 kopieringer og et snitt på 2,7. Den generelle grensen er under $2n$ kopieringer, altså en
kostnad under $3n$ og et snitt under 3. Konklusjonen, amortisert $\Theta(1)$, er riktig.

## Lås og kiste i forklaringen av reduksjoner

`f2b/2` sier at kista aldri kan være lettere å åpne enn låsen. En reduksjon fra kista til låsen viser det motsatte: kista kan ikke være
vanskeligere enn låsen. Resten av temaet har riktig retning.

## Forelesning 13 og 14 om NP-kompletthet

- `f13/1`: Teksten sier $k = |V| - 1$ i reduksjonen fra HAM-CYCLE til LONG-PATH. Det stemmer bare når $V$ er nodene i den nye grafen.
  Med nodene i den opprinnelige grafen er $k = |V|$, slik `f14/6` sier.
- `f13/3`: Bildeteksten sier at steg 2 og 3 viser at $B$ er NP-hard. Figuren over sier steg 2 til 4, og det er riktig.
- `f14/6`: Fordypningen sier at konstruksjonen fra VERTEX-COVER er lineær i størrelsen på $G$. Selektorene har kanter til alle nodelistene,
  så antall kanter er $16|E| + (2k - 1)|V|$. Det er polynomisk, men ikke lineært (CLRS 34.5.3).
- `f14/6`: Simuleringen sier at sykelen starter i selektor 1 og slutter i selektor 2. En sykel går gjennom begge selektorene og tilbake.
- Reduksjonskartet i `f14` sier at LONG-PATH ikke er vist NP-komplett i forelesningene. `f13/3` og `f14/6` viser at den er det.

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
