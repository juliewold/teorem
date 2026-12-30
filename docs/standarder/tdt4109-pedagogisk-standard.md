# Pedagogisk standard for TDT4109

Forelesningsmodulen lærer bort programmering i Python til studenter som aldri har programmert.
Målet er at leseren kan følge og skrive kode for hånd, slik eksamen krever.
Felles krav til struktur og kilder står i [standarden for pensumgjennomganger](pensumgjennomgang-standard.md).
Navn, form og utseende på undervisningskomponentene står i [undervisningskomponenter](undervisningskomponenter.md), som gjelder foran
denne siden. Mange av de felles formene bygger på dette faget.

## Prioritering før eksamen 9. januar 2027

Forelesningene kan endres før eksamen. Målet er at en student uten forkunnskaper kan lære hele pensum gjennom forelesningene.
Arbeidet prioriteres i denne rekkefølgen:

1. Pedagogisk kvalitet i pensumgjennomgangen.
2. Faglig progresjon og forståelse.
3. Eksamensrelevans og pensumdekning.
4. Oppgaver og eksamenstrening.

Hvert tema vurderes ut fra: om det forutsetter kunnskap studenten ikke har fått, om både hva koden gjør og hvorfor forklares,
om eksemplene er forståelige og relevante, om viktige konsepter mangler, om rekkefølgen er naturlig, om innholdet er unødvendig
komplisert eller repetitivt, og om det studenten trenger til eksamen dekkes.

Åpenbare duplikater fjernes. Sporingstabeller beholdes der studenten skal lære eksamensmetoden. Tabelldesign og
komponentarkitektur er ikke en del av dette arbeidet. Nye oppgaver lages først når pensumgjennomgangen er god nok.

## Slik bygges et tema

Leseren skal kunne lære alt ved å lese. Ingen forklaring skal være skjult bak en knapp, bortsett fra svar på oppgaver.

1. **Start med det minste eksempelet som virker**, gjerne én linje. Vis kode og utskrift før regelen formuleres.
2. **Én ny idé per avsnitt.** Overskrift, én eller to setninger, kode med utskrift, og en kort forklaring av det leseren så.
3. **Bruk bare det som er forklart.** Kombiner ideer først når hver av dem har stått alene.
4. **Forklar hvorfor**, ikke bare hvilken syntaks som virker. En forenkling skal fortsatt være sann.
5. **Vis vanlige feil** der de oppstår, med feilmeldingen Python gir.
6. **Prøv selv** til slutt i temaet. Leseren svarer før svaret åpnes.

Siste nummererte tema i hver forelesning samler stoffet i oppgaver på eksamensnivå. Forelesning 14 samler pensum
utenom programmeringsoppgavene (testing, Git, objekter og KI). Forelesning 15 er oppgavetrening, og avslutter med et helt oppgavesett.
Oppsummeringen introduserer ikke noe nytt.

## Statisk først

| Leseren skal se | Bruk |
| --- | --- |
| Hva koden skriver ut | `KodeMedUtskrift` |
| Hvordan variabler endrer seg | `Sporing`: kode, og en tabell med én rad per linje |
| Hvordan et uttrykk regnes ut | `Utregning`: én operasjon per linje, med grunnen ved siden av |
| Hva delene av en kodelinje betyr | `Deler` |
| Hva et navn viser til | `Minnefigur` |
| Hvordan en verdi skifter type | `Kjede` |
| Hva som skjer når funksjoner kaller hverandre | `Sporing`: tabellen viser også hvor Python er, og bare variablene der |
| Hvilken vei koden tar | `Veier`: samme kode med ulike startverdier, og linjene som hoppes over, er svake |
| Hvilke betingelser i en `if`-kjede som sjekkes | `Betingelser` |
| Hvilke tall en betingelse er sann for | `Tallinje` |
| Om en funksjon gir riktig svar | `Testtabell`: ventet og faktisk svar for hvert kall |
| Hvor tegnene i en tekst står | `Tegnrekke` |
| Hva som skjer i hver runde i en løkke | `Runder`: én rad per runde, med betingelsen for `while` |
| Hvilke tall `range` gir | `Rangelinje` |
| Hvor verdiene i en liste står | `Plasser` |
| Hvilke plasser et utdrag tar med | `Utdrag` |
| Hva en listemetode gjør, og hva kallet gir | `Metoder`: alle radene starter med samme liste |
| Hvilke navn som deler en liste | `Navnefigur`: én strek samler navnene som viser til samme liste |
| Hvordan `split` deler en tekst | `Splitt` |
| Hvilke celler en indeks henter fra et rutenett | `Rutenett` |
| Hvordan to arrays regnes sammen | `Elementvis` |
| Hva et Matplotlib-program tegner | `Kode` og `Plott`: programmene ligger i `PLOTT`, og tallene leses fra koden |
| Hvilken verdi en nøkkel viser til, også i nøstede data | `Ordbokfigur`: `sti` markerer oppslaget |
| Hva mengdeoperasjonene gir | `Mengdefigur` |
| Hvordan data blir til JSON og tilbake | `Jsonvei` |
| Hva som skjer når noe feiler i en `try` | `Veier` og `Sporing`: raden med feilen, og raden med `except` |
| Hvordan et program spør en tjener | `Foresporsel`: svarene fra tjeneren ligger i `FILER`, med adressen som nøkkel |
| Hvordan rekursive kall venter på hverandre | `Rekursjon`: ett kall per linje, kallene nedover og svarene oppover |
| Kall som deler seg, eller hvilke funksjoner som bruker hverandre | `Kalltre`, med `bareNavn` for det siste |
| Hvordan binærsøk krymper området | `Halvering` |
| Hvordan en liste blir sortert | `Listerader`: listen etter hvert bytte |
| Hva delene av en oppgavetekst blir til i koden | `Oppgavetekst` |
| Stegene i en algoritme | Pseudokode i `itgk-fil`, og `Flytskjema` |
| Hvor en endring er i Git, og hva en gren er | `Gitvei` og `Grener` |
| En kjøring av kode som allerede står på siden | `KodeMedUtskrift` med `kjent`, så koden ikke gjentas |
| Flere korte uttrykk og svar | `Tabell` |

