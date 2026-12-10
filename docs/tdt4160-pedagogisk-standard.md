# Pedagogisk standard for TDT4160

Forelesningsmodulen dekker læringsmålene i TDT4160 Datamaskiner. Hver forelesning
skal gjøre det mulig å løse eksamensoppgaver selv. Stoffet bygges derfor ut fra
eksamen, ikke fra lysarkene alene.

## Arbeidsrekkefølge før hver forelesning

1. Gå gjennom relevante tidligere eksamener og sensorveiledninger. Notér hvilke
   oppgaver som bruker temaet, og hvilke delsteg de krever.
2. Finn nøyaktig hva leseren må forstå og beherske for å løse disse oppgavene.
3. Finn forkunnskapene som trengs. Kontroller dem mot de offisielle læringsmålene,
   forelesningene og øvingene.
4. Dekk alle offisielle læringsmål i forelesningen. Detaljnivået styres av
   eksamensrelevansen: mål som er sentrale på eksamen får mer tid, mål med lav
   eksamensrelevans holdes korte.
5. Ikke gjenskap lysarkene. Bruk lysarkene som kilde for innhold og rekkefølge der
   de er nødvendige, og kontroller alle figurer og formler mot kilden.

## Struktur for hvert tema

Temaet bygges opp rundt eksamensoppgaven, ikke rundt en fast mal. Bruk disse delene
når de gjør temaet lettere å forstå, og utelat dem når de bare gir mer tekst:

1. **Mål og kunnskapstyper.** Læringsmålet og etiketten for hver del av stoffet.
2. **Figur eller simulering først.** Vis det konkrete før teorien.
3. **Forklaring fra grunnen.** Kort, og bare det som trengs for å løse oppgavene.
4. **Eksamensoppgaver.** Hver oppgave i et eksamenskort med fire faste deler, se «Eksamenskort».
5. **Prøv selv.** Korte oppgaver, svaret gjemt bak en knapp.
6. **Utvidelse.** Dypere stoff i sammenleggbare seksjoner (`<details>`).

## Visuell standard

> **Status: godkjent (2026-12-10).** Standarden gjelder alle kommende TDT4160-forelesninger.
> Et tidligere utkast ble avvist fordi forelesningen fungerte mer som et oppslagsverk enn et
> visuelt læremiddel, og fordi minnekartet hadde overlappende tekst, adresser og piler.

Kravene under er en konkretisering av det som ble avvist.
Modellen er interaktive læremidler som VisuAlgo og simuleringene i TDT4120.

- **Ett konsept om gangen.** Konkret eksempel først, deretter figur, og teori sist.
- **Ingen overlapp.** Tekst, piler, adresser og etiketter skal ikke krysse hverandre.
  Kontroller det i nettleseren, og mål tekstens plass i SVG-en der det er tvil.
- **Bruk plassen.** Figuren skal fylle bredden i innholdsfeltet uten å bli unødvendig stor.
- **Fargede kodevinduer** med monospace-skrift. Roller har fast farge (se tabellen under).
- **Knytt sammen.** Kode, registre, bitfelt, adresser og verdier skal peke på hverandre
  med fargede piler eller kurver, ikke bare stå ved siden av hverandre.
- **Referansekortet aktivt.** Vis hvilke felt kortet gir, og hvor de ligger, i figuren.
- **Visuell kontroll før godkjenning.** TypeScript, lint og tester er ikke nok. Ferske
  skjermbilder i lys og mørk modus, mobil og desktop skal inspiseres før visningen
  godkjennes. Et utdatert skjermbilde, eller et skjermbilde i feil tema, gjelder ikke.

- **Ikoner og illustrasjoner.** Når et tema har flere typer eller idéer, tegnes hver av dem som egen
  liten illustrasjon eller ikon. Farget tekst i en boks er ikke en figur.
- **Ikke gjenta.** Tekst, tabell, figur og bildetekst skal ikke si det samme. Bildetekst brukes bare
  når figuren trenger en forklaring som ikke står i selve figuren.
- **Figuren står der den forklarer.** Ingen egen samlet «visuelt»-seksjon.
- **Automatisk kontroll.** I nettleseren skal ingen tekst være klippet utenfor SVG-en eller overlappe
  annen tekst, i både lys og mørk modus.

