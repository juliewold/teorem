# Pensumkontroll: forelesning 8 (Traversering av grafer)

> **Oppdatert 2026-11-29 (forelesning 10):** `e20a-4` er flyttet fra `eksamen/lec8-14-eksamenskort.tsx` til `eksamen/lec10-kort.tsx`, under tema 6 (Sammenligning). Se `docs/tdt4120-pensumkontroll-forelesning-10.md`.

**Status: godkjent av Julie 2026-11-29, med de gjenstående avvikene under.** Lokalt committet i små commits. Ikke pushet, merget eller publisert.
Arbeidsprosessen som ble brukt, er beskrevet i `docs/tdt4120-pedagogisk-standard.md` under «Arbeidsprosess fra forelesning 9».

## Kilder

- **Pensumheftet 2026**, forelesning 8: læringsmål H1–H9, Z1–Z10 (side v), appendiks F og G. Lest som tekst.
- **CLRS 4. utgave, kap. 20**: 20.2–20.5 lest i utdrag (BFS, DFS, topologisk sortering, SCC). Øvingene og bevisene i detalj er ikke lest.
- **Lysark `forelesn08_kort.pdf`**: tekst lest med PDFKit. 18 sider er sett som bilder. Ikke alle animasjonsmellomsteg er sett.
- **Øving 8** med løsningsforslag `lf-08.pdf`.
- **Eksamener 2016–2026** med løsningsforslag: søkt etter traverseringsoppgaver, og kontrollert mot løsningsforslagene.
- **Eksamensforelesningen (student)**: sidene 296–328 er sett. Grafdelen bruker den felles grafen A–E.
- **Nettsider** åpnet: VisuAlgo (`graphds`, og DFS-steg i `dfsbfs`), USFCA/Galles DFS, Kateter «Traversering av grafer». OpenDSA og AlgoMonster er ikke åpnet.

## Pensumstatus

| Mål | Innhold (original ordlyd) | Hvor | Kort |
|---|---|---|---|
| H1 | Forstå hvordan grafer kan implementeres | Tema 1 | e24a-10 |
| H2 | Forstå BFS, også for å finne korteste vei uten vekter (Inkl. Print-Path) | Tema 3 | e17d-1a, e24a-7, e26a-1, o8-5, o8-12, o8-15 |
| H3 | Forstå DFS, parentesteoremet og hvit-sti-teoremet | Tema 4 | e24d-6, e16d-2, o8-14, o8-16 |
| H4 | Forstå hvordan DFS klassifiserer kanter | Tema 5 | e18d-10, o8-23, o8-24 |
| H5 | Forstå Topological-Sort | Tema 6 | e19n-4, e21d-2, e26a-17, o8-4, o8-13 |
| H6 | Forstå Strongly-Connected-Components | Tema 7 | e25d-10, o8-17, o8-18, o8-19, o8-20 |
| H7 | Forstå hvordan DFS kan implementeres med en stakk | Tema 4 | e16d-2 |
| H8 | Forstå hva traverseringstrær (som bredde-først- og dybde-først-trær) er | Tema 2, 3, 4 | e25d-6 |
| ! H9 | Forstå traversering med vilkårlig prioritetskø | Tema 2 | e18a-6, e22a-5 |
| Z1–Z10 | Gjelder alle algoritmer | Alle simuleringer | Input, output og pseudokode i hver simulering |

## Kort som er flyttet ut av forelesning 8

- **`e25d-20`** (grafhomomorfi til K3,3, des. 2025 oppg. 20): tester polynomisk/NP-status, ikke traversering. Kortet ligger i `eksamen/lec8-14-eksamenskort.tsx` med `lecture: 13` og merknaden «Vurderes på nytt i forelesning 13 eller 14». **Skal vurderes i forelesning 13 eller 14. Forelesning 13 og 14 er ikke endret.**
- **`e20a-4`** (august 2020 oppg. 4, Lurvik og BFS på vektede grafer): tester korteste vei med vekter og eksponentiell kjøretid ved å dele kanter. Kortet ligger med `lecture: 10`. **Skal kobles til forelesning 10 (korteste vei med vekter). Forelesning 10 er ikke endret.**

## Gjenstående avvik (dokumentert, godkjent)

- **Øving 8 oppgave 2 og 3** har ikke kort. Oppgave 3 har en motsigelse: figuren har 8 kanter, og det avkryssede alternativet i løsningsforslaget har 7. Ingen av alternativene i INGInious passer med figuren. Feilen ligger i den offisielle oppgaven eller fasiten.
- **Øving 8 oppgave 1, 6, 9, 21, 22, 25, 26 og 27** har ikke kort: refleksjon, kodeoppgaver, anvendelser og diskusjoner. Det er dekket av tema 2, 3, 6 og 8, og det gir ikke ekstra eksamensrelevant læring.
- **Algoritmebanken**: de andre oppføringene er ikke gjennomgått, siden de ikke er en del av forelesning 8. Forhåndsvisningen i kortene viser bare de første ni linjene. Det er en fast layout.
- **VisuAlgo** for BFS, topologisk sortering og SCC er ikke gått gjennom steg for steg. OpenDSA og AlgoMonster er ikke åpnet.
- **CLRS kap. 20**: øvingene og bevisene er ikke lest i detalj.
- **Lysark**: de fleste av de 226 ikke-rendrede sidene er animasjonsmellomsteg.
- **Mellomsteg**: ikke alle steg i alle simuleringer er gått gjennom. Stikkprøver er gjort i BFS, DFS, H9, topologisk sortering og SCC.
- **Mørk og lys modus på Mac og iPad**: sjekket for hovedsidene, ikke for alle temaer.
- **Oversikten**: temanavnene i tema-kolonnen brytes over flere linjer. Tabellen er delt med forelesning 7, og er ikke endret.
- **Fargeavvik**: variablene i kodevinduet er lysere varianter av samme tokens som i grafen. Dette er akseptert, for å få kontrast i det mørke kodevinduet.

## Kort for forelesning 8 (31 totalt)

Eksamen (14): e16d-2, e17d-1a, e18a-6, e18d-10, e19n-4, e21d-2, e22a-5, e24a-7, e24a-10, e24d-6, e25d-6, e25d-10, e26a-1, e26a-17.
Øving 8 (17): o8-4, o8-5, o8-7, o8-8, o8-10, o8-11, o8-12, o8-13, o8-14, o8-15, o8-16, o8-17, o8-18, o8-19, o8-20, o8-23, o8-24.

Alle kortene er referert fra et tema i `lec8.tsx`. Kildene er kontrollert ved opprettelse. Figurer er gjenskapt fra originalene med samme noder og kanter.
