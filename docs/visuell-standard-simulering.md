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

## Erfaringer fra Binærsøk, Merge-Sort og Quicksort (2026-11-29)

Dette er den visuelle standarden for alle senere simuleringer. Den bygger på Insertion-Sort (referanse), Binærsøk, Merge-Sort, og Quicksort og Randomized-Quicksort.

**Eksempel og figur**
- Bruk det minste og enkleste eksemplet som viser alle viktige egenskaper. Fire elementer er ofte nok (Merge-Sort, Quicksort).
- Prioriter store, tydelige tallbokser fremfor store datasett.
- Behold trestrukturen der den viser algoritmens natur (Merge-Sort, Quicksort). Foreldrenoder og historikk beholdes, men tones ned.
- Ikke vis tomme datastrukturer før de tas i bruk. L og R vises bare når de brukes.

**Farger styrer oppmerksomheten**
- Sterke fyllfarger brukes bare på elementene og delarrayet som behandles i det aktuelle steget.
- Tidligere og inaktive delarrayer blir nøytrale gråtoner (`idle`), men beholdes i treet.
- Grønt fyll brukes på ferdigsorterte elementer, ikke bare grønne rammer.
- Ikke bruk en farge bare fordi et element tidligere hadde en bestemt rolle.

**Faste variabelfarger** (samme i kode, figur, variabelpanel og gul boks)
- Indekser i delarrayet: p brun, q turkis, r grønn.
- Indekser under flettingen og partisjonen: i blå, j oransje, k fuchsia.
- Pivot: x rosa.
- Halvdeler i Merge-Sort: L cyan, R rose.
- Små elementer (≤ x) er blå fyll, store elementer (> x) er rosa fyll i Quicksort.

**Indekser og verdier**
- Indekser vises som runde piller. Verdier vises som firkanter.
- Pekere (p, q, r, i, j, k) står som piller over cellen, med en stilk ned til tallboksen.
- Absolutte indekser vises under cellene, slik at det er tydelig hvor elementene står i hele arrayet.
- Bytter vises med en bue under cellene, med etiketten «bytt».

**Pseudokode og forklaring**
- Mac-kodevinduet beholdes. Hele pseudokoden vises samtidig med figuren, uten scrolling mellom dem. På iPad i liggende format og på Mac er figur og kode side om side. I portrett kommer kodevinduet under figuren, og figuren får full bredde.
- Den gule boksen har en kort overskrift, fargekodet sammenligning eller utregning, resultatet, og én setning ved behov. Det som allerede vises i figuren eller variabelpanelet, gjentas ikke.
- Variabelpanelet viser bare variablene som brukes i steget. Når to kall grupperes i ett steg, merkes verdiene med hvilket kall de tilhører.

**Steg**
- Ett steg per sammenligning, der sammenligningen og flyttingen vises sammen. Unngå mikrosteg uten pedagogisk verdi.
- Pseudokode, figur, variabelpanel og forklaring skal vise samme tilstand i alle steg.

**Ekstern kontroll**
- Undersøk gode eksterne visualiseringer før du bygger. Studer de faktiske visualiseringene, ikke bare beskrivelser av dem.
- Bruk dem som inspirasjon, ikke som fasit for valg av eksempel.

---

## Felles standard etter godkjenning (2026-11-29)

Dette er referansen for neste chat. Insertion-Sort, Binærsøk, Merge-Sort, Quicksort og Randomized-Quicksort er godkjent. Designet skal ikke endres uten grunn. Kildene er `forelesning-01/lec1-insertion-sim.tsx`, `forelesning-03/lec3-bsok.tsx`, `lec3-msort.tsx`, `lec3-qsort.tsx`, og `lec3-rectree.tsx` for rekursjonstrær og masterteoremet.

**1. Én rolle, én farge.** Samme element har samme farge, ramme, fyll og tallfarge i hele steget: figur, pilene, variabelpanelet og den gule boksen. Fargene er faste:
- i blå, j oransje, x (pivot) rosa, p brun, q turkis, r grønn, k fuchsia, L cyan, R rose.
- Større enn x er fiolett (`#7c3aed`). Ferdig er grønt. Ikke undersøkt er grått og stiplet.
- Et element som skifter rolle etter et bytte får ny farge, og teksten sier hvilken plass det står på nå.

**2. Figuren.**
- Tallbokser er firkanter (`borderRadius` 8, 56 px). Indekser er piller under boksen. Pekere er piller over boksen, med en stilk ned.
- Verdiene i bytte-pilene er firkantede bokser med samme farge som rollen de har før bytte.
- Bytte-piler går fra cellen under indeksene. Pilen peker alltid mot målcellen. Labelene ligger på hver sin side av midten.
- Områder vises med rammer og en kort etikett inne i rammen: «≤ x», «> x», «ikke sett». Ingen permanent fargelegend.
- Markører står aldri inni en ramme. Rammen går ikke gjennom en markør eller en tallboks.
- Tidligere rader dempes til 0,42 opasitet. Når ingen rad er aktiv, dempes alle unntatt resultatet.

