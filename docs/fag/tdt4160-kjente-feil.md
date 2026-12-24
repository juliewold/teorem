# Kjente feil i TDT4160

Feil som er funnet, men ikke rettet. Fjern feilen herfra i samme PR som retter den. Målt 24. desember 2026.
Kravet til vanlig tekst er 4,5:1 i begge temaer. Standarden for farger i undervisningen står i
[design-tokens.md](../standarder/design-tokens.md).

## Svake farger i forelesningene i mørkt tema

Målt i alle temaene i startvisningen. Bare tekst med kontrast under 3 er tatt med.

| Tema | Hva som er svakt | Laveste kontrast |
|---|---|---|
| De fleste temaene | Hvite tall i de runde nummermerkene, og hvit tekst på hovedknappen i `f3/2` | 2,0 |
| `e1/4` | Verdien i lesekretsen, for eksempel «Les[0] = 1» | 1,1 |
| `f2/2`, `f2/4` | Verdiene over søylene, og «overflyt» | 1,7 |
| `f3/2`, `f3/3` | Skilletegnene i kodelinjen | 2,3 |
| `f5/1` | «Binvert» i figuren av ALU-en | 2,8 |
| `f9/2` | RAW, WAR og WAW ved pilene | 2,4 |
| `f11/4` | «Disk» på den grå boksen | 1,6 |
| `f12/2`, `f12/3`, `f12/6` | «maks», «lokal», «ekstern» og «topp» i figurene | 2,4 |

**Årsak.** Teksten har en rollefarge for pastell, men står på sidens egen bakgrunn. Tallene i nummermerkene er hvite på
`--accent`, som blir lys i mørkt tema.

**Forslag til retting.** Bruk `side` fra `rolleStil` for tekst på siden, og `--on-accent` for tall på `--accent`.

## Boksen for ALU-kontroll mangler i datastien

**Hva studenten ser.** I `/fag/tdt4160/forelesninger/f6/5` ender ledningene til og fra ALU-kontroll i løse luften, nederst til høyre
i figuren. Det gjelder begge temaer.

**Årsak.** `aluctrl` er definert som komponent i `src/subjects/tdt4160/lectures/forelesning-06/lec6-datasti.tsx`, men boksen tegnes ikke.

**Forslag til retting.** Kontroller figuren mot læreboken før boksen legges til.
