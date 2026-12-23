import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, forklaring: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, forklaring];

// Tema 3.7: like tekster, store og små bokstaver, og rekkefølge.
export function TemaTeksttester() {
  return (
    <div className="itgk-tema">
      <p>To tekster er like bare når hvert eneste tegn er likt. Store og små bokstaver er ulike tegn:</p>
      <KodeMedUtskrift kode={PROGRAM.storLiten} />
      <p>Brukeren mente ja, men programmet stopper. Løsningen er å gjøre om svaret til små bokstaver før du sammenligner:</p>
      <KodeMedUtskrift kode={PROGRAM.lower} />
      <p><code>.lower()</code> gir teksten med små bokstaver, og <code>.upper()</code> med store. En slik funksjon, som skrives med punktum etter verdien, kalles en <b>metode</b>.</p>
      <p>Metoden lager en <i>ny</i> tekst. Den gamle er uendret til du lagrer svaret:</p>
      <Sporing kode={PROGRAM.lowerUendret} />

      <h3>Finnes teksten inni?</h3>
      <p><code>in</code> spør om en tekst er en del av en annen:</p>
      <KodeMedUtskrift kode={PROGRAM.inni} />
      <p>Tegnene må stå etter hverandre. Det motsatte skrives <code>not in</code>.</p>

      <h3>Hvilken tekst kommer først?</h3>
      <p>Med <code>&lt;</code> og <code>&gt;</code> spør du om alfabetisk rekkefølge. «Mindre» betyr «kommer før»:</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Hvorfor"]}
        rader={[
          rad("'eple' < 'pære'", "e kommer før p"),
          rad("'sol' < 'ski'", "s er lik, men o kommer etter k"),
          rad("'sol' < 'solskinn'", "Alt er likt, og den korteste kommer først"),
          rad("'Ås' < 'by'", "Å har høyere nummer enn alle bokstavene fra a til z"),
          rad("'Zoo' < 'ape'", "Store bokstaver kommer før små"),
        ]}
      />
      <p>Python sammenligner det første tegnet i hver tekst. Er de like, går den til det neste. Den første forskjellen avgjør.</p>

      <h3>Hvorfor kommer Z før a?</h3>
      <p>Alle tegn har et fast nummer i en liste som heter Unicode. Det er numrene som sammenlignes. <code>ord</code> gir nummeret til et tegn, og <code>chr</code> gir tegnet til et nummer:</p>
      <KodeMedUtskrift kode={PROGRAM.unicode} />
      <p>Alle de store bokstavene fra A til Z har lavere numre enn de små. Tegnene æ, ø og å kommer etter begge gruppene. Du trenger ikke å huske numrene, bare rekkefølgen: sifre, store bokstaver, små bokstaver, og så de norske bokstavene. Innbyrdes står ikke æ, ø og å i alfabetisk rekkefølge i Unicode.</p>
      <Husk>Tekst sammenlignes tegn for tegn. Bruk <code>.lower()</code> på begge sider når store og små bokstaver skal regnes som like.</Husk>

      <h3>Tall som tekst</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Hvorfor"]}
        rader={[
          rad("10 < 9", "Tall sammenlignes etter størrelse"),
          rad("'10' < '9'", "Tegnet 1 kommer før tegnet 9"),
          rad("int('10') < int('9')", "Nå er det tall igjen"),
        ]}
      />
      <VanligFeil>Leser du inn to tall med <code>input()</code> og sammenligner dem uten <code>int()</code>, får du ingen feilmelding. Du får bare feil svar noen ganger.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov7} />
        <p>B har lavere nummer enn b. «fjell» og «fjord» er like frem til e og o. «hav» er begynnelsen på «havn», så den korteste kommer først. Til slutt sammenlignes tegnene 9 og 1.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
      <LectureFold title="Flere spørsmål til en tekst" tag="Kan slå opp" ownTag>
        <Tabell
          kolonner={["Uttrykk", "Svar", "Spørsmålet"]}
          rader={[
            rad("'rapport.pdf'.endswith('.pdf')", "Slutter teksten slik?"),
            rad("'TDT4109'.startswith('TDT')", "Begynner teksten slik?"),
            rad("'4109'.isdigit()", "Er alle tegnene sifre?"),
            rad("'abc1'.isalpha()", "Er alle tegnene bokstaver?"),
          ]}
        />
      </LectureFold>
    </div>
  );
}
