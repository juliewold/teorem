# Pedagogisk standard for TDT4160

Forelesningsmodulen dekker læringsmålene i TDT4160 Datamaskiner. Hver forelesning
skal gjøre det mulig å løse eksamensoppgaver selv. Stoffet bygges derfor ut fra
eksamen, ikke fra lysarkene alene.
Felles krav til struktur og kilder står i [standarden for pensumgjennomganger](pensumgjennomgang-standard.md).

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

### Figurer integrert i undervisningen

- En figur hører til steget den forklarer. Den plasseres der studenten trenger den, og ikke samlet i en egen blokk.
- Hver figur har en tekst som sier hva studenten skal se på: hvilken rad, kolonne, bit eller port.
- Tabeller erstattes med figurer eller korte lister der det går. En tabell beholdes når verdiene skal leses opp.
- Gjentakelse fjernes. Samme forklaring står bare ett sted i temaet.

### Skille innhold og kilde

- Pensum, lysark og sensorveiledning er kilder. Kontroller figurer mot dem.
- Når sensorveiledningen og lærebok eller standard ikke stemmer, skal avviket skrives ut
  i forelesningen. Ikke velg den ene verdien stille.

## Visuell undervisning

> **Status: gjelder fra `refactor/tdt4160-visual-learning`, startet med forelesning 1.** Algdat (TDT4120) er designstandarden.
> Algdat endres ikke. Kjente kilder: `docs/standarder/visuell-standard-simulering.md` og `src/data/tdt4120-forelesninger/shared/`.

- **Figuren er hovedundervisningen.** Teksten forklarer det figuren ikke viser. Det som kan vises med en figur, skrives ikke som tekst.
- **Mindre tekst, uten tap av pensum.** Erstatt lange forklaringer med bedre visualiseringer. Gjentakelser og fyll fjernes.
- **Konkrete verdier i figuren.** Tall, adresser og bit vises direkte i figuren, ikke i en tekst under den.
- **Forklaringer nær det de forklarer.** Etiketter og piler ligger ved det de peker på.
- **Fast fargebetydning.** Samme begrep har samme rollefarge i hele faget. Bruk `rolleStil` og `ROLLE_FOR`.
- **Marker det som skal huskes.** Definisjoner, formler, sentrale regler, fremgangsmåter, vanlige feil og eksamensrelevante begreper.
  Ikke marker alt. Bruk `t4160-nokkel` for det studenten må huske, og gjerne én markering per tema.
- **Kompakt layout.** Figuren fyller ikke bredden hvis den er liten, men er sentrert. Små figurer i store bokser unngås.
  Flere små felt står ved siden av hverandre. Enkle regnestykker vises kompakt.
- **Ingen kutt og ingen overlapp.** Figurer, piler, verdier og etiketter skal ligge innenfor `viewBox` og ikke krysse hverandre.
  Kontrolleres i nettleseren i lys og mørk modus, og på mobil.
- **Simuleringer.** Samme grensesnitt som i Algdat: tydelig starttilstand, aktivt steg, fremheving av det som endres, konkrete verdier,
  kort forklaring, stegindikator (`Steg x/y`) og knappene Forrige, Neste og Nullstill.
  Knappene står på fast plass også når de er deaktivert. Studenten skal kunne trykke Neste gjentatte ganger uten å flytte musen.
  Enkle begreper får en statisk figur, ikke en steg-for-steg-simulering, når en god statisk figur er tydeligere.
- **Originalen er faktagrunnlaget for sentrale arkitekturfigurer.** Datastier, kretser, prosessorarkitekturer og
  tilstandsdiagrammer skal ha samme komponenter, multipleksere, registre, kontrollenhet og koblinger som figuren i
  originalforelesningen eller læreboken. Ingen egne, forenklede erstatninger. Figuren tegnes på nytt i SVG med egne
  former og farger, og kildefiguren publiseres ikke direkte uten rettigheter.
