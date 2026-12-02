# Pensumkontroll: forelesning 10 (Korteste vei fra én til alle)

**Status: godkjent av Julie 2026-11-30 med de dokumenterte avvikene nederst.**

**Visuell kvalitetssikring 2026-12-02:** gul boks bruker markup og rollefarger, sluttstegene viser endelige avstander, og vekter er oliven (`w`). Se `docs/visuell-standard-simulering.md`, avsnitt 37, for kontroller og gjenstående avvik.
Pushet i branchen `fix/tdt4120-lecture-10-colour-consistency` som PR. Ikke merget.

Standarden for arbeidet står i `docs/tdt4120-pedagogisk-standard.md`. Den visuelle standarden står i `docs/visuell-standard-simulering.md`.

## Kilder

- **Pensumheftet 2026**, forelesning 10 (side 12): læringsmål J1–J11 og Z1–Z10 (side v). Ukens snubletråd: korteste enkel vei finnes alltid, men kan ikke finnes i polynomisk tid med negative sykler (med mindre P = NP). J6 og J10 er prioritert (!).
- **Lysark `forelesn10_kort.pdf`** (150 sider):
  - Gjennomgått som bilder: sidene 3–25 (bensinstasjonene og SSSP-varianter), 28 og 30 (stier og negative sykler), 94 (DAG-SP-eksempel), 142 (Dijkstra med negativ kant) og eksamensforelesningen, sider 360–410.
  - Sidene 26–88 og 96–141 er lest som tekst og animasjonssteg for samme graf, ikke som bilder én for én.
  - Pseudokodene for RELAX, Bellman-Ford, DAG-SP og Dijkstra er hentet fra lysarkene, linje for linje.
- **CLRS 4. utgave**: figur 22.4 (Bellman-Ford) og 22.6 (Dijkstra) er rendret og sett. CLRS 22.1–22.5 er lest som tekst.
- **Øving 10** med løsningsforslag (`lf-10.pdf`) og INGInious-oppgaven. Alle flervalgsoppgaver er lest mot løsningsforslaget. Refleksjonsoppgave 1 er ikke med. Oppgave 14 og 15 er kodeoppgaver, og er ikke med som kort.
- **Tidligere eksamener 2016–2026** med løsningsforslag. Alle korte-vei-oppgaver er søkt opp, og kortene er kontrollert mot løsningsforslaget.
- **Eksterne visualiseringer**: VisuAlgo (`/en/sssp`) og Galles' Dijkstra er åpnet. Stegene er ikke gjennomgått. OpenDSA og Kateter er ikke åpnet.

## Pensumdekning

| Mål | Innhold (original ordlyd) | Tema |
|---|---|---|
| J1 | Forstå ulike varianter av korteste-vei-problemet | 1 |
| J2 | Forstå strukturen til korteste-vei-problemet | 1 |
| J3 | Forstå at korteste enkel vei kan eksistere selv om en negativ sykel hindrer korteste vei | 1 |
| J4 | Forstå reduksjoner mellom korteste og lengste enkel vei | 1 (fordyp) |
| J5 | Forstå hvordan man kan representere et korteste-vei-tre | 1, 6 |
| **J6** ! | Forstå kant-oppdatering (edge relaxation) og Relax | 2 |
| J7 | Forstå egenskapene ved korteste veier og oppdatering | 2 (fordyp, 6 egenskaper) |
| J8 | Forstå Bellman-Ford | 3 |
| J9 | Forstå Dag-Shortest-Paths | 4 |
| **J10** ! | Forstå koblingen mellom DAG-SP og dynamisk programmering | 4 |
| J11 | Forstå Dijkstra, inkl. kjøretid med Fibonacci-haug | 5, 6 |
| Z1–Z10 | Gjelder alle algoritmer | Alle. Input, output og pseudokode står i hver simulering og i algoritmeintroduksjonen. Z4 (korrekthet) står i fordypningene |

## Grafene

