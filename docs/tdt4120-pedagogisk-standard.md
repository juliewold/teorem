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
| 3–14 | Ikke startet. Skal gjøres i rekkefølge 3, 4, 5 … 14. |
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
