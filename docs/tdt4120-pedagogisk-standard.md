# TDT4120: pedagogisk standard, struktur og arbeidsrutiner

Denne filen er grunnlaget for TDT4120-forelesningene i Studienotater. En ny chat skal kunne fortsette ut fra denne filen og
dokumentene den viser til. Les dem i denne rekkefølgen:

1. Denne filen: prinsipper, struktur, kilder, rutiner og sjekkliste.
2. `docs/visuell-standard-simulering.md`: visuelle regler, farger og teknisk kontroll.
3. `docs/tdt4120-forelesninger.md`: filstruktur og teknisk gjeld.
4. `docs/tdt4120-pensumkontroll-forelesning-10.md`: nyeste pensumkontroll, med godkjente avvik. Eldre: forelesning 1–9.

Denne standarden gjelder alle forelesninger. Erfaringer fra forelesning 1–6 er samlet her, og merket med forelesningen de
kommer fra. Ny erfaring legges inn i riktig avsnitt, ikke i en ny dato-seksjon.

## Status

| Forelesning | Status |
|---|---|
| 1 Algoritmer og kompleksitet | Ferdig og lokalt committet. Venter på Julies gjennomgang. Referansestandard. |
| 2 | Ikke startet. Til slutt, etter 3–14. |
| 3 Splitt og hersk | Godkjent av Julie 2026-12-01 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-3.md`. Lysark 96–243 og eksamen 2017 er ikke kontrollert. |
| 4 Rangering i lineær tid | Ferdig for Julies gjennomgang 2026-11-29. Lokalt committet, ikke pushet. Kilder, øving 4 og eksamenskort er kontrollert (se `docs/tdt4120-pensumkontroll-forelesning-4.md`). |
| 5 Rotfestede trestrukturer | Godkjent av Julie 2026-12-02 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-5.md`. |
| 6 Dynamisk programmering | Godkjent av Julie 2026-12-02 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-6.md`. |
| 7 Grådige algoritmer | Godkjent av Julie 2026-12-02 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-7.md`. |
| 8 Traversering av grafer | Godkjent av Julie 2026-11-29 med dokumenterte gjenstående avvik: `docs/tdt4120-pensumkontroll-forelesning-8.md`. Lokalt committet i små commits, ikke pushet. |
| 9 Minimale spenntrær | Godkjent av Julie 2026-11-29 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-9.md`. Lokalt committet i små commits, ikke pushet. |
| 10 Korteste vei fra én til alle | Godkjent av Julie 2026-11-30 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-10.md`. Lokalt committet i små commits, ikke pushet. |
| 11 Korteste vei fra alle til alle | Godkjent av Julie 2026-11-30 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-11.md`. Lokalt committet i små commits, ikke pushet. |
| 12 Maksimal flyt | Godkjent av Julie 2026-11-30 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-12.md`. Lokalt committet i små commits, ikke pushet. |
| 13 NP-kompletthet | Godkjent av Julie 2026-12-01 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-13.md`. |
| 14 NP-komplette problemer | Godkjent av Julie 2026-12-02 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-14.md`. |
| 2a Datastrukturer (støttestoff) | Godkjent av Julie 2026-11-30 med dokumenterte avvik: `docs/tdt4120-pensumkontroll-forelesning-2a.md`. Lokalt committet i små commits, ikke pushet. |
| 2b | Ikke startet. |

**Ikke begynn på neste forelesning før den forrige er eksplisitt godkjent av Julie.**

## Mål

- Full pensumdekning. Ingen læringsmål utelates fordi de sjelden er på eksamen.
- Svært lite tekst. Læring skjer gjennom figurer, tall, farger, bevegelse og simuleringer.
- Læring for en nybegynner. Anta ingen forkunnskaper. Ta ett steg om gangen.
- Eksamensrelevans. Vis hvordan oppgavene løses, og hva som er vanlige feil.
- Effektivt arbeid. Julie har lite tid før eksamen. Arbeidet skal gå raskere og mer selvstendig, uten at undervisningen blir svakere.

## Pedagogiske prinsipper

1. **Intuisjon før formalisme.** Start med et konkret problem og én statisk figur. Definisjoner, formler og pseudokode
   kommer når intuisjonen er på plass. Pseudokoden er fortsatt den offisielle fra lysarkene. (F6: stavkapping med stav og priser
   før definisjonen av delproblem.)
2. **Figuren underviser.** Teksten støtter figuren, og ikke omvendt. Ikke legg tekst til en figur i etterkant. Vis alle måtene,
   ikke bare tallet: hver vei opp trappen er tegnet, og tallet forklares ved å vise hvordan det settes sammen, 3 + 2 = 5 (F6).
3. **Én idé om gangen.** En side kan ha flere figurer og mellomsteg hvis det trengs. Målet er minst mulig tekst, ikke færrest
   mulig illustrasjoner. Ikke gjenta en forklaring på flere sider, og ikke lag en figur som bare gjentar en annen (F4, F6).
4. **Alle pedagogisk viktige mellomsteg vises.** Gruppér rutinemessige operasjoner, men ikke forklaringssteg (F3, F5).
5. **Konkrete tall før generelle formler.** Vis hva n er, hva en operasjon er, hvordan vi teller, hva som skjer når n øker, og
   hvorfor vi dropper konstanter og mindre ledd. Tegn rekursjonstreet for n = 8 eller n = 5 før formelen (F3, F5).
6. **Begreper forklares der de brukes første gang.** For eksempel «pivot», «rang», «partisjon», «siffer», «bøtte», «lineær tid»,
   «i forventning», «[0, 1)», «lg», «delproblem», «delinstansgraf» og «optimal delstruktur». Ingen begrepsliste i en tabell (F3, F6).
7. **Verdi og løsning skilles.** Å finne den optimale verdien og å hente ut løsningen (rekonstruksjon) er egne steg med egne
   figurer. Et delproblem er spørsmålet, og svaret er tallet. De vises som to ulike bokser (F6).
8. **Ett felles eksempel per algoritme.** Samme eksempel i figur, variabelpanel og utregninger, og gjennom temaene.
   Stavkapping bruker stav 4 med priser 1, 5, 8, 9 gjennom tema 1–4. Rekursjon, memoisering og bottom-up bruker samme
   eksempel, slik at forskjellen synes (F6). Velg det minste eksemplet som viser alle viktige egenskaper. Ikke kopier tall
   fra videoer hvis det gjør simuleringen større (F3).
9. **Statiske begreper er figurer, ikke simuleringer.** Begreper uten prosess, for eksempel rot, løv, forelder, barn, dybde,
   høyde og peker, vises som små figurer ved siden av hverandre. Simulering brukes der det skjer noe over tid (F4, F5).
10. **Rekkefølgen i tidslinjen er rekkefølgen i algoritmen.** Et svar kan ikke slås opp før det er regnet ut og lagret.
    Kall, lagringer og oppslag genereres fra algoritmen (F6).
