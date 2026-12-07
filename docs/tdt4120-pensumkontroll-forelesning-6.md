# Pensumkontroll: forelesning 6 (Dynamisk programmering)

**Kilder, i prioritert rekkefølge**

- Pensumheftet 2026: forelesning 6 (side 8), læringsmål F1–F9 og Z1–Z10, appendiks E (0-1 ryggsekk).
- Lysark `forelesn06_kort.pdf` (270 sider). Innholdsfortegnelsen (side 4) er brukt til temainndelingen. Sider er sett som bilder: 27, 29, 31 (optimal delstruktur), 33, 35, 42, 60, 65, 72 (stavkapping), 146, 147, 163, 165, 185, 212, 219 (LCS), 222, 232, 260 (ryggsekk). Øvrige sider er lest som tekst.
- CLRS 4. utgave: kap. 14.1, 14.3–14.4 og appendiks E. CLRS 14.1 brukes for `s[j]` og PRINT-CUT-ROD-SOLUTION, som ikke står på lysarkene.
- Øving 6 med løsningsforslag `lf-06.pdf`.
- Tidligere eksamener 2016–2026 med løsningsforslag. Eksamensforelesningen (student) er ikke brukt som fasit.

**Temainndeling (lysark, side 4)**

| Tema | Innhold |
|---|---|
| 1 Mer om dekomponering | Avhengighetskjeder og sykler, optimal delstruktur, lengste enkle vei |
| 2 Stavkapping | Problemet, delinstansgraf, rekursjon og memoisering, bottom-up, utskrift av bitene |
| 3 Dyn. prog.: hva er det? | Trappen som intuisjon, overlapp, memoisering og bottom-up generelt, designmetoden, gjenkjenning |
| 4 LCS | Lengre eksempel fotfeste og tresteg, rekurrensen, tabellen, utskrift. Mindre eksempel ABC og ACB |
| 5 0-1 ryggsekk | Problemet, valget for én gjenstand, tabellen K, utvelging, kjøretid og bit |
| 6 Øving 6 | Oppgavene 2–19 fra øving 6 |
| 7 Eksamensrepetisjon | F1–F9 og Z-mål som tabeller, begreper, algoritmer med kjøretid og utskrift, og feil |

**Pensumstatus**

| Mål | Dekning | Hvor |
|---|---|---|
| F1 ! Delinstansgraf | Dekket | Tema 2 (stav), tema 3 (trappen) |
| F2 ! Designmetoden | Dekket | Tema 3 (designmetoden), tema 7 |
| F3 ! Memoisering (top-down) | Dekket | Tema 2 og 3 |
| F4 Iterasjon (bottom-up) | Dekket | Tema 2 og 3 |
| F5 Rekonstruksjon | Dekket | Tema 2 (s[j]), tema 4 (LCS-utskrift), tema 5 (utvelging) |
| F6 Optimal delstruktur | Dekket | Tema 1 |
| F7 Overlappende delinstanser | Dekket | Tema 2 og 3 |
| F8 Stavkapping og LCS | Dekket | Tema 2 og 4 |
| F9 Binært ryggsekkproblem (app. E) | Dekket | Tema 5 (tabell og kjøretid) |
| Z1–Z10 | Dekket | Algoritmeintroduksjonen på hvert tema |
| Z4 ! Korrekthetsbevis | Delvis | Korrektheten er tekst i tema 2, 3 og 5. Ingen egen figur |

**Eksamenskort (`eksamen/lec6-eksamenskort.tsx`)**

Kortene er kontrollert mot løsningsforslagene.

- Tema 1: `e22d-3`.
- Tema 2: `e26a-10`.
- Tema 3: `e17a-4`, `e17d-1b`, `e21a-4`, `e23a-15`, `e23a-16`, `e23a-19`, `e25a-12`, `e25d-19`, `e26a-18`.
- Tema 4: `e25d-5`, `e24d-20`.
- Tema 5: `e18d-8`, `e22d-19`, `e23d-9`.
- Tema 6: øvingskortene `o6-2` til `o6-19` (15 kort).

Kortet `e24a-9` (2024 aug. 9) hører til forelesning 13. Det vises ikke i forelesning 6.

**Øvingsoppgaver.** Øving 6, oppgavene 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 17, 18 og 19, er kontrollert mot `lf-06.pdf`. Ikke med: oppgave 1, 7, 15, 16, 23 (kodeinnlevering), 20–22 og 24.

**Læringsmål og koblinger.** `laeringsmal.ts` har temanumrene for F-målene. Oversikten (`LEC_MAP`) og eksamensbanken bruker de samme temanumrene.

**Avvik ved godkjenning**

- Stavkapping bruker n = 4 med priser 1, 5, 8, 9. Lysarkets tabell går til 9 (CLRS). Tallene er et utvalg.
- Ryggsekkeksemplet (vekter 2, 3, 4, verdier 3, 4, 5, W = 5) er ikke fra lysarkene. Lysarkene bruker symboler.
- Trappen i tema 3 er ikke fra lysarkene. Den er beholdt som intuisjon for overlapp og memoisering.
- Z4 (korrekthetsbevis) er tekst, uten egen figur.
- Øvrige lysark (blant annet 25–26, 28, 30 og de øvrige sidene av LCS) er ikke sett som bilder. De er lest som tekst.
- «Tre mønstre» (segmentering, ring, splitting) fantes i en tidligere versjon av tema 3, men ble fjernet i a352b38. Det er ikke med i gjeldende innhold, så det trenger ingen pensumkontroll nå.
- `src/data/curriculum/lessons/tdt4120/06.ts` og `figures06.tsx` er ikke synkronisert. Filene lastes bare av de gamle tema-sidene under `/tema`, som sendes til forelesningene for tdt4120. Filene er ikke slettet.
- Støttelitteraturen til forelesning 2a og 2b inngår ikke i denne kontrollen.

**Gjenstående visuelle kontroller**

- Ikke alle steg er sett i nettleseren. Stavkapping steg 3 og 6, ryggsekk steg 4 og 5, og LCS steg 3 og 4 er sett i lys modus. Ryggsekkfigurene (problem, ta med eller ikke, HENT-UT) er sett i lys og mørk modus etter omtegningen.
- Mørk modus er ikke sjekket for alle steg. Høyder og overlapp er ikke målt med skript på Mac 1440 × 900 og iPad 1180 × 820 etter siste layoutendring.
- Optimal delstruktur, overlappende delproblemer og gjenbruk av løsninger har figurer, men er ikke gjennomgått visuelt i siste runde.
- En `400`-feil ble sett tidligere ved lasting av temasiden. Den er ikke reprodusert i senere kontroll: Supabase-kallene på forsiden, oversikten og forelesningssiden svarte 200. Fremdriftslogikken for temaene brukes bare på forsiden for forelesningene, så temasidene skriver ikke fremdrift. Årsaken er ikke identifisert.

**Kontroll (siste kjøring)**

- `npm run build` (inkl. `tsc -b`) og `npm test` (152 av 152) er grønne etter siste endring.
- Lint for `forelesning-06` er rent. Hele repoet har 10 feil og 4 advarsler i filer utenfor forelesning 6 (`ContentAccess`, `SubjectBackContext`, `SubjectNavigation`, samt eldre advarsler i forelesning 1 og 3). Disse er ikke rettet.
- Lenker: Pensumoppsummeringen («Undervist i tema N») gir gyldige temaer. Eksamensbanken viser kortene under riktig tema (6-1 til 6-7). Algoritmebanken lenker til forelesning 6.
