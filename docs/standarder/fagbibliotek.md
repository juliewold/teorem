# Fagbibliotek

Undervisningsinnholdet i Teorem har tre lag. Avhengighetene går bare én vei: forelesning → fagbibliotek → felles grunnmur.

| Lag | Mappe | Innhold |
|---|---|---|
| Felles grunnmur | `src/components/lesson/` | Det alle fag kan bruke, for eksempel stegavspilleren, kodevinduet og [undervisningskomponentene](undervisningskomponenter.md). Kjenner ingen fag eller algoritmer. |
| Fagbibliotek | `src/subjects/<id>/bibliotek/` | Én kilde for hver algoritme eller hvert begrep i faget. |
| Forelesning | `src/subjects/<id>/lectures/` | Rekkefølge, introduksjon, overganger og valgte eksempler. |

Forsiden, algoritmebanken, pensumoppsummeringen og flashcards henter fra fagbiblioteket, ikke fra en forelesning.
En forelesning beholder figurer og simuleringer som bare den bruker. Figurer til eksamensoppgaver blir hos oppgavene.
Figurer, kodevinduer og simuleringer beholder dagens utseende når de flyttes hit.
`tests/subject-library.test.mjs` sjekker retningen. I TDT4120 er alle de 84 oppføringene i algoritmebanken i biblioteket.
Oversikten henter én introduksjonsfigur fra forelesning 1. Den hører ikke til noen algoritme.

## En algoritme i biblioteket

`src/subjects/tdt4120/bibliotek/algoritmer/<algoritme>/`, for eksempel `insertion-sort/` og `dijkstra/`. Bare `fakta.ts` er
påkrevd. Lag de andre når algoritmen trenger dem. Initialize-Single-Source har for eksempel bare fakta og pseudokode:

| Fil | Ansvar |
|---|---|
| `fakta.ts` | Det som er sant om algoritmen: hva den gjør, problem, idé, krav, kjøretider, korrekthet og egenskaper. Formen er `AlgorithmFacts` i `algoritmer/fakta.ts`. |
| `pseudokode.ts` | Linjene, likt lysarkene. |
| `kjoring.ts` | Kjører algoritmen på vilkårlig input (en tabell eller en graf) og gir én tilstand per steg. Bare fakta, ingen tekst eller farger. |
| `forklaring.ts` | Forklaringen til et steg, og hvilken linje en test hopper til. |
| `steg.ts` | Kjøringen og forklaringen i samme fil, når teksten følger kjøringen steg for steg. Sorteringene, haugene, søketrærne, traverseringene, spenntrærne, dynamisk programmering, de grådige algoritmene og datastrukturene bruker denne i stedet for de to over. |
| `Figur.tsx` | Tegner ett steg. Select, rotfestede trær og grafrepresentasjoner har bare en stillestående figur, og direkte adressering har en som forelesningen og oversikten viser. Stavkapping og ryggsekk deler figurene i familien. |
| `Kodevindu.tsx` | Pseudokoden i det felles kodevinduet, når den også vises utenfor simuleringen. |
| `eksempler.ts` | Navngitte eksempler, når inputen er mer enn en enkel tabell. Dijkstra har én graf der algoritmen virker, og ett moteksempel. |
| `Simulering.tsx` | Setter delene inn i `StepPlayer`. En prop velger input (`values` eller `example`). |

Trenger en forelesning bare antall operasjoner, eller en kortere versjon, leser den det fra kjøringen. Ikke skriv algoritmen på nytt.
`algoritmer/register.ts` er den ene listen over algoritmene i biblioteket: navnet, faktaene, pseudokoden, simuleringen og en eventuell stillestående figur.
Algoritmebanken og flashcards slår opp der.

Tegninger som flere algoritmer deler, ligger i `bibliotek/visninger/`: `ValueBox`, og brikkene som sorteringene, haugene og søketrærne
bruker. `Brikker.tsx` har verdier, indekser og variabelpanelet, `brikketekst.tsx` har tekst med de samme brikkene, og `brikkesteg.ts` er
formen på et steg. `Ryggsekk.tsx` er sekken til 0-1 ryggsekk og fraksjonell ryggsekk, og `ryggsekkmaal.ts` er målene dens.
Hver familie har sine egne farger, og sender dem inn.

Deler en familie av algoritmer mer enn tegninger, får den sin egen mappe. Familiene er:

