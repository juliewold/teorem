# Pensumkontroll: forelesning 12 (Maksimal flyt)

**Status: godkjent av Julie 2026-12-03 med dokumenterte avvik** (se «Avvik og gjenstående»). Endringene er committet og pushet som PR, og den er ikke merget.

Standarden står i `docs/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/visuell-standard-simulering.md` (avsnitt 19–23 gjelder denne forelesningen, særlig kantmarkering, pilhoder, kontrast, fargematching og CSS-variabler ved hot reload).

## Kilder

- **Pensumheftet 2026**, forelesning 12 (side 14): læringsmål L1–L13 og «Kap. 24. Maximum flow», hele kapitlet. Læringsmålene i oversikten er original ordlyd.
- **CLRS 4. utgave, kap. 24**: 24.1 (flytnett, Lucky Puck-eksemplet som er nettverk B, og definisjonene), 24.2 (Ford-Fulkerson, lemma 24.7, theorem 24.8 for Edmonds-Karp) og 24.3 (lemma 24.9 og korollar 24.11 for matching) er lest som tekst. Theorem 24.6 (max-flow min-cut), lemma 24.4, korollar 24.5 og theorem 24.10 (heltallsteoremet) er lest og kontrollert mot lysarkene og løsningsforslagene. Figurene i CLRS er ikke sett som bilder.
- **Lysark `forelesn12_kort.pdf`** (239 sider): all tekst er lest. Sidene 148 (restnett) og 175 (Ford-Fulkerson-pseudokode og restnett) er sett som bilder. Sidene 29, 34, 39, 56, 66, 152, 179, 193 og 205 er rendret, men ikke gjennomgått i detalj. Lysarkets pseudokode for Ford-Fulkerson (sidene 159–173) er brukt uendret.
- **Eksamensforelesningen 2026** (bare bilder): lysbildene 433–443 er rendret og sett. De viser læringsmålene L1–L13 (433), flytnett og restnett side om side (436, 438, 441, 443) og forøkende sti i oransje. Resten av lysbildene for forelesning 12 er ikke gjennomgått.
- **Eksterne visualiseringer**: VisuAlgo (max flow, introduksjonen og menyen) og TUM Ford-Fulkerson-applet (flytgrafen, forklaring og pseudokode) er åpnet i nettleseren. TUM-appleten viser den valgte stien som et tykt grått bånd bak kantene, og den viser ikke restnettet side om side. Galles, OpenDSA og Kateter er ikke undersøkt.
- **Øving 12** (INGInious, tekst og figurer): alle flervalgsoppgavene er lest. Figurene i oppgave 6, 12 og 13 er sett som bilder og gjenskapt. Løsningsforslaget (lf-12) er lest som tekst, og figuren i oppgave 20 er sett som bilde.
- **Tidligere eksamener**: relevante oppgaver er søkt opp i alle eksamenssett 2016–2026. Figurene i 2016 des. 15, 2017 aug. 10, 2021 des. 8, 2024 des. 7 og 2018 aug. er sett som bilder og gjenskapt.

## Pensumdekning

| Mål | Innhold (original ordlyd) | Tema |
|---|---|---|
| L1 | Kunne definere flytnett, flyt og maks-flyt-problemet | 1 |
| L2 | Kunne håndtere antiparallelle kanter og flere kilder og sluk | 1 |
| L3 ! | Kunne definere restnettet til et flytnett med en gitt flyt | 2 |
| L4 | Forstå hvordan man kan oppheve (cancel) flyt | 2 |
| L5 | Forstå hva en forøkende sti (augmenting path) er | 2, 3 |
| L6 | Forstå hva snitt, snitt-kapasitet og minimalt snitt er | 5 |
| L7 ! | Forstå maks-flyt/min-snitt-teoremet | 5 |
| L8 | Forstå Ford-Fulkerson-Method og Ford-Fulkerson | 3 |
| L9 | Forstå Edmonds-Karp-algoritmen (Ford-Fulkerson med BFS) | 4 |
| L10 | Forstå hvordan Ford-Fulkerson kan finne et minimalt snitt | 5 |
| L11 | Forstå hvordan maks-flyt kan finne en maksimum bipartitt matching | 6 |
| L12 ! | Forstå heltallsteoremet (integrality theorem) | 3 |
| L13 ! | Være i stand til å konstruere reduksjoner til maks-flyt-problemet | 6 |

