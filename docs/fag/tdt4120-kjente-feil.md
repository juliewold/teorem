# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer.

## Usynlige tall i «Spenntre og minimalt spenntre» i mørkt tema

**Hva studenten ser.** I `/fag/tdt4120/forelesninger/f9/1` mangler tallene i setningen «Grafen: 5 noder og 7 kanter», i
«Et spenntre: 4 kanter» og i beskrivelsen av input. Kontrasten er omtrent 1,1:1. Vektene i de samme bildetekstene har 2,4:1.

**Årsak.** Tallene får faste, mørke farger fra `src/subjects/tdt4120/lectures/forelesning-09/lec9-farger.tsx`, blant annet den
nøytrale tekstfargen `#1c1917`. Fargene er laget for lyse brikker, men brukes også i løpende tekst på sidens egen bakgrunn.

**Forslag til retting.** Bruk farger som følger temaet når teksten står rett på siden. Behold de mørke fargene på lyse brikker.
Kontroller resten av forelesning 9, siden fargene er felles.

## For mørke symbolfarger i «Masterteoremet» i mørkt tema

**Hva studenten ser.** I `/fag/tdt4120/forelesninger/f3/6` er symbolene i formlene, symboltabellen og navnene på de tre tilfellene
vanskelige å lese. Kontrasten er mellom 2,3 og 3,5:1. Svakest er `k` og «Tilfelle 3».

**Årsak.** `MK` i `src/subjects/tdt4120/lectures/forelesning-03/lec3-splitt-og-hersk-farger.tsx` har én fast farge per symbol, og
fargen skrives rett inn i formelen. Den kan derfor ikke følge temaet.

**Forslag til retting.** La symbolfargene følge temaet. Betydningen av hver farge og det lyse temaet skal være uendret.
Bruk den samme løsningen begge steder.

## For mørke symbolfarger i forelesning 11 i mørkt tema

**Hva studenten ser.** I `/fag/tdt4120/forelesninger/f11/2` er `i`, `j`, `k` og `d` i teksten, formlene og tabellen vanskelige å
lese. Kontrasten er 2,5:1 for `i`, 2,9:1 for `k`, 3,3:1 for `d` og 3,6:1 for `j`.

**Årsak og forslag til retting.** Fargene kommer fra `src/subjects/tdt4120/lectures/forelesning-11/lec11-farger.tsx` og er laget for
lys bakgrunn. Bruk den samme løsningen som for forelesning 3 og 9.

## Feil fargenavn i «Masterteoremet»

Eksempelet under standardformen sier «to kall (turkis)», men kallene er blå. Turkis er arbeidet utenfor kallene, `f(n)`.
Teksten står i `src/subjects/tdt4120/lectures/forelesning-03/lec3-splitt-og-hersk.tsx`. Rettes i en egen commit.
