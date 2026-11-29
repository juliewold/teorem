# Pensumkontroll: forelesning 1 (Algoritmer og kompleksitet)

Kilder, i prioritert rekkefølge: pensumhefte 2026 (side v–viii og forelesning 1), lysark for forelesning 1 (`forelesn01_kort.pdf`, 215 sider),
CLRS 4. utgave (kap. 1, 2.1–2.2, 3.1–3.2, og 25 innledningen), øving 1 med løsningsforslag og øvingsforelesning 1, og eksamener
2016–2026 med løsningsforslag. Eksamensforelesningen (student) er ikke brukt som fasit. Dens bulletliste om O, o, Ω og ω har feil retning,
mens settfigurene er riktige.

Status: **dekket** = undervist og sjekket. **Delvis** = dekket i noen av kravene. **Senere** = hører til en senere forelesning. **Forkunnskap** = antas kjent.

## Læringsmål A1–A8 (pensumheftet, forelesning 1)

| Mål | Innhold | Status | Hvor i forelesning 1 |
|---|---|---|---|
| A1 | Pseudokodekonvensjoner i boka | Dekket | Tema 4: notasjonstabell. Pseudokoden i simuleringen er lik lysarket. |
| A2 | RAM-modellen | Dekket | Tema 2: «Hva er en operasjon?» |
| A3 | Problem, instans, problemstørrelse | Dekket | Tema 1 |
| A4 | Asymptotisk notasjon O, Ω, Θ, o, ω | Dekket | Tema 5 (figurer, mengder, definisjoner) og Tema 2 (konstanter) |
| A5 | Best-, average- og worst-case | Dekket | Tema 4: «Beste, verste og gjennomsnitt» |
| A6 | Alle notasjonene kan beskrive alle tilfellene | Dekket | Tema 4 (tabell) og Tema 5 |
| A7 | Løkkeinvarianter og induksjon | Dekket | Tema 3 (stige og invariantfigur) |
| A8 | Insertion-Sort | Dekket | Tema 4 (simulering og tell linje for linje) |

## Overordnede læringsmål X1–X8 (pensumheftet side iii)

| Mål | Innhold | Status | Merknad |
|---|---|---|---|
| X1 | Bredt spekter av algoritmer og datastrukturer | Delvis | Insertion-Sort. Resten kommer senere. |
| X2 | Klassiske problemer med kjente løsninger | Delvis | Sortering og matching (brute force) |
| X3 | Komplekse problemer uten kjente effektive løsninger | Delvis | Matching: brute force som utgangspunkt |
| X4 | Analysere korrekthet og effektivitet | Dekket | Tema 3 og Tema 4 |
| X5 | Formulere problemer slik at algoritmer kan løse dem | Dekket | Tema 1 |
| X6 | Konstruere nye effektive algoritmer (!) | Delvis | Øving 1: Dual-Sort og beviset for den |
| X7 | Bruke eksisterende algoritmer på nye problemer | Senere | Hører til hele emnet |
| X8 | Utvikle nye løsninger på praktiske problemer | Senere | Hører til hele emnet |

## Læringsmål for alle algoritmer Z1–Z10 (pensumheftet side v)

| Mål | Innhold | Status | Hvor i forelesning 1 |
|---|---|---|---|
| Z1 | Formell definisjon av problemet som løses | Dekket | Tema 1 |
| Z2 | Tilleggskrav for at algoritmen skal være korrekt | Dekket | Tema 4: «Egenskaper», tilleggskrav: ingen |
| Z3 | Utføre algoritmen trinn for trinn | Dekket | Tema 4: simuleringen |
| Z4 | Korrekthetsbevis: hvordan og hvorfor algoritmen virker | Dekket | Tema 3 og Øving 1 |
| Z5 | Styrker og svakheter sammenlignet med andre | Dekket | Tema 4: «Egenskaper». Merge-Sort nevnes som forelesning 3. |
| Z6 | Kjøretider under ulike omstendigheter, og utregningen | Dekket | Tema 4: beste, verste og gjennomsnitt, og linje for linje |
| Z7 | Operasjonene på en datastruktur | Senere | Forelesning 2a |
| Z8 | Hvordan strukturen er representert i minnet | Delvis | Tema 2: tabellavsnittet i RAM-modellen |
| Z9 | Presist input | Dekket | Tema 1 |
| Z10 | Presist output og egenskaper | Dekket | Tema 1: output er en sortert permutasjon |

## Forkunnskaper Y1–Y12 (pensumheftet side iv)

Disse antas kjent. Der de brukes i forelesning 1, er de nevnt, men ikke gjennomgått.

| Mål | Innhold | Status |
|---|---|---|
| Y2 | Gulv- og takfunksjon, n! og a mod n | Forkunnskap. Brukes i Dual-Sort og øving 1. |
| Y6 (!) | Logaritmer med ulike grunntall | Forkunnskap. Brukes i Tema 5 (lg n). Ikke gjennomgått. |
| Y8 | Rekkesummer | Forkunnskap. Summene i Tema 2 er bare en påminnelse. |
| Y7 | Forventning | Forkunnskap. Brukes i gjennomsnittsdiskusjonen. |

## Kapitler i pensum (pensumheftet side 10)

| Kilde | Innhold | Status |
|---|---|---|
| Innledningen til del I | Oversikt | Ikke egen del |
| Kap. 1 | The role of algorithms | Dekket: Tema 1 |
| Kap. 2, innledning, 2.1 og 2.2 | Insertion-Sort, invariant, analyse | Dekket: Tema 3 og 4 |
| Kap. 3, innledning, 3.1 og 3.2 | O, Ω, Θ, o og ω | Dekket: Tema 5. Definisjonene er sjekket mot CLRS 3.2. |
| Kap. 25, innledning | Matching | Dekket som motivasjon i Tema 1 |

Kap. 3.3 (standard notasjon) er forkunnskap etter pensumheftet, og den er ikke dekket i forelesning 1.

## Eksamens- og øvingsoppgaver som brukes

- **Eksamenskort for forelesning 1**: 15 kort (Tema 2, 4 og 5). Alle er kontrollert mot løsningsforslagene: 2022 des. 5 og 6, 2023 aug. 1 og 9, 2023 des. 1a, 2024 aug. 4, 2024 des. 9, 2025 aug. 5, 2025 des. 2, 4, 12 og 13, 2026 aug. 2, 5 og 6.
- **Øving 1**: 17 kort (Tema 6). Alle er kontrollert mot løsningsforslaget. Forklaringen til oppgave 13 er rettet, fordi den var misvisende.
- Oppgavene som ikke er brukt, er ikke flyttet. Kortene for forelesning 2a og 2b ligger også i filene, men de er ikke endret.

## Hva som fortsatt står åpent

- Tidligere eksamener og øvinger er brukt i utvalg. Eksamensoppgaver som skal dekke alle relevante forelesning 1-oppgaver, er ikke gjennomgått samlet.
- Y6 (logaritmer) og Y8 (rekkesummer) er ikke gjennomgått som eget stoff.
- X7 og X8 hører til hele emnet, og de er ikke dekket i forelesning 1.
