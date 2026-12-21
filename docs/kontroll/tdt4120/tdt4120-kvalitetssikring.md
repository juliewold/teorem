# Kvalitetssikring av TDT4120-innhold

Bruk den [pedagogiske standarden](../../standarder/tdt4120-pedagogisk-standard.md) som
grunnlag for kilder og dekning. Pensumkontrollene dokumenterer hvilke
læringsmål som er dekket og hvilke avvik som fortsatt gjelder. Den
[visuelle standarden](../../standarder/visuell-standard-simulering.md) beskriver felles
visuelle regler.

## Kontroll ved innholdsendringer

1. Kartlegg endrede læringsmål mot NTNU-pensum, lysark og den relevante
   øvingen. Kontroller eksamenskort mot løsningsforslaget.
2. Kjør algoritmen på et representativt tilfelle og et grensetilfelle.
   Sammenlign med simuleringen og kontroller hva som vises ved avslutning.
3. Kontroller formler og pseudokode mot originalkilden, inkludert
   eksponenter, indekser, løkkegrenser og overgang mellom steg.
4. Åpne den ordinære appen og kontroller temaet i lys og mørk modus på
   bred og smal skjerm. Oppdater pensumkontrollen med eventuelle avvik.

## Visuelle prinsipper for simuleringer

Skille indeks, verdi, samling og peker med egne visuelle roller. La figuren,
variabelpanelet, aktiv kodelinje og forklaring gjengi samme steg. Fremhev
algoritmens resultat og behold hensiktsmessig kontekst rundt det.

## Lokal kildekontroll

`scripts/tdt4120/pdfdump.swift` kan hente ut tekst og rendere sider fra en
lokal PDF. Bruk en uversjonert mappe utenfor repoet til PDF-ene og resultatene.

```sh
swiftc -O scripts/tdt4120/pdfdump.swift -o /tmp/teorem-pdfdump
/tmp/teorem-pdfdump /path/to/lecture.pdf /tmp/teorem-pdf-review
```