- `bibliotek/korteste-vei/` (fra én node): Relax, fargene, tekstene, panelene, grafen og avspilleren til RELAX, Bellman-Ford,
  DAG-Shortest-Paths, Dijkstra og PRINT-PATH.
- `bibliotek/korteste-vei-alle-par/` (fra alle til alle): matrisene, fargene, brikkene, tegningene og avspilleren til Floyd-Warshall,
  Transitive-Closure og PRINT-ALL-PAIRS-SHORTEST-PATH.
- `bibliotek/maksimal-flyt/`: flytnett, restnett og snitt, nettverkene i eksemplene, fargene, tekstene, tegningene og avspilleren til
  Ford-Fulkerson, Edmonds-Karp, restnett, minimalt snitt og bipartitt matching. Ford-Fulkerson tar inn en funksjon som velger stien,
  og Edmonds-Karp er den samme kjøringen med BFS.
- `bibliotek/sortering/`: sortering og søk. `partition.ts` har PARTITION, som Quicksort, Randomized-Quicksort og Randomized-Select kjører.
  Den stopper ved hver hendelse, og algoritmen velger selv hva som vises og forklares. Resten er utseendet: `farger.ts`, `tekst.tsx` og
  `Variabelpanel.tsx` til binærsøk, Merge-Sort og Quicksort, og `brikkefarger.ts` og `Avspiller.tsx` til
  Counting-Sort, Radix-Sort, Bucket-Sort og Randomized-Select. Figuren av stabil sortering og kontrollene IS-SORTED og SORTS (`kontroll.ts`) ligger også her.
- `bibliotek/trestrukturer/`: hauger og søketrær, med felles farger, noder og avspiller. `haug.ts` er haugen, og `maxHeapify.ts` er MAX-HEAPIFY,
  som Max-Heapify, Build-Max-Heap, Heapsort og Max-Heap-Extract-Max kjører. `soketre.ts` er søketreet: veien ned fra roten, som både
  Tree-Search og Tree-Insert følger, og plassene i figuren. `gjennomgang.ts` er treet til Inorder-Tree-Walk, Tree-Minimum og Tree-Successor.
- `bibliotek/graftraversering/`: `traversering.ts` er løkken til BFS og den generelle traverseringen, som bare skiller seg i hvem som tas ut
  av køen. `dfs.ts` er DFS, og `dfssteg.ts` skriver forklaringene til DFS, Topological-Sort og Strongly-Connected-Components.
  Fargene, tekstene, panelene, grafen, eksempelgrafen og avspilleren ligger også her. Print-Path fra BFS er den samme kjøringen som PRINT-PATH.
- `bibliotek/spenntraer/`: spenntrær og disjunkte mengder. `disjunkteMengder.ts` har Make-Set, Find-Set og Link, som Connected-Components og
  Kruskal kjører. `SkogFigur.tsx` tegner skogen, og `eksempelgraf.ts` er den vektede grafen til Generic-MST, Kruskal og Prim.
  Forelesning 10 sammenligner korteste vei og spenntre på den samme grafen.
- `bibliotek/dynamisk-programmering/`: stavkapping, LCS og 0-1 ryggsekk, med felles farger, tekster, tabellceller og avspiller.
  `stavkapping.ts`, `lcs.ts` og `ryggsekk.ts` har eksemplet og svaret til hvert problem. `kuttrekursjon.ts` er rekursjonen til CUT-ROD
  og CUT-ROD′, som bare skiller seg i om svarene lagres. `trapp.ts` og `Trappetre.tsx` er kalltreet til trappen.
- `bibliotek/gradighet/`: aktivitetsutvelgelse, fraksjonell ryggsekk og Huffman, med felles farger, tekster og avspiller.
  `huffmantre.ts` bygger treet fra vilkårlige frekvenser, og både Huffman og Decode-PFC bruker det.
- `bibliotek/datastrukturer/`: stakk, kø, lenket liste, hashtabell og tabelldobling, med felles farger, tekster, figurdeler og avspiller.
  `Deler.tsx` har boksene, rammene, navnene og pilene. `Listefigur.tsx` tegner den dobbeltlenkede listen i både innsetting, og søk og sletting.
  Adressering, direkte adressering, perfekt hashing og MULTIPOP har ingen simulering.