11. **Figur først også for grafbegreper** (F8). En rettet og en urettet versjon av samme noder forklarer pilen uten definisjon.
12. **Én felles graf for sammenlignbare algoritmer** (F8). BFS, DFS, H9, nabolister, nabomatrise og kantklassifisering bruker samme lille graf med fast plassering. Forskjellen mellom avstand (BFS) og tidspunkt (DFS) forklares i en tabell på samme graf.
13. **Eksamen og øvinger som støtte.** Oppgavene vises med løsning steg for steg. Oppgaver som tilhører senere forelesninger,
    flyttes dit de hører hjemme. Kan en eksamensoppgave ikke løses med det som er undervist før, legges ett mønster inn i samme
    tema med ett eksempel (F6).

## Krav fra forelesning 6 (godkjent 2026-12-02)

Gjelder alle fremtidige gjennomganger. Forelesning 6 er referansen for dynamisk programmering. Insertion-Sort i forelesning 1, tema 4, er referansen for layout og markup (`docs/visuell-standard-simulering.md`, avsnitt 30).

1. **Figurer først, tekst som supplement.** Begreper og prosesser vises i figur og simulering. Teksten forklarer det figuren ikke kan vise.
2. **Full pensumdekning uten unødvendig tekst.** Hvert læringsmål dekkes. Gjentakelser, lange avsnitt og innledninger som bare gjentar figuren, fjernes.
3. **Kompakt algoritmeintroduksjon.** Tre linjer: hva algoritmen gjør og hvorfor, input og parametre, og returnerer og endrer. Konkrete verdier.
4. **Gul forklaringsboks er kort.** Én linje med beregningen (med verdier), og én linje med hva som skjer nå, hvorfor, og resultatet.
5. **Konsekvente fargekoder.** Samme variabel, element eller valg har samme farge i figur, pseudokode, variabelpanel, tabell, gul boks og matematikk. Det brukes ikke flere farger enn nødvendig.
6. **Verdier og indekser.** Verdier i gul boks og beregninger er firkanter i variabelens farge. Indekser er piller. Dette gjelder også i tekst som viser en verdi fra simuleringen.
7. **Lengre gjennomregnede eksempler er sammenleggbare** (`Eks`). Tittelen sier hva som regnes ut, og figuren ligger inne i feltet.
8. **Dynamisk programmering.** Hvert tema der det er relevant skal ha tilstand, grunntilfelle, rekurrens, rekkefølge og svar. Kjøretiden står i en synlig setning.

## Krav fra forelesning 9 (gjelder alle forelesninger, 2026-12-02)

Visuelle krav står i `docs/visuell-standard-simulering.md`, avsnitt 36. Det pedagogiske er dette:

1. **Trær tegnes med roten øverst**, og barna under foreldrene. Retningen fra barn til forelder er da synlig før pilene forklares.
2. **Forklaringen står i steget.** En egen fargelegende brukes ikke når steget allerede sier hva fargen betyr.
3. **Nodenavn og variabelnavn skilles.** Bokstaven A som node og A som kantmengde er ulike ting, og figur og tekst skal vise hvilken som er som.

## Faste krav for alle forelesninger (2026-12-01)

Disse kravene gjelder alle forelesningene, også de som ikke er startet. Ved kontroll av en forelesning skal de sjekkes først.

1. **Foreleserens inndeling bestemmer strukturen.** Temanavnene og rekkefølgen i de lysarkene foreleseren bruker i
   forelesningen (PDF-ens oversikt i starten, ofte side 5 eller tilsvarende). Pensumheftet endrer ikke rekkefølgen.
   Kilden er den renderte PDF-en. Tekstuttrekk alene er ikke nok.
2. **Pensumheftet bestemmer faglig dekning og prioriteringer.** Læringsmålene (M-, N- eller tilsvarende koder), prioriteringen
   «!» og «Merk»-tekstene hentes fra pensumheftet. Det som ikke står i pensumheftet, tas ikke med som pensum.
3. **Læringsmålboksene viser hvilke mål som dekkes på hver temaside.** Boksen står øverst på temasiden, og viser alle målene
   som dekkes i temaet. Ett mål kan stå under flere temaer. Mappingen ligger i én felles datakilde (`laeringsmal.ts`).
4. **Foreleserens analogier og illustrasjoner skal gjenbrukes eller gjenskapes.** Det gjelder skattekister, universalnøkkel,
   figurer og tabeller som brukes for å forklare en idé. Det er ikke pynt, og de skal ikke fjernes ved omorganisering.
5. **Animerte forklaringer i lysarkene skal gjenskapes som steg-for-steg-animasjoner** når de er relevante for pensumforståelsen.
   Ett lysbildesett som viser en prosess, for eksempel en graf som forandrer seg, eller en sekvens av nøkler og bokser, er en
   animasjon. Gjenskapingen skal følge lysarkets rekkefølge og bruke lysarkene visuelt. Det er ikke nok å lese teksten.
   Et lysark som viser en sluttilstand, og som ikke forklarer en prosess, trenger ikke animasjon.
6. **Alle nye figurer og animasjoner kontrolleres visuelt for overlapp.** Kontrollen er beskrevet i
   `docs/visuell-standard-simulering.md`, avsnitt 27.
7. **Pensumoppsummeringen er organisert etter læringsmål.** Den skal fortsatt være det. Forelesningsnotatene under hvert mål

8. **Steg-for-steg-figurer viser utviklingen.** Hvert steg viser det som faktisk skjer i konstruksjonen eller reduksjonen. Elementer kommer til, endres eller dempes, og den ferdige konstruksjonen vises ikke i første steg. Tilstanden samsvarer med forklaringen, og hvert steg kontrolleres visuelt i lys og mørk modus, i tillegg til den automatiske kontrollen (visuell standard, avsnitt 28).
   følger foreleserens egen inndeling, og det er ikke en egen oppsummering per tema.

9. **Gjennomregnede eksempler har fem deler** (2026-12-01). Hvert eksempel har oppgaven, hva vi skal finne, fullstendig steg-for-steg-løsning med alle mellomregninger, et tydelig markert endelig svar, og en kort forklaring på hvorfor vi er ferdige. Rekursjonstrær viser hele overgangen fra konkrete tall til generell formel: kall per nivå, størrelse, kostnad per kall og per nivå, antall nivåer, blader, total og generell formel. Formler brukes bare under forutsetningene de gjelder for (`n/b^i` gjelder ikke når delene har størrelse `n − 1`).
10. **Lengre gjennomregnede eksempler er sammenleggbare** (2026-12-02). Et gjennomregnet eksempel med flere steg vises i et sammenleggbart felt (`Eks`, lukket som standard). Tittelen viser rekurrensen eller oppgaven, slik at man vet hva som skal åpnes. Figuren som hører til eksemplet, oppgaven, alle steg, mellomregninger, forklaringer og det endelige svaret ligger inne i feltet, og ingenting fjernes. Generell teori, metodeforklaringer, læringsmål og sentrale undervisningssimuleringer er synlige uten å åpne noe. Flere eksempler kan være åpne samtidig. Sammenleggbare felt skal ikke ligge inni hverandre. Eksamenskort og øvingskort har allerede egen sammenleggbar form og skal ikke pakkes inn på nytt.

Dette er standarden for de øvrige forelesningene når de kontrolleres senere. Forelesning 13 er bygd etter den.

## Små eksempler og kompakte simuleringer (2026-12-02)

