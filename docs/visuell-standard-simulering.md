# Visuell standard for algoritmesimuleringer

Dette er den visuelle standarden for alle simuleringer i TDT4120-forelesningene. Pedagogiske regler står i
`docs/tdt4120-pedagogisk-standard.md`.

**Referansen** er Insertion-Sort i forelesning 1 (tema 4), `forelesning-01/lec1-insertion-sim.tsx`. Den åpnes på den faktiske
nettsiden før arbeidet starter. Standarden gjelder alle senere simuleringer. Hver algoritme får likevel en visualisering som
passer den. Bruk referansen, ikke kopier den rett av.

Standarden er samlet fra forelesning 1–6. Erfaringer er merket med forelesningen de kommer fra, slik at det er lett å se hvor
reglene kommer fra. Ny erfaring legges inn i riktig avsnitt.

## 1. Prinsipper

- **Store, tydelige figurer** som bruker tilgjengelig bredde. Smale skjermer skaleres ned, så ingenting kuttes (`FitFig`).
  En figur får sin naturlige bredde nær det den viser. Et tre uten cache trenger ikke 700 px (F6: 520 px).
- **Minimalt med tekst.** Figur først, deretter én kort forklaring.
- **Bevegelse i selve arrayet** (F1): elementene som flyttes, med én pil per flytting og et tydelig hull.
- **Dynamiske fyllfarger.** Fargen følger rollen i det aktuelle steget, og oppdateres i hvert steg.
- **Sammenheng.** Aktiv kodelinje, figur, variabelpanel og gul boks viser samme steg.
- **Lys og mørk modus.** Alt må fungere i begge. Bruk appens eget temaknapp. Kodevinduer er mørke i begge.

## 2. Layout

- **Hele simuleringen er synlig samtidig**: figur, pseudokode, variabelpanel og gul boks, på Mac 1440 × 900 og liggende iPad 1180 × 820.
  Under 820 px skjermbredde legges delene under hverandre (F6).
- **Figur til venstre** (bredere). Kodevindu, variabelpanel og gul boks til høyre. I forelesning 6 er dette `.sim6-grid` i
  `forelesning-06/lec6-felles.tsx`: `minmax(0, 1.5fr)` og `minmax(300px, 1fr)`.
- **Hele pseudokoden uten intern scrolling.** Ingen linjer fjernes eller forkortes. Lange linjer brytes, ikke kuttes (F5).
- **Kontrollknapper** har korte navn: «Start», «Forrige», «Spill av» / «Pause», «Neste», «Siste». De står på én rad, med
  en teller «Steg x/y» (F3, F6).
- **Tabeller og trær skaleres ned på iPad med egen bredde**: viewBox, `maxWidth: 100%` og `height: auto`. Ikke bare CSS-skalering
  av en for stor figur. Sjekk liggende iPad, ikke bare Mac. Ingen vannrett scrolling på 375 px (F6).
- **Radavstand** i trær: avstanden mellom nivåer er minst slik at en markør ikke havner i forelderens ramme. Ved forelderrammer på
  94 px brukes 140 px radavstand (F3).

## 3. Kodevindu

- **Mac-kodevindu**: mørkt i begge moduser, tre prikker, linjenumre. Tittelen er algoritmens navn, for eksempel
  `COUNTING-SORT(A, n, k)` (F1, F3).
- **Den gule linjen er steget som vises.** Linjer som hører sammen, vises i samme steg, med flere aktive linjer (F5).
- **Komponent:** `Mac5` fra `forelesning-05/lec5-mac.tsx` (F5, F6). Forelesning 1 og 3 bruker `MacKode` fra `lec1-mac-kode.tsx`.
  Samme prinsipp, begge er mørke.
- **Variabelfarger i koden** følger fargefilen for forelesningen (`VCODE`, `VCODE6`), slik at samme variabel har samme farge
  som i variabelpanelet.
- **Flere faser** (for eksempel fylling og utskrift) vises med alle linjer, og den gule linjen peker på riktig fase (F6).
- **Mal og konkret algoritme:** Der en generell mal brukes (FUNC′), skrives den konkrete versjonen. Eq-linjen sier hvilken mal
  den følger (F6).