**3. Den gule boksen.**
- To linjer: én eq-linje med sammenligningen eller utregningen, og én txt-linje med konklusjonen og handlingen.
- Før og etter et bytte merkes eksplisitt: «Før bytt: …» og «Etter bytt: …».
- Tallene i boksen bruker samme farge og form som i figuren: `[[bi:…]]`, `[[bj:…]]`, `[[bx:…]]`, `[[bb:…]]` (fiolett), `[[bg:…]]` (ferdig).

**4. Layout for Mac og liggende iPad.**
- Hele simuleringen skal være synlig samtidig: figur, pseudokode, variabelpanel og forklaring. Det gjelder 1180×820 (iPad) og 1440×900 (Mac).
- Radavstand er 140 px når en forelderramme er 94 px lang. Med mindre avstand havner markørene på neste nivå i forelderens ramme.
- Figuren skaleres ned til 1,0, og den tar ikke mer plass enn den trenger. Lengre tekst i den gule boksen gir høyere kolonne, så holdes tellerne på samme linje som stegnummeret.
- Kontrollknappene har korte navn («Start», «Forrige», «Spill av», «Neste», «Siste») og står på én rad.

**5. Rekursjonstrær og masterteoremet** (`lec3-rectree.tsx`).
- Konkrete tall først: treet tegnes for n = 8 eller n = 5 før den generelle formelen.
- Farger følger lysarket: a blå (antall kall), b rød (størrelse), f(n) teal (kostnad), vannskillen n^(log_b a) fiolett, og summer per nivå og totalt grønne.
- Hvert nivå har én numerert linje med antall kall, størrelse, kostnad og sum. Stolpene viser kostnaden per nivå.
- Masterteoremet vises som tre kort. Hvert kort viser vannskillen med tall, sammenligningen med f(n), og kostnaden per nivå. Det forklarer hvorfor tilfellet velges, uten lange avsnitt.

**6. Kontroll før godkjenning.**
- Generatoren: kjør alle steg med `run-steps.mjs` og sjekk bånd (≤ x i små, > x i store), bytte-labelene mot verdiene i cellene før bytte, markører innenfor raden, og at resultatet er sortert.
- Nettleseren, alle steg: et skript måler overlapp mellom tallbokser, indekser, markører, etiketter og båndrammer, og om noe er kuttet utenfor figuren. Det kjøres for lys og mørk modus, på Mac og iPad. Ett visuelt gjennomsyn med skjermbilder i tillegg, på liggende iPad.
- Pseudokoden skal være den offisielle fra lysarkene (linjenumre og formuleringer), og den skal stemme med figuren i hvert steg.

**Erfaringer som ikke skal gjentas**
- Et lite overlapp kan skyldes en etikett som er for høy. Mål heller enn å gjette.
- En etikett som bare er for lang for et ett-cellers bånd, skal kortes ned, ikke flyttes utenfor båndet.
- Bytte-labels mellom naboceller må ligge på hver sin side av midten, ellers overlapper de.
- Et steg med to piler i samme celle kan skjule det ene tallet. Sjekk rekkefølgen i SVG-en.

**Automatisk overlappskontroll (forelesning 3).** Elementene i figuren merkes med `data-chk` (`cell`, `badge`, `marker`, `tag`, `arclabel`, `frame`). Et skript kjører alle steg, og sjekker tre ting:
- Ingen to tallbokser, indekser, markører, etiketter eller bue-etiketter overlapper.
- Ingen etikett ligger utenfor sitt bånd, og ingen båndramme krysser en tallboks eller en markør.
- Ingenting ligger utenfor figurens synlige flate.
Kjør det for lys og mørk modus, og for Mac og iPad. Skriptet er midlertidig, og slettes før commit.

## Erfaringer fra forelesning 4 (2026-11-29)

Disse er gjeldende for alle kommende forelesninger. Se også `docs/tdt4120-pedagogisk-standard.md`.

- **Kallstripen** (`CallHeader` i `lec4-felles.tsx`) står øverst i simuleringen, over figuren. Den har fem linjer: kall, input og parametere, variabler, idé og returnerer. Variabler i teksten skrives som `[[K:tekst]]` og får samme farge som i variabelpanelet. Kallstripen er kompakt: ingen figur eller seksjon ekstra.
- **Variabelpanelet** viser navn, verdi og en kort forklaring (`desc`) der variabelen brukes.
- **Mac-kodevinduets tittel** er algoritmens navn. Den gule linjen er steget som vises.
- **Gule bokser:** `{{K:verdi}}` er en tallboks i variabelens farge, og `{{pK:verdi}}` er en indeks-pille. Formler i eq-linjen får automatisk farge for variablene, mens vanlig tekst bare får bokser der det er merket.
- **Tallbokser og indeks** er de samme i figur, variabelpanel, formel og gul boks. Verdier er firkanter, indekser er piller.
- **Like verdier** merkes med ′ (for eksempel 2′), slik at stabilitet kan vises.
- **Beslutningstre:** ingen Mac-kodevindu. Hver node viser de tallene som sammenlignes, og den følgte stien er uthevet.
- **Kontroll før commit** (i tillegg til punktene over): overlapp- og kuttkontroll for alle steg i lys og mørk modus, på 1180 × 820 og 1440 × 900. Kontrollen gjøres med et midlertidig skript, og det slettes før commit.

