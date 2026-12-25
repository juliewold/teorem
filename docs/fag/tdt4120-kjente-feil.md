# Kjente feil i TDT4120

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Feil linje markeres i Heapsort

I simuleringen av Heapsort viser steget som bytter roten med siste plass, og steget som krymper heapen, til linje 2, 3 og 4 i MAX-HEAPIFY.
De skal vise til linje 2, 3 og 4 i HEAPSORT. Teksten, figuren og resultatet er riktige.

**Forslag til retting.** Bruk `H2`, `H3` og `H4` i `bibliotek/algoritmer/heapsort/steg.ts`.

## Usynlig tall i Strongly-Connected-Components i mørkt tema

Raden «Rekkefølge etter synkende ferdigtid» viser den aktive roten i en lys boks. I mørkt tema arver nodenummeret den lyse tekstfargen, så
det nesten ikke synes. Ferdigtiden under er også svak. Lyst tema er riktig.

**Forslag til retting.** Bruk hele rollefargen til `u`, også tekstfargen, i `RootOrder` i
`bibliotek/algoritmer/strongly-connected-components/Figur.tsx`.

## Cachen i CUT-ROD′ viser alle svarene fra første steg

I simuleringen av stavkapping med memoisering viser boksen med lagrede svar alle de fire ferdige svarene allerede i første steg. Den skal
fylles etter hvert som svarene regnes ut. Treet, tallene og forklaringene er riktige.

**Forslag til retting.** Gi hvert steg en kopi av de lagrede svarene (`{ ...stored }`) i `bibliotek/dynamisk-programmering/kuttrekursjon.ts`.

## Ulik telling i sammenligningen av kalltrærne

I forelesning 6 (stavkapping) sier figuren som sammenligner kalltrærne «8 nye beregninger» med lagring. Simuleringen sier
«4 utregninger, 3 oppslag». Figuren teller også kallene til grunntilfellet, og simuleringen gjør ikke det.

**Forslag til retting.** Velg én måte å telle på, og bruk den både i `RekMemoFig` i `forelesning-06/lec6-tema2.tsx` og i simuleringen.

## Punktum som desimaltegn i fraksjonell ryggsekk

Figuren og tabellen viser 2.5, mens teksten viser 2,5. Norsk tekst skal ha komma.

**Forslag til retting.** Bruk komma i `oneDecimal` i `bibliotek/algoritmer/fractional-knapsack/Figur.tsx`.

## Pilene i den lenkede listen vises ikke i forelesning 2a

I forelesning 2a, tema 3, mangler alle pilene mellom nodene, i begge simuleringene. I algoritmebanken og pensumoppsummeringen vises de.
Raden i figuren har ingen egen bredde, så regelen `.lec-body svg { max-width: 100% }` i `LectureContent.css` gjør tegningen 0 px bred.
Regelen kom 20. desember 2026.

**Forslag til retting.** Gi SVG-en i `Arrows` i `bibliotek/datastrukturer/Deler.tsx` `maxWidth: "none"`. Kontroller stakken, hashtabellen og
tabelldoblingen på 375 px etterpå.

## Telleren «Pekere endret» følger ikke stegene i den lenkede listen

I simuleringen av LIST-PREPEND og LIST-INSERT står telleren på 0 i hele LIST-PREPEND, selv om hver innsetting setter både pekere i
noden og `L.head`. I LIST-INSERT er den én for lav i de to første stegene: 0 når `x.next` settes, og 1 når `x.prev` settes.
Forklaringene og summen i LIST-INSERT er riktige.

**Forslag til retting.** Tell i det steget som setter pekeren, også i LIST-PREPEND, i `bibliotek/algoritmer/list-insert/steg.ts`.

## CHAINED-HASH-DELETE mangler linjenummer

I kodevinduet til hashtabellen har linjen i CHAINED-HASH-DELETE ikke noe linjenummer. Linjene i de to andre prosedyrene har det.

**Forslag til retting.** Gi linjen `ln: 1` i `bibliotek/algoritmer/chained-hash/pseudokode.ts`.

## Pilene i reduksjonskartet går gjennom lysarkhenvisningene

I kartet over reduksjonene i forelesning 14 (tema 10, oversikten og pensumoppsummeringen) går de loddrette pilene gjennom første bokstav i
«lys. 64–72», «lys. 74–87» og «lys. 94–119». Pilene og tallene er riktige.

**Forslag til retting.** Flytt de tre tekstene litt til høyre i `ReductionMap` i `bibliotek/np-kompletthet/Begrepsfigurer.tsx`.

## Svak kontrast på farget bakgrunn

Målt i startvisningen i alle temaene, 25. desember 2026. Laveste kontrast er 3,8:1, i ett tall i figuren i `f3/3`. Ellers gjelder det
enkelte tall og bokstaver på en lys flate i samme farge, i `f1/4`, `f1/5`, `f2a/1`, `f3/5`, `f6/4`, `f6/5`, `f7/2`, `f9/5` og `f10/5`
(4,1 til 4,4:1). I mørkt tema gjelder det også indeksen `j` i forelesning 11 (4,1:1).

Bokstaven `L` over tabellen i Merge-Sort har kontrast 3,7:1. Den er stor nok til at kravet er 3:1, og er beholdt fordi en mørkere
turkis blir lik fargen til `q`.

## Til den avsluttende kvalitetssjekken

Ikke feil, men punkter som skal vurderes når alle algoritmene er flyttet til fagbiblioteket.

- **To versjoner av TREE-SUCCESSOR.** Algoritmebanken og kortene viser `TREE_NEIGHBOURS_CODE`, der TREE-SUCCESSOR har åtte linjer og en
  egen `else`. Simuleringen viser `TREE_SUCCESSOR_CODE`, som har sju linjer uten `else`. Begge står i
  `bibliotek/algoritmer/tree-neighbours/pseudokode.ts`. Undersøk om forskjellen har en pedagogisk grunn. Hvis ikke, behold én versjon.
