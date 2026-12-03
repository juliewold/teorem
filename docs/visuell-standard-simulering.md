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
- **Stabil høyde under avspilling.** Figur, variabelpanel, gul boks, kodevindu og banner reserverer høyden til sitt største
  steg. Se punkt 26.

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

**Forelesning 7** (`forelesning-07/lec7-farger.tsx`, `CHIP7`): samme oppbygning som forelesning 5 (avsnitt 32).
Hver rolle har én brikke (`chip7`), og figur, pseudokode, variabelpanel og gul boks leser fra samme palett. Roller: `i` blå,
`m` gull (aktiv aktivitet), `k` fuchsia, `A` grønnturkis (valgte aktiviteter), `s` brun (`s[m]`), `f` lilla (`f[k]`), `n` cyan,
`Q` skiferblå (køen), `x` rosa (venstre barn, og noden vi står på i decode), `y` lime (høyre barn), `z` oransje (ny node og
`z.freq`), `C` himmelblå (bit i bitstrengen), `tegn` indigo, `g1`–`g3` (gjenstander og flasker), `verdi` rødrosa, `ok` grønn
(endelig resultat), `bad` rød (falsk sammenligning eller tap) og `dim` grå (inaktivt). Ord direkte på sidens bakgrunn (variabelnavn i panelet, bokstaver under bladene,
drinkpriser) bruker `--t7-*` i `lec7.css`, som er lysere i mørk modus. Den gule boksen og brikkene har egen lys bakgrunn.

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
8. **Gul forklaringsboks.** Hver tekst er rollefarget der den skal være, og kontrollen i avsnitt 33 er gjort for hvert steg.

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

## 15. Erfaringer fra forelesning 10 (2026-11-29): etiketter og kontroll

- **Etiketter plasseres etter poeng, ikke fast.** `G10` i `forelesning-10/lec10-graf.tsx` prøver flere posisjoner for hver vektetikett (langs kanten, på begge sider, to avstander) og for d- og π-etiketter (over, høyre, venstre, under, og fire diagonaler). Den beste er den med størst avstand til kanter, noder, ringer og andre etiketter. Fast forskyvning ga etiketter oppå piler.
- **Antiparallelle kanter forskyves likt.** To kanter u → v og v → u forskyves med samme avstand (8 px) i sin egen normal. Forskyvning med ulikt fortegn ga to linjer oppå hverandre.
- **Ringer er reservert plass.** Ringen rundt u og v er større enn noden (r + 7 og r + 12). Etiketter holdes utenfor den største ringen, ellers dekkes d og π av markørene.
- **Kjør overlappkontrollen per steg.** Et skript i nettleseren går gjennom alle steg. Det måler tekst mot tekst (bounding box), tekst mot kant (sampling av linjen i 19 punkter), og tekst mot node (rektangel mot sirkel). Kontrollen fant flere feil som ikke var synlige i stikkprøver: d-etiketter oppå piler, vektetikett 2 inntil node y, og to antiparallelle linjer oppå hverandre. Skriptet ligger ikke i repoet. Mønsteret er beskrevet her, så det kan gjenskapes.
- **Figurer med ulik størrelse.** Grafer som er bredere enn 340 px, sendes med sin egen `W` og `H` (graf A og C: 370 × 290). `Sim10` har figurhøyde 310 px, slik at bunnetiketter ikke kuttes.


## 16. Visuell kvalitetssikring etter forelesning 10 (2026-11-30)

Dette skulle vært oppdaget ved visuell kontroll, ikke av Julie. Overlappkontrollen er et supplement. Den finner ikke kontrastfeil, tekst som går utenfor bokser, eller uklare farger.

- **Statiske figurer kontrolleres også** for kontrast, tekst utenfor bokser og lesbarhet, i både lys og mørk modus. Bokser og tekst skal bruke `var(--surface)`, `var(--fg)` og `var(--muted)`. Pastellfarger som bakgrunn gir usynlig tekst i mørk modus.
- **Figurer skal bruke bredden.** Statiske figurer fyller opptil 600 px, og grafer skal ikke være mindre enn tekstene i dem. Brukes `maxWidth` på grafen, blir den for liten.
- **Variabelfarger følger variabelen, ikke nodenavnet.** `u.d` og `v.d` er d (oransje), `v.π` er π (gull), og `w(u,v)` er w (grønn). Samme regel gjelder i pseudokode, variabelpanel, sammenligningsbokser, gul boks og KaTeX-tekst (`colourMath` i `lec10-farger.tsx`).
- **Gul boks har egne mørke varianter.** Tokenene er lyse i mørk modus og gir svak kontrast på gul bakgrunn. Den gule boksen bruker derfor `YBOX10` med mørkere verdier.
- **Gammel og ny verdi vises med pil.** Når en kant gir en forbedring, viser variabelpanelet `7 → 6`, grafen viser ny verdi, og den gule boksen forklarer det. Ingen av dem skal vise en annen verdi uten forklaring.
- **Prioritetskø er sortert etter d, minst først.** Øverste element er markert, og det er tydelig at det ikke er en FIFO-kø.
- **Rå LaTeX er ikke tillatt i fagtekst.** Tekst i tabeller og lister skal gå gjennom `rt`/`rtc`. Lange celler skal kunne brytes over linjer.
- **Forklaringer er korte.** Figurtekst, forklaringsboks og huskeregel skal ikke gjenta hverandre.
- **Kontroll i nettleseren** gjøres i lys og mørk modus, på Mac-bredde (1440 × 900) og liggende iPad (1180 × 820), side for side, med konsollen ren etter omstart.

## 17. Variabelfarger skal være visuelt forskjellige (gjelder alle forelesninger, fra forelesning 10)

Det er ikke nok at variablene har forskjellige tokens. Man skal kunne skille dem visuelt uten å lese navnet. Hver variabel har sin egen tonefamilie, og ingen to variabler i samme simulering ligner på hverandre.

**Regler**
- **Blå og turkis brukes ikke samtidig** som variabelfarger. De er for like.
- **Hver variabel får en egen tonefamilie** (se tabellen under). En ny variabel får en familie som ikke er i bruk.
- **Oransje og brun ligner på hverandre.** Brun brukes bare for en variabel som ikke er i samme simulering som oransje, eller for en variabel som er mørkere enn den oransje.
- **Gull og gul ligner på hverandre.** Gul brukes som aktiv kodelinje og aktiv node. Aktiv kant er tekstfarge og tykk strek, ikke gul, slik at den ikke forveksles med π-kanter (gull).
- **Kontrast mot bakgrunnen** skal være minst 4,5:1 for tekst, både i lys modus (hvit bakgrunn), mørk modus og i det mørke Mac-kodevinduet. Fargene i tabellen under er målt mot hvit og mørk bakgrunn.
- **Matematikk (KaTeX) kan ikke bruke CSS-variabler**, og mellomtonene der har lav kontrast mot hvit (d 2,8:1, w 2,3:1, u 3,7:1). Det er et kjent avvik i forelesning 10. Fra forelesning 11 skal KaTeX-farger vurderes mot kontrastkravet før bruk.
- **Fra forelesning 11** brukes tydelig forskjellige variabelfarger fra starten av. Blå og turkis brukes ikke samtidig i samme simulering.
- **Den gule forklaringsboksen** har lys bakgrunn i begge moduser, så fargene der er mørke varianter av samme tokens (`YBOX10` i forelesning 10).
- **Matematikk (KaTeX)** kan ikke bruke CSS-variabler. Der brukes mellomtoner som er lesbare på både lys og mørk bakgrunn.
- **Farger skal være konsekvente** i graf, pseudokode, variabelpanel, tabeller, datastrukturer, matematikk og forklaringer.
- **Tilstander i grafen** er ikke variabelfarger. Hvit, grå og svart er nodestatus. Aktiv kant er tekstfarge og tykk strek. Forelderkanter (π) har π-fargen.

**Palett for forelesning 10** (`lec10-farger.tsx`, lys / mørk)

