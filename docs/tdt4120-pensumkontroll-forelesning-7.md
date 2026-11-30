# Pensumkontroll: forelesning 7 (Grådige algoritmer)

> **Oppdatert 2026-11-29 (forelesning 10):** `e25d-11` er flyttet fra `eksamen/lec7-kort.tsx` til `eksamen/lec10-kort.tsx`, under tema 5 (Dijkstra). Se `docs/tdt4120-pensumkontroll-forelesning-10.md`.

Kontrollen er gjort 2026-11-29. Den følger `docs/tdt4120-pensumkontroll-forelesning-6.md` og `docs/tdt4120-pedagogisk-standard.md`.
**Status: godkjent av Julie 2026-11-29. Lokalt committet i små commits, ikke pushet, merget eller publisert.** Avsluttende oversikt over gjenstående avvik og kortflytting står nederst i dokumentet.

## Kilder, i prioritert rekkefølge

- **Pensumheftet 2026**, forelesning 7 (side 9): læringsmål G1–G4, pensum kap. 15 i CLRS 4. utgave (innledning og 15.1–15.3), snubletråden og Z1–Z10 (side v). Dette er innholdsstyrende.
- **Lysark `forelesn07_kort.pdf`** (49 sider, animerte): teksten er lest med PDFKit. Sidene 10, 88, 104 og 134 er sett som bilder (flere er rendret, men ikke sett). Lysarkene styrer rekkefølgen og pseudokoden for Greedy-Activity-Selector (lysark 138–145), Huffman (lysark 214–225), Decode-PFC (lysark 149–158) og korrekthet for Huffman (lysark 259–281). Lysark 62–75 (bytteargument og forsprang), 76–107 (aktivitetsutvelgelse) og 42–61 (drinkeksempel for fraksjonell ryggsekk) er lest som tekst.
- **CLRS 4. utgave**, kap. 15 (grådige algoritmer): **ikke lest eller sjekket mot boka i denne runden.** Pseudokoden og korrekthetsargumentene er kontrollert mot lysarkene og øving 7, som viser til CLRS 15.1–15.3. Fraksjonell ryggsekk står ikke i lysarkenes pseudokode, og har derfor ingen Mac-kodevindu.
- **Øving 7 med løsningsforslag** (`lf-07.pdf`) og INGInious-oppgavene: alle svar som er på kort, er kontrollert mot løsningsforslaget. Oppgave 8, 10, 11, 12 (bevis og Python-kode) og 16 (beslutningstrær, poengtavle) er ikke med, se under.
- **Tidligere eksamener** med løsningsforslag: søkt etter grådige oppgaver i alle sett 2016–2026. Funnene er kontrollert mot løsningsforslagene.
- **Eksamensforelesningen (student)**: bare brukt til prioritering. Den har ingen egen fasit.
- **Emnesiden** `https://algdat.idi.ntnu.no/`: brukt som kildelenke for eksamenssettene 2017 aug. og 2018 des., som ikke har Drive-lenke i arkivet.
- **Visualiseringer på nettet**: WebSearch etter VisuAlgo, Huffman-visualiseringer og AlgoMonster. Søkene ga lenker til Oakland-verktøyet «Huffman Tree Builder», OpenDSA, og flere aktivitetsutvelgelses-visualiseringer. **Ingen av sidene er åpnet eller gjennomgått.** Det som er brukt, er retningen: tidslinje med valgte og forkastede aktiviteter, og trenoder som bygges opp steg for steg. VisuAlgo og AlgoMonster er ikke åpnet.
- **Kateter**: ikke undersøkt i denne runden. Ingen videoer er sett.

## Pensumstatus

| Mål | Innhold (original ordlyd) | Status | Hvor i forelesning 7 |
|---|---|---|---|
| G1 ! | Forstå designmetoden grådighet | Dekket | Tema 1: designmetoden i tre steg, mynt-motseksempel |
| G2 ! | Forstå grådighetsegenskapen (the greedy-choice property) | Dekket | Tema 1 (begrep og snubletråd), tema 2 (bytteargument), tema 3 (bytte mot a1), tema 4 (Huffman-korrekthet) |
| G3 | Forstå eksemplene aktivitetsutvelgelse og det kontinuerlige ryggsekkproblemet | Dekket | Tema 2 (fraksjonell ryggsekk, simulering), tema 3 (aktivitetsutvelgelse, simulering og bytte-figur) |
| G4 | Forstå Huffman og Huffman-koder | Dekket | Tema 4: Decode-PFC, byggingen av treet, kodene og antall bit |
| Z1–Z10 | Gjelder alle algoritmer | Dekket | Pseudokode, input og output i hver simulering. Z4 (korrekthetsbevis, !) er dekket av bytte- og forsprangsargumentene i tema 1–4, og Huffman-korrekthet i Fordyp (tema 4) |