- **Algdat er standarden for presentasjon og interaktivitet.** Knappene står fast, aktive deler har rollefarge, verdiene
  vises i komponentene, og forklaringen oppdateres sammen med figuren.
- **Figur, aktivt steg og knapper vises samtidig.** På desktop står figuren og forklaringen side om side, og knappene står
  fast over figuren. Studenten skal ikke måtte scrolle for å gå gjennom simuleringen. Stegindikatoren viser hvor i
  instruksjonen eller syklusen studenten er.
- **Aktive deler styres av kontrollsignalene.** Komponentene, ledningene og tilstanden som vises som aktive, følger
  kontrollordet i det aktive steget. Figur, tilstandsdiagram og kontrollsignaler oppdateres i samme steg.
- **Klokkesyklusoversikt for samlebåndseksempler.** Alle eksempler med samlebånd i forelesninger og eksamensbanken viser en
  fullstendig klokkesyklusoversikt: instruksjonene nedover, klokkesyklusene bortover, og hver celle markert med IF, ID, EX, MEM eller WB.
  Rekkefølgen er fast: først samlebåndet uten farer, så avhengighetene og farene uten tiltak (stiplede piler, røde feil),
  og deretter tiltaket (oransje videresending, stans som stiplet boble, tømte instruksjoner ved flush).
  Oversikten bruker `shared/klokkesyklus.tsx` (`Klokkeoversikt`). Hele programmet vises, med startverdier.
  Den stegvise gjennomgangen markerer aktuell klokkesyklus. Samlebåndsfiguren kan stå som supplement, men klokkesyklusoversikten skal alltid være med.
- **Full prosessorfigur for samlebåndsprosessorer.** Når en forelesning viser videresending, faredeteksjon, stans, flush eller
  unntak, brukes hele samlebåndsprosessoren, ikke forenklede bokser. Den har multipleksere, samlebåndsregistre, kontrollsignaler,
  videresendingsenheten og faredeteksjonsenheten, med samme komponenter og plassering som foreleserens figur og læreboken.
  Figuren tegnes på nytt i SVG (`forelesning-08/lec8-prosessor.tsx`), og kildefiguren publiseres ikke. Aktive komponenter, ledninger
  og verdier får rollefargen for steget, og figuren oppdateres i samme steg som klokkesyklusoversikten og registerverdiene.
- **Avhengighet har én farge.** Et register som skaper en avhengighet får én farge for hele eksemplet. Fargen brukes på
  registernavnet i alle instruksjonene der registeret inngår, på pilen som viser avhengigheten, på verdien i registerfila og
  på ledningen som bærer verdien i samlebåndsfiguren. Den er ikke rollefargen, så den kan ikke forveksles med en rolle i samme figur.
  Fargekartet bygges med `fargekart` i `forelesning-08/lec8-stil.ts`, og teksten fargelegges med `segmenter` i `shared/farger.ts`.
- **Instruksjoner har egen farge.** I1, I2 og I3 har hver sin farge (`INSTRUKSJON_FARGE`). Fargen brukes på radnavnet i
  klokkesyklusoversikten, på instruksjonen i samlebåndsregistrene, og på instruksjonsnummeret i forklaringen.
- **Teksten bruker samme farger som figuren.** Registre og instruksjonsnumre i forklaringen under figuren får samme farge som
  i figuren og oversikten. Forklaringen ligger rett ved figuren, og den sier bare det som sykelen viser.
- **Marker det som virker nå.** Enheter som gjør arbeid i sykelen, markeres med en sirkel, slik foreleseren sirkler
  videresendingsenheten og faredeteksjonsenheten. En mux som velger en annen kilde, får rollefarge. Inaktive komponenter og
  ledninger uten signal er nedtonet og grå. Det er ikke nok å fremheve; resten skal bort i bakgrunnen.
- **Stans markeres som i presentasjonen.** Ved stans er faredeteksjonsenheten, mux-en som nuller kontrollsignalene, og
  IF/ID som holdes, markert samtidig. Stans er tilstandsfarge, og IF/ID har stiplet kontur.
