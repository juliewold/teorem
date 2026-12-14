import { AnnotertFigur, BitFelt, Verdi, type FigurTrinn } from "../felles/figurer";
import { FIGURFARGE as F } from "../felles/figurfarger";
import { EksamenKort, Losning, OppgaveGruppe, Steg } from "../felles/kort";

// K25 oppgave 4: minnesystem (19p). Kodeutdraget er fra oppgavesettet (side 17).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 2).

// Koordinatene for kodebildet (1288 × 794). Linjene er markert, og a[i] og b[j] står i linje 5.
const KODE_TRINN: FigurTrinn[] = [
  {
    tittel: "Ytre løkke: i",
    forklaring: "For hvert i gjøres hele den indre løkka. a[i] er det samme for alle j i én i-iterasjon, så a[i] brukes igjen og igjen.",
    markeringer: [
      { form: "boks", x: 70, y: 130, w: 870, h: 72, farge: F.oransje },
      { form: "boks", x: 755, y: 395, w: 135, h: 70, farge: F.blaa },
    ],
  },
  {
    tittel: "Indre løkke: j",
    forklaring: "b[j] brukes for hvert partall j. Neste i-iterasjon bruker de samme elementene b[0], b[2], … igjen.",
    markeringer: [
      { form: "boks", x: 215, y: 220, w: 870, h: 72, farge: F.blaa },
      { form: "boks", x: 1005, y: 395, w: 100, h: 70, farge: F.lilla },
    ],
  },
  {
    tittel: "Bare for partall: if (j % 2 == 0)",
    forklaring: "a[i] og b[j] leses bare når j er partall. Det gir SIZE/2 lesinger av a[i] i hver i-iterasjon, ikke SIZE.",
    markeringer: [
      { form: "boks", x: 360, y: 300, w: 540, h: 72, farge: F.oransje },
      { form: "boks", x: 500, y: 395, w: 690, h: 70, farge: F.rod },
    ],
  },
];