**Ikke pensum, og derfor ikke undervist:** dualitet og primal–dual-metoden (lysark 5–18), Hopcroft-Karp (lysark 62) og baseball-eliminasjon (lysark 87–102). Farkas-lemmaet er bare nevnt som bakgrunn.

**Dybde.** «Forstå» gjelder alle L-mål. Kjøretidsutledningen for Edmonds-Karp står i en sammenleggbar tabell. Hovedresultatet, O(VE²), er i hovedteksten.

## Simuleringer og figurer

Alle steg genereres av `lec12-algoritmer.ts`. Den er testet i Node mot verdiene som er regnet for hånd (`node src/data/tdt4120-forelesninger/forelesning-12/lec12-algoritmer.ts`).

| Tema | Simulering | Steg | Merknad |
|---|---|---|---|
| 1 | `SimFlowBasics`, nettverk A | 5 | Flyt sendes i to trinn, og flytbevaring i node a vises |
| 2 | `SimResidual`, ett rør og nettverk A | 6 | Flytnett og restnett side om side, med samme nodeplassering |
| 3 | `SimFF`, nettverk A med uheldige stier | 14 | Lysarkets pseudokode. Flytnett og restnett oppdateres i samme steg |
| 4 | `SimEdmondsKarp`, nettverk B (CLRS 24.1) | 24 | BFS-kø og avstand d. Lysarkene har ingen egen pseudokode for Edmonds-Karp, og da vises ikke kodevinduet |
| 5 | `SimMinCut`, nettverk B | 6 | Tre snitt med kapasitet, så restnettet bestemmer S og netto flyt er lik |
| 6 | `SimBipMatch` | 9 | Bipartitt graf til venstre, flytnett til høyre. Tre runder, der runde 3 bruker to bakoverkanter |

Statiske figurer: eksamen 2023 des. figur 2 (`FigEksamen2023`) og eksamen 2025 des. figur 2 (`FigEksamen2025`). Øving 12, figur 6, 12 og 13 (`FigOving6`, `FigOving12`, `FigOving13`).

**Felles regler som er brukt:** samme nodeplassering i flytnett og restnett (`POS_A`, `POS_B`). Antiparallelle buer bøyes 14 px fra hverandre. Etiketter velges blant kandidatposisjoner med størst avstand til kurver, noder, andre etiketter og tittelbåndet (`NetGroup12` i `lec12-felles.tsx`). Aktiv sti er oransje med vanlig strek. Bakoverkanter er røde og stiplede med ↩.

## Kontroller