Gjelder alle forelesninger, også de som ikke er startet. Forståelse er viktigere enn å bruke foreleserens eksempler.

1. **Lite eksempel først.** Velg det minste eksemplet som viser algoritmen, for eksempel ABC og ACB i LCS (tabell 4 × 4) i stedet for fotfeste og tresteg (tabell 9 × 8, 123 steg). Foreleserens lengre eksempel kan vises som en egen statisk illustrasjon, eller som en kort animasjon, når det hjelper forståelsen.
2. **Færre steg.** En simulering skal ikke ha flere steg enn det som trengs for å forstå algoritmen. Tabeller med mange like celler gjøres mindre, og det er et sjekkpunkt om en simulering kan gjøres mindre uten å miste pedagogisk verdi.
3. **Én algoritme per simulering.** Vis bare pseudokoden for algoritmen som faktisk kjøres. LCS-LENGTH og PRINT-LCS vises i hver sin simulering, og ikke samtidig.
4. **Alt synlig samtidig.** Figur, pseudokode, variabler, forklaring og navigasjonsknapper skal kunne ses samtidig på Mac (1440 × 900) og liggende iPad (1180 × 820), uten å scrolle opp og ned mellom dem (visuell standard, avsnitt 29).
5. **Tekst skal være lesbar.** Kompakt betyr ikke liten tekst. Kodeteksten er minst 13 px.

## Undervisningsdybde

Ordlyden i målet avgjør hvor grundig temaet skal gjennomgås. Det er forskjell på **kjenne til** og **forstå**.

- **Kjenne til** (for eksempel Select, D7): figur og kort forklaring. De faktiske kravene i målet står øverst. Pseudokode,
  utledning og detaljer legges i et sammenleggbart felt (`Eks`) med tittel som sier at det ikke er nødvendig å kunne (F4).
- **Forstå** (for eksempel Counting-Sort, D3): simulering og hovedargumentet. Utledninger som målet ikke krever, ligger i
  sammenleggbart felt (F4).
- Tekst som gjentar en regel i målene, eller en eksamensoppgave som ikke trengs for målet, tas bort.
- Før en endring spør du: står det i målet? Hvis ikke, skal det ikke være i hovedteksten.

## Struktur per forelesning

Hver forelesning har denne strukturen, og den må beholdes.

1. **Oversikt** (`LEC_OVERVIEW` i `oversikt.tsx`).
2. **Temasider** i pedagogisk rekkefølge: `LECTURE<NN>_THEMES`.
3. **Eksamensoppgaver** (`ExamSection` med id-er fra `eksamen/`), med løsning steg for steg.
4. **Øvingsoppgaver** (`ov<N>`-kort).
5. **Eksamensrepetisjon**: hele forelesningen på én side.

Algoritmebanken og eksisterende navigasjon skal beholdes. Ikke fjern pensuminnhold, oppgaver eller navigasjon uten å spørre
Julie først. Temanumrene i kortene (`theme`) er bare visningsnavn («Tema N»). Når rekkefølgen endres, må `theme`-feltet oppdateres.

## Oversikt og læringsmål

Oversikten (`oversikt.tsx`, `LEC_OVERVIEW`) skal vise hva som forventes til eksamen. Den er bygd slik (fast standard fra F4):

1. **Læringsmålene fra pensumheftet.** Alle forelesningsspesifikke mål tas med. Z-målene gjelder alle forelesninger, og
   nevnes med én linje.
2. **Original ordlyd.** Teksten kopieres fra pensumheftet uten omformulering. Nummeret beholdes (D1, D2 …). Prioritetsmarkeringen (!)
   beholdes. En merknad under et mål tas med under målet, for eksempel «Merk» for D7.
3. **Lenke til temaet.** Hvert mål har lenke til temaet der det undervises. Ett mål kan ha flere temaer.
4. **Ingen dobbelt informasjon.** Ingen egen begrepsliste i oversikten. Begrepene står i temaene.
5. **Kompakt.** Én linje ingress, tabellen med målene, pensumkapitlene i én linje og en startknapp.
6. **Lange mål brytes over flere linjer** (F5). Hele målet og lenken skal være synlige, uten horisontal scrolling eller
   avkuttet tekst. Tabellen har klassen `goals` (`forelesninger.css`).

Format i `LEC_OVERVIEW`: `goals: [{ code, prio?, text, tema: [temanummer], merk? }]`, `intro` og `note`. Forelesninger som ikke
har `goals`, bruker det gamle formatet. Forelesning 1, 2a, 2b, 3 og resten skal legges om etter samme mal når de tas opp igjen.

## Temasider: algoritmeintroduksjon, kall og tekst

- **Algoritmeintroduksjonen står på temasiden, rett før simuleringen,** ikke inne i simuleringsboksen (F5). Den skal kort si:
  hva algoritmen gjør, hvorfor vi bruker den, hva input er, hva parameterne betyr med konkrete verdier, hva den returnerer,
  og hva den endrer. Skill mellom *returnerer* og *endrer*. TREE-INSERT endrer treet, og returnerer ikke et tre (F5).
  Én eller to setninger.
- **Kallet med konkrete parametere**, for eksempel `RS(A, 1, 5, 4)`, står i algoritmeintroduksjonen. Variabelpanelet forklarer hver
  variabel kort der den brukes, for eksempel «p: venstre grense» (`desc`). Forklaringen står i panelet, ikke i en egen liste (F4, F5).
  Forelesning 4 har kallstripen inne i simuleringen. Det er et avvik, se under.
- **Visualiseringer erstatter tekst.** Tekst kommer i tillegg bare når figuren ikke kan vise det (F3). Hver seksjon må svare ja
  på minst ett av dette: trengs det for målet, hjelper det å forstå algoritmen, hjelper det med eksamensoppgaver, er det
  forklart et annet sted?
- **Ingen punktlister, definisjonsbokser, egne introduksjonsseksjoner eller gjentakelser** av det som står i oversikten eller
  i en annen simulering. Ingen obligatoriske seksjoner per tema (F3, F6).
- **Kort tekst.** Algoritmeintroduksjonen er én eller to setninger. Fagbegreper forklares der de brukes første gang (F6).
- **Mac-kodevinduet** brukes bare når vi går gjennom pseudokode. Den gule linjen er steget som vises (F1, F3).
- **Beslutningstre** har ikke kodevindu. Hver node viser tallene som sammenlignes, og den følgte stien er uthevet (F4).

## Eksamenskort og merknader

- Kortene kontrolleres mot løsningsforslaget (`lf-XX.pdf`), ikke bare mot eksamensteksten (F6).
- **Originalteksten beholdes.** En feil eller tvetydig tolkning forklares i en merknad under oppgaven, merket «Rettelse» eller
  «Merknad» (F3).
- **Deler som hører til en annen forelesning, flyttes til den forelesningen** og slettes ikke. Julie varsles. For eksempel ligger
  `e24a-9` i `eksamen/ekstra-eksamenskort.tsx` (forelesning 13), men vises i tema 6. Se avvik.