Stabil matching (Gale–Shapley) står i agendaen på lysark 4, men har ingen lysark med innhold, og er ikke i G1–G4. **Ikke med.**
Bytteargumentet i tema 2 og 3 er vist med tall og en figur, og det formelle beviset er i sammenleggbare bokser.

## Eksamens- og øvingskort

**Kontrollert mot løsningsforslag og funnet riktige** (ingen endring):

| Kort | Kilde | Status |
|---|---|---|
| `o7-2` | Øving 7, oppg. 2 | Stemmer: optimal delstruktur og grådighetsegenskapen |
| `o7-4` | Øving 7, oppg. 4 | Stemmer: fraksjonell ryggsekk og aktivitetsutvelgelse |
| `o7-5` | Øving 7, oppg. 5 | Stemmer: aktivitet 7 er nummer to |
| `o7-9` | Øving 7, oppg. 9 | Stemmer: nei, moteksempel med tre rom |
| `o7-13` | Øving 7, oppg. 13 | Stemmer: koden for C er 01 |
| `o7-14` | Øving 7, oppg. 14 | Stemmer: 2072 bit |
| `e23d-4` | Eksamen 2023 des. 4 | Stemmer: e har dybde 4, altså 4 siffer |
| `e26a-9` | Eksamen 2026 aug. 9 | Stemmer: 68 (32 + 36) |
| `e23d-11` | Eksamen 2023 des. 11 | Stemmer: reduksjon til aktivitetsutvelgelse |

**Lagt til i denne runden** (fasit kontrollert mot løsningsforslag):

| Kort | Kilde | Begrunnelse |
|---|---|---|
| `o7-3` | Øving 7, oppg. 3 | Grådighetsegenskapen. Det misvisende alternativet om «lokalt optimale valg» er merket som feil, med forklaring |
| `o7-6` | Øving 7, oppg. 6 | Maksimalt antall aktiviteter (3). Viser RECURSIVE-ACTIVITY-SELECTOR-kallene |
| `o7-7` | Øving 7, oppg. 7 | Aktivitetsutvelgelse med verdi: nei, med motseksempel fra fasiten |
| `o7-15` | Øving 7, oppg. 15 | Flervalg om Huffman. Tre riktige påstander, og den feilaktige høydepåstanden er forklart med et skjevt tre |
| `e17a-5` | Eksamen 2017 aug. 5 | Huffman-kodeordet for b: 100 |
| `e18d-2` | Eksamen 2018 des. 2 | Minste og største kodelengde: 1 og n − 1. Merknaden om n = 1 er tatt med |

Alle nye kort har svaralternativer laget av meg, merket `ownOptions`, slik som de eksisterende.

**Ikke lagt inn, med begrunnelse:**

- **Eksamen 2018 aug.** (grådighetsegenskapen gir ikke korrekthet alene): oppgavenummeret er ikke sikkert. Settet har ni 5 %-oppgaver som er listet opp uten tydelig nummerering i teksten. Kortet legges inn når nummeret er bekreftet.
- **Eksamen 2024 des. 8** (hvilke av trærne 1–5 i figur 1 er Huffman-trær): krever figuren. Figuren er for liten i en renderet side til å lese treformene sikkert. Kortet bør legges inn når figuren er lest i høyere oppløsning.
- **Eksamen 2020 nov. 1** (forklar Huffman med egne ord): fritekst-oppgave, og kortformatet har bare flervalg. Temaet er dekket av tema 4.
- **Øving 7, oppg. 8, 10, 11, 12 og 16**: bevis og Python-kode (8, 10, 11, 12) passer ikke i kortformatet. Oppgave 16 (beslutningstrær, poengtavle) er ikke i G1–G4.
- **Eksamen 2021 des. 3** (strategi i MST): hører til forelesning 9.

**Flyttes når forelesningene tas opp** (ligger fortsatt i `eksamen/lec7-kort.tsx`):

