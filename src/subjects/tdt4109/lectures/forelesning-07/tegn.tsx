import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Utregning } from "../shared/utregning";
import { Tegnrekke } from "../shared/valg";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (vis: string, uttrykk: string, forklaring: string) => [<code>{vis}</code>, <Svar uttrykk={uttrykk} utenType />, forklaring];

// Tema 7.1: hent ett tegn fra en tekst. Utdrag kommer i tema 7.2, og metoder i tema 7.5.
export function TemaTegn() {
  return (
    <div className="itgk-tema">
      <p>En tekst er en rekke med tegn, og hvert tegn har et nummer. Nummeret kalles en <b>indeks</b>. Skriv det i hakeparenteser for å hente ut tegnet:</p>
      <KodeMedUtskrift kode={PROGRAM.indeks} />
      <Tegnrekke tekst="Tromsø" />
      <p>Python teller fra <b>0</b>. Det første tegnet har indeks 0, og det andre har indeks 1. Tenk på indeksen som hvor mange tegn du må hoppe over.</p>
      <p>Med negative tall teller du bakfra. <code>by[-1]</code> er alltid det siste tegnet, uansett hvor lang teksten er.</p>

      <h3>Den siste indeksen</h3>
      <KodeMedUtskrift kode={PROGRAM.sisteTegn} />
      <p>«vinter» har 6 tegn, men siden tellingen starter på 0, er den siste indeksen 5. Den er alltid <code>len(tekst) - 1</code>.</p>
      <p>Bruker du et tall som er for stort, får du IndexError:</p>
      <KodeMedUtskrift kode={PROGRAM.utenfor} />
      <Husk>En tekst med <i>n</i> tegn har indeksene 0 til <i>n</i> − 1. Tallet <code>len(tekst)</code> er ett for mye.</Husk>

      <h3>Indeksen kan være et uttrykk</h3>
      <p>Python regner ut det som står i hakeparentesen først:</p>
      <Utregning uttrykk="sesong[2 * 2 - 1]" med="sesong = 'vinter'" />
      <p>Svaret må være et heltall. <code>/</code> gir alltid float, også når divisjonen går opp:</p>
      <KodeMedUtskrift kode={PROGRAM.flyttIndeks} />
      <p>Bruk <code>//</code> når svaret skal være en plass i en tekst:</p>
      <KodeMedUtskrift kode={PROGRAM.flyttIndeksRiktig} />

      <h3>Bruk tegnet i en betingelse</h3>
      <p>Det du henter ut, er en tekst med ett tegn. Den kan sammenlignes som andre tekster:</p>
      <KodeMedUtskrift kode={PROGRAM.sammeStart} />

      <Tabell
        kolonner={["Når s er 'data'", "Svar", "Hvorfor"]}
        rader={[
          rad("s[0]", "'data'[0]", "Det første tegnet"),
          rad("s[-1]", "'data'[-1]", "Det siste tegnet"),
          rad("s[4]", "'data'[4]", "Den siste indeksen er 3"),
          rad("s[-4]", "'data'[-4]", "Fire bakfra er det første tegnet"),
          rad("s[-5]", "'data'[-5]", "Det finnes bare fire tegn"),
          rad("s[1.0]", "'data'[1.0]", "Indeksen må være int"),
          rad("s[1] == s[3]", "'data'[1] == 'data'[3]", "Begge er a"),
        ]}
      />
      <VanligFeil><code>s[1]</code> er det <i>andre</i> tegnet. Skriv indeksene over ordet når du løser oppgaver på papir.</VanligFeil>

      <ProvSelv svar={<>
        <Tegnrekke tekst="eksamen" />
        <KodeMedUtskrift kode={PROGRAM.tegnProv} />
        <p>Indeks 1 og −6 peker på det samme tegnet, k. <code>len(s) - 2</code> er 5, altså det nest siste tegnet.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.tegnProv} />
      </ProvSelv>
      <p className="itgk-merk">Tema 7.2 viser hvordan du henter ut flere tegn på en gang, og flere ting du kan gjøre med tekst.</p>
    </div>
  );
}
