# Undervisningskomponenter

Felles standard for vanlig undervisningsinnhold i alle fag. Komponentene godkjennes én type om gangen.
Her står bare det som er godkjent. Ingen av dem er bygget som felles komponent ennå.

## Felles prinsipper

- Fremheving har en pedagogisk funksjon. Når alt er fremhevet, ser ikke studenten hva som er viktigst.
- Samme type innhold har samme navn og utseende i alle fag.
- Farge står aldri alene. Navnet sier alltid hva innholdet er.
- Uttrykket er minimalistisk: ikke legg til ramme, bakgrunn eller ikon når navnet og plasseringen er nok.

## Husk og Vanlig feil

Godkjent 24. desember 2026. Bygger på ITGK, med plass til lister og formler som i Algdat og Statistikk.

| | Husk | Vanlig feil |
|---|---|---|
| Brukes til | En regel studenten skal kunne huske og bruke uten å slå opp | En feil studenter ofte gjør |
| Strek til venstre | Tynn, lilla | Tynn, rød |
| Navn | «Husk:» i vanlig tekstfarge | «Vanlig feil:» i rødt, eller «Vanlige feil:» når det er flere |

- Ingen bakgrunn, ramme eller ikon.
- Kort tekst står på samme linje som navnet. Lister og flere avsnitt står under navnet.
- Innholdet kan ha formler, kode, flere avsnitt og lister.
- «Vanlig feil» sier først hva studenten gjør feil, og så hva som er riktig.
- Det er ingen fast grense for antall per tema. Spørsmålet er om studenten faktisk bør huske dette, eller om feilen er vanlig.
- Streken til venstre er forbeholdt disse to, så de er lette å kjenne igjen.
- Teksten og streken må tåle kontrastkravene i [designsystemet](design-tokens.md) i begge temaer.

Dette er ikke «Husk»: kjøretid, input og output, definisjoner, begrunnelser og læringsmål. De er vanlig innhold med overskrift.
Dette er ikke «Vanlig feil»: avgrensning av pensum, som «Ikke pensum» og «Ikke med her».

Navnene «Huskeregel», «Snubletråd» og «Felle» erstattes når et tema flyttes til den felles komponenten.

## Begreper, definisjoner, setninger og formler

Godkjent 24. desember 2026. Bygger på Statistikk for definisjoner og setninger, på Algdat for formler og på ITGK for nye ord.

### Begrep eller definisjon?

| | Begrep i løpende tekst | Formell definisjon |
|---|---|---|
| Brukes når | Et nytt ord forklares der det trengs | Studenten må kunne gjengi eller bruke den nøyaktige ordlyden |
| Form | Halvfet skrift første gang ordet forklares | Egen ramme med navn |
| Eksempel | «Spørsmålet kalles en **betingelse**.» | Polynomisk reduksjon, aksiomene for sannsynlighet |

Er du i tvil, bruk løpende tekst. En ramme rundt hvert nytt ord gjør det vanskeligere å finne de formelle definisjonene.

### Definisjon og setning

- Tynn, nøytral ramme. Ingen bakgrunn, ikon eller farget strek.
- Overskriften er «Definisjon» eller «Setning» i dempet tekst, og så navnet i halvfet skrift. Navnet er begrepet, for eksempel «Polynomisk reduksjon».
- Flere definisjoner som hører sammen, står i én ramme med overskriften «Definisjoner» og ett begrep per punkt.
- Rammen inneholder bare selve påstanden, med forutsetningene. Eksempler, forklaringer og bruksråd står under rammen.
- Setningen er som hovedregel synlig. Lengre bevis, utledninger og fordypning kan ligge i en folding rett under.

### Formel

- Settes som matematikk på egen linje, midtstilt og uten boks. Skriv ikke formler som vanlig tekst eller kode.
- Under kan det stå en kort, dempet forklaring, for eksempel hva symbolene betyr, eller om formelen står i formelboka.
- Korte formler som hører sammen, kan stå ved siden av hverandre når det er plass. Ellers står de under hverandre.
- Farge brukes bare når den knytter et symbol til en figur, tabell eller forklaring.

### Mobil og lesbarhet

- Siden blir aldri bredere enn skjermen, og ingen del av en formel blir borte.
- En lang formel deles først ved naturlige brudd, som mellom to formler eller ved et likhetstegn. En formel som ikke kan deles, ruller sidelengs på sin egen linje. Skriften gjøres ikke mindre.
- Matematikk, symbolfarger og dempet tekst har minst 4,5:1 i kontrast i begge temaer. Fargene må følge temaet. En fast farge i formelen gjør ikke det.
- Kontroller den lengste formelen på 375 px bredde, og fargene i lyst og mørkt tema.

## Tabeller

Godkjent 24. desember 2026. Bygger på tabellen i ITGK. Alle fag skal bruke én felles tabellkomponent. Den skal støtte de ulike
behovene med innstillinger, ikke med egne tabeller for hvert fag.

### Utseende