Paletten er hentet fra TDT4120 (Algdat), `lec12-farger.tsx` og `forelesninger.css`, og ligger i
`forelesning-03/lec3-farger.ts`. Hver rolle har en pastellbakgrunn med mørk tekst, en sterk farge
for kanter, og en lysere variant som brukes for tekst og piler på mørk side. Pastellbakgrunnen er den
samme i lys og mørk modus, som i Algdat. Bruk `rolleStil`, `brikkeStil` og `rolleFarge`. Ikke bruk
faste fargeverdier i figurer. Alle roller i TDT4160 skal bruke denne paletten, også simulatorer og
eksamensbokser.

Teknisk: den delte stilen `.fl-root svg text` i `forelesninger.css` overstyrer skriftfarge
og størrelse på SVG-tekst. Sett `fill` og `fontSize` som inline stil i nye figurer.
Nøytrale farger for bokser og tekst i SVG-er følger temaet (`var(--surface)`, `var(--fg)`, `var(--muted)`).

Forelesningene er visuelle læremidler, ikke digitale lærebøker. Standarden under
gjelder alle forelesninger, og F3 er malen.

### Fargeregel

Samme rolle har samme farge i alle figurer, kodevinduer og forklaringer i faget.
Fargen følger rollen i instruksjonen, ikke registernummeret. Samme register kan
derfor ha ulik farge i ulike steg, fordi rollen er ulik (for eksempel lest i ett steg,
skrevet i et annet).

| Rolle | Farge | Brukes for |
| --- | --- | --- |
Tabellen viser kantfargen (`c` i `F3_FARGER`), som brukes for piler og kanter. Pastellbakgrunnen
og teksten for rollen hentes med `brikkeStil`.

| Rolle | Kantfarge (`c`) | Brukes for |
| --- | --- | --- |
| opcode | `#7c3aed` (fiolett) | Hvilken instruksjon, og mnemonic i kodevinduer |
| funct3 | `#c2410c` (oransje) | Variant innen en gruppe |
| funct7 | `#92400e` (brun) | Flere varianter (R-format) |
| rd | `#0f766e` (blågrønn) | Register som skrives |
| rs1 | `#15803d` (grønn) | Første register som leses, og basisadresse i lw og sw |
| rs2 | `#be185d` (rosa) | Andre register som leses, og verdien som lagres i sw |
| imm | `#2563eb` (blå) | Konstant eller offset |
| pc | `#b45309` (amber) | Adressen til instruksjonen som kjøres, og hopp |
| minne | `#526277` (skiferblå) | Adresser og verdier i minnet |

Tekst på pastellbakgrunnen har minst 4,5:1 kontrast for alle rollene (WCAG AA for vanlig tekst).
Kantfargene har minst 4,4:1 mot bakgrunnen. Dette er beregnet fra verdiene i `F3_FARGER`, og er ikke
testet automatisk.
I stakkfiguren får ra og s0 fargen for sin rolle i hvert steg: rosa når de lagres (rs2),
og grønnblå når de hentes (rd). Verktøy i oppstart har kontur uten farge, og filer har grå flate.

### Rollekart for F1, F2 og E1

F1, F2 og E1 bruker de samme Algdat-rollene som F3 og F4. Koblingen ligger i `ROLLE_FOR` i
`shared/farger.ts`, så en forelesning kan bruke navn som betyr noe i stoffet, mens fargen er den
samme som i resten av faget.

| Forelesningsrolle | Algdat-rolle | Brukes for |
| --- | --- | --- |
| `verdi` | imm (blå) | Tall og verdier, og et bit som er 1 |
| `instruksjon` | opcode (fiolett) | Instruksjonen og operasjonen den utfører |
| `valg` | funct3 (oransje) | Valg av operasjon, og advarsler som overflyt |
| `kilde` | rs1 (grønn) | Første kilde (A) |
| `kilde2` | rs2 (rosa) | Andre kilde (B) |
| `mål` | rd (blågrønn) | Resultatet (C) |
| `tilstand` | pc (amber) | Bærtall, klokke og programteller |
| `minne` | minne (skiferblå) | Minneadresser og minneceller |

