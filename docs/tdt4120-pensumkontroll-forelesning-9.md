# Pensumkontroll: forelesning 9 (Minimale spenntrær)

**Status: godkjent av Julie 2026-12-02, med de dokumenterte avvikene under.**
Arbeidsprosessen står i `docs/tdt4120-pedagogisk-standard.md`.

## Kilder

- **Pensumheftet 2026**, forelesning 9: læringsmål I1–I6 og Z1–Z10 (side v). Pensumheftet markerer **I3** med «!», ikke I4.
- **Lysark `forelesn09_kort.pdf`**: lest som tekst (162 sider). Skogen, Connected-Components, Generic-MST, Kruskal og Prim er sett som tekst.
- **CLRS 4. utgave**, kap. 21.1–21.2 og 19.1, 19.3: definisjoner, Theorem 21.1, Corollary 21.2, kjøretider og union etter rang
  med stikomprimering. Lest i teksten.
- **Eksamensforelesningen (student)**: ingen tekstlag. Lysbilde 349–370 (MST-delen) er sett som bilder. Feil: lysbilde 360 sier
  «Alle kanter: 9», men figuren har fem kanter. Ikke brukt som fasit.
- **Øving 9** (`lf-09.pdf` og INGInious-oppgaven): flervalgsoppgavene er lest, og figurene i oppgave 7, 16 og 18 er gjenskapt.
- **Eksamener 2016–2026** med løsningsforslag: MST-, Kruskal-, Prim- og Find-Set-oppgavene er søkt opp. Datoene er hentet fra sidefoten.
- **Nettsider**:
  - **VisuAlgo** (`/en/mst`): fungerer. Bare de første slidene er sett.
  - **Galles Prim**: fungerer. Tabellen Vertex / Known / Cost / Path tilsvarer key og π. Stegene er ikke gjennomgått.
  - **Galles Kruskal**: ikke åpnet.
  - **Kateter**: fungerer. Videoene er ikke gjennomgått, og Kateter er ikke brukt som kilde.
  - **OpenDSA**: feilmelding. Ikke brukt.

## Temarekkefølge

1. **Spenntre og minimalt spenntre.** Problemet og definisjonene. Total vekt og avstand skilles i en tabell.
2. **Snitt, lette kanter og trygge kanter.** Generic-MST med fire snitt.
3. **Disjunkte mengder.** Skog med Make-Set, Link, rang, Find-Set med stikomprimering og Same-Component.
4. **Kruskal.** Simulering på grafen A–E, med skogen under grafen.
5. **Prim.** Simulering fra A med key, π, Q og en tabell over key og π.
6. **Kruskal og Prim sammenlignet.** To figurer på samme graf, med valgrekkefølge og vekt.
7. **Øving 9.** Elleve kort.
8. **Eksamensrepetisjon.**

Felles eksempel: grafen A–E (5 noder, 7 kanter, vekter 2–8). Kruskal og Prim gir samme minimale spenntre, med total vekt 16.

## Pensumstatus

| Mål | Innhold (original ordlyd) | Hvor | Kort |
|---|---|---|---|
| I1 | Forstå skog-implementasjonen av disjunkte mengder (Connected-Components, Same-Component, Make-Set, Union, Link, Find-Set) | Tema 3 | e25d-7, e23d-5, o9-2 |
| I2 | Vite hva spenntrær og minimale spenntrær er | Tema 1, 2 | e19n-5, o9-3, o9-4 |
| ! I3 | Forstå Generic-MST | Tema 2 | e24d-12, e21d-3, o9-8 |
| I4 | Forstå når og hvorfor lette kanter er trygge kanter | Tema 2 | e24d-12, e19n-5, o9-5, o9-6 |
| I5 | Forstå MST-Kruskal | Tema 4, 6 | e16d-14, e19a-6, e24d-5, e24a-2, e23d-10, o9-7, o9-12 |
| I6 | Forstå MST-Prim, inkl. kjøretid med Fibonacci-haug | Tema 5, 6 | e26a-16, e17a-6, e22a-4, o9-11 |
| Z1–Z10 | Gjelder alle algoritmer | Alle simuleringer | Input, output og pseudokode i hver simulering |

