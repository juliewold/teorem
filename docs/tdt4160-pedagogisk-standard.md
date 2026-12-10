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

Hvert tema følger samme rekkefølge:

1. **Hva du må kunne til eksamen.** En tabell med læringsmålet og kunnskapstypen.
2. **Enkel forklaring fra grunnen.** Alle forkunnskaper forklares før de brukes.
3. **Visuelt og interaktivt.** Figurer og simuleringer skal hjelpe til å løse
   oppgaver, ikke bare pynte.
4. **Metode steg for steg.** Hvert mellomsteg vises, og symboler defineres.
5. **Eksamensoppgaver og løsningsmetode.** Vis oppgaven før forenkling der
   publiseringsrettighetene tillater det. Ellers beskriv oppgaven med eksamen og
   oppgavenummer, og bruk egne ord.
6. **Prøv selv.** Korte oppgaver med svar gjemt bak en knapp. Merk tydelig hvis en
   oppgave ikke er en eksamensoppgave.
7. **Oppsummering.** Kort liste med det viktigste.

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
- Bruk minst mulig sammenhengende tekst. Foretrekk tabeller, nummererte steg,
  figurer og korte forklaringer.
- Alle forklaringer skal være forståelige uten å ha lest andre forelesninger
  først. Forkunnskap refereres eksplisitt.

## Kontroll

- Kjør `npx tsc -b`, `npx eslint <filer>` og `npm test` før commit.
- Kontroller at figurer og simuleringer er lesbare i lys og mørk modus og på
  smale skjermer.
