# TDT4120: pedagogisk standard, struktur og arbeidsrutiner

Denne filen er grunnlaget for arbeidet med TDT4120-forelesningene i Studienotater. En ny Claude Code-chat skal kunne fortsette
arbeidet ut fra denne filen og dokumentene den viser til. Les dem i denne rekkefølgen:

1. Denne filen: prinsipper, struktur, kildekrav og rutiner.
2. `docs/visuell-standard-simulering.md`: den visuelle referansestandarden og tallbokser.
3. `docs/tdt4120-forelesninger.md`: filstruktur og teknisk gjeld.
4. `docs/tdt4120-pensumkontroll-forelesning-1.md`: eksempel på en fullstendig pensumkontroll.

## Status

| Forelesning | Status |
|---|---|
| 1 Algoritmer og kompleksitet | Ferdig og lokalt committet. Venter på Julies gjennomgang. Referansestandard. |
| 2 | Ikke startet. Til slutt, etter 3–14. |
| 3 Splitt og hersk | Revidert 2026-11-29: simuleringene er godkjent, rekursjonstrær og masterteorem er omarbeidet, pensumkontrollen er fullført (se `docs/tdt4120-pensumkontroll-forelesning-3.md`). Klar for Julies godkjenning. Forelesning 4 er ikke startet. |
| 4–14 | Ikke startet. Skal gjøres i rekkefølge 4, 5 … 14. |
| 2a og 2b | Ikke startet. Gjøres etter 14. |

**Ikke begynn på neste forelesning før den forrige er eksplisitt godkjent av Julie.**

## Mål

- Full pensumdekning. Ingen læringsmål skal utelates fordi de sjelden er på eksamen.
- Svært lite tekst. Læring skjer gjennom figurer, tall, farger, bevegelse og simuleringer.
- Læring for en nybegynner. Anta ingen forkunnskaper. Forklar fra bunnen av, og ta ett steg om gangen.
- Eksamensrelevans. Vis hvordan oppgavene løses, og hva som er vanlige feil.

## Pedagogiske prinsipper

1. **Intuisjon før formalisme.** Start med et praktisk eksempel og en figur. Abstrakte definisjoner, formler og pseudokode
   kommer først når intuisjonen er på plass. Pseudokoden skal fortsatt være den offisielle fra lysarkene.
2. **Visualiseringen er undervisningen.** Teksten støtter figuren. Ikke legg tekst til figurer i etterkant.
3. **Én idé om gangen.** Men en side kan ha flere figurer og mellomsteg, hvis det trengs. Målet er minst mulig tekst,
   ikke færrest mulig illustrasjoner.
4. **Alle mellomsteg skal vises.** Ikke hopp over steg som gjør resultatet forståelig.
5. **Kjøretid er kjernen.** Vis hva n er, hva en operasjon er, hvordan vi teller, hva som skjer når n øker, og hvorfor
   vi dropper konstanter og mindre ledd. Dette er særlig viktig for en elev som har slitt med det.
6. **Konsekvente farger.** Hver variabel, funksjon og rolle har én farge gjennom hele forelesningen: pseudokode,
   figurer, variabelpanel, formler og forklaring. Se `docs/visuell-standard-simulering.md`.
7. **Ikke gjenta eksempler uten grunn.** Bruk samme eksempel der det knytter sammen teori og simulering. Ikke gjenta det samme
   på flere temasider.
8. **Eksamen og øvinger som støtte.** Eksamensoppgaver og øvingsoppgaver skal vises med løsning steg for steg. Oppgaver
   som tilhører senere forelesninger, plasseres der de hører hjemme.

## Visuelle krav

