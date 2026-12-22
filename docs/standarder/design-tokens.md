# Designtokens og stiler

Denne siden beskriver hvordan farger, typografi, avstander, radius og breakpoints brukes i Teorem. Målet er at ny CSS
kan gjøres uten å lete i gamle verdier, og at eksisterende design holdes uendret.

## Fargelag

Produktfargene ligger i `src/styles/theme.css`. Kommentaren øverst i filen er kilden for lagene:

| Lag | Hvor | Bruk |
|---|---|---|
| `--app-*` | `src/styles/theme.css` | Produktfarger. Lyse verdier på `:root`, mørke verdier under `:root[data-theme="dark"]`. Bruk disse i ny CSS. |
| `--theme-*` | `src/styles/theme.css` | Bro for eldre komponenter i mørkt tema. Den lyse fargen står i `var()`-fallbacken. Ikke legg til nye. |
| `.fl-root` | `src/components/lecture/forelesninger.css` | Forelesningssider: egne navn (`--bg`, `--surface`, `--fg`, `--muted`, `--line`) og fagets pedagogiske palett. |
| Fagfarger | Fagets egne filer | Pedagogisk fargekoding i figurer og simuleringer. Beholdes som den er. |

Tema står i `data-theme` på `<html>`. Et kort skript i `index.html` setter det før første visning, slik at en mørk side
ikke starter lys. Deretter eier `ThemeProvider` verdien. Mørke regler ligger i `theme.css`.

## Typografi

- Skriften er `system-ui`. Ingen skriftfil lastes ned, bortsett fra Google Sans på Google-knappen.
- Skriftstørrelser er `rem`. De vanligste trinnene er 0.8, 0.85, 0.9, 0.95 og 1rem, samt 1.2rem til overskrifter.
  Bruk disse i ny CSS.
- Eksisterende skriftstørrelser (over 100 ulike verdier) endres ikke uten visuell kontroll.

## Avstander og radius

- Avstander i `px`. De vanligste verdiene er 4, 6, 8, 10, 12, 14, 16, 20 og 24 px.
- Radius: 6, 8, 10, 12, 14 og 16 px for kort og knapper. `999px` brukes for piller, og `50%` for sirkler.

## Breakpoints

Det finnes over 40 ulike `max-width`- og `min-width`-verdier i dagens CSS. Den vanligste er 700px, deretter 600px og
900px. Ny CSS bruker `480px`, `600px`, `900px` og `1100px`. Eksisterende breakpoints endres bare etter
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

## Tekst og formler

| Innhold | Bruk | Format |
| --- | --- | --- |
| Tekst med formler | `components/common/MathText/MathText` | `$…$`, `$$…$$`, `\(…\)`, `\[…\]` |
| Én formel | `components/common/MathText/Latex` | ren LaTeX uten `$` |
| Flashcards og læringsnotater | `components/common/RichText/RichText` | som `MathText`, pluss `**fet**`, `*kursiv*` og lister. `code` slår på `` `kode` `` |
| Forelesninger og eksamenskort i TDT4120 | `rt` i `components/lesson/teachingText` | `[[farge:tekst]]`, `{{rolle:verdi}}`, `$…$`, `w_i`, `G^T` |
| Verdiboks og formel i JSX | `components/lesson/ValueBox` og `TeX` | rollen bestemmer fargen |
| Pseudokode | `colorPseudo` i `components/lesson/pseudocode` | variabler, nøkkelord og kommentarer får egne klasser |

All LaTeX går gjennom `components/common/MathText/texToHtml`. Ikke kall `katex` direkte andre steder, bortsett fra i
formeldialogen, som trenger feilmeldingen. `tests/text-rendering.test.mjs` låser formatene og HTML-en de gir.

## Kontroll ved endring

`tests/design-debt.test.mjs` teller hex-farger utenfor `src/styles/`, andre breakpoints enn standarden, `!important`,
filer med `@ts-nocheck`, sidestilark brukt av andre sider og komponenter som importerer fra sider. Tallene kan bare gå ned.
Senk grensen når en endring fjerner noe, og hev den aldri for å få testen grønn.

Endringer i stiler sjekkes i lyst og mørkt tema, på desktop og mobil. Beskriv hva som ble sjekket i PR-en.