- Fargeformler i kortene (`xc`) bruker samme farger som figurene (`MK`), slik at en formel og en figur får samme farge (F3).
- Kort i `eksamen/` får `theme`-feltet oppdatert når temaene endres.
- **Oppgaver med figur rendres før de legges inn** (F8). Et kort som ikke kan leses sikkert fra teksten, legges ikke inn før figuren er lest.

## Kildegjennomgang: krav før endring

Før en forelesning endres, skal disse kildene gjennomgås. Pensumheftet har første prioritet. Eksamensforelesningen er ikke en fasit.

1. **Pensumheftet** (`pensumhefte.pdf`): læringsmål A-, X- og Z-typen, og kapitelreferansene.
2. **Lysark** (`forelesnXX_kort.pdf`): undervisningsrekkefølgen. Render sidene som bilder og studer figurene, ikke bare teksten (F6).
   Animerte lysark gir mange sider med få tekstlinjer. Tekst kan hentes med PDFKit, men figurer og viktige sider må sees som bilder.
3. **CLRS 4. utgave**: kapitlene pensumheftet viser til. Kontroller definisjoner og bevis mot boka.
4. **Foreleserens illustrasjoner og simuleringer**: lysarkene, og videoen hvis den er tilgjengelig.
5. **Øvinger med løsningsforslag** (`Øvinger/`, `lf-XX.pdf`) og øvingsforelesninger (`Øvingsforelesninger/`).
6. **Tidligere eksamener med løsningsforslag** (`Tidligere eksamener/`): sjekk hvert kort mot løsningen.
7. **Eksamensforelesningen** (student, `Eksamensforelesning.pdf`): bare veiledning for prioritering. Kontroller alt mot 1–6.
   Den har feil, for eksempel bulletlisten om O, o, Ω og ω i lysbilde 13.
8. **Emnesiden** `https://algdat.idi.ntnu.no/`.
9. **Nettet**: se etter gode pedagogiske visualiseringer for hver algoritme. Bruk dem som inspirasjon, ikke kopi.

Rendering av PDF: poppler er ikke installert. Bruk macOS PDFKit gjennom `osascript -l JavaScript`. Skriptet ligger ikke i repoet.

Dokumenter kontrollen i `docs/`. Pensumkontrollen skal ikke ligge i selve læremiddelet.

## Kateter: valgfri inspirasjon

Julie bruker Kateter (`https://kateter.no/kurs/algdat`) samtidig som hun går gjennom Studienotater. Kateter er laget av studenter.
Det er ikke en offisiell faglig kilde, og den er ikke pensumliste eller fasit.

- Velg eksempler, tall og utregninger fra Kateter der det er hensiktsmessig, slik at Julie kan følge video og simulering med
  samme eksempel. Bruk helst ett godt felles eksempel.
- Legg en diskret lenke til relevant Kateter-video på temasiden, når videoen finnes.
- Les alltid rettelsene under videoene. Kontroller innholdet mot pensumheftet, lysarkene og CLRS.
- Bruk alltid den offisielle pseudokoden fra lysarkene, selv om Kateter bruker en annen variant.
- Noen videoer dekker ikke dagens pensum, og noen inneholder faglige feil. Ikke påstå at en video er sett hvis den ikke er gjennomgått.

**Hva som er undersøkt (2026-11-29):** Kursoversikten og de åtte temasidene for Problemer og algoritmer, Datastrukturer,
Splitt og hersk, Sortering i lineær tid, Rotfaste trestrukturer, Dynamisk programmering, Grådige algoritmer og Traversering
av grafer. Videoene ligger på underseksjonene, for eksempel `/kurs/algdat/splitt-og-hersk/merge-sort`, og er Vimeo-spillere som
lastes etter at siden er åpnet. Videoinnholdet er ikke lest. Det som er lest, er undertekst, illustrasjoner og rettelser i kommentarfeltet.

**Merknader som må kontrolleres (forelesning 3):**

- Quicksort-videoen viser etter den første partisjonen `3, 5, 4, 2, 6, 8, 7, 9`. Trinn for trinn etter pseudokoden i lysarkene
  gir `3, 5, 4, 2, 6, 7, 8, 9`. Dette må sjekkes før videoen anbefales for denne delen.
- Kateter bruker O for randomisert quicksort. Pensum (CLRS 7.4.2) gir Θ(n lg n) i forventning.

## Pseudokode og original formulering

- Pseudokoden skal være den offisielle fra lysarkene: linjenumre, formuleringer og engelske ord som `exchange A[i] with A[j]`
  og `Random(p, r)`. Ikke oversett, forenkle eller bytt ut variabelnavn. CLRS brukes til å kontrollere, og lysarkets versjon vinner
  ved avvik. Merk avviket i pensumkontrollen.
- Pseudokoden i kodevinduet er den som simuleringen kjører. Har en simulering flere faser (for eksempel fylling og utskrift),
  viser kodevinduet alle linjene, og den gule linjen peker på riktig fase (F6).
- Der en generell mal brukes på en konkret algoritme (for eksempel FUNC′ på CUT-ROD), skrives den konkrete versjonen, og eq-linjen
  sier hvilken mal den følger (F6).

## Arbeidsrutiner

- **Undersøk, lag en kort plan, og arbeid selvstendig.** Julie vil ikke måtte finne pedagogiske, faglige eller visuelle feil selv.
  Oppdag og rett dem før du ber om godkjenning. Ikke stopp for å spørre om noe som kan avgjøres ut fra denne standarden.
- **Én forelesning om gangen.** Ikke begynn på neste før den forrige er godkjent av Julie. Prosessen står under «Arbeidsprosess fra forelesning 9».
- **Ikke push, merge, publiser eller opprett pull request** uten eksplisitt godkjenning.
- **Commit bare når Julie ber om det, og da i små, logiske enheter.** Commit-meldinger og branchnavn er på engelsk. Hver commit
  avsluttes med `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`.
- **Godkjente forelesninger endres ikke** uten at Julie ber om det. Dette gjelder også godkjente simuleringer.
- **Ikke fjern innhold uten å spørre.** Ikke fjern temaer, oppgaver eller navigasjon.
- **Kort kommunikasjon på norsk.** Julie vil bruke tiden på å lære pensum, ikke lese lange rapporter. Én samlet sluttrapport
  per runde, med hva som er kontrollert, hva som er endret, og hva som gjenstår.

## Verifisering i nettleseren

Den faktiske nettsiden er hovedkilden for visuell kontroll. Automatiske tester og skript er et supplement.

- Åpne den faktiske nettsiden før endring, og igjen etter hver vesentlige endring. Gå gjennom alle steg i alle simuleringer,
  alle temasider, Mac-bredde (1440 × 900) og liggende iPad (1180 × 820), og lys og mørk modus (appens eget temaknapp,
  ikke `colorScheme`, som ikke virker på appen).
- Forelesningssidene kan kreve innlogging (Supabase). I forelesning 8 åpnet siden uten innlogging. Hvis den sender til `/logg-inn`,
  følg «Tilgang til den faktiske nettsiden». Ikke logg inn for Julie, ikke lag testkontoer, og ikke endre autentisering eller sikkerhetsinnstillinger.
  En midlertidig forhåndsvisning brukes bare hvis den faktiske siden ikke kan nås. Den skal da gjengi samme `ForelesningerApp`
  og `forelesninger.css`, og den slettes før commit.