- Store, tydelige figurer som bruker skjermbredden. Ikke små figurer omgitt av tekst og tomrom.
- Mac-inspirerte kodevinduer: mørk bakgrunn, avrundede hjørner, røde, gule og grønne prikker, linjenumre, markert aktiv linje.
- Sammenheng: aktiv kodelinje, illustrasjon, variabelpanel og forklaring viser samme steg.
- Verdier er firkanter, indekser er piller. Samme tallboks brukes overalt.
- Lys og mørk modus må fungere. Kodevinduene er mørke i begge.
- Testes på Mac- og iPad-bredde. Sjekk at ingenting kuttes i noe steg.
- Insertion-Sort-simuleringen i `forelesning-01/lec1-insertion-sim.tsx` er referansestandarden for senere simuleringer.
  Senere algoritmer skal tilpasses algoritmen. De skal ikke presses inn i samme layout.

## Pedagogisk tilleggsressurs: Kateter

Julie bruker Kateter (`https://kateter.no/kurs/algdat`) samtidig som hun går gjennom Studienotater. Kateter er laget av studenter for noen år siden. Det er ikke en offisiell faglig kilde, og den er ikke pensumliste eller fasit.

**Regler for bruk:**

- Velg eksempler, tall, arrayer, grafer, kantvekter og utregninger fra Kateter der det er hensiktsmessig, slik at Julie kan følge video og simulering med samme eksempel. Bruk helst ett godt felles eksempel, ikke flere som forklarer det samme.
- Legg en diskret lenke til relevant Kateter-video på temasiden, når videoen finnes.
- Les alltid rettelsene under videoene. Kontroller innholdet mot pensumheftet 2026, de offisielle forelesningsslidene og CLRS.
- Bruk alltid den offisielle pseudokoden fra lysarkene, selv om Kateter bruker en annen variant.
- Noen videoer dekker ikke dagens pensum, og noen inneholder faglige feil.
- Ikke påstå at en video er sett hvis den ikke er gjennomgått.

**Hva som er undersøkt (2026-11-29):** Kursoversikten og de åtte temasidene for Problemer og algoritmer, Datastrukturer, Splitt og hersk, Sortering i lineær tid, Rotfaste trestrukturer, Dynamisk programmering, Grådige algoritmer og Traversering av grafer. Videoene ligger ikke på temasidene. De ligger på underseksjonene, for eksempel `/kurs/algdat/splitt-og-hersk/merge-sort`, og de er Vimeo-spillere lastet inn i nettleseren. Vimeo-spilleren lastes dynamisk etter at siden er åpnet. Videoinnholdet er ikke lest i denne runden. Det som er lest er undertekst, illustrasjoner og Kateters egne rettelser i kommentarfeltet.

**Videoer funnet for Splitt og hersk:**

- Merge Sort (Vimeo, tittel «AD03 Merge Sort»): arrayet `58, 1, 3, 20, 5, 8, 19, 7`, med tre nivåer og tegnet diagram.
- Quicksort og Randomized Quicksort (Vimeo, «AD03 Quick Sort»): arrayet `3, 8, 7, 5, 9, 4, 2, 6`, pivot 6.
- Rekurrenser (Vimeo, «AD03 Intro og Substitusjon»): T(n) = T(n/2) + 1, med iterasjonsmetoden, og rekurrenstrær.

**Faglige merknader fra Kateter som må kontrolleres:**

- Quicksort-videoen viser etter den første partisjonen `3, 5, 4, 2, 6, 8, 7, 9`. Trinn for trinn etter pseudokoden i lysarkene gir `3, 5, 4, 2, 6, 7, 8, 9`. Dette må sjekkes før videoen anbefales for denne delen.
- Kommentarfeltet spør om RQ har forventet kjøretid Θ eller O. Kateter bruker O. Pensum (CLRS 7.4.2) gir Θ(n lg n) forventet.

## Eksempelvalg og gjennomgående regler for simuleringer

Gjelder alle forelesninger. Kateter og andre eksterne visualiseringer er inspirasjon, ikke fasit for valg av eksempel.