Sporingstabellen er den samme som studenten tegner på eksamen. Derfor brukes den fra første gang en variabel dukker opp.

Interaktive elementer brukes bare når leseren gjør noe selv: kontrollerer sin egen sporing (`Kodesporing`), sitt eget
uttrykk (`EgetUttrykk`) eller svarene på en oppgave (`Kryssoppgave`). De står etter forklaringen, aldri i stedet for den.

## Uttrykk

- **Kodevinduet er den eneste flaten med bakgrunn.** Det er mørkt i begge temaer og har linjenummer, syntaksfarger og utskrift.
  Biblioteket og fargene er de samme som på programmeringssidene.
- **Ingen kort, rammer eller fargede bokser.** Overskrifter, luft og tynne linjer skiller delene.
- **Felles kolonne for alle fag** (`LectureLayout.css`): løpende tekst stopper ved lesebredden (46rem), mens overskrifter, kode, figurer, tabeller og bunnlinje bruker hele kolonnen (60rem).
- **`Husk` og `VanligFeil`** er korte avsnitt med en smal strek. Se den [felles standarden](undervisningskomponenter.md) for når de brukes. Det er ingen fast grense for antall.
- **Fargene betyr det samme i og utenfor kodevinduet:** tekst er grønn, tall og sannhetsverdier er oransje, feil er røde.
  Typen står alltid med ord, fordi int og float har samme farge.

## Koden kjøres, den skrives ikke av

- Utskrift, verdier, typer og feil kommer fra tolken i `shared/python.ts`. Skriv aldri et svar for hånd når tolken kan regne det ut.
- Programmene ligger i `eksempler.ts` i hver forelesning. Det brukeren skriver til `input()`, ligger i `SVAR` samme sted.
- Navn på innebygde funksjoner, som `ord` og `sum`, brukes aldri som variabelnavn.
- `tests/tdt4109-python.test.mjs` kjører programmene og uttrykkene i ekte Python og sammenligner.
  Eksempler med NumPy sammenlignes bare når Python har NumPy. Velg en slik med `TDT4109_PYTHON=/sti/til/python3`.
- Tilfeldige tall trekkes likt som i Python. Programmer med `random` starter med `random.seed`, så leseren får samme svar.
- Filer som programmene leser, ligger i `FILER` i `eksempler.ts`.

## Pensumoppsummeringen

`lectures/pensum/` er hele kurset på én side, på adressen `forelesninger/pensum`. Den er til repetisjon rett før eksamen.

- Én del per forelesning, og så delene som går på tvers: forskjeller, mønstre, feilmeldinger og siste sjekk.
- Alt vises uten å klikke, og innholdslisten øverst går rett til en del.
- Tabeller, figurer og korte programmer kommer før tekst. Forklaringen står i temaet, og hver del lenker dit med `LesMer`.
- Den innfører ikke noe nytt. Endres et tema, må delen som bygger på det, sjekkes.
- `LesMer` og `Tema` tar nummeret leseren ser, for eksempel `6.11`. Testen sier fra når et nummer ikke finnes.

## Pensum og kilder

- Emnet har ingen nummerert målliste. Målene ligger i `laeringsmal.ts` i hver forelesningsmappe. De er formulert ut fra emnematerialet, og hvert mål har kilde og tema.
- Tidligere eksamener brukes til å finne oppgavetyper og fallgruver. Verdier, kode og formuleringer lages på nytt.
- Kildemateriale kopieres ikke inn i repoet.
- Stoff faglærer har tatt ut av pensum, merkes «Ikke pensum» og står i en folding. Det er merket som sier
  at det er utenfor pensum, ikke foldingen. «Kan slå opp» viser til Python-dokumentasjonen og arket med funksjoner.