export function K25Oppgave4() {
  return (
    <OppgaveGruppe sett="K25" nummer={4} tittel="Minnesystemet">
      <AnnotertFigur
        fil="eksamen-k25/k25-4-kode.png"
        alt="C-kode med int acc = 0, en ytre løkke over i med SIZE, en indre løkke over j med SIZE, en if-setning for j % 2 == 0, og acc += a[i] + b[j]"
        tekst={<>Kodesnutten fra oppgavesettet, med tabellene a og b.</>}
        bredde={1288}
        hoyde={794}
        trinn={KODE_TRINN}
      />

      <EksamenKort
        sett="K25"
        del="4.1"
        tittel="Lokalitet i kodesnutten"
        poeng={8}
        bankId="k25-4.1"
        oppgave={<p>Hvilke former for lokalitet oppstår når tabellene a og b aksesseres i kodesnutten over?</p>}
        finne={<p>Hvilken lokalitet hver av de to tabellene har, og hvorfor.</p>}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 2 poeng per tabell for lokalitet i tid og rom. Å bare nevne lokalitet i rom og tid gir 1 poeng. Lokalitet i tid for variabelen acc gir ikke poeng, fordi oppgaven spør om tabellene. Løsningsforslaget skriver at a[i] aksesseres SIZE ganger. Koden leser a[i] bare for partall j, så det er SIZE/2 ganger. Lokalitetskonklusjonen er den samme.</>}
        steg={
          <Losning>
            <Steg tittel="Tabell a" hvorfor="a[i] leses bare når j er partall, så a[i] brukes SIZE/2 ganger i hver ytre iterasjon. a[i+1] ligger ofte i samme blokk som a[i].">
              <p><strong>Lokalitet i tid:</strong> element i brukes SIZE/2 ganger i hver ytre iterasjon. <strong>Lokalitet i rom:</strong> element i + 1 ligger ofte i samme hurtigbufferblokk.</p>
            </Steg>
            <Steg tittel="Tabell b" hvorfor="b[j] for partall-indekser brukes om og om igjen i den indre løkka.">
              <p><strong>Lokalitet i tid:</strong> elementene 0, 2, 4 … brukes igjen og igjen, men bare hvis SIZE er liten nok til at hurtigbufferet kan holde dem. <strong>Lokalitet i rom:</strong> sannsynlig, fordi en int er 32 bit og en blokk er 64 byte.</p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>Tabell a:</strong> lokalitet i tid og i rom. <strong>Tabell b:</strong> lokalitet i tid (hvis SIZE er liten nok) og lokalitet i rom.</p>}
      />

      <EksamenKort
        sett="K25"
        del="4.2"
        tittel="Bitfordeling i adressen"
        poeng={3}
        bankId="k25-4.2"
        oppgave={<p>Anta et direktetilordnet 256 KiB hurtigbuffer med 64 byte blokker, 32 bit minneadresser, og at minnet er byte-adresserbart. Hvilke bit i adressen brukes til offset, indeks, og tag? Indeksen til det minst signifikante bitet er 0. Vi gir 0.5 poeng for rett svar og 0 poeng for feil svar/ubesvart.</p>}
        finne={<p>Hvor mange bit som går til offset, indeks og tag, og hvilke posisjoner de har.</p>}
        kildenote={<>Følger løsningsforslaget. Se oppgave 4.3 for hvordan bitene regnes ut.</>}
        steg={
          <Losning>
            <Steg tittel="Offset" hvorfor="En blokk på 64 byte krever 2^6 = 64 adresser inne i blokken.">
              <p>Offset = bit <Verdi rolle="mål">0 til 5</Verdi> (6 bit).</p>
            </Steg>
            <Steg tittel="Indeks" hvorfor="256 KiB / 64 byte = 4096 = 2^12 blokker, så vi trenger 12 indeksbit.">
              <p>Indeks = bit <Verdi rolle="kilde">6 til 17</Verdi> (12 bit).</p>
            </Steg>
            <Steg tittel="Tag" hvorfor="Resten av adressen er tag.">
              <p>Tag = bit <Verdi rolle="minne">18 til 31</Verdi> (14 bit).</p>
            </Steg>
          </Losning>
        }
        svar={
          <BitFelt tittel="Adresseformat (32 bit)" felter={[
            { navn: "Tag", fra: 31, til: 18, rolle: "minne", verdi: "14 bit" },
            { navn: "Indeks", fra: 17, til: 6, rolle: "kilde", verdi: "12 bit" },
            { navn: "Offset", fra: 5, til: 0, rolle: "mål", verdi: "6 bit" },
          ]} />
        }
      />

      <EksamenKort
        sett="K25"
        del="4.3"
        tittel="Hvordan adresseformatet er regnet ut"
        poeng={6}
        bankId="k25-4.3"
        oppgave={<p>Forklar hvordan du kom frem til adresseformatet i forrige oppgave.</p>}
        finne={<p>Hvordan hver del av adressen blir regnet ut, i rekkefølgen offset, indeks og tag.</p>}
        kildenote={<>Følger løsningsforslaget. Her rettes etter fremgangsmåten. Det gis inntil 2 poeng for hvert element: offset, indeks og tag.</>}
        steg={
          <Losning>
            <Steg tittel="Offset" hvorfor="Offset velger en byte innenfor blokka, så den tar de minst signifikante bitene.">
              <p>64 byte = 2<sup>6</sup>, så offset er 6 bit: bit 0 til 5.</p>
            </Steg>
            <Steg tittel="Antall blokker og indeks" hvorfor="Hver blokk har en plass i hurtigbufferet. Indeks velger plassen.">
              <p>256 KiB / 64 byte = (256 · 2<sup>10</sup>) / 2<sup>6</sup> = 2<sup>12</sup> = 4096 blokker, så indeks er 12 bit. Indeks legges under tag, slik at sekvensielle aksesser ikke havner i samme blokk.</p>
            </Steg>
            <Steg tittel="Tag" hvorfor="Det som er igjen, blir tag.">
              <p>32 − 6 − 12 = <Verdi rolle="minne">14 bit</Verdi> tag, bit 18 til 31.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Offset er bit 0 til 5, indeks er bit 6 til 17, og tag er bit 18 til 31.</p>}
      />

      <EksamenKort
        sett="K25"
        del="4.4"
        tittel="Kapasitet for tags"
        poeng={2}
        bankId="k25-4.4"
        oppgave={<p>Hvor mye kapasitet trenger dette hurtigbufferet til å lagre tags? Begrunn svaret.</p>}
        finne={<p>Hvor mange tags det er, og hvor mange bit hver tag har.</p>}
        kildenote={<>Følger løsningsforslaget. Det gis 2 poeng hvis utregningen er riktig gitt tagbitene fra 4.3.</>}
        steg={
          <Losning>
            <Steg tittel="Antall tags" hvorfor="Hver hurtigbufferblokk har én tag.">
              <p>4096 blokker, altså 4096 tags.</p>
            </Steg>
            <Steg tittel="Størrelse" hvorfor="Hver tag er 14 bit.">
              <p>4096 · 14 bit = <Verdi rolle="verdi">57 344 bit</Verdi> = 56 Kibit = <Verdi rolle="verdi">7 KiB</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p>Hurtigbufferet trenger <strong>7 KiB</strong> kapasitet til tags (4096 · 14 bit).</p>}
      />
    </OppgaveGruppe>
  );
}
