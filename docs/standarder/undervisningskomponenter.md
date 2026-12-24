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