- Tynne linjer mellom radene og god luft. Ingen ytre ramme, loddrette linjer eller fylt overskriftsrad.
- Overskriftene er korte og står i dempet skrift.
- Tabellen er ikke bredere enn innholdet trenger. Med sju eller flere kolonner er det mindre luft mellom kolonnene.
- Første kolonne er halvfet bare når den navngir raden, som «Dijkstra» eller «AND».
- Farge brukes bare når den har en funksjon, for eksempel for å vise aktiv rad i en simulering eller knytte et symbol til en figur.

### Ulike behov, samme tabell

| Behov | Eksempel | Det som skiller |
|---|---|---|
| Sammenligning | Algoritmer og kjøretid | Første kolonne navngir raden |
| Oppslag | Symboler og betydning | To eller tre kolonner |
| Steg for steg | Sporing av kode | Radene leses i rekkefølge, og aktiv rad kan markeres |
| Verdier | Sannhetstabell, sidetabell | Korte tall i mange kolonner |

### Når tabellen er for bred

- Teksten brytes først, men bare mellom ord. Ord deles ikke, og skriften gjøres ikke mindre.
- En figur eller tekst ved siden av tabellen flyttes under før tabellen må rulle.
- Må tabellen fortsatt rulle, ruller den inne i sitt eget felt. Siden blir aldri bredere enn skjermen.
- Rullingen skal være tydelig: Høyre kant toner ut til man har kommet til slutten, og under tabellen står «Rull sidelengs for å se
  hele tabellen». Teksten vises bare når det trengs. Feltet kan også rulles med tastaturet.
- Første kolonne låses bare når den gjør raden lettere å lese: Den navngir raden, tabellen må rulle, og kolonnen tar høyst 40 % av
  bredden. Stegnumre og verdier låses ikke.

### Matematikk, symboler og kode

- En kort formel eller kodebit deles aldri over to linjer. `O((V + E) lg V)` skal stå samlet.
- Betingelser og vanlig tekst skrives utenfor formelen, slik at linjen kan brytes mellom delene. «ε > 0» er én del, og
  «og regulariteten holder» er vanlig tekst.
- Innrykk og mellomrom i kode beholdes.

### Kontroll

Kontroller nye og endrede tabeller i begge temaer på mobil (375 px), iPad (768 px) og PC (1280 px). Forslaget er prøvd på tabeller
med 7–9 kolonner fra Algdat og Datamaskiner i disse breddene.

## Eksempler, Prøv selv og eksamensoppgaver

Godkjent 24. desember 2026. Bygger på ITGK for Prøv selv og på Algdat for eksamensoppgaver.

### Tre ulike roller

Studenten skal alltid se om vi viser noe, om de skal øve, eller om de prøver seg på eksamensnivå.

| | Eksempel | Prøv selv | Eksamensoppgave |
|---|---|---|---|
| Formål | Vi viser hvordan det gjøres | Studenten øver på det temaet nettopp har forklart | Studenten prøver en oppgave på eksamensnivå |
| Overskrift | «Eksempel: …» | «Prøv selv» | «Eksamensoppgaver til dette temaet» |
| Løsning | Synlig. Den er selve forklaringen | Skjult bak «Vis svar» | Skjult bak «Vis løsning», eller til svaret er sjekket |
| Plassering | Der metoden forklares | Etter forklaringen | Til slutt i temaet |

### Felles

- Ingen ramme, bakgrunn eller strek til venstre rundt oppgaven, svaret eller løsningen.
- Svar og løsninger er lukket fra start. De åpnes bare når studenten selv velger det eller sjekker svaret sitt.
- Spørsmålet kan leses i sin helhet før svaret åpnes.

### Eksempel

- Hovedeksempelet er synlig. Ekstra eksempler kan ligge i en folding med «Eksempel:» i tittelen.
- Er meningen at studenten skal løse oppgaven selv først, er det «Prøv selv» og ikke et eksempel.

### Prøv selv

- Én overskrift per gruppe. Flere spørsmål får nummer.
- Et spørsmål med kode, figur eller flere setninger står synlig, med «Vis svar» rett under.
- Er alle spørsmålene på én linje, kan selve spørsmålet være raden som åpnes.

### Eksamensoppgave

- Oppgaven ligger i en folding som er lukket fra start. Kilde og tittel er synlige.
- Kilden skrives helt ut, som «Kontinuasjonseksamen 2024, oppgave 1.3». Koder som «K24» brukes ikke.
- Rekkefølgen er oppgavetekst, opphav og kilde, eventuelle svaralternativer, og så løsning.
- Løsningen kan avsluttes med «Dette kan du skrive på eksamen:» når det hjelper studenten å formulere svaret.

### Opphav

| Merking | Brukes når |
|---|---|
| Original eksamensoppgave | Oppgaveteksten er gjengitt uten endringer i innhold, tall eller spørsmål |
| Bearbeidet eksamensoppgave | Oppgaven bygger på en eksamen, men tekst, tall eller spørsmål er endret |
| Laget av Teorem | Oppgaven kommer ikke fra en eksamen |

- Merkingen står i dempet tekst under oppgaveteksten, og sier kort hva som er endret når det ikke er opplagt.
- En oppgave som er laget av Teorem, får aldri eksamensdato eller oppgavenummer som kilde.
- Har en original oppgave svaralternativer som er laget av Teorem, står det for seg.
- Opphavet kontrolleres mot kilden før merket settes. Er det ukjent, skal det avklares og ikke antas.