- **Graf A** (Bellman-Ford og Dijkstra med negative kanter): identisk med CLRS figur 22.4. Negative kanter t → z (−4) og x → t (−2). Ingen negativ sykel. Avstandene er t = 2, x = 4, y = 7, z = −2.
- **Graf DAG** (DAG-SP, lysark 170): seks noder, nummerert i topologisk rekkefølge a, s, b, c, d, e. Negative kanter c → d (−1) og d → e (−2). a kan ikke nås fra s, så a.d = ∞. Avstandene er b = 2, c = 6, d = 5, e = 3.
- **Graf C** (Dijkstra): identisk med CLRS figur 22.6. Ikke-negative vekter. Avstandene er t = 8, x = 9, y = 5, z = 7.
- **Graf B** (Bellman-Ford med negativ sykel): s → a (2), a → b (3), b → a (−4). Sykelen har vekt −1, og er nåbar fra s.
- **Graf R** (RELAX): ny, liten graf med fem kanter. Relaksasjonen av s → b gjøres to ganger, og a → c gir ingen endring.
- **Graf FAIL** (Dijkstra med negativ kant, lysark 142): fire noder. Dijkstra gir c.d = 3, men riktig verdi er 2.

## Simuleringer og figurer

Alle steg genereres av algoritmene i `forelesning-10/lec10-algoritmer.ts`, slik at tidslinjen er rekkefølgen i algoritmen. Algoritmene er testet i Node mot beregninger for hånd.

| Tema | Simulering | Steg | Merknad |
|---|---|---|---|
| 2 RELAX | `SimRelax` (graf R) | 7 | Gammel og ny verdi med fargede tall. Ett eksempel der ingenting endres |
| 3 Bellman-Ford | `SimBellmanFord` (graf A) | 52 | Fire runder med ti kanter, og kontrollrunden. «Neste runde» og «Forrige runde» hopper til starten av runden |
| 3 Bellman-Ford | `SimBFNeg` (graf B) | 10 | Returnerer FALSE |
| 4 DAG-SP | `SimDag` (graf DAG) | 19 | Topologisk rekkefølge vises under figuren |
| 5 Dijkstra | `SimDijkstra` (graf C) | 19 | Q og S vises under figuren |
| 5 Dijkstra | `SimDijkFail` (graf FAIL) | 12 | Banneret: c.d = 3, men riktig verdi er 2 |
| Algoritmebanken | `SimPathRebuild` (PRINT-PATH) | 8 | Pseudokode fra CLRS 22.2, merket (CLRS). Se avvik |

Statiske figurer: raskeste vei, negative kanter, negativ sykel (nåbar og ikke nåbar), topologisk rekkefølge, DP-koblingen, Bellman-Ford-runder, korteste-vei-tre (graf C), Prim mot Dijkstra (key og d), minimalt spenntre mot korteste-vei-tre, og BFS mot Dijkstra.

Beslutningstreet i tema 6 er HTML med CSS-variabler, og fungerer i lys og mørk modus.

## Eksamens- og øvingskort

Kortfilen er `src/data/tdt4120-forelesninger/eksamen/lec10-kort.tsx`, registrert i `registry.ts`.

**Flyttet hit fra andre filer** (fjernet fra kildefilen, ellers uendret):

| Kort | Fra | Tema | Oppgave |
|---|---|---|---|
| `e22d-10` | `ekstra-eksamenskort.tsx` | 3 Bellman-Ford | 2022 des. 10. Fasit: Θ(E) |
| `e25d-11` | `lec7-kort.tsx` (forelesning 7) | 5 Dijkstra | 2025 des. 11 |
| `e20a-4` | `lec8-14-eksamenskort.tsx` (forelesning 8) | 6 Sammenligning | 2020 aug. 4. Eksponentiell kjøretid i størrelsen på vektene |

**Nye eksamenskort** (fasit kontrollert mot løsningsforslaget):

