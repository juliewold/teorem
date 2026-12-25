# Designtokens og stiler

Denne siden beskriver hvordan farger, typografi, avstander, radius og breakpoints brukes i Teorem. Målet er at ny CSS
kan gjøres uten å lete i gamle verdier, og at eksisterende design holdes uendret.

## Filer

| Fil | Innhold |
|---|---|
| `src/styles/tokens.css` | Alle felles verdier, med lys og mørk verdi. Eneste sted for nye felles farger. |
| `src/styles/base.css` | Grunnstil for `body` og noen få felles klasser. |
| `src/styles/layout.css` | Ytre bredde og marger for sider (`.site-container`, `.page-container`, `.site-workspace`). |
| `src/styles/theme.css` | Mørkt tema for overskrifter og inndatafelt. Ingen komponenter. |

`main.tsx` laster tokens og grunnstil før appen, og layout og tema etter den. Rekkefølgen har betydning.

## Farger

| Lag | Bruk |
|---|---|
| `--app-*` | Produktfarger. Bruk alltid disse i komponenter og sider, aldri hex. |
| `--theme-*` | Bro bare for undervisningsinnhold og vurderingsfarger på flashcards: `var(--theme-soft, #f5f3ff)` beholder den lyse fargen. Grensesnittet bruker `--app-*`. |
| `.fl-root` (`src/components/lecture/forelesninger.css`) | Forelesningssider: egne navn (`--bg`, `--surface`, `--fg`, `--muted`, `--line`) og fagets pedagogiske palett. |
| Fagfarger | Pedagogisk fargekoding i figurer, pseudokode og simuleringer. Holdes adskilt fra produktfargene, slik at en endring i grensesnittet aldri endrer hva en farge betyr. |

| Rolle | Token |
|---|---|
| Side, kort, hevet flate, peker over | `--app-background`, `--app-surface`, `--app-surface-raised`, `--app-surface-hover` |
| Dempet flate, inndatafelt | `--app-soft`, `--app-input` |
| Tekst og dempet tekst | `--app-text`, `--app-muted` |
| Linjer og kontroller | `--app-border`, `--app-control-border`, `--app-field-border` (skjemafelt, minst 3:1) |
| Lenker, markert tekst og fokus | `--app-accent` |
| Fremdrift, ikoner, streker og store overskrifter | `--app-accent-bright` (minst 3:1, ikke til vanlig tekst) |
| Flate bak noe som er valgt | `--app-accent-soft` |
| Fylt knapp | `--app-action` med `-hover`, og mørk tekst fra `--app-on-action` |
| Sletteknapp | `--app-danger-action` med `-hover`, og `--app-on-danger-action` til teksten |
| Feil, suksess, advarsel | `--app-danger-*`, `--app-success-*`, `--app-warning-*` med `text` og `surface` |

Profilfargen er den myke lillaen fra logoen, `#b38bf3`. Den er lik i begge temaer og brukes bare i fylte flater med mørk tekst,
aldri til tekst på lys bakgrunn (2,7:1). Der brukes `--app-accent`, som er en mørkere nyanse av samme farge. Siden har
et svakt lilla skjær, kort og innholdsflater er hvite, og i mørkt tema har alle flater et diskret lilla skjær. Et nytt token krever minst tre reelle bruk og en verdi i begge temaer.

### Fargepaletten

Godkjent palett. Verdiene står i `tokens.css`, og tabellen oppdateres sammen med dem.

| Bruk | Token | Lys | Mørk |
| --- | --- | --- | --- |
| Side | `--app-background` | `#fbf7ff` | `#211d2a` |
| Kort og innholdsflate | `--app-surface` | `#ffffff` | `#2b2636` |
| Hevet flate | `--app-surface-raised` | `#fcfafe` | `#342e41` |
| Peker over | `--app-surface-hover` | `#eee9f5` | `#40384f` |
| Dempet flate | `--app-soft` | `#f4f0f9` | `#372f45` |
| Inndatafelt | `--app-input` | `#ffffff` | `#252030` |
| Tekst | `--app-text` | `#1f1d24` | `#eeedf1` |
| Dempet tekst | `--app-muted` | `#625f6a` | `#bdb7c8` |
| Skillelinje | `--app-border` | `#e6e1ec` | `#40394c` |
| Kontroll | `--app-control-border` | `#b6b0c0` | `#7d758c` |
| Skjemafelt | `--app-field-border` | `#8b8496` | `#928aa1` |
| Lenke og aktiv tekst | `--app-accent` | `#7049b8` | `#c6a8fa` |
| Fremdrift og ikon | `--app-accent-bright` | `#9870df` | `#b38bf3` |
| Valgt flate | `--app-accent-soft` | `#f2ecfd` | `#46386a` |
| Fylt knapp | `--app-action` | `#b38bf3` | `#b38bf3` |
| Fylt knapp, peker over | `--app-action-hover` | `#a57be8` | `#a57be8` |
| Tekst på fylt knapp | `--app-on-action` | `#1f1d24` | `#1f1d24` |