- Sjekk også smal panel og 375 px, og tabletbredde (768 px) i stående format.
- Les konsollen. Den skal være ren.
- Steg-for-steg-kontrollen (tekst som overlapper, tekst utenfor figuren, vannrett overflow) tar ca. 1 sekund per steg i panelet.
  Kjør den som bakgrunnsjobb som lagrer resultatet i en variabel på siden, og les resultatet etterpå. En lang kommando
  blir tidsavbrutt. Hash-endring i en åpen side re-rendrer ikke forelesningen, så last siden på nytt for hver rute (F7).
- Automatisk overlapp- og kuttkontroll er et supplement. Det visuelle gjennomsynet er det som avgjør. Skriptet fant flere
  feil som ikke var synlige ved stikkprøver (F3, F6).

## Tilgang til den faktiske nettsiden

Slik får du tilgang til forelesningene på den faktiske nettsiden. Fremgangsmåten er testet i forelesning 7 (2026-11-29).

1. Start utviklingsserveren med `preview_start` og navnet `studienotater` (definert i `.claude/launch.json`). Porten er 5180 hvis
   den er ledig. Ellers velger verktøyet en annen port, som vises i starteresultatet. I forelesning 7 ble porten 5183.
2. Åpne `http://localhost:<port>/studienotater/#/fag/tdt4120/forelesninger/f<N>` i den innebygde nettleseren. Temaene er
   `…/f<N>/<temanummer>`, og oversikten er `…/f<N>` uten temanummer.
3. Innlogging er en Supabase-økt som ligger i nettleserens lagring for den adressen. Den innebygde nettleseren har sin egen
   lagring. Hvis siden sender til `/logg-inn`, må Julie logge inn én gang i den innebygde nettleseren, selv. Ikke skriv inn
   passord eller kontoopplysninger for henne. Når økten er på plass, fungerer senere kontroller uten nye innlogginger.
4. Hash-endring i en åpen side re-rendrer ikke forelesningen. Last siden på nytt med `location.reload()` etter hvert rutebytte.
5. Mørk modus: bruk appens eget temaknapp (månesymbolet i topplinjen). Ikke `colorScheme`.
6. Skjermbredder: `resize_window` med 1440 × 900 (Mac), 1180 × 820 (iPad liggende) eller 375 × 812 (telefon). Nullstill med
   `preset: desktop` når du er ferdig.

## Erfaringer fra forelesning 7 (pedagogisk)

- **Motseksempel før bevis.** For en grådig regel vises et lite motseksempel før formelle bevis. Mynter 1, 3 og 4 for beløpet 6
  er et eksempel som viser at det lokalt beste valget ikke alltid er det globalt beste.
- **Bytteargumentet som figur.** Før det formelle beviset vises bytte-argumentet som tall og en figur. Det gjelder «a2 bytt mot a1»
  i aktivitetsutvelgelse og «frekvens · dybde» i Huffman. Den formelle versjonen står i en sammenleggbar boks.
- **Ett tre per tema.** Når en algoritme både bygger og dekoder, bruker dekodingen samme tre som byggingen. Ellers må studenten
  holde styr på to trær. Dekodingssimuleringen i forelesning 7 bruker derfor Huffman-treet.
- **Kildeprioritet ved avvik.** Når CLRS og lysarkene har ulike tall (aktivitetsutvelgelse, s8 = 7 i CLRS og 8 i lysarkene), beholdes
  lysarkenes verdi. Avviket skrives i pensumkontrollen.
- **Eksamenstrikset.** Hvert tema slutter med en kort linje som forklarer hvordan oppgaven kjennes igjen. Eksamenskortene
  kommer etter den.
- **Kjøretider.** Hver kjøretid har en synlig setning i temaet. Utledningen står i en sammenleggbar boks.

## Erfaringer fra forelesning 8 (pedagogisk)

- **Én felles graf** for BFS, DFS, H9, nabolister, nabomatrise og kantklassifisering (prinsipp 12). Den minste grafen som viser alle fire kanttyper, er A–E.
- **Avstand mot tidspunkt**: BFS måler avstand i kanter, DFS måler tidspunkt. Forskjellen vises i en tabell med samme graf.
- **Figur før definisjon**: rettet og urettet, DAG med klær, og de fire kanttypene vises før teorien. Topologisk sortering forklares før simuleringen.
- **Eksamensnøkkel**: kantklassifisering har en regel for å kjenne typen igjen på eksamen (sjekk fargen til v).
- **Eksamensoppgaver som ikke tester traversering** flyttes til forelesningen de hører hjemme i (e25d-20 til forelesning 13 eller 14, e20a-4 til forelesning 10). Oppgavekortet beholdes i kodebasen.

## Teknisk gjeld og fallgruver

- Filene i `forelesning-01/` er `@ts-nocheck`. Nye filer er også `@ts-nocheck` inntil de typesettes.
- `src/data/curriculum/lessons/tdt4120/01.ts` er en eldre tema-side som overlapper innholdet. Den er ikke synkronisert.
- Ruting: forelesning 1 har `/f1/<temanummer>`. Når temaer endres, endres også adressene.
- Temanavigasjonen (`.themebar`) er en horisontal linje som kan sveipes på smale skjermer. Den skal beholdes.
- `npm run lint` gir fire advarsler i forelesning 1 og 3 (`react-hooks/exhaustive-deps`). Ingen feil. Disse er eldre og er ikke endret.

## Arbeidsprosess fra forelesning 9 (obligatorisk)

Forelesning 8 brukte ti omarbeidingsrunder. Det var for ineffektivt. Fra forelesning 9 gjelder denne prosessen, i denne rekkefølgen:

1. **Grundig kildegjennomgang**: pensumheftet, lysarkene (sidene rendres som bilder, ikke bare tekst), CLRS, øvinger med løsning og eksamener med løsning. Kilder først, slik det står under «Kildegjennomgang».
2. **Undersøk relevante eksterne undervisningsressurser** (VisuAlgo, USFCA, Kateter, OpenDSA). Velg det som gir gode pedagogiske grep. Det er ikke nødvendig å undersøke alle.
3. **Gjennomgå og forbedre én temaside.** Ikke implementer hele forelesningen først.
4. **Åpne temasiden på den faktiske nettsiden** og se på skjermbildene selv. Vurder designet, pedagogikken og hvor lett innholdet er å forstå for en nybegynner. Sammenlign med godkjente forelesninger (1–7).
5. **Kontroller** pedagogikk, pensumdekning, simuleringer og visuell standard. For simuleringer: flere mellomsteg, ikke bare start og slutt. Aktiv node, aktiv kodelinje, variabelpanel og gul forklaring skal vise samme tilstand.
6. **Rett og bekreft** feilene på nettsiden før du går videre til neste tema.
7. **Gjennomfør en samlet sluttkontroll** av forelesningen: lys og mørk modus, Mac og liggende iPad, konsoll, build, lint og tester.