- **Minste eksempel som viser alt.** Velg det minste og enkleste eksemplet som viser alle viktige egenskaper ved algoritmen. Ikke bruk de samme tallene som i videoene, dersom det gjør simuleringen større eller mer komplisert enn nødvendig.
- **Færrest elementer, men nok.** Bruk så få elementer som trengs for å vise alle nødvendige operasjoner. Merge-Sort bruker fire elementer, `[38, 27, 43, 10]`, fordi det viser oppdeling, rekursive kall og fletting.
- **Store figurer fremfor store datasett.** Tallboksene skal være store og tydelige, ikke små.
- **Pseudokoden samtidig.** Hele pseudokoden vises mens algoritmen kjøres. Figur og kodevindu skal være synlige samtidig, uten å scrolle mellom dem. På Mac og iPad skal figuren ligge til venstre, og kodevindu, variabelpanel og gul forklaringsboks til høyre.
- **Ingen tomme strukturer på forhånd.** Datastrukturer og hjelpevariabler (for eksempel L og R) vises først når de tas i bruk.
- **Ett godt, felles eksempel.** Bruk samme eksempel i figur, variabelpanel og utregninger. Ikke lag flere eksempler som forklarer det samme.
- **Farger styrer oppmerksomheten.** Sterke fyllfarger brukes bare på elementene og delarrayet som behandles i det aktuelle steget. Tidligere og inaktive delarrayer blir nøytrale gråtoner, men beholdes i treet, slik at historikken er synlig. Grønt fyll brukes på ferdigsorterte delresultater. Fargede variabelmarkører vises ved de aktive posisjonene. Ikke bruk farge bare fordi et element tidligere hadde en bestemt rolle.
- **Korte, visuelle forklaringer.** Den gule boksen har en kort overskrift, fargekodet sammenligning eller utregning, resultatet, og én kort setning ved behov. Ikke gjenta det som allerede vises i figuren eller variabelpanelet.
- **Færrest mulige steg.** Gruppér sammenhengende operasjoner, men behold alle pedagogisk viktige mellomsteg.

## Struktur

Hver forelesning har denne strukturen. Den må beholdes.

1. **Oversikt** (`LEC_OVERVIEW` i `oversikt.tsx`): hva forelesningen handler om, og hvilke begreper som hører til hvilket tema.
2. **Temasider** i pedagogisk rekkefølge. Hver side er en del av `LECTURE<NN>_THEMES`.
3. **Relevante eksamensoppgaver** (`ExamSection` med id-er fra `eksamen/`). Hver oppgave viser eksamen, og løsning steg for steg.
4. **Relevante øvingsoppgaver** (`ov<N>`-kort).
5. **Eksamensrepetisjon**: hele forelesningen på én side.

Algoritmebanken og eksisterende navigasjon skal beholdes. Ikke fjern pensuminnhold, oppgaver eller navigasjon uten å spørre Julie først.

Temanumrene i kortene (`theme`) er bare visningsnavn («Tema N»). Når rekkefølgen endres, må kortenes `theme`-felt oppdateres.

## Kildegjennomgang: krav før endring

Før en forelesning endres, skal disse kildene gjennomgås. Pensumheftet har første prioritet. Eksamensforelesningen er ikke en fasit.

1. **Pensumheftet** (`pensumhefte.pdf`): læringsmål A-, X- og Z-typen, og kapitelreferansene. Det er først og fremst pensum.
2. **Lysark** (`forelesnXX_kort.pdf`): undervisningsrekkefølgen. Render sidene som bilder og studer figurene, ikke bare teksten.
3. **CLRS 4. utgave**: kapitlene pensumheftet viser til. Kontroller definisjoner og bevis mot boka.
4. **Foreleserens illustrasjoner og simuleringer**: lysarkene, og videoen hvis den er tilgjengelig.
5. **Øvinger med løsningsforslag** (`Øvinger/`, `lf-XX.pdf`) og øvingsforelesninger (`Øvingsforelesninger/`).
6. **Tidligere eksamener med løsningsforslag** (`Tidligere eksamener/`): sjekk hvert kort mot løsningen.
7. **Eksamensforelesningen** (student, `Eksamensforelesning.pdf`): bare veiledning for prioritering. Kontroller alt mot
   1–6. Den har feil, for eksempel bulletlisten om O, o, Ω og ω i lysbilde 13.