- `e24d-12`, `e24a-2`, `e23d-10`: hører til forelesning 9.
- `e25d-11`: hører til forelesning 10.
- `e26a-19`: antenner, merket «gjennomgås etter forelesning 14».

## Endringer i denne runden

- **Felles ramme** `forelesning-07/lec7-felles.tsx` (`Sim7`): samme oppbygging som forelesning 6 (`Sim6`). Figur til venstre, Mac-kodevindu med hele pseudokoden uten scrolling, variabelpanel og gul forklaringsboks til høyre.
- **Farger** `forelesning-07/lec7-farger.tsx` (`VCOL7`, `VCODE7`, `WIN7`): én farge per variabel, med `--v-*`. Tabellen i `docs/visuell-standard-simulering.md` er oppdatert.
- **`F7Player`** (`lec7-player.tsx`) er nå en innpakning rundt `Sim7`. Simuleringsdataene er uendret.
- **Figurer** `forelesning-07/lec7-figurer.tsx` (statiske): mynt-motseksempelet (tema 1), bytte-figuren for aktivitetsutvelgelse (tema 3) og motseksempelet «kortest først» (tema 5).
- **Aktivitetstidslinjen**: etikettene står nå inne i stolpene, og går ikke ut under dem.
- **Huffman-treet**: større noder og tekst.
- **Temaene** (`lec7.tsx`): omskrevet. Hver tema har «Må kunne» med hvorfor, figur eller simulering først, og korte setninger etter. Rec-Act-Sel vises i Mac-kodevindu i en sammenleggbar boks. Fraksjonell ryggsekk har ingen pseudokode, fordi lysarkene ikke har den. Tidligere eksempel med egne tall for 0-1 er flyttet til tema 5 som motseksempel.
- **Oversikten** (`oversikt.tsx`, forelesning 7): gått over til `goals`-formatet med original ordlyd, prioritet og lenker til temaene. Ingressen er én setning.

## Kontroll

**Automatisk:**
- `npm test`: 100 av 100 passerer.
- `npm run build`: fullført. Advarselen om chunk-størrelse fantes fra før.
- `eslint` på forelesning 7-filene, `eksamen/lec7-kort.tsx` og `oversikt.tsx`: ingen feil eller advarsler.
- Steg-for-steg-kontroll i nettleseren for simuleringene på tema 2, 3 og 4 (`forelesning-07`): tekst som overlapper, tekst utenfor figurens viewBox og vannrett overflow. **Ingen funn.** Kontrollen gjelder SVG-tekst og bredde. Aktivitetsstolpene er HTML, og der er overlapp sjekket visuelt.

**Visuelt i nettleseren** (den faktiske nettsiden krever innlogging, så en midlertidig forhåndsvisning med samme `ForelesningerApp` og `forelesninger.css` er brukt. Den er fjernet fra repoet):
- Mac-bredde 1440 × 900 (emulert, skalert ned i panelet): tema 1, 2, 3, 4 og 5 er sett på skjerm. Aktivitetssimuleringen og Huffman-treet er sett fra start til slutt. Tema 2 er sett bare til steg 3.
- Liggende iPad 1180 × 820: tema 3 er sett. Side om side, og ingen vannrett scrolling på siden (målt).
- Telefon 375 px: tema 4 er sett øverst. Ingen vannrett scrolling på siden (målt). Figuren nede i temaet er ikke sett på telefon.
- Mørk modus: tema 4 (Huffman) er sett med `data-theme="dark"`. Forhåndsvisningen har ingen egen temaknapp, så appens knapp er ikke brukt.
- Konsollen: forhåndsvisningen ga bare `createRoot`-advarsler fra hot reload. Etter ren innlasting er konsollen ikke lest på nytt, så den er **ikke kontrollert rent** etter siste endring.

**Ikke gjort:**
- Ikke alle steg er sett med øyet på skjerm. Automatisk kontroll er gjort for alle steg i simuleringene på tema 2, 3 og 4. Visuelt er stikkprøver og de viktigste stegene sett.
- CLRS 4. utgave kap. 15 er ikke sjekket mot boka (se kildene).
- Mac 1440 er emulert, ikke ekte. Den rette sjekken er på den faktiske nettsiden etter innlogging, som Julie gjør.
- Oversikten er ikke sett i mørk modus.
- Tema 6 og 7 er ikke sett visuelt i denne runden (kortene er tekst, og er kontrollert mot fasit).
- Kateter og VisuAlgo er ikke åpnet. AlgoMonster-videoen er ikke sett.

