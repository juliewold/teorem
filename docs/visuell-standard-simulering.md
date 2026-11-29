# Visuell standard for algoritmesimuleringer

Referansen er Insertion-Sort i `src/data/tdt4120-forelesninger/forelesning-01/lec1-insertion-sim.tsx`.
Standarden gjelder for alle senere simuleringer. Hver algoritme får likevel en visualisering som passer den.
Bruk referansen, ikke kopier den rett av.

## Prinsipper

- **Store og tydelige figurer.** Bruk den tilgjengelige bredden. Figuren er full størrelse på brede skjermer.
  Smale skjermer skaleres figuren ned, så ingenting kuttes (`InsFigur` i referansen gjør dette).
- **Minimalt med tekst.** Figur først, deretter én kort forklaring. Tekst skal støtte figuren.
- **Bevegelse i selve arrayet.** Vis elementene som flyttes, med én pil per flytting og et tydelig hull.
- **Dynamiske fyllfarger.** Fargen følger rollen i det aktuelle steget, og oppdateres i hvert steg.
- **Mac-kodevindu.** Kode vises i et mørkt vindu med tre prikker og linjenumre. Aktiv linje er markert.
- **Sammenheng.** Aktiv kodelinje, illustrasjon, variabelpanel og forklaring viser det samme steget.
- **Lys og mørk modus.** Alt må fungere i begge, og mørke kodevinduer er mørke i begge.

## Tallbokser (`src/data/tdt4120-forelesninger/shared/felles-tallboks.tsx`)

Bruk den samme komponenten overalt: i illustrasjoner, variabelpaneler, utregninger og forklaringer.

| Komponent | Bruk |
|---|---|
| `ValueBox` | Verdi (firkant med tykk ramme) eller indeks (`shape="index"`, avrundet piller). |
| `IndexLabel` | Etikett og indeksverdi, for eksempel `i` og `2`. |
| `TB_ROLE` | Farger per rolle: `key` lilla, `i` blå, `j` oransje, `sorted` grønn, `neutral` nøytral, `muted` for tomme plasser. |

- **Verdier er firkanter.** Indekser er piller. Dermed forveksles aldri en indeks med en verdi i arrayet.
- **Samme farge overalt.** `key` er lilla, `j` og elementet som sammenlignes er oransje, `i` er blå, og
  ferdigsortert del er grønn. Fargene bruker forelesningens variabelfarger (`--purple`, `--orange`, `--blue`, `--green`).
  De er justert for mørk modus.
- **Tallene i tekst.** Skriv `{{key:1}}`, `{{i:2}}`, `{{j:1}}`, `{{Aact:3}}` (element som sammenlignes) eller `{{A:3}}`
  (vanlig element) i tekstene. `rich()` i referansen gjør dem om til tallbokser. Variabelnavn skrives som farget tekst.

## Kodevindu (`lec1-mac-kode.tsx`)

- `MacKode` tar `lines`, `active` (aktive linjer), `next` (neste hopp med `ja`/`nei`) og `maxH`.
- Vinduet er alltid mørkt. `WIN_VARS` setter lyse variabelfarger inne i vinduet.
- Variabelnavn får sin farge fra `VAR_COLOR`. Nøkkelord vises i fet skrift.

## Mønster for animasjon

- Hvert element har nøkkelen sin verdi. Elementet beholder nøkkelen gjennom alle steg, så det glir ved endring av `left`.
- Hullet har fast nøkkel, så det også glir.
- Flytting vises med en bue fra kilde til mål, med teksten `flytt` over.
- Rammer og markører har god luft rundt seg. Sjekk at ingen kuttes i noen steg (se under).

## Kontroll før commit

1. Gå gjennom alle steg, og kontroller at ingen piler, etiketter, rammer eller markører kuttes.
2. Sjekk lys og mørk modus.
3. Sjekk på Mac-bredde og iPad-bredde.
4. Sjekk at aktiv kodelinje, illustrasjon og forklaring viser samme steg.
5. Sjekk at tallene i tallbokser har samme farge i figur, panel, utregning og forklaring.