**Regler som gjelder hele veien:**
- Ikke utsett den visuelle kvalitetssikringen til etterpå. Den er en del av hvert tema.
- Mac-kodevinduet er mørkt i begge moduser, og det beholdes. Fargene kan være lysere eller mørkere nyanser av samme farge for kontrast, men de skal fortsatt se ut som samme farge.
- En variabel skal ha samme farge i pseudokode, graf, tabell, kø, stakk, variabelpanel og gul boks.
- Hver simulering og hvert tema har en kort introduksjon før figuren: hva problemet er, hva algoritmen gjør, hva figuren viser, hva algoritmen får som input, og hva den skal finne. En «Må kunne»-boks alene er ikke undervisning.
- Ingen legender over simuleringene. Fargebetydningen forklares i stegene der den brukes.
- Den gule forklaringsboksen står under variabelpanelet i høyre kolonne. Forklaringene er korte og gjentar ikke overskriften.
- Dersom en simulering ikke har offisiell pseudokode, lag ikke en. Bruk plassen til en relevant datastruktur.
- Oppgavefigurer vises som figurer, ikke som kantlister. Figurene gjenskapes med samme noder og kanter som originalen.
- Commit lokalt i små, logiske commits når Julie ber om det. Ikke push, merge, publiser eller opprett PR uten eksplisitt godkjenning.

## Sjekkliste før en forelesning sendes til godkjenning

Bruk denne listen. Den erstatter tidligere sjekklister for forelesning 1, 3, 4, 5 og 6. Punktene er obligatoriske.

1. **Kilder først.** Pensumheftet, lysarkene (sidene rendres), CLRS, øvinger og eksamener med løsning, i denne rekkefølgen.
2. **Dekning.** Alle C-, X- og Z-mål er dekket, med riktig dybde etter ordlyden («kjenne til» eller «forstå»).
3. **Oversikt.** Lange mål brytes, med original ordlyd og lenke. Ingen horisontal scrolling.
4. **Algoritmeintroduksjon** på temasiden før simuleringen: hva, hvorfor, input, parametre, returnerer og endrer.
5. **Eksempel.** Det minste eksemplet som viser alt, med ett felles eksempel gjennom forelesningen.
6. **Pseudokode.** Lysarkets versjon linje for linje. Avvik fra CLRS er merket.
7. **Statiske begreper** er små figurer, ikke simuleringer.
8. **Visuelt.** Følger `docs/visuell-standard-simulering.md`: figur, gul boks og layout på Mac og iPad. Variabelfarger er tydelig forskjellige, uten blå og turkis samtidig, og har kontrast mot hvit og mørk bakgrunn (avsnitt 17).
9. **Faglig kontroll per steg.** Pseudokodelinjen, variabelverdiene, figuren, køen og den gule boksen viser samme tilstand. Der en verdi endres, vises gammel → ny i panelet.
10. **Eksamen.** Kortene er løst mot løsningsforslaget. Oppgaver som krever et mønster som ikke er undervist, får en setning med eksempel.
11. **Nettleser.** Alle steg, lys og mørk modus, Mac og liggende iPad, og ren konsoll.
12. **Automatiske kontroller** (generator, overlapp, kutting, farger). Supplement, ikke erstatning.
13. **Build, lint og tester** etter siste endring.
14. **Dokumentasjon.** Pensumkontrollen og denne standarden oppdateres. Gjenstående avvik skrives ærlig.
15. **Commit** først når Julie ber om det. Ikke push, merge, publiser eller opprett PR.

## Avvik fra standarden i eldre forelesninger

- **Forelesning 4:** kallstripen står inne i simuleringen. Forelesning 5 og 6 har den på temasiden. Forelesning 4 er ikke endret
  i denne runden. Kan samordnes senere etter Julies valg.
- **Forelesning 4:** `n` står som rosa, mens `n` er skiferblå i forelesning 5 og 6. Se fargeoversikten i visuell standard.
- **Forelesning 1 og 3:** bruker `MacKode` (`lec1-mac-kode.tsx`), mens forelesning 5 og 6 bruker `Mac5` (`lec5-mac.tsx`). Samme prinsipp.
- **Eksamenskort `e24a-9`:** ligger i `eksamen/ekstra-eksamenskort.tsx` under forelesning 13, men vises i tema 6. Kortet skal flyttes
  til forelesning 13 når den tas opp. Julie varsles.

## Erfaringer fra forelesning 9 (pedagogisk)

- **Problemet før algoritmene.** Spenntre, minimalt spenntre og korteste vei er tre ulike begreper. De vises i samme graf før
  algoritmene. Total vekt og avstand mellom to noder skilles i en tabell: total vekt er summen av kantene i treet, avstand er
  summen langs én sti.
- **Ett eksempel gjennom forelesningen.** Den vektede grafen A–E brukes i Kruskal, Prim, Generic-MST og sammenligningen.
- **Snitt før formel.** Generic-MST viser snittet som blå noder og stiplede kanter over det, og den letteste kanten er gul.
- **Skogen forklarer valget.** Kruskal viser trærne under grafen. En forkastet kant er en kant mellom noder i samme tre.
- **Navn som ikke krasjer med symboler.** Nodene heter A–E, og kantmengden i pseudokoden heter A. Bannere skrev «A = A ∪ {(A, B)}»,
  som ble lest som én ting. Nå står det «Legg (A, B) til A». Velg bannerformuleringer som ikke bruker et nodenavn som mengdenavn.
- **Sammenligning med figur.** Kruskal og Prim sammenlignes med to figurer med valgrekkefølge og vekt, ikke bare med en tabell.
- **Rang er ikke høyde.** Rangen står ved nodene i skogen, og stikomprimering endrer pekerne, ikke rangene.
- **Kontroll fortløpende.** Forelesning 9 fikk en grundig sluttkontroll, men mange feil lå i steg midt i simuleringen (pekere og
  etiketter). Kontroller derfor hver temaside når den er ferdig, før neste tema.

## Erfaringer fra forelesning 10 (pedagogisk og teknisk)