## 4. Farger

**Én farge per variabel.** Samme variabel har samme farge i pseudokoden, variabelpanelet, figuren, markørene, den gule boksen og
algoritmeintroduksjonen. Fargene er delte `--v-*`-variabler (`shared/felles-farger.ts`), som også fungerer i mørk modus.

Hver forelesning har en fargefil: `forelesning-03/lec3-splitt-og-hersk-farger.tsx` (`MK`, `mc()`), `forelesning-05/lec5-farger.tsx`
(`VCOL`) og `forelesning-06/lec6-farger.tsx` (`VCOL6`). En ny variabel får en ledig farge fra `--v-*`, og legges inn i fargefilen.

### Variabelfarger på tvers av forelesninger

| Variabel | Farge | Brukt i | Variabel | Farge | Brukt i |
|---|---|---|---|---|---|
| `i` | blå | F1, F3, F5, F6 | `key`, `z` | lilla | F1, F5, F6 (cache) |
| `j` | oransje (aktivt steg) | F1, F3, F6 | `c` | lilla | F6 (LCS-tabellen) |
| `k` | fuchsia | F3, F4, F5 | `t` | fuchsia | F6 (kandidatverdi) |
| `p` | brun | F4, F6 (priser) | `q` | turkis | F3, F4 (peker), F6 (beste så langt) |
| `r` | grønn | F3, F4, F6 (tabellen) | `max` | turkis | F5 |
| `s` | gul-amber | F6 (valgt første bit) | `m` | gul-amber | F5 |
| `w` | gul | F6 (vekter) | `d` | gul | F4 |
| `v` | cyan | F6 (verdier) | `l` | cyan | F5 |
| `L` | cyan | F3 (venstre halvdel) | `R` | rose | F3 (høyre halvdel) |
| `b` | himmelblå | F6 (pilene) | `n`, `W` | skiferblå | F5, F6 (kapasitet, lengde) |
| `x` | rosa (pivot) | F3, F4, F5 | `X`, `x` | grønnturkis | F6 (tegnfølge) |
| `Y`, `y` | indigo | F6 (tegnfølge) | `B` | indigo | F4 |
| `A` | turkis | F4 | `A` | grønnturkis | F5 (tabell) |
| `C`, `K` | oliven | F4, F6 (ryggsekktabellen) | `y` | brun | F5 (tegnet) |

Avvik som er kjent og ikke rettet: se nederst. Forelesning 4 har `n` rosa og `A` turkis, og forelesning 6 har `x` grønnturkis.

**Forelesning 7** (2026-11-29, `forelesning-07/lec7-farger.tsx`, `VCOL7`): `A` grønnturkis (valgte aktiviteter), `k` fuchsia,
`m` gul-amber, `s` cyan (starttid), `f` indigo (sluttid), `i` blå, `n` skiferblå (antall tegn), `Q` oliven (køen), `x` rose
(første tre i Huffman), `y` lime (andre tre), `z` rosa (ny node), `freq` brun (frekvens), `rest` turkis (ledig plass), `verdi` grønn.
`x` er rose som i forelesning 3–5, og `n` er skiferblå som i forelesning 5 og 6.

**Forelesning 8** (2026-11-29, `forelesning-08/lec8-farger.tsx`, `VCOL8`): `u` blå (`--v-i`), `v` cyan (`--v-L`), `Q` oliven (`--v-C`),
`S` rose (`--v-R`), `d` oransje (`--v-j`), `f` fiolett (`--v-key`), `π` brun (`--v-p`), `time` fuchsia (`--v-k`), `s` grønnturkis
(`--v-A`), `p` skiferblå (`--v-z`) og resultatlisten grønn (`--v-r`). Kodevinduet bruker de mørke variantene av samme tokens (`WIN8`),
som i forelesning 7. Nodenes tilstand (hvit, grå, svart) er fyll på nodene, og er ikke en variabelfarge. Kantene klassifiseres med egne
farger: trekant grønn, bakoverkant rød, forover-kant cyan, kryss-kant lime, og aktiv kant gul.

### Regler for farger