- **Synlighet og kontrast, alle steg (2026-11-30).** For hver kant og hvert pilhode i alle 64 simuleringssteg, i både lys og mørk modus, er kantfargen målt mot flatens bakgrunn (krav: minst 3:1). Minste kontrast er 4,8:1 i lys modus og 5,9:1 i mørk modus. Pilhodet har samme farge som kanten i alle steg. Ingen steg har svarte eller usynlige kanter.
- **Fargene etter innlasting og hot reload (2026-11-30).** Ved ny innlasting er `--c12-o` `#c2410c` i lys modus og `#fb923c` i mørk modus, og aktive kanter har riktig farge. Når variabelen fjernes fra stilarket i en hot reload-test, faller kanten tilbake til reservefargen `#ea580c`, og den blir ikke svart.
- **Årsak til tidligere svarte kanter:** variablene ble ikke skrevet på nytt etter hot reload (se visuell standard, avsnitt 23). Den er rettet.
- **Overlappskontroll i nettleseren** (tekst mot tekst, tekst i node, kant over tekst, kant gjennom node): kjørt per steg i Ford-Fulkerson (14 steg) og på eksamens- og øvingsfigurene etter siste geometriendring. Ingen funn. Skriptet ligger ikke i repoet.
- **Visuell kontroll i nettleseren (2026-11-30):** temasidene 1–9 er lastet og kontrollert for vannrett overflyt (ingen funn). Temasidene 2 og 3 er sett visuelt. Ford-Fulkerson-simuleringen er kontrollert på Mac-bredde (1440 × 900) i runde 2, med sti, bakoverkant, flaskehals i graf, pseudokode, variabelpanel og gul boks. Alle fem Algoritmebank-oppføringene for forelesning 12 rendrer simuleringen uten feil. Eksamens- og øvingskortene med figur (`e16d-15`, `e17a-10`, `e18a-18`, `e24d-7`, `e21d-8`, `o12-20`) er åpnet, og figurene er innenfor sine bokser. Tidligere runder har også kontrollert liggende iPad 1180 × 820 og 375 px uten vannrett scrolling.
- **Konsoll:** ved ny innlasting med ny dev-server er serverloggen uten feil. Nettleserkonsollen viste feil fra en tidligere hot reload, og `ERR_CONNECTION_REFUSED` for ressurser som ikke kjører lokalt. Det siste er ikke undersøkt nærmere.
- **Kode:** `npm run build` passerer. `npm run lint` gir 0 feil og 4 kjente advarsler i forelesning 1 og 3. `npm test` gir 100 av 100.
- **Algoritmekontroll:** `lec12-algoritmer.ts` gir de samme tallene som lysark og løsningsforslag. Ford-Fulkerson med uheldige stier på nettverk A gir 4 runder og maks-flyt 4. Edmonds-Karp på nettverk A gir 2 runder og maks-flyt 4. Edmonds-Karp på CLRS 24.1 (nettverk B) gir 3 stier med flyt 12, 4 og 7, og maks-flyt 23. Minimalt snitt er ({s, v1, v2, v4}, {v3, t}) med kapasitet 23. Matching gir 3 par. 2021 des. 8 er regnet ut i Node: maks-flyt 5, og siste søk besøker nodene 1 og 2.

## Eksamens- og øvingskort

Kortfilene er `eksamen/lec12-kort.tsx` (nye og øving) og `eksamen/ekstra-eksamenskort.tsx` (eldre). Begge er registrert i `registry.ts`. «Nytt» betyr at kortet er lagt til i denne forelesningen.

| Kort | Oppgave | Tema | Kontroll |
|---|---|---|---|
| `e24a-12` | 2024 aug. 12: antiparallelle kanter | 1 | Mot losn |
| `e23a-14` | 2023 aug. 14: begrensning av antiparallelle kanter | 1 | Mot losn |
| `e22d-13` | 2022 des. 13: restkapasitet | 2 | Mot losn |
| `e25d-8` | 2025 des. 8: hva mangler i definisjonen av cf | 2 | Mot losn |
| `e19a-11` | 2019 aug. 11: restkapasitet for flyt 4 og kapasitet 11 | 2 | Mot losn. Nytt |
| `e19n-13` | 2019 nov. 13: f og c fra cf | 2 | Mot losn. Nytt |
| `e22d-12` | 2022 des. 12: heltallsteoremet | 3 | Mot losn |
| `e26a-11` | 2026 aug. 11: heltallsflyt og maks-flyt | 3 | Mot losn |
| `e22d-17` | 2022 des. 17: FF med Dijkstra eller Transitive-Closure | 4 | Mot losn |
| `e23d-6` | 2023 des. 6: Edmonds-Karp fra gitt flyt (figur 2 tegnet på nytt) | 4 | Mot losn. Figur nytt |
| `e25d-17` | 2025 des. 17: én iterasjon av Edmonds-Karp (figur 2 tegnet på nytt) | 4 | Mot losn. Figur nytt |
| `e22d-20` | 2022 des. 20: minimalt snitt for kongens mur | 5 | Mot losn |
| `e17d-5b` | 2017 des. 5b: partall i kapasitet gir partall i maks-flyt | 5 | Mot losn. Nytt |
| `e23a-17` | 2023 aug. 17: fordeling av ansatte som flyt | 6 | Mot losn |
| `e24d-19` | 2024 des. 19: sirkulasjon med nedre grenser | 6 | Mot losn |
| `e20n-8` | 2020 nov. 8: Lurviks påstand om Ford-Fulkerson | 7 | Mot losn. Nytt |
| `e16d-15` | 2016 des. 15: én forøkende sti i gitt flytnett (figur gjenskapt) | 3 | Mot losn. Nytt |
| `e17a-10` | 2017 aug. 10: restnett og minimalt snitt (figur merket «oppgave 9», spørsmålet er 10) | 5 | Mot losn. Nytt |
| `e21d-8` | 2021 des. 8: siste iterasjon av Ford-Fulkerson (kapasiteter, ikke flyt) | 3 | Mot losn og kontrollregnet. Nytt |
| `e24d-7` | 2024 des. 7: restkapasitet på baklengs kant (figur gjenskapt) | 2 | Mot losn. Nytt |
| `e17d-5c` | 2017 des. 5c: forskere, oppgaver og prosjekter som flyt | 6 | Mot losn. Nytt |
| `e18a-18` | 2018 aug. 18: k-orientering med maks-flyt (figur etter losn) | 6 | Mot losn. Oppgavenummer ikke bekreftet, se avvik. Nytt |
| `o12-19` | Øving 12, oppg. 19: ikke-overlappende filnavn som matching | 8 | Mot lf-12. Nytt |
| `o12-20` | Øving 12, oppg. 20: proporsjonal fordeling, kapasitet til sluket | 8 | Mot lf-12 (figur). Nytt |
| `o12-2` … `o12-18` | Øving 12, 16 kort (ikke 1, 17, 21) | 8 | Mot lf-12 |