8. **Emnesiden** `https://algdat.idi.ntnu.no/`.
9. **Nettet**: se etter gode pedagogiske visualiseringer for hver algoritme. Bruk dem som inspirasjon, ikke kopi.
   AlgoMonster-skjermbildene viser pedagogisk sammenheng, ikke et mønster å kopiere.

Dokumenter kontrollen i `docs/`. Pensumkontrollen skal ikke ligge i selve læremiddelet.

Rendering av PDF: poppler er ikke installert. Bruk macOS PDFKit gjennom `osascript -l JavaScript`. Skriptet ligger ikke i repoet.

## Arbeidsrutiner

- **Foreslå først, implementer etterpå.** For hver forelesning: undersøk eksisterende kode og kilder, lag et kort forslag,
  og vent på godkjenning. Ikke endre filer før Julie har godkjent planen.
- **Én forelesning om gangen.** Ikke begynn på neste før den forrige er godkjent.
- **Ikke push, merge eller publiser** uten eksplisitt godkjenning. Ikke opprett pull requests.
- **Lokale commits** er greit når Julie ber om det. Commit i små, logiske enheter. Commit-meldinger og branchnavn er på engelsk.
  Hver commit avsluttes med `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`.
- **Kort kommunikasjon** på norsk. Julie vil bruke tiden på å lære pensum, ikke lese lange rapporter.
- **Verifiser i nettleseren.** Ikke vurder det visuelle ut fra kildekoden alene. Se også under.
- **Verifiser ikke bare ved å lese kode.** Gå gjennom alle steg i simuleringer og kontroller at ingenting kuttes.
- **Ikke fjern innhold uten å spørre.** Ikke fjern temaer, oppgaver eller navigasjon.

### Verifisering i nettleseren

- Forelesningssidene krever innlogging. Ikke logg inn for Julie, og ikke lag testkontoer uten å spørre.
  Lag i stedet en midlertidig forhåndsvisning med samme `ForelesningerApp` og `forelesninger.css`, uten innlogging.
  Slett den før commit.
- Sjekk lys og mørk modus, Mac-bredde og iPad-bredde (768 px), og en smal panel.
- Les konsollen. Den skal være ren.
- Sjekk alle steg i en simulering. Et skript som går gjennom stegene og sjekker at ingen elementer ligger utenfor
  den synlige flaten, fant at en tekst var kuttet tidligere.

## Teknisk gjeld og kjente fallgruver

- Filene i `forelesning-01/` er `@ts-nocheck` (migrert fra artifacten). Nye filer er også `@ts-nocheck` inntil de typesettes.
- `src/data/curriculum/lessons/tdt4120/01.ts` er en egen, eldre tema-side som overlapper innholdet. Den er ikke synkronisert,
  og den er ikke endret i denne omgangen.
- Ruting: forelesning 1 har `/f1/<temanummer>`. Når temaer endres, endres også adressene.
- Temanavigasjonen (`.themebar`) er en horisontal linje som kan sveipes på smale skjermer. Den skal beholdes.

## Sjekkliste for neste forelesning (erfaringer fra forelesning 1 og 3)

Bruk denne listen før en forelesning starter. Hvert punkt peker til der detaljene står. Den er ikke en erstatning for dem.