- **Videresending markeres som i presentasjonen.** Den aktive videresendingsenheten har sirkel, og bare de muxene som
  faktisk velger videresending er aktive. Verdien som videresendes, står ved muxen med registerfarge.
- **Fagstoff fjernes ikke for å korte ned.** Forenkle forklaringen, ikke pensumet. Det som står i presentasjonen, skal være
  med i forelesningen. Stoff som er merket i presentasjonen, men ikke er pensum, skal være merket slik, ikke fjernet.
- **Lærerens grep som standard.** Avhengigheten vises med samme farge i alle instruksjonene. Figuren fremhever kun det som er
  relevant for steget. Kort tekst ved figuren forklarer det som skjer nå.

- **Sticky krever `overflow: visible`.** Simuleringer med klebende knapper må overstyre `overflow` på `.t4160-sim`,
  ellers blir den nærmeste scrollbeholderen den som klebes til. Se datastien i forelesning 4 og 6.

## Eksamenskort

> **Status: gjelder fra `refactor/tdt4160-visual-learning`, startet med forelesning 1.** Forelesning 1 er mal.
> Eldre forelesninger bruker fortsatt `Eksamenskort`, og legges om til `Oppgavekort` når de omarbeides.
> Regelen om at eksamensløsninger skal være åpne som standard er erstattet av regelen under.

Hver eksamensoppgave er ett sammenleggbart kort, `Oppgavekort` i `shared/oppgavekort.tsx`:

1. **Overskriften** viser kilde (for eksempel «K25 oppgave 4.2»), en kort tittel som sier hva oppgaven handler om, og
   merket «Parafrasert eksamensoppgave» eller «Illustrasjon, ikke eksamensoppgave». En pil viser om kortet er åpent eller lukket.
2. **Kortet er lukket som standard.** Studenten åpner det ved å trykke på overskriften. Det finnes ingen egen knapp
   for å skjule løsningen.
3. **Åpent kort** viser oppgaveteksten omskrevet med egne ord, og eventuelt «Må kunne selv» (for eksempel potenser av 2).
   Oppgaveteksten gjentas ikke under en egen «Hva skal vi finne?»-overskrift når spørsmålet allerede er tydelig.
4. **Løsningen** vises direkte, med figurer, formler og nødvendige mellomregninger. Løsningsstegene er nummererte, med
   en forklaring på **hvorfor** steget gjøres. Mellomverdier har rollefarge (`Tall`).
5. **Svaret** står sist i en egen, tydelig markert boks: «Dette kan du skrive på eksamen».

Oppgavekortet har ikke fast firedelt struktur. Deler som ikke trengs, utelates. Kilden og skillet mellom
eksamensoppgaver og egenutviklede oppgaver skal alltid være synlig.

Eldre `Eksamenskort` i `shared/eksamenskort.tsx` brukes av forelesninger som ikke er omarbeidet ennå. Eldre `EksamenBoks`
i `shared/eksamen.tsx` bruker det. Illustrasjoner bruker `type="illustrasjon"` og merkes med «Illustrasjon, ikke eksamensoppgave».

Krav til innholdet:

- Kontroller oppgavenummer, poengsum, tall, bitfelt og løsningssteg mot kildens PDF før kortet skrives.
- Hvis løsningsforslaget har feil eller avviker fra pensum, skriv avviket ut i kortet. Ikke rett det stille.
  Eksempel: løsningsforslaget til K25 oppgave 2.2 skriver «legges sammen» om `sub`.
- Hvis oppgaven bare dekker et delspørsmål, skriv hvilket delspørsmål. Ikke påstå at hele oppgaven er dekket.
- Forklar hvorfor hver regneoperasjon gjøres. Vis ikke bare regnestykket.
- Ord fra senere forelesninger forklares med en enkel setning første gang de brukes.
- Ikke lag en oppgave for å dekke et mål. Hvis et mål ikke har eksamensrelevans, skriv det ut og gå videre.