## Gjenstående, for Julie

- Visuell gjennomgang av alle steg på den faktiske nettsiden etter innlogging (Mac 1440, iPad, mørk modus).
- Sjekk av CLRS 4. utgave kap. 15 mot boka, og lesing av konsollen etter siste endring.
- Vurdere de tre kortene som mangler (2018 aug., 2024 des. 8, 2020 nov. 1), jf. over.
- Bekrefte at `e18d-2` er riktig tolket: fasiten gir full uttelling for 1 og n − 1, men n = 1 er et særtilfelle.
- `e24d-12`, `e24a-2`, `e23d-10`, `e25d-11` og `e26a-19` skal flyttes når forelesning 9, 10 og 14 tas opp.

## Erfaringer (for standarden)

- **Forhåndsvisning uten innlogging:** en midlertidig side med samme `ForelesningerApp` gir hele forelesningen i nettleseren. Hash-endring i samme side re-rendrer ikke, så sidelasting må gjøres etter hver rute. Standarden er oppdatert.
- **Steg-kontroll:** for stegvise simuleringer går hvert steg på ca. 1 sekund i panelet. En lang kontroll må kjøres som bakgrunnsjobb og leses etterpå, ellers tidsavbrytes verktøyet.
- **Figur før tekst:** mynt-motseksempelet og bytte-figuren underviser mer enn formlene. De er statiske, fordi det ikke er noe som skjer over tid.

## Runde 2 (2026-11-29): etter tilbakemelding fra Julie

Julie godkjente ikke runde 1. Denne runden retter kildegjennomgangen, pedagogikken og simuleringene. Forelesningen er **fortsatt ikke godkjent**.

**Hva som er lest nå (presis):**
- **CLRS 4. utgave kap. 15, delvis**: 15.1 (innledning, Figur 15.1, Theorem 15.1 med bytteargument), 15.2 (elementene i grådighet, grådighetsegenskapen, 0-1-ryggsekk som motseksempel, Exercise 15.2-1 som fraksjonell ryggsekk), 15.3 (Huffman: fast og variabel lengde, prefiksfri kode, kostnad B(T), HUFFMAN-pseudokode, Lemma 15.2 og 15.3, kjøretid O(n lg n)). Ikke lest: 15.1-øvingene og 15.3-øvingene, og bevisene i detalj.
- **Lysark**: sider 10, 88, 104, 134 sett som bilder i forrige runde. Denne runden: sider 3–4 ikke brukt. Det er ikke gjort ny gjennomgang av alle lysarkene som bilder.
- **Studentens eksamensforelesning** (532 sider, uten tekstlag, så lest som bilder): greit område for grådighet er sider ca. 274–289. Sett: 274 (mål G1–G4), 276, 280, 283, 284, 286, 287, 289. Innholdet er Huffman med fire tegn (A 7, B 4, C 2, D 1), bygging og dekoding (110100 gir BAD). Aktivitetsutvelgelse og fraksjonell ryggsekk ble ikke funnet i de sidene som er sett.
- **Eksterne ressurser, åpnet i nettleseren**:
  - Kateter, «Grådige algoritmer» (hovedsiden): grådighetsegenskapen står som én setning. Kommentarene spør etter Gale–Shapley. Undersiden for aktivitetsutvelgelse ga feilmelding i nettleseren, så den er ikke lest.
  - AlgoMonster, «Greedy Introduction»: gratis visning viser bare plassholdertekst og oppgraderingsknapp. Intervalloppgavene (Non-overlapping Intervals) er bak betaling. Ikke brukbart.
  - USFCA/Galles, «Making Change» (DPChange): viser DP-tabell og en «Change Greedy»-knapp på samme mynter (1, 4, 6, 10). Kan brukes til sammenligning mellom grådig og DP. Det finnes ingen Huffman- eller aktivitetsvisualisering på USFCA.
  - OpenDSA, «Huffman Coding Trees»: leste tekst. Metoden er å bygge ved å slå sammen de to laveste, og å definere vektet veilengde. Interaktive slides ikke åpnet.