Alle målene står med «Forstå». Kjøretider og korrekthet står i sammenleggbare bokser. Fibonacci-hauger er ikke utledet.

## Eksamens- og øvingskort

Kortfilen er `src/data/tdt4120-forelesninger/eksamen/lec9-kort.tsx`, registrert i `registry.ts`.

- **Flyttet fra forelesning 7:** `e24d-12` (tema 2, med figur 2 fra oppgaven), `e24a-2` og `e23d-10` (tema 6).
- **Flyttet fra `ekstra-eksamenskort.tsx`:** `e25d-7` (tema 3) og `e26a-16` (tema 5).
- **Nye eksamenskort:** `e23d-5`, `e16d-14` (med figur), `e19a-6`, `e24d-5`, `e17a-6` (med figur), `e22a-4`, `e19n-5`, `e21d-3`.
- **Øvingskort** (tema 7): `o9-2`, `o9-3`, `o9-4`, `o9-5`, `o9-6`, `o9-7` (med figur), `o9-8`, `o9-11`, `o9-12`, `o9-16` (med figur), `o9-18` (med figur).
- **Datoer** (fra sidefoten): 2016 des. 17; 2017 aug. 9; 2019 aug. 7; 2019 nov. 28; 2021 des. 14; 2022 aug. 9; 2023 des. 12; 2024 des. 9; 2024 aug. 5.

## Kontroller

- **Visuell kontroll i nettleseren** på Mac-bredde (1440 px), i lys og mørk modus: Disjunkte mengder (14 steg), Connected-Components (22 steg),
  Generic-MST (18 steg), Kruskal (14 steg) og Prim (29 steg), og de statiske figurene på temasidene 1, 3 og 6.
- **Automatisk kontroll** for alle steg, i begge moduser: overskrift og «Ferdig!», markup-rester, tall og bokstaver uten rolle i gul boks,
  kontrast mot faktisk bakgrunn, tekst utenfor figuren, tekst mot tekst og kant mot node eller tekst. Ingen funn etter rettingene,
  bortsett fra ordet «i».
- **Build, typecheck, lint og tester:** passerer. 118 tester.

## Avvik som er dokumentert

- **VisuAlgo og Galles** er ikke gjennomgått steg for steg. Galles Kruskal er ikke åpnet. OpenDSA kunne ikke åpnes.
- **Kateter-videoene** er ikke gjennomgått.
- **CLRS** øvinger og bevis i kap. 19 og 21 er ikke lest.
- **Eksamensforelesningen** er sett som bilder for MST-delen. Ikke alle lysbilder er lest.
- **Liggende iPad (1180 px) og 375 px** er ikke kontrollert visuelt.
- **Eksamenskort og øvingsfigurer i tema 7** bruker samme figurkomponent, men er ikke kontrollert etter endringen.
- **Kode- og tekstoppgaver i øving 9** (9, 10, 13, 14, 15, 19, 20) er ikke med som kort. Oppgave 11 har en kodevariant som bare finnes som bilde.
- **Lysark**: ikke alle animasjonsmellomsteg er sett.

## Erfaringer for kommende forelesninger

- **Sjekk hver temaside når den er ferdig**, ikke bare på slutten. Mange feil lå i steg midt i simuleringen.
- **Nodenavn er ikke variabler.** Nodene A–E vises som nøytrale brikker. Kantsettet A skrives som `[[A:A]]` i gul boks.
- **Trær og disjunkte mengder tegnes med roten øverst** og barna under foreldrene (visuell standard, avsnitt 36).
- **Etiketter** (vekter, rang, key) er brikker i rollens farge, og plasseres så de ikke krysser kanter eller noder.
- **Total vekt og avstand** skilles i en tabell, og figurtekstene bruker ordene «total vekt» og «avstand» konsekvent.
