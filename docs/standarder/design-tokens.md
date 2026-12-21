# Designtokens og stiler

Denne siden beskriver hvordan farger, typografi, avstander, radius og breakpoints brukes i Teorem. Målet er at ny CSS
kan gjøres uten å lete i gamle verdier, og at eksisterende design holdes uendret.

## Fargelag

Produktfargene ligger i `src/styles/theme.css`. Kommentaren øverst i filen er kilden for lagene:

| Lag | Hvor | Bruk |
|---|---|---|
| `--app-*` | `src/styles/theme.css` | Produktfarger. Lyse verdier på `:root`, mørke verdier under `:root[data-theme="dark"]`. Bruk disse i ny CSS. |
| `--theme-*` | `src/styles/theme.css` | Bro for eldre komponenter i mørkt tema. Den lyse fargen står i `var()`-fallbacken. Ikke legg til nye. |
| `.fl-root` | `src/data/tdt4120-forelesninger/forelesninger.css` | Forelesningssider: egne navn (`--bg`, `--surface`, `--fg`, `--muted`, `--line`) og fagets pedagogiske palett. |
| Fagfarger | Fagets egne filer | Pedagogisk fargekoding i figurer og simuleringer. Beholdes som den er. |

Tema settes av `ThemeProvider` (`data-theme` på `<html>`). Mørke regler ligger i `theme.css`.

## Typografi

- Skriftstørrelser er `rem`. De vanligste trinnene er 0.8, 0.85, 0.9, 0.95 og 1rem, samt 1.2rem til overskrifter.
  Bruk disse i ny CSS.
- Eksisterende skriftstørrelser (over 100 ulike verdier) endres ikke uten visuell kontroll.

## Avstander og radius

- Avstander i `px`. De vanligste verdiene er 4, 6, 8, 10, 12, 14, 16, 20 og 24 px.
- Radius: 6, 8, 10, 12, 14 og 16 px for kort og knapper. `999px` brukes for piller, og `50%` for sirkler.

## Breakpoints

Det finnes over 40 ulike `max-width`- og `min-width`-verdier i dagens CSS. Den vanligste er 700px, deretter 600px og
900px. Ny CSS bruker `600px` for smal skjerm og `900px` for nettbrett. Eksisterende breakpoints endres bare etter
visuell kontroll på begge breakpoint-sidene.

## `!important`

Det er omtrent 60 forekomster. De fleste er bevisste:

- overstyring av `style=`-verdier i figurer (for eksempel KaTeX og forelesningsfigurer)
- posisjon satt av JavaScript (for eksempel menyer)
- utskrift, redusert bevegelse og `[hidden]`

Ny CSS bruker ikke `!important` for å vinne over en annen regel. Gi regelen høyere spesifisitet i stedet, slik
`.footer-content .footer-copy` gjør.

## Inline-stiler

Inline-stiler beholdes der verdien er dynamisk eller hører til figuren: koordinater i SVG, farger fra data og
posisjon som beregnes i nettleseren. Statisk layout i React skrives som klasser i CSS.

## Kontroll ved endring

Endringer i stiler sjekkes i lyst og mørkt tema, på desktop og mobil. Beskriv hva som ble sjekket i PR-en.