Kontrastkrav: tekst minst 4,5:1, stor tekst, skjemafelt og fokus minst 3:1. Fagfargene ligger i `SubjectCard.css`, med en mørkere tekstfarge
i lyst tema og en lysere i mørkt.

Tema står i `data-theme` på `<html>`. Et kort skript i `index.html` setter det før første visning, slik at en mørk side
ikke starter lys. Deretter eier `ThemeProvider` verdien. 

En komponent som bruker `--app-*`, trenger ingen mørke regler. Når mørkt tema må ha en annen rolle enn lyst, for eksempel
en hevet flate, står regelen `[data-theme="dark"] .komponent` nederst i komponentens eget stilark. En test hindrer at
komponenter legges inn i `theme.css`.

## Typografi

- Skriften er Inter (`--font-sans`), i grensesnittet og i undervisningen. Filene ligger i `public/fonts/inter/`, og
  `src/styles/fonts.css` laster dem. Kode, matematikk og Google-knappen har egne skrifter.
- Bokstavavstand på overskrifter: `--tracking-heading`, og `--tracking-display` på hovedoverskriften på forsiden. Inter
  strammer selv inn stor tekst, så verdiene er små.
- I undervisningsfigurer skiller 600 mot 400 det aktive fra resten. 600 mot 500 er for svakt. Bruk også farge eller ramme.
- Størrelser: `--text-12`, `-13`, `-14`, `-15`, `-16`, `-18`, `-20`, `-24` og `-32`. Tallet er px ved vanlig tekststørrelse.
  Verdiene er `rem`, så teksten følger størrelsen brukeren har valgt i nettleseren.
- 14 og 15 er for kontroller og hjelpetekst, 16 for brødtekst, 18–24 for overskrifter i kort og seksjoner, og 32 for sidetittel.
  12 er den minste størrelsen.
- Sidetittelen bruker `--text-title`: 32 px, og 28 px på mobil. Seksjonsoverskrifter er 20. Standardene ligger i
  `src/styles/base.css`, så en side trenger ikke egne størrelser.
- Tre vekter: `--weight-regular` (400) for løpende tekst, `--weight-medium` (500) for kontroller, merkelapper, fagkoder og
  titler som gjentas i kort og rader, og `--weight-semibold` (600) for overskrifter, hovedknapper og utheving. Ingen
  stilark bruker tall eller tyngre vekter.
- Leksjoner, notatinnhold og eksamensnotater har egne størrelser. De endres ikke som del av grensesnittet.

## Farger i undervisningen

Rollefargene hører til undervisningen og er atskilt fra produktets farger, men de bruker de samme temavariablene. Et fag får ikke et
eget fargesystem. Velg farge etter flaten teksten står på:

| Flate | Farge |
|---|---|
| Siden, et kort eller en tabell (følger temaet) | En variabel som følger temaet: `--fg` og `--muted`, `--v-*`, `--c10-*` til `--c13-*` i TDT4120 og `side` fra `rolleStil` i TDT4160 |
| Pastellbrikke, gul boks eller hvit brikke (lys i begge temaer) | Fast, mørk farge: `tekst` fra `rolleStil`, `PASTELL_TEKST` for nøytral tekst, eller den lyse varianten av rollefargen |
| Kodevindu (mørkt i begge temaer) | Den mørke varianten av rollefargen |

- Kravet er 4,5:1 for vanlig tekst og 3:1 for stor tekst, i begge temaer.
- Har en rolle en egen lys verdi som skal bevares, brukes broen `var(--theme-v-x, <lys farge>)`. Variablene er bare satt i mørkt tema,
  i `forelesninger.css`. Klassen `lys-flate` slår broen av inne i den gule boksen.
- Farger i formler lages med `formulaColour(variabel, lys farge)` fra `components/common/MathText/texToHtml`. Formelen følger da temaet
  uten å tegnes på nytt. Ikke skriv hex rett inn i LaTeX i ny kode.
- Sett tekstfargen i SVG med `style={{ fill: … }}`. Attributtet `fill` på tekst blir overstyrt av `forelesninger.css`.

## Avstander

- `margin`, `padding` og `gap` bruker `--space-4`, `-8`, `-12`, `-16`, `-24`, `-32` eller `-48`. Tallet er størrelsen i px.
- Halvtrinnene `--space-2`, `-6`, `-10` og `-14` er for små deler, som merker, ikonknapper og tette lister.
- Noen eldre regler har fortsatt 20, 28 eller 40 px. De ligger mer enn 2 px fra et trinn, og flyttes bare når siden likevel
  endres. Ny kode bruker 16 eller 24, 24 eller 32, og 32 eller 48.