- **Rolle og farge.** Samme rolle har samme farge. En ny rolle får en ledig farge, og den dokumenteres.
- **Farge styrer oppmerksomheten.** Sterke fyllfarger brukes bare på elementene og delarrayet som behandles i steget.
  Tidligere og inaktive delarrayer dempes (opasitet ca. 0,42, F3) og beholdes i treet, slik at historikken er synlig.
- **Ferdig** er grønt fyll, ikke bare grønn ramme (F3).
- **Ikke undersøkt** er grått og stiplet (F3).
- **Større enn x** er fiolett (`#7c3aed`) i quicksort (F3).
- **Ikke bruk en farge bare fordi et element tidligere hadde en bestemt rolle** (F3).
- **Like verdier** merkes med ′ (for eksempel 2′), slik at stabilitet kan vises (F4).
- **Masterteoremet** (F3): a blå, b rød, f(n) teal, vannskillen fiolett. Samme i alle figurer og formler.
- **Eksamenskortenes formler** (`xc`) bruker samme farger som figurene (`MK`) (F3).

## 5. Figur: tallbokser, piler og trær

**Tallbokser og indekser** (`shared/felles-tallboks.tsx`): `ValueBox`, `IndexLabel`, `TB_ROLE`. Brukes overalt: figur,
variabelpanel, utregning og gul boks.

- **Verdier er firkanter** (borderRadius 8, ca. 52–56 px). **Indekser er avrundede piller** under cellen.
  Pekere (p, q, r, i, j, k) er piller over cellen, med en stilk ned til tallboksen (F3).
- **Trenoder er runde** (sirkler). Arrayelementer er firkanter. Poster med flere pekerfelt er rektangulære (F5).
- **Tall i tekst** (gule bokser og kallstripen) bruker samme farge og form som i figuren. Markupen varierer mellom
  forelesningene: F3 bruker `[[bi:…]]`, F4 bruker `{{K:verdi}}` for tallbokser og `[[K:tekst]]` for variabler, og F6 bruker
  `lt6` i `lec6-farger.tsx`. Ny forelesning velger én av disse og bruker den konsekvent.
- **Absolutte indekser** vises under cellene, slik at det er tydelig hvor elementene står i hele arrayet (F3).
- **Ikke vis tomme datastrukturer før de tas i bruk.** L og R i merge sort vises først når de brukes (F3).

**Piler**

- Pilene går fra cellen som hentes, til cellen som beregnes, og peker alltid mot målcellen (F3, F6).
- **Piler i mellomrommet.** En pil går i mellomrommet mellom rader og kolonner, ikke over tall. Diagonale piler knekkes,
  og går ned i mellomrommet før de går inn i målet (F6).
- **Pilen får farge etter valget**, for eksempel blå for `i` (F6).
- **Rutenett:** celler har minst 20 px mellomrom, ellers er pilen for kort til å synes (F6).
- **Bytt** (F1, F3): en bue under cellene med etiketten «bytt». Verdiene i bytte-pilene er firkanter med rollens farge før bytte.
  Labelene ligger på hver sin side av midten. Et steg med to piler i samme celle kan skjule ett tall. Sjekk rekkefølgen i SVG-en (F3).

**Områder, etiketter og markører**

- **Områder** vises med rammer og en kort etikett inne i rammen, for eksempel «≤ x», «> x» og «ikke sett». Ingen permanent
  fargelegend hvis betydningen kan vises direkte (F3).
- **Markører står aldri inni en ramme**, og rammen går ikke gjennom en markør eller en tallboks (F3).
- **Etiketter ligger aldri oppå hverandre.** Radindekser vises én gang (F6).
- **Stav:** pris og rest under samme stav har hver sin side av kuttet (F6).
- **En etikett som er for lang for et ett-cellers bånd**, kortes ned, ikke flyttes utenfor båndet (F3).
- **Mål, ikke gjett.** Et lite overlapp skyldes ofte en etikett som er for høy (F3).
- **Verdier i trær** må ikke kollidere med andre elementer. Nederste verdier i rekursjonstreet kom inn i cache-boksen i F6.

**Trær og stavkapping (F6)**