| Kort | Oppgave | Tema |
|---|---|---|
| `e16d-5` | 2016 des. 5: v.d når v.π = NIL | 1 |
| `e17d-1e` | 2017 des. 1e: hva grafen har når Bellman-Ford feiler | 3 |
| `e17d-1f` | 2017 des. 1f: hva v.π representerer i Prim og Dijkstra | 6 |
| `e19n-1` | 2019 nov. 1: Dijkstra og negative kanter | 5 |
| `e19n-6` | 2019 nov. 6: algoritmer for én til alle i vektede grafer | 6 |
| `e22d-1` | 2022 des. 1: kjøretid for Dijkstra med binærhaug, O(E lg V) | 5 |
| `e23a-4` | 2023 aug. 4: hvilken node Dijkstra velger | 5 |
| `e21a-2` | 2021 aug. 2: krav til Dijkstra, Bellman-Ford og DAG-SP | 6 |
| `e17a-7` | 2017 aug. 7, figur 3: Dijkstra med negative kanter. Har figur | 5 |
| `e25d-16` | 2025 des. 16, figur 1: første iterasjon av Bellman-Ford. Har figur | 3 |
| `e26a-8` | 2026 aug. 8, figur 1: verdiene til c.d under Dijkstra. Har figur | 5 |

Figurene i de tre siste kortene er gjenskapt med samme noder, kanter og vekter (`lec10-oppgavefigurer.tsx`). Svaralternativene er laget for kortene, og løsningsforslaget står i merknaden.

**Øvingskort** (tema 7, `o10-2` til `o10-13`): 12 kort. Oppgave 1 (refleksjon) er ikke med. Oppgave 10 er med som konseptuelt spørsmål om kritisk sti i en DAG. Oppgave 11 bruker løsningsforslagets endelige svar, og kommentaren der er motstridende. Det er skrevet ut i kortets merknad.

**Ikke lagt inn:** 2022 aug. 5 (likheter mellom BFS, Prim og Dijkstra). Eksisterende kort `e22a-5` (forelesning 8) er nær, og er ikke flyttet. 2024 des. 190 og 2024 aug. 13 (Bellman-Ford-modifikasjoner) er ikke vurdert i detalj.

## Kontroller som er gjort

- **Overlapp og kutting i simuleringene** (automatisk, i nettleseren): alle steg i alle simuleringene er kontrollert for tekst mot tekst, kant mot tekst, og node mot tekst. Ingen funn i RELAX (7 steg), Bellman-Ford graf A (52), Bellman-Ford graf B (10), DAG-SP (19), Dijkstra graf C (19) og Dijkstra graf FAIL (12). Kontrollen sjekker ikke variabelpanelet eller kodevinduet.
- **Overlapp i statiske figurer** (automatisk): SVG-ene på temaene 1, 4 og 6 og RELAX-siden. Ingen funn.
- **Visuell kontroll i nettleseren 2026-12-02** (lys og mørk modus, 1180 × 820):
  - Bellman-Ford (tema 3): steg 17 (mørk modus) og sluttsteget (lys og mørk). Gul boks, variabelpanel og figur har samme farger for u, v, d og w.
  - RELAX (tema 2): steg 4 (mørk og lys modus).
  - Dijkstra (tema 5): steg 7 (lys modus).
  - DAG-SP (tema 4): steg 10 og sluttsteg (lys og mørk modus). Etikettene `d=6` og `π=d` er flyttet.
- **Kontrast** (målt): alle variabelfarger i lys modus er minst 4,5:1 mot hvit (lavest er Q, 4,6:1). Mørke varianter er minst 5,7:1 mot mørk bakgrunn `#0f172a`. Matematikk (KaTeX) er unntatt, se avvik.
- **Faglig kontroll per steg**: pseudokodelinjen, d, π, variabelpanelet og den gule boksen kommer fra samme tilstand. Stikkprøver i nettleseren: Bellman-Ford runde 2 (x = 4, z = 2) og Dijkstra graf FAIL (c = 3, riktig 2).
- **Build, lint og tester:** `npm run lint` gir 0 feil og 4 advarsler, alle i forelesning 1 og 3 og kjente. `npm test` gir 100 av 100. `npm run build` passerer.