## Sideramme

- `src/styles/layout.css` eier `.page-container`, `.page-label`, `.page-description` og `.back-link`. Alle sidestilark er
  globale, så en side avgrenser egne regler med sin egen klasse.
- Siden er en `<main className="page-container">`. Rammen gir marg og luft over og under. Siden setter ikke dette selv.
- Sidemargen (`--site-gutter`) er 40 px på desktop, 24 px fra 1100 px og ned, og 16 px på mobil. Navbar, footer og sider deler den.
- Tre bredder: oversikter bruker full bredde (`--site-max-width`, 1440 px), arbeidssider i én spalte
  `--page-width-reading` (880 px), og løpende tekst `--page-width-text` (760 px).
- Fagkort (`.subject-card-grid`) ligger i høyst fire kolonner, også når rammen er bredere.
- Undervisningen har én layout for alle fag, i `LectureLayout.css`: sidemeny på 280 px, kolonne på 60rem og brødtekst på
  46rem. En simulering som står alene i temaet, kan bli opptil 70rem. Fagene overstyrer ikke dette.
- Navbaren er lik på alle sider. En side tilpasser seg navbarens ramme (`--site-max-width`, `--site-gutter`), aldri omvendt.

## Hjørner, skygger og lag

| Token | Bruk |
|---|---|
| `--radius-4`, `-6`, `-8` | Merker, små felt og detaljer |
| `--radius-10` | Knapper og andre kontroller |
| `--radius-12` | Valg, rader og menyer |
| `--radius-16` | Kort og paneler |
| `--radius-20`, `-24` | Dialoger og innloggingskortet |
| `--radius-pill` | Piller. Sirkler bruker `50%`. |
| `--app-shadow-card`, `-raised`, `-floating` | Bare det som ligger over siden: verktøylinjer, menyer og flytende paneler. Kort har ramme, ikke skygge. |
| `--layer-sticky`, `-panel`, `-topbar`, `-menu`, `-popover` | `z-index`, fra siden og opp. Dialoger trenger ingen. Tallene 1–5 er for rekkefølge inne i én komponent. |

Undervisningsinnhold (forelesninger, leksjoner, notatinnhold og figurer) har egne mål og følger ikke skalaen.

## Breakpoints

Det finnes over 40 ulike `max-width`- og `min-width`-verdier i dagens CSS. Den vanligste er 700px, deretter 600px og
900px. Ny CSS bruker `480px`, `600px`, `900px` og `1100px`. Eksisterende breakpoints endres bare etter
visuell kontroll på begge breakpoint-sidene.

## `!important`

Forekomstene som er igjen, er stort sett bevisste:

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
| Pseudokode i kodevindu | `PseudocodeWindow` i `components/lesson/PseudocodeWindow` | `--pseudocode-*`, mørkt i begge temaer |
| Pseudokode i tekst | `colorPseudo` i `components/lesson/pseudocode` | variabler, nøkkelord og kommentarer får egne klasser |

All LaTeX går gjennom `components/common/MathText/texToHtml`. Ikke kall `katex` direkte andre steder, bortsett fra i
formeldialogen, som trenger feilmeldingen. `tests/text-rendering.test.mjs` låser formatene og HTML-en de gir.

## Komponenter

Felles komponenter ligger i `src/components/ui/`. Bruk dem i stedet for å lage en ny knapp, dialog eller feilboks.

| Komponent | Bruk |
| --- | --- |
| `Button` | `primary` (hovedhandling), `quiet` (alt annet), `danger` (bekrefter sletting), `dangerSoft` (åpner bekreftelsen). 44 px, eller 36 px med `size="small"` i lister og verktøylinjer. |
| `buttonClass()` | Samme utseende på lenker: `<Link className={buttonClass("primary")}>` |
| `IconButton` | Knapp med bare et ikon. `label` er påkrevd og leses opp. |
| `Dialog`, `DialogActions` | Alle dialoger. Vis den bare mens den er åpen. `busy` hindrer lukking under lagring. Uten `onClose` må brukeren velge. |
| `Field` | Ledetekst rundt ett inndatafelt, med valgfri `hint`. Klassen `ui-form` gir avstand mellom felt. |
| `Choice`, `ChoiceGroup` | Rektangulære valg: radioknapper med `name`, ellers avkryssing. |
| `Alert` | Melding om feil, suksess, advarsel eller informasjon (`tone`). Feil leses opp med en gang. |