## Erfaringer fra forelesning 5 (2026-11-29): gjelder alle kommende forelesninger

- **Trenoder er runde** (sirkler). Arrayelementer er firkantede bokser. Indekser er avrundede piller. Poster som viser flere pekerfelt kan være rektangulære. Dette gjelder alle trær, også binære søketrær og hauger.
- **Samme element har samme farger i tre og array:** fyll, rammefarge og tallfarge er identiske for samme element i figuren over.
- **Pseudokoden vises uten scrolling**, og simuleringen med pseudokode og variabelpanel skal være synlig samtidig på liggende iPad (1180 × 820). Mål høyden av hele simuleringen etter at introduksjonen er flyttet ut.
- **Linjer som hører sammen** vises i ett steg (flere aktive linjer i pseudokoden).
- **Pekerfigurer** bruker fargematchende piler fra feltet til noden det peker på. Pekere står i rektangulære poster.
- **Figurer for statiske begreper** er små og ved siden av hverandre, med samme tre i alle. Hver figur fremhever ett begrep.

## Fargematching og visuell kontroll (forelesning 5, 2026-11-29): obligatorisk for alle kommende forelesninger

**Referansen** er Insertion-Sort i forelesning 1 (tema 4), på den faktiske nettsiden. Der har `key` lilla farge i pseudokoden, variabelpanelet, figuren og den gule boksen, og `i` og `j` har sine egne farger i alle fire.

**Én farge per variabel.** Variabelnavnet bestemmer fargen. Samme farge brukes i:
- pseudokoden (kodevinduet),
- variabelpanelet,
- figuren (tallbokser, indekspiller og markører),
- den gule forklaringsboksen, også overskriften, sammenligninger, utregninger og tallbokser,
- algoritmeintroduksjonen på temasiden.

Fargene er de delte variablene `--v-*` (`shared/felles-farger.ts`), slik at de også fungerer i mørk modus. Forelesning 5 har denne tabellen, i `forelesning-05/lec5-farger.tsx`:

| Variabel | Farge | Variabel | Farge |
|---|---|---|---|
| `i` | blå | `key`, `z` | lilla |
| `l` | cyan | `x` | rosa |
| `r` | grønn | `y` | brun |
| `m` | gul-amber | `n` | skiferblå |
| `k` | fuchsia | `max` | turkis |

Tilstander i figuren: bytt er oransje (`--v-j`), og ferdig sortert er grønn (`--green`).

**Markører.** Når flere variabler peker på samme node eller plass, vises hver variabel med sin egen fargede markør, med navnet i variabelfargen. Indekser er piller, verdier er firkanter i tabellen og runde noder i treet.

**Gul boks.** Alle tall og variabler i forklaringen bruker samme farge og form som i figuren. Forklaringen er kort: én linje med sammenligning eller utregning, og én linje med handling eller svar. Ikke gjenta det som allerede står i sammenligningen.

**Steg.** Linjer som hører sammen i pseudokoden vises i samme steg. Ett steg viser nøyaktig det som skjer i figuren.

**Kontroll før godkjenning, for hvert steg i hver simulering:**
1. Automatisk fargekontroll: teksten i pseudokoden, variabelpanelet og markørene har samme farge som variabelen (lys og mørk modus).
2. Automatisk overlapp- og kuttkontroll i figuren.
3. Visuell kontroll i den faktiske nettsiden, i lys og mørk modus, på Mac-bredde og liggende iPad (1180 × 820), med skjermbilder av de vanskeligste stegene.
4. Faglig kontroll: pseudokodelinjen, variabelverdiene, figurens tilstand og den gule forklaringen stemmer i hvert steg.
5. Build, lint, tester og en ren konsollkontroll etter siste endring.

Generator-kontroll og automatiske tester er nyttige, men erstatter ikke visuell kontroll i nettleseren.

**Samlet fargestandard (variabler).** Se tabellen under «Fargematching og visuell kontroll (forelesning 5)». Den er den samme for alle forelesninger der variabelnavnene brukes. Ved nye variabler velges en farge fra de delte `--v-*`-variablene, og den dokumenteres i forelesningens farge-fil.