- `bibliotek/np-kompletthet/`: problemer og reduksjoner i forelesning 13 og 14, med felles farger, tekster, variabelpanel og avspiller.
  `RolleGraf.tsx` tegner grafen i forelesning 13 og `FargetGraf.tsx` grafen i forelesning 14. De fleste problemene har bare fakta.
  CIRCUIT-SAT, 3-CNF-SAT, HAM-CYCLE og SUBSET-SUM har en stillestående figur i pensumoppsummeringen. Forelesningen viser tabellen i SUBSET-SUM steg for steg.
  Reduksjonen fra INDEPENDENT-SET til CLIQUE står i `algoritmer/reductions/`.

Figurer til begrepene i familien, som både forelesningen og pensumoppsummeringen viser, står i `Begrepsfigurer.tsx`.

## Felles byggeklosser

- **`StepPlayer`** eier knappene, plasseringen, telleren og den stabile høyden. Den som bruker den, tegner hver del av steget:
  `intro`, `phase`, `figure`, `besideFigure`, `belowFigure`, `code`, `variables`, `question`, `explanation` og `footer`. Den skal ikke ha valg som bare gjelder én algoritme.
  - `columns="even"` deler bredden jevnere, når figuren er kompakt og forklaringene er lange. Ellers får figuren all ekstra plass.
    `columns="wide"` er for brede figurer, som to nettverk side om side. De får hele bredden, med resten under, når det er trangt.
  - `rounds` gir knapper som hopper mellom runder. `startsAt` sier hvilke steg som starter en runde, og `label` hva en runde heter («k-runde»).
    Knappene vises bare når simuleringen har runder.
  - `phase` er delen av kjøringen steget hører til, for algoritmer som gjentar de samme stegene for hver node eller runde.
  - `besideFigure` er verdier som hører til figuren, for eksempel d og π for hver node. De står under figuren når det er trangt.
  - `belowFigure` er det algoritmen holder på ved siden av figuren, for eksempel en kø. Høyden er reservert, så innhold med ulik høyde skal stå her og ikke i `figure`.
  - `intro` sier hva eksemplet handler om. Den står over figuren i alle steg.
  - `question` er et spørsmål steget svarer på. Det står rett over forklaringen, i samme felt.
  - `explanation` gir overskrift og tekst. Avspilleren eier utseendet, så forklaringene er like i alle algoritmer.
    `answer` er svaret på en test («Svar: Ja»), og `finished` setter «Ferdig!» først i siste steg.
  - `interval` er tiden per steg under avspilling, for simuleringer med mange små steg.
- **`StepCounters`** viser det algoritmen har telt, i `footer`. Klassen `step-player-values` gir et enkelt variabelpanel («navn = verdi»),
  og `step-player-fixed-figure` er for figurer tegnet i faste piksler. De rulles sidelengs når skjermen er smalere.
- **`FitFig`** skalerer en figur tegnet i faste piksler, så den fyller bredden og aldri kuttes.
- **`PseudocodeWindow`** viser pseudokode i alle forelesningene i TDT4120. `colors` gir variabelfargene, og `colorLine` erstatter
  fargeleggingen når notasjonen krever det (F11 og F12). Lange linjer brytes, og fortsettelsen
  står to tegn lenger inn enn linjen den hører til. `activeLines(steps, step)` gir linjene som skal markeres. Et siste steg uten egen linje beholder den siste linjen som kjørte.
- **`SimulationPresentation`** lar siden rundt skjule kode eller forklaring, for eksempel på flashcards.

## Algoritmebanken

Banken eier rekkefølgen, nivåene, søkeordene og visningen. Alt faglig innhold kommer fra registeret. `kjoretid.ts` bestemmer
bare rekkefølgen og fargene til kjøretidene. Slik legger du til en algoritme:

1. Lag `fakta.ts` i mappen til algoritmen, og legg den til i `algoritmer/register.ts`.
2. Legg til navnet og forelesningen i `algoritmebanken.tsx`. En test feiler hvis banken og registeret ikke har de samme oppføringene.

Forelesninger og pensumtekster forklarer stoffet med egne ord og i egen rekkefølge. Pseudokode, kjøretider, krav og egenskaper henter
de fra biblioteket når teksten er den samme. Flashcards ligger i databasen, så en test sjekker at svarene stemmer med biblioteket.