- **CLRS mot lysark, avvik**: Figur 15.1 i CLRS har s8 = 7. Lysarkets figur (side 88) har s8 = 8. Etter kildeprioriteten (pensum, lysark, CLRS) beholdes lysarkets verdi. Løsningen {a1, a4, a8, a11} er gyldig i begge.
- **Manglende eksamensoppgave 2024 des. 8**: figur 1 er rendret med 1600 px bredde og lest. Svaret er 3, 4, i tråd med fasit. Kortet `e24d-8` er lagt inn.
- **2018 aug.**: oppgavenummeret er fortsatt ikke sikkert. Ikke lagt inn.

**Hva som er endret i simuleringene og temaene:**
- **Åtte temaer**: 1 grådig (lokalt valg, global løsning), 2 fraksjonell ryggsekk, 3 aktivitetsutvelgelse, 4 Huffman, 5 når grådighet feiler (med sjekkliste for å avgjøre om regelen er trygg), 6 grådig eller DP, 7 øving 7, 8 eksamensrepetisjon.
- **Fraksjonell ryggsekk**: ny visning. Gjenstandskort med v, w og v/w, sekk på 20 kg med tatt vekt og ledig kapasitet, stripet bit for delvis gjenstand, og rekkefølgen etter v/w.
- **Huffman**: ett tre i hele temaet. Dekodingen bruker nå samme tre som bygging, og dekoder bitstrengen for BADE (14 bit). Indre noder viser summen, og køen viser «BOKSTAV = frekvens». Statisk figur på bytte, som viser at den vanlige skal stå grunt (F 35 · 1 + A 5 · 4 = 55, mot 145 når den byttes).
- **Aktivitetsutvelgelse**: uendret simulering, med den korrigerte stolpevisningen fra runde 1.
- **Koder**: `e24d-8` og `o7-4` flyttet til riktige temaer. Kortet `o7-4` er nå i tema 5.

**Ikke gjort i denne runden:**
- Visuell gjennomgang av alle steg i nettleseren. Den faktiske siden krever innlogging, og forhåndsvisningen ble fjernet igjen. Automatisk kontroll fra runde 1 er ikke kjørt på nytt etter endringene.
- Konsollen er ikke lest rent etter siste endring.
- Korrekthetsvisualiseringer for DP mot grådig, og for 0-1 ryggsekk, er ikke laget som figurer. Det finnes en tekstlig tabell.
- Kateter-undersiden for aktivitetsutvelgelse er ikke lest. Kateter-videoer er ikke sett.
- Eksamensforelesningen er ikke gjennomgått i sin helhet.
- Kortene `e24d-12`, `e24a-2`, `e23d-10`, `e25d-11` og `e26a-19` ligger fortsatt i F7-filen og må flyttes når forelesning 9, 10 og 14 tas opp.

**Innlogging (for Julie):** Studienotater bruker Supabase-innlogging, og økten ligger i nettleserens lagring for hver adresse. Den innebygde nettleseren har ingen økt. Det er derfor ruten sender til `/logg-inn`. Det finnes ingen egen lokal dev-innlogging. For å se siden som den er, må du logge inn én gang i den innebygde nettleseren. Jeg har ikke omgått innloggingen og ikke skrevet inn noe.

## Runde 3 (2026-11-29): endelig gjennomgang

**Nettsiden:** Studienotater ble kontrollert direkte på `#/fag/tdt4120/forelesninger/f7` i den innebygde nettleseren. Innlogging var ikke nødvendig i denne runden. Forhåndsvisningen er fjernet. Ingen autentisering eller sikkerhetsinnstillinger er endret.

**Visuell og automatisk kontroll (Mac 1440 emulert, og app-temaet):**
- Tema 4 (Huffman): alle steg for dekoding (56) og bygging (36) er kontrollert automatisk. Ingen tekst overlapper eller ligger utenfor figuren, og ingen vannrett overflyt.
- Tema 2 (fraksjonell ryggsekk): alle 7 steg er kontrollert automatisk, uten funn. Steg 4–5 er sett på skjerm: gjenstandskort, rekkefølge etter v/w, sekk med tatt og ledig kapasitet, og den stripede delen.
- Tema 3 (aktivitetsutvelgelse): alle 20 steg er kontrollert for vannrett overflyt. Steg 5 er sett på skjerm, og forkastet a3 vises med dashed stolpe og forklaring.
- Tema 5: figuren og eksamenskortene er sett på skjerm.
- Mørk modus: Huffman og aktivitetsutvelgelse er sett. To feil ble rettet: forkastede stolper var lyse med lys tekst, og Q-verdien i variabelpanelet gikk utenfor boksen.
- Konsollen er ikke lest rent etter siste endring.
- Tema 1, 6, 7 og 8 er ikke sett visuelt i denne runden. Teksten er kontrollert i kode og i de sjekkede temaene.