## Kunnskapstyper

Bruk disse etikettene konsekvent i tabeller og på oversiktssider:

- **Må kunne selv:** må kunne gjengi eller bruke uten hjelpemidler på eksamen.
- **Kan slå opp:** står på referansearket eller i oppgaven. Leseren må vite hvor.
- **Grunnforståelse:** trengs for å forstå oppgaven, men testes sjelden direkte.

## Referansearket

Referansekortet (RISC-V Reference Card TDT4160) skal være tilgjengelig direkte fra forelesningene og fra
eksamensoppgavene. Bruk komponentene i `shared/referansekort.tsx`:

- `ReferansekortKnapp` åpner kortet i en dialog, slik at studenten kan se kortet uten å forlate oppgaven.
  Den vises automatisk i eksamenskortet når det finnes henvisninger til kortet.
- Kortet kan forstørres med zoom i leseren, og hele dokumentet kan åpnes i ny fane.
- Mobil, desktop, lys og mørk modus skal fungere.

**Distribusjon.** PDF-en legges ikke i repoet eller publiseres før distribusjonsrettighetene for kommersiell bruk
er avklart. Til da er `REFERANSEKORT_URL` i `shared/referansekort-konfig.ts` satt til `null`. Da returnerer
`ReferansekortKnapp` ingenting, og knappen vises ikke på den publiserte siden. Sett lenken til en autorisert
offentlig kopi når den finnes, så vises knappen automatisk.

**Lokal forhåndsvisning.** I utviklingsserveren kan en lokal kopi vises. Sti til filen settes i `.env.local` som
`REFERANSEKORT_PDF_LOKAL`, og `vite.config.ts` serverer den på `/__referansekort-lokal.pdf` bare under `vite`-serveren.
`.env.local` er ignorert av Git. Filen kopieres ikke inn i repoet eller i bygget (`dist`), og stien skal ikke
committes. Bruk placeholder-verdier i eksempelfiler.

**Aktiv bruk.** Når kortet brukes i en oppgave, skal henvisningen si hvilken del av kortet studenten skal se på:

- Registertabellen: finn registernummeret som tilsvarer et ABI-navn, for eksempel t1.
- Instruksjonslisten: finn hva instruksjonen gjør og hvilket format den har.
- Instruksjonsformatene: finn bitposisjonene for rs1, rs2 og rd i R-formatet.
- Pseudoinstruksjonene: finn hvilke ordinære instruksjoner de tilsvarer.

Vis den relevante informasjonen visuelt ved siden av løsningssteget, med samme pedagogiske farger som i
assemblykoden og figurene. Studenten skal lære å finne informasjonen selv, ikke bare få vite at den står på kortet.

Skill tydelig mellom tre ting:

- **Står på referansekortet:** registernavn, instruksjonsliste, formater og bitposisjoner.
- **Oppgis i eksamensoppgaven:** verdier i tabeller i oppgaven, for eksempel opcode og funct.
- **Må kunne selv:** det som ikke står noe sted.

Opcode- og funct-verdiene står ikke på kortet, og må ikke presenteres som informasjon fra kortet. Kontroller alle
henvisninger til kortet mot PDF-en, også hvilke kolonner og formater som finnes.

## Eksamensoppgaver

- Referer til eksamen og oppgavenummer, for eksempel «K25 oppgave 4.2».
- Plasser oppgaven der stoffet behandles. En oppgave som krever senere stoff, hører til i den forelesningen.
  Fullstendige oppgaver om hurtigbuffer hører til i forelesningen om hurtigbuffer. Introduksjonsforelesningen
  bruker bare en illustrasjon, merket som illustrasjon.
- Kontroller at hver oppgave og hver løsning faktisk står i kilden før den refereres. Oppgi ikke løsningsmetode
  som om den var fra eksamen hvis den er laget av oss.