**Oppgavene som ikke er med som kort:** 2017 des. 5a (tegn et nettverk med oddetall-kapasiteter og partall-maks-flyt) er ikke med, fordi svaret er en tegning uten fasit å kontrollere mot. Øving 12 oppgave 17 (kode) og 21 (ekstraoppgaver) er ikke med.

**Øvingskort som er tall-svar:** oppgave 6–12 har svaralternativene laget for kortet, fordi øvingen bruker fritekst. Svarene er fra løsningsforslaget.

## Avvik og gjenstående

1. **CLRS-figurer** er ikke sett som bilder. Teksten i kap. 24 er lest for definisjoner og teoremer.
2. **Lysarkenes figurer** er sett bare for sidene 148 og 175. De andre sidene er rendret, men ikke gjennomgått.
3. **Eksamensforelesningen** er gjennomgått for lysbildene 433–443. Resten av eksamensforelesningen for forelesning 12 er ikke gjennomgått.
4. **Eksterne visualiseringer**: VisuAlgo og TUM-appleten er undersøkt, men ikke fullt ut. Galles, OpenDSA og Kateter er ikke undersøkt.
5. **Eksamens- og øvingsoppgaver som ikke er med**: 2017 des. 5a (tegning uten fasit), øving 12 oppgave 17 og 21.
6. **Pseudokode for Edmonds-Karp** finnes ikke i lysarkene, og det er ikke laget egen pseudokode.
7. **Små figurer.** Under 375 px skaleres de to-panels figurene til ca. 0,5, og etikettene blir små. Eksamensfigurene som er 340 px brede har også små etiketter, for eksempel «3/5» i e24d-7. Figurene er ikke gjort større i denne runden.
8. **Oppgavenummer i e18a-18.** Oppgavenummeret (markeringen «10 % 18» i oppgavesettet) er lest fra oppgavesettet, men ikke bekreftet mot originalen.
9. **Overlappkontrollen** er et supplement. Visuell gjennomgang er gjort i nettleseren på temasidene, øvingen og eksamenskortene.
10. **Nettleserkonsoll.** `ERR_CONNECTION_REFUSED` for ressurser som ikke kjører lokalt er ikke undersøkt nærmere.

## Endringer