Inaktive verdier og bit som er 0 får nøytral, nedtonet stil (`INAKTIV_STIL`). Ledninger uten signal
er grå, og ledninger med signal får rollefargen for siden.

Kontroll: `F3_FARGER` i `forelesning-03/lec3-farger.ts` er definisjonene. `FELT_FARGE` og `PC_FARGE` i
`forelesning-03/riscv.ts` peker på pastellbakgrunnene. Testen `hver rolle har en fast farge` i
`tests/tdt4160-forelesning-3.test.mjs` sjekker at variablene peker riktig, ikke kontrasten.

### Aktive og inaktive elementer

- **Aktivt:** sterk farge, fet skrift eller rød kant for endrede registre.
- **Inaktivt:** nedtonet (for eksempel `opacity: 0.45`) eller grå.

### Piler og dataflyt

- Lasting: fargen for `rd` (verdien kommer inn i registeret).
- Lagring: fargen for `rs2` (verdien går ut av registeret).
- Hopp: gul, med en stiplet grå linje for neste linje uten hopp.

Piler vises mellom brikker i en kjede, så du ser hvor verdien kommer fra og hvor den går.

### Kodevinduer

Assembly i kodevinduer skrives med mnemonic i opcode-fargen og hvert register og
hver konstant i rollefargen (`KodeLinje` i `lec3-sim.tsx`). Den aktive linjen markeres.

### Tekst og forklaringer

- Ett konsept om gangen, og et konkret eksempel først.
- Korte forklaringer ligger ved den figuren de forklarer, ikke samlet nederst.
- Mellomregninger vises som brikker med rollefarge, for eksempel `x3 = x1 (5) + x2 (7) = 12`.
- Tabeller brukes bare for talldata som skal sammenlignes, ikke for tekst. Erstatt tekstlister med figurer, ikoner eller korte steg.
- Ikke fjern nødvendige forklaringer for å spare tekst. Flytt dypere stoff til `<details>`.

### Interaktive simuleringer

- Kjør steg for steg, med en knapp for hvert steg og en knapp for å angre.
- Vis tydelig hva som endres: registeret, minneordet og PC blir markert.
- Tidligere steg blir stående, så utregningen kan følges hele veien.
- Hver simulering må kunne testes med konkrete instruksjoner og forventede verdier.

### Eksamensbokser

Eksamensoppgavene følger eksamenskortet, se «Eksamenskort» under.

### Eksempel med figur for hver oppgavetype

Hver oppgavetype som er på eksamen, skal ha en figur som viser utregningen. Ikke bare tekst.

### Skille innhold og kilde

- Pensum, lysark og sensorveiledning er kilder. Kontroller figurer mot dem.
- Når sensorveiledningen og lærebok eller standard ikke stemmer, skal avviket skrives ut
  i forelesningen. Ikke velg den ene verdien stille.

## Eksamenskort

> **Status: til vurdering (2026-12-10).** Strukturen gjelder alle kommende forelesninger når
> forelesning 1 er godkjent som mal.

Alle eksamensoppgaver bruker samme fire deler. Delene skal være lette å skille fra hverandre.
Komponenten `Eksamenskort` i `shared/eksamenskort.tsx` bygger dem, med `LosningSteg` og `Steg`
for løsningen og `Tall` for mellomverdier i rollefarge.

1. **Oppgave.** Kilde og oppgavenummer, oppgaveteksten og poengsum. Merk om teksten er
   **omskrevet**, og om oppgaven bare er et **delspørsmål**. Under teksten listes hva du
   **trenger** og hva du **trenger ikke** av det som står i oppgaven.
2. **Hva skal vi finne?** Det oppgaven spør om, med enkle ord.
3. **Løsning.** Nummererte steg. Hvert steg har en tittel, en mellomregning eller figur, og en
   forklaring på **hvorfor** steget gjøres. Løsningen kan skjules med en knapp, og er åpen som
   standard i undervisningsmodus.
4. **Dette kan du skrive på eksamen.** Kort og presist, i samme form som sensorveiledningen der
   den er tilgjengelig. Svaret skjules sammen med løsningen.

Krav til innholdet:

- Kontroller oppgaven og løsningen mot kildens PDF før kortet skrives. Tall, bitfelt, poengsum og
  nummerering skal stemme med løsningsforslaget.