- **Stav:** staven vises som en linje med cm-ruter, og prisene vises hele tiden over figuren. Kandidatene vises i den gule boksen
  med tall (F6).
- **Løvnoder** står med 60 px avstand. Cache-boksen står til høyre, og ingen node eller tekst ligger under den (F6).
- **Kall og oppslag** merkes med kallnummer øverst til venstre i treet (F6).
- **Ikke besøkte noder** er stiplede (F6).

## 6. Statiske figurer

- **Begreper** som rot, løv, forelder, barn, deltre, dybde og høyde vises som små, statiske figurer ved siden av hverandre, med
  samme lille tre i alle figurene. Hver figur fremhever ett begrep med tydelige farger og har én kort forklaring (F5).
- **Ikke lag interaktive simuleringer av statiske begreper**, når en enkel figur forklarer dem bedre (F5).
- **Pekere** vises med fargematchende piler fra feltet til noden det peker på. Pekere står i rektangulære poster (F5).
  Forklar hva en peker er, og hva NIL betyr (F5).
- **Første barn og neste søsken** står bare i lysarkene, og merkes slik i figuren (F5).
- **Konkrete tall først:** rekursjonstreet tegnes for n = 8 eller n = 5, før den generelle formelen (F3).
- **Nivåer:** hvert nivå har én numerert linje med antall kall, størrelse, kostnad og sum. Stolpene viser kostnaden per nivå (F3).
- **Masterteoremet** vises som tre kort. Hvert kort viser vannskillen med tall, sammenligningen med f(n), og kostnaden per nivå (F3).

## 7. Gul forklaringsboks

- **To linjer:** én eq-linje med sammenligningen eller utregningen, og én txt-linje med konklusjonen eller handlingen (F3, F5).
- **Ved bytte:** «Før bytt: …» og «Etter bytt: …» (F3).
- **Tall og variabler** har samme farge og form som i figuren (F4).
- **Ikke gjenta** det som allerede vises i figuren eller variabelpanelet (F3).
- **Minimumshøyde:** boksen har fast minimumshøyde, og lengre tekst gir høyere kolonne. Stegnummeret og tellerne holdes på samme linje (F3).

## 8. Variabelpanel

- Viser **bare variablene som brukes i steget** (F3).
- Hver variabel har navn, verdi og en kort forklaring der den brukes, for eksempel «p: venstre grense» (F4).
- Når to kall grupperes i ett steg, merkes verdiene med hvilket kall de tilhører (F3).

## 9. Steg

- **Ett steg per sammenligning**, der sammenligningen og flyttingen vises sammen. Ikke mikrosteg uten pedagogisk verdi (F1, F3).
- **Linjer som hører sammen** vises i ett steg. Et steg kan ha flere aktive linjer (F5).
- **Pseudokode, figur, variabelpanel og forklaring** viser samme tilstand i alle steg (F3, F5).
- **Rekkefølgen i tidslinjen og i tabellen** er rekkefølgen i algoritmen. Den genereres fra algoritmen, ikke skrives for hånd (F6).

## 10. Kontroll før godkjenning

Kontrollen gjøres for hvert steg i hver simulering, i lys og mørk modus, på Mac og liggende iPad.

1. **Generator.** Kjør alle steg og sjekk invariantene: bånd, bytteverdier, sortert resultat, DP-verdier og tilstand i treet (F3, F6).
2. **Fargekontroll.** Teksten i pseudokoden, variabelpanelet, markørene og den gule boksen har samme farge som variabelen (F5).
3. **Overlapp og kutting.** Et midlertidig skript i nettleseren måler overlapp og kutt for alle steg. Elementer merkes med `data-chk`
   (`cell`, `badge`, `marker`, `tag`, `arclabel`, `frame`). Skriptet sjekker at ingen tallbokser, indekser, markører eller etiketter
   overlapper, at ingen etikett ligger utenfor sitt bånd, og at ingenting ligger utenfor figurens synlige flate (F3, F6).
   Kjøres for lys og mørk modus, på desktop og 375 px. Skriptet slettes før commit.
4. **Visuell gjennomgang** på den faktiske nettsiden, alle steg, lys og mørk, Mac og liggende iPad, med skjermbilder av de
   vanskeligste stegene (F5). Automatiske kontroller er ikke nok alene.