- **Tidslinjen genereres fra algoritmen.** `lec10-algoritmer.ts` har rene funksjoner for RELAX, Bellman-Ford, DAG-SP og Dijkstra. De er testet i Node mot beregninger for hånd før UI-en ble bygget. Det gjør det lettere å sjekke at pseudokode, d, π og den gule boksen viser samme steg.
- **Graf A og C.** Graf A og C er identiske med CLRS figur 22.4 og 22.6, og det er verifisert visuelt etter rendring. DAG-SP bruker lysark 170-grafen med seks noder, som er nummerert i topologisk rekkefølge.
- **Ett eksempel der ingenting endres.** RELAX-simuleringen relakserer samme kant to ganger: første gang oppdateres d, andre gang ikke. Det viser at det å sjekke en kant som ikke hjelper, er trygt.
- **Negative kanter må synes.** Vekter under null vises i rødt, både i figuren og i teksten. Dijkstra på graf A viser z.d = 2 som feil svar. Den gule boksen forklarer hvorfor.
- **Etiketter er plassert etter poeng, ikke fast.** Se `docs/visuell-standard-simulering.md`, avsnitt 15.
- **Eksamenskort som tilhører forelesning 10, flyttes hit.** `e25d-11`, `e22d-10` og `e20a-4` ble flyttet fra andre filer. Det er dokumentert i pensumkontrollen.
- **Fargematching følger variabelen.** Samme variabel har samme farge i graf, pseudokode, panel, kø, tabeller, KaTeX og den gule boksen. Fargene står i `lec10-farger.tsx`, og regelen er i `docs/visuell-standard-simulering.md`, avsnitt 17.
- **Variabler som er aktive samtidig skal skilles.** Blå og turkis er for like, og ble byttet ut med blå og fiolett. Oransje og brun, og gull og gul, ligner også. Det er sjekket i lys og mørk modus.
- **Kontrast er en del av pedagogikken.** En lysere oransje for å skille den fra brun ga 3,6:1 mot hvit, under kravet på 4,5:1, og ble satt tilbake til 5,2:1. Hver farge må måles mot både lys og mørk bakgrunn, og den gule boksen trenger egne mørke varianter.
- **Synkronisering mellom panel og graf.** Panelet viste ∞ mens grafen viste en verdi, og RELAX-panelet viste 7 mens grafen viste 6. Nå viser panelet gammel → ny verdi, og grafen viser ny verdi.
- **Kø og neste element må være tydelige.** En kø som ser ut som FIFO, men er sortert etter d, forvirrer. Køen sorteres nå etter d, og neste element markeres.
- **Visuell kontroll i nettleseren er det som avgjør.** Overlappkontrollen fant bare deler av feilene. Kontrast, tekst utenfor bokser og uklare farger ble funnet ved å se på siden i lys og mørk modus, på Mac og iPad.


## Erfaringer fra forelesning 11 (pedagogisk og teknisk)

- **Pensum før algoritmer.** Pensumheftet sier «Innledning og 23.2», så matrisemultiplikasjon (23.1) og Johnsons algoritme (23.3) er ikke pensum. Kapittelhenvisningen i forelesningen var feil, og er rettet. Det skal kontrolleres mot pensumheftet før en algoritme tas med.
- **Ett eksempel med alle nødvendige egenskaper.** Floyd-Warshall bruker lysarkets fem-nodegraf med to negative kanter. Det gir en kort vei som går gjennom tre mellomnoder, og som bare er tillatt når k = 5. Det viser hvorfor d₁₂ endres først i siste runde.
- **Figur, matrise og tall i samme steg.** Hver sammenligning viser i, j og k, den gamle verdien, verdien via k, og om den oppdateres. Det er samme tilstand i matrisen, variabelpanelet og den gule boksen.
- **Hopp mellom k-runder.** Floyd-Warshall har 125 steg. Knappene «Forrige k-runde» og «Neste k-runde» gir tilgang til hver runde uten hundrevis av klikk.
- **Matematik uten bakgrunnsbokser.** Formler i fagteksten har transparent bakgrunn. En mellomtone kan ikke ha nok kontrast mot både hvit og mørk bakgrunn, så variabelfargen byttes med tema (CSS, se visuell standard, avsnitt 18). Lyse bokser rundt formler er ikke en løsning.
- **Tabeller bryter lange celler.** Den generelle regelen `white-space: nowrap` gjør at tabeller går utenfor skjermen på iPad. Forelesning 11 bruker `.c11-tab`.
- **Overlapp i grafer, steg for steg.** Ved et steg-for-steg-skript ble tallene på de stiplede veiene funnet overlappende med vektene i grafen. Tallene står derfor i matrisen og variabelpanelet, ikke ved veiene.

## Erfaringer fra forelesning 12 (pedagogisk og teknisk)

- **Kilder først, og læringsmålene er original ordlyd.** Pensumheftet sier hele kap. 24, og det står i oversikten. Lysarkene, øving og eksamener er kontrollert mot løsningsforslagene. Eksamensforelesningen er ikke brukt som fasit.
- **Ett lite nettverk for sammenligning.** Nettverk A (fire noder) brukes i Ford-Fulkerson-simuleringen. Med uheldige stier gir det 4 runder, og med BFS gir det 2 runder. Maks-flyten er 4 i begge. Edmonds-Karp-simuleringen bruker CLRS 24.1 (nettverk B, 3 stier, maks-flyt 23), og den er den største simuleringen.
- **Bakoverkanten må vises som en nødvendighet.** Den uheldige stien s → b → a → t bruker bakoverkanten b → a. Den vises i både flytnett og restnett, og den tegnes som en stiplet rød kant med ↩.
- **Flytnett og restnett side om side**, med samme nodeplassering. Med Mac-bredde står figuren til venstre, og kode, variabelpanel og gul boks til høyre. Smale skjermer stabler delene (container queries, se visuell standard, avsnitt 22).
- **Algoritmen gir steget.** Flyt, restkapasitet, flaskehals, snitt og matching beregnes i `lec12-algoritmer.ts`, og testes i Node før UI-en.
- **Øvings- og eksamensfigurer tegnes på nytt** med samme noder og tall. Figurene er kontrollert mot PDF-sidene (rasterisert med PDFKit og sips).
- **Begrepsfarger for maks-flyt:** s turkis, t rosa, kapasitet skifer, flyt fiolett, restkapasitet grønn, flaskehals fuchsia, avstand lime, kø brun, forøkende sti oransje og bakoverkant rød og stiplet. Se visuell standard, avsnitt 19 og 23.
- **Visuelle erfaringer som gjelder videre:** kantmarkering (aktive kanter endrer bare farge, avsnitt 20), pilhoder med fast størrelse (avsnitt 20), fargematching mellom gul boks, variabelpanel og fagtekst (avsnitt 21), kontrast på minst 3:1 i alle steg (avsnitt 23), og CSS-variabler som skrives på nytt ved hot reload (avsnitt 23).

## Erfaringer fra forelesning 13 (pedagogisk)

**Faglig korrekte mengdediagrammer**
- Mengdediagrammer må stemme med definisjonene. NPC er nøyaktig skjæringen av NP og NP-hard. Figuren tegnes med klippsti, ikke med to tilfeldig overlappende former.
- P = NP-tilfellet må være presist. Alle ikke-trivielle språk i P er NP-komplette, og ∅ og Σ* er unntakene (CLRS øvelse 34.3-6). De ligger i et eget område utenfor NP-hard, ikke inne i den stiplede grensen.
- Ingen av scenariene er bevist. Teksten under figuren sier det.
- Det er ett eksempel per påstand. «NP er ikke ikke-polynomisk» vises med 2-SAT, som er i P og derfor i NP. «NP-hard er ikke nødvendigvis i NP» vises med stopp-problemet.
- Optimering og beslutning skilles i teksten. MAX-CLIQUE er optimeringsproblemet, og CLIQUE er beslutningsproblemet som ligger i NPC-figuren.

**Reduksjonsretning**
- `A ≤P B` gjør B minst like vanskelig som A. Det er ikke omvendt.
- Pilen går fra det kjente vanskelige problemet til det nye. Den vises med farge: riktig vei er grønn, og feil vei er rød stiplet.
- Reduksjonsfiguren viser at ja-svar og nei-svar bevares, og at algoritmen for B gir svaret for A. Den påstår ikke mer enn det.
- Skattekistene fra lysarkene (sidene 17–23) er første animasjon i tema 1, før pilen. Animasjonene for matching (sidene 74–83), universalnøkkelen (sidene 120–125 og 156–165) og binærsøk (sidene 172–176) er steg-for-steg-animasjoner, og kontrolleres for overlapp i begge modusene.