- Kildeteksten i eksamenskortet skal bruke samme oppgavenummer som PDF-en, for eksempel «August 2021, oppgave 2».
  Poengsummer tas bare med når de står i kilden.
- Figurer i oppgaven kontrolleres mot bildet i PDF-en, ikke bare mot tekstlaget. Tekstlaget inneholder ikke kretser.
- Sensorveiledningens verdier og forklaringer skilles fra vår egen forklaring. Skriv «følger løsningsforslaget»
  der løsningen står i kilden, og skriv det eksplisitt når forklaringen er vår egen.
- Avklar publiseringsrettigheter før eksamenstekst legges ut. Oppgavene skrives om med egne ord.
- Merking: eksamensoppgaver merkes «Parafrasert eksamensoppgave». Oppgaver som vi har laget selv, merkes
  «Egenutviklet», for eksempel under «Prøv selv: egenutviklede spørsmål». Illustrasjoner merkes «Illustrasjon, ikke eksamensoppgave».
- Kvalitetssjekk før merge: sammenlign hvert kort med PDF-en for oppgavenummer, poeng, tall, figurer og løsningssteg.
  Figurer kontrolleres mot bildet i PDF-en. Avvik mellom løsningsforslag og lærebok skrives ut i kortet.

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

## Krav til kommende forelesninger

Alle kommende TDT4160-forelesninger skal oppfylle dette. Detaljene står i avsnittene referert under.

- **Profesjonelt kursspråk** egnet for et kommersielt kurs: korte, presise setninger på bokmål. Se «Språk».
- **Mange pedagogiske illustrasjoner** i Algdat-paletten, med rollefarger og figurer der studenten trenger dem. Se «Visuell standard».
- **Figurer integrert direkte i undervisningen**, ved steget de forklarer, og ikke samlet i egen blokk. Se «Figurer integrert i undervisningen».
- **Minst mulig tekst** uten tap av nødvendig faginnhold. Figurer erstatter tekst og tekstlister der det går. Dypere stoff flyttes til `<details>`. Se «Tekst og forklaringer».
- **Tydelig struktur for eksamensoppgaver**: oppgave, hva som skal finnes, løsningsmetode og ferdig eksamenssvar, i samme rekkefølge som i «Eksamenskort».
- **Konkrete henvisninger til referansearket**: hvilken del av kortet det gjelder, for eksempel bit-diagrammet for I-format eller registertabellen. Se «Referansearket».
- **Kvalitetssikring mot originale eksamensoppgaver og løsningsforslag**: oppgavenummer, poeng, tall og løsningssteg kontrolleres mot PDF-en før kortet skrives. Se «Eksamensoppgaver».

## Språk

- Brukergrensesnittet er på norsk (bokmål). Teksten er skrevet til studenter generelt, ikke til en enkelt leser.
- Bruk korte, naturlige og pedagogiske formuleringer. Minst mulig tekst, og flest mulig figurer, ikoner og
  nummererte steg. Tabeller er for talldata.
- Ikke skriv interne kommentarer om utvikling, kildegjennomgang eller implementering i undervisningen.
- Ikke henvis til private Google-disker, lokale mapper, personlige eksamensforberedelser eller lysark med
  sidenummer. Behold faglige kildehenvisninger: pensum (kapittel og figurnummer i læreboken), eksamen og
  oppgavenummer, og sensorveiledning.
- Ikke skriv merknader om hvorvidt et enkelt eksempel er hentet fra lysarkene. Ta med faglige presiseringer og
  kildeavvik der de har betydning for svaret.
- Alle forklaringer skal være forståelige uten å ha lest andre forelesninger først. Forkunnskap refereres eksplisitt.

## Kontroll

- Kjør `npx tsc -b`, `npx eslint <filer>`, `npm test` og `npm run build` før commit.
- Kontroller at figurer og simuleringer er lesbare i lys og mørk modus og på
  smale skjermer.
