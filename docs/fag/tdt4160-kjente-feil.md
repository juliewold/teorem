# Kjente feil i TDT4160

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den.

## Uleselig tekst i samlebåndsfigurene i mørkt tema

**Hva studenten ser.** Bokstavene IF, ID, EX, MEM og WB i rutene er nesten usynlige i mørkt tema: lys tekst på lys
bakgrunn. Det gjelder for eksempel temaet «Kontrollfarer» i forelesning 8 (`/fag/tdt4160/forelesninger/f8/3`).

**Årsak.** `Klokkeoversikt` i `src/subjects/tdt4160/lectures/shared/klokkesyklus.tsx` setter tekstfargen med attributtet
`fill`. Regelen `.fl-root svg text { fill: var(--fg) }` i `src/components/lecture/forelesninger.css` går foran attributtet.
Rutene beholder den lyse bakgrunnen, men teksten får sidens tekstfarge.

| Rute | Kontrast i mørkt tema i dag | Kontrast med fargen som var ment |
|---|---|---|
| IF | 1,0 | 7,6 |
| ID | 1,1 | 4,6 |
| EX | 1,0 | 4,5 |
| MEM | 1,1 | 8,4 |
| WB | 1,0 | 4,9 |

Kravet til vanlig tekst er 4,5.

**Andre følger.** Merkene for feil og tømte ruter («ID!» og tømt instruksjon) skal ha rød tekst. De mister den
røde fargen i begge temaer. I lyst tema er bokstavene lesbare, men uten rollefargen.

**Omfang.** Figuren brukes i forelesning 7 og 8. Den mente fargen er bare overstyrt i denne komponenten: de andre figurene i faget
setter tekstfargen på andre måter, eller bruker sidens egen tekstfarge.

**Forslag til retting.** Sett fargen med `style={{ fill: … }}` i `klokkesyklus.tsx`, slik rutene i samme figur gjør. Da endres
ingen andre figurer. Den røde fargen må kontrolleres mot mørk bakgrunn, fordi tømte ruter ikke har egen bakgrunn.
Legg til en test, og kontroller begge temaer i appen.

## Uleselig tekst i flere figurer i mørkt tema

**Hva studenten ser.** Lys tekst på lyse bokser i mørkt tema. Teksten er nesten usynlig. De fem første temaene i
tabellen er også målt i lyst tema, uten funn.

Målt i alle temaene i fagets forelesninger 24. desember 2026, i figurenes startvisning. Bare tekst med kontrast under 3 er tatt med.

| Tema | Hva som er uleselig | Laveste kontrast |
|---|---|---|
| `f6/5` Kontrollordet og tilstandsmaskinen | Navn og verdier i aktive komponenter i datastien | 1,0 |
| `f7/1` Samlebånd og ytelse | Instruksjonene i raden for enkeltsyklus | 1,0 |
| `f10/1` Minneteknologier | CPU, cache og hovedminne i minnehierarkiet, og verdier i minnecellene | 1,0 |
| `f10/2` Adresser og linjer | Byte 0 til 3 i den valgte blokka | 1,1 |
| `f10/4` Assosiativitet, LRU og bommer | Likhetstegnet i sammenlignerne | 1,6 |
| `f10/8` Oppsummering | De samme figurene som i `f10/2` og `f10/4` | 1,1 |

**Årsak, der den er kontrollert i koden.** `FigurHierarki` i `src/subjects/tdt4160/lectures/forelesning-10/lec10-minne.tsx`
bruker sidens tekstfarge (`var(--fg)` og `var(--muted)`) på bokser med fast, lys bakgrunn. Tekstfargen blir lys i mørkt tema,
men bakgrunnen følger ikke med. De andre figurene må kontrolleres enkeltvis.

**Forslag til retting.** Rollefargene bør få en egen verdi for mørkt tema, i stedet for en rettelse per figur.
Figurer som endrer seg når studenten klikker, må også kontrolleres i de andre stegene.