1. **Kildegjennomgang først.** Pensumheftet, lysarkene (render sidene, ikke bare tekst), CLRS 4. utgave, øvinger med løsningsforslag, og eksamener med løsningsforslag, i denne rekkefølgen. Se «Kildegjennomgang» over.
2. **Eksterne visualiseringer.** Søk etter gode visualiseringer for hver algoritme, og bruk dem som inspirasjon. Åpne siden, ikke bare søkeresultatet. Skriv i dokumentasjonen hvilke som er undersøkt, og hvilke som ikke kunne åpnes.
3. **Original pseudokode.** Kopier linjene og formuleringene fra lysarkene: navn, linjenumre, engelske ord som `exchange A[i] with A[j]`, og `Random(p, r)`. Ikke oversett, forenkle eller bytt ut variabelnavn. CLRS brukes til å kontrollere, og lysarkets versjon vinner ved avvik. Merk eventuelle avvik i dokumentasjonen.
4. **Små, pedagogiske eksempler.** Det minste eksemplet som viser alle egenskapene. Fire elementer er ofte nok. Velg tall som gjør steget lett å følge. Se «Eksempelvalg» over.
5. **Konsekvente farger og gjenbruk av visuelle objekter.** Samme rolle har samme farge i figur, pseudokode, variabelpanel, formler og utregninger. For formler brukes `mc()` og `MK` fra `lec3-splitt-og-hersk-farger.tsx`, og for simuleringer brukes rollene i `lec3-qsort.tsx`. Tallbokser, indekspiller og pekere er de samme komponentene overalt.
6. **Farger styrer oppmerksomheten.** Sterke farger bare på det aktive steget. Tidligere rader dempes, og de er fortsatt synlige. Legg ikke til en permanent fargelegend hvis betydningen kan vises direkte.
7. **Kompakte simuleringer med synlig pseudokode.** Figur, pseudokode, variabelpanel og forklaring må være synlige samtidig på Mac (1440×900) og liggende iPad (1180×820). Mål høyden. Sjekk at det ikke er rader med unødvendig avstand.
8. **Korte, visuelle forklaringer.** To linjer i den gule boksen: en med sammenligningen eller utregningen, og en med konklusjonen eller handlingen. Ved bytte: «Før bytt» og «Etter bytt».
9. **Faglig kontroll av alle steg.** Kjør generatoren, og sjekk at teksten, variablene og markørene stemmer i hvert steg. Sjekk invariantene: bånd, bytteverdier og sortert resultat. Se «Kontroll før commit» i `docs/visuell-standard-simulering.md`.
10. **Visuell kontroll av alle steg.** Automatisk overlappskontroll i nettleseren for alle steg, og et visuelt gjennomsyn med skjermbilder på iPad. Det er ikke nok å sjekke noen utvalgte steg.
11. **Kateter som valgfri inspirasjon.** Bruk Kateter der det hjelper, med samme eksempel som videoen, men kontroller alt mot de offisielle kildene. Se «Kateter» over.
12. **Full pensumdekning, minst mulig tekst.** Gå gjennom læringsmål C, X og Z, og eksamen og øvinger, før du begynner. Ikke legg inn oppgaver bare for å øke antallet. Eksamensoppgaver med feil beholder den originale teksten, og rettelsen merkes tydelig med «Rettelse» eller «Merknad».
13. **Ikke endre godkjente simuleringer.** En godkjent simulering endres ikke uten at Julie ber om det.
14. **Dokumentasjon og commit.** Oppdater denne standarden og `docs/visuell-standard-simulering.md`, og commit i små logiske enheter lokalt. Ikke push, merge eller publiser uten godkjenning.

**Nye erfaringer fra forelesning 3 som er lagt inn i standarden:**
- Merknader på eksamenskort: originalteksten beholdes, og en merknad under oppgaven forklarer en feil eller tvetydig tolkning.
- Eksamenskortenes fargeformler (`xc`) bruker samme farger som figurene (`MK`), slik at en formel og en figur får samme farge.
- Automatisk overlappskontroll: elementene merkes med `data-chk`, og et skript tester overlapp, kutting og etiketter utenfor sitt bånd for hvert steg.
- Lysarkets farger for masterteoremet (a blå, b rød, f(n) teal, vannskillen fiolett) brukes i alle figurer og formler.