**Endringer i denne runden:**
- Eksamenskort lagt inn: `e18a-4` (2018 aug. 4, grådighetsegenskapen gir ikke korrekthet alene, med induksjon), `e20n-1` (2020 nov. 1, Huffman med egne ord, fasiten sine elementer og en full steg-for-steg-forklaring), og `e24d-8` (2024 des. 8, Huffman-trær i figur 1).
- Oppgavenummer 2018 aug.: bekreftet som oppgave 4 av 12 (5 % per oppgave) ved å rendre settets side 2 i høy oppløsning.
- Fritekst-oppgaven 2020 nov. 1 er lagt inn som flervalg med elementene fasiten godtar, og stegene for en full forklaring.
- Huffman-teksten: ny setning om optimal delstruktur, synlig under figuren.
- Variabelpanelet: lange verdier bryter over flere linjer.

**Kjøretider:** hver simulering og hvert tema har en kort, synlig setning om kjøretid. Utledningene står i sammenleggbare bokser.

**Kart: kortene som skal flyttes senere (ligger i `eksamen/lec7-kort.tsx`, men hører til andre forelesninger):**
- Forelesning 9: `e24d-12` (snitt og letteste kant i MST), `e24a-2` (MST-Prim og MST-Kruskal på usammenhengende graf), `e23d-10` (stier som minimerer summen, reduksjon til minimalt spenntre).
- Forelesning 10: `e25d-11` (Dijkstra med negative kanter).
- Forelesning 14: `e26a-19` (antenner i tunnel, markert «gjennomgås etter forelesning 14»).
- Utenfor denne filen, ikke flyttet: `e24a-9` ligger i `eksamen/ekstra-eksamenskort.tsx` under forelesning 13.

**G1–G4 og overordnede mål:**
- G1 (designmetoden): tema 1 og tema 6.
- G2 (grådighetsegenskapen): tema 1–5, med bytte- og forsprangsargumentene og Huffman-korrekthet.
- G3 (aktivitetsutvelgelse og kontinuerlig ryggsekk): tema 2 og tema 3.
- G4 (Huffman og Huffman-koder): tema 4.
- Z1–Z10: input og output står i hver simulering og i temaintroduksjonene. Z4 (korrekthet) er dekket av bytteargumentene i tema 1–5.

**Kildeavvik som er bevisst:** CLRS Figur 15.1 har s8 = 7, mens lysarkene har 8. Lysarkene beholdes etter kildeprioriteten, og løsningen {a1, a4, a8, a11} er gyldig i begge.

**Ikke gjort, ærlig:**
- Ikke hver kjøretid er forklart med egen tabell. Kjøretidene for aktivitetsutvelgelse, ryggsekk og Huffman har utledninger i sammenleggbare bokser.
- CLRS 15.1- og 15.3-øvingene er ikke lest.
- Kateter-undersiden for aktivitetsutvelgelse ga feilmelding, og Kateter-videoer er ikke sett. AlgoMonster har ikke brukbart gratis innhold.
- Eksamensforelesningen er lest for grådighetssidene (274–289), ikke i sin helhet.
- Ingen commit, push, merge eller publisering. Forelesning 8 er ikke startet.

## Sluttkontroll (2026-11-29): nettside og konsoll

- Alle åtte temasider og oversikten er åpnet på den faktiske nettsiden (`#/fag/tdt4120/forelesninger/f7`), på Mac-bredde 1440 emulert. Temaene 1, 6, 7 og 8 er sett på skjerm, og temaene 2, 3, 4 og 5 er sett i de viktigste stegene.
- Rettet i sluttkontrollen: lange temanavn ga høye rader i oversikten (nå «Grådig valg» og «Grådig eller DP?»), verdiboksen for Q i variabelpanelet gikk utenfor rammen (nå bryter den over linjer), og forkastede stolper i aktivitetsutvelgelse og tidslinjene i mørk modus hadde lys tekst på lys bakgrunn (nå samme bakgrunn og tekst som resten).
- Huffman har nå en synlig setning om optimal delstruktur under bytte-figuren.
- Konsollen i en ny fane er ren ved innlasting av tema 4. Feilmeldingene som står i den gamle fanen, kommer fra den midlertidige forhåndsvisningen som er fjernet.
- Automatisk kontroll (overlapp, tekst utenfor figur, vannrett overflyt) er kjørt på tema 2, 3 og 4 etter siste endring. Ingen funn.
- Ikke kontrollert etter denne sluttkontrollen: mørk modus på oversikten og temaene 1, 6, 7 og 8, og konsollen i temaene 1–3 og 5–8 i en ny fane.
- Ingen commit, push, merge eller publisering. Forelesning 8 er ikke startet.