## Endringer

- `forelesning-10/`: `lec10.tsx` (åtte temaer), `lec10-algoritmer.ts` (algoritmene), `lec10-graf.tsx` (grafen og etikettene), `lec10-felles.tsx` (felles ramme), `lec10-farger.tsx` (farger), `lec10-relax-sim.tsx`, `lec10-sim.tsx` og `lec10-figurer.tsx`, `lec10-oppgavefigurer.tsx` (eksamensfigurer).
- `eksamen/lec10-kort.tsx`: nye kort og øvingskort.
- `eksamen/lec7-kort.tsx`, `eksamen/ekstra-eksamenskort.tsx`, `eksamen/lec8-14-eksamenskort.tsx`: fjernet det som er flyttet til forelesning 10.
- `registry.ts`: registrerer de nye kortene.
- `oversikt.tsx`: forelesning 10 er gått over til målformatet med original ordlyd og lenker.

## Avvik godkjent av Julie

Disse er ikke rettet. De er dokumentert, og de står for seg selv i denne forelesningen.

1. **Lysarkene er ikke sett som bilder for alle sider.** Se Kilder. Sidene 26–88 og 96–141 er lest som tekst.
2. **PRINT-PATH er ikke i lysarkene for forelesning 10.** Pseudokoden er fra CLRS 22.2 og er merket «(CLRS)». Den er bare i simuleringen i Algoritmebanken.
3. **Lysarkene bruker `fi` for π.** Her skrives π.
4. **Bellman-Ford-grafen er CLRS 22.4 (fem noder), ikke lysark 113/215 (seks noder).** Pseudokoden er den samme. Grafen er valgt fordi den er verifisert mot CLRS, og den viser negative kanter og en sti med fire kanter.
5. **Kjøretiden for Bellman-Ford er Θ(VE)** der alle nodene kan nås. CLRS skriver O(VE).
6. **Fibonacci-hauger er nevnt, ikke utledet.** Det forventes ikke at dere kan dem (J11).
7. **Kateter og OpenDSA er ikke sett.** VisuAlgo og Galles er bare åpnet, ikke gjennomgått steg for steg.
8. **Ikke vurderte oppgaver:** 2022 aug. 5, 2024 des. 190 og 2024 aug. 13.
9. **Figurene til eksamenskortene er gjenskapt**, ikke kopiert fra eksamenssettet. De er ikke sammenlignet visuelt med originalen.
10. **Algoritmebanken:** de fem oppføringene er åpnet, og stegtallene er kontrollert (RELAX 7, Bellman-Ford 52, DAG-SP 19, Dijkstra 19, PRINT-PATH 8). Den visuelle gjennomgangen av hver oppføring etter siste fargeendring er ikke gjort.
11. **Ikke alle åtte temasider er gått gjennom steg for steg i begge moduser etter siste fargeendring.** Sluttkontrollen var avgrenset til Dijkstra, RELAX, og liggende iPad.
12. **Konsollen er ikke lest for alle temaer etter siste endring.**
13. **Kontrast for matematikk (KaTeX).** Fordi KaTeX ikke kan bruke CSS-variabler, er det brukt mellomtoner. Mot hvit bakgrunn er de: d 2,8:1, w 2,3:1, u 3,7:1, Q 3,5:1 og v 4,2:1. Det er under kravet på 4,5:1.
14. **Brun S og oransje d ligner i lys modus.** Brun `#78350f` og oransje `#c2410c` er nær hverandre. De skilles av form (brikker mot tall) og merking. I mørk modus er forskjellen større.

## Erfaringer

Erfaringene om fargematching, distinkte variabelfarger, kontrast, synkronisering og visuell kontroll er skrevet i `docs/tdt4120-pedagogisk-standard.md`, under «Erfaringer fra forelesning 10». De tekniske reglene står i `docs/visuell-standard-simulering.md`, avsnitt 15–17.
