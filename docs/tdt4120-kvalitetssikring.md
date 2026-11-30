# TDT4120: faglig kvalitetssikring, én forelesning om gangen

Dette dokumentet er arbeidsinstruksen for å kvalitetssikre en forelesning i `src/data/tdt4120-forelesninger/`.
Det skal leses av fremtidige Claude Code-chatter før de endrer innholdet. Den synlige siden skal ikke ha
pensumsjekklister. Dekning, status og åpne punkter står her.

## Gjeldende instrukser (les først)

- Denne filen er eneste kilde for kvalitetskrav, visuelle prinsipper og arbeidsmetode. Ved motstrid gjelder «Visuelle prinsipper», «Kvalitetskrav», «Arbeidsmetode», «Erfaringer fra forelesning 1–4» og «Oppstart for neste chat».
- Statuslogger («Status: …», «Runde …», «Samlet faglig sluttkontroll», «Fremdrift» og «Status ved overgang …») er historikk. De forteller hva som er gjort, og er ikke instruksjoner.
- Godkjenningsstatus og restpunkter står under «Godkjenningsstatus og restpunkter».
- Godkjente referanser: Insertion-Sort (forelesning 1), Merge-Sort (forelesning 3) og forelesning 4 (Counting-, Radix-, Bucket-Sort og Randomized-Select). De skal ikke endres uten at Julie ber om det.
- Alt arbeid gjøres lokalt. Ingenting pushes, merges, publiseres eller gjøres til PR uten at Julie ber om det. Utviklingsserveren skal kjøre. Commit i små, logiske commits, med engelske meldinger.
- Forelesning 5 og forelesning 6 er godkjent av Julie 2026-11-28. Forelesning 7 skal startes i ny chat. Ikke begynn på forelesning 7, eksamens- eller øvingsoppgaver før Julie ber om det.
- Permanente kvalitetskrav fra forelesning 6 står under «Permanente kvalitetskrav (fra forelesning 6)». De gjelder alle forelesninger fremover.

## Varig kvalitetskrav (gjelder alle forelesninger)

Julie har gitt dette kravet. Det gjelder alle forelesninger fremover, og det står her ordrett:

> Brukeren er nybegynner og skal lære pensum fra nettsiden. Brukerens godkjenning er primært en vurdering av pedagogikk, forståelighet og visuell utforming. Den erstatter aldri selvstendig faglig kvalitetssikring mot de offisielle kildene. Dette gjelder alle forelesninger fremover. Arbeid kun med forelesning 6 nå. Ikke endre andre forelesninger, ikke push, merge eller publiser. Fullfør kvalitetssikringen før du ber om godkjenning igjen. La utviklingsserveren fortsette å kjøre.

Konsekvens: før en forelesning sendes til godkjenning, er den faglig kontrollert mot pensumheftet 2026, de offisielle lysarkene, CLRS 4th ed. og F1–F9 og Z1–Z10. Hvert steg i simuleringene er kontrollert i nettleseren med skjermbilde. Forklaringene er lest som en nybegynner ville lese dem. Julies godkjenning kommer etterpå og erstatter ikke denne kontrollen.

## Permanente kvalitetskrav (fra forelesning 6)

Disse kravene gjelder alle forelesninger fremover. De er lært av forelesning 6, der godkjenningen ble trukket tilbake to ganger før den ble gitt.

- **Faglig kvalitetssikring er utviklerens ansvar, ikke Julies.** Julies godkjenning er primært en vurdering av pedagogikk, forståelighet og visuell utforming. Den erstatter ikke faglig kontroll mot pensumheftet 2026, de offisielle lysarkene, CLRS 4th ed. og F1–F9 og Z1–Z10.
- **Fargekoding kontrolleres visuelt, ikke bare gjennom DOM og CSS.** Skjermbilde av hvert relevant steg er nødvendig. DOM-kontroll av farger er et supplement, ikke en erstatning.
- **Skill mellom variabelfarger og aktive markeringer.** Variabelfargen brukes på tall og tekst. Aktiv markering er en ramme eller ring rundt elementet, ikke en ny farge på variabelen. En aktiv node skal ha samme tallfarge som sin variabel.
- **Nettundersøkelse før simuleringene bygges.** Relevante visualiseringer skal undersøkes og dokumenteres før arbeidet starter, slik at valget av framstilling er begrunnet.
- **Alle temasidene skal gjennomgås faglig og pedagogisk.** Ikke bare pseudokode, kjøretider og beregninger. Nye begreper skal forklares før de brukes, og det skal ikke være innhold utenfor pensum.
- **Layouten tilpasses hver algoritme.** Det finnes ikke én fast layout. Den gule boksen kan stå under illustrasjonen eller i høyre kolonne, avhengig av hva som gir best utnyttelse av skjermen og best forståelse. Godkjente simuleringer er referanse, ikke mal.
- **Julies godkjenning erstatter ikke faglig kvalitetssikring.** En godkjenning betyr at pedagogikk og visuell utforming er godkjent. Det betyr ikke at det faglige er kontrollert.

## Permanente krav til grafvisualiseringer (fra forelesning 8, godkjent 2026-11-28)

Julie har godkjent forelesning 8. Disse erfaringene gjelder alle grafsimuleringer fremover, og de står her slik at de ikke må påpekes på nytt.

- **Nodeplassering:** plasser nodene slik at grafen er naturlig og intuitiv, og slik at den utnytter skjermplassen. Plasseringen er fast gjennom hele simuleringen. Velg posisjoner der ingen kant går gjennom tall, etiketter eller andre noder. Kontroller dette visuelt, ikke bare i koordinater.
- **Pilspisser:** pilspissen har samme farge som kanten, har fast størrelse og stopper presist ved nodens kant. Pilene skal ikke overlappe noder eller tall.
- **Kantfarger:** hver kantklasse har én egen farge, og fargen er den samme i grafen, i forklaringen og i legenden. Rosa er reservert for variabelen n og brukes ikke på kanter.
- **Nodetilstand og aktive markeringer skilles:** nodetilstanden vises som fyll på noden (hvit = ikke oppdaget, grå = oppdaget men ikke ferdig, svart = ferdig). Navnet på noden har alltid kontrastfarge og må være lesbart i alle tre tilstander. Aktive markeringer (for eksempel den noden som behandles, og naboen som sjekkes) er ytre ringer eller rammer i variabelfargen. De skal ikke overskrive nodefyllen.
- **Variabelfarger:** u og v har samme farge i grafen, i pseudokoden, i variabelpanelet og i den gule forklaringsboksen. En variabel skal ikke bytte farge fordi den blir aktiv.
- **d, f og π:** d og f har sine egne farger, og de vises ved nodene med etiketter (`d=`, `f=`), i tabellen og i den gule boksen. Når bare én av dem er satt, vises bare den, med etikett.
- **Etiketter:** etiketter skal ikke gå gjennom kanter. Lange nodenavn skal sentreres og holdes innenfor sirkelen.
- **Flere faser:** algoritmer med flere hovedfaser (for eksempel SCC) får tydelige faseoverskrifter. Overgangen mellom faser skal vises tydelig, også når grafen transponeres. Kantlisten for den transponerte grafen vises eksplisitt.
- **Ulike tall i samme figur:** når to kjøringer av samme algoritme gir tall for samme node (SCC: første og andre DFS), skal tallene holdes adskilt og merkes med hvilken kjøring de tilhører.
- **Legender:** bare nødvendige legender. Kantfarger forklares i en kompakt legende hvis det trengs.
- **Layout:** hele pseudokoden uten intern scrolling. Navigasjonsknapper øverst i høyre kolonne. Variabelpanelet åpent. Ingen figur, tabell eller forklaring klippes.

## Permanent pedagogisk krav: minst mulig tekst (fra forelesning 7, 2026-11-28)

Julie har gitt dette kravet. Det gjelder forelesning 7–14, sluttkontrollen av tidligere forelesninger, og alle nye temasider. Det står her ordrett i kjernen:

> Mest mulig læring med minst mulig tekst, uten å miste pensumdekning. Nettsiden skal være et effektivt læremiddel, ikke en ny lærebok. Jeg skal kunne gå raskt gjennom hver temaside og forstå hovedinnholdet uten å måtte lese store mengder tekst.

**Regler:**

1. **Standardstrukturen for hvert tema er fire deler, i denne rekkefølgen:**
   - **Må kunne:** kort og konkret, én setning.
   - **Hvorfor:** hva kunnskapen brukes til, også kort.
   - **Hovedinnhold:** enkle forklaringer, figurer og simuleringer. De gule boksene med forklaringer beholdes, fordi de trengs for å forstå simuleringene.
   - **Fordypning:** sammenleggbare bokser (`fl-fold`, lukket som standard) med bevis, kjøretidsutledninger og nødvendige detaljer.
   - **Læringsmålkoder** (G, H, I, Z osv.) styrer innholdet, men står ikke på temasiden. Dekningstabellen i dette dokumentet viser hvilket tema som dekker hvilket mål.
2. **Vurder hvert avsnitt mot læringsmålene.** Teksten må dekke pensum. Tekst som ikke trengs for å forstå eller anvende pensum, fjernes. Innhold utenfor pensum fjernes også, eller merkes som støttestoff.
3. **Ingen gjentakelser.** En regel står én gang. Samme sak skal ikke stå i både forklaring, simulering, tabell og oppsummering. Oppsummeringer er korte og er ikke ny tekst.
4. **Illustrasjon fremfor tekst.** Lange tekstforklaringer erstattes av fargekodede illustrasjoner og simuleringer der det er mulig. Simuleringen gjør mesteparten av forklaringsarbeidet.
5. **Korte definisjoner og konkrete eksempler.** Én setning per begrep. Eksempler med tall, ikke generell prosa.
6. **Lange bevis, kjøretidsutledninger og fordypninger i sammenleggbare bokser.** Bruk `Fordyp`-boksen i `forelesning-07/lec7.tsx` (klassen `fl-fold`, lukket som standard). Alle nødvendige matematiske mellomsteg beholdes i boksen. Kjøretidens resultat står synlig som én linje.
7. **Skill det du bør lese først fra detaljene.** Synlig på siden: «Må kunne», regelen, simuleringen, eksempelet og huskeregelen. Alt annet kan åpnes ved behov.
8. **Ikke fjern læringsmål for å kutte tekst.** Kutt ordene, ikke dekningen. Kontroller dekningen mot pensumheftet før og etter kuttet.
9. **Behold de fungerende simuleringene.** Layouten bygges ikke om uten konkret grunn. Intro-tekster i simuleringer kortes til én eller to setninger.

**Kontroll før godkjenning:** Et tema er ferdig når en leser kan gå gjennom det raskt, forstå hovedinnholdet uten å åpne noen bokser, og når alle G/H/I/Z-mål fra pensumheftet fortsatt er dekket.

## Permanent krav: foreleserens temainndeling (fra forelesning 10, 2026-11-29)

Julie har gitt dette kravet. Det gjelder alle forelesninger, og det står her ordrett i kjernen:

> Nettsiden skal følge foreleserens temainndeling og rekkefølge. Du skal ikke lage din egen temainndeling basert på hva du selv synes er passende. Nødvendige grunnbegreper og hjelpeprosedyrer, som RELAX, skal plasseres naturlig innenfor foreleserens struktur. Behold den etablerte overordnede navigasjonen: Oversikt → Temasider → Eksamensoppgaver → Øvingsoppgaver → Eksamensrepetisjon.

**Kildeprioritering (alle forelesninger):**
1. Pensumheftet bestemmer pensumdekningen (læringsmålene).
2. Forelesningsslidene (`forelesnNN_kort.pdf`) bestemmer temainndelingen, undervisningsrekkefølgen og den offisielle pseudokoden.
3. CLRS, 4. utgave, supplerer faglige forklaringer og eksempler.
4. Etablerte algoritmevisualiseringer på nettet gir pedagogisk inspirasjon. Foreleserens egne simuleringer på lysarkene er referansen for hvordan grafer tegnes og markeres.

**Før en forelesning endres:** les hele forelesningen visuelt (alle sider), kartlegg temainndelingen og læringsmålene per tema, og dokumenter etablerte visualiseringer som er studert. Dette gjøres før simuleringene bygges eller endres.

**Restpunkt til sluttkontrollen (ikke påbegynt):**
- Forelesning 1–9: kontroll av temainndelingen, undervisningsrekkefølgen og temaoverskriftene mot forelesningsslidene. Det som ikke følger slidene, skal omorganiseres etter godkjenning av Julie. Ingen av disse forelesningene endres før det.

## Godkjenningsstatus og restpunkter

| Forelesning | Status |
|---|---|
| 1 Algoritmer og kompleksitet | Godkjent. Restpunkter under. |
| 2a Datastrukturer (støttestoff) | Godkjent. Restpunkter under. |
| 2b Problemer og reduksjoner (støttestoff) | Godkjent. Restpunkter under. |
| 3 Splitt og hersk | Godkjent 2026-11-28. Restpunkter under. |
| 4 Rangering i lineær tid | Godkjent 2026-11-28. Restpunkter under. |
| 5 Heapsort og trær | Godkjent av Julie 2026-11-28. Restpunkter under. |
| 6 Dynamisk programmering | Godkjent av Julie 2026-11-28. Restpunkter under «Status: forelesning 6, godkjent». |
| 7 Grådige algoritmer | Godkjent av Julie 2026-11-28. Restpunkter under «Restpunkter til samlet sluttkontroll». Statuslogg: «Status: forelesning 7, pedagogisk kutt av tekst (2026-11-28)». |
| 8 Traversering av grafer | Godkjent av Julie 2026-11-28. Restpunkter under «Restpunkter forelesning 8». Statuslogg: «Status: forelesning 8, runde 4». |
| 9 Minimale spenntrær | Godkjent av Julie 2026-11-29, med restpunkter. Restpunktene tas under sluttkontrollen etter forelesning 14. Statuslogg: «Status: forelesning 9, runde 3 (2026-11-29, godkjent med restpunkter)». |
| 10–14 | Ikke godkjent. |

**Restpunkter til samlet sluttkontroll** (ingen av dem blokkerer godkjenning av forelesningen de tilhører):
- **Forelesning 1:** Øving 1 og eksamenskort er ikke gjennomgått (utsatt). Algoritmebanken: listen «Øving 4, spørsmål 9 (Bucket-Sort)» og ett eksamenskort som ikke hører til Insertion-Sort skal rettes.
- **Forelesning 2a:** CHAINED-HASH-DELETE og LIST-INSERT vises som pseudokode, men er ikke simulert. Kjøretidstabellen i tema 3 gjentar LIST-SEARCH-linjene som kostnadsoppsett, og det er bevisst. Øving 2a er ikke gjennomgått.
- **Forelesning 2b:** Øving 2b og eksamenskort for 2b er ikke lest på nytt.
- **Forelesning 3:** se «Restpunkter forelesning 3». Hovedpunktene er mobil- og nettbrettkontroll av noen temasider, og Merge-Sort på 375 px.
- **Forelesning 4:**
  1. Lysarkenes eksempler (`⟨4, 6, 8, 3, 2, 5, 7, 1⟩` og `⟨2, 5, 3, 0, 2, 3, 0, 3⟩`) er ikke brukt. Simuleringene bruker egne eksempler.
  2. Radix-Sort scroller sideveis på mobil. Det er akseptert.
  3. Select er en statisk figur. Lysarkene simulerer ikke Select (s. 100). Det er godkjent.
  4. Historiske lysark (for eksempel 113) er bare bekreftet som teaser.
  5. Eksamens- og øvingskort i forelesning 4 er kontrollert. Samlet gjennomgang av eksamenssett 2022–2026 gjøres etter forelesning 14.
- **Forelesning 7 (godkjent 2026-11-28):**
  1. Antenneproblemet (`e26a-19`, eksamen 3. august 2026, oppgave 19) er ikke på temasidene. Oppgaven er flyttet til eksamensmaterialet og merket «Gjennomgås etter forelesning 14». Kortet er bevart.
  2. Forklaringene i de gule boksene er beholdt, fordi de trengs for å forstå simuleringene.
  3. Mobil (375), nettbrett (768) og sidebar lukket er ikke kontrollert samlet etter den siste kutt-runden. Det gjøres i sluttkontrollen.
  4. Øving 7 og eksamenskort for forelesning 7 er ikke gjennomgått. Det gjøres etter forelesning 14.
  5. Konsollfeilene `MS_A` (forelesning 3) og `CL` (forelesning 8) er tekniske importsykluser i `shared/`. Ikke rettet.
- **Felles, til slutt:** samlet gjennomgang av alle eksamenssett 2022–2026 og øvingene etter forelesning 14. Oppgaver som mangler dekning legges inn da.

## Erfaringer fra forelesning 1–4 (gjelder fremover)

Dette er samlet fra arbeidet med forelesning 1–4. Det som står her, gjelder for forelesning 5 og senere.

**Pensum og pseudokode**
- PDF-tekst mister indekser, eksponenter, stjerner og rotstegn (`⌈ ⌉`, `√`, `²`). Kontroller formler og pseudokode mot bilde av siden, også når teksten ser riktig ut.
- Trykte sidetall og PDF-sider er ulike. Oppgi hvilken sidetype som brukes i kommentarer og statuser.
- Pseudokoden er identisk med lysarkene, også stjerner, kommentarer og linjenummer. Ingen egen formulering eller avledning. I forelesning 4 ble en stjerne i RADIX-SORT funnet to steder, og den ble fjernet.
- Samme pseudokode vises ikke to ganger på samme side. Simuleringen viser den, og temasiden viser den ikke.
- Hvis lysarkene ikke simulerer en algoritme, kan den vises statisk (Select, forelesning 4).

**Farger og variabler (Insertion-Sort-standarden)**
- Elementbokser er svarte som standard. Oransje er elementet som sammenlignes eller flyttes. Lilla er key eller pivot. Blå er `i`. Grønn er ferdig. Grønn gruppe er aktivt område. Rosa er bare variabelen `n`.
- Piler er oransje, ikke rosa. Rosa brukes ikke til flytting.
- Variabler og indekser vises som farget tekst uten boks. Elementverdier som er kopier av elementbokser, beholder boksen.
- Bruk `[[vX:…]]` for variabler i forklaringen, ikke `{{X:…}}`, fordi `{{…}}` gir boks.
- Elementbokser er 40 × 40 px. Flere elementer i samme bøtte eller plass står side om side, ikke oppå hverandre.

**Simuleringer og layout**
- Variabelpanelet og forklaringene er åpne fra start (`varsOpen`) i nye simuleringer. Ikke skjul forklaringer i en lukket boks.
- Pseudokode uten intern scrolling: `codeMaxH="none"`. Standardhøyden er 380 px og skjærer av lange prosedyrer.
- Illustrasjonen må få plass i kolonnen. En figur på 450 px ble klippet i en 437 px kolonne i forelesning 4.
- Forhåndsvis en simulering ved å scrolle seksjonen (`scrollIntoView` på `section[data-sim]`), ikke hele siden.
- Desktop: illustrasjon, pseudokode, variabelpanel, knapper og gul forklaringsboks skal være synlige samtidig når seksjonen er scrollet til topp (seksjonshøyde `calc(100vh − 110px)`).
- Minimumsbredde 560 px på figuren gir sideveis scrolling på telefon. Det er akseptert for Radix-Sort, der ti bøtter ikke gir plass uten overlapp. Andre figurer skal settes til mindre bredde når det går.

**Kontroll i nettleseren**
- Skjermbilder kan være ett steg bak. Tving repaint ved å endre vinduets størrelse med én piksel, vent 3,5 s, og kontroller at stegnummeret i samme bilde er riktig. Ikke godkjenn et steg på et bilde der stegnummeret ikke stemmer.
- Tekstkontroll (JavaScript som leser banneren for hvert steg) er et tillegg. Den erstatter ikke skjermbilde.
- Sideoverløp måles med `scrollWidth` mot `clientWidth` på 375 og 768 px. Det er et tillegg til visuell kontroll.
- Tabeller med mange kolonner pakkes i en `overflowX: auto`-container (forelesning 4, eksamensrepetisjonen: 513 px på 375 px).
- Etter hver endring: åpne siden i nettleseren. `@ts-nocheck`-filer fanger ikke `ReferenceError` i lint. I forelesning 4 slettet en splice `StabilFig`, og det gikk til commit før det ble oppdaget.
- Vite kan nullstille en simulering ved hot reload og vise gamle feilmeldinger. Last siden på nytt før en konklusjon.

**Delte komponenter og kode**
- Endringer i delte komponenter (`AlgoPlayer`, `AlgoBoard`, `Vars`) skal være opt-in med standardverdier som beholder godkjente simuleringer. Kontroller Insertion-Sort og Merge-Sort etter hver slik endring.
- Importsykluser gir `Cannot access … before initialization`. Flytt delte konstanter til `shared/felles-farger.ts` (forelesning 2a og 3).
- Ved regex-erstatning i kildekode: kontroller at anførselstegn og klammer ikke blir til `\"` eller `[{{…}}]` i JSX.
- Ved splice av tekst mellom funksjoner: kontroller at ingen eksporterte funksjoner er borte (`git diff` skal vise det).

**Innhold og tekst**
- Figurer skal ikke gjentas i tekst. Fjern gjentakelser, for eksempel beslutningstreet som både står i tekst og i simuleringen.
- Eksempelfigurer må ha etiketter som stemmer med input. I forelesning 4 sto det «sortert på x» over en usortert input.
- Mellomsteg vises: i bøtteberegningen `5 · 0,78 = 3,9` og `⌊3,9⌋ = 3`. Ingen mellomregning hoppes over.
- Forklaringen i den gule boksen skal bruke de samme fargene og rollene som illustrasjonen.

**Øving, eksamen og arbeidsmåte**
- Øving og eksamenskort kontrolleres per forelesning mot løsningsforslag. Nye kort legges bare inn der pensum mangler dekning.
- Samlet gjennomgang av alle eksamenssett 2022–2026 og øvingene gjøres etter forelesning 14.
- Kodeoppgaver (Python) legges bare inn hvis de lærer pensum og eksamen krever.
- Commit i små, logiske commits, med engelske meldinger og co-author-linje. Ikke push, merge eller PR.

## Kilder, i prioritert rekkefølge

1. **Pensumheftet** (`pensumhefte.pdf` i Drive-mappen «01 Forelesninger» og «00 Pensum og eksamensinfo»).
   Gir læringsmålene: A1–A8 for hver forelesning, Z1–Z10 for alle algoritmer, datastrukturer og problemer.
2. **Forelesningsslidene** (`forelesnNN_kort.pdf`). Hovedgrunnlaget for innholdet og pseudokoden.
3. **Øvingen** (`Øving N` i «03 Ovinger og innleveringer»), og løsningsforslaget `lf-NN.pdf` i mappen «LF».
4. **Eksamener og løsningsforslag** i «04 Tidligere eksamener og fasit», filene `YYYY.mmm.tdt4120.losn.no.pdf`.
5. **Læreboka** (CLRS) for kapitler og pseudokode der slidene mangler den.

Tekstuttrekk fra PDF-er mister eksponenter og indekser (for eksempel står `n²` som `n`). Sjekk alle formler mot
en bilde av siden. Lag bilder med `scripts/tdt4120/pdfdump.swift` (se nedenfor), og les dem med `Read`.

### Hente og lese kilder

- Last ned med Drive-verktøyet (`download_file_content`). Filen havner i chat-mappen som `.pdf`.
- Kompiler og kjør verktøyet én gang: `swiftc -O scripts/tdt4120/pdfdump.swift -o /tmp/pdfdump` (bruk scratchpad, ikke repoet).
- `pdfdump <pdf> <utmappe> [bredde]` skriver `all.txt`, `pNNN.txt` og `pNNN.png` per side.

## Dekningsregler

- Alle læringsmål for forelesningen skal dekkes. Ikke fjern mål fordi de sjelden er på eksamen.
- Ikke ta med stoff utenfor pensum. Forkunnskapene (Y1–Y12) antas kjent, og bare de nødvendige er forklart.
- Forenkle forklaringene, ikke pensumet. Bruk korte setninger og konkrete eksempler.

## Pseudokode og simuleringer

- Pseudokoden skal være identisk med slidene: samme navn, linjenummer, indeksering og betingelser.
  Hvis slidene mangler pseudokode, bruk læreboka eller løsningsforslaget og si det i koden.
- Visuelle regler (farger, bokser, rammer, piler, layout): se «Visuelle prinsipper for simuleringer» under. Det er den ene kilden for dem.
- Den aktive pseudokodelinjen markeres i simuleringen. Simuleringen skal ikke ha unødvendig mange klikk.

## Visuelle prinsipper for simuleringer (obligatoriske for alle forelesninger)

Insertion-Sort (forelesning 1) og Merge-Sort (forelesning 3) er godkjente referanser, se «Godkjente referansesimuleringer». Begge er godkjent av Julie 2026-11-28, og de skal ikke endres uten at Julie ber om det. Prinsippene under gjelder alle nye og rettede simuleringer. Hver simulering sjekkes steg for steg i nettleseren før den godkjennes. En rettelse endrer bare det som er påpekt, og resten av simuleringen beholdes.

Kilde for de visuelle detaljene: `forelesning-01/lec1-insertion-sim.tsx` (figur, markeringer og layout) og `forelesninger.css` (`.sqel`).

**Godkjente referansesimuleringer (2026-11-28).** Forelesning 4 er godkjent 2026-11-28 og er referanse for Counting-, Radix-, Bucket-Sort og Randomized-Select. Disse to er referanser for alle nye og rettede simuleringer, og de skal brukes som visuell og pedagogisk mal:
- **Insertion-Sort** (forelesning 1): referanse for arrayvisualisering, vertikal utvikling, fargekoding og elementmarkeringer.
- **Merge-Sort** (forelesning 3): referanse for rekursjonstrær, delarrayer, hjelpearrayer (L og R med ∞-vaktpost) og fleksibel plassering av den gule forklaringsboksen (under illustrasjonen, se regel 20).
- Desktopvisningen av begge er godkjent og skal ikke endres uten at Julie ber om det. Nye simuleringer skal ikke gjenta de visuelle problemene som er påpekt i disse.

### Elementer og bokser
1. **Kvadratiske elementbokser.** Samme størrelse (40 × 40 px) for alle elementer. Boksene strekkes aldri for å fylle bredden.
2. **Svart er standard.** Elementbokser uten spesiell rolle har svart ramme, svart tall og nøytral bakgrunn. Elementer i `A` er ikke turkise eller grønne som standard.
3. **Farget boks når elementet aktivt behandles.** Lilla for `key`. Oransje for elementet som sammenlignes (`A[j]`) eller flyttes, med lys oransje bakgrunn og oransje tall. Når algoritmen er ferdig med elementet, går det tilbake til svart.
4. **Grønn grupperamme** rundt en gruppe, for eksempel den sorterte delen `A[1 : s]`. Rammen er 8 px utenfor elementboksene på alle sider. Elementene inni beholder sine egne farger.

### Markeringer
5. **Stiplet ytre ramme** for en indeks eller peker. Den er sentrert rundt elementboksen (48 × 48 px). Blå for `i`, oransje for `j`.
6. **Piler** viser flytting. Pilen starter og slutter ved midten av de riktige elementboksene. Rosa brukes ikke til flytting.
7. **Variabelmarkering `i` og `j`:** farget bokstav til høyre for den stiplede rammen, på linje med elementboksen. Plasseringen er den samme i alle steg.
8. **Presis plassering.** Rammer, grupperammer og piler plasseres ut fra de målte posisjonene til elementboksene i DOM, ikke fra faste koordinater. Kontrolleres steg for steg.

### Tekst og farge
9. **Farget tekst uten boks** for variabler, indekser og deres verdier (`i`, `j`, `key`, `A`). Konstanter er nøytral tekst. Variabler og indekser skal ikke ha bokser.
10. **Tallbokser** er små kopier av de faktiske elementboksene. De brukes bare når et konkret element i illustrasjonen refereres. Kopiene i den gule forklaringsboksen er identiske med elementboksene i figuren: samme farge, form og ramme (26 × 26 px).
11. **Farge følger rolle, ikke tallverdi.** `j = 1` og `key = 1` kan stå samtidig med hver sin farge. Den samme verdien kan ha ulik farge i ulike roller.
12. **Farger og bokser skal formidle informasjon**, ikke være dekorasjon.
13. **Rosa er variabelen `n`** i hele appen. Ingen annen rolle bruker rosa.

### Illustrasjonen
14. **Ren illustrasjon.** Ingen forklarende tekst, ingen radtekster, ingen tekst i tomme ruter og ingen bakgrunnsbokser rundt radene. Tillatt er elementbokser, indeksnumre over kolonnene, variabelmarkeringer, stiplede rammer, grønne grupperammer og piler. En tom rute er en stiplet grå boks. Forklaringen står i den gule boksen.
15. **Vertikal utvikling** der det er pedagogisk hensiktsmessig. Opprinnelig array står øverst. En ny rad lages når arrayet endres, for eksempel når `key` løftes ut, et element flyttes, eller `key` settes inn. Tidligere rader blir stående. Tilordninger til `i` og `j` gir ingen ny rad, og de markeres på den aktive raden. Fremtidige rader er skjult, men de reserverer plass.
16. **Ingen legende.** Fargene forklares av pseudokoden, variabelpanelet og den gule forklaringsboksen.

### Forklaring, pseudokode og layout
17. **Tre deler som utfyller hverandre.** Den gule boksen forklarer. Figuren illustrerer. Pseudokoden viser algoritmen. Ingen av delene gjentar de andre.
18. **Gul forklaringsboks.** Korte og enkle forklaringer, lesbar skrift, og minimumshøyde lik den lengste forklaringen. Den har fast plass gjennom alle steg: enten under illustrasjonen i venstre kolonne, eller i høyre kolonne under variabelpanelet. Plassen velges per algoritme, slik at hele simuleringen får plass på skjermen.
19. **Offisiell pseudokode**, identisk med lysarkene. Den vises én gang per simulering og ikke flere ganger på samme temaside. Den aktive linjen markeres.
20. **Standardlayout med to kolonner.** Venstre kolonne: illustrasjonen helt øverst, og den gule boksen under den når den plasseres der. Høyre kolonne, ovenfra og ned: navigasjonsknapper (kompakte), hele pseudokoden uten høydebegrensning, variabelpanelet med forklaringer, tellere for sammenligninger og flyttinger, og den gule boksen når den står der. Layouten kan variere mellom algoritmer, men følger disse reglene. Under ca. 700 px bredde står kolonnene under hverandre, og knappene står fortsatt fast mellom stegene.
21. **Stabile komponenter.** Knapper, pseudokode, variabelpanel, gul boks og tellere har fast posisjon gjennom alle steg. Figuren har fast høyde fra første steg. Ingenting hopper mellom stegene.
22. **Få steg.** Ett steg per linje i pseudokoden, og ett steg per flytting. Lange forklaringer gis første gang. Senere steg sier bare det nye.
23. **Ikke fjern det som fungerer.** En rettelse i ett prinsipp endrer ikke resten av simuleringen.
24. **Hele simuleringen synlig samtidig (obligatorisk på desktop).** Ved 1280 × 900 px skal illustrasjonen, hele pseudokoden, hele den gule boksen, variabelpanelet og navigasjonsknappene være synlige samtidig, uten intern scrolling i simuleringen og så langt det er praktisk uten at siden må scrolles. Hvis det ikke lar seg gjøre, skrives årsaken i statusblokken. Bruk tilgjengelig plass før bokser, tekst eller pseudokode gjøres mindre.
25. **Visuell kontroll er obligatorisk.** Før en simulering godkjennes, åpnes den i nettleseren, og hvert steg kontrolleres på et korrekt og oppdatert skjermbilde. Stegnummeret i skjermbildet («Steg N/M») må stemme med steget som kontrolleres. Et forsinket skjermbilde fra forrige steg teller ikke som kontroll. Kontrollen gjelder helheten: at alt er synlig, at ingenting er utenfor skjermen, at plassen er brukt godt, at forklaringene er lesbare, at posisjonene er stabile, og at markører, piler og farger stemmer med pseudokoden og forklaringen.
26. **Kontrollen dokumenteres.** Statusblokken for forelesningen sier hvilke steg som er kontrollert visuelt, og hvilke som ikke er det. Steg som bare er sett i en forsinket visning, regnes ikke som kontrollert før de er tatt om.
27. **Minst mulig tekst, mange pedagogiske figurer.** Figuren, markeringene og fargene bærer forklaringen der det er mulig. Den gule boksen er kort. En figur som viser samme sak som teksten, er bedre enn en lang tekst.
28. **Alle nødvendige matematiske mellomsteg vises.** Innsetting av verdier, forenkling og logaritmer skrives ut steg for steg, med ett steg per linje. Ingen mellomregning hoppes over.
29. **Dekke pensum, men ikke mer.** Hele pensum for forelesningen skal dekkes. Stoff utenfor pensum tas ikke med. Dette kontrolleres mot pensumheftet, lysarkene og øvingene.
30. **Layout tilpasses hver algoritme.** Reglene 18–24 er felles, men plasseringen av figur, pseudokode, variabelpanel og gul boks velges for den enkelte algoritmen, med de godkjente referansesimuleringene som mal.
31. **Responsiv kontroll.** Simuleringene kontrolleres på 375 px (mobil) og 768 px (nettbrett) uten sideoverløp, og med figuren og teksten lesbar. Endringer for mobil og nettbrett skal ikke endre den godkjente desktopvisningen.

## Variabelforklaringer og synlig pseudokode (gjelder alle simuleringer)

- **Variabelpanelet forklarer variablene.** Det viser alle relevante variabler med navn, farge, gjeldende verdi og en kort forklaring, for eksempel
  `p = 1` med forklaringen «første indeks i delarrayet». Forklaringen vises også når variabelen ikke har en aktiv verdi (`–`), slik at panelet
  ikke forsvinner eller endrer høyde. Variablene står side om side i et rutenett med fast radhøyde.
- **Hele pseudokoden vises samtidig.** Pseudokodepanelet har ingen maksimal høyde og ingen intern scrolling. Alle offisielle kodelinjer og linjenumre vises,
  og padding og avstand mellom linjene reduseres i stedet for at koden forkortes.
- **Fargene følger rollen.** Variabelnavn, verdier og tilhørende elementbokser i forklaringen har samme farge som i figuren og i pseudokoden.
- Kravene gjelder alle simuleringer fremover. Merge-Sort er referansen. Binærsøk, Quicksort og Randomized-Quicksort oppfyller dem også.

## Etablerte visualiseringer før bygging

- Før en simulering bygges eller endres, søkes det etter etablerte pedagogiske visualiseringer av algoritmen (for eksempel VisuAlgo,
  Algorithm Visualizer, UCR og universitetskurs). Det skal vises hvordan de viser oppdeling, rekursjon, sammenslåing og markeringer.
- Visualiseringene brukes som inspirasjon. Faglig grunnlag er fortsatt NTNUs pensumhefte, forelesningsslidene og CLRS.
- Søkeresultater er ikke nok. Relevante visualiseringer og undervisningsressurser åpnes og studeres i nettleseren. Kildene skrives i kvalitetsdokumentet med hva som ble studert og hva som ble tatt med.
- De godkjente referansesimuleringene (Insertion-Sort og Merge-Sort) er første valg som mal for layout og fargekoding.

**Studerte kilder for forelesning 3 (2026-11-28, åpnet i nettleseren):**
- *VisuAlgo, Merge Sort* (visualgo.net/en/sorting): søylene har samme farge gjennom hele flyttingen, så samme element kan følges. Pseudokoden står alltid synlig, med gjeldende linje markert. Det finnes en «Show depth»-knapp for rekursjonsdybde. VisuAlgo viser den nedenfra-og-opp-versjonen, ikke rekursjonstreet.
- *USFCA Galles, Binary and Linear Search* (`Search.html`): low, mid og high har hver sin farge (blå, grønn, oransje) som stemmer med sirkler under elementene i arrayet. Den aktive linjen i pseudokoden er markert. Det er en tydelig trinnvis form med én markør per peker.
- *USFCA Galles, Comparison Sorting, Quick Sort* (`ComparisonSort.html`): pivotverdien vises som en horisontal linje over søylene, og de indeksene som brukes markeres under søylene.
- *Algorithm Visualizer, Merge Sort* (algorithm-visualizer.org): koden står ved siden av en tabell over arrayet, med én rad per sammenslåingsrunde (nedenfra-og-opp). Det samsvarer med vertikal utvikling i Insertion-Sort-referansen. Kodeforklaringen er for detaljert for nybegynnere, så den brukes ikke som mal for layout.

## Eksamen og øving

- Kort i `eksamen/` har `lecture: N`. Kontroller hvert kort mot løsningsforslaget (`losn.no.pdf` eller `lf-NN.pdf`).
- Oppgaveteksten skal være fullstendig, med figurer. Løsningen skal vise alle steg.
- Rekurrenskortene e23d-3a, e24a-14 og e25d-14 ligger i `eksamen/rekurrenser-til-forelesning-3.tsx` (`REKURRENS_KORT_FOR_F3`).
  De er registrert i `registry.ts` og hører til forelesning 3 (tema 2). De må ikke slettes.
- Kodeoppgaver i øvinger (for eksempel Python-implementasjoner) legges bare inn hvis de lærer noe pensum og eksamen krever.
  Bevisoppgaver og oppgaver som bare trener kjente metoder, legges inn som tekst i øvingstemaet.

## Kodeplassering

- Forelesningen: `forelesning-NN/lecN*.tsx`. Temaene er `TemaN`-funksjoner, og `LECTURE1_THEMES` er listen.
- Filene har fortsatt `// @ts-nocheck`. Fjern det når en fil typesettes.
- Ikke endre navigasjon eller design. Ikke legg til nye avhengigheter.

## Fast struktur for alle forelesninger (1–14)

Hver forelesning har disse sidene, i denne rekkefølgen:

1. **Oversikt** (`oversikt.tsx`, `LEC_OVERVIEW`): hva forelesningen handler om, og begrepene.
2. **Temasider**: korte forklaringer, figurer, simuleringer og pseudokode. Hvert tema har eksamensoppgaver under (`ExamSection`).
3. **Øving**: egen side med øvingsoppgavene som kort og løsningsforslag. Øvingen står ikke i stedet for repetisjonen.
4. **Eksamensrepetisjon**: siste side. Den samler begreper, formler, kjøretider, huskeregler og vanlige feil.
   Den gjentar bevisst innhold fra temaene, for å kunne repetere hele forelesningen raskt før eksamen.

Ikke fjern eksisterende sider eller funksjonalitet uten å avklare det med Julie. Å forenkle innhold betyr ikke å fjerne sider.

## Fremdrift

*Historikk. Gjeldende instrukser står øverst i dokumentet.*

- **2026-11-27:** Forelesning 1 er kvalitetssikret (commits `e59d46b`, `d7405ea`, `7b2c423`).
- **2026-11-28:** Forelesning 1 er ferdig etter ny gjennomgang. Insertion-Sort er godkjent av Julie, og er referansen for alle visuelle prinsipper. Se «Status: forelesning 1» og «Visuelle prinsipper for simuleringer». Øving og eksamen er utsatt til etter forelesning 14.
- **2026-11-28:** Eksamensrepetisjonen er gjenopprettet som siste side i forelesning 1, med begreper, formler, kjøretider, huskeregler
  og vanlige feil. Øving 1 er en egen side før den. Rekurrenskortene er flyttet til `eksamen/rekurrenser-til-forelesning-3.tsx`,
  som skal inn i forelesning 3 når den gjennomgås. Øving 1 spørsmål 8 og 11 (kodeoppgaver) er ikke lagt inn: de lærer ikke pensum
  som eksamen krever. Spørsmål 10 (Dual-Sort-beviset) er med i øvingssiden.

- **2026-11-28 (forelesning 3): godkjent av Julie.** Restpunktene er samlet under «Restpunkter forelesning 3». Neste er forelesning 4, i en ny chat.
- **2026-11-27 (forelesning 3):** Splitt og hersk er gjennomgått mot pensumheftet (C1–C7, kap. 2.3, 4.3–4.5, 7, App. C og D), lysarkene
  (`forelesn03`), øving 3 med løsningsforslag og eksamenene 2023–2026. Pseudokoden for Merge-Sort, MERGE og Bisect er gjort lik lysarkene,
  og simuleringene bruker samme kode. Rekurrenstemaet og masterteoremet er skrevet om. Rekurrenskortene (e23d-3a, e24a-14, e25d-14)
  er flyttet inn i tema 2. Øving 3 har egen side (tema 7). Eksamensrepetisjonen er siste side (tema 8).
- **2026-11-27 (forelesning 4):** Rangering i lineær tid er gjennomgått mot pensumheftet (D1–D7, Z1–Z10), lysarkene `forelesn04`
  (alle 167 sider gjennomgått som tekst, og sentrale pseudokodesider som bilde), øving 4 med løsningsforslag `lf-04` og eksamenene 2022–2026.
  Pseudokodene for Counting-Sort, Radix-Sort, Bucket-Sort og Randomized-Select er lagt inn slik de står på lysarkene, og simuleringene
  bruker samme linjenummer. Select har nå sin pseudokode fra lysarkene. Beslutningstreet og stabil sortering har fått egne figurer.
  Øving 4 har egen side (tema 7), og eksamensrepetisjonen er siste side (tema 8).
- **2026-11-27 (forelesning 3, kontroll del 2):** Eksamenskortene `e26a-4`, `e24d-16` og `e25d-15` er kontrollert mot
  løsningsforslagene. Øving 3 spørsmål 10 (substitusjon for Ω(n³)) er lagt inn som `o3-10`, med svar A2 og A3. Quicksort-simuleringen
  er kjørt steg for steg, og linjesekvensen stemmer med QUICKSORT og PARTITION. Samme for RANDOMIZED-QUICKSORT.
- **2026-11-28 (forelesning 2):** Layout for hele læremiddelet er rettet i felles stiler og komponenter (bredde følger innholdsområdet, kort og figurer
  står under hverandre på smale skjermer, ingen skjult overflow). Forelesning 2a og 2b er gjennomgått mot pensum, lysark, øvinger og
  løsningsforslag. Rettelser: stakk- og kø-pseudokode, LIST-PREPEND, kjedet hashing og TABLE-INSERT er gjort lik lysarkene.
  Multiplikasjonsmetoden og strenghashing er tatt ut, fordi de er utenfor pensum (11.3.1). Eksamenskortet e24d-3 var feil (`2k` skulle være `2^k`).
  Øving 2a og 2b har egne sider.
- **2026-11-28 (forelesning 2a, ny runde):** Alle fem simuleringene er bygd om i Insertion-Sort-layout (`forelesning-02a/lec2a-sim.tsx`).
  Pseudokoden er kontrollert mot lysarkene. Direkte adressering har fått en figur. Se «Status: forelesning 2a».
- **2026-11-28 (forelesning 2b, ny runde):** Turing er lagt til i typetabellen, og reduksjonsfiguren INDEPENDENT-SET → CLIQUE er bygd om
  (G og G′ med samme noder, og bare kantene endres). Algoritmebanken er oppdatert. Se «Status: forelesning 2b». Ikke pushet.

## Arbeidsmetode for alle forelesninger (obligatorisk)

Denne rekkefølgen gjelder for alle forelesninger, og den skal ikke gjentas i hver samtale. Prioriteringen er:

0. **Etablerte visualiseringer på nettet (før simuleringen bygges eller endres):** Søk etter pedagogiske visualiseringer av algoritmen,
   for eksempel VisuAlgo, Algorithm Visualizer, UCR og universitetskurs. Se hvordan de viser oppdeling, rekursjon, sammenslåing og markeringer,
   og bruk det som inspirasjon. Faglig grunnlag er fortsatt NTNUs pensumhefte, forelesningsslidene og CLRS. Kilder og vurdering skrives i
   kvalitetsdokumentet for den forelesningen.
1. **Læringsmål:** Kontroller alle relevante læringsmål i pensumheftet for 2026 (A, B, C, D, M, Z), og føy dem inn i dekningstabellen.
2. **Forelesnings-PDF:** Gå gjennom hele PDF-en side for side visuelt, med bilder av sidene, ikke bare tekstuttrekk. Kontroller figurer,
   illustrasjoner, tabeller, formler, definisjoner, eksempler og pseudokoder. Sidene samles i ark med 2×2 sider per bilde for effektivitet.
   Bildene skal være så store at formler og pseudokode er lesbare.
3. **Pensumdekning:** Alt pensum skal være dekket i læremiddelet, slik at det ikke er nødvendig å lese slidene eller læreboka. Fjern stoff som
   er utenfor pensum, og merk historiske sidetall og teaser-sider som ikke er pensum.
4. **Pseudokode:** Gjengi pseudokodene nøyaktig slik de står i forelesningsslidene. Linjenummer, variabler, indeksering og symboler skal være identiske,
   og algoritmebanken skal bruke samme kode.
5. **Simuleringer:** Kjør simuleringen steg for steg i nettleseren, og kontroller at linjesekvensen og forklaringen i den gule boksen følger pseudokoden.
6. **Forklaringer:** Så korte, enkle og visuelle som mulig. Ikke legg til tekst som ikke gjør stoffet lettere å forstå.
7. **Øving:** Gå gjennom hele øvingen mot løsningsforslaget. Vurder hver oppgave mot pensum. Oppgaver som hører til en senere forelesning,
   dokumenteres og vurderes der. Kodeoppgaver legges inn bare når de lærer et pensumkrav. Øvingsoppgaver i denne forelesningen legges på egen side.
8. **Eksamenskort:** Eksisterende eksamenskort i forelesningen kontrolleres mot løsningsforslagene, og løsningene skal vise alle mellomsteg.
   Nye kort legges bare inn der pensum mangler dekning. Alle tidligere eksamenssett (2022–2026, ordinære og kontinuasjonseksamener) gjennomgås samlet
   etter at alle 14 forelesningene er ferdige, og manglende relevante oppgaver legges da inn.
9. **Eksamensrepetisjon:** Siste side. Den skal være komplett og kompakt.
10. **Skjermstørrelser:** Kontroller innholdet visuelt i nettleseren på mobil (375 px), nettbrett (768 px) og desktop (1280 px), også med sidepanelet
    åpent. Automatisk måling av sideoverløp er ikke nok.

Alt arbeid gjøres lokalt. Ingenting pushes, merges eller publiseres uten at Julie ber om det, og neste forelesning starter først når den
forrige er godkjent.

## Kvalitetskrav for alle forelesninger

Disse kravene skal være oppfylt før en forelesning godkjennes:

1. **Læringsmål:** Alle relevante læringsmål for forelesningen (A, B, C, M og Z i pensumheftet 2026) er dekket. Dekningen står i en tabell i dokumentet, ikke i læremiddelet.
2. **Pensum:** Ingen teori utenfor pensum. Støttestoff er merket som støttestoff. Forkunnskaper (Y-målene) antas kjent.
3. **Pseudokode:** Hver pseudokode er kontrollert linje for linje mot originalsidene. Navn, variabler, linjenumre, indeksering, innrykk, betingelser, symboler og operasjoner er identiske. Hvis slidene mangler pseudokoden, brukes den offisielle pensumversjonen, og det står i kommentaren i koden.
4. **Simuleringer:** Hvert steg følger pseudokoden. Riktig linje er markert. Variabelverdier og farger er riktige, og alle nødvendige operasjoner vises. Simuleringene skal være enkle å forstå.
5. **Figurer og tabeller:** Faglig innhold som bare finnes i figurer, illustrasjoner, tabeller og pseudokoder, er gjennomgått visuelt.
6. **Eksamen og øving:** Hvert kort er kontrollert mot løsningsforslaget. Kodeoppgaver legges bare inn hvis de lærer noe pensum og eksamen krever.
7. **Forklaringer:** Så enkle, korte og visuelle som mulig. Pedagogiske eksempler beholdes, også når de ikke står i slidene.
8. **Struktur:** Oversikt, temasider, egen øvingsside og egen eksamensrepetisjon. Repetisjonen er alltid den siste siden.
9. **Visuell kontroll:** Alle steg kontrolleres i nettleseren med oppdaterte skjermbilder (regel 25). Layouten skal være synlig samtidig på desktop så langt det er praktisk (regel 24). Mobil og nettbrett kontrolleres visuelt (regel 31).

## Slik kontrolleres pseudokode og simuleringer

- **Sidene:** Finn sidene med pseudokode i tekstuttrekket (`all.txt`). Les den siste sidebildet for hver prosedyre, fordi den viser hele pseudokoden. Sjekk alle linjer på bildet, ikke i teksten.
- **Koden:** Sammenlign med kodearrayene (`*_CODE`) i `shared/felles-simuleringer-clrs.tsx`, og med `PseudoBlock` i temasidene.
- **Simuleringen:** Gå gjennom alle steg. For hvert steg: forklaringen i den gule boksen, aktiv kodelinje og tellere skal stemme med prosedyren. Hvert steg kontrolleres med et oppdatert skjermbilde der stegnummeret («Steg N/M») stemmer. Ett steg med `cond` viser svaret som en ja/nei-linje (`Svar: …`) i den gule boksen. Dette er forventet.
- **Kjente forskjeller:** Stakkens `if S.top == S.size`-steg vises som et ja/nei-svar i den gule boksen.

Sjekket i forelesning 2a og 2b: STACK-EMPTY, PUSH, POP, ENQUEUE, DEQUEUE, LIST-SEARCH, LIST-PREPEND, LIST-INSERT, LIST-DELETE,
CHAINED-HASH-SEARCH/INSERT/DELETE, DIRECT-ADDRESS-SEARCH/INSERT/DELETE, TABLE-INSERT, MULTIPOP, IS-SORTED, SORTS, UNIQUE og SOLVE-X.
Simuleringene for stakk, kø, lenket liste, hashtabell og tabelldobling er gått gjennom steg for steg.

## Forelesning 2a og 2b (støttestoff)

Pensumheftet 2026 sier at 2a og 2b er støttelitteratur. Eksamen spør ikke direkte om stoffet, med unntak av det som dekkes av andre temaer.
Stoffet er likevel med, fordi det brukes i senere forelesninger.

| Mål | Dekket i | Merknad |
|---|---|---|
| B1 Tabeller, matriser, stakker, køer | 2a: tema 1, 2 | Radvis og kolonnevis lagring |
| B2 Lenkede lister | 2a: tema 3 | LIST-SEARCH, LIST-PREPEND, LIST-DELETE |
| B3 Hashtabeller | 2a: tema 4 | Divisjonsmetoden og kjeding |
| B4 Perfekt hashing, O(1) for statiske data | 2a: tema 4 | Kort |
| B5 Tabelldobling | 2a: tema 5 | Kostnad per innsetting og amortisert analyse |
| B6 Søk-, beslutnings- og optimeringsproblemer | 2b: tema 1 | Fire typer, verifikasjon |
| B7 Typer reduksjoner | 2b: tema 2 | Karp, Cook og Levin kort |
| A7 Løkkeinvarianter og induksjon | 2b: tema 3 | Dekomponering |
| C1, M6 | 2b: tema 2 og 3 | Støtter andre forelesninger |

**Ikke med, med begrunnelse:** multiplikasjonsmetoden for hashing, strenghashing (rolling hash), Python-kode fra Øving 2a (spørsmål 19 og 20),
BFS-oppgaven i øving 2a (spørsmål 22, forelesning 8), Nim-spillet i øving 2b (spørsmål 10 og 11) og Dijkstra-oppgaven i øving 2b (spørsmål 12).

**Simuleringen IS → CLIQUE** (`lec2b-reduksjon-sim.tsx`) er ikke fra lysarkene. Den er fra øving 2b, spørsmål 9, og er beholdt.

**Eksamenskort som er kontrollert mot løsninger:** e23d-1b, e25a-1, e22d-2, e24a-1, e24a-5, e24d-3 (rettet), e22d-4, e24a-6, e25d-9, e22d-14, e24a-18 (svaret rettet), og øvingskortene o2a-7, o2a-9, o2a-13, o2a-14, o2a-16, o2a-21, o2b-2, o2b-3, o2b-4, o2b-6, o2b-7 og o2b-9.

**Lærdom om kildene:** tekstuttrekk fra PDF-ene mister eksponenter. Slik ble `h(k) = min{m, 2^k}` lest som `2k`. Kontroller alle formler mot bildet av siden.

## Oppstart for neste chat: forelesning 9

Forelesning 1–8 er godkjent av Julie. Forelesning 9 (Minimale spenntrær) starter i ny chat, med dette dokumentet som utgangspunkt.

**Les først:** «Gjeldende instrukser», «Permanente krav til grafvisualiseringer», «Godkjenningsstatus og restpunkter», «Visuelle prinsipper» og «Arbeidsmetode». Statusen for forelesning 8 står under «Status: forelesning 8, godkjent av Julie».

## Oppstart for neste chat: forelesning 5

Forelesning 1, 2a, 2b, 3 og 4 er godkjent av Julie. Forelesning 5 starter i en ny chat, med dette dokumentet som utgangspunkt.

**Les først:** «Gjeldende instrukser», «Godkjenningsstatus og restpunkter», «Visuelle prinsipper», «Kvalitetskrav», «Erfaringer fra forelesning 1–4» og «Arbeidsmetode».

**Referanser (skal ikke endres):** Insertion-Sort (`forelesning-01/lec1-insertion-sim.tsx`), Merge-Sort (`forelesning-03/lec3-sim.tsx`) og forelesning 4 (`forelesning-04/lec4-simuleringer.tsx`). Bruk dem for figur, markeringer, farger, gul forklaringsboks, pseudokode, variabelpanel, layout og stabile knapper.

**Arbeidsmåte:** én chat per forelesning. Ikke endre tidligere godkjente forelesninger. Ikke begynn på øvings- eller eksamensoppgaver før etter forelesning 14, utover det som hører til forelesningen. Ikke push, merge eller publiser.

**Sjekkliste for forelesning N** (alt må være gjort før forelesningen erklæres ferdig):
1. Læringsmål: dekningstabell for alle relevante mål (A, B, C, D, M, Z). Ikke noe utenfor pensum. Støttestoff merkes som støttestoff.
2. Kilder: pensumheftet og lysarkene. Les sidene visuelt der figurer og pseudokode er viktige.
3. Pseudokode: identisk med lysarkene. Vises én gang per simulering.
4. Simuleringer: alle steg i nettleseren, med skjermbilde per steg (regler i «Erfaringer»). Farger, variabler, forklaring og aktiv linje stemmer.
5. Visuelle prinsipper: følg standarden og regel 20–31.
6. Tekst: minst mulig tekst. Ingen gjentakelser. Figurer fremfor tekst der det er mulig.
7. Temasider: ingen sideoverløp på 375 px. Visuell kontroll på 768 px og 1280 px.
8. Algoritmebanken: oppføringene bruker samme simulering og pseudokode, og kjøretid og egenskaper stemmer.
9. Dokumentasjon: status, godkjenning og restpunkter oppdateres i dette dokumentet.

**Tekniske forutsetninger:**
- Fast utviklingsserver: port **5180** (`.claude/launch.json` bruker samme port). Base er `/studienotater/`, for eksempel `http://localhost:5180/studienotater/#/fag/tdt4120/forelesninger/f7/0`.
- Start serveren med `npx vite --port 5180 --strictPort --host 127.0.0.1` i prosjektmappen, eller bruk launch-konfigurasjonen «studienotater».
- Nye Claude-chatter skal først sjekke om serveren svarer (`curl -sI http://localhost:5180/studienotater/`) og gjenbruke den. Ikke start en ny server på annen port. Port 5177 og 5176 er utgått.
- Kvalitetskontroll: `npx eslint src/data/tdt4120-forelesninger/...` (0 feil). `npm test` (100 tester).
- Pensumtekst: `scripts/tdt4120/pdfdump.swift` kompileres til scratchpad (`swiftc -O scripts/tdt4120/pdfdump.swift -o <scratchpad>/pdfdump`). Pensumheftet og lysarkene ligger lokalt i `/Users/juliewold/3.semester/Algdat/` (`pensumhefte.pdf`, `forelesnNN_kort.pdf`).
- Kjente delte komponenter: `AsymFig` (`shared/felles-asymptotisk-figur.tsx`) brukes også av eksamenskort i andre forelesninger. Endringer der må ta hensyn til dem.

## Status: forelesning 1 (ferdig, 2026-11-28)

Kilder: pensumheftet (kap. 1, 2.1–2.2, 3.1–3.2, innledningen til kap. 2 og 3, kap. 25 innledning, læringsmål A1–A8 og Z1–Z10), og lysarkene `forelesn01_kort` (alle 215 sider). Øvingen (tema 5) og eksamenskortene er ikke gjennomgått, og det er utsatt etter forelesning 14.

| Mål | Dekket i | Merknad |
|---|---|---|
| A1 Pseudokode-konvensjoner | Tema 2 | `A[1 : i − 1]`, `i = 2 to n` |
| A2 RAM-modellen | Tema 1 | Konstant tid, `c · lg n` bits |
| A3 Problem, instans, størrelse | Tema 1 | Output med egenskaper (Z10) |
| A4 O, Ω, Θ, o og ω | Tema 4 | Vekst, notasjon, o og ω |
| A5 Beste, verste, gjennomsnitt | Tema 3 og 4 | Verste tilfelle brukes vanligvis |
| A6 O og Ω for alle tilfeller | Tema 3 (tabell) og 4 | |
| A7 Løkkeinvariant og induksjon | Tema 2 | Svak og sterk induksjon (lysark 78–80) |
| A8 Insertion-Sort | Tema 3 | Simulering, kode, analyse |
| Z1–Z6 for algoritmer | Tema 1 og 3 | Problem, trinn for trinn, korrekthet, styrker og svakheter, kjøretid |
| Z9–Z10 for problemer | Tema 1 | Input og output med egenskaper |

**Ikke med, med begrunnelse:** Ford-Fulkerson-metoden vises bare som motivasjon i matchingeksemplet (lysark 28–34), og metoden læres i forelesning 12. Kruskal og stabilitet hører til senere forelesninger.

**Endringer i runden (2026-11-28):**
- Insertion-Sort er godkjent av Julie. Figuren, markeringene, layouten og pseudokoden er referansen for alle simuleringer.
- Tema 2: invariantfiguren følger de visuelle prinsippene, uten legende. Grønn ramme rundt `A[1 : i−1]`, stiplet blå ramme rundt `i`.
- Tema 3: verste tilfelle-visningen bruker svarte bokser og grønn gruppe, og forklaringen står i en gul boks. Kortene for beste, verste og tilfeldig tilfelle er nøytrale.
- Tema 3: N3-figuren bruker nøytrale blokker. Rollefargene er fjernet, siden de ikke hadde en konkret betydning.
- Tema 1: setningen om Ford-Fulkerson er merket som forelesning 12. Output-egenskapen er med (Z10).
- Eksamensrepetisjonen: tabellene bryter linjer på smal skjerm.

**Tema 4 (2026-11-28, siste runde):**
- Nøstede løkker: indekser `i` og `j` er farget tekst uten boks. Aktiv rute er oransje, talte ruter er svarte, og ikke talte ruter er stiplede og grå. Legenden er fjernet, og introduksjonen er kortet ned. Variablene vises som farget tekst under rutenettet.
- Asymptotfigurene: formelen under hver figur var fast, og den stemte ikke når glidebryteren endret `c`. Den er fjernet. Verdi-linjen under figuren er dynamisk, og den stemmer alltid med figuren.
- Asymptotfigurene bruker egne farger for øvre grense (blå), nedre grense (rød) og Θ, og de er ikke elementsimuleringer. Fargene har en fast betydning, og de er beholdt.

**Kontroll:**
- Oversikt og temaene 1–6 uten overflow på mobil (375 px) og nettbrett (768 px), og på desktop.
- Insertion-Sort er kontrollert steg for steg, og den er godkjent.
- Algoritmebanken for Insertion-Sort viser simulering, pseudokode og kjøretid. Pseudokoden vises én gang.
- Lint: 0 feil. Tester: 100 bestått.

**Åpne punkter (ikke gjort i denne runden):**
- Algoritmebanken, Insertion-Sort, lister «Øving 4, spørsmål 9 (Bucket-Sort)» og et eksamenskort som ikke hører til Insertion-Sort. Det må rettes når eksamen og øving gjennomgås. Øving og eksamen er ikke startet.
- Øving 1 (tema 5) og eksamenskortene er ikke gjennomgått.

## Status: forelesning 2a (datastrukturer, støttestoff)

Kilder: pensumheftet 2026 (B1–B5, Z1–Z10, støttelitteratur kap. 10, kap. 11 til og med 11.3.1 og kap. 16 s. 460–463),
lysarkene `forelesn02a_kort` (201 PDF-sider, alle sider gjennomgått som tekst, pseudokodesider kontrollert på bilde),
og den tidligere kontrollen av eksamens- og øvingskortene. Øvingen (tema 6) og eksamenskortene er ikke gjennomgått på nytt.

| Mål | Dekket i | Merknad |
|---|---|---|
| B1 Tabeller, matriser, stakker, køer | Tema 1 og 2 | Radvis og kolonnevis lagring med formlene fra lysark 18–21. Stakk, og sirkulær kø |
| B2 Lenkede lister | Tema 3 | LIST-SEARCH, LIST-PREPEND, LIST-INSERT og LIST-DELETE, med simulering |
| B3 Hashtabeller | Tema 4 | Direkte adressering med figur. Divisjonsmetoden. Kjeding med simulering og kollisjon |
| B4 Perfekt hashing, O(1) for statiske data | Tema 4 | I tekst: faste nøkler gir ingen kollisjoner, og tabellen bygges på nytt ved endringer. Ingen pensumpseudokode |
| B5 Tabelldobling | Tema 5 | TABLE-INSERT med simulering, regning for 9 innsettinger, og generell analyse under 2n |
| Z1–Z10 | Tema 1–5 | Dekket i temaene. Ikke punktvis kontrollert på nytt i denne runden |

**Pseudokode kontrollert mot lysarkene (PDF-sider, bilde der det trengs):** STACK-EMPTY (30–32), PUSH (36–39), POP (44–46),
ENQUEUE (51–54), DEQUEUE (58–62), LIST-SEARCH (82–84), LIST-PREPEND (88–93, bilde 92), LIST-INSERT (96–100), LIST-DELETE (104–109),
DIRECT-ADDRESS (118–120), CHAINED-HASH (149–151), MULTIPOP (167–169) og TABLE-INSERT (177–187, bilde 184).
Alle linjer og betingelser er identiske. Koden ligger i `ST_CODE_V`, `QU_CODE_V`, `LI_CODE_V`, `HA_CODE_V` og `DY_CODE_V`
i `lec2a-sim.tsx`. Algoritmebanken bruker de samme arrayene, og pseudokoden vises én gang per simulering.

**Endringer i denne runden:**
- Simuleringene er bygd om i Insertion-Sort-layout: figur til venstre, knapper, pseudokode, variabelpanel og gul forklaringsboks til høyre.
  Forklaringene står bare i den gule boksen. Variablene har fargene fra pseudokoden, og elementboksene er kvadratiske og 40 × 40 px.
- **Stakk:** `S.size = 4` er innført, slik at PUSH-overflow vises (før var den feilgrenen aldri vist). Sekvensen er PUSH 4, 9, 2, POP, PUSH 6, 1,
  PUSH 7 (overflow) og POP.
- **Kø:** én rad per tilstand. Head og tail er stiplede rammer, og den sirkulære ombrytingen vises.
- **Lenket liste:** én rad per tilstand, next-piler over og prev-piler under. LIST-DELETE viser bro-piler som hopper over noden som fjernes.
- **Hashtabell:** kollisjonen 12 og 22 i bøtte 2 vises, og CHAINED-HASH-SEARCH er simulert.
- **Tabelldobling:** kopieringene vises med oransje bokser og piler. Generell analyse er lagt til.
- **Direkte adressering:** statisk figur (lysark 113–117).
- **Temasidene:** B1–B5 står eksplisitt. Teksten «trenger ikke til eksamen» om perfekt hashing er fjernet. Pseudokode som står i simuleringen
  er ikke gjentatt i temaet. Kolonnevis lagring er lagt til. Perfekt hashing er lagt til i eksamensrepetisjonen.
- `CL2` er flyttet til `shared/felles-farger.ts`. Det brøt en import-syklus som ga TDZ-feil ved oppstart.

**Kontroll:**
- Alle simuleringene er gått steg for steg i nettleseren: stakk 33, kø 24, lenket liste 25, hashtabell 16 og tabelldobling 59 steg. Ingen
  `undefined`, `null`, `NaN` eller rå markering i den gule boksen.
- Visuelt i nettleseren: PUSH og POP med overflow, kø med ombryting, LIST-DELETE med bro-pil, hashkollisjon, tabelldobling med kopiering og
  direkte adressering. Ikke alle steg er sett som bilde. Overgangene er stikkprøver.
- Responsivitet: ingen sideoverløp på temasidene 1–5 og 7 ved 375, 768 og 1280 px. Tabelldoblingsfiguren er tilpasset 375 px uten vannrett rulling.
- Algoritmebanken: de fem oppføringene bruker de nye simuleringene. Pseudokoden vises én gang.
- Lint: 0 feil. Tester: 100 bestått.

**Åpne punkter:**
- CHAINED-HASH-DELETE og LIST-INSERT vises som kode, men er ikke simulert.
- Kjøretidstabellen i tema 3 gjentar LIST-SEARCH-linjene med antall kjøringer. Det er bevisst beholdt som kostnadsoppsett.
- Øving 2a (tema 6) og eksamenskortene er ikke gjennomgått, jf. instruksjonen.
- Ytelse på mobil er ikke målt.

## Status: forelesning 3 (splitt og hersk)

**Godkjent av Julie 2026-11-28.** Restpunkter står under «Restpunkter forelesning 3» og «Godkjenningsstatus og restpunkter».

Kilder: pensumheftet 2026 (læringsmål C1–C7, kap. 2.3, 4.3–4.5, 7, App. C og D), lysarkene `forelesn03` (alle sider lest som tekst,
pseudokodesider og masterteorem-sider kontrollert som bilde), øving 3 med løsningsforslag `lf-03`, og eksamener 2023–2026.

| Mål | Dekket i | Merknad |
|---|---|---|
| C1 Rekursiv dekomponering og induksjon | Tema 1 (DCSkjema), tema 2 (substitusjon) | |
| C2 Splitt og hersk | Tema 1 | |
| C3 Bisect og Bisect′ | Tema 3 | Bisect′ følger pensum App. D |
| C4 Merge-Sort | Tema 4 | Pseudokode som lysarkene, med vaktposter |
| C5 Quicksort og Randomized-Quicksort | Tema 5 | Partition som lysarkene |
| C6 Rekurrenser: substitusjon, rekursjonstre, masterteorem | Tema 2 og 6 | |
| C7 Iterasjonsmetoden | Tema 2, avsnitt 5 | |
| A7 Induksjon | Tema 2 | |

**Pseudokode kontrollert mot lysarkene (linje for linje, bilde):** BISECT (`s. 93–101`, `BS_CODE`), MERGE-SORT (`s. 278–284`), MERGE med
vaktposter (`s. 191–198`, `MS_CODE`), PARTITION (`s. 377–383`, `PART_CODE`), QUICKSORT (`s. 412–416`, `QS_CODE`) og RANDOMIZED-PARTITION
og RANDOMIZED-QUICKSORT (`s. 480–481`, `RQ_CODE`). Algoritmebanken bruker de samme arrayene. Ingen egen kopi.

**Endringer i denne gjennomgangen:**
- MERGE bruker lysarkenes versjon med vaktposter (∞), 7 linjer. Den lange versjonen fra boka er tatt ut av simuleringen.
- MERGE-SORT bruker `if p ≥ r` og `return`, som lysarkene. Simuleringen bruker samme linjenummer.
- BISECT har `return nil` på linje 8 (ikke `else return nil`).
- Rekurrenstemaet (tema 2) er skrevet om: rekurrensen settes opp fra koden, rekursjonstrær med konkrete tall (n = 8 og n = 5),
  substitusjon med induksjonshypotese og grunntilfelle, og iterasjon.
- Masterteoremet (tema 6): standardform og symboler først, deretter de tre tilfellene og en fast fremgangsmåte med fem steg. Eksempel D er
  eksamen 2024 desember, oppgave 11 (`2T(n/4) + √(n lg n)`, svar `Θ(√n lg^{3/2} n)`). Teksteksporten mister kvadratrottegnet,
  og det er sjekket på bildet av oppgaven. Hintet i eksamen 2026 er merket som feil.
- Tema 7 er egen øvingsside med 17 øvingskort (`eksamen/ov3-kort.tsx` og fire eldre kort i `lec3-eksamenskort.tsx`). Eksamensrepetisjonen er tema 8.
- Trekk fra `lec2b.tsx`: den importerte `LECTURE3` og eksporterte `LECTURE_ENTRY_3`. Det ga en import-syklus. Registeret importerer nå `LECTURE3` direkte.
- Fargene `VARC`/`VAR_CLS` ligger i `shared/felles-farger.ts`, og importeres derfra. Det brøt en syklus som ga TDZ-feil.
- Ubrukte trefigurer (`TREE_ITER`, `TREE_DC`, `TREE_MASTER`) er fjernet, fordi temaet nå bruker tabeller med rader.

**Utelatt med begrunnelse:**
- Øving 3, spørsmål 9 og 11: Python-kode (merge og find_maximum). Ikke en del av pensumets læringsmål for forelesningen.
- Øving 3, spørsmål 20: rekursjonstrær med `H(n) = H(√n) + 1` er ikke med. Oppgaveteksten i sandkassen er uklar i teksteksporten, og løsningen bruker variabelskifte.
- Øving 3, spørsmål 23 og 24: kode, og CLRS-oppgaver uten løsningsforslag.
- Eksamenskort `e25d-iter14` er et duplikat av `e25d-14`, og er tatt ut av visningen. Kortet ligger fortsatt i filen.
- Tabellen med Randomized-Select i eksamensrepetisjonen er fjernet. Det er stoff for forelesning 4 (D6).

**Kontroll av eksamenskort og øving (2026-11-27):**
- `e26a-4` (Quicksort på like elementer): Θ(n²), og randomisering hjelper ikke. Samsvarer med løsningsforslaget.
- `e24d-16` (rekkefølge på sorteringsalgoritmer): de to riktige rekkefølgene er de samme som i løsningsforslaget.
  Teksten i forklaringen om Quicksort først er omformulert etter løsningsforslaget.
- `e25d-15` (ligningssett): T(n) = 16T(n/4) + f(n) med f(n) = n²/2 + n²lg²n gir Θ(n²lg³n). Samsvarer med løsningsforslaget.
- `e26a-13`, `e26a-14`, `e24d-11` (bildet av oppgaven, √(n lg n)) og øvingskortene i tema 7 er kontrollert mot teksten, og `o3-4`, `o3-12`, `o3-21`, `o3-22` og de nye kortene mot `lf-03`.
- Øving 3 spørsmål 10 er lagt inn som `o3-10`. Det er substitusjonsmetoden, som er pensum (C6), og oppgaven har nedre grense Ω(n³).

**Visuell kontroll av figurer og pseudokode (2026-11-27):**
- Pseudokode for PARTITION (s. 385 som bilde, og linjene 154–161 som tekst), QUICKSORT (s. 414–416 som bilde) og Merge-Sort (s. 280 og 284 som bilde) er sjekket mot slidene. Alle linjene stemmer med `PART_CODE`, `QS_CODE` og `MS_CODE`.
- Figurene for rekursjonstrær (s. 52) og Merge-Sort-treet (s. 362) er sjekket. De er enklere enn de faste tabellene i tema 2, men tydelige.
- Ikke alle figurer på sidene 40–60, 90–150 og 160–200 er sett som bilde. Disse er kontrollert som tekst.
- Trefigurene i tema 2 er tabeller med rader, ikke interaktive. Det er valgt med vilje, fordi de er tydelige.

**Responsivitet (2026-11-27, automatisk måling og skjermbilde):**
- 375 px og 768 px: ingen sideoverløp i tema 2, 4, 5, 6, 7 og 8.
- 1280 px med sidepanelet åpent: ingen sideoverløp i tema 3, 4, 5 og 6. Innholdet er 1032 px bredt.
- Med sidepanelet lukket på 1280 px ble ikke testet, fordi kontrollen for sidepanelet ikke var synlig i den testede visningen. Mobil overlapper sidepanelet innholdet, slik appen gjør for alle sider.

**Runde 7, 2026-11-28 (forelesning 3, fargekoding og pensumkontroll):**
- **Fargekoding i den gule boksen** (`c()` i `lec3-layout.tsx`): variabler og indeksverdier er farget tekst, og verdiene har samme farge som variabelen.
  Elementverdier er små bokser i samme farge som i figuren. Konstanter og operatorer er svarte.
  Formler vises først i generell form, og så med innsatte verdier, for eksempel `q = ⌊(p + r)/2⌋` og så `= ⌊(1 + 4)/2⌋ = 2`.
- **Merge-Sort:** venstre og høyre delarray har hver sin ramme (L- og R-farge). Variabelpanelet viser p, q, r, i, j og k med gjeldende verdier.
  Steg 2 viser `A[1…2]` og `A[3…4]` med de riktige rollefargene.
- **Quicksort og Randomized-Quicksort:** forklaringene er farget etter samme regler. Variabelpanelet viser p, q, r, i, j og x.
  Alle steg er lest i nettleseren, og ingen steg viser rå markup (`[[…]]`, `{{…}}`).
- **Binærsøk:** alle 14 steg er lest i nettleseren med formler, verdier og svar.
- **Pensumkontroll:** BISECT og BISECT′ er kontrollert mot appendiks D i pensumheftet (`pensumhefte.pdf`, s. 31–32), som er lik
  `BS_CODE` og den inline BISECT′-versjonen. Lysarkene (`forelesn03_kort.pdf`) er kontrollert for BISECT (s. 93–102), MERGE (s. 191–198),
  MERGE-SORT (s. 280–284) og PARTITION (s. 154–161). Lokale kopier av pensumheftet og lysarkene ligger i `Algdat`-mappen.
- Fjernet: tomme kall og legender. Quicksort har 83 steg og Randomized-Quicksort 124 steg.

**Runde 8, 2026-11-28 (Merge-Sort, bygget om):** Kun Merge-Sort er endret. Quicksort, Randomized-Quicksort og Binærsøk er ikke endret i denne runden.
- **Figuren er en vertikal utvikling.** Hver rad er ett nivå i rekursjonstreet (A, halvdelene, enkeltelementene), eller én fase i flettingen.
  Tidligere rader blir stående. Nye rader legges nederst, og de flyttes ikke.
- **Indekser over elementene** i alle rader. I L- og R-radene er indeksene lokale (1 og 2 i hver kopi), slik at de samsvarer med L[i] og R[j].
- **Delarrayene har egne rammer.** Det aktive kallet har en tykk svart ramme og en overskrift, for eksempel «Kall 3: MERGE-SORT(A, 1, 1)».
- **p, q og r** vises under den aktive raden med hver sin farge. **i** (blå) og **j** (oransje) har stiplede rammer og bokstaver under elementet.
  **k** (fuchsia) markerer plassen i målsegmentet som skal få neste element.
- **L og R ligger under segmentet de kommer fra**, med ∞ som vaktpost. **Målsegmentet** i A vises med alle plassene, også tomme.
  Skrevne tall blir stående, og en pil viser hvor hvert tall kommer fra.
- **Forklaringen** bruker de samme fargene som figuren. Sammenligningen står som `L[i] ≤ R[j]?`, med elementboksene 4 og 1 i farge.
  Den viser at sammenligningen er usann, at 1 skrives til A[k], og hvordan j økes.
- **Layout.** Variablene står ved siden av hverandre. Pseudokoden har fast maks høyde, så forklaringen er synlig samtidig.
- Alle 62 steg er lest i nettleseren uten rå markup. Figuren er kontrollert på desktop og mobil (375 px). Ingen sideoverløp.

**Runde 9, 2026-11-28 (Merge-Sort, sentrert og tydeligere farger):** Kun Merge-Sort er endret.
- **Sentrert tre.** Elementene har faste kolonner over hele bredden. A står øverst, halvdelene under sine kolonner, og det flettede resultatet nederst.
  Radene er fortsatt en vertikal utvikling, og tidligere rader blir stående.
- **L og R under delarrayene.** L og R ligger under kolonnene de kommer fra, og er merket med tydelige L- og R-bokstaver i variabelfargene.
  L- og R-kopiene for samme fletting ligger i samme rad. Vaktposten ∞ står rett etter siste element.
- **Farger.** Inaktive elementer har svart ramme, svart tall og nøytral bakgrunn. Aktivt L[i] har blå ramme og lys blå bakgrunn.
  Aktivt R[j] har oransje ramme og lys oransje bakgrunn. i og j er stiplede rammer i sine farger. k er lilla stiplet ramme rundt målplassen.
  Kopien har kildeelementets farge (cyan for L, rød for R) under kopieringen. Ferdig sorterte grupper har grønn grupperamme og svarte bokser.
- **Forklaringen** bruker samme farger som figuren. Elementboksene i den gule boksen er kopier av figurens bokser.
- **Kallet** står i forklaringen (for eksempel «Kall 2 · L og R: kopier av halvdelene»), ikke som overskrift i figuren.
- Alle 62 steg er lest i nettleseren uten rå markup. Figuren er kontrollert visuelt på steg 1, 13, 45, 47 og 62.

**Runde 10, 2026-11-28 (Merge-Sort, klassisk trestruktur):** Kun Merge-Sort er endret.
- **Undersøkt før bygging.** Søk etter etablerte visualiseringer (UCR sorting visualizer, VisuAlgo recursion, Oakland merge sort). UCR viser ett rekursjonsnivå per rad
  og et hjelpearray under treet. VisuAlgo viser rekursjonstrær generelt. Søket ga bare sidene, og de er ikke gjennomgått i detalj. Se kravet over.
- **Klassisk trestruktur.** Arrayet står samlet og sentrert øverst. Delarrayene deler seg diagonalt ned til enkeltelementene,
  og flettingen går diagonalt tilbake til det sorterte arrayet nederst. Elementene i samme array ligger tett, og avstanden er mellom delarrayene.
- **L og R i et eget arbeidsområde under treet**, med bokstaver i variabelfargene, indekser og ∞-vaktpost. Det tømmes når flettingen er ferdig.
- **Farger og markeringer:** svarte bokser som standard, blått aktivt L[i], oransje aktivt R[j], stiplede i- og j-rammer, lilla k-ramme,
  og grønn gruppe for ferdige segmenter. p, q og r samles per element.
- Alle 62 steg er lest i nettleseren uten rå markup. Figuren er kontrollert visuelt på steg 1, 13, 15, 45 og 47.

**Runde 11, 2026-11-28 (Merge-Sort, variabelforklaringer og synlig pseudokode):** Kun Merge-Sort er endret.
- **Variabelforklaringer** i panelet, med fast høyde. Alle variabler vises, også uten aktiv verdi. L og R viser innholdet i kopien, og A vises med navn.
- **Pseudokoden** vises fullt, uten høydebegrensning og intern scrolling.
- **Sentrert tre.** Treet ligger sentrert i kolonnen.
- **Sluttilstanden:** elementboksene er svarte i figuren og i forklaringen. Arbeidsområdeteksten vises ikke når arbeidsområdet er tomt.
- **Pekere:** i og j følger elementet som brukes i skrivesteget, og flyttes først i økesteget. k er plassert under p, q og r, slik at markørene ikke overlapper.
- **Gjennomgang:** alle 62 steg er lest i nettleseren uten rå markup, og figuren er kontrollert visuelt på alle steg. Skjermbildene er tatt i 800 px bredde, og noen steg er bare sett i en forsinket visning.

**Ikke gjennomført i denne runden:**
- Visuell kontroll på mobil (375 px), nettbrett (768 px) og desktop (1280 px) for alle temasidene.
- Visuell kontroll av DCSkjema, Induksjon, QsRuntimeFig, rekurrenssidene (tema 2), masterteoremet (tema 6) og eksamensrepetisjonen (tema 8).

**Åpne punkter i forelesning 3:**
- Lint gir 4 advarsler som ikke er nye: `lec1-temaer.tsx` (useMemo), `lec3` (useLayoutEffect i QtNode) og `felles-algoritmevisualisering.tsx`.

**Runde 12, 2026-11-28 (Merge-Sort, layout og visuell kontroll):** Kun Merge-Sort er endret. Figuren, fargene, variabelforklaringene og den fulle pseudokoden er beholdt.
- **Layout:** den gule forklaringsboksen ligger under illustrasjonen i venstre kolonne, med fast plass. Høyre kolonne har navigasjonsknapper, hele pseudokoden, variabelpanelet med forklaringer og tellere. Pseudokoden er kompakt, uten høydebegrensning og uten intern scrolling.
- **Synlig samtidig på desktop (1280 × 900):** illustrasjon, pseudokode, gul boks, variabelpanel og knapper er synlige samtidig uten scrolling i simuleringen.
- **Endring i figuren:** radhøyden er 84 px (før 92), og arbeidsområdet starter 432 px ned (før 450). Ingen andre endringer i tre, farger eller pekere.
- **Visuell kontroll:** alle 62 steg er kontrollert i nettleseren med skjermbilder der «Steg N/62» stemmer med steget. Steg 1–26 og 9, 10, 13, 14 ble kontrollert tidligere i runden, og steg 27–62 i denne økten. Steg 34 og 48 ble tatt om etter forsinkede skjermbilder.
- **Kontroll:** lint er rent for de tre endrede filene, og alle 100 tester er grønne.

**Ikke gjennomført i denne runden:**
- Mobil (375 px) og nettbrett (768 px) for Merge-Sort i det nye layoutet.

**Runde 13, 2026-11-28 (forelesning 3: referanser, binærsøk, quicksort, responsiv kontroll):**
- **Referanser:** Insertion-Sort og Merge-Sort er godkjent og er lagt inn som referanser i de visuelle prinsippene. Regel 27–31 er nye.
- **Etablerte visualiseringer studert i nettleseren:** VisuAlgo (Merge Sort), USFCA Galles (Binary and Linear Search, og Quick Sort i Comparison Sorting) og Algorithm Visualizer (Merge Sort). Det som ble tatt med, står under «Studerte kilder».
- **Binærsøk:** én rad per runde, slik at de forkastede halvdelene blir synlige. Forklaringsboksen ligger under figuren, alle variabler har forklaring, og midtindeksen har mellomsteget ⌊8/2⌋ = 4. Alle 14 steg er kontrollert med skjermbilder som viser stegnummeret. Figuren skaleres ned på smale skjermer (0,83 på 375 px). Ved 1280 × 900 er skaleringen 1.
- **Quicksort (83 steg) og Randomized-Quicksort (124 steg):** forklaringsboksen ligger under figuren. Hele pseudokoden vises uten intern scrolling, og variabelpanelet forklarer p, r, q, x, i og j. Figuren reserverer høyden og bredden til det endelige treet og den sorterte raden, så treet kan vokse uten at resten flytter seg. Alle steg er kontrollert med skjermbilder. Noen steg ble tatt om fordi skjermbildet var forsinket.
- **Rekurrenser (tema 2):** rå markup som `\textcolor` vises ikke lenger som tekst (tre steder manglet `$`). «Felle» er endret til «Fallgruve». Rekursjonstrærne er bokser per nivå med kostnad, som før.
- **Masterteoremet (tema 6):** tekst, tabeller og figurer er kontrollert i nettleseren, uten rå markup. Eksempel A er åpnet og kontrollert.
- **Tema 1, 7 og 8 og algoritmebankens tekst:** søket etter rå markup gir ingen treff. Disse er ikke gått gjennom steg for steg, siden de ikke har simuleringer.
- **Responsivt:** 375 px og 768 px gir ingen sideoverløp på tema 3, 4 og 5, og heller ikke på algoritmebank-sidene for Merge-Sort, Binærsøk, Quicksort og Randomized-Quicksort. Binærsøk hadde overløp på 375 px, og det er rettet med skalering. Hintet «Sveip sideveis» er fjernet, fordi treet nå skaleres til bredden.
- **Ikke gjort / åpent:**
  - Merge-Sort på 375 px: figuren reserverer høyde for alle nivåene, så det er en del tom plass over den gule boksen i de første stegene. Desktopvisningen er uendret.
  - Quicksort-treet på 375 px skaleres ned til ca. 0,45, og teksten i treet blir liten.
  - Tema 1, 7 og 8 og øvingskortene er ikke gått gjennom steg for steg, og algoritmebankens tekst er ikke lest på nytt.
  - Algorithm Visualizer er studert, men er ikke brukt som mal for layout.

## Restpunkter forelesning 3 (til samlet sluttkontroll)

Forelesning 3 er godkjent av Julie 2026-11-28. Punktene under er ikke gjort, og de kan tas samlet senere. Ingen av dem krever endring i den godkjente desktopvisningen av Merge-Sort, Binærsøk eller Quicksort.

1. **Merge-Sort på 375 px:** figuren reserverer høyde for alle nivåene, så det er mye tom plass over den gule boksen i de første stegene. Mulig forbedring: lavere mobilhøyde.
2. **Quicksort og Randomized-Quicksort på 375 px:** treet skaleres til ca. 0,45, og teksten i treet blir liten. Mulig forbedring: egen mobillayout for smale skjermer.
3. **Simuleringer på mobil og nettbrett, steg for steg:** Merge-Sort er sjekket på 375 px i steg 1 og 30, Quicksort i steg 40, og Binærsøk har fått skalering. Ikke alle steg er sjekket på mobil og nettbrett.
4. **Temasider på mobil og nettbrett:** tema 1, 2, 6, 7 og 8 er ikke kontrollert visuelt på 375 px og 768 px. Tema 1 og 7 er sjekket på desktop. Tema 2, 6 og 8 er lest i nettleseren.
5. **Tema 6, masterteoremet:** bare eksempel A er åpnet og kontrollert. Eksemplene B–E og eksamensoppgavene er ikke kontrollert steg for steg.
6. **Tema 8, eksamensrepetisjonen:** kontrollert som tekst. Den er ikke sjekket visuelt i nettleseren.
7. **Algoritmebanken for forelesning 3:** simuleringene er de samme som på temasidene, og de er kontrollert der. Teksten («Må kunne i detalj», «Hva den gjør», kjøretid) er ikke lest på nytt.
8. **Eksamenskort:** kortene som står i statusen er kontrollert mot løsningsforslag. Samlet gjennomgang av eksamenssettene 2022–2026 gjøres etter forelesning 14 (arbeidsmetode punkt 8).
9. **Tekstmengde:** tema 2 og 6 har mye tekst. Mulig forenkling etter regel 27, uten å fjerne pensum.
10. **Lint:** én advarsel om `useLayoutEffect` i `QtNode` (`lec3-splitt-og-hersk.tsx`). Den var der før, og den er ikke fikset.
11. **Algorithm Visualizer:** studert, men ikke brukt som mal for layout. Det er ikke et krav.

## Status: forelesning 4 (rangering i lineær tid)

Kilder: pensumheftet 2026 (D1–D7, Z1–Z10; kap. 8 og 9), lysarkene `forelesn04_kort` (167 sider; sidetall i tekst er trykte sidetall),
øving 4 med løsningsforslag `lf-04`, og eksamener 2022–2026.

| Mål | Dekket i | Merknad |
|---|---|---|
| D1 Ω(n lg n) for sammenligningsbasert sortering | Tema 1: beslutningstre (SimLowerBound), Stirling, eksamen 2024 des 10 | Lysarkene s. 5–24 |
| D2 Stabil sortering | Tema 1: StabilFig og tabell | Øving 4 spørsmål 2–4 |
| D3 Counting-Sort og stabilitet | Tema 4: variabeltabell, simulering, RuntimeDerivation | Baklengs iterasjon, øving 4 spørsmål 8, 10, 13 |
| D4 Radix-Sort og stabil subrutine | Tema 5: forutsetning, simulering, RuntimeDerivation | Eksamen 2026 spørsmål 7, øving 4 spørsmål 15–16 |
| D5 Bucket-Sort | Tema 6: forutsetning, simulering, RuntimeDerivation | Eksamen 2024 des 2, øving 4 spørsmål 9 |
| D6 Randomized-Select | Tema 2: forklaring i tre steg, simulering, forventet kjøretid | Eksamen 2022 des 15 og 2023 des 8 |
| D7 Select (O(n) i verste tilfelle, k minste) | Tema 3: pseudokode, eksempel, rekurrens | Øving 4 spørsmål 12 og 18 |
| Z1–Z10 | Tema 1 og 4 (algoritmer og problemer) | Ikke punktvis kontrollert |

**Pseudokode kontrollert mot lysarkene (trykt sidetall):** Counting-Sort 138, Radix-Sort 209, Bucket-Sort 298, Randomized-Select
(RS) 53 og 41–42, Partition-Around 86, Select 88–110. Partition, Randomized-Partition og Quicksort er de samme som i forelesning 3.
Algoritmebanken bruker de samme arrayene (`CS_CODE`, `RX_CODE`, `BK_CODE`, `RS_CODE`), og har ingen egen kopi.

**Endringer i denne gjennomgangen:**
- `CS_CODE`: slide-versjonen med 11 linjer, `COUNTING-SORT(A, n, k)`. Simuleringen bruker de samme linjene, og tilleggssteget `CS2` er lagt inn.
- `RX_CODE`: `RADIX-SORT(A, n, d)` med `sort* A[1 : n] by digit i`. Stjernen står for kravet om stabil sortering.
- `BK_CODE`: slide-versjonen med 9 linjer. Simuleringens linjenummer er flyttet tilsvarende.
- `RS_CODE`: `RS(A, p, r, i)` med `RAND-PARTITION`, som i lysarkene. Simuleringen har et nytt steg `RS7` (`i < k?`).
- Select: lysarkenes 19 linjer og Partition-Around er lagt inn som statisk pseudokode i tema 3. Det er ingen simulering, fordi lysarkene
  selv sier at Select ikke er simulert (s. 100).
- Beslutningstreet (`SimLowerBound`) og en figur for stabil sortering er lagt inn i tema 1.
- Forklaring av Randomized-Select i tre steg er lagt inn i tema 2.
- Variabeltabell for Counting-Sort, og forklaring av hvorfor de tre algoritmene kan være raskere, er lagt inn i temaene 4–6.
- Nye eksamenskort: `e22d-15` (Lurviks Randomized-Select, hva må fikses) og `e23d-8` (Randomized-Select som finner de k minste, Θ(n + k lg k)).
- Øvingskort: `o4-4` fikk manglende alternativ INSERTION-SORT (stabil), som løsningsforslaget har. Nye øvingskort i `eksamen/ov4-kort.tsx`:
  spørsmål 2, 5, 7, 9, 12, 14, 15, 16 og 20.
- Eksamenskortene `e26a-7`, `e25d-3`, `e24d-2` og `e24d-10` er kontrollert mot løsningsforslagene.
- Øvingskortene `o4-3`, `o4-6`, `o4-8`, `o4-10`, `o4-13` og `o4-18` er kontrollert mot `lf-04`.

**Utelatt med begrunnelse:**
- Øving 4, spørsmål 1 (refleksjon), 11, 17 og 19 (Python-kode), 21–23 (maks-heap og datastrukturer, som er forelesning 5, og CLRS uten løsning).
- Eksamen 2024 aug (sorteringen blir ustabil) og 2023 des oppgave 9 (Gale–Shapley) er ikke en del av forelesning 4.

**Gjennomgang (2026-11-27, økt 2):**
- Alle 167 sider i `forelesn04_kort.pdf` er bildesjekket i 2×2-ark. Sidetall i denne dokumentasjonen er PDF-sider, ikke trykte sidetall.
  Teaser-sider, historiske sitater (Ford–Johnson 1959, Randomized-Select 1961, Select 1973, Whirlwind 1954, Hollerith) og
  animasjonsskjermer er ikke pensum og er ikke tatt med.
- Pensum for kap. 8 (sorteringsgrensen, Counting-, Radix- og Bucket-Sort) og kap. 9 (Randomized-Select og Select) er dekket.
  Ingen egen teori er lagt til ut over slidene. Forklaringene er holdt korte.
- Lagt til etter sidegjennomgangen: kjiping-argumentet for verste tilfelle, distinkte verdier i analysen, nedre median ved partall,
  utrulling av `T(n) = T(n/2) + n` til `2n − 1` med rekursjonstre, de k største som `(n − k + 1)`-te minste, motsatt retning og ustabil subrutine
  som feil, og anbefaling av Counting-Sort som subrutine.
- Øving 4, alle 23 oppgaver er vurdert mot `lf-04`:
  - Lagt inn: 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 18 og 20.
  - Kode, ikke lagt inn: 11 (Counting-Sort i Python), 17 (`k_largest`-variant av Randomized-Select) og 19 (`flexradix` for strenger av ulik lengde).
    Konseptene er dekket av eksisterende kort og temaene. Strengvarianten er utenfor pensum.
  - Refleksjon, ikke lagt inn: 1. Den har ingen pensumkrav.
  - Senere forelesning: 21 og 22 (maks-heap og sublineære operasjoner) hører til forelesning 5 og vurderes der.
  - CLRS uten løsning: 23.

**Eksamenskort som er kontrollert:** `e26a-7`, `e25d-3`, `e24d-2`, `e24d-10`, `e22d-15` og `e23d-8`.
Tidligere eksamenssett er ikke gjennomgått samlet ennå. Det gjøres etter forelesning 14.

**Åpne punkter i forelesning 4:**
- Historiske sider, for eksempel lysark 113 om Whirlwind, er bare bekreftet som teaser og ikke gjennomgått i dybden.
- Simuleringene bruker egne eksempelverdier, ikke lysarkenes eksempler (for eksempel `⟨4, 6, 8, 3, 2, 5, 7, 1⟩` i Randomized-Select
  og `⟨2, 5, 3, 0, 2, 3, 0, 3⟩` i Counting-Sort). Lysarkenes eksempler er ikke lagt inn, fordi simuleringene fungerer, og de skal ikke bygges om.
- Figurene i tellesortering (segmenter for B, lysarkene 116–126) er ikke tegnet som egne figurer. Pseudokoden og tabellene dekker stoffet.
- Lint gir 4 advarsler som ikke er nye.

## Status: forelesning 4 (rangering i lineær tid), runde 2026-11-28

**Godkjent av Julie 2026-11-28.** Restpunkter står under «Godkjenningsstatus og restpunkter».

Forelesningen er **klar for godkjenning** etter runde 3 (se under). Stoppet for Julies godkjenning.

**Visualiseringer undersøkt i nettleseren (2026-11-28, runde 1 og 2):**
- *VisuAlgo, Sorting* (visualgo.net/en/sorting): Counting Sort teller forekomster og skriver ut etter tellingen. Slidene sier at denne versjonen ikke er stabil. Brukt for tellerraden C. Stabilitetsdelen er fra lysarkene.
- *UCR CS 10C, Sorting Algorithms Visualization* (cs.ucr.edu/~tyf/10c/08.sorting/sorting-viz.html): Bucket Sort fordeler, sorterer hver bøtte og setter sammen. Brukt for at bøttene er synlige plasser som sorteres hver for seg.
- *bkmashiro visual-cs, Radix Sort*: bøtter 0–9 per runde. Brukt for bøtteplassene under hver rad.
- *Princeton (selection-4up.pdf) og MIT 18.310*: gruppering på 5, median i hver gruppe, median av medianene. Brukt for Select-figuren. Ingen animert visualisering ble funnet.

**Endringer i runde 2:**
- *Bucket-Sort (tema 6):* hver bøtte med minst to tall sorteres med Insertion-Sort i simuleringen: nøkkelen løftes ut (lilla), sammenlignes (oransje), flyttes, og settes inn. Den tomme plassen er stiplet. Det er 28 steg. Bøtteberegningen viser multiplikasjonen (`5 · 0.78 = 3.90`, `⌊3.90⌋ = 3`). Temasiden viser samme regnestykke.
- *Radix-Sort (tema 5):* stjernen i pseudokoden er fjernet også i tabellen for kjøretid. Den står nå likt med lysark 209. Rundene vises som rader nedover, og elementer i samme bøtte står side om side. Siffer-merkelapper under radene er fjernet.
- *Select (tema 3):* statisk figur beholdes, som Julie bestemte. Pseudokoden er kontrollert mot lysarkene linje for linje: linje 1–8 på s. 96, 9–11 på s. 98–100, 12–13 på s. 102–104, og 14–19 på s. 107–110. Den er identisk.
- *Alle fire simuleringer:* elementer er 40 × 40 px. Variabelverdier (n, k, i, j, p, q, r, d, key og bøttenummer) vises som farget tekst uten boks. Elementverdier beholder boksen, fordi de er kopier av elementene i illustrasjonen. Indekser vises som farget tekst i banneren. Variabelforklaringene er åpne fra start. Hele pseudokoden vises uten intern scrolling.
- *Delte komponenter:* `AlgoPlayer` har opt-in props `varsOpen`, `varsPlain` og `codeMaxH`. `AlgoBoard` har `minW`, og `Vars` har `plain`. Standardverdiene er uendret, så Insertion-Sort (forelesning 1) og Merge-Sort (forelesning 3) rendrer som før. Det er kontrollert i nettleseren.
- *Tema 5, 6:* mellomsteg lagt til, og stjerne fjernet (se over).

**Kontroll:**
- *Steg-for-steg med skjermbilde (1280 × 900):* Counting-Sort 42/42, Radix-Sort 19/19, Bucket-Sort 28/28 og Randomized-Select 27/27. Hvert steg er tatt som oppdatert skjermbilde, og steget som vises stemmer med stegnummeret. Når bildet var forsinket, ble det tatt om.
- *Riktige resultater:* Counting: C = 2, 3, 5, 6 og B = 0, 0, 1, 2, 2, 3. Radix: 457, 839, 329, 657 → 457, 657, 839, 329 → 329, 839, 457, 657 → 329, 457, 657, 839. Bucket: bøttene 3, 0, 1, 1, 3, og sortert utdata 0.17, 0.26, 0.39, 0.72, 0.78. Randomized-Select: 5 er det 4-te minste i ⟨7, 2, 9, 4, 1, 8, 5⟩.
- *Gul forklaringsboks og variabelpanel:* banneren og variabelpanelet bruker samme farger som pseudokoden og illustrasjonen. Aktiv pseudokodelinje er markert i alle steg.
- *Desktop:* hele illustrasjonen, pseudokoden, variabelpanelet og knappene er synlige uten intern scrolling. Navigasjonsknappene står på samme sted. Radix-illustrasjonen var klippet med 5 px og er korrigert.
- *Nettbrett (768 px):* Counting-Sort stabler riktig, uten sideoverløp. Ikke kontrollert for de andre simuleringene.
- *Mobil (375 px):* Counting-Sort og Bucket-Sort passer i bredden, og A/B/C eller alle bøttene er synlige. Radix-Sort scroller sideveis inne i figuren. Det er akseptert, fordi ti bøtter på 375 px gir overlapp. Randomized-Select er ikke kontrollert visuelt på mobil. Ingen sideoverløp på siden.
- *Lint:* 0 feil i forelesning 4, algoritmebanken og de delte filene som er endret. *Tester:* 100 bestått.

**Algoritmebanken (forelesning 4):** Counting-Sort, Radix-Sort, Bucket-Sort og Randomized-Select og Select bruker de samme simuleringene og pseudokodene som temasidene. Hver pseudokode vises én gang, og kjøretidene er kontrollert mot D1–D7.

**Runde 3 (2026-11-28, fargekontroll, tekst og responsivitet):**
- *Fargestandard (Insertion-Sort og Merge-Sort):* svart er standard for elementer. Oransje er elementet som sammenlignes eller flyttes, og er ikke lenger turkis eller rosa. Lilla er key eller pivot. Blå er i, og rosa er bare variabelen n. Grønn er ferdig. Aktivt område er en grønn gruppeoverskrift. Gjelder Counting-Sort, Radix-Sort, Bucket-Sort, Randomized-Select, Select-figuren, stabilitetsfiguren og beslutningstreet. Piler i Counting-Sort og Bucket-Sort er oransje, ikke rosa.
- *Stabilitetsfiguren:* teksten sa «sortert på x», men input er usortert. Etiketten er rettet til «Input: sorter etter x-verdien». Den ustabile bokstaven er svart, ikke oransje.
- *Tekst:* tema 1 hadde en liste som gjentok beslutningstreet, og er redusert til to punkter. Tema 2 hadde et avsnitt som gjentok utregningen, og er fjernet. Tema 3 hadde en note om Læreboka som ikke påvirker resultatet, og er fjernet. Rekurrensen i tema 3 er forkortet. Tema 4 har «Begreper» fjernet, fordi tabellen over variablene forklarer det. Tema 5 er slått sammen. Alle D1–D7 er fortsatt dekket av temaene, simuleringene og eksamensrepetisjonen.
- *Eksamensrepetisjon:* kontrollert visuelt på desktop. Komplekstabellen ga sideveis scrolling på mobil (513 px). Tabellen er nå i egen scroll-container, og siden har ingen sideoverløp.
- *Radix-Sort på mobil:* sideveis scrolling er akseptert. Overlapp er unngått med minimumsbredde 560 px.
- *Randomized-Select på mobil (375):* kontrollert i partisjonssteget. Range-klammen er grønn, pivot er lilla, og elementene utenfor området er nedtonet. Pseudokoden vises helt uten intern scrolling.
- *iPad (768):* Radix-Sort, Bucket-Sort, Counting-Sort og Select-figuren er kontrollert visuelt. Stabilitetsfiguren og eksamensrepetisjonen er også kontrollert.
- *Desktop (1280 × 900):* hele illustrasjonen, pseudokoden, variabelpanelet, navigasjonsknappene og den gule forklaringsboksen er synlige i samme seksjon (høyde 790 px). Ingen intern scrolling.
- *Sideoverløp:* alle temasider 1–8 er målt på 375 px uten sideoverløp.
- *Lint:* 0 feil i forelesning 4 og algoritmebanken. *Tester:* 100 bestått.

**Åpne punkter:**
1. Lysarkenes eksempler (`⟨4, 6, 8, 3, 2, 5, 7, 1⟩` og `⟨2, 5, 3, 0, 2, 3, 0, 3⟩`) er ikke brukt. Simuleringene bruker egne eksempler.
2. Eksamensoppgaver og øvingsoppgaver er ikke gjennomgått, jf. instruksen.

## Status: forelesning 5 (heapsort og trær)

Kilder: pensumheftet 2026 (E1–E6, kap. 6, 10.3 og 12), lysarkene `forelesn05_kort` (227 sider; sidetall i tekst er trykte sidetall),
øving 5 med løsningsforslag `lf-05`, øving 4 oppgave 21–22 med `lf-04`, og eksamener 2022–2026 (kun kortene i forelesningen).

| Mål | Dekket i | Merknad |
|---|---|---|
| E1 Heaps og prioritetskøer (Parent, Left, Right, Max-Heapify, Build-Max-Heap, Max-Heap-Insert, Extract-Max, Increase-Key, Maximum) | Tema 3 (MAX-HEAPIFY, indekser), tema 4 (operasjoner, simulering, Build-Max-Heap Θ(n)) | Min-heap er med som kort merknad |
| E2 Heapsort | Tema 5: pseudokode, simulering, RuntimeDerivation (verste Θ(n lg n), beste Θ(n) når alle er like) | Lysarkene s. 402–412 og 449–453 |
| E3 Rotfaste trær med pekere (første barn og neste søsken) | Tema 1: begreper, tabell for tre, binærtre, heap og BST | Første barn og neste søsken er bare på lysark |
| E4 BST: Inorder, Search, Iterative-Search, Minimum, Maximum, Successor, Predecessor, Insert | Tema 2: TREE-INSERT og ITERATIVE-TREE-SEARCH med simulering, Inorder-Tree-Walk, min/maks/neste | Transplant og Tree-Delete er nevnt, ikke gjennomgått (pensum: ikke grundig) |
| E5 Forventet høyde Θ(lg n) | Tema 2: SimHeight og tilfeldig/sortert innsetting | |
| E6 Søketrær med garantert høyde Θ(lg n) | Tema 2: AVL og rød-svarte nevnt, ikke gjennomgått | |
| Z1–Z10 | Ikke punktvis kontrollert i denne økten | Må gjøres før forelesning 5 godkjennes endelig |

**Pseudokode kontrollert mot lysarkene (trykte sidetall):**
- MAX-HEAPIFY 252–260, BUILD-MAX-HEAP 289–293, HEAPSORT 410–411 (og skisser 402–409), MAX-HEAP-EXTRACT-MAX 335–339,
  MAX-HEAP-INCREASE-KEY 348–356, MAX-HEAP-INSERT 369–376. Lysarkene bruker `m` for det største av i, l og r, og `A.size`.
- TREE-INSERT (1–13) og ITERATIVE-TREE-SEARCH (1–5) er som i lysarkene.
- Lysarkenes eksempeltall er ikke lagt inn i simuleringene, fordi de fungerer med egne verdier.

**Endringer i denne gjennomgangen:**
- Kodelinjene i `HEAPIFY_CODE`, `BUILD_CODE`, `HEAPSORT_CODE`, `PQ_CODE` og `TI_CODE` er skrevet som i lysarkene. Variabelen `largest`
  er `m`, og `heap-size` er `A.size`. Forklaringene er fortsatt på norsk.
- `PQ_CODE` følger lysarkenes MAX-HEAP-INSERT(A, x, n), HEAP-INCREASE-KEY(A, x, key) og MAX-HEAP-EXTRACT-MAX(A) med linjenumrene 1–7, 1–7 og 1–5.
- Simuleringene markerer nå alle kalllinjene (B3, X4, H5). BST-innsettingen markerer alle linjene 1–13, også løkkesjekken i linje 3.
- Tema 1: tabell som sammenligner tre, binærtre, heap og binært søketre, og en kort oppsummering.
- `ITERATIVE-TREE-SEARCH`-utregningen er rettet til den iterative versjonen i lysarkene.
- Heapsort-utregningen bruker `BUILD-MAX-HEAP(A, n)` og `exchange A[1] with A[i]`, og konklusjonen er rettet. Verste tilfelle er Θ(n lg n).
  Beste tilfelle er Θ(n), når alle elementene er like. Lysark 453 og øving 5 oppgave 10 er enige.
- Tema 4: fjernet henvisningen til Prim og Dijkstra, som ligger utenfor dette temaet.
- Ny tema 6 «Øving 5» med alle øvingskortene for forelesning 5. Eksamensrepetisjon er nå tema 7.
- Nye øvingskort (`OVING_KORT_FOR_F5` i `eksamen/lec5-kort.tsx`): o5-2, o5-3, o5-9, o5-13, o5-14, o5-15, o5-21, o5-22, o4-21 og o4-22.
  Oppgave 12 og 19 var allerede kort, og er flyttet til øving-siden. Teksten i o5-12 og o5-19 er rettet.
- Tabeller som kan bli brede på mobil, ligger nå i en container med horisontal rulling.

**Øvingsoppgaver kontrollert mot lf-05 og øving 4 mot lf-04:**
- Øving 5 med kort: 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 19, 21 og 22. Svarene samsvarer med `lf-05`.
- Øving 5 uten kort: 4, 5, 18 (Python og strengsøk), 16 og 17 (fritekst og frempek), 20 og 23 (bygger på nedre grense og øving 3),
  24 og 26 (andre datastrukturer), og 25 (lang analyse, tas i repetisjon).
- Øving 4 oppgave 21 og 22 er lagt inn som kort i forelesning 5, etter `lf-04`.
  Oppgave 21: sortert tabell gir to sublineære operasjoner, maks-heap gir alle tre. Oppgave 22: nei, med O(1) for alle tre kunne vi sortert i O(n).

**Eksamenskort som er kontrollert:**
- `e22d-8` og `e22d-11` er kontrollert mot `lf` for 2022 des (`2022.des.tdt4120.losn.no.pdf`).
- `e23a-13` er kontrollert mot `2023.aug` og ved å kjøre Heapsort-iterasjonen for hånd. Svaret er ⟨8, 7, 5, 6, 1, 3, 2, 4, 9⟩, som kortet.
- `e23d-1e` er kontrollert mot `2023.des`, `e24d-4` og `e24d-5` mot `2024.des`, `e25d-1` mot `2025.des`, og `e26a-15` mot `2026.aug`. Alle er i samsvar med løsningsforslagene.

**Utelatt med begrunnelse:**
- Rød-svarte trær, AVL-trær og Tree-Delete er bare nevnt. Pensum sier at Transplant og Tree-Delete ikke krever grundig forståelse.
- Tidligere eksamenssett er ikke gjennomgått samlet. Det gjøres etter forelesning 14.

**Åpne punkter i forelesning 5:**
- Figurene for trebegreper, BST og heap bruker den delte `AlgoBoard`, som har minimumsbredde 560 px.
  På 375 px scroller figuren horisontalt inne i boksen. Dokumentet har ingen horisontal sidescrolling. Figuren er ikke bygget om, fordi den er delt med andre forelesninger.
- Konsollen viste ved første innlasting React-advarsler om dupliserte nøkler. De kommer ikke når man bytter mellom sidene. Kilden er ikke funnet.
- Lint: 4 advarsler, samme som før. Tester: 100 bestått. Build: bestått.

## Status: forelesning 6, godkjent (2026-11-28)

**Godkjent av Julie 2026-11-28.** Innhold og simuleringer er ikke endret etter godkjenningen. Den gule boksen står under illustrasjonen, og det er akseptert. Julie har bekreftet at godkjente Merge-Sort også gjør det. Layouten tilpasses hver algoritme, og simuleringene er ikke bygd om.

Godkjenningen erstatter ikke faglig kvalitetssikring. Det faglige er kontrollert av utvikleren (se runde 5 nedenfor og de permanente kravene over).

**Restpunkter (ikke til godkjenningen, men til sluttkontrollen etter forelesning 14):**
1. Øving 6 og eksamensoppgavene er ikke gjennomgått, jf. instruksen. Oppgave 9, 20–22 og 24 er ikke avklart. Øvingskortene er ikke kontrollert mot løsningsforslag.
2. Tema 6 (andre DP-problemer) bygger på eksamensoppgaver. Rekurrensene for ring-ryggsekk, ord i en tekst og splitting med minst kopiering er ikke kontrollert mot løsningsforslag.
3. Mobil og nettbrett er ikke kontrollert steg for steg. Det er bare kontrollert at sidene ikke har sideoverløp.
4. Cut-Rod- og KNAPSACK′-pseudokoden er kontrollert mot tekstutdraget fra lysarkene, ikke mot en ny bildekontroll av hver side.
5. **Konsollfeil `MS_A` (teknisk restpunkt, ikke bekreftet ufarlig):** i nettleseren vises `ReferenceError: Cannot access 'MS_A' before initialization` i `forelesning-03/lec3-sim.tsx`, linje 465 og 840 (`msRun`). Feilen er logget også etter ny innlasting av `f3/4`, men Merge-Sort-siden vises og simuleringen har steg. Det er ikke bekreftet om feilen påvirker simuleringene i forelesning 3. Mistanken er en sirkulær import: `felles-simuleringer-clrs.tsx` → `felles-komponenter.tsx` → `registry` → `lec3-sim.tsx` → `felles-simuleringer-clrs.tsx`. Der kjøres `msRun()` ved modulinnlasting, før `MS_A` er initialisert. Dette er ikke bekreftet, og det er ikke endret i denne økten. Det må undersøkes og avklares før sluttkontrollen, uten at forelesning 3 endres nå.
6. Konsollen viser også tidligere `Failed to reload`-meldinger for `lec6`-filer etter hot reload. Filene er ikke endret siste gang. De er fra den andre utviklingsserveren i mappen.

## Status: forelesning 6, runde 5 (2026-11-28, klar for godkjenning)

Julie har gitt disse retningslinjene for avslutningen. Den gule boksen blir under illustrasjonen. Det er tillatt, fordi plasseringen skal tilpasses hver algoritme. Den godkjente Merge-Sort har også boksen under illustrasjonen. Simuleringene er ikke bygd om.

**Faglig og pedagogisk gjennomgang av temasidene 1–8.** Lest i sin helhet, ikke bare pseudokode, kjøretider og beregninger.

*Rettet i denne runden:*
- *Sidehenvisninger til lysarkene.* Tidligere henvisninger var feil: «348–351», «356–364» og «618–625» finnes ikke som lysarknummer. Lysarkene er nummerert med det trykte tallet nederst på siden. De riktige er:
  - DYNAMIC-PROGRAMMING (top-down): lysark 349–351
  - BOTTOM-UP(X): lysark 356–360
  - Rekursiv KNAPSACK: lysark 619–625
  - FUNC′: lysark 344–347
  - Bottom-Up-Cut-Rod: lysark 298–302. Cut-Rod: lysark 54–57.
  - LCS-LENGTH: lysark 425–437. PRINT-LCS: lysark 548–553.
  - KNAPSACK′: lysark 636–643. Snubletråd: lysark 30–31 (riktig).
  Kommentarer i simuleringene er rettet tilsvarende.
- *Begreper før bruk:* rekurrens, grunntilfelle og memoisering er forklart i tema 1, før de brukes. Tabulering er forklart i tema 2. NP-hardt er forklart i tema 5, med henvisning til forelesning 13.
- *Formuleringer:* «Splitt og hersk er en generalisering av …» er erstattet med en presis forklaring av forskjellen mellom delproblemer som overlapper og delproblemer som ikke gjør det. Setningen om grunntilfeller i delinstansgrafen er klarere. «Hvis ikke …» i ryggsekken er presisert til kapasiteten `W` som er igjen.
- *Fremgangsmåten:* tema 2 og tema 8 bruker nå samme fem trinn. Tidligere var det to ulike oppskrifter.
- *Stavkapping:* lysarkene og CLRS 14.1 er skilt tydelig. Det står at `s[j]` ikke er på lysarkene.
- *LCS-utskrift:* teksten sa at tegnene var «grønne». Det stemmer ikke. Tegnene vises under «Skrevet ut», og teksten er rettet i temasiden og i simuleringen.
- *Øvingsteksten (tema 7):* motsigelsen om oppgave 9 og 22 er fjernet. Det står nå bare at oppgavene 9, 20–22 og 24 ikke er tatt med, fordi de krever utledning eller er frempek.

*Kontrollert uten endring:*
- F1–F9 er dekket i temasidene: F1 og F6 i tema 1, F2 i tema 1–2, F3 i tema 2, F4 i tema 2–5, F5 i tema 3–5, F7 i tema 1–2, F8 i tema 3–4 og F9 i tema 5. Z1–Z10 er dekket som i tabellen under runde 3.
- Kjøretidene: Θ(n²) for bottom-up stavkapping, Θ(mn) for LCS, Θ(nW) for ryggsekk (pseudopolynomisk, NP-hardt). Utledningene er riktige.
- Algoritmebanken (DP-oppføringene): kjøretider, begreper og simuleringer er de samme som temasidene. Forklaringene samsvarer.
- Eksamensrepetisjonen (tema 8): begrepene, tabellen over kjøretider, fremgangsmåtene og huskereglene er faglig riktige. Eksamensoppgavene er ikke gjennomgått.

**Avsluttende kontroll av simuleringene etter rettelsene.** Teksten i de endrede stegene er kontrollert på skjerm. Memo (steg 14), ryggsekk (steg 37 med ny setning) og stavkapping-utskrift (steg 1 med ny tekst) er sjekket på skjermbilde. LCS-utskriftens intro er kontrollert i sidens tekst, ikke på skjermbilde. Variabelpanelene har forklaring i de simuleringene som er sjekket. Hele simuleringen er synlig samtidig på desktop. Ingen steg er endret i logikk etter forrige skjermbildekontroll.

**Restpunkter til sluttkontrollen etter forelesning 14 (ikke til godkjenning nå):**
1. Øving 6 og eksamensoppgavene: ikke gjennomgått, jf. instruksen. Oppgave 9, 20–22 og 24 er ikke avklart.
2. Tema 6 (andre DP-problemer) bygger på eksamensoppgaver. Rekurrensene er ikke kontrollert mot løsningsforslag.
3. Mobil og nettbrett, steg for steg.
4. Lysarkenes Cut-Rod-kode (lysark 54–57) og KNAPSACK′ (lysark 636–643) er kontrollert i denne runden mot skjermdumpen, ikke bildekontrollert på nytt.

**Konsoll:** i nettleseren ble det vist en eldre feil i `forelesning-03/lec3-sim.tsx` («MS_A before initialization»). Filen er ikke endret i denne økten. Feilen kommer fra den andre utviklingsserveren i mappen, og den påvirker ikke forelesning 6.

## Status: forelesning 6, runde 4 (2026-11-28, godkjenning trukket tilbake)

Julie trakk godkjenningen av forelesning 6. Denne runden er svar på de fem punktene hun ga: variabelfarger i rekursjonstreet, gul boks, røde kryss, Cut-Rod for nybegynnere og navigasjonsknapper.

**Fargekoding og aktiv markering**
- Aktiv node i rekursjonstreet og memo-treet markeres med en lilla ytre ring. Variabelfargen brukes på tallene og teksten (`n` rosa), ikke på den aktive noden.
- Aktiv tabellcelle har lilla fylling. Teksten i cellen har variabelfargen (`r` grønn, `c` oliven, `K` indigo, `s` ravgul).
- Variabelnavn i den gule boksen farges etter samme palett som variabelpanelet og pseudokoden.
- Pseudokoden for hver simulering har sin egen palett (opt-in `pseudoPal`). DOM-kontroll i bottom-up viser: `n` rosa, `j` oransje, `q` cyan, `i` blå, `p` brun og `r` grønn. Den globale paletten `PSEUDO_COL` er uendret.

**Røde kryss**
- Nei-svar på betingelser vises som vanlig tekst («… Nei.»). Ingen steg har rødt kryss på gyldige kall. ✓ betyr gyldig tilstand.

**Cut-Rod: ombygd for nybegynnere** (`lec6-rod-sim.tsx`, `recSteps`)
- Intro: hver node er ett kall. Tallet i noden er lengden `n` på staven som gjenstår.
- Forgrening: linje 5 lager ett kall for hver bit `i = 1 … n`. Teksten sier hvilken `i`, og at det nye kallet har `n − i`.
- Grunntilfelle: `n = 0` gir `q = 0`, fordi det ikke er stav igjen. Dette trenger ikke lagres.
- Pris: `q′ = p[i] + Cut-Rod(n − i)`, og `q = max{q, q′}` med tallene skrevet ut i hvert steg.
- Retur: verdien sendes opp til kallet som laget dette kallet. Der brukes den i `q′`.
- Gjentatte delproblemer: tellerne «Kall», «Gjentatte kall» og «Ulike delproblemer». For `n = 4`: 16 kall, 5 ulike delproblemer.
- Memoisering: oppslag med «Er n i cachen? Ja/Nei». Et treff blir grønt, og kallene under treffet forsvinner.
- Kontrollert: Cut-Rod(4) = 10 (med første bit 2), 16 kall, 5 ulike. Memo: 4 utregninger og 3 oppslag.

**Feil funnet og rettet i denne runden**
1. *Memo:* hvert treff ble først vist som «Nei» og så som «Ja». Nå vises treffet i ett steg, med «Ja». Simuleringen er 27 steg (før 30). Kontrollert i steg 14, 21 og 23.
2. *Rekursjonstreet var bredere enn kolonnen:* de høyre nodene lå bak høyre kolonne, og brukeren måtte rulle for å se dem. `CallTree` skaleres nå med `FitBox`, som DP-tabellene. Kontrollert på siste steg: hele treet vises.
3. *Avstand mellom nodene:* en test med avstand 72 ga overlapp mellom `q`-etiketter og søsken. Avstanden er tilbake til 84.
4. *Stavkapping, steg 1:* «pris 9» under hele staven ble ikke forklart. Teksten sier nå at staven uten kutt er verdt 9, men at kutt gir mer.
5. *Ryggsekk:* «Å la gjenstand i ligge gir x» er erstattet med «Uten gjenstand i blir verdien x. Med den blir verdien y, og det er ikke mer enn x. Vi beholder x.» Kontrollert i steg 37.

**Visuell kontroll av alle åtte simuleringer (1280 × 900, steg for steg med skjermbilde)**
- Rekursjon, Cut-Rod(4): 41 steg. Tallene, treet og den gule boksen er kontrollert i hvert steg.
- Memoisering: 27 steg. Oppslagene og cachen er kontrollert.
- Bottom-up (stavkapping): 25 steg. `r = 0, 1, 5, 8, 10` og `s = 1, 2, 3, 2`, som CLRS 14.1.
- Stavkapping, utskrift: 8 steg. Svaret er 2 + 2 = 10.
- LCS, fylling: 56 steg. `c[4,5] = 3`.
- LCS, utskrift: 11 steg. Svaret er BCB.
- Ryggsekk, fylling: 46 steg. `K[4,5] = 7`.
- Ryggsekk, tilbakesporing: 6 steg. Gjenstand 1 og 2 gir verdi 7 med vekt 5.

**Sammenligning med godkjent Insertion-Sort (`f1/3`) og Merge-Sort (`f3/4`)**
- Likt: figuren er til venstre. Pseudokoden og variabelpanelet er til høyre, med navigasjonsknappene øverst i høyre kolonne. Aktivt element markeres med lilla ramme. Pseudokoden og variabelpanelet bruker samme farger.
- Ulikt: i Insertion-Sort og Merge-Sort står den gule forklaringsboksen i høyre kolonne, under variabelpanelet. I forelesning 6 står den under figuren i venstre kolonne. Dette er ikke endret i denne runden, fordi det berører alle åtte simuleringer. Julie må velge.
- Tidligere sto det at forelesning 6 følger referansen. Det stemte ikke for den gule boksen.

**Kontroll:** `eslint` på `forelesning-06`, `shared` og `algoritmebanken` ga ingen meldinger. `npm test`: 100 bestått.

**Ikke gjort i denne runden:**
- Mobil og nettbrett steg for steg. Dette er utsatt til samlet kontroll etter forelesning 14, jf. instruksen.
- Øving 6 og eksamenskort er ikke gjennomgått, jf. instruksen.
- Temasidene 1–5 og 8 er ikke lest linje for linje i denne runden. Kontrollert: kjøretidene (Θ(n²) for bottom-up, Θ(mn) for LCS, Θ(nW) for ryggsekk, som pseudopolynomisk og NP-hard), pseudokoden mot lysarkene (tidligere runder) og tallene i simuleringene, for hånd.
- Algoritmebanken bruker de samme simuleringene som temasidene, og endringene gjelder også der. Den er ikke gjennomgått separat.

**Åpne punkter før godkjenning:**
1. Plassering av den gule boksen i forelesning 6 (venstre kolonne, under figuren) mot godkjente sims (høyre kolonne, under variabelpanelet). Julie må velge.
2. Tema 6 (andre DP-problemer) bygger på eksamensoppgaver. Rekurrensene er ikke kontrollert mot løsningsforslag, jf. instruksen.
3. Mobil og nettbrett, steg for steg, etter forelesning 14.

## Status: forelesning 6, runde 2026-11-28 (ikke godkjent, venter på Julie)

**Fargekoding (runde 3, 2026-11-28):** Variabelfargene er de samme i pseudokoden, tabellene, variabelpanelet, den gule boksen og formlene. Det gjelder forelesning 6. Den globale paletten er uendret.
- *Lokal pseudokodepalett (opt-in):* `AlgoPlayer` og `CodePanel` tar en valgfri `pseudoPal`. Uten den brukes den globale paletten, slik den alltid har vært. Forelesning 6 bruker en palett per simulering (`RC_PAL`, `MEMO_PAL`, `BU_PAL`, `PRINT_PAL`, `LCS_PAL`, `LCS_PRINT_PAL`, `KN_PAL`).
- *Variabelfarger (én fast farge per variabel innen forelesning 6):* `i` blå, `j` oransje, `n` rosa, `m` gul, `q` cyan, `r` grønn, `p` brun, `s` og `w` ravgul, `v` gul, `x` fiolett, `y` lime, `K` indigo, `c` oliven, `b` himmelblå. Samme farger i panelet, i pseudokoden, i den gule boksen og i tabellene.
- *Tabellroller:* aktiv celle har lilla fylling. Celler som leses har oransje kant. For ryggsekken har x- og y-cellene sin variabelfarge (fiolett og lime). Valgt celle har ✓, og den bruker sin variabelfarge. I LCS og stavkapping er valgt celle grønn. Tekst i tabellcellene har variabelfargen: `c` oliven, `K` indigo, `r` grønn og `s` ravgul.
- *Formler:* navnene i banneren og den gule boksen farges etter samme palett, også i formler som `max(x, y)`.
- *Kontroll:* tekstkontroll av alle steg i de åtte simuleringene (ingen rå markup). Pseudokodeklasser er kontrollert i DOM, både i ryggsekken og LCS. Steg 12 i ryggsekken og steg 46 i LCS er kontrollert med skjermbilde. Stavkapping-tabellen er kontrollert på steg 20.

**Pensumdekning (F1–F9 og Z1–Z10), kontrollert mot pensumheftet 2026 og lysarkene (runde 3):**

| Mål | Dekket i | Merknad |
|---|---|---|
| F1 Delinstansgraf | Tema 1 | Begreper, grunntilfelle og sykelfrihet |
| F2 DP som designmetode | Tema 1 (gjenkjenn problemet) og tema 2 (fremgangsmåten i fem trinn) | |
| F3 Memoisering (top-down) | Tema 2 (memo-simulering, DYNAMIC-PROGRAMMING) og algoritmebanken | |
| F4 Iterasjon (bottom-up) | Tema 2, 3 (simulering), 4 og 5 | |
| F5 Rekonstruksjon fra lagrede valg | Tema 3 (PRINT-CUT-ROD-SOLUTION, CLRS 14.1), tema 4 (PRINT-LCS), tema 5 (tilbakesporing) | Stavkapping: s-tabellen er CLRS 14.1, ikke på lysarkene. Merket. |
| F6 Optimal delstruktur | Tema 1 (begrep og snubletråd, lysark 30–31) | |
| F7 Overlappende delinstanser | Tema 1 (begrep), tema 2 (rekursjonstre og memo) | |
| F8 Stavkapping og LCS | Tema 3, 4 og algoritmebanken | |
| F9 0-1 ryggsekk | Tema 5 (KNAPSACK, KNAPSACK′, tilbakesporing) | Appendiks E: NP-hardhet er merket som forelesning 13 |
| Z1–Z2 problem og tilleggskrav | Tema 3, 4 og 5 (Input og Output) | |
| Z3 trinn for trinn | Alle simuleringer | |
| Z4 korrekthet | Tema 3, 4 og 5 (Korrekthet-avsnitt) | |
| Z5 styrker og svakheter | Tema 2 (memo og bottom-up), tema 8 (huskeregler) | |
| Z6 kjøretid under ulike omstendigheter | Kjøretidsutledning i tema 3, 4 og 5, og i algoritmebanken | |
| Z7–Z8 datastrukturer | Ikke relevant. DP bruker tabeller, og de er beskrevet i tema 2–5 | |
| Z9–Z10 problem, input og output | Tema 3, 4 og 5 | |

**Ikke gjort i denne runden (venter til samlet sluttkontroll etter forelesning 14):** kontroll av hvert steg på mobil og iPad, og eksamens- og øvingskort (jf. instruksen).

**Sluttkontroll før godkjenning (runde 2, 2026-11-28):**
- *Pseudokode mot lysarkene (bilde og tekst):* CUT-ROD (p. 49), BOTTOM-UP-CUT-ROD (p. 80), FUNC′ (p. 118), DYNAMIC-PROGRAMMING (p. 120, med prim på linje 5), LCS-LENGTH (p. 196–208), PRINT-LCS (p. 216 og 221), Knapsack (p. 236–238) og KNAPSACK′ (p. 249–256) er kontrollert linje for linje. Rettet: LCS-LENGTH linje 1 er nå `new: b[1 : m, 1 : n], c[0 : m, 0 : n]`, som på lysarkene. Ikke med: BOTTOM-UP (generell, p. 128–134), som ikke simuleres og er ikke vist. Utelatt: DYNAMIC-PROGRAMMING′ (p. 122), fordi den gjentar FUNC′.
- *CLRS 14.1 og tilbakesporing:* PRINT-CUT-ROD-SOLUTION er CLRS 14.1 og står merket. Tilbakesporingen i ryggsekken har ingen pensumpseudokode. Den vises med KNAPSACK′-koden uten aktiv linje, og forklaringen står i den gule boksen.
- *Nettundersøkelse av 0/1-knapsack:* Ravensmove Knapsack DP Visualizer (`ravensmove.com/tools/knapsack-dp-visualizer`) og W3Schools DSA-knapsack (`w3schools.com/dsa/dsa_ref_knapsack.php`) er åpnet. Felles med vår løsning: gjenstander som rader, kapasitet som kolonner, og den valgte cellen markert. Ravensmove har i tillegg en liste over valgte gjenstander og en legende. Vurdering: strukturen beholdes, fordi den allerede viser gjenstander med vekt og verdi i radetiketten, både valg av ta med og la være med tall, og tilbakesporingen med sekken. En legende er ikke brukt, jf. regel 16.
- *Farger:* variabelnavn i den gule boksen har samme farge som variabelpanelet og tabellen (`colorSteps`). Rekursjonstreet, tabellene og LCS-pilene er uendret.
- *Formler først:* i banneren står den generelle formelen først, og tallene i forklaringen etterpå (BOTTOM-UP-CUT-ROD, LCS, ryggsekk, rekursjonstreet).
- *Pseudokodefarger:* løst i runde 3, se under. Den globale paletten `PSEUDO_COL` er uendret.
- *Kontroll i nettleseren:* alle steg i de åtte simuleringene er lest med tekstkontroll (ingen rå markup, `undefined`, `NaN` eller `null`). Et utvalg steg er kontrollert med skjermbilde etter endringene (LCS steg 14, ryggsekk steg 12 og tilbakesporing steg 6). Ikke alle steg er tatt som skjermbilde etter fargeendringen.
- *Desktop 1280 × 900:* alle åtte simuleringene: seksjonen er 790 px, knappene slutter på 836 px, og det er ingen intern scrolling.
- *iPad 768 px:* ingen sideoverløp på temasidene 1–8. Ryggsekken er kontrollert med skjermbilde (tabell, gul boks, knapper og pseudokode synlige).
- *Mobil 375 px:* ingen sideoverløp på temasidene 1–8. Ryggsekktabellen er kontrollert med skjermbilde. Tabellene skaleres ned til bredden. Rekursjons- og memo-treet ligger i rulleboks.
- *Temasidene:* tema 1 (fjernet gjentakelse om «Andre DP-problemer»), tema 4 (lagt til Input og Output), tema 6 (ny ingress og klarere tekst), tema 8 (fjernet gjentakelse om ryggsekk). Lysarkets eksempel for snubletråden er merket med lysark 30–31.
- *Runtime:* summen i stavkapping (BOTTOM-UP-CUT-ROD) manglet et ledd. Den er rettet til n + n + n(n+1)/2 + n(n+1)/2 + n = Θ(n²).
- *Algoritmebanken:* innholdet i de seks DP-oppføringene er lest i kode: kjøretider (Θ(2ⁿ), Θ(n²), O(n), Θ(mn), O(m + n), Θ(nW)), korrekthet og egenskaper stemmer. Hver oppføring har én simulering og én pseudokode.

**Åpne punkter før godkjenning:**
1. Tema 6 bygger på eksamensoppgaver. Rekurrensene er ikke kontrollert mot løsningsforslag, fordi eksamensoppgavene ikke er gjennomgått ennå (jf. instruksen).
3. Rekursjonstreet og memo-treet på telefon ligger i rulleboks, ikke skalert, for å beholde tekststørrelsen.
4. Øving 6 og eksamenskortene er ikke gjennomgått.

Denne runden erstatter den eldre statusen for forelesning 6 under («Status: forelesning 6 (dynamisk programmering)»). Den eldre er historikk.

**Kilder lest:** pensumheftet 2026 (F1–F9, Z1–Z10, kap. 14.1 og 14.3–14.4, appendiks E). Lysarkene `forelesn06_kort` (270 PDF-sider): pseudokodesidene er bildekontrollert (CUT-ROD PDF s. 49, BOTTOM-UP-CUT-ROD s. 79, LCS-LENGTH s. 208, PRINT-LCS s. 216). Øvrige pseudokodesider er kontrollert som tekstuttrekk. Øvingen og eksamenskortene er ikke gjennomgått (jf. instruksen).

**Nettundersøkelse (2026-11-28), åpnet og studert i nettleseren:**
- *Virtual Labs, Rod Cutting Problem Visualizer* (`daa-dei.vlabs.ac.in/exp/dp-rod-cutting/procedure.html`): bottom-up-tabellen `revenue[0…n]`, `cuts[]` for første kutt, og tilbakesporing fra `n`. Tatt med: tabellen fylles fra venstre, og s-valgene brukes til å hente ut kuttene.
- *linnps Algorithm Playground, Dynamic Programming* (`linnps.github.io/algorithm-playground/08-dp/`): LCS med tabell, der sekvensene står langs kantene og den tomme prefiksen er `ε`. Kjørt for LCS. Tilbakesporing i rød farge fra nederst til høyre. Tatt med: tilbakesporingen starter nederst til høyre, og tegnene i løsningen er markert.
- Søk etter VisuAlgo ga ingen egen DP-side. Oakland-siden for LCS ga 404. USFCA Galles DPFib er ikke åpnet.
- Forskjell fra visualiseringene: de bruker ikke en eksplisitt pil-kode (`↖ ↑ ←`) i cellen. Denne løsningen gjør det, fordi pilene er pensum (`b[i, j]`).

**Eksempler (små, konkrete, ikke lysarkenes):**
- Stavkapping: n = 4, p = 1, 5, 8, 9. Beste løsning 2 + 2 = 10. Lysarkenes eksempel med n = 8 er ikke brukt.
- LCS: X = ABCB, Y = BDCAB. LCS = BCB, lengde 3.
- 0-1 ryggsekk: w = 2, 3, 4, 5 og v = 3, 4, 5, 6, W = 5. Beste 1 + 2, verdi 7. Lysarkets eksempel (6 gjenstander, K[6,5] = 16) er ikke brukt, men det er henvist i teksten.

**Pseudokode (identisk med lysarkene, unntak merket):**
- CUT-ROD (lysark 49) og FUNC′ (lysark 344–347): lysarkene.
- BOTTOM-UP-CUT-ROD (lysark 79): lysarkene, 8 linjer.
- LCS-LENGTH, PRINT-LCS, KNAPSACK, KNAPSACK′: lysarkene.
- **PRINT-CUT-ROD-SOLUTION og s-tabellen** er CLRS 14.1. De står ikke på lysarkene, og det er merket i koden og i temaet. Simuleringen viser bottom-up-koden fra lysarkene, og s-raden vises som utvidelse.
- **Tilbakesporing i ryggsekken** står ikke som pseudokode i lysarkene. Simuleringen viser KNAPSACK′-koden uten aktiv linje, og forklaringen står i den gule boksen.

**Simuleringer (alle steg kontrollert i nettleseren, 1280 × 900):**
- Rekursjonstre (`SimRodRecursion`): 26 steg. Gjentatte delproblemer er markert med oransje ramme, og den gule boksen sier at delproblemet er regnet ut før. Kontrollert steg for steg.
- Memoisering (`SimRodMemo`): 20 steg. Oppslag er grønne, og tabellen r[1…4] fylles under treet. Kontrollert steg for steg.
- Bottom-up-tabell (`SimRodBottomUp`): 25 steg. Alle kandidater vises, med buer fra leste celler. s-raden fylles. Kontrollert steg for steg.
- Hent ut oppdelingen (`SimRodPrint`): 8 steg. Staven kuttes i 2 + 2. Kontrollert steg for steg.
- LCS-LENGTH (`SimLCSLength`): 56 steg. Rad, kolonne og celle markeres. Tegnene som sammenlignes markeres. Hver celle viser lesing og valg (↖, ↑ eller ←). Kontrollert steg for steg.
- PRINT-LCS (`SimPrintLCS`): 11 steg. Gir BCB. Tegnene i løsningen markeres grønt.
- 0-1 ryggsekk, KNAPSACK′ (`SimKnapsackFill`): 46 steg. Hver celle viser både «ikke ta med» (x) og «ta med» (y), med tall, og den valgte verdien er grønn. Kontrollert steg for steg. Sluttverdien er 7.
- Tilbakesporing (`SimKnapsackTrace`): 6 steg. Gir gjenstand 1 og 2, vekt 5 av 5, verdi 7. Sekken viser de valgte gjenstandene.

**Metode og fallgruver:**
- Skjermbilder kan være ett steg bak (også etter 1,2 s). Stegnummeret i DOM ble lest samtidig, og der det ikke stemte ble bildet tatt om etter 1 px størrelsesendring eller ny lesing.
- To feil ble funnet og rettet under kontrollen: barn ble lagt inn to ganger i memo-treet (treet ble for bredt), og en rest-verdi i reconstruction-steget viste feil lengde.
- Pseudokodelinjene i simuleringene kommer fra `*_CODE`-arrayene, som også brukes i algoritmebanken.

**Layout og responsivitet:**
- Desktop 1280 × 900: illustrasjon, pseudokode, variabelpanel, knapper og gul boks er synlige i seksjonen. Gul boks står over figuren, som i forelesning 4.
- 768 px: ingen sideoverløp på temasidene 1–8.
- 375 px: ingen sideoverløp på temasidene 1–8. Rod-stavlinja på temasiden 3 er i egen rulleboks. DP-tabellene skaleres ned til bredden (`FitBox`), slik at alle kolonnene er synlige.
- Rekursjonstreet og memo-treet rulles sideveis i egen boks på telefon. De er ikke skalert, for å bevare tekststørrelsen.

**Algoritmebanken:** Oppføringene for stavkapping (rekursiv, memoisering, bottom-up og oppdelingen), LCS-LENGTH, PRINT-LCS og 0-1 ryggsekk bruker de samme simuleringene og pseudokodene som temasidene. Hver pseudokode vises én gang. Alle seks sidene er lastet med én simulering og kjøretidstekst.

**Kontroll:** `npx eslint` for `forelesning-06` og `algoritmebanken`: 0 feil. `npm test`: 100 bestått.

**Åpne punkter (ikke blokkerende for godkjenning, men må settes til sluttkontroll):**
1. Øving 6 (tema 7) og eksamenskortene i forelesning 6 er ikke gjennomgått, jf. instruksen.
2. Tema 1, 2, 6 og 8 har ingen simulering, og er lest i nettleseren, men ikke steg-for-steg. Tema 2 har rekursjonstre og memo-tre, som er kontrollert.
3. Lysarkenes eksempler (stavkapping n = 8, ryggsekk med 6 gjenstander) er ikke brukt i simuleringene.
4. CLRS 14.1 (PRINT-CUT-ROD-SOLUTION) er ikke på lysarkene. Det er merket.
5. Tilbakesporingen i ryggsekken har ingen pensumpseudokode. Det er merket.
6. Rekursjonstreet og memo-treet på telefon er bare rulleboks, ikke skalert.
7. Visualiseringene undersøkt: VisuAlgo ga ingen DP-side, og Oakland ga 404. USFCA DPFib er ikke åpnet.
8. Ikke committet og ikke pushet ennå. Ingen PR.

## Status: forelesning 6 (dynamisk programmering), eldre runde (erstattet)

Kilder: pensumheftet 2026 (F1–F9, Z1–Z10, kap. 14.1 og 14.3–14.4), lysarkene `forelesn06_kort` (270 PDF-sider), øving 6 med
`lf-06` og INGInious-oppgavene, og eksamener 2022 des.–2026 aug. (kortene i forelesningen).

| Mål | Dekket i | Merknad |
|---|---|---|
| F1 Delinstansgraf | Tema 1 | Lysark 8–19: ingen sykler, grunntilfelle |
| F2 Dynamisk programmering som designmetode | Tema 1 og 2 | Fremgangsmåte i fem trinn |
| F3 Memoisering (top-down) | Tema 2: FUNC′, DYNAMIC-PROGRAMMING′ | Lysark 337–351 |
| F4 Iterasjon (bottom-up) | Tema 2: BOTTOM-UP, BOTTOM-UP-CUT-ROD, KNAPSACK′ | Lysark 352–364, 299–306, 636–644 |
| F5 Rekonstruksjon fra lagrede valg | Tema 3 (s-tabell, utvidelse), tema 4 (PRINT-LCS), tema 5 (K[i,j]) | s-tabellen er ikke på lysarkene |
| F6 Optimal delstruktur | Tema 1 og 3 (induksjon), lengste vei som eksempel | Lysark 20–31 |
| F7 Overlappende delinstanser | Tema 1 og 2: rekursjonstre for Cut-Rod(4) | Lysark 328–333 |
| F8 Stavkapping og LCS | Tema 3 og 4, med simuleringer | Lysark 33–69 og 370–436 |
| F9 0-1 ryggsekk | Tema 5, med KNAPSACK og KNAPSACK′ | Appendiks E i pensumheftet er lest i sluttkontrollen. KNAPSACK følger appendiks E linje for linje. KNAPSACK′ følger lysarkene (`new array`), mens pensum skriver `new table` |
| Z1–Z6 for algoritmer | Problem, tilleggskrav, trinnvis utførelse, korrekthet, sammenligning og kjøretid i tema 1–5 | Sammenligningen med brute force er i tema 2 |
| Z7–Z8 for datastrukturer | Ikke relevant: DP har ingen egen datastruktur utover tabellen | Tabellen er beskrevet i tema 2–5 |
| Z9–Z10 for problemer | Input og output er skrevet ut i tema 3 og 5 | |

**Pseudokode kontrollert mot lysarkene (trykte sidetall):**
- CUT-ROD 52–57, BOTTOM-UP-CUT-ROD 299–306, FUNC′ 344–347, DYNAMIC-PROGRAMMING og DYNAMIC-PROGRAMMING′ 348–351, BOTTOM-UP 356–364.
- LCS-LENGTH 420–436, PRINT-LCS 548–556, KNAPSACK 618–625, KNAPSACK′ 636–644.
- Simuleringene `SimRodBottomUp`, `SimLCSLength`, `SimPrintLCS` og `SimKnapsackBU` bruker de samme linjene som pseudokoden.
  Eksemplene er fra lysarkene der de finnes: stavkapping med p = 1, 5, 8, 9, 10, 17, 17, 20, LCS med klapper og takpapp, og ryggsekk med w = 1, 2, 1, 3, 1, 2 og v = 6, 5, 2, 1, 3, 4 (W = 5, K = 16).
- Algoritmebanken bruker de samme arrayene (`BU_CODE`, `LCS_CODE_S`, `KN_CODE_S`) og simuleringene.

**Endringer i denne gjennomgangen:**
- Ny `lec6-slide-sim.tsx` med de fire simuleringene etter lysarkene. Gamle `lec6-kompakte-dp.tsx` er fjernet, og de gamle CLRS-simuleringene er tatt ut av `lec6-dp-simuleringer.tsx`.
- Lysarkets pseudokode er lagt inn for alle algoritmene. Mynt-eksemplet og den ubegrensede ryggsekken er tatt ut, fordi de ikke er pensum.
- Temaene er: 1 Dekomponering, 2 Rekursjon, memoisering og bottom-up, 3 Stavkapping, 4 LCS, 5 0-1 ryggsekk, 6 Andre DP-problemer, 7 Øving 6, 8 Eksamensrepetisjon.
- 14 øvingskort i `OVING_KORT_FOR_F6` (eksamen/lec6-eksamenskort.tsx): oppgave 2, 3, 4, 5, 6, 8, 10, 11, 12, 13, 14, 17, 18 og 19.
- Eksamenskortene er kontrollert mot løsningsforslagene: `e22d-3`, `e23a-15`, `e23a-16`, `e23a-19`, `e24d-20`, `e25d-5`, `e25d-19`, `e25a-12`, `e26a-10`, `e26a-18`, `e22d-19` og `e23d-9`.
  Alle er i samsvar. Fasiten for `e25d-19` gir ingen kjøretid, så kortet markerer kjøretiden som egen analyse.
- `e25a-12` er flyttet fra tema 6 til tema 3, fordi det er stavkapping med maksimin.

**Utelatt med begrunnelse:**
- Øving 6, oppgave 1 (refleksjon). Oppgave 7, 15, 16, 23 (kode som krever innlevering). Oppgave 9, 20, 21, 22, 24 er beskrevet i tekst, men har ikke eget kort. Oppgave 9 og 22 er i lf-06, men ikke kortet her.
- Appendiks E (ryggsekk) er lest i sluttkontrollen. Se sluttkontrollen for resultatet.
- Tidligere eksamenssett er ikke gjennomgått samlet. Det gjøres etter forelesning 14.

**Åpne punkter i forelesning 6:**
- Pensum F9 nevner appendiks E. Den er lest i sluttkontrollen, og KNAPSACK-koden er sjekket mot den. NP-hardhet hører til forelesning 13.
- Verifisert steg for steg i nettleseren: PRINT-LCS (`f6/4`, 14 steg) gir delsekvensen `kapp`, som er maksimal lengde 4 for `klapper` og `takpapp`. SimKnapsackBU (`f6/5`, 50 steg) gir K[6, 5] = 16, og flere celler er kontrollert for hånd.
- Ytelsen for den lange LCS-tabellen på mobil er ikke målt.
- Øving 6, oppgave 9 og 20–22 har ikke eget kort.
- Ingen ytterligere React-advarsler er undersøkt, jf. instruksjonen.
- Lint: 4 advarsler, samme som før. Tester: 100 bestått. Build: bestått.

## Status: forelesning 7, pedagogisk kutt av tekst (2026-11-28)

Julies krav: mest mulig læring med minst mulig tekst, uten å miste pensumdekning. Det permanente kravet står under «Permanent pedagogisk krav: minst mulig tekst».

**Gjort:**
- Hvert tema starter med «Må kunne» og «Hvorfor». Læringsmålene G1–G4 styrer innholdet. Kodene står ikke på temasiden. Dekningen er: tema 1 G1–G2, tema 2 og 3 G3, tema 4 G4, tema 5 G2.
- Bevis (bytteargument, grådighetsegenskap, optimal delstruktur, Huffman-korrekthet), kjøretidsutledninger, Rec-Act-Sel, DP-sammenligningen og eksempelet med tre gjenstander ligger i sammenleggbare bokser. Kjøretidens resultat står synlig.
- Gjentakelser er fjernet: designmetodens tre steg står én gang, og Huffman-kodene står bare i tabellen, ikke også i en punktliste.
- Innhold som ikke står i pensum er fjernet: lysark-henvisninger i brødtekst (de står nå i boksetitlene), «Slik tester du en grådig regel» og henvisningen til øving i tema 5.
- Antenneproblemet (tema 6) er flyttet ut av temasidene etter godkjenningen. Se restpunktene for forelesning 7.
- Intro-teksten i Decode-PFC og Fraksjonell ryggsekk er kortet. Simuleringene er ikke bygget om.
- Kontroll i Chrome på 5180: tema 1–8 laster uten konsollfeil. Lukkede bokser er ikke synlige i tekstuttrekket, og simuleringene vises. ESLint er ren for `forelesning-07`.

**Ikke gjort:**
- Intro-teksten i aktivitetsutvelgelse og Huffman er allerede kort, og den er ikke endret.
- Stegtekstene (gul boks) i simuleringene er ikke kortet. De er del av simuleringen som gjør forklaringsarbeidet, og en konkret vurdering kan gjøres senere.
- Mobil og nettbrett er bare sjekket på mobilbredde (ca. 375) for tema 3. Øvrige sider og bredder er ikke kontrollert på nytt.
- Øving 7 og eksamenskort er ikke gjennomgått, i samsvar med instruksen.

## Status: forelesning 7, etter tilbakemelding (2026-11-28)

Denne runden erstatter «siste runde» under. Den er historikk, og den påsto feilaktig at forelesningen var klar for godkjenning.

**Layout (referanse: Insertion-Sort, forelesning 1).** Felles layout `forelesning-07/lec7-player.tsx` (`F7Player`): venstre kolonne har illustrasjonen øverst, tabell eller formel under, og den gule boksen under det. Høyre kolonne har knapper øverst, hele pseudokoden, variabelpanelet åpent med korte forklaringer for hver variabel, og tellere. Legender er fjernet, fordi regelen om ingen unødvendige legender gjelder. Høyden på figur, tabellområde og gul boks er fast, så ingenting hopper mellom stegene.

**Pseudokode.** Egenoppfunnet pseudokode for fraksjonell ryggsekk er fjernet. Lysarkene har ingen pseudokode for denne varianten, så den forklares i ord og med figur. Decode-PFC er lagt inn som simulering med lysarkets egen pseudokode (lysark 149–157). Eksempelet er lysark 120–121: treet, bitene `1 0 1 0 1 1 1 1 1 0 1`, og utskriften `B A D E`. Duplisert pseudokode i tema 4 er fjernet.

**Faglig gjennomgang mot lysark og pensum.**
- Huffman: treet og alle sammenslåinger er kontrollert mot lysark 225 og 258. Designmetoden er endret til lysark 41. Korrekthetsbeviset er oppsummert etter lysark 269–281 (vekslingsargument og delstruktur). Kostnaden 214 bit er regnet på nytt.
- Aktivitetsutvelgelse: start- og sluttider er kontrollert mot lysark 98 (figuren) og CLRS 15.1. Sorteringsrekkefølgen er kontrollert. Korrekthetsargumentet er presisert.
- Fraksjonell ryggsekk: verdier, vekter og kilopris er kontrollert. Sammenligningen med 0-1 er 68 mot 62. Vekslingsargumentet er lysark 75.
- Rec-Act-Sel: tabellen er kontrollert kall for kall mot lysark 98.
- Pensum G1–G4 og Z1–Z10: se tabellen i forrige runde. Z9–Z10 er inn- og utdata i hvert tema.

**Kontrollert visuelt etter siste layoutendring (skjermbilde per steg, stegnummer kontrollert).**
- Desktop, sidepanel åpent (1280 × 900): Decode-PFC 1–43, Huffman 1–36, aktivitetsutvelgelse 1–20, fraksjonell ryggsekk 1–10.
- Sidepanel lukket (1000 × 900): Huffman steg 33 og 34, Decode-PFC steg 1, aktivitetsutvelgelse steg 1, fraksjonell steg 1. Kun utvalg. Layouten passer på skjermen.

**Ikke gjort i denne runden:**
- Nettbrett (768) er ikke kontrollert på nytt etter layoutendringen.
- Sidepanel lukket er bare sjekket på utvalgte steg, ikke alle.
- Mobil (375) er ikke kontrollert visuelt denne runden.
- Øving 7 og eksamenskort er ikke gjennomgått. Det er utsatt i samsvar med instruksen.
- Kjøretidsutregningene i tema 2, 3 og 4 viser kodelinjer. Det er bevisst, fordi de trengs for analysen. Samme pseudokode vises derfor både i simuleringen og i kjøretidstabellen. Hvis regelen skal følges strengt, må det endres.

**Tekniske restpunkter (konsollfeil, ikke rettet):**
- `Cannot access 'MS_A' before initialization` i `forelesning-03/lec3-sim.tsx` (`msRun`). Trolig en import-syklus mellom delte moduler. Forelesning 3 er godkjent, så den er ikke endret.
- `Cannot access 'CL' before initialization` i `forelesning-08/lec8-tegning.tsx:271`. Samme type syklus. Forelesning 8 er ikke startet.
- Retting krever at importsyklusen brytes i `shared/`, og det er utenfor forelesning 7.

**Åpne punkter før ny godkjenning:**
- Nettbrett og mobil må kontrolleres på nytt etter layoutendringen.
- Sidepanel lukket må kontrolleres på alle steg, ikke bare utvalg.
- Øving 7 og eksamenskort må gjennomgås etter forelesning 14, som instruksen sier.

## Status: forelesning 7, siste runde (2026-11-28, erstattet)

Denne runden erstatter «Status: forelesning 7, runde 2026-11-28» under. Den er historikk.

**Pensumdekning (G1–G4 og Z1–Z10).** Kilde: pensumheftet 2026, forelesning 7 (side 9) og læringsmål Z1–Z10 (side v).

| Mål | Dekket i | Merknad |
|---|---|---|
| G1 Designmetoden grådighet | Tema 1 | Grådig valg, krymp instansen, snubletråd |
| G2 Grådighetsegenskapen | Tema 1 (begrep), tema 2, 3, 4 (korrekthet) | Bytteargument og delstruktur |
| G3 Aktivitetsutvelgelse og kontinuerlig ryggsekk | Tema 2 og 3 | Begge med simulering og kjøretid |
| G4 Huffman og Huffman-koder | Tema 4 | Prefiksfri kode, Decode-PFC, korrekthet, kjøretid |
| Z1 Formell problemdefinisjon | Tema 2, 3, 4 | «Inngang og utgang», «Input/Output» |
| Z2 Tilleggskrav | Tema 2, 3, 4 | Brøkdeler tillatt; sortert etter sluttid; prefiksfri |
| Z3 Oppførsel trinn for trinn | Simuleringene | Aktivitet 20 steg, Huffman 36, fraksjonell 10 |
| Z4 Korrekthetsbevis | Tema 2, 3, 4 | Bytteargument (fraksjonell), bytte og delstruktur (aktivitet), bytte og prefiks (Huffman) |
| Z5 Styrker og svakheter | Tema 2, 5, 8 | 0-1 gir feil svar for grådig regel. Motseksempel i tema 5 |
| Z6 Kjøretider | Tema 2, 3, 4 | Utregning per linje i hvert tema |
| Z7 Operasjoner på datastruktur | Tema 4 | Min-haug (prioritetskø) i Huffman: Extract-Min og Insert er Θ(lg n) |
| Z8 Representasjon i minnet | Tema 4 | Noder med frekvens og pekere til barn. Q er en min-haug |
| Z9 Input | Tema 2, 3, 4 | Input er angitt i hvert tema |
| Z10 Output og egenskaper | Tema 2, 3, 4 | Maks antall aktiviteter, minst total bit, størst verdi |

**Tekst og begreper.** Gjennomgått tema for tema. Nye begreper forklares før de brukes: «instans» (tema 1), «kilopris» (tema 2), «motseksempel» (tema 5), «prefiksfri» (tema 4), «bytteargument» og «forsprang» (tema 1). Endret: tabellen i tema 1 sier nå at grådig krever både grådighetsegenskap og optimal delstruktur. «Forventet kodelengde» er erstattet med total lengde i bit. Løsrevet overskrift i tema 5 er fjernet. Vag tekst i tema 6 er erstattet med eksamenskortet *Antenner i en tunnel* (2026 aug., oppgave 19).

**Nettundersøkelse aktivitetsutvelgelse og fraksjonell ryggsekk.**
- *VLab Greedy Algorithms 2: Fractional Knapsack* (`daa-dei.vlabs.ac.in/exp/greedy-knapsack/simulation.html`): åpnet og studert. Bruker samme data som tema 2 (W = 50, vekter 10/20/30, verdier 60/100/120). Kapasitet vises som en stolpe med gjenstander som segmenter, og en tabell viser tatt andel og verdi. Tatt med: stolpen med tatt og ledig plass, og tabellen med tatt andel.
- *ozidan13 Greedy Algorithms* (`ozidan13.github.io/algorithms/Week4/greedy_algorithms.html`): åpnet og studert. Aktivitetsutvelgelse vises som horisontale intervaller på en felles tidslinje med ✓ og ✗. Tatt med: tidslinjen. Ikke tatt med: rødt ✗. Vi bruker grå stiplet for forkastede aktiviteter.
- *Oakland* (fractional_knapsack.html): 404. Galles har ikke grådige ryggsekk- eller aktivitetsvisualiseringer (se forrige runde).
- *Ozidan knapsack-siden*: ikke åpnet.
- Søk etter aktivitetsutvelgelse med animasjon ga bare tekst (Wikipedia, HKU-notater, UNC-lysark).

**Simuleringer kontrollert visuelt (desktop 1280 × 900, skjermbilde per steg med stegnummer):**
- Aktivitetsutvelgelse: steg 1–20 kontrollert. Steg 12 og 15 er bekreftet med bannertekst.
- Fraksjonell ryggsekk: steg 1–6, 8 og 10 kontrollert etter at steg 2 (`rest = W`) og pseudokoden ble lagt til. Steg 7 og 9 er ikke fanget på skjermbilde etter siste endring.
- Huffman: steg 1–36 kontrollert før fargeendringen. Steg 7 og 36 kontrollert etter fargeendringen og sentreringen. Steg 33 og 35 er kontrollert før fargeendringen, og innholdet i dem er uendret.

**Fargekoding.** Hver variabel har én farge i pseudokode, variabelpanel og gul boks. Lokal palett (`pseudoPal`) og klasser i `forelesning-07/lec7.css`. Den globale paletten er uendret.
- Farger: A teal, k brun, m gul, s[m] blå, f[k] grønn, x lilla, y lime, z skifergrå, Q oransje, n rosa, i blå, rest brun, verdi indigo.
- Figur: tallet på en aktiv node får variabelens farge. Aktiv markering er en amber ring, og ny node z er stiplet skifergrå.
- Rettet: aktivitetsbånd er grått. Forkastede aktiviteter er stiplet grått, ikke rødt. k-streken er brun, som variabelen k. `rest` i fraksjonell ryggsekk brukte rosa (n-fargen) og er nå brun.
- Huffman-tallene x og y brukte ikke variabelfargene før (SVG-stil ble overstyrt av global CSS). Nå bruker de inline stil.

**Layout og sentrering.** Huffman: hver node sentreres over bladene i sitt undertre, og roten 90 ligger midt i figuren. Fraksjonell: pseudokoden er korte linjer, og klippes ikke lenger.

**Mellomsteg.** Huffman viser formel, tabell med produkter og sum 214 bit. Fraksjonell viser 32 + 36 = 68 og forklarer 0-1-svaret 62.

**Responsivitet.** Nettbrett (768 px) er visuelt kontrollert for temasidene 1–6, 8 og oversikten. Tabellene i tema 8 og oversikten scroller sideveis, som akseptert. Simuleringene på nettbrett er lesbare. Mobil (375 px) er bare målt for sideoverløp, som var 0.

**Tekniske restpunkter (konsollfeil):**
- `Cannot access 'MS_A' before initialization` i `forelesning-03/lec3-sim.tsx` (`msRun`). Trolig en import-syklus mellom delte moduler (`felles-simuleringer-clrs` importerer `felles-algoritmefigurer`). Forelesning 3 er godkjent, så den er ikke endret. Feilen vises i Vite HMR-loggen, og den er ikke reprodusert ved ren oppstart.
- `Cannot access 'CL' before initialization` i `forelesning-08/lec8-tegning.tsx:271`. Samme type import-syklus. Forelesning 8 er ikke startet, så den er ikke endret.
- Retting krever at importsyklusen brytes i `shared/`. Det er utenfor forelesning 7 og gjøres etter Julies vurdering.

**Åpne punkter før godkjenning:**
- Fraksjonell ryggsekk: steg 7 og 9 er ikke kontrollert på skjermbilde etter siste endring. Det bør gjøres før godkjenning.
- Øving 7 og eksamenskort: ikke gjennomgått (utsatt etter forelesning 14 i samsvar med instruksen).
- Eksamensrepetisjonen: tabellen med kjøretider scroller sideveis på nettbrett.

## Status: forelesning 7, runde 2026-11-28 (erstattet)

Denne runden er erstattet av «siste runde» over. Den er historikk.

**Kilder:** pensumheftet 2026 (G1–G4, Z1–Z10, kap. 15 innledning og 15.1–15.3), lysarkene `forelesn07_kort` (aktivitetsfiguren s. 98, Rec-Act-Sel 90–99, Greedy-Activity-Selector 138–145, Decode-PFC 149–157, Huffman 214–225), CLRS 15.1 og 15.3 for eksempeldata.

**Pseudokode kontrollert mot bilde av lysarkene:**
- GREEDY-ACTIVITY-SELECTOR (PDF 107, trykt 145): linje 4 er `s[m] ≥ f[k]` på bildet. Tekstuttrekket gir `>`, og det er ikke brukt. `ACT_CODE` stemmer linje for linje.
- HUFFMAN (PDF 133–134, trykt 224–225): linje 1–10 stemmer. `HUFF_CODE` og tema 4 er like.
- DECODE-PFC (PDF 112–119, trykt 150–157): linje 1–8 stemmer. Nå også i algoritmebanken.
- Rec-Act-Sel (PDF 98, trykt 98): linje 1–7 stemmer med `PseudoBlock` i tema 3.

**Nettundersøkelse (før simuleringene ble endret):**
- Åpnet og studert i nettleseren: *190n Huffman Visualization* (`190n.github.io/huffman-visualization`). Rot øverst, frekvens inni nodene, tegn i bladene, og en skyveknapp for stegvis bygging. Tatt med: rot øverst, stegvis bygging og frekvens i nodene. Ikke tatt med: løvnodene som små rektangler. Lysarkets sirkler ble valgt.
- Åpnet, men ingen nyttig visualisering: *USFCA Galles* (`Algorithms.html`). Huffman finnes bare i Java-versjonen. Ingen grådig aktivitetsutvelgelse eller fraksjonell ryggsekk.
- Forsøkt, men ikke tilgjengelig: Oakland (Huffman tree builder og algoritmevisualiseringene, begge 404). *ozidan greedy* viste bare startside.
- Ikke åpnet: VisuAlgo (søk ga ingen grådige visualiseringer), *Algorithm Visualizer*.
- Valgt visuell referanse: lysark 98 (aktiviteter som bokser på en felles tidslinje), og lysark 225 og 133 (sirkelnoder med frekvens og tegn under). Det samsvarer med Merge-Sort-referansen (trinnvis figur) og med det studenten skal tegne på eksamen.

**Endringer i denne runden:**
- **Huffman (`lec7-slide-sim.tsx`), bygd om:** treet tegnes nedenfra, med sirkelnoder og frekvens i nodene. Tegn står under bladene. Bladene står på faste plasser, og plasseringen endres ikke mellom stegene. Nye noder er stiplet grønne, `x` og `y` er amber, og køen står under treet. Kanter merkes 0 (venstre) og 1 (høyre). Simuleringen har 36 steg: formel før tall (`Bit totalt = Σ (frekvens · kodelengde)`), tre kodeveier (F, C og A), tabell over alle koder, og kostnaden regnet i to steg (produkter per tegn, deretter summen 214 bit).
- **Aktivitetsutvelgelse:** når en aktivitet hoppes over, vises overlappområdet som et grått bånd. Den røde ✗-markeringen er borte, fordi forkastede aktiviteter er en gyldig operasjon, ikke en feil.
- **Fraksjonell ryggsekk:** sluttbanneren var uklar. Den viser nå «gjenstand 1 hel og 12/15 av gjenstand 3, verdi 32 + 36 = 68», og forklarer hvorfor 0-1 gir 62.
- **Tema 5:** løsrevet overskrift om «sorter etter frist» er fjernet. Øving 7 oppgave 9 er nå et eksempel i teksten.
- **Tema 6:** den vage teksten er erstattet med en konkret forklaring. Grådig test brukes inne i binærsøk, og eksempelet er «antenner i en tunnel» (eksamen 2026 aug., oppgave 19). Kjøretiden er Θ(n lg m) med n punkter. Eksamenskortet er uendret.
- **Algoritmebanken:** Decode-PFC er lagt inn (lysark 149–157). Huffman bruker den nye simuleringen.
- **Tabeller:** alle seks tabellene i forelesning 7 er pakket i `overflowX: auto`. Tema 1 ga 447 px på 375 px.

**Verifisering:**
- Desktop (1280 × 900), én kontroll per steg: Huffman steg 1–36 (alle kontrollert med skjermbilde, og stegnummeret stemmer), Fraksjonell ryggsekk steg 1–9. Aktivitetsutvelgelse steg 1–20 kontrollert visuelt. Steg 12 og 15: figur og variabler er kontrollert, men bannerteksten er ikke fanget i skjermbildet.
- Nettbrett (768) og mobil (375): sideoverløp målt til 0 for alle temasider 1–8, oversikten, og algoritmebanksidene Huffman og Decode-PFC på 375 px. Visuell kontroll på nettbrett: temaside 3 og 8. Temaside 1, 2, 4–7 og oversikten er bare målt for sideoverløp.
- Lint: 0 feil på `forelesning-07/` og `algoritmebank/`. Tester: 100 bestått.
- Konsoll: meldinger om `Cannot access 'MS_A'` (lec3-sim) og `Cannot access 'CL'` (lec8-tegning) finnes i Vite-loggen. Filene er ikke endret i denne runden. Siden rendrer riktig. Ikke undersøkt videre.

**Åpne punkter i forelesning 7:**
- Aktivitetsutvelgelse: steg 12 og 15 er ikke kontrollert med bannerteksten synlig. Det bør ses på før godkjenning.
- Fraksjonell ryggsekk: sluttbanneren er kontrollert, men ikke fullt visuelt med stegnummeret synlig. Det var en scroll-ramme.
- Øving 7 og eksamenskort: ikke gjennomgått linje for linje, og det er utsatt etter forelesning 14 i samsvar med arbeidsinstruksen.
- Kjøretidstabellen i eksamensrepetisjonen (tema 8) skrolles sideveis på 768 px. Akseptert etter dokumentets regel for tabeller.
- Lysarkenes korrekthetsbevis for Huffman (lysark 258–281) er oppsummert i tema 4, ikke gjengitt lysark for lysark.
- Gale–Shapley er utelatt fordi den ikke er i pensum for forelesning 7.

## Status: forelesning 7 (grådige algoritmer), eldre runde (erstattet)

Kilder: pensumheftet 2026 (G1–G4, Z1–Z10, kap. 15 innledning og 15.1–15.3), lysarkene `forelesn07_kort` (158 PDF-sider, alle sider
gjennomgått som bilde og tekst), øving 7 med `lf-07` (løsningsforslag i `Øvinger/`), og eksamenskortene for forelesning 7 (eksamen 2023 des., 2026 aug.).

| Mål | Dekket i | Merknad |
|---|---|---|
| G1 Designmetoden grådighet | Tema 1 | Tre steg, grådig eller DP, snubletråd |
| G2 Grådighetsegenskapen | Tema 1 (begrepet), tema 3 og 4 (bevis) | Bytteargument og forsprang |
| G3 Aktivitetsutvelgelse og kontinuerlig ryggsekk | Tema 2 og 3 | Begge med simulering og kjøretid |
| G4 Huffman og Huffman-koder | Tema 4 | Prefiksfri kode, Decode-PFC, bevis, kjøretid |
| Z1–Z6 for algoritmer | Problem (tema 2–4), forutsetninger, trinnvis utførelse, korrekthet, styrker og svakheter (tema 5), kjøretid | Kjøretiden står i egen tabell i hvert eksempel |
| Z7–Z8 for datastrukturer | Prioritetskø (min-haug) for Huffman i tema 4 | Minimal beskrivelse, ikke egen tema |
| Z9–Z10 for problemer | Input og output i tema 2 (ryggsekk) og tema 3 (aktiviteter) | |

**Pseudokode kontrollert mot lysarkene (trykte sidetall, bekreftet på bilde):**
- Rec-Act-Sel 90–99: `PseudoBlock` i tema 3, med den rekursive versjonen og sporing av kallene. Linjene er 1–7 som på lysark 98.
- GREEDY-ACTIVITY-SELECTOR 138–145 (PDF 100–107): `ACT_CODE` i simuleringen og `PseudoBlock` i tema 3. Linje 4 er `if s[m] ≥ f[k]`. Tidligere versjon hadde `>`. Det kom av at tekstlaget i PDF-en ga `>` der bildet viser `≥`. Feilen er rettet.
- HUFFMAN 214–224 (PDF 123–133): `HUFF_CODE` og `PseudoBlock` i tema 4. Linje 9 er `Insert(Q, z)`, og linje 10 er `return Extract-Min(Q)`. Bekreftet på bilde.
- DECODE-PFC 149–157 (PDF 111–119): `PseudoBlock` i tema 4. Bekreftet på bilde.
- Den kontinuerlige ryggsekken har ingen pseudokode på lysarkene, bare drikke-analogien (lysark 45–75). Pensumheftet har heller ingen pseudokode for den. `FK_CODE` i `lec7-simuleringer.tsx` er derfor en egen formulering, og er merket som det.

**Eksempler:**
- Aktivitetsutvelgelse: elleve aktiviteter. Dataene er lest av bildet av lysark 98: a1 = [1, 4], a2 = [3, 5], a3 = [0, 6], a4 = [5, 7], a5 = [3, 9], a6 = [5, 9], a7 = [6, 10], a8 = [8, 11], a9 = [8, 12], a10 = [2, 14], a11 = [12, 16]. Det er CLRS 15.1-eksemplet. Simuleringen gir {a1, a4, a8, a11}, og det samme gjør den rekursive sporingen.
- Huffman: frekvensene A = 5, B = 9, C = 12, D = 13, E = 16, F = 35 fra lysark 225. Treet på lysark 258 gir kodene F = 0, C = 100, D = 101, A = 1100, B = 1101, E = 111. Totalt 214 bit. Simuleringen gir samme tre.
- Ryggsekk: w = 10, 20, 30 og v = 60, 100, 120, W = 50 (eget eksempel). Fraksjonell gir 240, 0-1 gir 220.

**Endringer i denne gjennomgangen:**
- Ny `lec7-slide-sim.tsx` med `SimActivitySelector` (Greedy-Activity-Selector) og `SimHuffman` etter lysarkenes pseudokode.
- `lec7-simuleringer.tsx` inneholder nå bare den fraksjonelle ryggsekken. De gamle simuleringene med egne datasett er tatt ut, og mynteksemplene som ikke er pensum er også tatt ut.
- `lec7.tsx` er skrevet om til åtte temaer: 1 Grådighet, 2 Eksempel: ryggsekk, 3 Eksempel: aktivitetsutvelgelse, 4 Eksempel: Huffman, 5 Når grådighet feiler, 6 Flere grådige problemer, 7 Øving 7, 8 Eksamensrepetisjon.
- Eksamenskortene i `eksamen/lec7-kort.tsx` har fått nye temanumre: o7-2 (1), e26a-9 (2), o7-9 (5), e23d-4, o7-13 og o7-14 (4). Ingen kortinnhold er endret.
- Algoritmebanken bruker `ACT_CODE`, `HUFF_CODE`, `SimActivitySelector` og `SimHuffman`. Oppføringen om grådige mynter er tatt ut.
- En feil i `lec7.tsx` ble funnet i nettleseren: `\text{freq}` sto i ren JSX-tekst og måtte ligge i `rt()`.

**Utelatt med begrunnelse:**
- Gale–Shapley (oversikten på lysark 4 og den tilhørende delen). Ikke i pensum for forelesning 7.
- Mynt-eksempelet og den ubegrensede ryggsekken fra gammel versjon. Ikke pensum.
- Appendiks E (NP-hardhet, ryggsekk) er ikke utelatt. Den er pensum for forelesning 6 og 13, og er lest i sluttkontrollen.

**Øving 7** (22 oppgaver, løsningsforslag `lf-07`):

| Oppgave | Status | Begrunnelse |
|---|---|---|
| 1 | Utelatt | Refleksjon. Teller ikke mot godkjenning |
| 2 | Med: `o7-2` | Optimal delstruktur og grådighetsegenskapen |
| 3 | Dekket i tema 1 | Samme begrep som oppgave 2. Ikke eget kort |
| 4 | Med: `o7-4` | Hvilke problemer som kan løses grådig |
| 5 | Med: `o7-5` | Første valg i Recursive-Activity-Selector |
| 6 | Dekket i tema 3 | Samme metode som oppgave 5. Ikke eget kort |
| 7, 8 | Utelatt | Verdivariant av aktivitetsutvelgelse. Utenfor G3. Moteksempelprinsippet er i tema 5 |
| 9 | Med: `o7-9` | Vasking av hotellrom. Moteksempel for grådig regel |
| 10 | Utelatt | Samme som oppgave 9 (løsningen henviser dit) |
| 11, 12 | Utelatt | Python-kode for koding og dekoding. Ideen er i Decode-PFC, tema 4 |
| 13, 14 | Med: `o7-13`, `o7-14` | Huffman-koder og bitlengde |
| 15 | Dekket i tema 4 | Huffman er optimal og prefiksfri (teorem 15.4). Ikke eget kort |
| 16 | Utelatt | Python-kode for beslutningstrær. Ekvivalent med Huffman-treet i tema 4 |
| 17, 18 | Utelatt | Myntveksling (CLRS 15-1). Ikke pensum for F7 |
| 19 | Utelatt | Reverse-delete for minimale spenntrær. Forelesning 9 |
| 20, 21 | Utelatt | Brønnbygging (CLRS 15.2-5). Ikke pensum for F7 |
| 22 | Ikke oppgave | Henvisning til ekstraoppgaver |

**Verifisering:**
- Nettleser: `#/fag/tdt4120/forelesninger/f7/3` gir 20 steg, og resultatet er {a1, a4, a8, a11}. `#/fag/tdt4120/forelesninger/f7/4` gir 28 steg, og treet stemmer med lysark 225–258.
- Alle åtte temaene rendrer.
- Build: bestått. Lint av F7-filene: ingen feil eller advarsler. Tester: 100 bestått.
- Ikke gjort: punktvis Z-kontroll mot pensumheftet i denne økten, og ytelse på mobil.

**Åpne punkter i forelesning 7:**
- Kjøretidsforutsetningen er kontrollert i sluttkontrollen mot CLRS 15.1: Greedy-Activity-Selector er Θ(n) når aktivitetene er sortert etter sluttid.
- Lysarkenes korrekthetsbevis for Huffman (lysark 258–281) er oppsummert i tema 4, ikke gjengitt lysark for lysark.
- Øvingsoppgavene 7, 10, 11, 12, 16, 17, 18, 20 og 21 er ikke gjennomgått linje for linje mot kode. De er utelatt med begrunnelse over.

## Status: forelesning 8 (traversering av grafer)

Kilder: pensumheftet 2026 (Innledningen til del VI, H1–H9, Z1–Z10, kap. 20, appendiks F), lysarkene `forelesn08_kort` (244 PDF-sider, alle sider gjennomgått som kontaktark og de viktigste som bilde), øving 8 med `lf-08` (løsningsforslag i `Øvinger/`), og eksamenskortene for forelesning 8 (eksamen 2024 aug., 2025 des., 2026 aug.).

| Mål | Dekket i | Merknad |
|---|---|---|
| H1 Grafimplementasjon | Tema 1 | Nabolister og nabomatrise med Θ-kostnader, tabell over eksempelgrafen |
| H2 BFS og korteste vei uten vekter | Tema 3 | BFS og PRINT-PATH etter lysarkene, simulering |
| H3 DFS, parentesteorem og hvit-sti-teorem | Tema 4 | d- og f-stemplene, parentesteoremet og hvit-sti-teoremet. Lysark 107 kaller dem «selvstudium», men pensum H3 lister dem, så de er med kort |
| H4 Kantklassifisering | Tema 5 | Tabell, og klassifiseringen av eksempelgrafen |
| H5 Topologisk sortering | Tema 6 | TOPOLOGICAL-SORT etter lysark 124–127, simulering med lysark 130 |
| H6 Sterkt sammenhengende komponenter | Tema 7 | STRONGLY-CONN-COMP etter lysark 157–161, simulering med lysark 161 |
| H7 DFS med stakk | Tema 4 | Beskrevet i ord (appendiks F). Lysarkene gir ingen pseudokode for stakkversjonen |
| H8 Traverseringstrær | Tema 2 og 3 | π-pekerne i BFS og DFS |
| H9 Traversering med vilkårlig prioritetskø | Tema 2 | Kjøretid O(E lg V) med binærhaug, etter lysark 1189 |
| Z1–Z6 for algoritmer | Problem, forutsetninger, trinnvis utførelse (simuleringene), korrekthet, styrker og svakheter, kjøretid i egne tabeller | |
| Z7–Z8 for datastrukturer | Nabolister og nabomatrise (tema 1), kø og stakk (tema 2) | |
| Z9–Z10 for problemer | Input og output i tema 1 (graf) og tema 3 (korteste vei) | |

Overordnede læringsmål: X2, X4 og X5 er dekket av temaene om kjøretid, korrekthet og modellering av problemer som grafer (øving 8, oppgave 12–14).

**Pseudokode kontrollert mot lysarkene (PDF-sider, bekreftet på bilde der symbolene er vanskelige):**
- Generell traversering: `TRAVERSE(G, u)` og `TRAVERSE'(G, u)` på PDF 49–72, i tema 2.
- BFS(G, s), linje 1–18: PDF 189–212. Linjene 8 (`Q = ∅`) og 10 (`while Q ≠ ∅`) er bekreftet på bilde. `BFS_CODE` i `lec8-slide-sim.tsx`.
- Print-Path(G, s, v): PDF 215–220, i tema 3. Linje 4 er `print "no path from" s "to" v`.
- DFS(G), linje 1–7: PDF 80–82 og 93. `DFS_CODE`. DFS-Visit(G, u), linje 1–10: PDF 91–92, bekreftet på bilde.
- Topological-Sort(G), linje 1–3: PDF 124–127, `TOPO_CODE`. Linje 2 sier «insert in front of a list», og den flettes inn i DFS.
- Strongly-Conn-Comp(G), linje 1–4: PDF 157–161, bekreftet på bilde. Linje 2 er `create G^T`, og linje 3 er `DFS(G^T) by decreasing u.f`.

**Eksempler:**
- BFS: CLRS-grafen med noder r, s, t, u, v, w, x, y. Avstandene er s = 0, r og w = 1, v, t og x = 2, u og y = 3. Simuleringen gir disse, og 85 steg.
- DFS: CLRS-grafen med noder u, v, w, x, y, z. Tidsstemplene er u[1/8], v[2/7], y[3/6], x[4/5], w[9/12], z[10/11]. Kantklassifiseringen er trekant, bakover, forover og kryss, og den gir 33 steg.
- Topologisk sortering: lysark 130 (9 noder). Tidsstemplene 1/8, 2/5, 3/4, 6/7, 9/10, 11/16, 12/15, 13/14, 17/18 reproduseres. Listen blir sokker, truse, bukse, sko, klokke, skjorte, belte, slips, jakke.
- SCC: lysark 161 (8 noder). Komponentene {1, 2, 5}, {3, 4}, {6, 7} og {8} reproduseres.
- Eksempelgrafen i tema 1 og DFS-simuleringen er den samme.

**Eksamenskort (kontrollert mot løsningsforslagene):**
- `e24a-7` (Snu kantene og kjør BFS fra t): stemmer med løsningsforslaget.
- `e25d-6` (Feltet v.π): stemmer.
- `e25d-10` (SCC når en kant legges til): stemmer. Løsningen sier at antallet kan gå fra n ned til 1.
- `e25d-20` (homomorfi til K3,3): stemmer. Løsningen reduserer til bipartitt-test.
- `e26a-1` (BFS-kjøretid med nabolister): stemmer.
- `e26a-17` (topologisk sortering og hamiltonsti): stemmer. Svaret er nei, fordi en hamiltonsti gir en unik sortering.
- Svaralternativene er laget for kortet, ikke hentet fra eksamen. Det står i kortets `note`.

**Øving 8** (28 oppgaver, løsningsforslag `lf-08`): alle oppgavene er vurdert i tabellen i tema 8. Oppgave 1 (refleksjon) teller ikke. Oppgave 6, 9, 22 og 25 er kodeoppgaver. Oppgave 25 bruker A\* som ligger utenfor pensum. Oppgave 21 (søppeltømming) er en anvendelse av BFS og DFS. Det finnes ikke egne øvingskort for forelesning 8.

**Endringer i denne gjennomgangen:**
- Ny `lec8-slide-sim.tsx` med `SimBFS`, `SimDFS`, `SimTopo` og `SimSCC`. Pseudokoden er lysarkenes. Felles tegnemotor: `Graph`, med fargene fra `NODE_LEG` og `EDGE_LEG`.
- `lec8.tsx` er skrevet om til ni temaer: 1 Grafer og representasjoner, 2 Generell traversering, 3 BFS, 4 DFS, 5 Kantklassifisering, 6 Topologisk sortering, 7 Sterke komponenter, 8 Øving 8, 9 Eksamensrepetisjon.
- Eksamenskortene i `eksamen/lec8-14-eksamenskort.tsx` har fått nye temanumre. Kortene er ikke endret.
- Algoritmebanken bruker de nye simuleringene og pseudokodene for BFS, DFS, Topological-Sort og SCC. De lokale versjonene som ikke var lysarkenes, er tatt ut.
- Slettet: `lec8-topologisk.tsx`, `lec8-dfs-stakk.tsx` og `lec8-grafrepresentasjon.tsx`. De ble ikke lenger brukt, og hadde pseudokode som ikke var lysarkenes.
- `lec8-tegning.tsx` er beholdt, fordi forelesning 12 bruker `GraphBoard` og `cv` derfra. Dens BFS- og DFS-simuleringer brukes ikke lenger i F8.

**Utelatt med begrunnelse:**
- Dualitet, s–t-snitt og matching (PDF 25–45). Motivasjon for forelesning 12, ikke pensum for F8.
- «Klassisk variant» av topologisk sortering (fjern noder uten innkanter, PDF 110–114). Ikke i CLRS 20.4, og ikke i pensum for F8.
- Edmonds–Karp (PDF 238). Forelesning 12.

**Verifisering:**
- Nettleser: alle ni temaene rendrer. BFS, DFS, topologisk sortering og SCC kjørt steg for steg, med resultatene over.
- Build: bestått. Lint av F8-filene: ingen feil eller advarsler. Tester: 100 bestått.
- Ikke gjort: punktvis Z-kontroll mot pensumheftet, responsivitet på 375/768/1280 px, og ytelse på mobil.

**Åpne punkter i forelesning 8:**
- Det finnes ikke egne øvingskort for forelesning 8. Øvingen er bare oversikt i tema 8.
- Svaralternativene på eksamenskortene er laget for kortet, ikke hentet fra eksamen.
- Kantklassifisering og DFS-kjøretid er kontrollert i sluttkontrollen. Forelesningen har de fire kanttypene (tema 5) og Θ(V + E) for DFS.
- `lec8-tegning.tsx` har gamle BFS- og DFS-simuleringer som ikke brukes lenger. De kan ryddes når forelesning 12 er gjennomgått.
- `SimSCC` i `forelesning-12/sim-ekstra.tsx` brukes ikke av F8 lenger.

## Status: forelesning 8, godkjent av Julie (2026-11-28)

Julie har godkjent forelesning 8. Innholdet og simuleringene er ikke endret etter godkjenningen. Restpunktene under er ikke gjort, og de er dokumentert her, slik at de kan følges opp i sluttkontrollen.

### Restpunkter forelesning 8

**Visuelle kontroller som ikke er fullført etter siste endring:**
1. **iPad med sidepanel åpent og lukket** er ikke kontrollert. Det er bare gjort nettbrett (768 px) uten sidepanelvurdering, og en skjermbildekontroll av SCC på nettbrett.
2. **Mobil (375 px):** bare sideoverløp er kontrollert. Simuleringene er ikke vurdert visuelt på mobil.
3. **Steg etter siste mindre tekstendring:** etter forrige visuelle runde ble teksten i temasider og i PRINT-PATH-avsnittet endret. Det er ikke tatt nytt skjermbilde av disse.

**Kjente visuelle avvik som ikke er rettet:**
4. **H9, siste steg:** sammendragsteksten i den gule boksen er lenger enn boksen. Teksten er ikke kortet. Forrige runde påsto at den var kortet, men det var ikke gjort. Simuleringen er ikke endret etter godkjenningen, så dette er et restpunkt.
5. **BFS, steg med `sokker → sko`:** i topologisk sortering går pilspissen for `sokker → sko` nær etiketten på `sko`. Dette er ikke flyttet.

**Ikke gjort som ble foreslått:**
6. **VisuAlgo SCC** kunne ikke studeres, fordi SCC-menyen klappet sammen. Lysark 161 og CLRS er brukt. Et annet anerkjent undervisningsmateriale er ikke studert for SCC.
7. **Pseudokode for DFS-Visit på lysark** er kontrollert på lysark 354 (DFS(G)), men den er ikke vist visuelt side for side for DFS-Visit. Den er lest på tekstuttrekk og på bilde av DFS(G)-siden.

**Utenfor forelesning 8, men berørt:**
8. **Konsollfeil `MS_A` i forelesning 3:** en importsyklus i en godkjent forelesning. Ikke endret.
9. **Konsollfeil `CL` i gamle HMR-logger:** rettet i forelesning 8 ved å flytte `CL` til `felles-farger.ts`. Det er ikke sjekket om andre forelesninger bruker `CL` fra `felles-algoritmefigurer` med samme syklus.

**Ikke gjennomgått (bevisst utsatt):**
10. **Øving 8** og **eksamenskort** for forelesning 8 er ikke gjennomgått. Julie har bedt om at de ventes.
11. **Algoritmebanken** er oppdatert for BFS, DFS, topologisk sortering, SCC og PRINT-PATH. Resten av algoritmebanken er ikke gjennomgått på nytt.

## Status: forelesning 8, runde 4 (2026-11-28, klar for godkjenning)

**Forelesning 8 er faglig kvalitetssikret og klar for Julies godkjenning.** Godkjenningen erstatter ikke denne kontrollen.

**Pensumdekning (H = pensumheftet side 10, Z = side v):**

| Mål | Dekket i | Kontroll |
|---|---|---|
| H1 Grafimplementasjon | Tema 1 | Nabolister, nabomatrise og Θ-kostnader. Samme graf i tre former, med samme kant markert. |
| H2 BFS og korteste vei uten vekter, inkl. Print-Path | Tema 3 og algoritmebanken | BFS 48 steg på CLRS figur 20.3. Print-Path: pseudokode linje 1–6 kontrollert mot lysark 913–915. Egen forklaring i tema 3. Simulering i forelesning 10. |
| H3 DFS, parentesteoremet, hvit-sti-teoremet | Tema 4 | DFS 26 steg på CLRS figur 20.4. Parentesteoremet og hvit-sti-teoremet er i fordypning med bevis. |
| H4 Kantklassifisering | Tema 5 | Alle fire kanttyper vises i DFS-simuleringen. Tabell over kanttypene med eksempel. |
| H5 Topologisk sortering | Tema 6 | 36 steg på lysark 130. Listen bygges fra fronten. Korrekthetsargument i fordypning. |
| H6 Sterkt sammenhengende komponenter | Tema 7 | 73 steg på lysark 161, i fem faser. Korrekthetsargument i fordypning. |
| H7 DFS med stakk | Tema 4 | Beskrevet i teksten. Lysarkene har ingen egen pseudokode, og det er merket i teksten. |
| H8 Traverseringstrær | Tema 2 og 3 | π-pekere i BFS og DFS. DFS-skog i DFS-simuleringen. |
| H9 Traversering med vilkårlig prioritetskø (merket «!») | Tema 2 | Egen simulering `SimH9`, 21 steg, på BFS-grafen. Appendiks F er kilde. Ingen pseudokode av egen laging. |
| Z1–Z6 for algoritmer | Problem, forutsetninger, trinnvis utførelse, korrekthet, styrker og svakheter, kjøretid | Alle fire algoritmer har input, output, korrekthet og kjøretid i algoritmebanken. |
| Z4 Korrekthetsbevis (merket «!») | Fordypning i tema 3, 4, 6 og 7 | BFS: d er korteste avstand (induksjon). DFS: parentes- og hvit-sti-teoremet. Topo: bakoverkant gir sykel. SCC: noden med størst f ligger i en kildekomponent. |
| Z7–Z8 for datastrukturer | Nabolister, nabomatrise (tema 1), kø og stakk (tema 2) | Minnerepresentasjon i tema 1. |
| Z9–Z10 for problemer | Input og output i tema 1 (graf), tema 3 (korteste vei), tema 6 (topologisk sortering) | Input og output står i algoritmebanken. |

**Kilder:**
- Pensumheftet 2026 (lokalt): forelesning 8, appendiks F (side 36), læringsmål H1–H9 og Z1–Z10.
- Lysarkene `forelesn08_kort.pdf` (lokalt): BFS PDF 189–212, DFS PDF 80–93, topo PDF 124–127, SCC PDF 158–161, Print-Path PDF 215–220. Alle pseudokoder kontrollert linje for linje.
- CLRS 4. utg. (lokalt): kapittel 20 på PDF 577–606. Figur 20.3 (BFS) og 20.4 (DFS) er bruk som eksempelgrafer. Kapittelets pseudokode er identisk med `BFS_CODE` og `DFS_CODE`.
- Emnesiden `algdat.idi.ntnu.no`: åpnet.
- Visualiseringer studert: VisuAlgo (graphds, dfsbfs: DFS, BFS, topologisk sortering), USFCA Galles (BFS, DFS). VisuAlgo SCC var ikke tilgjengelig i denne runden (menyen klappet sammen to ganger). Lysark 161 og CLRS er brukt for SCC i stedet.

**Visuell kontroll som er gjort (Chrome, 1429 × 796):**
- BFS: alle 48 steg lest av i nettleseren og sett på skjermbilde.
- DFS: alle 26 steg lest av og sett.
- Topologisk sortering: alle 36 steg lest av og sett.
- SCC: alle 73 steg lest av og sett. Fase 1 viser første DFS sine d og f, med etiketter `d=` og `f=`. Fase 3 viser G^T med kantlisten. Fase 4 viser andre DFS sine d og f. Fase 5 viser komponentene med rammer.
- H9: alle 21 steg lest av i nettleseren. Sluttilstanden viser rekkefølge 1–9.
- Nettbrett (768 px): ingen sideoverløp på alle sider, og SCC-simuleringen ble sett på skjermbilde.
- Mobil (375 px): ingen sideoverløp på alle sider.

**Funn og rettelser i denne runden:**
- BFS-grafen var 3. utgave, ikke 4. utgave. Den er byttet til CLRS figur 20.3.
- DFS-grafen er stilt opp som CLRS figur 20.4.
- SCC blandet første og andre DFS sine tider i visningen. Nå er de adskilt, med etiketter som sier hvilken DFS de tilhører.
- d og f står til høyre for hver node, og etikettene er flyttet opp over horisontale kanter.
- Topo-tabellen er fjernet, fordi den klippet navn og dupliserte d og f.
- H9-runtime: en setning var feil («høyst én innsetting per kant»). Nå står at hver node settes inn og tas ut én gang, og at hver kant gir høyst én prioritetsoppdatering.
- PRINT-PATH: lagt inn en setning i tema 3 som forklarer hvorfor stien skrives i riktig rekkefølge.

**Restpunkter (ingen blokkerer godkjenning):**
1. **VisuAlgo SCC** kunne ikke studeres. Lysark 161 og CLRS er brukt. Det er et gjenstående punkt for kvalitetsdokumentet, men ikke for faglig innhold.
2. **Eksempelgrafer:** BFS og DFS bruker CLRS 4. utgave, ikke lysarkene. Det er tillatt etter instruksen, og det er merket i kilder over.
3. **Øving 8 og eksamenskort** er ikke gjennomgått. Det er bedt om å vente.
4. **Algoritmebanken:** BFS, DFS, topologisk sortering og SCC er oppdatert. Hele algoritmebanken er ikke gjennomgått steg for steg, bare de fire simuleringene som hører til forelesning 8 og PRINT-PATH.

## Status: forelesning 8, runde 3 (2026-11-28, ikke klar for godkjenning)

**Forelesning 8 er ikke godkjent.** Denne runden erstatter de forrige. Åpne punkter står nederst.

**Pensumkilder (lokalt, `3.semester/Algdat`):**
- *Pensumheftet, forelesning 8* (side 10, PDF 19): H1–H9 og Pensum. H9 og Z4 er merket «!» («kanskje viktigere enn man skulle tro»).
- *Appendiks F* (pensumheftet side 36, PDF 45): BFS og DFS-Visit er samme prosedyre med FIFO- eller LIFO-kø. Q kan være en vilkårlig prioritetskø. Dette er grunnlaget for H9.
- *Lysarkene* (`forelesn08_kort.pdf`): BFS (PDF 189–212), DFS(G) og DFS-Visit (PDF 80–93), Topological-Sort (PDF 124–127) og Strongly-Conn-Comp (PDF 158–161) er kontrollert linje for linje. Print-Path (PDF 215–220) er kontrollert på tekst.
- *CLRS 4. utg.*: kapittel 20 er på PDF-side 577–606. Figur 20.3 (BFS) og figur 20.4 (DFS) er lest på bilde. **BFS-grafen var feil i forrige runde. Det var 3. utgave, og den er byttet til CLRS 4. utgave figur 20.3.** DFS-grafen var riktig, og den er stilt opp som i figur 20.4. CLRS-pseudokoden for BFS og DFS-Visit er identisk med `BFS_CODE` og `DFS_CODE`.
- *Emnesiden* (`algdat.idi.ntnu.no`): åpnet.

**Eksempelgrafer (kontrollert mot CLRS 4. utg.):**
- BFS: figur 20.3, 9 noder (r, s, t, u, v, w, x, y, z), ikke-rettet. Avstander fra s: r, u, v = 1; w, t, y = 2; x, z = 3.
- DFS: figur 20.4, 6 noder (u, v, w, x, y, z), rettet. Tidsstempler `u 1/8, v 2/7, w 9/12, x 4/5, y 3/6, z 10/11`. Kanttyper: trekanter `u→v, v→y, y→x, w→z`, bakoverkanter `x→v, z→z`, forover-kant `u→x`, kryss-kant `w→y`.
- SCC: lysark 161 (8 noder). Kantene er kontrollert mot lysarket, og de 13 kantene stemmer. Lysarket har ingen tidsstempler, så de er kontrollert ved å kjøre DFS.
- Topologisk sortering: lysark 130 (9 noder). Kantene stemmer, og tidsstemplene `1/8, 2/5, 3/4, 6/7, 9/10, 11/16, 12/15, 13/14, 17/18` er reprodusert.

**H9 (prioritetskø):** lagt inn som egen simulering (`SimH9`) i tema 2. Ingen pseudokode av egen laging: H9 er definert i appendiks F. Simuleringen viser at rekkefølgen bestemmes av prioritet, og at alle noder som kan nås blir besøkt. Prioritetene er valgt for eksemplet. Kompleksiteten O(E lg V) står i fordypningen.

**Simuleringer (steg):** BFS 48 (ikke 40: init er delt i to steg for å vise hvite noder og s), DFS 26, topologisk sortering 36, SCC 73. Hele steg 1–48 for BFS er lest av i Chrome etter byttet til CLRS-grafen: avstander, forgjengere, kø og aktiv kant stemmer med figur 20.3. Steg 1–26 for DFS og 1–36 for topo er lest av. SCC er lest av i fase 1, fase 3 og sluttilstand, og den er rettet (se under).

**Endringer i denne runden:**
- BFS og DFS bruker CLRS 4. utgave figurer. Figurenes plassering er den samme.
- d og f står til høyre for hver node, ikke under den. Kanter i samme kolonne krysser ikke tallene.
- SCC: d og f fra første DFS (G) vises i fase 1–3. d og f fra andre DFS (G^T) vises i fase 4–5 og i listen. Tidligere blandet visningen to sett tall.
- Topologisk sortering: tabellen er fjernet, fordi d og f allerede står ved nodene. Tabellen klippet navn ved høyre kant.
- H9: ny simulering og ny seksjon i tema 2.

**Visuell kontroll (Chrome, 1429 × 796; innebygd nettleser for nettbrett og mobil):**
- BFS steg 1–48: lest av og sett på skjermbilde for steg 1–8, 9–13, 14–18, 19–24, 25–32, 33–40, 41–48.
- DFS steg 1–26: lest av og sett for steg 1–26.
- Topologisk sortering steg 1–36: lest av og sett for steg 1–26 og 27–36.
- SCC steg 1, 23, 35, 73 og endringer etter rettelsen: sett på skjermbilde. Steg 2–22 og 24–34, 36–72 er ikke visuelt kontrollert etter siste endring.
- Nettbrett (768 px) og mobil (375 px): ingen sideoverløp på temasidene og simuleringene.

**Åpne punkter (må gjøres før godkjenning):**
1. **SCC: steg 2–22, 24–34 og 36–72 er ikke visuelt kontrollert** etter rettelsen av d/f-plassering og visningen av to DFS-er.
2. **BFS, DFS og topo: ikke alle skjermbilder er tatt etter den siste rettelsen.**
3. **Kantene og pilspissene:** pilspissene er ikke målt mot nodekanten på desktop. Visuelt virker de riktige.
4. **Z1–Z10 er ikke kontrollert punktvis** mot temasidene. Z4 (korrekthetsbevis) er dekket i fordypning for alle fire algoritmene, men ikke gjennomgått for hver.
5. **VisuAlgo SCC er ikke studert.** Menyen klappet sammen. Galles og CLRS er brukt.
6. **Temasidene og eksamensrepetisjonen** er ikke gjennomgått på nytt etter de nye simuleringene.
7. **iPad (768 px) med sidepanel åpent og lukket** er ikke kontrollert. Mobil er bare sjekket for overløp.
8. **Øving 8 og eksamenskort** er ikke gjennomgått, fordi du ba om at de skulle vente.

## Status: forelesning 8, runde 2 (2026-11-28, ikke klar for godkjenning)

**Forelesning 8 er ikke godkjent og ikke ferdig kvalitetssikret.** Denne runden erstatter de visuelle og pedagogiske delene av runden over. Åpne punkter står nederst.

**Pensumkilder som er lest (lokalt, `3.semester/Algdat`):**
- *Pensumheftet, forelesning 8* (side 10 i heftet, PDF side 19): læringsmål H1–H9, «Pensum: Innledningen til del VI, kap. 20, appendiks F». H9 er merket med «!», og det betyr «kanskje viktigere enn man skulle tro». Z1–Z10 står på side v (heftet): Z4 (korrekthetsbevis) er også merket med «!».
- *Lysarkene* (`forelesn08_kort.pdf`): pseudokoden for BFS (PDF 189–212, full kode på PDF 199 og 212), DFS(G) og DFS-Visit (PDF 93, 80–92), Topological-Sort (PDF 124–127) og Strongly-Conn-Comp (PDF 158–161) er lest på bilde og sammenlignet linje for linje med `*_CODE`. Ingen avvik. Lysark 130 (topologisk sortering) og 161 (SCC) er kontrollert mot eksemplene: kantene og tidsstemplene stemmer.
- *Emnesiden* (`algdat.idi.ntnu.no`): åpnet. Ingen innhold som endrer pensum.
- *Ikke gjort i denne runden:* CLRS 4. utg. er ikke sjekket mot de aktuelle kapitlene. Google Disk er ikke brukt, fordi de samme filene finnes lokalt.

**Etablerte visualiseringer som er studert (åpnet, ikke bare søkeresultater):**
- *VisuAlgo, Graph Traversal (DFS/BFS)*, `visualgo.net/en/dfsbfs`, topologisk sortering (DFS-versjonen): den aktive kanten er tykk og oransje, besøkte noder er cyan, og en gul forklaringsboks viser neste steg og gjeldende liste. Trekanter blir stående oransje etter at de er brukt. Dette er samme prinsipp som i simuleringen.
- *VisuAlgo, SCC*: menyen klappet sammen før jeg kom til SCC-animasjonen. **Ikke studert.** Lysark 161 er brukt i stedet.
- *USFCA Galles, BFS og DFS*: fra forrige runde (køen som rad av bokser, Parent- og Visited-tabeller).
- Konklusjon: noder som sirkler, gul aktiv kant, gul forklaringsboks, og en tabell eller liste som vokser. Det samsvarer med det vi bygger.

**Endringer i denne runden:**
- Ny spiller for forelesning 8 (`lec8-slide-sim.tsx`): navigasjon øverst i høyre kolonne, hele pseudokoden uten intern scrolling, variabelpanelet åpent, figur og tabeller til venstre. Den delte `AlgoPlayer` er ikke endret.
- Nodetilstand er fyll på noden: hvit (ikke oppdaget), grå (oppdaget, ikke ferdig) og svart (ferdig). Navnene har kontrastfarge. Ingen node er grønn med mindre den er svart.
- `u` er en sky ring rundt noden, og `v` er en indigo ring rundt naboen. Disse er ytre markeringer, og de er ikke variabelfargen på noden.
- d og f står ved hver node i variabelfarge (d gul-oransje, f brun), og tabellene bruker samme farger.
- Piler har samme farge som kanten, starter og slutter ved kanten av sirkelen, og størrelsen er fast.
- Navn er sentrert. Kanter er lagt om, slik at ingen kant går gjennom d/f-tallene. Komponentrammer har plass under tallene.
- SCC er delt i fem faser med overskrifter: DFS(G), sortering etter f, transponering (med kantlisten), DFS(G^T) i synkende f-rekkefølge, og komponenter med ramme.
- Stegantall: BFS 85 → 40, DFS 33 → 26, topologisk sortering 55 → 36, SCC 95 → 73. Innsjekkingen av hvert steg er gjort etter den nye koden (se under).
- Algoritmebanken: BFS, DFS, topologisk sortering og SCC har kjøretid, korrekthet og egenskaper (input, output, datastruktur, minnebruk, forutsetninger). Læringsmålkoder er fjernet fra forklaringene.

**Faglig kontroll som er gjort:**
- Alle steg i de nye simuleringene er lest av i nettleseren (stegteller, banner, aktiv pseudokodelinje, kø/stakk, tabell). BFS: tidsstempler og avstander 0,1,1,2,2,2,3,3 og forgjengere stemmer. DFS: `u[1/8] v[2/7] w[9/12] x[4/5] y[3/6] z[10/11]`. Topologisk sortering: `sokker, truse, bukse, sko, klokke, skjorte, belte, slips, jakke` og tidsstemplene fra lysark 130. SCC: `{1, 2, 5}, {3, 4}, {6, 7}, {8}`.

**Visuell kontroll (Chrome 1429 × 796, innebygd nettleser for nettbrett og mobil):**
- Desktop: BFS steg 1, 6 og sluttilstand, DFS steg 14 og sluttilstand, topologisk sortering sluttilstand, SCC fase 3 og fase 5. Ikke alle steg er tatt som skjermbilde.
- Nettbrett (768 px): ingen sideoverløp på simuleringene, to kolonner. Mobil (375 px): ingen sideoverløp.

**Åpne punkter (må gjøres før godkjenning):**
1. **Ikke alle steg er visuelt kontrollert.** Det gjenstår for BFS (40), DFS (26), topologisk sortering (36) og SCC (73). Dette er det største gjenstående arbeidet.
2. **Z1–Z10 er ikke kontrollert punktvis** mot temasidene. Z4 (korrekthetsbevis) er et «!»-mål og skal dekkes eksplisitt for BFS, DFS, topologisk sortering og SCC.
3. **H9** (traversering med vilkårlig prioritetskø, merket med «!») har bare en fordypning i tema 2, uten simulering.
4. **Temasidene og eksamensrepetisjonen** er ikke gjennomgått på nytt etter den nye spilleren. Tekst og figurer på temasidene er ikke sjekket mot de nye simuleringene.
5. **Kantene følger CLRS-grafene** for BFS og DFS. Lysarkene bruker andre eksempelgrafer (for DFS: 9 noder). Dette er holdt med vilje, og det må godkjennes.
6. **SCC i VisuAlgo** er ikke studert.
7. **Ikke gjort:** CLRS 4. utgave er ikke kontrollert mot kapitlene. Øving 8 og eksamenskort er ikke gjennomgått, fordi det ble bedt om at de ventet.

## Status: forelesning 8, runde 2026-11-28 (ikke klar for godkjenning)

**Forelesning 8 er ikke godkjent og ikke ferdig kvalitetssikret.** Den er ikke sendt til godkjenning. Åpne punkter står nederst.

**Kilder studert i nettleseren (åpnet, ikke bare søkeresultater):**
- *VisuAlgo, Graph Data Structures* (`visualgo.net/en/graphds`): graf, nabomatrise og nabolister side om side, med samme graf. Brukt for representasjonsfiguren i tema 1.
- *VisuAlgo, Graph Traversal* (`visualgo.net/en/dfsbfs`): rettet graf med piler, kildenoden merket «source», og kallet `DFS(0)` vist ved siden av grafen. Stegene med fargeendringer er ikke sett, fordi fanen ikke var i forgrunnen.
- *USFCA Galles, BFS* (`BFS.html`): køen vises som en rad med bokser øverst til venstre, Parent- og Visited-tabeller under, og aktivt element markeres med rød ramme.
- *USFCA Galles, DFS* (`DFS.html`): Parent- og Visited-tabeller. Kallstakken er ikke sett, fordi visningen var tom ved stopp.

Valget: noder som sirkler, kø og kallstakk som bokser, og d/f ved hver node. Dette er det samme som i VisuAlgo og Galles.

**Faglig kontroll som er gjort:**
- Pseudokoden for BFS, DFS, DFS-Visit, Topological-Sort, Strongly-Conn-Comp og Print-Path er gjengitt med samme linjenummer som CLRS 4th ed. og dokumentasjonen fra forrige runde. **Ikke sammenlignet mot lysarkene i denne runden.** PDF-ene er ikke lastet ned, så dette gjenstår.
- Alle steg i simuleringene er lest av i nettleseren: BFS 85 steg, DFS 33, topologisk sortering 55 og SCC 95. Banner, aktiv pseudokodelinje, kø, kallstakk og kantklassifisering stemmer med algoritmen.
- Tidsstempler stemmer med eksemplene: DFS `u[1/8] v[2/7] w[9/12] x[4/5] y[3/6] z[10/11]`. Topologisk sortering `1/8, 2/5, 3/4, 6/7, 9/10, 11/16, 12/15, 13/14, 17/18` og listen `sokker, truse, bukse, sko, klokke, skjorte, belte, slips, jakke`. SCC `{1, 2, 5}, {3, 4}, {6, 7}, {8}`.
- BFS-avstandene `s=0, r=w=1, v=t=x=2, u=y=3` og forgjengerne stemmer.

**Teknisk:**
- Konsollfeilen `Cannot access 'CL'` skyldtes importsyklusen registry → forelesning 8 → `felles-algoritmefigurer`. `CL` er flyttet til importfri `felles-farger.ts` og re-eksporteres. Forelesning 1–7 er ikke endret.
- Konsollen viser fortsatt `Cannot access 'MS_A'` i forelesning 3. Det er en annen importsyklus i en godkjent forelesning, og den er ikke endret.
- Build og lint er grønne. Tester: 100 bestått.
- `Vars` har fått et valgfritt fjerde felt for variabelklasse. Det brukes bare av forelesning 8, så de andre forelesningene er uendret.

**Visuell kontroll (Chrome, 1416 × 840, og innebygd nettleser):**
- BFS: figur, kø, d/π-tabell, navigasjonsknapper og pseudokode vises samtidig. Stegene 1–4 og sluttilstanden er sett som skjermbilder.
- DFS: steg 14 og sluttilstanden er sett. Topologisk sortering: steg 55 er sett. SCC: sluttilstanden er sett.
- Mobil (375 px) og nettbrett (768 px) er emulert. Ingen temasider har sideoverløp. Simuleringen er bare sett øverst på mobil.

**Åpne punkter (må gjøres før godkjenning):**
1. **Høyre kolonne scroller på desktop** i BFS, DFS, topologisk sortering og SCC. Variabelpanelet ligger under pseudokoden og er ikke synlig samtidig med den. Løsning krever endring i den delte `AlgoPlayer` eller kortere pseudokode. Ikke gjort, fordi `AlgoPlayer` brukes av godkjente forelesninger.
2. **Steg-for-steg-skjermbilder** er ikke tatt for alle steg. Gjenstår for BFS, DFS, topologisk sortering og SCC.
3. **Lysarkene er ikke sjekket** for pseudokode og figurer (lysark 130, 161, 866–868, 352–354, 913–915).
4. **Mobil og nettbrett:** visuell kontroll av simuleringene gjenstår.
5. **Øving 8, eksamenskort og eksamensrepetisjon** er ikke gjennomgått faglig. Instruksjonen sier at øving og eksamen ikke gjennomgås ennå. Fargene i eksamensrepetisjonen er endret.
6. **Z1–Z10** er ikke kontrollert punktvis mot pensumheftet, fordi heftet ikke er lastet ned i denne runden.
7. **Algoritmebanken:** BFS, DFS, Topological-Sort og SCC har fått kjøretid, korrekthet og egenskaper. Det er ikke gjort en fullstendig gjennomgang av alle feltene.
8. **Rød tekst i kodepanelet** («usant → neste nabo») kommer fra den delte `CodePanel` og er ikke endret.
9. **Ny aktiv kantfarge** (mørk, `EK_CUR`): kontrolleres visuelt sammen med punkt 2.

## Teknisk rettelse: importsykluser og tomme forelesningssider (2026-11-28)

**Problemet:** Delte komponenter importerte `registry.ts`, som importerer alle forelesningene. Dermed fantes én syklus over 42 moduler. Ved oppstart og HMR ga den `MS_A before initialization`, `CV_MAP before initialization` og `CL`-feil. Etter en HMR-oppdatering kunne hele forelesningskjeden laste om i en løkke, og sidene ble tomme.

**Rettelse (teknisk commit `af44767`):**
- `shared/registry-hook.ts` er en leaf-modul uten importer. `registry.ts` registrerer leverandøren sin når den evalueres. `felles-komponenter` leser fra hooken og ikke fra `registry`.
- `shared/felles-tekst.tsx`: `rt`, `rtPlain`, `TeX`, `VB`, `mathSplit` og matematikkhjelperne. `felles-asymptotisk-figur` importerer dem herfra. `felles-komponenter` re-eksporterer dem, så eksisterende importer virker.
- `shared/felles-algoritmeboard.tsx`: `AlgoBoard`, `colX`, `spanX`, `useSteps`. Brøt syklusen mellom `felles-algoritmefigurer` og `felles-simuleringer-clrs`. `felles-algoritmefigurer` re-eksporterer.
- `shared/felles-losning.tsx`: `Eks` og `MSol`, flyttet fra forelesning 3. Forelesning 3 re-eksporterer dem.
- `MstPseudo` er flyttet fra forelesning 9 til `felles-komponenter`. Forelesning 9 importerer ikke lenger fra forelesning 3, og forelesning 3 importerer ikke lenger fra forelesning 9.
- Ingen endring i innhold, pseudokode, simuleringenes oppførsel, fargekoding eller visuell utforming.

**Verifisering:**
- `node` mot `shared`/forelesningsfilene: 0 sykluser (`cycles: 0`).
- Fersk innlasting og HMR: forelesning 1–14 (tema 0–8 per forelesning, `f2a` og `f2b`) rendrer med innhold. Algoritmebanken: alle 80 oppføringene rendrer.
- Direkte localhost-lenker fungerer, og det er ingen konsollfeil i en ny fane (forelesning 9, forelesning 1 og algoritmebanken).
- Steg-antall for godkjente simuleringer er uendret: Insertion-Sort 26, Merge-Sort 62, BFS 48, DFS 26, topologisk sortering 36, SCC 73. SCC-sluttilstanden viser de fire komponentene.
- `tsc -b`, `npm test` (100/100), `vite build` og `eslint .` (0 feil, 3 eksisterende advarsler).
- Dev-serveren er startet på nytt på port 5180 etter tillatelse. Den gamle prosessen ble stoppet. Vite-cachen i `node_modules/.vite` er slettet, og den bygges på nytt.

## Status: forelesning 9, runde 3 (2026-11-29, godkjent med restpunkter)

**Godkjent av Julie 2026-11-29.** Simuleringer og temasider er ikke endret etter godkjenningen. Restpunktene under er ikke blokkerende, og de tas under sluttkontrollen etter forelesning 14.

Kilder: samme som runde 2 (pensumheftet 2026 for I1–I6 og Z1–Z10, lysarkene `forelesn09_kort`, og nettleserkontroll). Øvingsoppgaver og eksamensoppgaver er ikke gjennomgått, jf. instruksen.

**Kontrollert i denne runden:**
- *Algoritmebanken:* Disjunkte mengder, Connected-Components, Generic-MST, MST-Kruskal og MST-Prim er lest mot temaene. Kjøretidene: Make-Set Θ(1), Find-Set og Union amortisert O(α(n)), Connected-Components O(V + E·α(V)), Kruskal O(E lg E) = O(E lg V), og Prim O(E lg V) med binær haug, med O(E + V lg V) som Fibonacci-rad (I6).
- *Kjøretider i tema 3 og 4:* utledningene er kontrollert linje for linje. Summen av gradtallene er Θ(E), og hver Decr-Key og Insert koster lg V med binær haug. Resultatene stemmer.
- *Korrekthet:* Generic-MST-invarianten, snittargumentet for Kruskal (en lettere kant er behandlet før, og komponentene vokser bare), og snittargumentet for Prim (en lettere kant ville gitt lavere key og blitt tatt ut først). Ingen feil funnet.
- *Tall:* spenntre med vekt 48 og minimalt med vekt 37 (begge 8 kanter), det alternative minimale treet (37), og trekanteksempelet (korteste-vei-tre 4 mot minimalt 3) er regnet på nytt.
- *Regneeksemplene i tema 3 og 4* er regnet på nytt som del av temaene. Eksamensoppgavene selv er ikke gjennomgått.
- *Tema 5 og repetisjonen (tema 6)* er lest i tekst etter endringene.
- *Z1–Z10 og I1–I6:* dekningstabellen i runde 2 er stående. Ingen nye hull funnet i temaene.

**Endringer i denne runden (tekst, ingen simuleringer endret):**
- Tema 2: fordypningen «Typiske spørsmål fra øving 9» heter nå «Flere påstander om spenntrær». Innholdet er uendret. Tittelen refererte til øvingen, som ikke er gjennomgått.
- Tema 3: begrunnelsen «den vanligste oppgaven om spenntrær på eksamen» er erstattet med en påstand som kan kontrolleres: hver kant sjekkes med Find-Set.
- Tema 4 (repetisjon): «legges til treet» er presisert til «når v tas ut, legges kanten (π(v), v) til treet».
- Algoritmebanken: en kommentar over `GENMST_CODE` om adresseformelen var feilplassert og er fjernet.

**Verifisering:**
- `tsc -b`, `npm run build` og `npm test` (100 av 100) er grønne. `eslint` på forelesning 9 og algoritmebanken gir ingen feil eller advarsler.
- Nettleser på desktop (localhost:5180): repetisjonen (`f9/6`) og tema 2 (`f9/2`) rendrer, og det er ingen horisontal sideoverløp. Konsollen viser feil fra Supabase-innlogging (`ERR_INTERNET_DISCONNECTED`). De kommer fra nettverkskall til Supabase, ikke fra forelesningssidene.

**Restpunkter til sluttkontrollen (ikke blokkerende for faglig godkjenning):**
1. *Desktop med sidepanel lukket* (1280 × 900) er ikke kontrollert for forelesning 9-simuleringene.
2. *Nettbrett (768) og mobil (375) for alle steg:* kontrollert på utvalgte steg. Nettbrett: Prim steg 1, disjunkte mengder steg 30, snitt steg 2. Mobil: Prim steg 1 og 21, Kruskal steg 29, snitt steg 4. Øvrige steg og temasider er ikke kontrollert.
3. *Z1–Z10 mot lysarkene:* kontrollert mot pensumheftet, ikke punkt for punkt mot lysarkene.
4. *Øving 9 og eksamensoppgaver:* ikke gjennomgått, jf. instruksen.
5. *Tre lint-advarsler* i andre filer (`useLayoutEffect`, `useMemo`) er eksisterende og ikke rettet.

## Status: forelesning 9, runde 2 (2026-11-28, erstattet av runde 3)

Kilder: pensumheftet 2026 (læringsmål I1–I6 og Z1–Z10, lest fra tekstuttrekket av `pensumhefte.pdf`), lysarkene `forelesn09_kort` (pseudokode linje for linje mot bilde), og etablerte visualiseringer studert i nettleseren (se under). Øving 9 og eksamenskort er ikke gjennomgått, jf. instruksen.

**Pensumdekning (I = pensumheftet, Z = læringsmål for hver algoritme, datastruktur og problem):**

| Mål | Dekket i | Kontroll |
|---|---|---|
| I1 Skog-implementasjonen | Tema 1 | Make-Set, Find-Set, Union, Link, rang og pekerkomprimering. Simulering, 53 steg. |
| I2 Spenntre og minimalt spenntre | Tema 2 | Tre figurer: graf, vilkårlig spenntre (48) og minimalt (37). Alternativt minimalt tre (37). |
| I3 Generic-MST | Tema 2 | Pseudokode fra lysark 116–121. Fordypning om hvorfor en lett kant over et respektert snitt er trygg. |
| I4 Lette kanter er trygge | Tema 2 | Snittsimulering, 4 steg. Snitt 2 viser at en lett kant ikke alltid er trygg. |
| I5 MST-Kruskal | Tema 3 | Pseudokode fra lysark 154–165, simulering 32 steg, kjøretid og korrekthet i fordypning. |
| I6 MST-Prim | Tema 4 | Pseudokode fra lysark 232–251, simulering 62 steg. Kjøretid med binær haug og Fibonacci-haug. |
| Z1 Formell definisjon | Tema 2 og algoritmebanken | Input: sammenhengende graf med vekter. Output: spenntre med minst total vekt. |
| Z2 Tilleggskrav | Algoritmebanken (forutsetninger) | Sammenhengende graf for Kruskal og Prim. Startnode for Prim. Make-Set før bruk. |
| Z3 Trinn for trinn | Simuleringene | Alle fire simuleringene kjørt steg for steg. |
| Z4 Korrekthet (!) | Fordypning i tema 2, 3 og 4 | Generic-MST (trygge kanter), Kruskal (snittargument), Prim (snittargument). |
| Z5 Styrker og svakheter | Tema 5 | Tabell med når hver algoritme passer best. |
| Z6 Kjøretid | Tema 3, 4 og algoritmebanken | Kruskal O(E lg E) = O(E lg V). Prim O(E lg V) med binær haug, og O(E + V lg V) med Fibonacci-haug. |
| Z7 Operasjoner på datastrukturen | Tema 1 og 4 | MAKE-SET, FIND-SET, UNION (tema 1). INSERT, EXTRACT-MIN, DECR-KEY (tema 4). |
| Z8 Minnerepresentasjon | Tema 1 | Foreldrepekere x.p og rang x.rank. Union-Find-tre skilles fra graf og spenntre. |
| Z9 Input | Tema 3 og 4, algoritmebanken | Input er sammenhengende, urettet graf G med vekter w (og startnode r for Prim). |
| Z10 Output og egenskaper | Tema 2, 3 og 4 | Output er et spenntre med |V| − 1 kanter, uten sykler, med minst total vekt. |

**Visualiseringer studert i nettleseren (åpnet og kjørt):**
- *VisuAlgo, Minimum Spanning Tree* (`visualgo.net/en/mst`): Kruskal- og Prim-visning. Brukt for at treet tegnes med tykke kanter.
- *VisuAlgo, Union-Find Disjoint Sets* (`visualgo.net/en/ufds`): mengdene vises som trær med roten øverst. Brukt for skogvisningen.
- *USFCA Galles, Kruskal* (`Kruskal.html`): kjørt. Kantene vises i sortert liste, Disjoint Set-tabellen med foreldrepekere og rang, og den aktive kanten er rød. Brukt for kantlisten og mengdevisningen.
- *USFCA Galles, Prim* (`Prim.html`): kjørt fra node 0. Tabell med Known, Cost og Path, og cellene som endres markeres. Brukt for tabellen med key og π.
- *USFCA Galles, Disjoint Sets* (`DisjointSets.html`): åpnet. Brukt for at nodene står over arrayen med foreldrepekere.
- *Algorithm Visualizer*: ikke åpnet. Nettleseren blokkerte navigasjonen.
- *Anerkjent universitet*: ikke åpnet i denne runden.

**Endringer i runden:**
- *Tema 1–6:* omskrevet til Må kunne, Hvorfor, hovedinnhold og fordypning. Ny tabell som skiller graf, spenntre og Union-Find-tre. Connected-Components og Same-Component er nummerert med lysarkets linjer. Kruskal har et korrekthetsargument i fordypning. Prim har et korrekthetsargument og Fibonacci-kjøretiden i fordypning. Repetisjonssiden har fått matematikk som rendres.
- *Tema 2:* tre figurer (graf, vilkårlig spenntre, minimalt spenntre), et alternativt minimalt spenntre, og trekant-eksemplet som viser at korteste-vei-treet ikke er minimalt.
- *Kruskal:* sykelen vises ved hvert hopp (grønn sti i treet pluss stiplet kant). Kanten som legges til, er grønn etter sammenslåingen. Komponentetikettene under nodene er fjernet, siden listen «Mengder nå» viser det samme.
- *Prim:* nodefyll følger forelesning 8: hvit = ikke nådd, grå = i Q med key, mørk = tatt ut. u er en blå ring og v en rosa ring. Total vekt er i variabelpanelet og sluttbanneren. Key-etikettene under nodene er fjernet, siden de krysset kanter. Navigasjonsknappene står i høyre kolonne.
- *Disjunkte mengder:* aktiv node er en blå ring, ikke et gult fyll.
- *Snitt:* steget etter at c–d er lagt til, er skrevet om. Teksten var uklar om hvorfor snittet ikke lenger trengs.
- *Algoritmebanken:* Disjunkte mengder, Connected-Components, Generic-MST, MST-Kruskal og MST-Prim har forutsetninger, input og output, kjøretid, minnebruk, korrekthet og egenskaper. Prim har Fibonacci-raden.
- *Faglige rettelser:* påstanden om at Prim er raskere enn Kruskal på tette grafer er fjernet. Med binær haug er kjøretiden lik. Typo «Hver steg» er rettet.

**Visuell kontroll som er gjort (desktop 1280 × 900, sidepanel åpent, stegnummer i bildet):**
- *Kruskal:* alle 32 steg. Sykler vises på hopp. Sluttilstand: 8 kanter, vekt 37.
- *Prim:* alle 62 steg. Nodefyll, ringer, PQ, tabell med key og π, og pseudokode stemmer. Sluttilstand: 8 kanter, vekt 37.
- *Disjunkte mengder:* alle 53 steg. Rang, pekere, path compression og sluttilstanden (ett tre med rot d, rang 2).
- *Snitt:* alle 4 steg.
- *Insertion-Sort* (steg 1, 13, 26), *Merge-Sort* (steg 1, 30, 62), *BFS* (steg 1 og 48) og *SCC* (steg 73) er kontrollert. Stegantallene stemmer med tabellen over.
- *Nettbrett (768 px):* Prim steg 1, disjunkte mengder steg 30, snitt steg 2. Ingen sideoverløp.
- *Mobil (375 px):* Prim steg 1 og 21, Kruskal steg 29, snitt steg 4. Ingen sideoverløp.

**Ikke gjort (åpne punkter):**
1. *Desktop med sidepanel lukket* er ikke kontrollert. Sidepanelknappen ble ikke funnet pålitelig.
2. *Nettbrett og mobil for alle steg:* bare utvalgte steg er tatt. Disjunkte mengder og snitt på mobil er ikke tatt.
3. *Tema 5* (sammenligning) er ikke lest i tekst etter endringene. Tema 6 er lest.
4. *Z-dekningen* er kontrollert mot pensumheftets tekst, ikke punkt for punkt mot lysarkene.
5. *Algoritmebanken* er ikke lest tekst for tekst. De fem oppføringene er endret og rendrer.
6. *Øving 9 og eksamenskort* er ikke gjennomgått, jf. instruksen.
7. *Tre lint-advarsler* er eksisterende (`useLayoutEffect`, `useMemo`) og ikke rettet.

## Status: forelesning 9, runde 1 (2026-11-28, erstattet av runde 2)

**Forelesning 9 er ikke klar for godkjenning.** Den visuelle kontrollen er ikke fullført, og dev-serveren på port 5180 svarte ikke på forespørsler mot slutten av økten. Se «Åpne punkter» nederst.

**Kilder studert (lokalt, `3.semester/Algdat` og nettleseren):**
- *Lysarkene* `forelesn09_kort.pdf`: alle sider er lest som tekst og kontaktark. Pseudokodesidene er kontrollert på bilde. Pensumboksen med I1–I6 er lest fra første side.
- *Pensumkilder:* I1–I6 og kap. 19 og 21 er kontrollert mot lysarkene. Pensumheftet er ikke lest på nytt i denne runden, og Z1–Z10 er ikke kontrollert punktvis mot heftet.
- *VisuAlgo, Minimum Spanning Tree* (`visualgo.net/en/mst`): åpnet, Kruskal og Prim. Grafen har vekter og en tydelig tegning. Den viser kantene som tas med, og den fargelegger treet.
- *VisuAlgo, Union-Find Disjoint Sets* (`visualgo.net/en/ufds`): åpnet. Mengdene vises som trær med roten øverst, og en array-visning under. Brukt for at skogen skal ligne et tre med rot.
- *USFCA Galles, Kruskal* (`Kruskal.html`): kjørt. Kantene vises i sortert liste til venstre, Disjoint Set-tabellen med foreldrepekere og rang er synlig, og den aktive kanten er rød. Brukt for kantlisten og mengdetabellen.
- *USFCA Galles, Prim* (`Prim.html`): kjørt fra node 0. Tabell med Known, Cost og Path, og cellene som endres markeres. Brukt for tabellen med key og π.
- *USFCA Galles, Disjoint Sets* (`DisjointSets.html`): åpnet. Noder over en array med foreldrepekere, og valgene Union by rank og Path compression.
- *Algorithm Visualizer* (`algorithm-visualizer.org`): ikke åpnet. Nettleseren blokkerte navigasjonen. Galles og VisuAlgo er brukt i stedet.
- *Anerkjent universitet:* ikke åpnet i denne runden.

**Pseudokode kontrollert mot lysarkene (PDF-sider, bilde der det trengs):**
- Make-Set, Find-Set, Union og Link: PDF 11–29. Linjene 1–5 for Link og 1–3 for Find-Set er identiske med `DS_CODE`.
- Connected-Components og Same-Component: PDF 45–56. Identiske.
- Generic-MST: PDF 73–78, fem linjer. `GENMST_LINES` er identisk.
- MST-Kruskal: PDF 111–122 og 164–165, ti linjer med `return A`. `KR_CODE` er identisk.
- MST-Prim: PDF 150–151, fjorton linjer med `Decr-Key`. `PR_CODE` er identisk.

**Faglig kontroll av simuleringene (kjørt i Node, uavhengig av nettleseren):**
- Kruskal: 32 steg. Åtte kanter legges til, seks hoppes over, og hver hoppet kant har en sykel. Totalvekt 37.
- Prim: 62 steg. Treet får 8 kanter og totalvekt 37. Treet er et annet enn Kruskal-treet (`bc` i stedet for `ah`), men vekten er den samme.
- Disjunkte mengder: 53 steg. Ett tre med rot d.
- Snitt: 4 steg. Snitt 1 respekterer A, og c–d er lett og trygg. Snitt 2 respekterer ikke A, og g–i er lett, men ikke trygg.
- Alternativt minimalt spenntre `{gh, ci, fg, ab, cf, cd, bc, de}` har vekt 37. Vilkårlig spenntre `{ab, bc, cd, de, ef, fg, gh, hi}` har vekt 48. Korteste-vei-treet i trekanten `s–a 2, s–b 2, a–b 1` er `{sa, sb}` med vekt 4, og MST er `{ab, sa}` med vekt 3.

**Endringer i denne runden:**
- *Tema 1:* ny tabell som skiller graf, spenntre og Union-Find-tre. Connected-Components og Same-Component er nummerert med linjene fra lysarkene. Fordypning om kjøretid og rang.
- *Tema 2:* tre figurer: opprinnelig graf, vilkårlig spenntre (vekt 48) og minimalt spenntre (vekt 37). Et alternativt minimalt spenntre (vekt 37), og trekanten som viser at korteste-vei-treet ikke er minimalt. Fordypning om hvorfor en trygg kant er trygg, og øving 9-spørsmålene.
- *Tema 3:* Kruskal har en kjøretidsfordypning og en korrekthetsfordypning. Eksamensoppgaven 2016 er i fordypning.
- *Tema 4:* tabell som skiller vekten til én kant, nøkkelen (key) og total vekt. Eksemplet viser at key(c) = 8 rett etter at b er tatt ut. Eksamensoppgaven 2017 er i fordypning.
- *Tema 5:* sammenligningstabellen står her, og er fjernet fra tema 4.
- *Tema 6:* kortere. Begreper, fremgangsmåte og eksamensfeller. Tabellen som gjentok tema 5, er fjernet.
- *Kruskal-simuleringen:* hopp over en kant viser sykelen: grønn sti i A pluss den stiplede kanten. Kanten som legges til, er grønn etter sammenslåingen. Etikettene `M:` under nodene er fjernet, siden de krysset kanter og listen over mengder viser det samme.
- *Prim-simuleringen:* nodefyll følger forelesning 8: hvit = ikke nådd, grå = i Q med key, mørk = tatt ut og i treet. u er en blå ring og v en rosa ring, i samme farger som pseudokoden. Total vekt vises i variabelpanelet og i sluttbanneren. Navigasjonsknappene står øverst i høyre kolonne, slik at tabellen med key og π ikke overlapper knappene.
- *Disjunkte mengder:* den aktive noden er en blå ring, ikke et gult fyll. Forklaringen er oppdatert.
- *Alle fire simuleringene:* variabelpanelet er åpent fra start, og pseudokoden har ingen høydebegrensning.
- *Delt komponent:* `GraphBoard` har to valgfrie props, `rings` og `fills[id].fg`. Standardverdiene er uendret.
- *Algoritmebanken:* Disjunkte mengder, Connected-Components, Generic-MST, MST-Kruskal og MST-Prim har forutsetninger, input og output, kjøretid, minnebruk, korrekthet og egenskaper.

**Kontroll som er gjort i nettleseren:**
- *MST-Kruskal, desktop 1280 × 900 med sidepanel åpent:* alle 32 steg er tatt som skjermbilde, og stegnummeret i bildet («Steg N/32») stemmer med steget. Hoppene viser sykelen. Sluttbanneren viser 8 kanter og vekt 37. Overlapp og avkutting er ikke funnet.
- *MST-Prim, desktop:* steg 1 er tatt, og layouten er kontrollert etter flytting av knappene. Overlappen mellom tabellen og knappene er rettet. Resten av stegene er ikke tatt.
- *Tema 1 (Disjunkte mengder):* rendret uten konsollfeil ved første kontroll. Den er ikke kontrollert etter de siste endringene.
- *Lint:* ingen feil for `forelesning-09`, `lec8-tegning.tsx` og algoritmebanken.
- *Tester:* 100 av 100 bestått.

**Ikke gjort (må gjøres før godkjenning):**
1. Steg-for-steg-kontroll i nettleseren med skjermbilde av **Prim (62 steg)**, **Disjunkte mengder (53 steg)** og **Lett og trygg kant (4 steg)**. Ingen av disse er tatt som skjermbilde etter endringene.
2. Nettbrett (768 px) med sidepanel åpent og lukket, og mobil (375 px), for alle simuleringene og temasidene. Ikke gjort.
3. Desktop med sidepanel lukket. Ikke gjort.
4. Temasidene (tema 1–6) er ikke gjennomgått visuelt etter omskrivingen.
5. Z1–Z10 er ikke kontrollert punktvis mot pensumheftet.
6. Eksamenskort og øving 9 er ikke gjennomgått, jf. instruksen.

**Åpne punkter:**
- **Dev-serveren på port 5180 svarte ikke** mot slutten av økten. Prosessen kjørte, men den besvarte ikke HTTP-forespørsler. Jeg prøvde å stoppe den for å starte den på nytt på samme port, men det ble ikke godkjent, og den fikk fortsette å kjøre. Visuell kontroll må gjøres når den svarer.
- Importsyklusen `CV_MAP` (`lec8-tegning` ↔ `lec12-sim`) og `MS_A` (`lec3-sim`) ga konsollfeil under HMR. Dette er kjent fra tidligere forelesninger, og det er ikke rettet her.
- Kruskal: mengdene vises i listen «Mengder nå» under grafen, og ikke som etiketter på nodene. Det er valgt for å unngå etiketter som krysser kanter.
- Eksamensoppgavene i tema 1, 2, 3, 4 og 5 er uendret. De er ikke gjennomgått.


Kilder: pensumheftet 2026 (I1–I6, Z1–Z10, kap. 19.1 og 19.3, kap. 21), lysarkene `forelesn09_kort` (162 PDF-sider, alle sider gjennomgått som kontaktark, og pseudokodene kontrollert på bilde), og eksamenskortene for forelesning 9 (eksamen 2023 des., 2024 aug., 2024 des., 2025 des., 2026 aug.). Øvings- og eksamensgjennomgangen er utsatt til alle 14 forelesningene er ferdige, jf. instruksjonen.

| Mål | Dekket i | Merknad |
|---|---|---|
| I1 Skog-implementasjonen av disjunkte mengder | Tema 1 | Make-Set, Find-Set, Union, Link, med simulering |
| I2 Spenntre og minimale spenntrær | Tema 2 | Vekt, antall kanter |V| − 1 |
| I3 Generic-MST | Tema 2 | Pseudokode fra lysark 116–121 |
| I4 Lette kanter er trygge | Tema 2 | Snitt, respekterer A, broeksempelet |
| I5 MST-Kruskal | Tema 3 | Pseudokode fra lysark 154–163 og simulering |
| I6 MST-Prim | Tema 4 | Pseudokode fra lysark 232–249, simulering |
| Z1–Z6 for algoritmer | Problem, forutsetninger, trinnvis utførelse, korrekthet, styrker og svakheter (tema 3 og 5), kjøretid i egne tabeller | |
| Z7–Z8 for datastrukturer | Skogen med peker og rang (tema 1), binær haug for Prim (tema 4) | |
| Z9–Z10 for problemer | Input (G, w) og output (T) i tema 2 | |

**Pseudokode kontrollert mot lysarkene (PDF-sider):**
- Make-Set, Find-Set, Union og Link: PDF 11–29, i tema 1. `DS_CODE` i `lec9-sim.tsx`. Linjene følger lysarkene: Link 1–5, Find-Set 1–3, Make-Set 1–2.
- Connected-Components og Same-Component: PDF 45–56, i tema 1 (`PseudoBlock`).
- Generic-MST: PDF 73–78 (`GENMST_CODE` i algoritmebanken og `PseudoBlock` i tema 2).
- MST-Kruskal: PDF 111–122. Det er den fullstendige versjonen (linje 1–10), med «sort edge list by w» og «for each edge (u, v) in edge list». Lysark 116 sier «sort list by w», men det er en tidligere versjon. `KR_CODE`.
- MST-Prim: PDF 133–151. Det er den fullstendige versjonen (linje 1–14) på PDF 150, bekreftet på bilde. `PR_CODE`. Linje 14 er `DECR-KEY(Q, v, w(u, v))`.

**Eksempler:**
- Kruskal og Prim bruker CLRS-grafen 21.1 med noder a–i (9 noder og 14 kanter). Lysark 122 og 150 bruker den samme grafen, med noder 1–9. Kruskal gir 8 kanter og total vekt 37. Prim fra a gir samme tre.
- Disjunkte mengder: en egen åtte-nodes skog, med union etter rang og path compression. Simuleringen har 53 steg.

**Endringer i denne gjennomgangen:**
- `lec9-sim.tsx`: `KR_CODE`, `PR_CODE` og `DS_CODE` er skrevet om til lysarkenes linjer. `kruskalRun`, `primRun` og `dsRun` bruker de nye linjenumrene. Før var flere linjer slått sammen, og Prim brukte `Q = G.V`.
- `lec9.tsx`: Connected-Components, Same-Component og Generic-MST er lagt inn som `PseudoBlock` etter lysarkene. Kjøretidstabellene for Kruskal og Prim er oppdatert til lysarkenes linjer. Broeksempelet fra lysark 84–96 er lagt til som forklaring av trygg kant.
- `algoritmebanken.tsx`: `GENMST_CODE` er erstattet med lysarkenes Generic-MST. `KR_CODE`, `PR_CODE` og `DS_CODE` bruker de nye kodene.
- Temaene er beholdt: 1 Disjunkte mengder, 2 Spenntre, snitt og trygge kanter, 3 Kruskal, 4 Prim, 5 Prim og Kruskal sammenlignet, 6 Eksamensrepetisjon. Eksamensrepetisjonen er ikke endret.

**Utelatt med begrunnelse:**
- Borůvkas algoritme (lysark 97–99). Historisk, og ikke i pensum.
- Fibonacci-hauger. Pensum sier at mekanikken ikke trengs. Kjøretiden O(E + V lg V) står i tema 4 og 6.
- Maksimalt spenntre som emne. Det er nevnt i «Typiske spørsmål fra øving 9» i tema 2, som er et eksisterende innhold, og er beholdt.

**Verifisering:**
- Nettleser: Kruskal kjører 32 steg og gir 8 kanter og vekt 37. Prim kjører 62 steg og avslutter med Q tom. Disjunkte mengder kjører 53 steg og gir ett tre med rot d.
- Responsivitet: på 375 px er det ingen horisontal sidescroll, og simuleringen for Kruskal vises riktig. Desktop er også testet.
- Build: bestått. Lint av F9-filene og algoritmebanken: ingen feil eller advarsler. Tester: 100 bestått.

**Åpne punkter i forelesning 9:**
- Øvingsoppgavene (øving 9) og eksamenskortene er ikke gjennomgått punktvis. Det gjøres etter forelesning 14, jf. instruksjonen.
- Same-Component har ingen egen simulering. Den er bare vist som pseudokode.
- Kruskal-forutsetningene er kontrollert mot CLRS 21.2 (sammenhengende graf, sammenligningsbasert sortering, union-by-rank og pekerkomprimering), og er lagt inn i tema 3.

## Status: forelesning 10 (korteste vei fra én til alle)

Kilder: pensumheftet 2026 (J1–J11, Z1–Z10, kap. 22.1–22.3), lysarkene `forelesn10_kort` (150 PDF-sider, alle sider gjennomgått som kontaktark, og pseudokodene kontrollert på bilde der det var nødvendig), og eksamenskortene for forelesning 10 (eksamen 2022 des., 2025 des.). Øvings- og eksamensgjennomgangen er utsatt til alle 14 forelesningene er ferdige, jf. instruksjonen.

| Mål | Dekket i | Merknad |
|---|---|---|
| J1 Varianter av korteste vei | Tema 1 | Single-source, single-destination, single-pair, all-pairs |
| J2 Struktur | Tema 1 og 2 | Vei, kantvekt, δ(s, v), subproblemer |
| J3 Korteste enkle vei og negative sykler | Tema 1 | Negativ sykel på en vei gir ingen korteste vei. Andre sykler gjør ikke skade |
| J4 Reduksjon til lengste enkle vei | Tema 1 | Kort. NP-hardt, så ikke brukt videre |
| J5 Korteste-vei-tre | Tema 2 og 6 | π-pilene. Stien skrives ut med PRINT-PATH |
| J6 RELAX | Tema 2 | Pseudokode og tall fra lysark 133–135, simulering |
| J7 Egenskaper | Tema 2 | Trekantulikhet, øvre grense, ingen sti, konvergens, stikonvergens, forgjengersubgraf |
| J8 Bellman-Ford | Tema 3 | Pseudokode fra lysark 206–210, simulering, Θ(VE) |
| J9 DAG-Shortest-Paths | Tema 4 | Pseudokode fra lysark 137–141, simulering, Θ(V + E) |
| J10 DAG-SP og DP | Tema 4 | Minimum over inn-kanter og RELAX langs ut-kanter (lysark 118–126) |
| J11 Dijkstra med Fibonacci-haug | Tema 5 | Pseudokode fra lysark 127–131, O(E lg V) med binær haug. Fibonacci-mekanikk er ikke pensum |
| Z1–Z6 for algoritmer | Problem, forutsetninger, trinnvis utførelse, korrekthet, styrker og svakheter (tema 6), kjøretid | |
| Z7–Z8 for datastrukturer | Prioritetskøen Q og π-tabellen | |
| Z9–Z10 for problemer | Input (G, w, s) og output (d, π) i tema 1 og 2 | |

**Pseudokode kontrollert mot lysarkene (PDF-sider):**
- INITIALIZE-SINGLE-SOURCE: PDF 131 (linje 2–5 i sammenheng, bekreftet på bilde). `INIT_CODE`.
- RELAX(u, v, w): PDF 133–135. `RELAX_CODE`.
- DAG-SHORTEST-PATHS(G, w, s): PDF 137–141 (bekreftet på bilde på PDF 74–78 og 94–95). `DAG_CODE`.
- BELLMAN-FORD(G, w, s): PDF 104–112. `BF_CODE`. Linje 6–8 er bekreftet på bilde.
- DIJKSTRA(G, w, s): PDF 126–131 (linje 1–5 bekreftet på bilde på PDF 131), og linje 6–12 på PDF 126–127. `DJ_CODE`.
- PRINT-PATH: står ikke på lysarkene for denne forelesningen. Vi bruker versjonen fra forelesning 8, lysark 913–915 (`PATH_CODE`).

**Eksempler:**
- RELAX: tre noder s, u, v. Kantene s → u (5), u → v (2), s → v (10). Etter RELAX er v.d = 7 via u, og v.π = u.
- Bellman-Ford: CLRS 22.4. Etter fire runder er d = (s 0, t 2, x 4, y 7, z −2), og kontrollrunden endrer ingenting.
- DAG-SP: fem noder s, a, b, c, e. Topologisk rekkefølge s, a, b, c, e. Resultat: s 0, a 2, b 5, c 3, e 4. Eksemplet er ikke fra lysarkene.
- Dijkstra: CLRS 22.6 (lysark 124–131 bruker samme figur). Resultat: s 0, t 8, x 9, y 5, z 7.
- Negativ kant: s → a (2), s → b (3), b → a (−3), a → t (1). Dijkstra gir t = 3, men riktig er 1 via s → b → a → t. Feilen kommer av at a er ferdig før den får en bedre vei.
- Stien: π gir s → y → t → x, med lengde 5 + 3 + 1 = 9.

**Endringer i denne gjennomgangen:**
- `lec10-sim.tsx`: kodene er skrevet om til lysarkenes linjer. DJ_CODE, BF_CODE, DAG_CODE og RELAX_CODE følger lysarkene. INIT_CODE er ny. Dijkstra, Bellman-Ford og DAG kjører steg for steg med S, Q, d og π, og Bellman-Ford viser d etter hver runde. Negativ sykel (SimNegSykel) er beholdt.
- `lec10.tsx`: temaene er beholdt (1 Negative vekter og sykler, 2 RELAX og korteste-vei-tre, 3 Bellman-Ford, 4 DAG-Shortest-Paths, 5 Dijkstra, 6 Sti, sammenligning og feil, 7 Eksamensrepetisjon). Innholdet er skrevet om med forklaringer fra bunnen av, og pseudokoden er lysarkenes.
- Eksamenskortet `e22d-10` er flyttet til tema 3 (Bellman-Ford). Det står på tema 3 i kortfilen. `e25d-11` står på tema 5.
- `algoritmebanken.tsx`: DAG-entryen bruker `DAG_CODE`. Den lokale `DAGSP_CODE` er tatt ut.

**Utelatt med begrunnelse:**
- All-pairs shortest paths. Forelesning 11.
- Fibonacci-hauger. Pensum sier at mekanikken ikke trengs. Kjøretiden står i tema 5.
- Floyd-Warshall og Johnson. Ikke i denne forelesningens pensum.

**Verifisering:**
- Nettleser: alle sju temaene rendrer. RELAX, Bellman-Ford, DAG-SP, Dijkstra, den negative kanten og stisimuleringen er kjørt steg for steg, med resultatene over.
- Responsivitet: på 375 px er det ingen horisontal sidescroll i noen av de sju temaene.
- Build: bestått. Lint av F10-filene og algoritmebanken: ingen feil eller advarsler. Tester: 100 bestått.

**Åpne punkter i forelesning 10:**
- Øvingsoppgavene og eksamenskortene er ikke gjennomgått punktvis. Det gjøres etter forelesning 14.
- DAG-eksemplet og negativ-kant-eksemplet er egne eksempler, ikke fra lysarkene.
- Eksamenskortene for forelesning 10 er ikke kontrollert mot løsningsforslagene i denne økten.

## Status: forelesning 10, runde 2 (2026-11-29, ikke godkjent ennå)

Denne runden er delvis. Forelesningen er ikke ferdig kvalitetssikret og er ikke klar for godkjenning.

**Gjort i denne runden:**
- *Faktafeil rettet:* setningen om korteste enkle vei og negative sykler i tema 1 er skrevet om. Tabellen i tema 6 og punktet om negativ sykel som ikke kan nås fra s er rettet. Kommentaren i koden bruker trykte sidetall (Dijkstra 515–520).
- *Manglende begreper lagt inn:* korteste vei er ikke alltid veien med færrest kanter (tall: 5 mot 1 + 1), faktisk avstand δ mot estimat v.d, korteste-vei-tre mot minimalt spenntre (trekanten: 4 mot 3), hvorfor negative kanter er lov i en DAG, Dijkstra som grådig algoritme, og Dijkstra mot Prim (nøkkel: total vei mot kantvekt).
- *Sim-tekst:* Bellman-Ford-intro sier nå at etter runde i er alle noder med korteste vei på høyst i kanter riktige. Dijkstra-eksemplet med negativ kant forklarer nå hva som går galt: a får ny d, men kanten a → t sjekkes ikke på nytt. Steg 22 viser «a.d = 0, men a er ikke i Q» i stedet for DECR-KEY på en node som ikke er i Q.
- *Algoritmebanken:* Dijkstra, Bellman-Ford, DAG-Shortest-Paths, RELAX og PRINT-PATH har nå input/output, forutsetninger, datastrukturer, minnebruk, korrekthet og kjøretid. Bellman-Ford er Θ(VE), som på lysarkene.
- *CLRS-referanser rettet:* i 4. utgave er 22.1 Bellman-Ford, 22.2 DAG-SP og 22.3 Dijkstra (verifisert i teksten). Figur 22.4 er Bellman-Ford, figur 22.5 DAG og figur 22.6 Dijkstra. Sim-titlene sier nå «CLRS figur 22.x».
- *Pseudokode kontrollert mot lysarkene (bilde):* DIJKSTRA linje 1–12 (Decr-Key(Q, v, v.d) på linje 12), BELLMAN-FORD linje 1–8 og DAG-SP linje 1–5. Kodene i lec10-sim.tsx samsvarer med lysarkene.
- *Teknisk kontroll:* eslint på forelesning 10 og algoritmebanken gir ingen feil. `tsc -b` er uten feil. `npm test` gir 100/100. Importsykluser er 0 (node-skript over 67 filer i forelesningsmappen).

**Ikke gjort ennå (blokkerer godkjenning):**
- Nettundersøkelse av VisuAlgo, USFCA Galles og Algorithm Visualizer er ikke gjennomført i denne runden. Ingen visualiseringer er dokumentert som studert her.
- Visuell steg-for-steg-kontroll på desktop er gjort for ett steg (Dijkstra med negativ kant, steg 22). Resten av stegene i de sju temaene er ikke kontrollert på nytt etter endringene.
- Responsiv kontroll (375 px og 768 px) er ikke gjort.
- Layoutkravet (figur, pseudokode, variabelpanel og gul boks synlig samtidig på 1280 × 900) er ikke kontrollert visuelt i denne runden.
- Fargeregelen for grafnoder er ikke samsvar med kravet for forelesning 8. Kravet sier grå for «oppdaget». GraphBoard viser oppdaget som gul, og gul er også brukt i godkjente grafsimuleringer. Den delte paletten skal ikke endres, så Julie må avgjøre hvilken regel forelesning 10 skal følge.
- Eksempelet i tema 1 (5 mot 2), DAG-eksemplet og negativ-kant-eksemplet er egne eksempler, ikke fra lysarkene.
- Øvingsoppgaver og eksamenskort i forelesning 10 er ikke gjennomgått mot løsningsforslag. Dette gjøres etter forelesning 14.
- Full dekningskontroll mot J1–J11 og Z1–Z10 er ikke gjennomført på nytt. Dekningstabellen under «Status: forelesning 10» er ikke oppdatert for de nye begrepene.

## Status: forelesning 10, runde 3 (2026-11-29, ikke godkjent ennå)

Julies tilbakemelding etter runde 2 er fulgt. Forelesningen er ikke klar for godkjenning. Restpunktene står under «Ikke gjort ennå».

**Nodetilstander og farger (følger godkjent lec8-slide-sim):**
- Simuleringene bruker nå den godkjente spilleren og tegnemåten fra `lec8-slide-sim.tsx`: figur til venstre, navigasjon øverst til høyre, hele pseudokoden, variabelpanel og gul forklaringsboks.
- Nodetilstand er algoritmens egen tilstand. Dijkstra: hvit = d = ∞, grå = har estimat d, svart = ferdig med δ. DAG-SP: grå = estimat, svart = behandlet. Bellman-Ford har ingen svarte noder, siden algoritmen ikke har et ferdig-skille.
- Ytre ring: sky for u og indigo for v, samme farger som variabelpanelet og pseudokoden. Ingen av ringene endrer nodefargen.
- Kanter: gul = kanten som sjekkes nå, lilla = forgjengerkant (π), grå = øvrige. Negativ kantvekt er rød.
- d er amber, π er lilla, og kantvektene er mørke. Tallet er rødt bare når vekten er negativ.
- Grå i denne forelesningen er samme grå som i lec8-slide-sim, som er godkjent. GraphBoard (gul for oppdaget) brukes ikke i forelesning 10.
- Den globale paletten og godkjente simuleringer er ikke endret.

**Dijkstra med negativ kant (moteksemplet), hele kjøringen:**
- Alle 35 steg er gått gjennom på desktop (1280 × 900). Kjøringen viser: a tas ut med d = 2, b tas ut med d = 3, a får d = 0 som svart node og π = b, og kanten a → t blir ikke sjekket på nytt. t står derfor med d = 3, mens δ(s, t) = 1 via s → b → a → t.
- Steg 28 viser «a.d = 0, men a er ikke i Q». Steg 29 viser «a er ikke i Q, så DECR-KEY kan ikke kjøres». Siste steg viser avviket og årsaken.

**Visuell kontroll på desktop, med skjermbilde:**
- *Dijkstra (CLRS figur 22.6):* alle 51 steg. Resultatet s 0, t 8, x 9, y 5, z 7 er riktig.
- *Dijkstra med negativ kant:* alle 35 steg. Se over.
- *RELAX:* alle 9 steg. Konkrete tall er satt inn i formelen v.d > u.d + w(u,v), og både oppdatering og ingen-oppdatering er vist.
- *Negativ sykel:* alle 7 steg. Vekten er −2 per runde, og δ(s, b) = −∞.
- *Bellman-Ford (CLRS figur 22.4):* alle 65 steg. Runde 1 gir t 6, y 7. Runde 2 gir x 4, z 2. Runde 3 gir t 2. Runde 4 gir z −2. Resultatet s 0, t 2, x 4, y 7, z −2 stemmer med CLRS. Kontrollrunden endrer ingenting, og return TRUE vises.
- *DAG-Shortest-Paths:* alle 27 steg. Topologisk rekkefølge s, a, b, c, e. Resultatet s 0, a 2, b 5, c 3, e 4. DAG-steg 9, 21 og 24 er kontrollert på nytt.
- *PRINT-PATH:* alle 8 steg. Stien s → y → t → x og utskriften stemmer.
- Skjermbilder som ble tatt for tidlig og viste forrige steg, er tatt om eller kontrollert på nytt med ventetid. Steg 15, 26, 31 og 42 i Dijkstra er kontrollert på nytt.

**Dijkstra og Prim:** Dijkstra og Prim er skilt i tema 5. Nøkkelen i Prim er kantvekten, og nøkkelen i Dijkstra er total vei d. Begge bruker prioritetskø, med samme kjøretid O(E lg V) med binær haug.

**Faglig kontroll mot pensumheftet (J1–J11 og Z1–Z10):** Pensumheftet, side 21 og «Læringsmål for hver algoritme», er lest. J3 er rettet: korteste enkle vei finnes alltid, men kan ikke finnes i polynomisk tid når negative sykler finnes (med mindre P = NP). Det er et pensumfakta som manglet i runde 2.

**Dekningstabell (oppdatert):**

| Mål | Dekket i | Status |
|---|---|---|
| J1 Varianter | Tema 1 | Dekket |
| J2 Struktur, δ og v.d | Tema 1 og 2 | Dekket |
| J3 Korteste enkel vei og negative sykler | Tema 1 | Dekket, rettet denne runden |
| J4 Reduksjon til lengste enkle vei | Tema 1 | Dekket (tekst) |
| J5 Korteste-vei-tre | Tema 2 og 6 | Dekket, med PRINT-PATH |
| J6 RELAX | Tema 2 | Dekket, med sim |
| J7 Egenskaper | Tema 2 | Dekket i tekst. Konvergens og stikonvergens har ingen egen sim |
| J8 Bellman-Ford | Tema 3 | Dekket, med sim og Θ(VE) |
| J9 DAG-SP | Tema 4 | Dekket, med sim og Θ(V + E) |
| J10 DAG-SP og DP | Tema 4 | Dekket i tekst |
| J11 Dijkstra med Fibonacci-haug | Tema 5 | Dekket. Fibonacci-mekanikk er ikke pensum |
| Z1 Definisjon | Tema 1 og algoritmebanken | Dekket |
| Z2 Tilleggskrav | Tema 1 og algoritmebanken (forutsetninger) | Dekket |
| Z3 Trinn for trinn | Alle sim | Dekket |
| Z4 Korrekthetsbevis | Algoritmebanken (korrekthet) | Delvis. Formelle bevis er ikke lagt i fordypningsbokser |
| Z5 Styrker og svakheter | Tema 6 | Dekket |
| Z6 Kjøretider | Tema 3, 4, 5 | Dekket |
| Z7 Prioritetskø og π-tabell | Sim og tabeller | Dekket |
| Z8 Minnerepresentasjon | Algoritmebanken (minnebruk) | Delvis |
| Z9 Input | Algoritmebanken | Dekket i banken. Ikke eget avsnitt på temasidene |
| Z10 Output | Algoritmebanken | Dekket i banken. Ikke eget avsnitt på temasidene |

**Nettundersøkelse (kun delvis, dokumentert):**
- *VisuAlgo SSSP* (visualgo.net/en/sssp): siden lastes og viser grafen og menyen. Dijkstra-knappen åpnet en grafeditor i stedet for å kjøre algoritmen. Den interaktive kjøringen er ikke studert.
- *USFCA Galles, Dijkstra* (cs.usfca.edu/~galles/visualization/Dijkstra.html): kjørt fra vertex 0. Tabellen har kolonnene Vertex, Known, Cost og Path, og cost-kolonnen markeres ved «Finding Cheapest Unknown Vertex». Dette samsvarer med Q, S, d og π i temaet.
- *USFCA Galles, Bellman-Ford:* lenken gir 404. Ingen annen kilde er studert for Bellman-Ford i denne runden.
- DAG-SP er ikke studert i nettleseren i denne runden.

**Ikke gjort ennå (blokkerer godkjenning):**
- Nettundersøkelsen er ufullstendig, se over. Bellman-Ford og DAG-SP er ikke sammenlignet med en ekstern visualisering.
- Responsiv kontroll på 375 px (mobil) og 768 px (nettbrett), og kontroll med sidepanelet lukket, er ikke gjort.
- Layoutkravet om at hele simuleringen er synlig samtidig på 1280 × 900 er bare delvis kontrollert. Kanttallene i CLRS-grafen i Dijkstra ligger tett, og noen av dem står nær linjer. Det bør vurderes.
- Z4-bevisene er ikke lagt inn som fordypning i temasidene. Det gjenstår.
- Temasidene og eksamensrepetisjonen er ikke gjennomgått etter endringene i simuleringene. Øving og eksamen er ikke gjennomgått, og det er riktig etter instruksen.
- Algoritmebanken er endret for Dijkstra, Bellman-Ford, DAG-SP, RELAX og PRINT-PATH. Resten er ikke gjennomgått på nytt.

**Teknisk:** `eslint` på forelesning 10 og algoritmebanken gir ingen feil. `tsc -b` er uten feil. `npm test` gir 100/100. `vite build` bygger. Importsykluser er 0 (node-skript over 67 filer).

## Status: forelesning 10, runde 4 (2026-11-29, ikke godkjent ennå)

Julies bestilling etter runde 3 er fulgt, med de begrensningene som står under «Ikke gjort ennå».

**Nettundersøkelse:**
- *VisuAlgo SSSP, Bellman-Ford* (visualgo.net/en/sssp): kjørt fra vertex 0. Avstander skrives under nodene, nodene blir blå når de har fått et estimat, og trekanten (π-kantene) markeres i rødt. Pseudokoden har en markert linje. Visualiseringen samsvarer med vårt valg: avstand under node, forgjengerkant og aktiv linje.
- *VisuAlgo SSSP, DP(s) (DAG-SP):* kjørt. Nodene behandles i topologisk rekkefølge, π-kantene er røde, øvrige kanter er grå, og den aktive kanten er mørk. Dette samsvarer med vår bruk av svart for behandlet node og gul for aktiv kant.
- *USFCA Galles, Dijkstra* (kjørt i runde 3): tabellen med Known, Cost og Path samsvarer med S, d og π.
- *USFCA Galles, Bellman-Ford:* lenken gir 404, og siden finnes ikke i indeksen over algoritmer. Ikke brukt.
- Vi har ikke brukt Algorithm Visualizer. Det er ikke nødvendig, siden VisuAlgo dekker begge algoritmene.

**Faglig kontroll:**
- *Z4-bevis i fordypningsbokser (klassen `fl-fold`, som i forelesning 7 og 8):*
  - Tema 2: estimatet er en øvre grense, $v.d \ge \delta(s, v)$, med induksjon over RELAX-kallene.
  - Tema 3: korrekthet for Bellman-Ford. Lemma etter $i$ runder for alle noder med korteste vei på høyst $i$ kanter. Negativ sykel som kan nås fra $s$ gir FALSE, fordi summen rundt sykelen blir $0 \le \sum w < 0$. Ingen negativ sykel gir TRUE.
  - Tema 4: korrekthet for DAG-SP ved topologisk rekkefølge. Her brukes ikke fortegnet på vektene.
  - Tema 5: korrekthet for Dijkstra med invariant og motsigelse. Steget $\delta(s,y) \le \delta(s,u)$ bruker at kantene er ikke-negative. Det er her negative kanter bryter argumentet.
- *Korteste enkle vei og negative sykler (J3):* tre tilfeller er skrevet presist. $\delta = \infty$ hvis $v$ ikke kan nås. $\delta = -\infty$ hvis en sti fra $s$ til $v$ går gjennom en negativ sykel. Ellers er $\delta$ endelig. Korteste enkle vei finnes alltid, men kan ikke finnes i polynomisk tid når negative sykler finnes (med mindre P = NP). Noder som ikke kan nås fra $s$, påvirkes ikke av en negativ sykel.
- *Forutsetninger og kjøretider:* Bellman-Ford har ingen forutsetning om vektene, men d er riktig bare når ingen negativ sykel kan nås fra $s$. DAG-SP krever DAG. Dijkstra krever $w \ge 0$. Kjøretidene er Θ(VE), Θ(V + E) og O(E lg V) med binær haug, og O(V lg V + E) med Fibonacci-haug. Alle er kontrollert mot utledningene.
- *Relaksasjon og farger:* relaksasjonsforklaringen viser nå hvor hvert tall kommer fra, for eksempel `v.d = ∞ > u.d + w = 0 + 5 = 5? Ja`. Variablene u, v, s, d, Q og S får samme farge i forklaringene som i grafen, variabelpanelet og pseudokoden.
- *Dijkstra og Prim:* forskjellen er i nøkkelen. Prim bruker kantvekten $w(\pi(v), v)$, og Dijkstra bruker total vei $v.d = u.d + w(u, v)$. Begge bruker prioritetskø og samme kjøretid, men Prim finner et minimalt spenntre og Dijkstra et korteste-vei-tre.
- *Dekningstabell:* J1–J11 er dekket. Z1–Z7 er dekket. Z4 er nå dekket i fordypningsboksene. Z8, Z9 og Z10 er dekket i algoritmebanken, men ikke som eget avsnitt på temasidene.

**Visuelle rettelser (Dijkstra-grafen og alle simuleringer):**
- Kantvekter er flyttet 22 enheter ut fra kantlinjen (tidligere 18). Kantvekten `7` for z → s er plassert på 35 % av kanten, på den siden som er fri. Kantvekten `3` for y → t er plassert på 30 % på motsatt side. Skriften er større (17 enheter), slik at tallene er lesbare.
- Desktop: alle kantvekter står utenfor linjene. Den ene nære kontakten er tallet `3` ved `d=∞` for node y, med ca. 13 px avstand.
- Pilspisser har samme farge som kanten, og markerings- og stiltekst er samme i alle simuleringer.
- Den gule boksen har fast høyde 110 px.
- Berørte steg er kontrollert på nytt etter endringene: Dijkstra steg 11, 13, 31 og 36 (etiketter og banner), negativ kant steg 22, RELAX steg 2.

**Responsivt (kontrollert med sidepanel lukket):**
- Nettbrett 768 px: ingen horisontal overflow. Figur til venstre, pseudokode til høyre.
- Mobil 375 px: ingen overflow, elementer under hverandre, knapper synlige.

**Ikke gjort ennå (blokkerer godkjenning):**
- Kantvekten `3` ligger ca. 13 px fra `d=∞` for node y. Dette kan forbedres.
- Responsiv kontroll er gjort bare på simuleringer, ikke på temasidene som helhet.
- Temasidene er ikke lest på nytt etter denne runden, og det samme gjelder algoritmebanken og eksamensrepetisjonen. Bare sidene som berøres er gjennomgått.
- Øving og eksamen er ikke gjennomgått. Det er riktig etter instruksen.

**Teknisk:** eslint på forelesning 10 og algoritmebanken er uten feil. `tsc -b` er uten feil. `npm test` gir 100/100. `vite build` bygger. Importsykluser er 0 (node-skript over 67 filer).

## Status: forelesning 10, RELAX-simulering (2026-11-29, sendt til godkjenning)

RELAX er bygget om på nytt etter Julies tilbakemelding. Insertion-Sort brukes for pedagogiske prinsipper, ikke for arrayillustrasjonen. Bare RELAX er endret. De andre simuleringene er ikke endret.

- Grafen er hovedillustrasjonen. Elementbokser, rader og historikk er fjernet.
- Ett eksempel: a er 5, b er 10 og kanten a → b har vekt 2. Simuleringen følger de tre linjene i RELAX-pseudokoden: sammenligning (10 > 5 + 2, 10 > 7, Ja), oppdatering av avstand (b.d = 5 + 2 = 7), og oppdatering av forgjenger (b.π = a).
- Ett eksempel uten oppdatering: s → b med vekt 10 (7 > 0 + 10, 7 > 10, Nei).
- Grafen: u er merket sky og v indigo, d-verdiene er oransje, π er lilla, kanten som undersøkes er gul, og gammel og ny vei er tydelig (gammel π-kant grå, ny lilla).
- Variabelpanelet: én linje per variabel, med en kort forklaring (noden vi kommer fra, noden vi undersøker, kantvekten, avstanden til u, gjeldende avstand til v, forgjengeren til v).
- Kontrollert: alle seks steg er sjekket på desktop med skjermbilde. Nettbrett (768 px) og mobil (375 px) har ingen horisontal overflow.

Lint, tsc, `npm test` (100/100), `vite build` og importsykluser (0) er grønne.

## Status: forelesning 11 (korteste vei fra alle til alle)

Kilder: pensumheftet 2026 (K1–K3, Z1–Z10, kap. 23.1–23.2), lysarkene `forelesn11_kort` (109 PDF-sider, alle sider gjennomgått som kontaktark, og pseudokodene kontrollert på bilde), og eksamenskortene for forelesning 11 (eksamen 2023 des., 2024 des., 2024 aug.). Øvings- og eksamensgjennomgangen er utsatt til alle 14 forelesningene er ferdige, jf. instruksjonen.

| Mål | Dekket i | Merknad |
|---|---|---|
| K1 Forgjengerstruktur (PRINT-ALL-PAIRS-SHORTEST-PATH) | Tema 4 | Pseudokode fra lysark 146–148 (PDF), simulering |
| K2 Floyd-Warshall | Tema 3 | FLOYD-WARSHALL og FLOYD-WARSHALL' fra lysark 127–141, simulering |
| K3 Transitiv lukning | Tema 5 | TRANSITIVE-CLOSURE og TRANSITIVE-CLOSURE' fra lysark 61–66, simulering |
| Z1–Z6 for algoritmer | Problem, forutsetninger, trinnvis utførelse, korrekthet, styrker og svakheter (tema 6), kjøretid i egen tabell | |
| Z7–Z8 for datastrukturer | Matrisene W, D, Π og T (tema 1 og 2) | |
| Z9–Z10 for problemer | Input (W, G) og output (D, Π, T) i tema 1 og 5 | |

**Pensum som ikke er med:** Johnsons algoritme og revekting er ikke i pensum for forelesning 11 (kap. 23 er bare innledningen og 23.2). De er derfor utelatt. Lysarkene nevner ikke Johnson.

**Pseudokode kontrollert mot lysarkene (PDF-sider):**
- TRANSITIVE-CLOSURE(G, n): PDF 66–67. Linje 1–12 er kontrollert på bilde.
- TRANSITIVE-CLOSURE'(G, n): PDF 62–63. Linje 1–6 er kontrollert på bilde.
- FLOYD-WARSHALL(W, n): PDF 73–80. Linje 1–7 er kontrollert på bilde.
- FLOYD-WARSHALL'(W, n): PDF 91–93. Linje 1–8 er kontrollert på bilde.
- PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j): PDF 97–99. Linje 1–6 er kontrollert på bilde.

**Eksempler:**
- FLOYD-WARSHALL: fire noder, med kantene 1→2 (3), 1→4 (7), 2→1 (8), 2→3 (2), 3→1 (5), 3→4 (1), 4→1 (2). Resultat D(4): rad 1 = 0 3 5 6, rad 2 = 5 0 2 3, rad 3 = 3 6 0 1, rad 4 = 2 5 7 0. Verdiene er kontrollert for hånd.
- PRINT: stien fra 1 til 3 er 1 → 2 → 3, med lengde 3 + 2 = 5.
- Negativ sykel: tre noder, med sykelen 1 → 2 → 1 med vekt −2. Resultat d₁₁ = −2 < 0.
- Transitiv lukning: fire noder, med kantene 1→2, 2→3 og 4→2. Resultat T: rad 1 = 1 1 1 0, rad 2 = 0 1 1 0, rad 3 = 0 0 1 0, rad 4 = 0 1 1 1.
- Lysarkets eget eksempel med fem noder (D og Π, lysark 97–103) er ikke brukt i simuleringene. Det er bare vist som tabell i lysarkene.

**Endringer i denne gjennomgangen:**
- `lec11-sim.tsx` er skrevet om. FW_CODE, FWP_CODE, PRINT_CODE, TC_CODE og TCP_CODE følger lysarkene. Matrisene vises med fargede celler: gul for (i, j), blå for (i, k), oransje for (k, j) og grønn for en endring. Det er laget simuleringer for Floyd-Warshall (D(k) per k), Floyd-Warshall' (D og Π), utskrift av stien, negativ sykel og transitiv lukning.
- `lec11.tsx` er beholdt med syv temaer: 1 Én node eller alle par, 2 Hva betyr i, j og k?, 3 Floyd-Warshall, 4 Forgjengermatrise og utskrift, 5 Transitiv lukning, 6 Kjøretid, plass og begrensninger, 7 Eksamensrepetisjon. Eksamenskortene står i temaene de tilhører i kortfilen: `e24d-18` (3), `e24a-15` (5) og `e23d-12` (6).
- `algoritmebanken.tsx`: Transitive-Closure bruker `TCP_CODE`. Den gamle `TC11_CODE` er fjernet.

**Sammenligning av all-pairs-metodene (lysark 61–62):**
- Dijkstra n ganger med tabell: O(V³ + VE), forutsetter kanter ≥ 0.
- Dijkstra n ganger med binærhaug: O(VE lg V), forutsetter kanter ≥ 0.
- Bellman-Ford n ganger: Θ(V²E), tåler negative kanter.
- Floyd-Warshall: Θ(V³), tåler negative kanter. Forutsetning: ingen negative sykler.

**Verifisering:**
- Nettleser: alle sju temaene rendrer uten konsollfeil. Floyd-Warshall, Floyd-Warshall', utskrift, negativ sykel og transitiv lukning er kjørt, og resultatene er som over.
- Responsivitet: på 375 px er det ingen horisontal sidescroll i noen av temaene.
- Build: bestått. Lint av F11-filene og algoritmebanken: ingen feil eller advarsler. Tester: 100 bestått.

**Åpne punkter i forelesning 11:**
- Diagonalsjekken d_ii < 0 er fjernet i sluttkontrollen, fordi den ikke er pensum.
- Øvingsoppgaver og eksamenskort er ikke gjennomgått punktvis. Det gjøres etter forelesning 14.
- Simuleringene for Floyd-Warshall og transitiv lukning har 60–70 steg. Ytelsen på mobil er ikke målt.

## Status: forelesning 12 (maksimal flyt)

Kilder: pensumheftet 2026 (L1–L13, Z1–Z10, kap. 24.1–24.3), lysarkene `forelesn12_kort` (239 PDF-sider, alle sider gjennomgått som kontaktark), og eksamenskortene for forelesning 12. Øvings- og eksamensgjennomgangen er utsatt til alle 14 forelesningene er ferdige, jf. instruksjonen.

| Mål | Dekket i | Merknad |
|---|---|---|
| L1 Flytnett, flyt og maks-flyt-problemet | Tema 1 | Kapasitet, kilde, sluk, flytbevaring, flytverdi |
| L2 Antiparallelle kanter, flere kilder og sluk | Tema 1 og 2 | Ny node på den ene kanten, superkilde og supersluk |
| L3 Restnettet | Tema 2 | c_f(u, v) med formelen fra lysark 154–157 |
| L4 Oppheve (cancel) flyt | Tema 2 | Bakoverkanten og flyt som opphæves |
| L5 Forøkende sti | Tema 2 | Flaskehalsen |
| L6 Snitt, snittkapasitet | Tema 5 | Definisjon av c(S, T), netto flyt over snitt |
| L7 Maks-flyt/min-snitt-teoremet | Tema 5 | Lemma 24.4 og Korollar 24.5, og teoremet |
| L8 Ford-Fulkerson-metoden og Ford-Fulkerson | Tema 3 | Pseudokode fra lysark 172–181, simulering |
| L9 Edmonds-Karp | Tema 4 | Ford-Fulkerson med BFS, simulering, O(VE²) |
| L10 Minimalt snitt fra Ford-Fulkerson | Tema 5 | S er noder som kan nås fra s i restnettet |
| L11 Maksimum bipartitt matching | Tema 6 | Reduksjon med kapasitet 1, simulering |
| L12 Heltallsteoremet | Tema 3 | Heltallig flyt når kapasitetene er heltall (Teorem 24.10) |
| L13 Reduksjoner til maks-flyt | Tema 6 | Ferieplan, bildesegmentering, veisperring, baseball-eliminasjon |
| Z1–Z6 for algoritmer | Problem, forutsetninger, trinnvis utførelse, korrekthet, styrker og svakheter, kjøretid i tema 7 | |
| Z7–Z8 for datastrukturer | Restnettet G_f og flytmatrisen | |
| Z9–Z10 for problemer | Input (G, s, t, c) og output (f, S, T) | |

**Pseudokode kontrollert mot lysarkene (PDF-sider):**
- FORD-FULKERSON-METHOD(G, s, t): PDF 172–176 (linje 1–4). Bekreftet på bilde.
- FORD-FULKERSON(G, s, t): PDF 177–181 (linje 1–9). Bekreftet på bilde.
- EDMONDS-KARP: lysarkene nevner den som Ford-Fulkerson med BFS (PDF 176, «Om vi bruker BFS: Edmonds–Karp»). Det finnes ingen egen pseudokode på lysarkene. Vi bruker derfor FORD-FULKERSON med linje 3 som BFS-korteste sti (CLRS 24.2, og «Flett inn BFS» på PDF 183). Dette er en avledning, og det er merket i forelesningen.

**Eksempler:**
- Ford-Fulkerson med uheldige stier: fire runder, med stiene s a b t, s b a t, s a t og s b t. Maks-flyt 4. Minimalt snitt s–a, s–b.
- Edmonds-Karp på 4 noder: to runder, med stiene s a t og s b t. Maks-flyt 4.
- CLRS-nettverket (6 noder): maks-flyt 23. Minimalt snitt med S = {s, v1, v2, v4}, og kantene v1–v3 (12), v4–v3 (7) og v4–t (4). Kapasitet 23.
- Bipartitt matching: tre og tre noder, med flyt 1 på hver kant i matchingen.

**Endringer i denne gjennomgangen:**
- `lec12-sim.tsx`: FF_A_CODE er lysarkenes FORD-FULKERSON (linje 1–9). EK_CODE er Edmonds-Karp som avledning av FF. Kjøringene bruker de nye linjenumrene: 1–2, 3, 4 og 5–8.
- `lec12.tsx`: PseudoBlock for FORD-FULKERSON-METHOD og FORD-FULKERSON er lagt inn. Lemma 24.4 og Korollar 24.5 er lagt inn i snitt-temaet. Hopcroft-Karp er tatt ut, fordi det ikke er pensum. Baseball-eliminasjon er lagt inn som reduksjon fra lysarkene. Kjøretidsderivasjonen for Edmonds-Karp bruker de nye linjene.
- Eksamenskortene er ikke endret. Plasseringen i temaene er beholdt.

**Utelatt med begrunnelse:**
- Dualitet og primal-dual-metoden (lysark 7–8 og 117). Ikke pensum (TDT4125).
- Hopcroft-Karp. Nevnes bare i en lysark-kommentar, og er ikke pensum.
- Kidney-donasjon som NP-hardt problem (lysark 236–239). Hører til forelesning 13.

**Verifisering:**
- Nettleser: Ford-Fulkerson med uheldige stier gir 4 runder og minimalt snitt s–a, s–b. Edmonds-Karp på 4 noder gir 2 runder. CLRS-nettverket gir maks-flyt 23, med minimalt snitt v1–v3, v4–v3 og v4–t.
- Responsivitet: på 375 px er det ingen horisontal sidescroll i noen av de åtte temaene.
- Build: bestått. Lint av F12-filene og algoritmebanken: ingen feil eller advarsler.

**Åpne punkter i forelesning 12:**
- Øvingsoppgaver og eksamenskort er ikke gjennomgått punktvis. Det gjøres etter forelesning 14.
- Edmonds-Karp-pseudokoden er en avledning, siden lysarkene ikke har egen pseudokode for den.
- Bipartitt matching er bare kontrollert mot lysarkene og pensum 24.3, ikke mot øving 12.

## Status: forelesning 13 (NP-kompletthet)

Kilder: pensumheftet 2026 (læringsmål M1–M12, pensum kap. 34.1–34.3 og appendiks B.2), lysarkene `forelesn13.pdf` (242 PDF-sider, alle sider gjennomgått som kontaktark, og pseudokoden lest på bilde), og eksamenskortene for forelesning 13. Øvings- og eksamensgjennomgangen er utsatt til alle 14 forelesningene er ferdige.

| Mål | Dekket i | Merknad |
|---|---|---|
| M1 Koding (encoding) av en instans | Tema 3 | Nabomatrise som bitstreng, input-størrelse i bits |
| M2 Binært ryggsekkproblem er ikke polynomisk | Tema 3 | Θ(nW), W med lg W bits. Appendiks E i pensumheftet |
| M3 Konkrete og abstrakte problemer | Tema 3 | Encoding må velges før kjøretid kan måles |
| M4 Beslutningsproblemer som formelle språk | Tema 2 | L = mengden av instanser med svar ja |
| M5 Klassene P, NP og co-NP | Tema 2 og 5 | Sertifikat, verifikasjon og komplement |
| M6 Reduksjon som relativ vanskegrad | Tema 4 | Retningen og de to konsekvensene. HAM-CYCLE ≤P LONG-PATH |
| M7 NP-hardhet og NP-kompletthet | Tema 5 og 7 | Definisjonene fra lysark 130 og 171 |
| M8 Søk, beslutning og optimering | Tema 1 | Tre typer problemer og HAS-SHORT-PATH |
| M9 Konvensjonell hypotese om P, NP og NPC | Tema 5 og 7 | Kjent og åpent. Ingen har bevist P = NP eller P ≠ NP |
| M10 Terskling begge veier | Tema 1 | Optimering til beslutning, og beslutning til optimering med binærsøk |
| M11 Søk og beslutning begge veier | Tema 1 og 7 | FIND-PATH-variantene og fire steg for NPC-søk |
| M12 Beviset for CIRCUIT-SAT er NP-komplett | Tema 6 | Ideen i Cook-Levin med figur. Detaljene er ikke nødvendige |
| Z1–Z10 | Strukturelt kontrollert, se samlet sluttkontroll | Ingen punktvis gjennomgang |

**Pseudokode kontrollert mot lysarkene (PDF-sider):**
- HAS-SHORT-PATH(G, u, v, k): side 25 (linje 1–2). Bekreftet på bilde.
- VERIFY-SHORT-PATH og VERIFY-LONG-PATH: side 115 (linje 1–8). Bekreftet på bilde.
- HAS-HAM-CYCLE(G): side 69 (linje 1–6). Bekreftet på bilde. Etter linje 2 har G én node mer, så k = |G.V| − 1 blir 7 i eksemplet.
- FIND-PATH(G, s, t, k): side 173 (linje 1–4). FIND-SHORTEST-PATH(G, s, t): side 174. FIND-SHORTEST-WEIGHTED-PATH(G, w, s, t): side 176 (linje 1–9). FIND-PATH(G, s, t): side 178 (linje 1–6). Bekreftet på bilde.
- HAS-LONG-PATH(G, u, v, k): lysarkene viser ingen kode, bare en grå blokk (side 70). Behandles som svart boks.
- CIRCUIT-SAT: lysarkene har ingen pseudokode, bare navnet Is-Satisfiable(C) (side 191).

**Eksempler:**
- Graf G fra lysark 69: 7 noder, med hamiltonsykel 1–2–4–5–7–6–3–1. Brukes i VERIFY-SHORT-PATH (sti 1–2–4–5–7 gyldig, sti 1–2–6–7 ugyldig) og i reduksjonen HAM-CYCLE til LONG-PATH (G' med 1').
- Kretsen y = (x1 og x2) eller ikke x1: ja-instans, med x1 = 0.
- Cook-Levin-figur: x er låst inn i kretsen, y er fri.
- LONG-PATH er NP-komplett: i NP via VERIFY-LONG-PATH, og NP-hard via HAM-CYCLE. Det er den faste fremgangsmåten fra lysark 165 og 180.

**Endringer i denne gjennomgangen:**
- `lec13.tsx` er skrevet om. Tidligere klikk-eksempel, komplement-reduksjon (klikk til stabil mengde) og stoppeproblem-eksempel er tatt ut. Klikk er ikke på lysarkene for forelesning 13, og det er ikke et læringsmål her. Stoppeproblemet er ikke pensum.
- Tegningen for P, NP, co-NP og NP-hard er beholdt, med tydelig merknad om at dette er den vanlige tegningen, og at ingen vet om den stemmer.
- Ny figur: Cook-Levin-idéen. Ny tabell: fast fremgangsmåte for NP-kompletthet, med LONG-PATH som eksempel.
- Snubletråden fra pensum er med: «Om vi vil vise at X er vanskelig, må vi redusere til X!»
- `algoritmebanken.tsx`: CLIQUE (forelesning 13) er tatt ut, fordi klikk ikke er på lysarkene for forelesning 13. Den ligger i oversikten for forelesning 14, og det rettes når forelesning 14 gjennomgås. CIRCUIT-SAT har ikke lenger pseudokode eller simulering, fordi den tidligere koden ikke finnes på lysarkene. Nye oppføringer: HAS-SHORT-PATH, VERIFY-SHORT-PATH og HAS-HAM-CYCLE, med pseudokode fra lysarkene. Simuleringene for VERIFY-SHORT-PATH og HAM-CYCLE ligger i forelesningen, ikke i algoritmebanken. Algoritmebanken viser pseudokoden bare når det ikke finnes en simulering.
- `eksamen`-kortene er ikke endret. Plasseringen i temaene er beholdt: o2b-4 (tema 2), e24a-9 (tema 3), e24d-13 (tema 5), e26a-12 (tema 7).

**Utelatt med begrunnelse:**
- Kidney-donasjon som NP-hardt problem (lysark 56–58). Det er motivasjon, ikke pensum for denne forelesningen.
- Reduksjonen MATCH til HAM-CYCLE (lysark 75–83). Lysarkene viser den som eksempel, men den er ikke et læringsmål.
- Stoppeproblemet som NP-hardt eksempel. Ikke pensum.
- Lysark 142 om Karp-reduksjoner til det tomme språket. Ikke et læringsmål.

**Verifisering:**
- Build: `npx vite build` bestått.
- Lint: `npx eslint` på `forelesning-13` og `algoritmebank`: ingen feil eller advarsler.
- Tester: `npm test`, 100 av 100 bestått.
- Nettleser: alle 8 temaene laster. VERIFY-SHORT-PATH har 10 steg og slutter på ugyldig sertifikat. HAM-CYCLE-reduksjonen har 6 steg og slutter på hamiltonsykelen i G. Ingen nye konsollfeil etter omstart av dev-serveren.
- Responsivitet: på 375 px er det ingen horisontal sidescroll i noen av de åtte temaene.

**Åpne punkter i forelesning 13:**
- Z1–Z10 er ikke kontrollert punkt for punkt for denne forelesningen. Se samlet sluttkontroll.
- Appendiks E er lest i sluttkontrollen (pensumheftet, s. 33–35). Den er i samsvar med tema 3 og 7.
- HAS-LONG-PATH er ikke vist på lysarkene. Vi har ingen kode for den, og den er en svart boks.
- Eksamenskortene og øvingsoppgavene for forelesning 13 er ikke gjennomgått punktvis. Det gjøres etter forelesning 14.
- Eksamenskort e24d-13 har et alternativ som bør vurderes når eksamen gjennomgås: en reduksjon fra X til SUBSET-SUM viser at X ligger under NP-hardt, ikke at X er NP-komplett. Kortet er ikke endret nå.
- CLIQUE ligger fortsatt i oversikten og metadata for forelesning 14. Det må rettes når forelesning 14 gjennomgås.

## Status: forelesning 14 (NP-komplette problemer)

Kilder: pensumheftet 2026 (læringsmål N1–N6, pensum kap. 34.4–34.5), lysarkene `forelesn14.pdf` (153 PDF-sider, alle sider gjennomgått visuelt som kontaktark, og reduksjonene fulgt steg for steg), og eksamenskortene for forelesning 14. Øvings- og eksamensgjennomgangen er utsatt til alle 14 forelesningene er ferdige.

| Mål | Dekket i | Merknad |
|---|---|---|
| N1 NP-kompletthet med én reduksjon | Tema 1 | Bevisoppskriften fire steg, lysark 8–13 |
| N2 De åtte NP-komplette problemene | Tema 1 og 9 | CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP, SUBSET-SUM |
| N3 Bevisideen for hvert problem | Tema 2–7 | Én reduksjon per tema, med steg og en hvorfor-forklaring |
| N4 Binært ryggsekkproblem er NP-hardt | Tema 7 | SUBSET-SUM ≤ knapsack, lysark 150–151. Appendiks E i pensumheftet sier det samme |
| N5 Lengste enkle vei er NP-hardt | Tema 7 og 8 | HAM-CYCLE ≤ LONG-PATH er fra forelesning 13 |
| N6 Reduksjonsstrategier og enkle bevis | Tema 1, 8 og 9 | Fast oppskrift, retning og hvorfor reduksjonen bevarer svaret |
| Z1–Z10 | Strukturelt kontrollert, se samlet sluttkontroll | Ingen punktvis gjennomgang |

**Pseudokode:** Lysarkene har ingen pseudokode for NP-komplette problemer, og det er ikke laget noen her. Tidligere pseudokode for SUBSET-SUM, VERTEX-COVER og HAM-CYCLE var skrevet selv og er fjernet.

**Reduksjonskjeden (lysark, bekreftet på bilde):**
- CIRCUIT-SAT ≤ SAT: lysark 32–40 (én variabel per signal, én ligning per port).
- SAT ≤ 3-CNF-SAT: lysark 48–60 (syntakstre, CNF med sannhetstabell, dummy-variabler).
- 3-CNF-SAT ≤ CLIQUE: lysark 64–72 (én node per literal, kanter mellom ulike ledd unntatt motsatte literaler, k = antall ledd).
- CLIQUE ≤ VERTEX-COVER: lysark 76–87 (komplement, med k' = |V| − k).
- VERTEX-COVER ≤ HAM-CYCLE: lysark 91–119 (widgets, nabolister og selektorer). Forklart som idé; gadgetene er ikke gjengitt i detalj.
- HAM-CYCLE ≤ TSP: lysark 124–128 (kostnad 0 for kanter i G, 1 ellers, k = 0).
- 3-CNF-SAT ≤ SUBSET-SUM: lysark 133–148 (tabellen er gjengitt, med eksempelformelen fra lysark 136–148).
- SUBSET-SUM ≤ binært ryggsekkproblem: lysark 150–151.

**Eksempler:**
- Graf G med 6 noder fra lysark 83: klikken {1, 2, 4, 5} gir nodedekket {3, 6} i Ḡ, med k' = 6 − 4 = 2.
- Formelen (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3): gir 9 noder og k = 3. Klikken {¬x2, x3, x3} gir x2 = 0, x3 = 1.
- Formelen (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3): tabellen med 14 tall og t = 1114444. Tilordningen x1 = 1, x2 = 0, x3 = 1 gir summen t. Tabellen beregner summen av de valgte radene, og den viser at de stemmer med t.
- Graf G fra forelesning 13, med hamiltonsykel 1–2–4–5–7–6–3–1. Den brukes i TSP-reduksjonen.
- Lite SUBSET-SUM-eksempel: S = {1, 2, 4, 7, 9}, t = 12, med 1 + 2 + 9 = 12.

**Endringer i denne gjennomgangen:**
- `lec14.tsx` er skrevet om, med samme ni temaer og eksamenskortene beholdt. Har-Peled-referansen er fjernet, og alle reduksjonene følger lysarkene.
- Ny reduksjonskart-figur. Ny stegvis figur for hver reduksjon, der hvert steg viser det som er gjort.
- Tidligere brute-force-simuleringer (prøv alle tilordninger, prøv alle delmengder osv.) er tatt ut. De var ikke på lysarkene, og de hadde pseudokode som var skrevet selv. `forelesning-12/sim-ekstra.tsx` er ryddet for de fire simuleringene som bare lå der for forelesning 14: SimCircuit, SimSubsetSum, SimVertexCover og SimHamCycle.
- `algoritmebanken.tsx`: CLIQUE er gjenopprettet under forelesning 14, siden klikk er N2. SUBSET-SUM, VERTEX-COVER og HAM-CYCLE har ingen pseudokode og ingen simulering. Beskrivelsene og kjøretidene følger lysarkene. Oppføringen for CIRCUIT-SAT i forelesning 13 er uendret.

**Utelatt med begrunnelse:**
- MIP/MILP-kommentaren på lysark 152. Den er ikke pensum.
- Euklidsk TSP som fun fact (lysark 129). Den er ikke pensum.
- RAM-merknaden på lysark 149 er bare nevnt som snubletråd, ikke utdypet.
- Kidney-donasjon og andre motivasjonseksempler fra forelesning 13 er ikke gjentatt.

**Verifisering:**
- Build: `npx vite build` bestått.
- Lint: `npx eslint` på `forelesning-14`, `forelesning-12/sim-ekstra.tsx` og `algoritmebank`: ingen feil eller advarsler.
- Tester: `npm test`, 100 av 100 bestått.
- Nettleser: alle ni temaene laster uten konsollfeil. Stegvis CLIQUE-reduksjon går til steg 4 av 4. Tabellen for SUBSET-SUM viser at sumraden stemmer med t. VERTEX-COVER → HAM-CYCLE og HAM-CYCLE → TSP går til siste steg. Algoritmebanken for CLIQUE, SUBSET-SUM og HAM-CYCLE viser riktig innhold, og pseudokode vises bare der det finnes lysarkkode.
- Responsivitet: på 375 px er det ingen horisontal sidescroll i noen av de ni temaene. Reduksjonskartet er kontrollert på telefonbredde, og etikettene ligger utenfor boksene.

**Åpne punkter i forelesning 14:**
- Z1–Z10 er ikke kontrollert punkt for punkt for denne forelesningen. Se samlet sluttkontroll.
- Appendiks E er lest i sluttkontrollen. N4 dekkes av SUBSET-SUM-reduksjonen på lysark 150–151, og appendiks E sier det samme.
- Eksamenskortene og øvingsoppgavene for forelesning 14 er ikke gjennomgått punktvis. Det gjøres etter at de andre forelesningene er ferdige. Kortene som er koblet til forelesning 14, er uendret.
- Eksamensoppgavene for forelesning 14 har fasit fra løsningsforslagene, og de er ikke kontrollert mot de nye reduksjonsforklaringene.

## Status: forelesning 2b (problemer og reduksjoner, støttestoff, 2026-11-28)

Kilder: pensumheftet appendiks B.1 (B6, B7, og eksemplene Unique, Solve-X, Get-Rich-Quick og Solve-TSP), lysarkene `forelesn02b.pdf`
(tekst for alle 160 sider, og sidene 41–49 om CLIQUE, 52–80 om reduksjoner og 3:3 om dekomponering og løkkeinvarianter), og øving 2b spørsmål 9
(INDEPENDENT-SET → CLIQUE). Grafen og k = 2 i simuleringen er hentet fra øvingen. Løsningsforslaget til øving 2b er ikke funnet lokalt.

| Mål | Dekket i | Merknad |
|---|---|---|
| B6 Søk-, beslutnings- og optimeringsproblemer | 2b: tema 1 | Fire typer, instans og algoritme, verifikasjon |
| B7 Typer reduksjoner | 2b: tema 2 | Turing, Cook, Karp og Levin, og forholdet mellom dem |
| A7, C1, M6 | 2b: tema 3 | Dekomponering og løkkeinvarianter |

**Rettet i denne runden:**
- *Typer reduksjoner:* Turing manglet i tabellen. Den er lagt til, og Cook er definert som polynomisk Turing-reduksjon (B.1).
  Levin-raden sier at løsningen for Y oversettes tilbake til en løsning for X.
- *Problem, instans og algoritme:* forklart med en figur i tema 1 før fire typer problemer.
- *Reduksjonsfiguren er bygd om* (`forelesning-02b/lec2b-reduksjon-sim.tsx`). G og G′ har samme nodeplassering, så bare kantene endres.
  Stiplede linjer er par uten kant i G. Lilla er mengden S vi prøver, og grønn er klikken i G′. Steget med S = {0, 1} viser hvorfor reduksjonen fungerer:
  svaret er det samme i begge grafene. Det er ingen legende, og fargene forklares i den gule boksen. Layouten følger Insertion-Sort.
- *Reduksjonen i tema 2:* en flytfigur viser instans x → f(x) → løser for Y → svar for x. Den står under 600 px som vertikal flyt.
- *Fjernet:* setningen «Turing- og Levin-reduksjoner trenger ikke til eksamen», fordi B7 krever at de forstås. Duplisert forklaring («Lås og kiste» og «Poenget») er samlet.
  To av de fire pseudokodeblokkene om vanskegrad er fjernet. De to som står igjen (LØS-ENKELT-PROBLEM og LØS-VANSKELIG-PROBLEM) er fra lysarkene.
- *Algoritmebanken:* oppføringen «Reduksjoner (Karp, Cook og Levin)» lister nå Turing, Cook, Karp og Levin. Den bruker samme simulering.

**Kontroll i nettleseren (2026-11-28):**
- Simuleringen er gått steg for steg (7 steg) på 375, 768 og 1280 px. Steg 4, 6 og 7 er kontrollert visuelt.
- Temasidene 1–5 er lastet på 375 px uten sideoverløp. Tema 2 er også sjekket på 768 og 1280 px.
- Algoritmebanken: oppføringen viser den nye simuleringen.
- `npm test` (100 tester), `npm run build` og eslint for 2b er grønne.

**Gjenstår (ikke gjort):**
- Øving 2b (tema 4) og eksamenskortene for forelesning 2b er ikke lest på nytt i denne runden. De ble kontrollert tidligere.
- Dekomponering med Insertion-Sort og selection-sort har bare tekst og skjema, ikke steg-for-steg-simulering. Det er et valg, fordi forelesningen er støttestoff.
- Julie må godkjenne forelesning 2b før forelesning 3 starter.

## Samlet faglig sluttkontroll (2026-11-28)

Sluttkontrollen er gjort etter at alle 14 forelesningene var gjennomgått. Den rettet bare faktiske faglige feil, manglende pensum og unødvendig fagstoff. Kildegjennomgang som allerede var dokumentert, er ikke gjentatt. Eksamens- og øvingsoppgaver, teknisk opprydding og publisering er ikke gjort, jf. instruksjonen.

**Pensumkilder brukt:**
- `pensumhefte.pdf` i `3.semester/Algdat` (dato 21. aug.). Appendiks E («Ryggsekkproblemet», s. 33–35) og appendiks F og G er lest. Appendiks E finnes, og er ikke mangelfullt slik vi tidligere skrev.
- Lysarkene for alle 14 forelesningene, som dokumentert i de enkelte statusseksjonene.
- CLRS-teksten (`book/all.txt`) der det er nødvendig: Greedy-Activity-Selector (kap. 15.1), Floyd-Warshall (kap. 23.2).

**Z1–Z10 (læringsmål for hver algoritme, datastruktur og problem):**

| Forelesning | Z1–Z6 algoritmer | Z7–Z8 datastrukturer | Z9–Z10 problemer | Status |
|---|---|---|---|---|
| 1 | Tema 1 og 3 | – | Tema 1 | Punktvis kontrollert (statusseksjon) |
| 2a | Operasjonene i tema 1–5 med kjøretid i algoritmebanken | Tema 1–5: representasjon i minnet | Input og output i tema 1–5 | Strukturelt kontrollert |
| 2b | Reduksjon som algoritme: tema 2 | – | Tema 1 (problemtyper) og tema 2 | Strukturelt kontrollert |
| 3 | Tema 3–6: Bisect, Merge-Sort, Quicksort, master | – | Input og output i tema 3–5 | Strukturelt kontrollert |
| 4 | Tema 1–6 med forutsetninger og kjøretidsutledninger. Sammenligningstabellen i tema 8 gir styrker og svakheter | – | Input og output i tema 1 og 4 | Strukturelt kontrollert, med Z5 i tema 8 |
| 5 | Tema 2–5: korrekthetsinvariant for BUILD-MAX-HEAP og Heapsort, sammenligning, kjøretid | Tema 1–4: heap i tabell, BST i noder | Input og output i tema 5 | Strukturelt kontrollert |
| 6–12 | Se statusseksjonene | Se statusseksjonene | Se statusseksjonene | Punktvis kontrollert i hver forelesning |
| 13–14 | VERIFY-SHORT-PATH og reduksjonene: tema 2 og 4–7 | – | Hvert problem har instans og spørsmål, og ja/nei-svar | Strukturelt kontrollert |

«Strukturelt kontrollert» betyr at hver Z-type er dekket av temaene og algoritmebanken, men at det ikke er gjort en ny punktvis gjennomgang i denne sluttkontrollen. Forelesning 2a, 2b og 3 har ingen egen Z-statusseksjon fra tidligere, og det står som åpent punkt under.

**Læringsmål per forelesning (A, B, C, D, E, F, G, H, I, J, K, L, M, N):** Målene er dekket i statusseksjonene for hver forelesning. Sluttkontrollen har ikke gått gjennom alle målene på nytt. Den har bare kontrollert at de dekkes, der statusseksjonene er uklare. N4 og M2 har nå appendiks E som kilde.

**Gadgetene i VERTEX-COVER → HAM-CYCLE:** Ikke tatt med i detalj. Pensumheftet sier: «Merk: Det kreves ikke grundig forståelse av de ulike NP-kompletthetsbevisene. Det viktigste er å skjønne problemene, og at dere får se eksempler på reduksjoner» (lysark 15 og pensum forelesning 14). Forelesningen forklarer ideen med widgets, nabolister og selektorer, og viser hvordan konstruksjonen bevarer svaret. Detaljene i lysark 94–119 er ikke nødvendige.

**Appendiks E:**
- Funnet i `pensumhefte.pdf` og lest.
- KNAPSACK i forelesning 6 følger appendiks E linje for linje.
- KNAPSACK′ følger lysarkene, der det står «let K[0 : n, 0 : W] be a new array». Appendiks E står «new table». Vi har beholdt lysarkets ordlyd, siden pseudokoden skal samsvare med forelesningsslidene.
- Appendiks E stemmer med det som står i forelesning 13 om pseudopolynomisk tid og bit-størrelse, og med forelesning 14 om NP-hardhet for det binære ryggsekkproblemet.

**Rettet i sluttkontrollen:**
- Dokumentasjonen sa at appendiks E mangler. Det er feil. Alle steder der det sto, er rettet.
- Forelesning 11: diagonalsjekken d_ii < 0 for negative sykler er fjernet. Den er ikke pensum. `SimFwNeg` er fjernet. Advarselen står nå som pensumforutsetning: Floyd-Warshall-formelen krever ingen negative sykler.
- Algoritmebanken: lagt til Rekursiv aktivitetsutvelgelse (Rec-Act-Sel) i forelesning 7, og Connected-Components og Same-Component i forelesning 9. Begge har pseudokode fra forelesningene, og de står i pensum (CLRS 15.1 og 19.1).
- Forelesning 13 og 14: appendiks E er referert der ryggsekk nevnes.

**Algoritmebanken:** Sjekket mot algoritmene i pensumet per forelesning. Oppføringer uten egen kode er CIRCUIT-SAT og NP-problemene i forelesning 13–14, der slidene ikke har pseudokode. Pseudokoden i banken er hentet fra forelesningene, som er kontrollert mot slidene i statusseksjonene.

**Eksamensrepetisjonene:** Stikkprøve mot det oppdaterte innholdet, ikke en gjennomgang av alle temaene. Forelesning 13 og 14 er oppdatert i denne økten. Forelesning 11 har ingen referanse til diagonalsjekken etter fjerningen. Ingen gjenværende referanser til Johnson, Hopcroft-Karp, Har-Peled eller klikk i andre forelesninger enn 2b, 11 og 14. Der klikk brukes i 2b, står CLIQUE i lysarkene for forelesning 2b.

**Åpne faglige punkter etter sluttkontrollen:**
- Z1–Z10 for forelesning 2a, 2b og 3 er gjennomgått i runde 2 nedenfor.
- Forelesning 13 og 14: Z1–Z10 er ikke gjennomgått punkt for punkt utover det som står i tabellen over.

**Utsatt etter instruksjonen (ikke gjort):**
- Eksamens- og øvingsoppgavene, inkludert kortet e24d-13 og svaralternativene som er laget for kortene.
- Teknisk opprydding: fire eksisterende lint-advarsler, React-advarsler, døde simuleringer i `lec8-tegning.tsx` og `SimSCC` i `sim-ekstra.tsx`, og måling av ytelse på mobil.
- Publisering, push og merge.

**Verifisering:**
- Build: `npx vite build` bestått.
- Lint: `npx eslint` på algoritmebanken, forelesning 11, 13 og 14: ingen feil eller advarsler.
- Tester: `npm test`, 100 av 100 bestått.
- Nettleser: nye algoritmeoppføringer viser pseudokode og kjøretid. Forelesning 11 laster uten den fjernede simuleringen.

## Samlet faglig sluttkontroll, runde 2 (2026-11-28)

Runden gikk gjennom Z1–Z10 punktvis for forelesning 2a, 2b, 3, 4, 5, 13 og 14, gikk gjennom alle læringsmål for forelesningene, gikk gjennom algoritmebanken mot pensum og slides, og gikk gjennom eksamensrepetisjonene for forelesning 1–14, inkludert 2a og 2b. Vi har rettet faktiske faglige feil, manglende pensum og innhold utenfor pensum. Eksamens- og øvingsoppgaver og teknisk opprydding er ikke gjort.

**Kilder:** `pensumhefte.pdf` (læringsmål, pensumlister og appendiks), lysark for alle forelesninger (sjekket via tekstdump og bilde der det var nødvendig), CLRS-teksten der pensum viser til den. CLRS er brukt for prosedyrer som ikke står på lysarkene: TREE-MINIMUM, TREE-MAXIMUM og TREE-SUCCESSOR (12.2), INORDER-TREE-WALK (12.1), DIRECT-ADDRESS-SEARCH/INSERT/DELETE (11.1), MULTIPOP (16.1).

**Z1–Z10 per forelesning.** Z1–Z6 gjelder algoritmer, Z7–Z8 datastrukturer og Z9–Z10 problemer. Der en Z-type ikke gjelder, står det «–».

| Forelesning | Z1 definisjon | Z2 forutsetninger | Z3 trinnvis (sim/pseudo) | Z4 korrekthet | Z5 styrker/svakheter | Z6 kjøretid | Z7–Z8 datastruktur | Z9–Z10 input/output |
|---|---|---|---|---|---|---|---|---|
| 2a | Tema 2–5 | Tema 4: uniform hashing og statisk sett (perfekt hashing). Tema 5: bare innsettinger | Stakk, kø, liste, hash, dynamisk tabell | Tema 4: søk i bøtte. Tema 5: amortisert argument | Repetisjon: styrker og svakheter for hver struktur (lagt til) | Tema 3 og 5, repetisjon | Tema 1: adressering. Tema 2: sirkulær kø. Tema 3: noder og pekere. Tema 4: bøtter | Tema 3: input og output for dynamisk mengde (lagt til) |
| 2b | Tema 1: problemtyper. Is-Sorted og Sorts | – (ingen ekstra krav i pensum) | Reduksjon (SimReduction) og Is-Sorted-pseudo | Tema 2: reduksjon og retningen | Tema 2: Karp, Cook og Levin | Tema 2: polynomisk tid | – | Tema 1: instans og relasjon I → O |
| 3 | Tema 1–6 | Bisect: sortert tabell (repetisjon, lagt til). Quick/Merge: ingen | Bisect, Merge, Quick, Randomized-Quick (sims) | Merge og Quick (repetisjon, lagt til). Substitusjon i tema 2 og 4 | Repetisjon: tabell over stabilitet, plass, verste tilfelle (lagt til) | Tema 4–6 og repetisjon | – | Repetisjon: input og output for Bisect og sortering (lagt til) |
| 4 | Tema 1–6 | Counting: heltall 0…k. Radix: d siffer og stabil subrutine. Bucket: uniform input | Counting, Radix, Bucket, Randomized-Select, Select | Tema 1–6: «hvorfor» og stabilitet | Repetisjon: sammenligningstabell, Ω(n lg n) og stabilitet | Tema 4–6 og repetisjon | – | Input og output i tema 1, 4–6 |
| 5 | Tema 2–5 | Heap i tabell med indekser. BST med unike nøkler er ikke nevnt eksplisitt | Heapsort, Max-Heapify, Build-Max-Heap, Tree-Insert, Tree-Search | Tema 5: invariant for BUILD-MAX-HEAP og Heapsort. Repetisjon: sammenligning | Tema 5 og repetisjon: in-place, stabilitet, sammenligning | Tema 3, 5 og repetisjon | Tema 1–4: heap i tabell, BST med noder og pekere | Tema 5: input og output |
| 13 | Tema 1–2: beslutning, søk, optimering, sertifikat | Tema 3: encoding og polynomisk input | VERIFY-SHORT-PATH (10 steg), HAM→LONG-PATH (6 steg) | Tema 2: sertifikat, tema 4: reduksjonen i begge retninger | Repetisjon: NP-problemer har ingen kjent polynomisk løsning, men sjekk er raskt | Tema 2 og 4 | – | Tabell i tema 1–2 og 5 med instans og spørsmål |
| 14 | Tema 1: bevisoppskrift og NP-problemene | Tema 1: reduksjonen må være polynomisk | Stegvise reduksjoner i tema 2–7 | Tema 1, 2–7: svaret bevares begge veier | Snubletråd i tema 1 og 8 | Tema 2–7 | – | Tabell i tema 1 og 9: instans, spørsmål, sertifikat |

**Pensumlæringsmål.** Alle forelesningsspesifikke mål er dekket:
- 2a: B1–B5 (tema 1–5). B4 er perfekt hashing, dekket som tekst og som kort. B5 er tabelldobling.
- 2b: B6–B7 (tema 1–2).
- 3: C1–C7 (tema 1–6). C7 er iterasjonsmetoden (tema 5).
- 4: D1–D7 (tema 1–6).
- 5: E1–E6 (tema 1–5). E5 og E6 er i tema 2.
- 13: M1–M12. M3 er konkrete og abstrakte problemer (tema 3). M10–M11 er terskling og søk–beslutning (tema 1 og 7).
- 14: N1–N6. N4 er knapsack via SUBSET-SUM og appendiks E (tema 7). N5 er LONG-PATH (tema 7–8).

**Fjernet fagstoff utenfor pensum:**
- Forelesning 2a: setningen om «jagged array».
- Forelesning 3: en eksamenshint som ikke kunne verifiseres.
- Forelesning 7, 8, 10 og 11: «Ikke med her»-notater i eksamensrepetisjonene. Forelesning 7 nevnte Gale–Shapley.
- Forelesning 9: Fibonacci-hauger i kjøretidstabellene og repetisjonen (CLRS 19.2 er ikke pensum). Påstanden om «Prim med key + w» er fjernet.
- Algoritmebanken: oppføringer med egenoppfunnet pseudokode er tatt ut (se under). `sim-ekstra.tsx` er slettet. Alle eksporter der var ubrukt, og de inneholdt egen pseudokode.

**Algoritmebanken.** Endringer:
- Lagt til: Rekursiv aktivitetsutvelgelse (forelesning 7), Connected-Components (9), INORDER-TREE-WALK (5), TREE-MAXIMUM (5, i samme blokk som TREE-MINIMUM), Direkte adressering (2a), MULTIPOP (2a), INITIALIZE-SINGLE-SOURCE (10), og tre søk-vha.-beslutning-prosedyrer fra lysark 173–178 (13). Alle har pseudokode fra CLRS eller forelesningene.
- Pseudokode er byttet til CLRS-teksten: TREE-MINIMUM og TREE-SUCCESSOR er nå eksakte, med linjenumre som i læreboka.
- Tatt ut pseudokode og simulering som ikke er offisiell: adresseformelen beholder formelen, men ikke simuleringen. Perfekt hashing har ingen pseudokode. Fraksjonell ryggsekk har ingen pseudokode eller simulering. Edmonds-Karp har ingen pseudokode eller simulering, siden lysarkene og CLRS ikke har egen pseudokode for den.
- Tatt ut ubrukte konstanter: APSP_CODE (SLOW-APSP og FASTER-APSP, som er CLRS 23.1 og ikke pensum), TC_CODE og FF_CODE (egen versjon av Ford-Fulkerson).

**Gjenstående valg:**
- Forelesning 7 (Fraksjonell ryggsekk) og forelesning 12 (Edmonds-Karp) viser fortsatt egen pseudokode i sine simuleringer. (Løst i runde 3, se nedenfor.) Dette kan fjernes hvis du vil, men det tar fra forelesningene illustrasjoner som fungerer.
- Memoisering (Memoized-Cut-Rod, pensum 14.3) er ikke egen oppføring i algoritmebanken. Forelesning 6 har den generelle FUNC′-formen fra lysarkene.

**Eksamensrepetisjoner.** Vi har gått gjennom alle 16 repetisjonene. Alle er korrekte i forhold til pensum og lysark, bortsett fra det som er rettet over. Vi har sjekket Insertion-Sort og vekst i forelesning 1, og lagt til styrker og svakheter i 2a og 3.

**Utsatt etter instruksjonen:** Eksamens- og øvingsoppgaver, teknisk opprydding (lint-advarsler, React-advarsler, døde simuleringer i `lec8-tegning.tsx`), måling på mobil og publisering.

**Verifisering:** Build, lint og 100 tester er grønne etter endringene. Nye algoritmeoppføringer er sjekket i nettleseren: DIREKTE-ADRESSERING, MULTIPOP, INORDER-TREE-WALK, INITIALIZE-SINGLE-SOURCE, og søk-vha.-beslutning-varianten viser pseudokode og kjøretid.

**Åpne faglige punkter etter runde 2:**
- Memoisering som egen algoritmeoppføring (14.3), se over.
- Egen pseudokode i forelesning 7 og 12: løst i runde 3.

## Fjerning av egenoppfunnet pseudokode (runde 3, 2026-11-28)

**Krav:** Ingen egenoppfunnet pseudokode noe sted i læremiddelet. Det gjelder også kode merket som «egen formulering» eller «avledning». All pseudokode skal være gjengitt nøyaktig slik den står på forelesningsslidene. Finnes den ikke der, brukes den offisielle pensumversjonen fra CLRS. Finnes ingen offisiell versjon, lages ingen. Algoritmen forklares i stedet med figurer, konkrete eksempler og steg-for-steg-tekst. Simuleringer uten egen pseudokode beholdes.

**Fjernet:**
- Fraksjonell ryggsekk: `FK_CODE` («egen formulering») og kodepanelet i simuleringen. Simuleringen står igjen med steg, figur og tekst.
- Edmonds-Karp: `EK_CODE` («avledning») og kodepanelene i simuleringene. Forelesning 12 forklarer forskjellen fra Ford-Fulkerson i ord.
- Reduksjonen INDEPENDENT-SET → CLIQUE: `RED_CODE` (IS-TO-CLIQUE). Prosedyren finnes ikke på lysarkene. Simuleringen står igjen med figur og steg.
- Nøstede løkker i forelesning 1: `NL_CODE`. Figuren står igjen.
- Ubrukte, egenskrevne pseudokoder og komponenter: `FM_CODE` og FIND-MAX-simuleringen, `TC_CODE` (TRANSITIVE-CLOSURE uten prim), `BFS_CODE`/`DFS_CODE` og ubrukte BFS/DFS-visninger i `lec8-tegning.tsx`, `STACK_CODE`, `QUEUE_CODE`, `LIST_CODE`, `HASH_CODE`, `DYN_CODE`, `FIND_CODE`, `INS_CODE` og ubrukte visninger i `felles-datastruktur-spiller.tsx` og `felles-algoritmevisualisering.tsx`.
- Adresseformelen i algoritmebanken: formelen står nå i teksten, og det er ingen pseudokode.

**Lagt til:**
- MEMOIZED-CUT-ROD og MEMOIZED-CUT-ROD-AUX (CLRS 14.1) som egen oppføring i algoritmebanken, under navnet «Stavkapping med memoisering (MEMOIZED-CUT-ROD)». Pseudokoden er eksakt fra CLRS.

**Beholdt, med begrunnelse:**
- *Fraksjonell ryggsekk* (CLRS 15.2, pensum 15.1–15.3) og *Edmonds–Karp* (CLRS 24.2, pensum 24): inngår i pensum. Algoritmebanken viser dem med simulering og tekst, uten kode.
- *Perfekt hashing*: pensum B4 er «vite at man for statiske datasett kan ha worst-case O(1) for søk (såkalt perfekt hashing)». Oppføringen beholdes som tekst, uten pseudokode og uten simulering.
- *Rekursiv aktivitetsutvelgelse* (lysark 98), *Connected-Components* (lysark, og CLRS 19.1), *Trestrukturer* (CLRS 12.1–12.3), *Direkte adressering* (CLRS 11.1) og *MULTIPOP* (CLRS 16.1): pseudokoden er eksakt fra slides eller CLRS.
- *Transplant* og *Tree-Delete* (CLRS 12.3): pensum sier de ikke krever grundig forståelse, men pseudokoden er fra CLRS og står som pensumtekst.

**Kontroll:**
- Alle pseudokodelinjer i læremiddelet er søkt opp mot slidetekst og CLRS-tekst. Linjer som ikke ga treff, skyldes oftest glyph-feil i PDF-tekstlaget (≠, ∞, −, ∪). Noen få linjer kan ikke sjekkes ordrett i tekstlaget, bl.a. Radix-Sort og Select i forelesning 4 og Print-Path i forelesning 8. De er verifisert visuelt i tidligere statusrunder og er ikke endret i denne runden.
- Lysarkene for forelesning 4 og 5 er bildebaserte, og pseudokoden der er sjekket visuelt i tidligere runder.

**Verifisering:** Build, lint og de 100 testene er grønne. I nettleseren er følgende kontrollert: forelesning 7 (fraksjonell ryggsekk, simulering), forelesning 12 (Edmonds–Karp, simulering), algoritmeside for reduksjonen (simulering og ingen kode), og algoritmesiden for MEMOIZED-CUT-ROD (kode eksakt fra CLRS).

**Gjenstående:** Ingen egenskrevet pseudokode er funnet i søket. Linjene nevnt over er ikke sjekket ordrett i tekstlaget i denne runden. Eksamens- og øvingsoppgaver og teknisk opprydding er utsatt etter instruksjonen.

## Pedagogisk og visuell kvalitetssikring (runde 4, pågår)

**Krav i denne runden:** Hver simulering gjennomgås steg for steg i nettleseren. Pseudokoden skal følge slidene nøyaktig, og riktige linjer skal være markert. Variabelverdier og forklaringer skal stemme. Fargene skal være konsistente mellom pseudokode, gul forklaringsboks, variabelpanel, tabeller, pekere, grafer og formler. Duplisert pseudokode skal fjernes. Forelesningssidene skal være pedagogisk gode for en leser uten forkunnskaper. Layout skal kontrolleres på mobil, iPad og desktop, med sidepanel åpent og lukket. Algoritmebanken skal bruke de samme kvalitetssikrede simuleringene og pseudokodene. Arbeidet gjøres én forelesning om gangen, og fremdriften lagres her.

**Gjort i denne runden:**
- *Duplisert pseudokode fjernet.* Det var en frittstående `PseudoBlock` med samme kode som simuleringen på samme side. Den frittstående blokken er fjernet, og simuleringen beholder den fullstendige koden. Fjernet:
  - Forelesning 6: BOTTOM-UP-CUT-ROD, LCS-LENGTH, PRINT-LCS og KNAPSACK′ (simuleringene beholder koden).
  - Forelesning 7: Greedy-Activity-Selector og Huffman. Rec-Act-Sel og Decode-PFC er beholdt, fordi de er andre prosedyrer som ikke vises i simuleringen.
  - Forelesning 10: RELAX, Bellman-Ford, DAG-Shortest-Paths og Dijkstra. INITIALIZE-SINGLE-SOURCE er beholdt som hjelpeprosedyre.
  - Forelesning 11: FLOYD-WARSHALL, FLOYD-WARSHALL′ og TRANSITIVE-CLOSURE′. TRANSITIVE-CLOSURE er beholdt, fordi simuleringen viser den primede versjonen.
  - Forelesning 12: FORD-FULKERSON. FORD-FULKERSON-METHOD er beholdt.
- *Ubrukte pseudokodekonstanter fjernet* i forelesning 6 (fire konstanter som bare var brukt av de fjernede blokkene).
- Kontroll: build, lint og 100 tester er grønne. Sidene for forelesning 6, 7, 10, 11 og 12 laster i nettleseren, og simuleringene vises.
- *Gjenopprettet `VizStage` og `FitScale`* i `felles-algoritmevisualisering.tsx`. De var fjernet som ubrukte, men `StaticArr` bruker dem. Forelesning 1 og 2a var tomme med `ReferenceError`. Commit `e841cec`.
- *Røyktest av alle forelesninger 1–14, tema 1–9:* alle sider rendrer nå.
- *Forelesning 1 (ferdig for simuleringer):* innsetting (tema 3) og nøstede løkker (tema 4) kontrollert steg for steg. Svak/sterk induksjon var fjernet som «ikke pensum (A7)». Det var feil: lysark 78–80 er pensum, så sterk induksjon er tilbake (se forelesning 1, runde 3). Øving (tema 5) er utenfor denne runden.
- *Forelesning 2a (simuleringer kontrollert):* stakk, kø, lenket liste og hashtabell. Feil rettet: lenket liste søkte etter 7 og slettet 4 (nå søk og sletting av 4). Dynamisk tabell viste ny størrelse før kopieringen var ferdig (`T.size` endres nå ved `T.size = 2 · T.size`, som i CLRS). Entallsform («1 element») og «usant» i statusboksen er rettet.
- *Forelesning 2b:* reduksjonsfiguren avkuttet node 2 og overlappet teksten. Rettet.
- *Forelesning 3 (simuleringer kontrollert):* BISECT viste `v > A[q]` der pseudokoden har `v < A[q]`. Rettet. Merge-sort (62 steg) er kontrollert steg for steg, og Quicksort og Randomized-Quicksort (partisjonering) er kontrollert. Quicksort-treet er for bredt for en telefon (ca. 630 px). Det kan rulles sideveis, og en tekst sier det nå. Figuren bør få en mobilløsning, men det er en designbeslutning.
- *Forelesning 4 (simuleringer kontrollert):* Randomized-Select manglet `i < k`-testen når i > k. Rettet. Counting-Sort, Radix-Sort og Bucket-Sort er kontrollert. Egenskrevet pseudokode for PARTITION-AROUND er fjernet: CLRS utelater den, så den er erstattet med en setning. Select-merknaden er endret til pensumformuleringen (D7).
- *Fargekontroll, innsetting (forelesning 1, tema 3):* `j` er oransje i pseudokoden, i forklaringsboksen, i variabelpanelet og i legenden. Det er ingen kodefeil. Den røde oppfatningen kommer av at oransje tekst står på gul aktiv linje, og at oransje ligger nær rosa («flytting»). Fargene er ikke endret, fordi fargekodingen skal beholdes.

**Gjenstår (ikke gjort):**
- Steg-for-steg-gjennomgang av alle simuleringer i nettleseren (forelesning 1–14 og algoritmebanken): kontroll av markerte linjer, variabelverdier, gul forklaringsboks og unødvendige mikrosteg.
- Fargekontroll på tvers av pseudokode, forklaringsboks, variabelpanel, tabeller, pekere, grafer og formler.
- Pedagogisk gjennomgang av temasidene (begrepsrekkefølge, mellomsteg i formler, unødvendige gjentakelser) for alle 14 forelesningene.
- Visuell og responsiv kontroll på mobil, iPad og desktop med sidepanel åpent og lukket.
- Gjennomgang av algoritmebanken mot de kvalitetssikrede simuleringene, herunder kontroll av at fjernede og gjenbrukte simuleringer ikke er duplisert.

**Utdatert (2026-11-28):** Denne neste-steg-instruksen gjelder ikke lenger. Forelesning 1 er ferdig og står i «Status: forelesning 1». Arbeidet fortsetter forelesning for forelesning, i egne økter.

## Status ved overgang til én økt per forelesning (historikk)

Dette er den nøyaktige statusen for runde 4 da arbeidsmetoden ble lagt om. Ingen andre forelesninger er endret etter forelesning 5.

**Forelesning 1** (Algoritmer og kompleksitet)
- Simuleringer: innsetting (tema 3) og nøstede løkker (tema 4) er kontrollert steg for steg. Tema 1 og 2 har ingen simulering.
- Tekst: induksjon. Svak/sterk induksjon var først fjernet, men det var feil: lysark 78–80 er pensum. Se «Status: forelesning 1».
- Gjenstår: ingen i denne rapporten. Se «Status: forelesning 1» for det som står igjen (øving og eksamen, utsatt).

**Forelesning 2a** (Datastrukturer, støttestoff)
- Simuleringer kontrollert steg for steg: stakk, kø, lenket liste, hashtabell, dynamisk tabell. Rettet: lenket liste (søk og sletting), dynamisk tabell (`T.size`), entall og «usant».
- Gjenstår: mobil og iPad-kontroll; teksten på tema 1 og 4 er ikke lest gjennom. Tema 6 (øving) og 7 (eksamensrepetisjon) er utenfor.

**Forelesning 2b** (Problemer og reduksjoner, støttestoff)
- Simulering: reduksjonen INDEPENDENT-SET → CLIQUE er bygd om og kontrollert steg for steg. Se «Status: forelesning 2b».
- Gjenstår: øving 2b og eksamenskortene for 2b er ikke lest på nytt.

**Forelesning 3** (Splitt-og-hersk)
- Simuleringer kontrollert steg for steg: BISECT (rettet `v < A[q]`), Merge-Sort (62 steg, layout etter runde 12), Quicksort og Randomized-Quicksort (partisjon og pivot).
- Mobil: Quicksort-treet skaleres nå til bredden (runde 13), og hintet om sideveis rulling er fjernet.
- Gjenstår: se «Restpunkter forelesning 3».

**Forelesning 4** (Rangering i lineær tid), godkjent 2026-11-28
- Simuleringer kontrollert: Randomized-Select (rettet `i < k`-testen), Counting-Sort, Radix-Sort, Bucket-Sort.
- Egenskrevet pseudokode for Partition-Around er fjernet. Select-merknaden er endret til pensumformuleringen (D7).
- Gjenstår: tekst på tema 1–2 og 4–6 er ikke gjennomgått. Tema 3 (Select) er uten simulering. Mobilkontroll mangler.

**Forelesning 5** (Trær og hauger)
- Simuleringer kontrollert steg for steg: BST-innsetting (tre og kontroll), MAX-HEAPIFY (rettet banner), Build-Max-Heap (verifisert: ⟨16,4,10,2,1,9,3⟩), Hauger som prioritetskø (innsetting og uttak), Heapsort (sortert resultat).
- Ikke steg-for-steg: BST-søk (tema 2, sim 2) og høydesimuleringen (tema 2, sim 3). De er kontrollert automatisk, uten tomme eller ødelagte verdier.
- Tekst: tema 1–5 lest. Tree-Predecessor fjernet, siden det ikke er pensum (E4).
- Ikke gjort: mobil- og iPad-kontroll.
- Åpen beslutning: `heapifyCompact` (heapsort) er en kortere versjon av MAX-HEAPIFY enn `heapifyRun` (MAX-HEAPIFY-simuleringen). Det er to versjoner av samme prosedyre. Å samle dem gjør heapsort-simuleringen lengre.

**Forelesning 6–14:** ikke gjennomgått i denne runden. Forelesning 6 er kjørt gjennom den automatiske sjekken (tomme verdier, `{{`-lekkasjer), og den viste ingen feil. Den er ikke steg-for-steg-kontrollert.

**Algoritmebanken:** ikke gjennomgått i denne runden.

**Åpne beslutninger til Julie**
1. Løst i runde 13: Quicksort-treet skaleres til bredden på telefon.
2. Heapsort og MAX-HEAPIFY: samle til én versjon (lengre heapsort-simulering), eller behold den korte versjonen.
3. Curriculum-tema-sidene (`src/data/curriculum/lessons/tdt4120/`) er et eget system med egen tekst. Samme setning om sterk induksjon står der. Det er ikke med i denne QA-runden, men det bør følges opp.

*Den eldre oppstartsinstruksen er fjernet. Gjeldende oppstart står under «Oppstart for neste chat: forelesning 5».*

## Status: forelesning 5, runde 2026-11-28 (ikke godkjent)

**Forelesning 5 er ikke godkjent.** Denne runden er en delrunde. Den visuelle kontrollen av alle steg, mobil og nettbrett, algoritmebanken og eksamensrepetisjonen er ikke ferdig. Forelesningen venter på Julies godkjenning, og den erklæres ikke ferdig før alle obligatoriske kontroller er gjort.

**Kilder studert i nettleseren (åpnet, ikke bare søkeresultater):**
- *VisuAlgo, Binary Heap* (`visualgo.net/en/heap`): indeksene vises under nodene i treet, og det finnes en «Compact Array Mode». Trestrukturen er den samme som i lysarkene.
- *USFCA Galles, Heap* (`cs.usfca.edu/~galles/visualization/Heap.html`): arrayet står øverst med indeksene under, treet står under, og de aktive elementene er markert med rød ramme i begge. Brukt for koblingen mellom treet og arrayet. Figuren i forelesning 5 følger samme prinsipp, med farger etter rolle.
- *USFCA Galles, Binary Search Tree* (`BST.html`): åpnet. Det er ingen figur som er tatt med direkte.
- *Algorithm Visualizer*: ikke åpnet i denne runden.

**Pseudokode kontrollert mot lysarkene:**
- MAX-HEAPIFY (trykt s. 262, PDF s. 127) og HEAPSORT (trykt s. 412, PDF s. 215) er kontrollert som bilde. Pseudokoden i simuleringene er identisk.
- BUILD-MAX-HEAP (trykt 292–293), MAX-HEAP-EXTRACT-MAX (335–341), MAX-HEAP-INCREASE-KEY (348–356), MAX-HEAP-INSERT (369–376) og TREE-INSERT (151–164) er kontrollert mot tekstuttrekket. Linjenumrene stemmer.
- Trykt sidetall er brukt i teksten over. PDF-sidene er oppgitt i parentes.

**Endringer i denne runden:**
- **Variabelpanelet forklarer variablene.** `SimPlayer` i `lec5-simuleringer.tsx` brukte ikke `varNotes`, så forklaringene manglet. Den bruker nå den godkjente `AlgoPlayer` fra forelesning 4 i fit-layout, med variabelforklaringer åpne fra start og hele pseudokoden uten intern scrolling. Legender er utelatt.
- **Indekser og variabler er farget tekst uten boks** (regel 9 og «Variabler og indekser»). Det gjelder `i`, `l`, `r`, `m`, `y`, `z`, `x`, `k`, `p`, `q` og `n`. Elementverdier, for eksempel `A[l] = 16`, beholder elementboksen.
- **Avkuttet nederste rad i treet** er rettet. Treboksen var 5 px for lav.
- **HEAPSORT: feil tekst i bytteskrittet.** Teksten sa «3 står på plass 3, og 9 står på plass 6», mens figuren viste det motsatte. Verdiene tas nå før bytte. Elementene i teksten har samme farge som i figuren.
- **HEAPSORT: ferdige elementer.** Elementer utenfor heapen er grønne, og en grønn klamme markerer den ferdig sorterte delen. Tidligere var de grå og stiplede.
- **HEAPSORT: variabelforklaringen for `i`** dekker nå både HEAPSORT-løkken og MAX-HEAPIFY-kallet. `m` har fått forklaring.
- **BUILD-MAX-HEAP:** forklaringer for `l`, `r` og `m` er lagt inn. **PRIORITETSKØ:** forklaringer for `n` og `k` er lagt inn.
- **Lange kodelinjer klippes ikke.** `CodePanel` har fått opt-in-prop `wrap` (standard `false`), og forelesning 5 bruker den. Godkjente simuleringer er uendret.
- **Algoritmebanken, Heapsort:** runtime-teksten sa «Θ(n lg n) i alle tilfeller». Den sier nå verste tilfelle, og at Θ(n) gjelder når alle elementene er like. Det samsvarer med temasiden.

**Kontroll som er gjort:**
- Visuelt i nettleseren på 1280 × 900, med stegnummer i bildet: MAX-HEAPIFY steg 1. BUILD-MAX-HEAP steg 1 og 5. Heapsort steg 1, 5 og 10. Prioritetskø steg 7. Binært søketre (innsetting) steg 12.
- Sideoverløp på 375 px: ingen på temasidene 1–5 og 7. Mål på 768 px er ikke gjort.
- Konsoll: en `ReferenceError` (`StartArray` manglet i importen etter en endring) ble funnet og rettet. Den vises ikke lenger. Gjenstående melding er React-advarselen om dupliserte nøkler, som var der før.
- Lint: 0 feil for `forelesning-05`, `felles-simuleringer-clrs.tsx` og algoritmebanken. Tester: 100 bestått.

**Ikke gjort (åpne punkter, må lukkes før godkjenning):**
1. Visuell kontroll av hvert steg i alle simuleringene, med skjermbilde der stegnummeret stemmer. Antall steg: MAX-HEAPIFY 22, BUILD 52, Heapsort 53, Prioritetskø 44, Binært søketre innsetting 60, søk 8, høyde 3, trebegreper 6. Bare utvalgte steg er sett.
2. Visuell kontroll på 375 px og 768 px for hver simulering. Bare sideoverløp på sidenivå er målt.
3. Tema 1, 6 (øving 5) og 7 (eksamensrepetisjon) er ikke gått gjennom visuelt på mobil og nettbrett.
4. Z1–Z10 er ikke kontrollert punktvis. Eksamenskort og øvingskort er bare kontrollert i forrige runde.
5. Algoritmebanken er ikke lest på nytt utover runtime-teksten for Heapsort.
6. Figurene bruker `AlgoBoard` med minimumsbredde 560 px. På 375 px scroller figuren sideveis inne i boksen. Det er ikke vurdert ennå.
7. Lysarkets eksempel (10 elementer i HEAPSORT og BUILD) er ikke brukt. Simuleringene bruker egne eksempler med 7 elementer.
8. Algorithm Visualizer er ikke åpnet.
9. Heapsort bruker samme navn `i` for løkkevariabelen i HEAPSORT og for MAX-HEAPIFY-kallet. Forklaringen dekker det, men det kan bli tydeligere.

**Runde 2026-11-28, del 2 (forelesning 5 fortsatt ikke godkjent):**

*Visuell steg-for-steg-kontroll i nettleseren på 1280 × 900 (stegnummer i bildet):*
- MAX-HEAPIFY: 22 av 22 steg. Rettet: høyre barn markeres også i «Nei»-grenen, og `m ≠ i` er skrevet som spørsmål.
- BUILD-MAX-HEAP: 52 av 52 steg. Rettet: `m ≠ i`-teksten.
- Heapsort: 53 av 53 steg. Rettet: teksten i sammenligningssteget (begge barn med verdi og plass), elementer utenfor heapen er svarte bokser i en grønn gruppe-ramme, og hele tabellen rammes i sluttsteget.
- Prioritetskø: 44 av 44 steg. Rettet: pseudokoden viser bare PQ-koden (MAX-HEAPIFY vises på samme side i BUILD), variabelpanelet med forklaringer er synlig samtidig, en avkuttet trerad er rettet, og stoppbanneret i INCREASE-KEY er et spørsmål som stemmer med svaret. Etiketten «riktig plass» er kortet til «ok» i heap-figurene, fordi den overlappet «bytt» i en heap med 8 elementer.
- Binært søketre (innsetting, 60 steg), binært søk (8 steg), høyde (3 steg) og trebegreper (6 steg): **ikke gjennomgått steg for steg i denne runden.** TREE-INSERT-pseudokoden er rettet til lysarkets rekkefølge (s. 184: `x = T.root` er linje 1, `y = NIL` linje 2).

*Pseudokode mot lysark (bilde og tekst):* MAX-HEAPIFY (s. 262), HEAPSORT (s. 412), TREE-INSERT (s. 184), ITERATIVE-TREE-SEARCH (s. 148) og PQ-koden er kontrollert. TREE-MINIMUM og TREE-SUCCESSOR finnes ikke på lysarkene, og de er hentet fra CLRS.

*Layout (desktop 1280 × 900):* Alle heap-simuleringer har figur, pseudokode, gul boks, variabelpanel og knapper synlige samtidig. Den gule boksen ligger under figuren. Prioritetskøen er fortsatt det tetteste oppsettet.

*Mobil og nettbrett:* Ingen sideoverløp på 375 px for temasidene 1–5 og 7. Visuell kontroll av simuleringene på 375 px og 768 px er ikke gjort.

*React-advarselen om dupliserte nøkler:* Den kommer ikke fra forelesning 5. Den gir samme meldingsantall på forelesning 1-siden (ikke rettet). Den er en felles feil i appen, og den er ikke rettet her.

*Ikke gjort ennå (åpne punkter):*
1. Steg-for-steg-kontroll av binært søketre (innsetting 60 steg, søk 8 steg), høyde (3 steg) og trebegreper (6 steg).
2. Visuell kontroll på 768 px og 375 px av de heap-simuleringene som er gjennomgått.
3. Pedagogisk gjennomgang av temasidene, Z1–Z10-dekning og eksamensrepetisjonen (tema 7).
4. Algoritmebanken: forklaringer, pseudokode, kjøretider og egenskaper for hver oppføring. Bare runtime-teksten for Heapsort er rettet.
5. Øvingen og eksamenskortene er ikke gjennomgått, jf. instruksen.

**Runde 2026-11-28, del 3 (forelesning 5, klar for Julies godkjenning med ett åpent valg under):**

*Steg-for-steg-kontroll i nettleseren (1280 × 900, stegnummer synlig i bildet):*
- Binært søketre, innsetting: 60 av 60 steg. Rettet: steg-taggene ga dobbel pil («→ sant → fortsett»). I lec5 skrives nå taggene som «sant, …». Den delte komponenten er uendret.
- Binært søk: 8 av 8 steg. Rettet: x-markøren og taggen (`x` eller `ferdig`) lå oppå hverandre under noden. Når noden har taggen `x`, vises bare markøren. Når noden har en annen tagg, flyttes x-markøren til venstre for noden. En automatisk overlappsjekk over alle 60 innsettingssteg og 8 søkesteg fant ingen gjenværende overlapp.
- Høyde: 3 av 3 steg. Rettet: begge trærne hadde 560 px minimumsbredde og ble klippet (node 4 og 7). Minimumsbredden er nå 300 px, så begge trærne vises helt.
- Trebegreper: 6 av 6 steg. Rettet: «Rota» til «Roten», «rota» til «roten», og «et egenskap» til «en egenskap».

*Temasider, pedagogisk gjennomgang:*
- Tema 1: «Kort sagt»-boksen er fjernet, fordi tabellen gjentok det samme.
- Tema 2: Input og output for søk (Z9–Z10). «Iterativ søk» er endret til «Iterativt søk». Setningen om Tree-Delete og Transplant er klargjort.
- Tema 3: Input, forutsetning og output for MAX-HEAPIFY (Z1–Z2, Z9–Z10).
- Tema 4: Increase-Key-boksen er forkortet, fordi tabellen allerede beskriver operasjonen.
- Tema 5 og 7 er lest gjennom, uten endringer i innhold. Tema 6 (øving) og eksamenskortene er ikke vurdert innholdsmessig.

*Læringsmål Z1–Z10* (kilde: pensumheftet side vi–vii, læringsmål for hver algoritme, datastruktur og problem):

| Mål | Dekket i forelesning 5 |
|---|---|
| Z1–Z2 problem og tilleggskrav | Heapsort (tema 5 Input/Output), MAX-HEAPIFY (tema 3, forutsetning), BST-søk (tema 2) |
| Z3 trinn for trinn | Alle simuleringene |
| Z4 korrekthet | Tema 2 (søkeinvariant), tema 4 (BUILD-MAX-HEAP), tema 5 (Heapsort-invariant) |
| Z5 styrker og svakheter | Tema 5 (in-place, ikke stabil), tema 2 (sortert innsetting gir kjede), tema 4 (andre prioritetskøer) |
| Z6 kjøretid under ulike omstendigheter | Utregningene for BST-søk og Heapsort, MSol for MAX-HEAPIFY og BUILD-MAX-HEAP, tabellene i tema 7 |
| Z7 operasjoner på datastrukturen | Tema 2 (søk, innsetting, minimum, maksimum, successor) og tema 4 (prioritetskøens operasjoner) |
| Z8 minnerepresentasjon | Tema 1 (pekere, og første barn og neste søsken) og tema 3 (tabell og indekser) |
| Z9–Z10 problem, input og output | Heapsort (tema 5), MAX-HEAPIFY (tema 3), BST-søk (tema 2) |

Dekningen er vurdert mot teksten i pensumheftet. Den er ikke gjort punkt for punkt mot lysarkene.

*Algoritmebanken (forelesning 5):*
- Heapsort: invarianten bruker `A[i : n]` og heapen `A[1 : i − 1]`, som i tema 5. Forutsetningen er lagt til.
- Tree-Minimum, Tree-Maximum og Tree-Successor manglet kjøretid, korrekthet og egenskaper. Dette er lagt til.
- INORDER-TREE-WALK: kjøretidsforklaringen sa «kallet gjøres to ganger per node», og det er feil. Den sier nå at det blir ett NIL-kall per tomt barn. Forutsetningen er lagt til.
- Prioritetskø: navnene er rettet til MAX-HEAP-INSERT, MAX-HEAP-EXTRACT-MAX og MAX-HEAP-INCREASE-KEY, slik de står i pseudokoden og i tema 4.
- MAX-HEAPIFY og BUILD-MAX-HEAP: forutsetningene står under «Forutsetninger».
- Algoritmesiden har en ny valgfri seksjon «Forutsetninger». Den vises bare der oppføringen har feltet `pre`, så oppføringene i andre forelesninger er uendret.

*Responsiv kontroll:*
- Desktop 1280 × 900: se steg-kontrollen ovenfor. Alle heap- og BST-simuleringer har figur, pseudokode, gul boks og variabelpanel synlig samtidig.
- Nettbrett 768 px: ingen sideoverløp på f5/2 og f5/3. Figurene vises, men bare øverste del er kontrollert visuelt.
- Mobil 375 px: ingen sideoverløp på f5/2, f5/3 og f5/5. Simuleringene er ikke kontrollert visuelt på 375 px.

*Kontroller:*
- `npx eslint src/data/tdt4120-forelesninger`: 0 feil, 3 advarsler. Advarslene ligger i forelesning 1 og 3, som ikke er endret her.
- `npm test`: 100 av 100 tester består.
- Ny innlasting av f5/2 gir ingen konsollfeil.

*Åpne punkter:*
1. BST-innsetting: en ny node vises under forelderen ett steg før kanten tegnes (steg 42–43 og 56–57). Julie bør velge om kanten skal tegnes samtidig med noden.
2. Mobil (375 px) og nettbrett (768 px) er ikke kontrollert steg for steg for alle simuleringene.
3. React-advarselen om dupliserte nøkler (`a3`) finnes også på forelesning 1 og er et restpunkt. Den er ikke rettet her.
4. Øvingen og eksamenskortene er ikke gjennomgått, jf. instruksen.

**Godkjenning: forelesning 5 (2026-11-28)**

Julie har godkjent forelesning 5. Ingen endringer skal gjøres i forelesningen videre uten ny avtale.

*Avgjørelse om BST-innsettingen:* Oppsettet beholdes slik det er. Kanten tegnes når den aktuelle pseudokodelinjen kobler noden til forelderen (`y.left = z` eller `y.right = z`, linje 12–13). Den tidligere merknaden om at noden vises ett steg før kanten, er derfor ikke et restpunkt.

*Gjenværende restpunkter (ikke blokkerende for godkjenningen):*
1. Mobil (375 px) og nettbrett (768 px) er kontrollert bare for sideoverflyt, ikke steg for steg for alle simuleringene.
2. React-advarselen om dupliserte nøkler (`a3`) finnes også på forelesning 1. Den er et felles restpunkt i appen, og er ikke rettet i forelesning 5.
3. Øvingen (tema 6) og eksamenskortene er ikke gjennomgått, jf. instruksen.

*Status:* Ikke pushet, ikke merget og ikke publisert. Utviklingsserveren på port 5177 kjører fortsatt.

## Status: forelesning 10, ny temastruktur og RELAX etter CLRS figur 22.3 (2026-11-29, ikke godkjent ennå)

**Struktur (foreleserens temainndeling):**
- Temasidene er: 1 Oversikt og nødvendige grunnbegreper, 2 DAG-Shortest-Paths (med RELAX), 3 Bellman-Ford, 4 Dijkstras algoritme, 5 Relevante eksamensoppgaver, 6 Relevante øvingsoppgaver, 7 Eksamensrepetisjon.
- Sidenummeret vises som «Tema N» av appen, og temaet for DAG-Shortest-Paths har id 2. Den godkjente planen sa «Tema 1 – DAG-Shortest-Paths». Det er et avvik som Julie må avgjøre (se restpunkter).
- PRINT-PATH har ingen eget tema. Simuleringen står under oversikten, og algoritmebanken har den fulle beskrivelsen.
- Eksamensoppgavene for forelesning 10 er samlet i tema 5. Begge kortene (`e22d-10` og `e25d-11`) har `theme: 5` i eksamenskortene.
- Øvingsoppgaver: det finnes ingen registrerte oppgaver for forelesning 10. Tema 6 sier det.
- Eksamensrepetisjonen har sammenligningstabell og vanlige feil.

**RELAX (ny versjon, etter CLRS figur 22.3):**
- Figuren har to noder, u og v, med estimatene inne i nodene. Kanten som sjekkes, er gul. Navnene u og v står over nodene.
- Eksempel A: u.d = 5, v.d = 10, w = 2. Steg 2 viser sjekken, steg 3 oppdaterer v.d til 7, og steg 4 setter v.π = u.
- Eksempel B: u.d = 5, v.d = 6, w = 2. Steg 5 viser at 6 > 7 er usant, så ingen oppdatering.
- Forklaringene bruker Insertion-Sort-prinsippene: én variabel per linje med «=», utregningene står i fargede linjer, og det er én gul forklaringsboks. Pseudokodelinjen markeres sammen med steget i figuren og forklaringen.
- Farger i nettleseren er kontrollert med `getComputedStyle`: u er sky (rgb 2, 132, 199), v indigo (79, 70, 229), d oransje (217, 119, 6) og π lilla (124, 58, 237). Det globale fargeoppsettet er ikke endret.
- Feilen som ble funnet: den globale regelen `.fl-root svg text { fill }` overstyrte fargeattributtene. Tekstfargene er nå satt inline.
- Responsivt: 375 px gir ingen horisontal overflødighet. Knappene ligger innenfor bredden. Desktop 1280 × 900 viser figur, pseudokode, variabelpanel og gul boks samtidig.
- Lenke for gjennomgang: http://localhost:5180/studienotater/#/fag/tdt4120/forelesninger/f10/2

**Faglig innhold:**
- Under DAG-Shortest-Paths er det lagt inn J10-oppbygningen fra lysark 30–57: rekurrensen, første forsøk, behovet for topologisk rekkefølge, grunntilfellet, og valget av forgjenger.
- Under oversikten er J7 lagt inn som fordypningsboks med trekantulikheten, manglende sti, konvergens, stirelaksasjon og forgjengersubgrafen. Bevisene er korte og følger CLRS 22.5.
- J4 står som tekst under oversikten. Z4-bevisene for RELAX, Bellman-Ford, DAG-SP og Dijkstra ligger i fordypningsbokser.

**Ikke gjort ennå:**
1. Avviket i temanummer: Julie må avgjøre om DAG-Shortest-Paths skal være «Tema 1» eller «Tema 2» i appens visning.
2. Simuleringene for DAG-SP, Bellman-Ford, Dijkstra og PRINT-PATH er ikke endret, i tråd med instruksen om å vente på godkjenning av RELAX.
3. Eksempel B har bare ett steg. Det er tilstrekkelig for «ingen oppdatering», men kan utvides hvis Julie ønsker det.
4. Nettundersøkelse for RELAX er ikke gjort i denne runden. Den må gjøres før godkjenning. Det som er dokumentert under runde 4, gjelder andre algoritmer.
5. Øvingsoppgaver for forelesning 10 finnes ikke. Det er ikke laget nye.

*Status:* Ikke pushet, ikke merget og ikke publisert. Utviklingsserveren kjører på port 5180.

## Oppdatering: forelesning 10, nummerering, RELAX-kontroll og Z8–Z10 (2026-11-29, ikke godkjent ennå)

**Nummerering og navigasjon (rettet etter Julies bestilling):**
- Nummererte fagtemaer er: Tema 1 DAG-Shortest-Paths, Tema 2 Bellman-Ford og Tema 3 Dijkstras algoritme.
- Oversikt og grunnbegreper vises på oversiktssiden (chip «Oversikt»), ikke som nummerert tema.
- Relevante eksamensoppgaver, Relevante øvingsoppgaver og Eksamensrepetisjon er ikke nummererte. Overskriftene viser bare tittelen.
- Interne lenker («Start med tema 1», «Forrige» og «Neste», temaoversikten og kortene) peker til riktig tema. Kontrollert i nettleseren for alle sidene.
- Eksamenskortet `e22d-10` har tema 2, og `e25d-11` har tema 3. Begge vises i «Relevante eksamensoppgaver».
- Ingen tidligere godkjente forelesninger (1–9) er endret. Den generelle kodingen for overskrifter og kapitler gjelder bare når temaet har `numbered: false`.

**RELAX (ikke bygget om):**
- Figuren er beholdt. Den følger CLRS figur 22.3 (4. utgave, s. 610): estimatet står inne i nodene, og kanten er med vekt 2. Eksempel A oppdaterer, og eksempel B oppdaterer ikke.
- Eksempelverdiene er hentet fra CLRS figur 22.3 og er kontrollert visuelt i PDF-siden (4. utgave, s. 610): u.d = 5, v.d = 9 og w = 2 gir v.d = 7 (eksempel a). I eksempel b er u.d = 5 og v.d = 6, og v.d endres ikke (eksempel b).
- Nettundersøkelse: VisuAlgo SSSP plasserer estimatene under nodene, og et forelesningsnotat fra UMD viser relax med estimatet ved noden. Vi følger CLRS, fordi estimatet står inne i noden og lett kan tegnes for hånd.
- Farger er kontrollert i nettleseren (`getComputedStyle`). Den globale regelen `.fl-root svg text` ble overstyrt med inline stil.

**Pensumdekning (oppdatert):**
- J1–J11 er dekket i temaene og oversikten. J4 er tekst. J7 er en fordypningsboks med lemmaene fra CLRS 22.5. J10 er bygget opp fra lysark 30–57.
- Z1–Z7 er dekket i temaene og algoritmebanken.
- Z8 (minne): grafen som nabolister og d- og π-arrayer er forklart under oversikten.
- Z9 og Z10 (input og output): forklart under oversikten.

**Ikke gjort ennå:**
1. Ingen av simuleringene for DAG-SP, Bellman-Ford og Dijkstra er endret i denne runden. De er kontrollert i runde 3 og 4.
2. Øvingsoppgaver for forelesning 10 finnes ikke.
3. Eksamensoppgaver og øvingsoppgaver er ikke gjennomgått, i tråd med instruksen.

*Status:* Ikke pushet, ikke merget og ikke publisert. Utviklingsserveren kjører på port 5180.

## Permanent overordnet krav: kildeprioritering for alle forelesninger

Denne rekkefølgen gjelder for alle forelesninger og alle simuleringer, og den overstyrer øvrige designvalg:

1. **Pensumheftet for 2026** bestemmer hva som skal læres. Hvert læringsmål (J-, Z- og andre mål) må dekkes, og innhold utenfor pensum tas ut.
2. **Foreleserens lysark** bestemmer temainndeling, undervisningsrekkefølge, faglig fremstilling og illustrasjoner. Simuleringene skal følge foreleserens illustrasjoner og tegnemåte der det er mulig. Lysarkene leses visuelt, også figurene.
3. **CLRS, 4. utgave** brukes til å supplere og kontrollere innholdet. Figurer og pseudokode leses i den faktiske PDF-siden, ikke fra tekstuttrekket. Egne eksempelverdier er tillatt, men de må være faglig korrekte, og de må ikke omtales som hentet fra boken.
4. **Etablerte visualiseringer på nettet** undersøkes før en simulering lages eller endres. Den enkleste og mest intuitive fremstillingen velges.
5. **Insertion-Sort** er referansen for pedagogikk: minst mulig tekst, fargekoding, tydelige variabler, alle mellomregninger, og korte forklaringer i den gule boksen.

## Status: forelesning 10, kildekontroll og rettelser (2026-11-29, ikke godkjent ennå)

**Visuell kontroll av CLRS-figurer (PDF-sider åpnet og lest):**
- Figur 22.3 (RELAX), s. 610: eksempel a har u.d = 5, v.d = 9, w = 2, og v.d blir 7. Eksempel b har v.d = 6, og v.d endres ikke. RELAX-pseudokoden i boken er lik vår.
- Figur 22.4 (Bellman-Ford), s. 613: grafen og vektene i simuleringen stemmer. Sluttverdiene er s 0, t 2, x 4, y 7, z −2. Pseudokoden (s. 612) er den samme som i simuleringen: linje 1–8.
- Figur 22.5 (DAG-SP), s. 618: rettet. Simuleringen brukte en egen graf, men var merket som CLRS 22.5. Grafen er nå den samme som i figuren: r, s, t, x, y, z. Sluttverdiene er s 0, t 2, x 6, y 5, z 3, og r er ∞ fordi r ikke kan nås fra s. Kontrollert i nettleseren.
- Figur 22.6 (Dijkstra), s. 621: grafen i simuleringen er lik figuren. Sluttverdiene er s 0, t 8, x 9, y 5, z 7.

**Gjenstående før godkjenning:**
- Nettundersøkelse for RELAX og for BF, DAG-SP og Dijkstra er ikke gjort på nytt i denne runden. Den sist dokumenterte undersøkelsen er fra runde 3 og 4.
- Simuleringene er ikke gjennomgått steg for steg i denne runden. Verdiene er kontrollert, men ikke alle mellomsteg.
- Temasidene, algoritmebankoppføringene og eksamensrepetisjonen er ikke lest på nytt i denne runden.
- Øvingsoppgaver og eksamensoppgaver er ikke gjennomgått, i tråd med instruksen.

*Status:* Ikke pushet, ikke merget og ikke publisert. Utviklingsserveren kjører på port 5180.

## Permanent pedagogisk referanse (gjelder forelesning 10–14 og sluttkontrollen)

**Rekkefølgen av kilder er uendret:** pensumheftet, foreleserens lysark (pseudokode og temainndeling), CLRS 4. utgave, deretter nettressurser for pedagogisk inspirasjon. Nettressurser erstatter ikke pensum eller pseudokode.

**Pedagogiske referanser:**
- **Foreleserens egne visualiseringer** (lysarkene) er utgangspunktet for figurer og simuleringer.
- **Insertion-Sort** (forelesning 1) er referansen for fargekoding, variabelpanel, korte forklaringer og sammenheng mellom figur, kode og tekst.
- **AlgoMonster** (algo.monster) er referansen for hvordan kode, variabler, datastrukturer og beregninger vises samtidig. Det er videoen «Learn Dynamic Programming with Animations – Full Course for Beginners», og den er studert i denne runden via skjermbilde.
- **AlgoMaster** (algomaster.io/animations/dsa/dijkstra) er studert for Dijkstra. Den har en tydelig inndataboks, teller for steg, og én linje som forklarer hvert steg.
- **VisuAlgo**, **USFCA Galles** og **Algorithm Visualizer** brukes til å søke etter etablerte visualiseringer for hver algoritme.

**Observasjoner fra AlgoMonster-videoen (dynamisk programmering, min cost climbing stairs):**
- Kodepanelet er mørkt, med syntaksfarger og en tydelig aktiv linje.
- Variablene vises som bokser med sin verdi, og hver variabel har en egen farge. Den samme fargen brukes i figuren (`prev2`, `prev1`, `current`).
- Indekser står i fargede sirkler under elementene, og de samme indeksene brukes i koden.
- Tids- og minnekompleksitet står som etiketter på skjermen.

**Hva vi bruker av dette:** farger som er konsekvente mellom figur, variabelpanel og kode; variabelverdier vist i figuren; én kort forklaring per steg; indekser og noder merket likt som i kode. Vi kopierer ikke mørkt design. Studienotaters lys- og mørk modus beholdes.

**Praktiske eksempler:** der det gir pedagogisk mening, introduseres algoritmen med et enkelt problem, for eksempel steder koblet med veier der kantvektene er avstand eller kostnad. Den samme grafen brukes til pseudokoden og fremgangsmåten. Dette er ikke gjort ennå for forelesning 10.

*Status:* Ikke pushet, ikke merget og ikke publisert. Utviklingsserveren kjører på port 5180.

## Permanent krav: visuell undervisning er hovedprioriteten (alle forelesninger, også 11–14 og sluttkontrollen)

- Illustrasjoner, simuleringer, fargekodede figurer og korte mellomregninger er hovedinnholdet. Tekst støtter figurene, ikke omvendt.
- Hvert begrep og læringsmål vurderes først for en visuell forklaring. Tekst brukes bare der figuren ikke kan si det alene.
- Pseudokode vises én gang per simulering, og er den offisielle fra lysarkene. Separate kodeblokker bare når de har et eget pedagogisk formål.
- Lange utledninger, korrekthetsbevis og detaljer står i sammenleggbare fordypningsbokser. Kjøretidens resultat og en kort visuell begrunnelse står alltid synlig.
- Pensumdekning er fortsatt absolutt. Tekst erstattes med bedre visuelle forklaringer, ikke fjernes.

## Status: forelesning 10, visuell omlegging (2026-11-29, ikke godkjent ennå)

- **DAG-Shortest-Paths:** tema 1 starter med en visuell DP-simulering på CLRS figur 22.5-grafen. Den viser for hver node inn-naboene, alternativene u.d + w(u, v), minimum og π. Deretter kommer RELAX-simuleringen og DAG-SP-simuleringen med offisiell pseudokode. De åtte nummererte tekstpunktene er fjernet.
- **Gjentatt pseudokode** er fjernet fra temasidene. Den offisielle pseudokoden står i simuleringene.
- **Kjøretid:** resultatet står synlig som én linje. Utledningene ligger i fordypningsboksene.
- **Bellman-Ford og Dijkstra:** tekstblokker er redusert. Bevis og kjøretidsutledninger ligger i fordypningsbokser.
- **Gjenstående:** en visuell gjennomgang av Bellman-Ford- og Dijkstra-simuleringene steg for steg, en ny gjennomgang av algoritmebanken og eksamensrepetisjonen, og en ny pensumsjekk mot pensumheftet etter omleggingen.

*Status:* Ikke pushet, ikke merget og ikke publisert. Utviklingsserveren kjører på port 5180.

## Status ved stopp: forelesning 10 (2026-11-29, ikke godkjent)

Arbeidet stoppes her på forespørsel. Alle lokale commits, simuleringer, temasider, algoritmebanken og dette dokumentet er beholdt. Ingenting er pushet, mergeet eller publisert. Utviklingsserveren kjører på port 5180. Forelesning 11 er ikke påbegynt, og forelesning 1–9 er ikke endret.

**Det som er gjort (lokale commits):**
- Temastruktur etter foreleserens nummerering: Tema 1 DAG-Shortest-Paths, Tema 2 Bellman-Ford, Tema 3 Dijkstras algoritme. Oversikt, eksamensoppgaver, øvingsoppgaver og eksamensrepetisjon er ikke nummerert.
- RELAX-simulering etter CLRS figur 22.3. Eksempelverdiene er 5, 9 og 2 (oppdatering) og 5, 6 og 2 (ingen oppdatering).
- DAG-Shortest-Paths-simulering på CLRS figur 22.5-grafen (r, s, t, x, y, z). Sluttverdiene er verifisert.
- Visuell DP-simulering på samme graf. Den viser inn-naboer, alternativer, minimum og π.
- Bellman-Ford- og Dijkstra-simuleringer fra tidligere runder. Grafene er kontrollert mot CLRS figur 22.4 og 22.6.
- Veikart-eksempel i oversikten, med s, a, b, t og minutter.
- Layout: figur til venstre, kontroller, kode, tabell, variabler og gul boks til høyre. Legender er fjernet. Fargeforklaringer står i første steg.
- Variabelpanel i formen `u = s`. d- og π-verdier i grafen har samme farger som i tabellen.
- Tekst på temasidene er redusert, og gjentatt pseudokode er fjernet. Utledninger og bevis står i fordypningsbokser.
- Algoritmebanken er rettet på Bellman-Ford-kjøretid, datastruktur for DAG-SP og ordvalg.

**Restpunkter (ikke gjort):**
1. **Desktop-layout** er ikke verifisert side om side. Nettleserpanelet er for smalt. Kontroller at grafen og høyre kolonne vises samtidig på 1280 px.
2. **Visuell steg-for-steg-gjennomgang** av Bellman-Ford- og Dijkstra-simuleringene etter layoutendringen.
3. **Pensumkontroll** mot pensumheftet (J1–J11, Z1–Z10) etter at teksten er redusert. Ingen nødvendig læringsmål må være borte.
4. **Algoritmebanken** er ikke gjennomgått etter omleggingen.
5. **Eksamensrepetisjonen** er ikke gjennomgått etter omleggingen.
6. **Nettundersøkelse** for hver algoritme er ikke gjort på nytt. AlgoMonster-visualiseringene av algoritmene er ikke funnet. Lenker til AlgoMonster-lesson-sider ga 404.
7. **Øvingsoppgaver** for forelesning 10 finnes ikke i dataene.
8. **Eksamensoppgaver og øvingsoppgaver** er ikke gjennomgått, i tråd med instruksen.
9. **Kvalitetsdokumentet** har flere eldre status-blokker for forelesning 10. De er ikke ryddet opp, og den nyeste er den siste i filen.

*Status:* Ikke pushet, ikke merget og ikke publisert. Utviklingsserveren kjører på port 5180.