| Variabel | Familie | Lys | Mørk |
|---|---|---|---|
| u (noden vi behandler) | blå | #2563eb | #7fb0ff |
| v (den andre noden) | fiolett | #7c3aed | #c4b5fd |
| s (startnode) | skifer | #475569 | #cbd5e1 |
| d (avstandsestimat, også u.d + w) | oransje | #c2410c | #fb923c |
| w (kantvekt) | oliven | #4d7c0f | #bef264 |
| π (forelder) | gull | #a16207 | #fde68a |
| Q (prioritetskø) | rosa | #db2777 | #f9a8d4 |
| S (ferdige noder) | brun | #78350f | #c08457 |
| key (Prim, bare Prim-figurer) | turkis | #0f766e | #5eead4 |

Negative vekter er røde (#dc2626), og er ikke variabelfarger. Aktiv kant er tekstfarge (`var(--fg)`) og tykk.

Ved lys bakgrunn (den gule boksen) brukes mørke varianter for kontrast, for eksempel oransje `#c2410c` og gull `#854d0e`. Brun er alltid mørkere enn oransje. Gull (π) skal skilles fra gul markering av aktiv linje og aktiv node: sjekk dette i begge moduser. I lys modus er brun S (`#78350f`) og oransje d (`#c2410c`) fortsatt nær hverandre. De skilles av form (brikker mot tall) og merking, og dette er et kjent avvik i forelesning 10.

**Kontroll som skal gjøres i hver forelesning**
1. Sjekk at ingen to variabler i samme simulering ligger nær hverandre i fargerom (blå/turkis, oransje/brun, gull/gul).
2. Sjekk kontrast i lys modus, mørk modus, Mac-kodevinduet og den gule boksen.
3. Sjekk at variabelnavnene i panel, pseudokode, graf og forklaring har samme farge.

## 18. Standard fra forelesning 11 (gjelder kommende forelesninger)

**Matematik i fagteksten har transparent bakgrunn.** Ingen lyse eller mørke bokser rundt formler, tall eller variabler. Kontrasten
løses med farge, ikke med bakgrunn. Ingen mellomtone i KaTeX kan nå 4,5:1 mot både hvit og mørk bakgrunn, så fargen må byttes med tema.

**Tematilpassede KaTeX-farger, slik det er gjort i forelesning 11:**

1. Lag en fargefil (`lecN-farger.tsx`) med lys og mørk variant for hver variabel, og CSS-tokens (`--cN-*`) for de to modusene.
2. Bruk en fast mellomtone i KaTeX for hver variabel, for eksempel `\color{#15803d}{d}`. Mellomtonene er definert i `MATHN` i fargefila.
3. KaTeX skriver fargen som `style="color: rgb(…)"`. Legg en CSS-regel i `forelesninger.css` for hver farge, med attributtvelger og `!important`:
   `.cN-math .katex [style*="rgb(21, 128, 61)"] { color: var(--cN-d) !important; }`. Gjør `.katex` transparent.
4. Pakk fagteksten i `<span className="cN-math">`. Ingen `\colorbox`: KaTeX feiler på det i matematikkmodus i denne versjonen.
5. Kontroller i begge moduser at formelen er lesbar, og at KaTeX-feil er null (`.katex-error`).

**Grafsimuleringer og statiske grafer:**

- **Fast nodeplassering** for hele forelesningen. Tegn grafen uten kryssende kanter der det er mulig (K5 minus en kant er planar).
- **Roller som ringer**, ikke tekst: i, j og k er fargede ringer rundt nodene.
- **Relevante veier** er stiplede overlegg oppå vanlige kanter, og de har aldri tall. Verdiene står i matrisen og variabelpanelet.
- **Virtuelle veier** (som i→k, der det ikke finnes kant) bøyes automatisk, med `routeBend`. Buen skal ikke gå gjennom noder, ringer, markører eller vektetiketter.
- **Vektetiketter** plasseres per kant (`labelOpts`), og ligger ikke på en kant eller en bue. Statiske figurer kan ha egne sider.
- **Kodevinduet** fargeleg variabler også med indeks (d_ij, π_ij), med `Mac11`-komponenten. `colorWin` gjenkjenner ikke `d_ij`.

**Overlappkontroll som standard** (kjøres i nettleseren på alle steg, lys og mørk modus, og på alle statiske grafer):

- Tekst mot tekst: bounding-box-overlapp.
- Tekst mot kant: punkter langs hver `path` og `line` (`getPointAtLength`, transformert med `getScreenCTM`), sjekket mot tekstens bounding box.
- Tekst mot node: avstand fra nodens sentrum til tekstboksen mot radius.
- Kant mot node og ring: punkter langs kanten, unntatt endene, sjekket mot radius.

Det er kontroll per steg, ikke bare stikkprøver. Skriptet ligger ikke i repoet. En tekstboks-kontroll alene er ikke nok.

## 19. Erfaringer fra forelesning 12 (2026-11-30): grafer, etiketter og kontroll

- **Flytnett og restnett side om side.** Samme nodeplassering i begge paneler, og en tittel øverst i hvert panel. Med Mac-bredde står figuren til venstre, og kode, variabelpanel og gul boks står til høyre. Når simuleringen er smalere enn 1000 px, legges kode og forklaring under figuren, og under 640 px stables alt (`sim12-main` og `sim12-side`, med container queries). Under 375 px skaleres figuren mye, så etikettene blir små (en kjent begrensning).
- **Tittelbåndet er reservert.** Øverst i hvert panel er det 26 px uten noder og etiketter (`TOP` i `lec12-felles.tsx`). En etikett over en node kolliderte ellers med tittelen.
- **Etiketter velges, ikke fast.** `NetGroup12` prøver kandidatposisjoner langs kurven, til begge sider og i to avstander. Den velger posisjonen med størst avstand til alle kurver, alle noder, alle andre etiketter, tittelbåndet og panelkanten. For nodeetiketter gjelder det samme, og i tillegg ringen rundt den aktive noden (ring på R + 5).
- **Antiparallelle buer.** To kanter i motsatt retning bøyes ±14 px. Etiketten følger kurven, og ikke en rett linje mellom nodene. Den rette linjen mellom to bøyde buer ga feil etiketter.
- **Variabelfarger for maks-flyt** (`lec12-farger.tsx`): s turkis, t rosa, c skifer, f brun, cf grønn, D fuchsia (flaskehals `c_f(p)`, kapasitet `c(S, T)` i snittet og mengden S), d lime (avstand i BFS), Q fiolett (kø), og bakoverkant rød og stiplet. Blå brukes ikke i forelesningen. Turkis er bare kilden s. Oransje er bare forøkende sti (`o`).
- **Forklaringen står i gul boks**, og den bruker de mørke variantene av variabelfargene (`YBOX12`). Matematikk har transparent bakgrunn (`.c12-math`).
- **Overlappskontrollen** i nettleseren måler tekst mot tekst, tekst inne i node, kant over tekst og kant gjennom node, per steg. Den fant feil som ikke var synlige i stikkprøver: d-etiketter på en vertikal kant, og en etikett på en annen etikett.

## 20. Kanter og markering av aktive kanter (gjelder alle simuleringer og figurer fra forelesning 12)

**Regelen:** En kant er én linje. Når den blir aktiv, endres bare farge. Linjetykkelse, pilhode, posisjon og kurve endres ikke.

- **Samme strek:** alle kanter og baner i en figur har samme strekbredde (`STROKE = 2.2` i `lec12-felles.tsx`). Det er ikke en egen tykk linje oppå kanten.
- **Samme pilhode:** pilhodene er definert med `markerUnits="userSpaceOnUse"` og fast størrelse (10 × 10 brukerenheter). Når pilspissen var definert i forhold til strekbredden, ble den stor da kanten ble aktiv. Det er rettet.
- **Ingen nye piler:** en aktiv kant er den eksisterende kanten med ny farge. Den tegnes ikke på nytt.
- **Farger for kanttyper:** inaktiv flytkant er grå. Framover restkapasitet er grønn. Bakoverkant er rød og stiplet, og den beholder stiplingen når den blir aktiv. Aktiv sti (valgt forøkende sti) er oransje. Snittkanter har tekstfarge (svart i lys modus, hvit i mørk), slik at de ikke forveksles med flyt (fiolett) eller flaskehals (fuchsia). Oransje brukes ikke til andre variabler i forelesning 12.
- **Flaskehalsen** (minste restkapasitet på stien) markeres med fuchsia tall, som `c_f(p)` i variabelpanelet.
- **Eksamensforelesningen 2026** bruker også oransje for forøkende sti (lysbilde 441–443). Det er den samme valgen.
- **Kontroll:** i nettleseren skal alle kanter i en simulering ha samme `stroke-width`, og alle pilhoder skal være 10 × 10 i `userSpaceOnUse`.

## 21. Fargematching i gul boks, variabelpanel og fagtekst

- **Samme farge som variabelpanelet.** Tekst i gul boks skrives med markup `{nøkkel:tekst}`, og `vt()` i `lec12-farger.tsx` gir samme variabelfarge (`YBOX12`, mørke varianter på gul bakgrunn). Eksempel: «Flaskehalsen er {D:1}», der `D` er fuchsia som `c_f(p)` i variabelpanelet.
- **Kodevinduet følger samme regel.** `c_f(p)` i pseudokoden er fuchsia, som i variabelpanelet. `c_f(u, v)` er grønn, fordi det er restkapasitet.
- **Matematikk i fagteksten** får variabelfargene med `\color{...}`, og de står i klassen `c12-math`, så formler har transparent bakgrunn. Dette gjelder `f`, `c`, `s`, `t` og `c_f`. Bokstavene i LaTeX-kommandoer (`\frac`, `\sum`, `\cdot`) røres ikke.
- **Overskrift og forklaring skal bruke samme farge** som tallene i figuren. Hvis tallet er fuchsia i figuren, er tallet fuchsia i den gule boksen.

## 22. Layout: kompakt, med graf, kode og forklaring samtidig

- **Figuren til venstre** med begge panelene side om side. Kontrollknappene står øverst i høyre kolonne.
- **Kodevinduet, variabelpanelet og den gule boksen til høyre** (`grid-template-columns: minmax(0,1fr) minmax(340px,420px)`, `sim12-main`). Det gir hele simuleringen på en Mac-skjerm uten scrolling.
- **Under 1000 px simuleringsbredde** legges kodevinduet og forklaringen ved siden av hverandre under figuren. Under 640 px stables alt. Bruddpunktene er container queries på `sim12-box`, ikke viewport-bredder.
- **Grafene skal ikke bli små.** Panelene skaleres med `FitFig`, med maks 1,2 ganger. Under 375 px blir figuren mindre enn en halv skjerm, og det er en kjent begrensning.

## 23. Fargesystem for forelesning 12 (endelig, 2026-11-30)

Én betydning per farge. Samme farge brukes i graf, pilhode, pseudokode, variabelpanel og gul boks.

| Nøkkel | Betydning | Lys / mørk | Brukes i |
|---|---|---|---|
| `s` | kilden | teal `#0f766e` / `#5eead4` | nodeetikett og rand på s |
| `t` | sluket | rosa `#db2777` / `#f9a8d4` | nodeetikett og rand på t |
| `c` | kapasitet | skifer `#475569` / `#cbd5e1` | `c` i `f/c`, kapasitet i flytnett og matching |
| `f` | flyt | fiolett `#6d28d9` / `#c4b5fd` | `f` i `f/c`, `|f|`, kodelinjer med `.f` |
| `cf` | restkapasitet framover | grønn `#15803d` / `#86efac` | tall på framoverkanter i restnettet |
| `back` | bakoverkant (↩) | rød, stiplet `#dc2626` / `#f87171` | bakoverkanter i restnettet |
| `o` | forøkende sti `p` | oransje `#c2410c` / `#fb923c` | aktive kanter i begge paneler, pilhode, `p` i kode, `sti` i variabelpanel |
| `D` | flaskehals `c_f(p)`, kapasitet `c(S, T)` i snittet, mengden `S` | fuchsia `#a21caf` / `#e879f9` | flaskehalstall, `c_f(p)` i kode og variabelpanel, `c(S, T)` og `S` i min-snitt-simuleringen og i tekst |
| tekstfarge | snittkanter (kanter fra S til T) | `var(--fg)` | snittkantene i min-snitt-simuleringen |
| `d` | avstand i BFS | lime `#4d7c0f` / `#bef264` | `d=` på nodene |
| `Q` | kø i BFS | brun `#92400e` / `#d6a06a` | køen `Q` i variabelpanelet og tekst |
| grå | inaktiv kant (ingen variabel) | `#64748b` / `#94a3b8` | kanter som ikke er aktive (`--c12-edge`) |

**Regler.** Oransje er ikke brukt til flyt. Violett er flyt, og den er ikke brukt til andre betydninger. Blå brukes ikke. Teal er bare for s. Rød er bare for bakoverkanter. Ved aktivering endres kantens farge, ikke tykkelsen.

**Erfaring:** Variablene (CSS-variabler `--c12-*`) ble bare skrevet første gang modulen ble lastet. Etter en hot reload stod en gammel palett igjen, og de nye nøklene (`o`) fikk ugyldig farge. Pilene ble svarte, og kantene ble usynlige i mørk modus. Variablene skrives nå på nytt ved hver innlasting, og alle farger har en reservefarge (`var(--c12-x, #hex)`). Testet: når `--c12-o` fjernes fra stilarket, faller aktiv kant tilbake til reservefargen `#ea580c` og forblir oransje. Ved ny innlasting er verdien `#fb923c` i mørk modus og `#c2410c` i lys modus.

**Kontroll i nettleseren:** for hvert steg i hver simulering måles kontrasten mellom kantfargen og flatens bakgrunn (krav: minst 3:1), og det kontrolleres at pilhodet har samme farge som kanten. I forelesning 12 er minste kontrast 4,8:1 i lys modus og 5,9:1 i mørk modus.

## 24. Erfaringer fra forelesning 13 (2026-11-30): statiske figurer for NP

**Mengder og klasser**
- Klassene har egne farger i alle figurer og tekster: P grønn, NP blå, co-NP fiolett, NP-hard oransje, NPC rosa. Blå og turkis brukes ikke i samme figur.
- En skjæring tegnes med `clipPath` på den ene formen. Da er området nøyaktig det som skal vises, og ikke en tilfeldig overlapp (NPC = NP ∩ NP-hard).
- Der noe skal ligge utenfor en mengde, tegnes det utenfor den stiplede grensen, aldri som et hull inni.
- For P = NP er de trivielle språkene i et eget område utenfor NP-hard, og ikke i NPC.

**Fargematching og kontrast**
- Tekst i felt med farget fyll er `var(--fg)`, og fargen står i kanten og i punktene. Rosa og grønn tekst på tintet fyll ga for lav kontrast.
- Bokser bruker `var(--surface)` med farget kant. Pastellbakgrunn med farget tekst ga under 4,5:1.
- Det er kontrollert i lys og mørk modus.

**Layout**
- Statiske figurer skaleres til bredden av temaet (`maxWidth: 600`), ikke med en høydegrense. Høydegrensen ga figurer på ca. 400 px.
- Pilhodene har `markerUnits="userSpaceOnUse"` og fast størrelse, som i forelesning 12.

**Kontroll**
- Etiketter er plassert med eksplisitte koordinater. En etikett som ligger på en stiplet linje, flyttes inn i formen eller ut av den.
- SVG-tekst kontrolleres i nettleseren mot viewBox (`getBBox()`), mot annen tekst, og mot bakgrunnsrektangelet. Former skal ligge innenfor rektangelet.
- Lange tekster kortes ned, slik at de ikke går utenfor boksen.

## 25. Delt løsning for gul forklaringsboks og aktiv kodelinje (2026-11-30)

Gjelder alle simuleringer, også når de vises i Algoritmebanken. Årsaken er at lyse bakgrunner fikk lys tekst i mørk
modus. Løsningen er delt styling, ikke spesialløsninger per simulering.

**Gul forklaringsbokser.** Bruk `GUL_BOKS` fra `src/data/tdt4120-forelesninger/shared/felles-gul-boks.ts`:

```tsx
<div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, minHeight: MIN_EXPL, boxSizing: "border-box", ...GUL_BOKS }}>
```

- Bakgrunnen er `#fef3c7` i begge moduser, og teksten er `#1c1917`. Ikke bruk `var(--fg)` i gule bokser: i mørk modus blir teksten nesten hvit.
- Boksen skal ikke ha egen tekstfarge i tillegg. Da blir den fra `GUL_BOKS` overstyrt.

**Aktiv kodelinje og neste steg.** `CodePanel` i `shared/felles-simuleringer-clrs.tsx` setter teksten til `#1c1917` når en linje
er aktiv (`#fde68a`) eller er et neste steg (grønn `#dcfce7` eller rød `#fee2e2`). Forklaringen under linjen bruker `#14532d` og `#7f1d1d`.

**Kodevinduet** (`MacKode`) har mørk bakgrunn i begge moduser, og aktiv linje er gul med lys tekst. Det er riktig og skal ikke endres.

**Kontroll.** For hver ny simulering: åpne den i mørk og lys modus, og kontroller at teksten i gul boks og i aktiv
kodelinje er mørk på lys bakgrunn. Kontroller også at teksten i kodevinduet er lys på mørk bakgrunn.

## 26. Stabil høyde i simuleringer (2026-12-01)

Gjelder alle simuleringer, også i Algoritmebanken og pensumoppsummeringen. Layouten skal ikke hoppe når man trykker «Neste»
eller spiller av. Løsningen er felles, og skal brukes i stedet for å justere hver simulering for seg.

- **Felles komponent:** `ReservertHoyde` i `shared/felles-stabil-hoyde.tsx`. Den tar `steg` (alle stegene), `st` (steget som
  vises nå) og `vis(s, aktiv)` (tegner feltet for ett steg). Komponenten måler feltet for alle stegene i en skjult kopi med samme
  bredde, og gir feltet den høyeste høyden. Målingen gjøres på nytt ved hvert steg, ved endret skjermbredde og når skriftene er lastet.
- **Hva som reserveres:** figuren, variabelpanelet, den gule forklaringsboksen, kodevinduet (kun linjer med `next`-annotasjon påvirker
  høyden), banner, tellere og tekstbokser som endrer lengde. Knappene står øverst eller på fast plass, så de flytter seg ikke.
- **Bruk:** Pakk feltet i `ReservertHoyde`, og la `vis` bare avhenge av steget og faste props. Målingen tegnes én gang per
  steg-liste (`React.memo`), så `vis` må ikke endre seg under avspilling. Bruk `aktiv` for linjehighlight. Den påvirker ikke høyden.
- **Ikke gjør:** ikke en fast høyde på alle simuleringene (det gir tomme felt), og ikke kutt innhold eller lag nye interne scrollområder.
- **Kontroll:** for hver ny simulering, mål høyden til seksjonen over alle stegene i nettleseren. Den skal være lik i alle steg
  (CUT-ROD i forelesning 6 er referansen). Kontroller også i liggende iPad 1180 × 820 at knappene står stille og at det ikke er vannrett scrolling.
## 27. Overlapp, kutt og fargekontroll (2026-12-01)

Gjelder alle nye og endrede figurer og animasjoner, og alle figurer som er rørt. Kontrollen gjøres før en forelesning sendes til godkjenning.

- **Ingen tekst skal overlappe** figurer, piler, nøkler, kistelokk, noder eller bokser. Tekst mot tekst er ikke nok. Tekst må også sjekkes mot linjer og skjæringer.
- **Ingen elementer skal kuttes.** Alt må ligge innenfor `viewBox`, også under rotasjon av lokk eller bevegelse.
- **Stabile posisjoner.** Figuren har fast `viewBox`, og samme elementer i alle steg. Feltene reserveres med `ReservertHoyde` (avsnitt 26). Høyden skal være den samme i alle steg.
- **Farger samsvarer.** Det en farge betyr i figuren, skal være den samme fargen i forklaringen og i gule bokser. Bruk variablene fra `forelesninger.css`.
- **Lys og mørk modus.** Kontrolleres i nettleseren i begge moduser, steg for steg.
- **Automatisk geometrikontroll.** Elementene merkes med `data-role`: `label` (tekst), `line` (linje eller bane), `arrow` (pil),
  `lid` (lokk), `key` (nøkkel), `band` (intervall), `node` (node) og `box` (boks). I nettleseren sjekkes hvert steg for:
  - tekst over linjer, piler, lokk, nøkler og intervaller (sampling langs `getPointAtLength` og transformert `getScreenCTM`),
  - tekst mot tekst (overlapp av `getBoundingClientRect`),
  - noder over bokser eller tekst,
  - elementer utenfor svgens rektangel.
  Kontrollen må også testes ved å flytte et element inn i en overlapp og sjekke at den blir rapportert.
- **Visuell kontroll.** I tillegg til den automatiske kontrollen skal hvert steg vises i nettleseren, også der kontrollen er ren. Automatisk kontroll finner bare elementer som har en rolle. En node over en boks blir bare funnet når både noden og boksen er merket (`node` og `box`).

## 28. Steg-for-steg-figurer viser utviklingen (2026-12-02)

Gjelder alle steg-for-steg-figurer, både nye og gjenbrukte. En figur som bare endrer farge eller tekst mellom stegene er ikke godkjent, selv om høyden er stabil og ingenting overlapper.

- **Konstruksjonen vokser.** Hvert steg viser den faktiske utviklingen i konstruksjonen eller reduksjonen. Elementer kommer til (noder, kanter, widgeter, tall, linjer), endres (kostnad, farge, retning) eller markeres og dempes når det er relevant for steget.
- **Ikke vis det ferdige resultatet i første steg.** Startsteget viser utgangspunktet. Ferdig konstruksjon vises først når forklaringen kommer til den.
- **Tilstanden samsvarer med teksten.** Det som står i forklaringen («klikken er markert i grønt», «Ḡ tegnes i oransje», «G blir svak») skal være synlig i figuren i det samme steget. Farger brukes med samme betydning i figur og tekst.
- **Følg foreleserens sekvens.** Bruk lysarkene visuelt. Når foreleseren bygger noe bit for bit, bygges det bit for bit i Studienotater, med samme rekkefølge.
- **Stabile posisjoner.** Elementene har faste posisjoner gjennom hele sekvensen, og høyden er lik i alle steg (avsnitt 26). Elementer som ikke finnes ennå, skjules med `opacity` eller tilsvarende, slik at layouten ikke hopper.
- **Kontroll før godkjenning.** Hvert steg kontrolleres visuelt i nettleseren, i lys og mørk modus. I tillegg kjøres den automatiske geometrikontrollen (avsnitt 27). Visuell kontroll skal bekrefte at figuren viser det steget teksten beskriver, ikke bare at den ser riktig ut.
- **Eksempel.** CLIQUE → VERTEX-COVER i forelesning 14: steg 1 viser G, steg 2 viser klikken i grønt, steg 3 viser Ḡ i oransje mens G dempes, steg 4 viser nodedekket i rosa, steg 5 viser bare Ḡ. Tidligere var alle steg den samme figuren med ulik tekst, og det ble rettet.

## 29. Kompakt layout og relevant pseudokode (2026-12-02)

Gjelder alle simuleringer, også i Algoritmebanken, og alle nye forelesninger. Julie skal kunne se hele simuleringen samtidig.

- **To kolonner på Mac og iPad.** Figuren til venstre, med navigasjonsknappene under den og den gule forklaringsboksen. Til høyre pseudokoden og variabelpanelet. Under 820 px skjermbredde legges delene under hverandre. Rammen er `Sim6` i `forelesning-06/lec6-felles.tsx`.
- **Høyde.** Målet er at en simulering er under ca. 600 px høy i den kolonnen som er høyest, på Mac 1440 × 900 og liggende iPad 1180 × 820. Ved større høyde skal figuren gjøres mindre, eller eksemplet mindre (pedagogisk standard, punkt 1 og 2).
- **Kode.** Kodevinduet bruker `lineHeight` 1.35 og skrifttype 13 px. Bare pseudokoden for algoritmen som kjøres, vises. Det er ikke lov å kutte linjer (avsnitt 2).
- **Figur.** Figurer skaleres ned til kolonnen, men ikke opp over sin naturlige størrelse. Tekst i figuren skal være lesbar etter skalering.
- **Stabil høyde.** `ReservertHoyde` brukes for figur, kode, variabelpanel og gul boks, slik at høyden er den samme i alle steg (avsnitt 26).
- **Kontroll.** Høyden måles for alle steg i nettleseren, på Mac 1440 × 900 og iPad 1180 × 820. Sjekk også at det ikke er vannrett scrolling.


## 30. Standard fra forelesning 6 (godkjent 2026-12-02)

Gjelder alle nye og endrede simuleringer. Insertion-Sort i forelesning 1, tema 4, er referansen. Den åpnes i nettleseren før arbeidet starter, og den endres ikke.

- **Layout.** Figur og tabell til venstre. Knapper, pseudokode, variabelpanel og gul forklaringsboks til høyre (`Sim6` i `forelesning-06/lec6-felles.tsx`). Under 820 px skjermbredde legges delene under hverandre. Hele simuleringen skal få plass på Mac 1440 × 900 og liggende iPad 1180 × 820 uten scrolling, og høyden skal være stabil (avsnitt 26).
- **Verdibokser og indekspiller.** Verdier er firkanter, indekser er piller. Samme form i figur, tabell, variabelpanel, gul boks og tekst. Markup: `{{navn:verdi}}` for verdi, `{{pnavn:verdi}}` for indeks, og `[[navn:tekst]]` for fargede variabelnavn.
- **Fargekoder.** Samme variabel har samme farge i figur, pseudokode, variabelpanel, tabell, gul boks og matematikk. Gjenbruk etablerte farger fra `lec6-farger.tsx` (`VCOL6`). Inaktive elementer og historikk dempes. Grønt brukes for ferdige eller bekreftede resultater.
- **Gul forklaringsboks.** Én eq-linje med beregningen med konkrete verdier, og én txt-linje med hva som skjer, hvorfor, og resultatet. Forklaringen samsvarer med aktiv kodelinje, figur og variabelverdier i samme steg.
- **Figur først.** Hvert steg viser faktisk utvikling i figuren (elementer kommer til, endres eller dempes). Tabellen fylles rad for rad, og den som regnes ut nå, er markert.
- **Kun relevant pseudokode.** Bare linjene som kjøres vises. Ingen linjer kuttes.
- **Sammenleggbare eksempler.** Lengre gjennomregnede eksempler ligger i `Eks` med tittel som sier hva som regnes ut (`Eks` i `shared/felles-losning.tsx`).
- **Kontroll.** Hvert steg kontrolleres i nettleseren i lys og mørk modus, med fargematching mellom figur, pseudokode, panel og gul boks. Overlapp og kutting kontrolleres automatisk og visuelt.

## 31. Identiske brikker og tydelig avslutning (gjelder alle forelesninger, fra 2026-12-02)

**Brikker er identiske overalt.** Verdibokser (firkanter) og indekspiller har samme tekstfarge, kantfarge, fyllfarge og form i
figur, variabelpanel og gul forklaringsboks. Bare størrelsen kan variere. Brikkene skal gjenbrukes, ikke lages som egne varianter.

- Gjenbruk en felles palett per forelesning. Forelesning 4 bruker `CHIP_C` og `chip(rolle)` i `forelesning-04/lec4-felles.tsx`.
  `Sq` og `Pill` tar `role`, og `VarsPanel`, `markBox` (gul boks) og figuren bruker samme `chip`.
- Brikkene er ugjennomsiktige og lyse i både lys og mørk modus, slik at de ser like ut uansett tema. Fargene er de mørke
  variantene fra gul boks, med kontrast minst 4,5:1 mot lys bakgrunn.
- Indeksen under en celle har samme farge som pekeren eller rollen som står der (for eksempel rosa for pivot).
- Nøytrale elementer er hvite med grå kant (`b`).

**Fargekoding bare for variabler og uttrykk.** Automatisk farging av variabelnavn i formler (`autoEq` i `lec4-felles.tsx`)
gjelder bare bokstaver som står alene som symbol, ved siden av operator, parentes, komma, kolon eller linjeskille. Bokstaver
som er del av et ord, farges aldri. Eksempel: `p` i «Sorter på enere» og `i` i «settes inn … i bøtte» skal være vanlig tekst.
Rotårsaken var at `\b` i JavaScript ikke regner æ, ø og å som bokstaver, så «på» ga et treff på `p`. Regex må bruke
`\p{L}` og `\p{N}` med flagget `u`. Kontroll: søk etter enkeltbokstaver med farge i alle gule bokser (`div[aria-live]`) i
hele forelesningen, og sjekk at ingen står inni ord.

**Tydelig avslutning.** Det siste steget i hver simulering:

- har `final: true`, slik at den gule boksen viser «Ferdig!» først i første linje,
- markerer det endelige resultatet i grønt, der det er relevant (`done` i figuren, `g` i brikkene),
- forklarer kort hva algoritmen fant, sorterte, beregnet eller returnerte,
- beholder siste aktive kodelinje og korrekt sluttilstand i figuren,
- skiller mellom det algoritmen skulle finne opprinnelig og lokale variabler som har endret seg. Variabelpanelet viser det
  opprinnelige svaret (for eksempel `i = 4`), og forklaringen sier eksplisitt at den lokale verdien var noe annet (for eksempel
  «I siste delarray var den lokale rangen 2»).

Eksempel fra Randomized-Select: «Ferdig! Det 4. minste tallet er 4».

**Kontroll.** Sjekk det siste steget i lys og mørk modus, og sjekk at brikkene i figur, variabelpanel og gul boks har samme
farge og form. Ved avvik er det brikkene som skal rettes, ikke fargene i den ene delen.

## 32. Felles rollefunksjon (anbefalt for alle nye simuleringer, fra forelesning 5, 2026-12-02)

Fargene i figur, variabelpanel og gul boks kan ikke avvike hvis alle tre leser fra samme sted. Dette er implementert i forelesning 5 (`lec5-farger.tsx`) og er anbefalt for alle nye og endrede simuleringer.

- **Én palett per forelesning.** Hver rolle har én farge (`CHIP5`). Brikken (`chip5(rolle)`) gir tekst, kant og bakgrunn. Variabelpanelet, verdibokser i gul boks og figurens firkanter og piller bruker samme brikke.
- **Rolle i stedet for farge.** Figuren, teksten og variabelpanelet sender roller, ikke fargekoder. Tilstander (`bytt`, `ok`), fjernede elementer (`dim`), tall uten variabel (`t`) og variabler er roller i samme palett.
- **Én funksjon for plassene.** `cellRole(p, c)` og `pillRole(p, c)` avgjør rollen til en plass og til indeksen under den. Figuren, teksten og arrayene i den gule boksen bruker de samme funksjonene. Da kan en verdi i teksten ikke få en annen farge enn plassen den viser.
- **Prioritet.** Tilstand (`bytt`, `ok`) først, deretter sortert område, deretter en verdi-variabel (for eksempel `x` eller `max`), deretter en indeks (`m`, `l`, `r`, `i`, `y`), og til slutt nøytral (`t`) eller fjernet (`dim`). Indeksen under en plass følger den indeksvariabelen som peker dit, og ikke verdien.
- **Verdi, indeks og node.** Verdier er firkanter (`{{rolle:verdi}}`), indekser er piller (`{{prolle:indeks}}`), og trenoder er runde. Variabelnavn i tekst er `[[rolle:tekst]]`.
- **Resultat.** Sluttsteget markerer resultatet med `ok` i figur, variabelpanel og gul boks. Returnert verdi vises i egen boks til høyre for figuren (`fig.ret`), slik at den ikke forveksles med heapen.
- **Bytt beholder sin farge i figur og tekst.** Variabelpanelet viser variabelens egen farge.
- **Kontroll.** For hvert steg: samme rolle har samme tekst-, kant- og bakgrunnsfarge i figur, variabelpanel og gul boks. Kontrollen leser den innebygde stilen (`style.color`, `style.border`, `style.background`) på alle elementer med `data-chip`, og ikke den beregnede stilen. Beregnet stil er midt i en overgang på 0,2 s og gir falske avvik.
- **Sluttsteg.** Gul boks har «Ferdig!» (`final: true`), en eneste aktiv kodelinje (den siste som ble utført), og det endelige resultatet i grønt.

## 33. Gul forklaringsboks (gjelder alle forelesninger)

Den gule boksen skal bruke samme rollefarger som figuren, pseudokoden, tabellen og variabelpanelet. Fargene i boksen er ikke
pynt: de gjør det mulig å se hva som står i hvert steg.

- **Alt som er en variabel, verdi, indeks, gjenstand, flaske eller bokstav har rollefarge.** Verdier og indekser er brikker
  (`{{rolle:verdi}}` og `{{pRolle:indeks}}`), og fargede navn og ord er `[[rolle:tekst]]`. Brikkene er identiske med figur og
  variabelpanel. Overskrift, beregning og forklaring har farge.
- **Sanne sammenligninger og bekreftede resultater er grønne** (`[[ok:…]]`). Falske sammenligninger og tap er røde (`[[bad:…]]`).
- **Ord uten rolle er vanlig tekst.** Enheter (l, kr, kg) og vanlige ord skal ikke fargekodes.
- **Korte forklaringer.** En overskrift, én beregning og én setning om hva som skjer. Gjenta ikke en beregning som allerede står i
  figuren eller overskriften.
- **Mørk modus.** Ord direkte på sidens bakgrunn bruker `--t7-*`-variabler (lysere i mørk modus). Boksen har lys bakgrunn i begge
  moduser, og bruker brikkefargene direkte.

**Kontrollmetode (gjøres for hvert steg i alle simuleringer, i lys og mørk modus).** Automatisk kontroll av brikkene er ikke nok:
den finner ikke en variabel som står som vanlig svart tekst. Derfor leses den synlige teksten i boksen.

1. Gå gjennom alle steg, og for hvert steg: finn den gule boksen (`[aria-live="polite"]`) og gå gjennom alle tekstnoder i den.
2. Hopp over en tekstnode som ligger inne i et element med `data-chip` eller med inline farge.
3. Samle resten som har siffer eller enkeltbokstaver. Regexen må bruke `\p{L}`, ellers blir æ, ø og å feilaktig behandlet som
   ordgrenser.
4. Gå gjennom listen for hånd. Enheter, vanlige ord som «i», og funksjonsnavn i kodesteg er akseptable. Alt annet skal ha rollefarge.
   Sjekk også at ingen `[[`- eller `{{`-rester er synlige.

```js
// Kjernen i kontrollen: ufargede fragmenter i den gule boksen, for ett steg.
function ufargede(yb) {
  const funn = [];
  const tw = document.createTreeWalker(yb, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = tw.nextNode())) {
    const t = n.textContent.trim();
    if (!t) continue;
    let el = n.parentElement, farget = false;
    while (el && el !== yb) {
      if (el.hasAttribute('data-chip') || el.style.color) { farget = true; break; }
      el = el.parentElement;
    }
    if (!farget && /\d|(?<!\p{L})\p{L}(?!\p{L})/u.test(t)) funn.push(t);
  }
  return funn;
}
// Bruk: for hver seksjon med data-sim: klikk «Start», og for hvert steg «Neste» og kall ufargede(yb).
```

Kontrollen er gjort for forelesning 7 (2026-12-02). Den skal gjøres på nytt for hver ny forelesning, før godkjenning.

## 34. Erfaringer fra forelesning 8 (2026-12-02)

- **Én rollepalett.** Forelesning 8 bruker `CHIP8` i `forelesning-08/lec8-farger.tsx`, med brikkene `chip8(rolle)`, `box8`, `VarsPanel8`, `YellowBox8`, `TabellBoks` og `Rekke8`. Figur, pseudokode, variabelpanel, tabeller, køer og gul boks leser samme farger. Tidligere var det egne variabelfarger (`--v-*`) for lec8.
- **Kanter.** Kanttypene (`tree`, `back`, `fwd`, `cross`) og aktiv kant (`cur`) har egne roller og samme strek i alle figurer (avsnitt 20). Bakoverkant er rød og stiplet. Grønn er trekant, og oransje er aktiv kant.
- **Ord med bokstav.** Variabler, verdier og nodenavn i gul boks er firkanter eller farget tekst. Nodenavn er nøytrale firkanter (`{{t:A}}`). `i` og `å` er vanlige ord og er akseptert.
- **Prosa.** `rt8` i `lec8-farger.tsx` farger `[[rolle:…]]` med rollens farge, også i tekst utenfor simuleringene. Tidligere ble `[[u8:…]]`-markup ikke farget (klasse uten CSS).
- **Ferdig-steg.** Alle simuleringer slutter med `final: true`, og gul boks viser «Ferdig!» først. Det endelige resultatet står i tekst og i figur.
- **Figurer.** Sterke komponenter markeres med en halo rundt hver node, ikke med rektangler, fordi komponentene ikke er rektangulære og rektanglene overlappet. Nodetekst står lenger fra ringen.

**Kontroll.** Automatisk kontroll for alle steg i BFS, DFS, H9, topologisk sortering og SCC: ingen ufargede bokstaver eller tall i gul boks, ingen rest av markup, og samme rolle har samme tekstfarge i hele steget. Visuell kontroll i nettleseren i lys og mørk modus for sluttsteg, tidlige og midtre steg.

**Rettet etter visuell gjennomgang (samme dag).** Automatisk kontroll fanger ikke farger i SVG, i pseudokode, i nodetilstand eller i feil rolle. Derfor ble disse rettet etter å ha sett stegene i nettleseren:
- Ytre løkke i DFS: variabelen `u` settes før hvert steg, slik at variabelpanelet viser samme node som teksten. Nodene i «svarte, hopp over» er nøytrale brikker, ikke `u`.
- SCC: nodene beholder fasens tilstand i fase 2 og 3, i stedet for å bli hvite. Komponentene vises med fylte halo, ikke stiplet ring, så de ikke ser ut som `u`-ringen. Komponentfargene er `k1`–`k4` og er ikke lik variabelfargene.
- Aktiv kant er guloransje (`cur`), skilt fra rød bakoverkant og falske sammenligninger. Kryss-kant er gulbrun (`cross`).

**Siste rettelse (samme dag).**
- **Prioritet i H9.** `p` er samme brikke (`chip8('p')`) i grafen (etikett under noden), i prioritetskøen og i gul boks.
- **Nodetilstand og variabelroller.** Hvit, grå og svart er fyll og kant på selve noden. Variabelrollene vises som ring (`u`, `v`), som tekst under noden (`d`, `f`, `p`, `#`), og som kanter. Ingen variabelrolle brukes som nodefyll.
- **Pilhoder i eksamenskort.** Hver graf har egne id-er for pilhodene. Like id-er gjorde at pilene forsvant i kort der flere grafer lå på samme side. Øving 8, spørsmål 17 og 5 er kontrollert etter endringen, og alle `marker-end` peker nå på en finnes definisjon.

**Gjenstående avvik.**
- Ikke alle steg i BFS, DFS, H9, topologisk sortering og SCC er visuelt kontrollert. Det er gjort stikkprøver, og automatisk kontroll er kjørt på alle steg i BFS, DFS og H9.
- `d` (oransje) og aktiv kant (`cur`, guloransje) ligger nær hverandre i fargen. De forekommer i samme figur i BFS, men er ikke sammenblandet.
- `p` og kryss-kant (`cross`) er begge gulbrune. De forekommer ikke i samme simulering.
- Eksamenskort som ikke er nevnt over, er ikke visuelt kontrollert etter endringen i `Graph`.
- Repository-wide ESLint har feil i andre filer (ikke forelesning 8).

## 35. Erfaringer fra forelesning 9 (2026-12-02)

- **Trær med roten øverst.** Disjunkte mengder og Kruskal-skogen tegnes med roten øverst og barna under forelderen. Hver node har fast x-posisjon, og y-posisjonen følger dybden, så en node bare flytter seg vertikalt. Stikomprimering vises som at A flytter opp fra nivå 2 til nivå 1. Pilen peker mot forelderen. Rangetiketten legges der den ikke krysser en peker, en node eller en annen etikett.
- **Nøytrale noder** er uten fyll, med kant og tekst i `var(--fg)`, og tilpasser seg lys og mørk modus.
- **Rollenoder og etiketter** (ekstra etiketter og vekter også) er brikker: lys tint av rollefargen (`tint9`), rollens kant og rollefargen som tekst (`Pill9`). Det er samme oppbygning som verdibokser i forelesning 5.
- **Nodenavn** A–E er nøytrale brikker i gul boks og får ikke variabelfarge. Kantsettet A skrives eksplisitt som `[[A:A]]`.
- **Tall i gul boks** får rollefarge fra konteksten: rang etter «rang», key etter «key», og vekt i summer og mot key. Andre tall er nøytral tekst.
- **Fargene forklares i steget**, ikke i en legende.
- **Sluttsteg.** Alle simuleringer har `final: true` og «Ferdig!» først i gul boks. Sluttresultatet er grønt (`[[ok:…]]`). Sanne sammenligninger er grønne, og falske er røde (`[[bad:…]]`).

**Gjenstående avvik.**
- Lilla komponentfarge (`COMP9`) og fiolett `key` ligger nær hverandre. Komponentene er ikke variabler, men farge alene skiller dem ikke.
- Liggende iPad (1180 × 820) og telefon er ikke kontrollert visuelt. Nettleserpanelet er 800 px bredt, så visuell kontroll er gjort på lav oppløsning.
- Eksamenskort og øvingsfigurer i tema 7 bruker samme `G9`-figur, men er ikke visuelt kontrollert etter endringen.
- Prim har ingen falsk sammenligning i denne grafen. Rødt for falsk sammenligning er kontrollert i kode, ikke i en simulering.

## 36. Krav for alle forelesninger (fra forelesning 9, 2026-12-02)

Disse kravene gjelder alle nye og endrede figurer og simuleringer.

1. **Figurbakgrunner er transparente** eller følger gjeldende tema. Ingen figur har en fast lys bakgrunn, og ingen figur tvinger lys modus.
2. **Nøytrale noder tilpasser seg lys og mørk modus.** De har ingen fyll, og kant og tekst bruker `var(--fg)`.
3. **Kontrast kontrolleres mot elementets faktiske bakgrunn.** Det er fyllet på brikken eller tinten under teksten, eller bakgrunnen til simuleringen i den modusen som vises. Ikke en antatt hvit bakgrunn. Kontrollen er minst 4,5:1.
4. **Roten står øverst** i visualiseringer av rotfestede trær og disjunkte mengder. Barna ligger under foreldrene, også etter stikomprimering. Pilene peker mot forelderen.
5. **Nodenavn farges ikke automatisk** som variabler med samme navn. Variabelen skrives eksplisitt, for eksempel `[[A:A]]`.
6. **Rollefarger** er de samme i figur, pseudokode, variabelpanel, tabell og gul boks. Tall og etiketter med rolle (rang, key, vekt) får rollens farge.
7. **Kontroll i nettleseren** i lys og mørk modus: overskrift, «Ferdig!», markup-rester, ufargede tall og bokstaver i gul boks, kontrast mot faktisk bakgrunn, tekst utenfor figuren, tekst mot tekst og kant mot node eller tekst. Den automatiske kontrollen er et supplement til det visuelle.

## 37. Erfaringer fra forelesning 10 (2026-12-02)

- **Gul boks med markup, ikke bare automatisk farging.** `lt10` i `forelesning-10/lec10-farger.tsx` leser `[[nøkkel:tekst]]`
  (farget tekst), `{{t:navn}}` (nodenavn som nøytral brikke) og `{{nøkkel:tekst}}` (variabelbrikke). Enkeltbokstaver u, v, d, w, π, Q
  og S i ren tekst farges automatisk. `s` farges ikke automatisk, fordi `s` også er et nodenavn. Hjelperne `dK10`, `wK10`, `vd10`, `vpi10`,
  `nd10`, `ok10` og `bad10` bygger markup for d-verdier, vekter, `n.d`, `n.π`, nodenavn, sann og falsk.
- **Nodenavn er aldri variabler.** I forelesning 10 er `d` et nodenavn i DAG-grafen, og `s` er nodenavn i alle grafene. Nodene skrives som
  `{{t:…}}` i gul boks og i sluttekstene, og variabelen `d` skrives som `[[d:d]]` eller `n.d`.
- **Grønn er bare for sann og bekreftet.** Vekter (w) er oliven, ikke grønne, slik at «Ja» og «sann» ikke forveksles med kantvekter. Oliven er valgt bort fra fiolett v og oransje d.
  Falsk og tap er rød (`[[bad:…]]`).
- **Sluttsteg.** Alle simuleringer har `final` på siste steg, og gul boks viser «Ferdig!» først. Sluttstegene gir de endelige avstandene
  (`dist10`): graf A (t = 2, x = 4, y = 7, z = −2), DAG (b = 2, c = 6, d = 5, e = 3) og graf C (t = 8, x = 9, y = 5, z = 7).
- **RELAX.** Sammenligningen er skrevet som `v.d = dv > du + w = sum? Ja/Nei`, med tallene i sine farger. Sammenligningsboksen viser
  `dv > sum`: sann og oppdater i grønt, falsk og ingen endring i rødt.

**Kontroll (2026-12-02).** Automatisk tekstkontroll (`ufargede`, avsnitt 33) er kjørt på alle steg i RELAX, Bellman-Ford (graf A og
graf B), DAG og Dijkstra (graf C og graf FAIL). Den fant ingen ufargede variabler, bare standardord som «i» og «og», tall i henvisninger
(«forelesning 8»), og `Nøkkelen i Q` og «er allerede i». Ingen markup-rester. Visuell kontroll i nettleseren er gjort i lys og mørk modus
for RELAX (steg 4), Dijkstra (steg 7), DAG (steg 10, sluttsteg og etiketter) og Bellman-Ford (steg 17 og sluttsteg).

**Gjenstående avvik.**
- Ikke alle steg er sett visuelt. Automatisk kontroll er kjørt på alle, og visuell kontroll er gjort på stikkprøver.
- Liggende iPad og telefon er ikke kontrollert visuelt.
- `w` (oliven) og «ja»-grønn (`#166534`) ligger nær hverandre i fargen. Vekter og «ja» står i ulike posisjoner i teksten, men det er et avvik.
- Prioritetskøen Q (rosa) og komponentene i Prim-figurene er ikke kontrollert etter endringen.
- PRINT-PATH er ikke i lysarkene for forelesning 10, og er merket som avvik i pensumkontrollen.
- Etikettene i DAG-figuren er flyttet, slik at `d=6` og `π=d` ikke står oppå hverandre. `π=d` står fortsatt nær vekten `−1` i sluttsteget.
- Den statiske topologifiguren (tema 4) har fem noder (a, s, b, c, d), mens DAG-simuleringen har seks (e også). Figuren er en generell illustrasjon, og er ikke endret.

## 38. Én kilde for rollefarger, og kanter som bare endrer farge (gjelder alle forelesninger, fra forelesning 11, 2026-12-03)

- **Én felles kilde.** Alle rollefarger i en forelesning står i én liste i fargefilen (`ROLLE11` i `forelesning-11/lec11-farger.tsx`
  er mønsteret). Hver rolle har en lys variant (lys flate: gul boks, brikker, KaTeX) og en mørk variant (mørk flate: figur og matrise i
  mørk modus). Figur, matrise, variabelpanel, pseudokode, brikker, gul boks og KaTeX skal lese fra den listen, og ingen steder skal ha
  egne hex-verdier for en rolle.
- **KaTeX får fargen som fast hex-verdi** fra samme liste. Ingen CSS-regler skal oversette KaTeX-farger ved å matche på `rgb(…)`-verdier.
  En slik regel blir stående med gamle verdier når paletten endres, og det ga gul j i formler i forelesning 11.
- **Ulike roller skal være tydelig forskjellige.** Sjekk minst i, j, k, d og π i både lys og mørk modus. Rød er forbeholdt negative
  tall, og den må ikke ligne på en annen rolle. Oransje ligner for mye på rød, og er ikke brukt for roller i forelesning 11.
- **Kodevinduet er mørkt i begge moduser.** Der brukes de lysere variantene av samme roller. Det er et unntak, fordi kontrasten
  mot en mørk flate krever det.
- **Markerte kanter endrer bare farge.** En kant eller relevant vei som markeres skal ha samme tykkelse, samme pilspiss, samme form
  (stiplet eller ikke), samme størrelse og samme plassering som en vanlig kant. Bare fargen endres. Kantene i forelesning 11 bruker
  `EDGE_W` i `lec11-felles.tsx`.
- **Kontroll på den vanlige forelesningssiden.** Fargematching sjekkes i nettleseren, i lys og mørk modus, og ikke bare med
  automatiske tester. Automatisk kontroll kan lese den faktiske fargen på hver rolle i formler, subskript, SVG og brikker, og avdekke
  en rolle som har to farger.
- **Indekser i subskript** får sin egen rollefarge. For eksempel er i i d₄₂ blå, og 2 er rosa.

## 39. Rollefarger, brikker og utregninger (gjelder alle forelesninger, fra forelesning 12)

**Farger**
- **Én farge per rolle.** Hver rolle har én hex (`c`) i `ROLLE12` (`lec12-farger.tsx`). Den brukes til tekst, kant, strek og pilhode i figur, variabelpanel, pseudokode og gul boks.
- **Mørk side.** Tekst på mørk side og kodevinduet bruker `dark` i samme `ROLLE12` (CSS-variabelen `--c12-*`). Det er den eneste forskjellen mellom moduser for rollene. Gule bokser bruker ingen egne varianter.
- **Formler.** Transparente, med fargen `c` på lys side og `dark` på mørk side. Formelen skrives på nytt når temaet byttes. Ingen formel har lys eller hvit bakgrunn i mørk modus.
- **Kontrast.** Tekst skal være lesbar på sin bakgrunn i begge moduser. Der én farge ikke kan nå 4,5:1 på både lys og mørk side, brukes den mørke varianten på mørk side.
- **Ingen hvite bakgrunner i mørk modus**, verken på kort, tabeller, formler eller figurer.

**Visuell representasjon**
- **Verdier er ren farget tekst.** Tall, flyt, kapasitet, restkapasitet og variabler er rollefarget tekst, uten boks, bakgrunn eller hvit kontur. Det gjelder figur, variabelpanel og gul boks, og etiketter på kanter.
- **Noder er sirkler.** Rollenoder (for eksempel s og t) har rollens tint og kant. Nøytrale noder tilpasser seg temaet, med bakgrunn og kant i tekstfarge. I gul boks, som alltid er lys, er nøytrale noder transparente med mørk kant.
- **Boks eller brikke brukes bare der den gjør steget lettere å forstå.** Ikke som standard for alle verdier.
- **Ingen hvit halo rundt tekst.** Etiketter skal ikke krysse kanter eller noder.

**Symboler i kode, tabell og utregning**
- **Samme symbol, samme farge og form** overalt på siden. For forelesning 12: `f` flyt (fiolett), `p` forøkende sti (oransje), `c_f(p)` flaskehals (fuchsia), `c_f` restkapasitet (grønn). `G_f` er vanlig tekst, fordi `f` der er restnettet.
- **Bare hele symboler farges.** Bokstaver inne i ord farges aldri, for eksempel `p` i «på».
- **Gruppefarger for linjer.** Linjenumrene i kodevinduet, tabellradene og leddene i utregningen har samme gruppefarge (`lineColors`).
- **Samme notasjon overalt.** Asymptotiske uttrykk skrives likt i kode, tabell, utregning og resultat, for eksempel `O(VE^2)`.
- **Utregninger.** Utregningen vises i korte mellomsteg, fordi pensum krever at kjøretidsutregningen forstås (pensumheftet, læringsmål Z6). Tabellen har antall ganger, kostnad per gang og total kostnad, og gruppefargene går gjennom alle stegene.
- **Kontroll.** Gå gjennom hele siden, ikke bare én del. Sjekk at samme symbol har samme farge i kode, tabell, utregning, resultat og eksamenskort, i lys og mørk modus.

**Kjent avvik.** Tett flytnett i matching (tema 6, runde 2–3): etiketter ligger nær kanter og noder.

## 40. Forelesning 13: simuleringer etter Insertion-Sort-oppsettet (2026-12-03)

- **Ett oppsett for alle simuleringer.** `Sim13` i `forelesning-13/lec13-sim.tsx` gir samme layout som Insertion-Sort: figur til venstre,
  og til høyre knapper, pseudokode, variabelpanel, ja/nei-markering og gul forklaringsboks. Stegtelleren står i tittelen.
- **Gul boks med to linjer.** `eq` er beregningen eller sammenligningen med verdier. `txt` er hva som skjer og hvorfor.
- **Ja og nei.** Sann sammenligning er grønn («Ja, sant»), og falsk er rød («Nei, falsk»). Det gjelder både figur og gul boks.
- **Ferdig.** Siste steg har `final: true`, og gul boks viser «✓ Ferdig!» først, i grønt.
- **Én rollepalett.** `ROLLE13` i `forelesning-13/lec13-farger.tsx` gir én farge per variabel. Brikkene (`Box13`) og teksten
  (`[[rolle:tekst]]`, `{{rolle:verdi}}`) leser fra samme palett. Figur, kode, variabelpanel og gul boks bruker dem likt.
- **Tallinjen for binærsøk.** lo er cyan, hi er gul-brun, k er fuchsia og p er oransje. Den samme fargen står i kode, variabelpanel,
  figur og gul boks. Rød brukes bare for nei, og grønn bare for ja og ferdig.
- **Grafer.** Sjekkede kanter er grønne, kanten som sjekkes nå er blå, og en feil kant er rød og stiplet. Den buer utenom nodene,
  så den ikke ser ut som en kant som går gjennom en node.
- **Kontroll.** Alle steg er kontrollert i nettleseren, i lys og mørk modus. Overlapp og kutt er sjekket automatisk.

## 41. Forelesning 14: reduksjoner i Sim13-oppsettet (2026-12-03)

- **Reduksjoner er simuleringer.** Hver reduksjon bruker samme oppsett som `Sim13` i forelesning 13: figur til venstre, og knapper, ja/nei og gul boks til høyre. Det gjelder også bevisoppskriften og widgetene i VERTEX-COVER → HAM-CYCLE.
- **Variabler i den gule boksen har figurens farge.** Hver variabel i formel og tekst får rollen den har i figuren, via en fargeregel per simulering (`R14_*` i `lec14.tsx`). Den gule boksen bruker de lyse variantene, og figuren de mørke i mørk modus. Symboler som ikke er variabler, er ufarget (for eksempel φ og NP).
- **Tilstand har forrang over rolle i figuren.** Valgte noder og rader er grønne. Når den siste formelen viser de valgte variablene, bruker den samme grønne farge (`eqRules`).
- **Ett eksempel gjennom hele reduksjonen.** Figuren viser én instans som omformes steg for steg. Eksemplene er kretsen, stjernen med k = 1 og tabellen for SUBSET-SUM.
- **Ja-svar til slutt.** Siste steg har et spørsmål med grønn «Ja, sant» og «✓ Ferdig!», og det endelige resultatet står i den gule boksen.
- **Ingen legende over figuren.** Fargebetydningen står i steget der den brukes.
- **Ikke gjenta i figur og gul boks.** Likheter står i den gule boksen, ikke i figuren.
- **Reduksjonsfunksjonen `f`** har en egen farge (amber), den samme som pilene.
- **Avvik.** VERTEX-COVER → HAM-CYCLE er en forenkling av CLRS-konstruksjonen. Det står i pensumkontrollen for forelesning 14.