5. **Faglig kontroll.** Pseudokodelinjen, variabelverdiene, figurens tilstand og den gule forklaringen stemmer i hvert steg (F5).
6. **Konsoll, build, lint og tester** etter siste endring (F5).
7. **Gjenstående kontroller** skrives i pensumkontrollen for forelesningen, ærlig og konkret.

## 11. Kjente visuelle avvik (per 2026-11-29)

Disse er ikke rettet, fordi de krever et valg fra Julie eller en endring i godkjente forelesninger.

- **`n`:** rosa i forelesning 4, skiferblå i forelesning 5 og 6. Forelesning 5 og 6 er konsekvente med hverandre.
- **`x`:** rosa (pivot) i forelesning 3–5, grønnturkis i forelesning 6. Forelesning 6 bruker `x` for tegnet X[i] i LCS.
- **`A`:** turkis i forelesning 4, grønnturkis i forelesning 5 og 6.
- **Samme farge, to variabler i samme forelesning:** `c` (LCS-tabellen) og `key` (cache) er lilla i forelesning 6. Det er ikke et problem i samme steg, men bør følges opp hvis begge brukes der.
- **Mac-komponent:** forelesning 1 og 3 bruker `MacKode`, forelesning 5 og 6 bruker `Mac5`.
- **Forelesning 4:** kallstripen står inne i simuleringen. Forelesning 5 og 6 har den på temasiden.
- **Markup:** tre ulike syntakser for tall i tekst (se punkt 5). Ny forelesning bruker én konsekvent.
- **Forelesning 7:** fraksjonell ryggsekk har ingen Mac-kodevindu, fordi lysarkene ikke har pseudokode for den (2026-11-29).
  Alle andre simuleringer i forelesning 7 bruker `Mac5` gjennom `Sim7` (`lec7-felles.tsx`).

## 12. Erfaringer fra forelesning 7 (2026-11-29)

- **Felles ramme `Sim7`** (`forelesning-07/lec7-felles.tsx`) følger forelesning 6: figur til venstre (skalert med `FitFig`),
  Mac-kodevindu, variabelpanel og gul boks til høyre. Under 820 px legges delene under hverandre. Grunnoppsettet er ikke endret.
  Det som er nytt, er at `F7Player` bare er en innpakning rundt `Sim7`, slik at simuleringsdataene kan brukes uendret.
- **Statiske figurer har bakgrunn fra temaet.** Bakgrunner og tekst skal bruke `var(--surface)` og `var(--fg)`. Hardkodede lyse
  farger ga ulesbar tekst i mørk modus (forkastede stolper i aktivitetsutvelgelse og tidslinjene i `lec7-figurer.tsx`).
- **Forkastede elementer** vises med stiplet kant og samme bakgrunn og tekstfarge som resten. Det er ikke en egen grå farge.
- **Variabelpanelet:** verdibokser som er lange lister, bryter over linjer og vokser i høyden. Faste høyder ga tekst utenfor
  rammen (prioritetskøen Q i Huffman).
- **Huffman:** løvnoder viser bokstaven. Indre noder viser summen av frekvensene, ikke de sammenslåtte bokstavene, slik at
  «ABCDEF:90» blir «sum 90». Køen viser brikker på formen «BOKSTAV = frekvens».
- **Fraksjonell ryggsekk:** sekken er et felles segment-bar på W kg. Tatt vekt er fargelagt, ledig kapasitet er stripet,
  og en delvis gjenstand er stripet i sin egen farge. Gjenstandskortene viser v, w og v/w, og en rad viser sorteringen.
- **Temanavn i navigasjonen** holdes korte (under ca. 20 tegn). Lange navn ga høye rader i oversikten.
- **Konsollen:** `createRoot`-advarsler kom fra den midlertidige forhåndsvisningen, ikke fra forelesningen. En ny fane er
  nødvendig for å lese konsollen rent.

## 13. Erfaringer fra forelesning 8 (2026-11-29)

- **Felles ramme `Sim8`** (`forelesning-08/lec8-felles.tsx`) følger `Sim7`. Figur til venstre. Høyre kolonne: knapper, Mac-kodevindu,
  variabelpanel, og under den gul forklaringsboks. Tittelen står over rammen.