## Avsluttende oversikt (godkjenning 2026-11-29)

**Gjenstående avvik** (ikke rettet, fordi de ikke påvirker læringsutbyttet, eller er valg for senere):
- Kjøretidene har utledninger i sammenleggbare bokser. Den korte setningen står synlig i hvert tema.
- Fraksjonell ryggsekk har ingen Mac-kodevindu, fordi lysarkene ikke har pseudokode for den.
- CLRS 15.1- og 15.3-øvingene er ikke lest, og bevisene i CLRS er ikke gjennomgått i detalj. Pensum-, lysark- og eksamensdekningen er kontrollert.
- Kateter-undersiden for aktivitetsutvelgelse ga feilmelding, og Kateter-videoer er ikke sett. AlgoMonster hadde bare plassholdertekst gratis.
- Eksamensforelesningen (student) er lest for grådighetssidene (274–289), ikke i sin helhet.
- CLRS s8 = 7 mot lysarkenes 8. Lysarkene beholdes.
- Eksamensoppgavene 2018 aug. 4 og 2020 nov. 1 er lagt inn som flervalg med full forklaring, men kortene er ikke fasit-testet i nettleseren etter innlegging.
- Mørk modus og konsoll er ikke kontrollert på alle temaer etter sluttendringene (se runde 3).

**Eksamenskort som skal flyttes** (ligger i `src/data/tdt4120-forelesninger/eksamen/lec7-kort.tsx`, men hører til andre forelesninger):

| Kort | Oppgave | Flyttes til | Merknad |
|---|---|---|---|
| `e24d-12` | 2024 des. 12, snitt og letteste kant i MST | Forelesning 9 | Ligger i `lec7-kort.tsx`, men er ikke koblet til et tema i forelesning 7. |
| `e24a-2` | 2024 aug. 2, MST-Prim og MST-Kruskal på usammenhengende graf | Forelesning 9 | Ligger i `lec7-kort.tsx`, men er ikke koblet til et tema i forelesning 7. |
| `e23d-10` | 2023 des. 10, stier som minimerer sum, minimalt spenntre | Forelesning 9 | Ligger i `lec7-kort.tsx`, men er ikke koblet til et tema i forelesning 7. |
| `e25d-11` | 2025 des. 11, Dijkstra med negative kanter | Forelesning 10 | Ligger i `lec7-kort.tsx`, men er ikke koblet til et tema i forelesning 7. |
| `e26a-19` | 2026 aug. 19, antenner i tunnel | Forelesning 14 | Merket «gjennomgås etter forelesning 14». |
| `e24a-9` | 2024 aug. 9, Θ(nW) er ikke polynomisk | Forelesning 13 | Ligger i `eksamen/ekstra-eksamenskort.tsx`, ikke i F7-filen. |

Julie skal varsles før kortene flyttes. Theme-feltene må oppdateres til den nye forelesningens temanummer.

**Tilgang til den faktiske nettsiden:** beskrevet i [docs/tdt4120-pedagogisk-standard.md](tdt4120-pedagogisk-standard.md#tilgang-til-den-faktiske-nettsiden). Kort: start `studienotater` med preview, åpne `#/fag/tdt4120/forelesninger/f<N>` i den innebygde nettleseren, og be Julie logge inn én gang hvis økten mangler. Ingen midlertidig forhåndsvisning trengs.

**Oppdatert 2026-11-29 (forelesning 9):** `e24d-12`, `e24a-2` og `e23d-10` er flyttet fra `eksamen/lec7-kort.tsx` til
`eksamen/lec9-kort.tsx`. Kortene beholder temanumrene 2, 5 og 5 i forelesning 9. Se `docs/tdt4120-pensumkontroll-forelesning-9.md`.

