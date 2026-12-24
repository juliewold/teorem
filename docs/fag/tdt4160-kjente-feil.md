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