- **Ingen legender over simuleringene.** Fargebetydningen forklares i stegene der den tas i bruk (for eksempel «Hvit betyr at noden ikke er oppdaget»).
- **Variabler i tekst** får variabelfarge automatisk (`lt8` i `lec8-farger.tsx`): `u`, `v`, `Q`, `S`, `s`, `time`, `d[X]`, `f[X]` og `π[X]`.
  Ord som inneholder bokstaven, for eksempel «vært», får ikke farge. Dette er grunnen til at overskrift og forklaring har riktig fargematching.
- **Tabeller og køer** er firkanter og piller (`TabellBoks`, `Rekke8`). Køen har front og bakende merket, og stakken har bunn og topp merket.
- **Piler, etiketter og verdier** skal ikke overlappe. Etiketter for d og f legges til venstre, høyre, over eller under noden, slik at de ikke
  ligger på en pil. Halo rundt etiketter følger flatens bakgrunn (`var(--surface)`), slik at de er lesbare i mørk modus.
- **Pseudokode:** bare de linjene som kjøres. Ved topologisk sortering og SCC vises `Topological-Sort` eller SCC-linjene pluss DFS-Visit,
  siden DFS-Visit er den aktive koden under rekursjonen. Den ytre DFS(G)-løkken vises ikke, fordi den ikke er aktiv i disse simuleringene.
- **Synkronisering:** etter at en node er ferdig, vises den ferdige noden i variabelpanelet og den gule boksen, og forelder settes først etter det.
- **Prioritetskø (H9)** har ingen offisiell pseudokode. Høyre kolonne viser prioritetskøen som en liste i kodevinduets stil.
- **Statiske figurer:** de fire kanttypene vises som små figurer med kantens farge. Intuisjonsfiguren for SCC viser en ring og én node utenfor.
- **Oppgavefigurer** i kort vises med `figure`-feltet i kortet (`felles-komponenter.tsx`), med samme noder og kanter som originalen.
- **Algoritmebanken:** lange pseudolinjer brytes (`pre-wrap`), og oppføringer kan bruke forelesningens variabelfarger (`pal`).

## 14. Erfaringer fra forelesning 9 (2026-11-29)

- **Felles ramme `Sim9`** (`forelesning-09/lec9-felles.tsx`) følger `Sim8`. Figur til venstre, og høyre kolonne med knapper,
  Mac-kodevindu, variabelpanel og gul boks. Under 820 px legges delene under hverandre.
- **Fargefil** `lec9-farger.tsx` (`VCOL9`, `WIN9`). Variablene har samme farge som i forelesning 8 der de er samme. `key` er fiolett,
  `π` brun, `Q` oliven, `A` grønnturkis, `w` gull, `rank` rosa og `x.p` himmelblå.
- **Komponentfarger** i grafen (`COMP9`) er ikke variabelfarger. De forklares i stegene der de brukes.
- **Kanttilstand**: valgt grønn, vurderes gull, forkastet rød og stiplet, mulig neste cyan og stiplet.
- **Rangetiketter** står til høyre for roten, og under de andre nodene. En linje fra en node til forelderen går ikke gjennom en etikett.
- **Høyde 280 px** for figurene. Med 260 px ble etiketter under noder kuttet på 375 px.
- **Etiketter i grafer** (`G9`, `lec9-felles.tsx`): kantvekter og node-tekst plasseres der de ikke ligger oppå en annen kant eller
  node. Plasseringen velges ved å prøve flere posisjoner, og ta den med størst avstand til alt annet.
- **Pekerforest** (`DSFig`): nodene ligger på en sirkel, slik at en peker mellom to noder aldri går gjennom en tredje. Rangetallet
  velges blant fire posisjoner, med størst avstand til pekere og noder.
- **Aktiv kant** (`cur`) skal vises i grafen i samme steg som teksten sier «gul kant». Det var en feil i Prim før sluttkontrollen.
- **Bannere** skal ikke bruke et nodenavn som mengdenavn (se pedagogisk standard, forelesning 9).