- Hvis løsningsforslaget har feil eller avviker fra pensum, skriv avviket ut i kortet. Ikke rett det
  stille. Eksempel: løsningsforslaget til K25 oppgave 2.2 skriver «legges sammen» om `sub`.
- Hvis oppgaven bare dekker et delspørsmål, skriv hvilket delspørsmål. Ikke påstå at hele oppgaven
  er dekket.
- Hvis oppgaveteksten er forkortet eller skrevet om, merk den som omskrevet. Gjengi originalt sitat
  bare der publiseringsrettighetene tillater det.
- Forklar hvorfor hver regneoperasjon gjøres. Vis ikke bare regnestykket.
- Ord fra senere forelesninger, for eksempel offset, indeks og tag, forklares med en enkel setning i
  kortet første gang de brukes.
- Bruk referansekortet der det faktisk hjelper, og vis hvor informasjonen står på kortet.
- Ikke lag en oppgave for å dekke et mål. Hvis et mål ikke har eksamensrelevans, skriv det ut og gå
  videre.

## Kunnskapstyper

Bruk disse etikettene konsekvent i tabeller og på oversiktssider:

- **Må kunne selv:** må kunne gjengi eller bruke uten hjelpemidler på eksamen.
- **Kan slå opp:** står på referansearket eller i oppgaven. Leseren må vite hvor.
- **Grunnforståelse:** trengs for å forstå oppgaven, men testes sjelden direkte.

## Referansearket

- Ikke kopier referansearket inn i kildekoden eller i forelesningen.
- Vis hvor informasjonen står på kortet, forklar hvordan tabellene leses, og bruk
  samme symboler og terminologi som kortet.
- Ikke krev at leseren pugger verdier som står på kortet, for eksempel opcode,
  funct3 og funct7. Opcode- og funct-verdiene står ikke på referansearket; i
  eksamenen har de stått i en tabell i selve oppgaven.
- Lenk til kortet der det er relevant, og bruk en lenke til lagringsstedet der
  publiseringsrettighetene er uklare.

## Eksamensoppgaver

- Referer til eksamen og oppgavenummer, for eksempel «K25, oppgave 4.2».
- Ikke lag kunstige eksamensoppgaver for å dekke et mål. Hvis et mål ikke har
  eksamensrelevans, skriv det ut og gå videre.
- Kontroller at hver oppgave og hver løsning faktisk står i kilden før den
  refereres. Oppgi ikke løsningsmetode som om den var fra eksamen hvis den er
  laget av oss.
- Avklar publiseringsrettigheter før eksamenstekst legges ut.

## Kildekontroll av lysark og eksamensfigurer

- Bruk lokale PDF-er fra kursmappen når de finnes der. Søk i mappen og undermappene
  før du laster ned noe fra en delt disk. Last ned bare når filen mangler lokalt.
- Les tekst, figurer og tabeller med PyMuPDF (`import pymupdf`). Finn figursiden med
  søk i sidetekst, og render siden med `get_pixmap` i høy oppløsning. Zoom inn med
  `clip` på figurområdet når koblinger er små.
- Ikke skriv at en figur mangler før du har rendret siden. Tekstuttrekket inneholder
  ofte ikke figurene, men PDF-en gjør det.
- Skriv opp hva figuren viser, port for port eller linje for linje, og sjekk
  tolkningen mot sensorveiledningen. Noter tolkningen når figuren er tvetydig.
- Lagre renderte bilder og midlertidige filer utenfor Git-repoet. Ikke commit dem.
- Beskriv kilden med generelle ord. Ikke skriv lokale stier, mappenavn eller
  nedlastingsdetaljer i repoet.

## Språk

- Brukergrensesnittet er på norsk (bokmål).
- Bruk minst mulig tekst. Foretrekk figurer, ikoner, nummererte steg og korte forklaringer.
  Tabeller er for talldata.
- Alle forklaringer skal være forståelige uten å ha lest andre forelesninger
  først. Forkunnskap refereres eksplisitt.

## Kontroll

- Kjør `npx tsc -b`, `npx eslint <filer>`, `npm test` og `npm run build` før commit.
- Kontroller at figurer og simuleringer er lesbare i lys og mørk modus og på
  smale skjermer.