**Fargematching**
- En klasse har én farge i alle figurer og tekster: P grønn, NP blå, co-NP fiolett, NP-hard oransje, NPC rosa. Blå og turkis brukes ikke i samme figur.
- Teksten i felt med farget fyll er i forgrunnsfarge, slik at den er lesbar i begge moduser. Farget brukes i kanten og i punktene.

**Overlapp og kontroll**
- Overlapp og kanter kontrolleres i nettleseren per tema: tekst mot tekst, tekst utenfor figurens viewBox, og former utenfor bakgrunnsrektangelet.
- Funnene som ga mest rettelser var etiketter som lå på en stiplet linje, og tekst som gikk utenfor boksen.

**Eksempler og kort**
- Lysarkets graf fra side 69 brukes i sertifikat-figuren, verifikasjonssimuleringen og HAM-CYCLE-reduksjonen. Det er ett eksempel gjennom forelesningen.
- Eksamenskort som krever et mønster (for eksempel «hva kan vi konkludere av en reduksjon») har alternativer som tester nettopp den feilslutningen.
- Oppgavenumre bekreftes ved å rendere oppgavesiden. Tekst og løsning passer ikke alltid til nummeret i filen. Flytkortet i forelesning 12 hadde id `e17a-10`, men det er oppgave 9 (2017 aug.).
- Tidligere forelesninger endres bare etter konkret tillatelse. Ved forelesning 13 ble to rettelser gjort: `e17a-9` i forelesning 12, og `e24a-9` fjernet fra forelesning 6. Begge er dokumentert i pensumkontrollen for den forelesningen.

## Erfaringer fra forelesning 14 (pedagogisk og visuelt, 2026-11-30)

- **Samme sju steg for hver reduksjon.** Start, instans, konstruksjon, ny instans, ja ⇔ ja, polynomisk tid og konklusjon. Retningen (fra kjent NPC til nytt problem) står i steg 1 og 7, og det er kontrollert i hver reduksjon (`N14Red` i `forelesning-14/lec14.tsx`).
- **Eksempler fra lysarkene, ikke egne.** CLIQUE-eksemplet (lysark 70), SAT-eksemplet (lysark 30) og SUBSET-SUM-tabellen (lysark 137) er hentet fra lysarkene. Tabellen er kontrollert for hånd: de valgte radene gir sum t i hver kolonne.
- **Sykel, sti og Hamilton-sykel i samme graf.** Tre små figurer på samme graf som forelesning 13 viser forskjellen. Det er en egen figur, fordi begrepene er lette å forveksle.
- **Oransje er bare NP-hard.** Samme betydning i alle figurer. Ugyldig er rød, og valgt eller gyldig er grønn.
- **Kontrast i mørk modus.** Globale farger som er lysere i mørk modus (`--orange`) blir for svak på hvitt, og hvit tekst på lyst fyll blir for svak i mørk modus. Lokale farger for tekst i figurer ligger under `.n14-root`, og nodene har faste fyllfarger med hvit tekst. Reduksjonsfargen er `--amber`, som er lesbar i begge modusene.
- **Figurtekst skal være innenfor viewBox.** En etikett («forelesning 13») og en bildetekst i widgeten gikk utenfor viewBox i første utkast. Kontrollen i nettleseren fant dem, og de ble kortet ned.
- **Linjer fra kant til kant.** Kanter i grafer tegnes fra kanten av nodesirkelen, ikke fra midten. Ellers går linjen over bokstaven i noden, og kontrollen melder tekst over linje.
- **Steg fra lysarkene.** Bevisoppskriften (lysark 8–13), widgeten med nabolister og selektorer (lysark 104–113) og tabellen for SUBSET-SUM (lysark 137–148) er gjort om til steg-for-steg-figurer. Tabellen har alle cellene fra steg 1, så den ikke hopper.

## Erfaringer fra forelesning 2a (pedagogisk og visuelt, 2026-11-30)

- **Lysarkets pseudokode er fasiten, også for `if` og `NIL`.** Tekstutrekket fra PDF-en mistet `if` i flere linjer. Sidene ble rendret som bilder for å sjekke det (LIST-PREPEND, LIST-INSERT og TABLE-INSERT).
- **Innsetting og sletting er to simuleringer.** Innsetting etter en kjent node (LIST-INSERT) og sletting med en peker til noden viser at vi har pekeren. Søk etter nøkkel må komme først, og det er Θ(n).
- **Søket i sletting er en del av forklaringen.** Søket finner pekeren til x, og så slettes x i Θ(1). Uten søket er sletting Θ(n) i enkelt lenket liste.
- **Kostnaden per innsetting vises i tabelldoblingen.** Tallene 1, 2, 3, 1, 5, 1, 1, 1, 9 summerer til 24. Summene kommer etterpå.
- **Verstefall, amortisert og gjennomsnitt skilles i en tabell.** Samme innsetting kan være Θ(n) i verstefall og Θ(1) amortisert.
- **Eksamenskort som bruker en tabell i fritekst.** Kortene viser tabellen før og etter hvert steg, slik at en tabell med indekser kan følges.
- **Mørk modus.** Den gule forklaringsboksen og den aktive kodelinjen trenger egne farger i mørk modus, fordi lys tekst på lys gul bakgrunn ikke er lesbar.

## Erfaringer fra forelesning 3 (pedagogisk, 2026-12-01)

- **Konkrete tall før formelen, i tre nivåer.** Samme rekurrens vises som konkret verdi (T(4) = 4), eksakt formel (T(n) = n) og asymptotisk kjøretid (Θ(n)). Det er forskjellen elever ofte ikke ser.
- **Gjennomregnet overgang i rekursjonstreet.** En nivåtabell med én rad per nivå gjør mønsteret synlig. Den generelle formelen kommer etterpå, og den gjelder bare under riktig forutsetning.
- **Feilslutning vises med lysarkets eksempel.** «Gitt T(n−1) = O(1), da er T(n) = O(1)» er feil, fordi konstanten vokser. Riktig bevis velger en konkret konstant.
- **Ulike delproblemer krever tre verktøy.** Rekursjonstre, substitusjon med en konstant `c`, og masterteoremets begrensninger står i samme tema, med ett eksempel hver.
- **Ligningssett løses ved innsetting først.** Når to rekurrenser henger sammen, settes den ene inn i den andre før masterteoremet brukes.

## Avslutning av algoritmen (fra 2026-12-02, gjelder alle forelesninger)

- Det siste steget sier tydelig at algoritmen er ferdig («Ferdig!»), og hva den har funnet, sortert, beregnet eller returnert.
- Svaret markeres i grønt der det er relevant. Den siste aktive kodelinjen og sluttilstanden vises.
- Det som algoritmen skulle finne (for eksempel «det 4. minste tallet») skilles fra lokale variabler som har endret seg underveis
  (for eksempel lokal rang 2 i et delarray). Forklaringen sier hvilken som gjelder.
- Standarden er beskrevet i `docs/visuell-standard-simulering.md`, avsnitt 31.