- `forelesning-12/`: `lec12.tsx` (9 temaer), `lec12-algoritmer.ts` (algoritmer), `lec12-sim.tsx` (sim-er), `lec12-felles.tsx` (ramme, graf, kodevindu), `lec12-farger.tsx` (farger og formler), `lec12-oppgavefigurer.tsx` (figurer).
- `eksamen/lec12-kort.tsx`: nye eksamenskort og øvingskort.
- `eksamen/ekstra-eksamenskort.tsx`: figurer for `e23d-6` og `e25d-17`, og tekstene er rettet til å vise til figuren.
- `oversikt.tsx`: forelesning 12 er i målformatet med L1–L13, original ordlyd, og prioritet (!).
- `algoritmebank/algoritmebanken.tsx`: fem oppføringer peker til de nye simuleringene.
- `forelesninger.css`: fargeklasser for forelesning 12 i fagtekst (`c-*12`), og KaTeX-regler (`.c12-math`).
- `registry.ts`: registrerer de nye kortene.
- `docs/visuell-standard-simulering.md` (avsnitt 19–23) og `docs/tdt4120-pedagogisk-standard.md`: erfaringer og status.
- **Kort 2026-11-30:** Kortet `e17a-10` er rettet til `e17a-9` og `oppg: 9`. Teksten er oppgave 9 i oppgavesettet 2017 aug. (flytspørsmålet). Oppgave 10 er «P ⊆ co-NP», som er `e17a-10` i forelesning 13. `lec12.tsx` peker nå på `e17a-9`. Ingen annen endring i forelesning 12.

## Visuell gjennomgang 2026-12-03 (sluttstatus)

Rollefarger, brikker, utregninger og symbolbruk følger visuell standard, avsnitt 39.

**Kontrollert**
- **Simuleringer, alle steg.** Automatisk i nettleseren: overlapp mellom tekst, linjer over tekst, farger i gul boks og markup-rester. Alle seks simuleringene er rene.
- **Visuelt, lys og mørk modus.** Ford-Fulkerson (steg 3 og sluttsteg), matching (runde 3), Edmonds-Karp, formlene i tema 1 og utregningen i tema 7.
- **Høyde stabil i alle steg på 1440 × 900:** tema 1 542 px, tema 2 389, tema 3 747, tema 4 460, tema 5 542, tema 6 389.
- **Tema 7.** Kode, tabell, utregning og resultat har samme symbolbruk og samme gruppefarger. Pensumheftet (læringsmål Z6) krever at kjøretidsutregningen forstås, så mellomstegene er beholdt.
- **Kode.** `npm test` 118 av 118. ESLint og build passerer. `lec12-algoritmer.ts` har alle kontroller i orden.

## Avvik etter visuell gjennomgang 2026-12-03

- **Ford-Fulkerson-simuleringen er ca. 747 px høy** ved 1440 px, mot målet på ca. 600 px (avsnitt 29). Kodevinduet, gul boks og variabelpanelet gjør den høy.
- **«Ferdig!» er ikke grønt.** Grønn er restkapasitet.
- **Tett flytnett i matching** (tema 6, runde 2–3). Etikettene ligger nær kanter og noder. Ingen etikett er skjult av en annen, og ingen linje går gjennom en etikett.
- **Gruppefargene** (blå, lilla, turkis og oransje) i utregningen er ikke rollefarger. De er beholdt for å koble linjer, tabell og utregning.
- **Prosa under tema 7** (Korrekthet og Forskjeller) bruker den mørke varianten av rollefargene på mørk side.
- **Visuell kontroll** er gjort på hovedelementene og stikkprøver, ikke på alle steg og alle eksamenskort. Liggende iPad og 375 px er målt, ikke fotografert.
- **Eksamens- og øvingsfigurer** er kontrollert automatisk for kutt og overlapp, men ikke visuelt.
- **Pensum.** Premisset om at bare kjøretiden må kjennes er ikke riktig. Læringsmål Z6 krever at utregningen forstås. Utregningen i tema 7 er derfor beholdt, men kortet: tre mellomsteg, og tabellen har antall ganger, kostnad per gang og total kostnad. Ulikheten er `V − 1 ≤ E`, som gir `V + E ≤ 2E + 1`. Konklusjonen `O(V + E) = O(E)` er uendret.