- `Dialog` bruker nettleserens `<dialog>`: fokus holdes inne, Escape og klikk utenfor lukker, og fokus går tilbake til knappen.
  Merk feltet som skal ha fokus først, med `data-autofocus`. Åpnes dialogen fra en meny som forsvinner, flyttes fokus til
  menyknappen først.
- Fylt lilla er for den viktigste handlingen i en visning. En knapp som gjentas i en liste, er `quiet`.
- Ikon i en knapp får størrelse fra knappen. Det står foran teksten, og bare pil videre står etter.
- Et lite sett knapper der én er valgt, bruker `quiet` med `is-selected` og `aria-pressed`.
- Hovedhandlingen står sist i `DialogActions`. På mobil ligger den øverst.
- Egne klasser på en felles komponent brukes til plassering, ikke til ny farge, høyde eller avrunding.
- En ny felles komponent krever minst tre reelle bruk.

`tests/ui-components.test.mjs` sjekker HTML-en og at dialoger bruker den felles komponenten.

## Kort og paneler

`src/styles/card.css` eier rammen: flate, tynn ramme, hjørner og luft. Det er klasser og ikke en React-komponent, fordi
innholdet er ulikt. Siden bestemmer bare oppsettet inni.

| Klasse | Bruk |
| --- | --- |
| `ui-card` | Én ting i en liste eller et rutenett. Er kortet en lenke eller knapp, blir rammen og flaten litt tydeligere under pekeren. |
| `ui-card-link` | Hovedlenken i et kort som også har andre kontroller. Kortet reagerer på pekeren som over. |
| `ui-panel` | En avgrenset del av siden |
| `ui-rows` | En liste inne i et panel, med linjer mellom radene |

- Et panel inneholder ikke nye kort. Bruk `ui-rows`, en linje eller luft. Valg brukeren kan klikke på, beholder rammen.
- Kort løfter seg ikke, får ikke skygge og får ikke understreket tittel under pekeren.
- Fagfarge settes på venstre kant eller ikonet i komponentens eget stilark.
- Undervisningsinnhold, eksamensoppgaver og læringskort har egne rammer og bruker ikke disse klassene.

## Hvor stiler og logikk hører hjemme

- En side importerer bare sitt eget stilark. Trenger to sider samme regel, hører den til komponenten de deler.
- Felles komponenter importerer ikke fra `src/pages/`, og ikke innhold fra ett fag. Fagets innhold oppgis i fagmodulen
  (`src/subjects/<id>/subject.ts`) og lastes ved behov, for eksempel `exams` og `flashcards.learningCard`.
- Fjernes en selektor fra `:is(...)`, kan prioriteten til hele regelen endres. Sammenlign bilder etterpå.

`tests/design-debt.test.mjs` sjekker de to første punktene.

## Kontroll ved endring

`tests/theme-light-regression.mjs` regner ut de faktiske lyse verdiene i utvalgte stilark og sammenligner dem med
`tests/theme-light-baseline.json`. Å flytte en farge til et token med samme verdi er ikke en endring. Etter en endring som er
kontrollert visuelt, oppdateres bare de berørte filene med `--update <fil>`.

`tests/design-debt.test.mjs` teller hex-farger utenfor `src/styles/`, andre breakpoints enn standarden, verdier utenfor skalaene, `!important`,
filer med `@ts-nocheck`, sidestilark brukt av andre sider og komponenter som importerer fra sider. Tallene kan bare gå ned.
Senk grensen når en endring fjerner noe, og hev den aldri for å få testen grønn.

Endringer i stiler sjekkes i lyst og mørkt tema, på desktop og mobil. Beskriv hva som ble sjekket i PR-en.

### Visuell verifisering ved ombygging

Identisk HTML betyr ikke identisk utseende. Stiler ligger i egne filer, og HTML-sammenligning ser ikke dem. Gjelder for hele Teorem, ikke bare ett fag.

- En ombygging som skal bevare design kontrolleres visuelt før og etter, i både lyst og mørkt tema. Velg sider med kodeblokker, tabeller, illustrasjoner og interaktive komponenter.
- Tester skal sjekke utseende og funksjon, ikke bare identisk HTML. Der det er praktisk: en test som bekrefter at en stil faktisk er lastet og gir regler.
- Nettlesertester skal ikke importere stilark for hånd når produksjonskoden selv laster dem. Oppsettet skal bruke samme inngang som produksjon, ellers skjuler det feil som bare vises i produksjon.
- Et stilark som ingen kildefil importerer, er en feil. Fagets egne stilark legges i `styles` i `subject.ts`.
- Etter deploy: kontroller at produksjonsbygget serverer riktig entry-fil og at stilark-chunkene svarer med forventede regler.

Lærdommen kommer fra ITGK, der produksjonen mistet alle forelesningsstiler etter en ombygging som bare var HTML-kontrollert (PR #420).
