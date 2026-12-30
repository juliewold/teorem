import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Metoder } from "../shared/samlinger";
import { Utregning } from "../shared/utregning";
import { Svar } from "../shared/verdier";
import { METODER, PROGRAM } from "./eksempler";

// Tema 7.5: en metode på en tekst gir en ny tekst.
export function TemaMetoder() {
  return (
    <div className="itgk-tema">
      <p>Hva skrives ut her?</p>
      <KodeMedUtskrift kode={PROGRAM.glemt} />
      <p><code>s.upper()</code> lager en ny tekst med store bokstaver. Men ingen tar vare på den, og <code>s</code> er den samme som før. Du må gi svaret et navn:</p>
      <KodeMedUtskrift kode={PROGRAM.husket} />
      <p>Dette er det motsatte av listemetodene i forelesning 8. <code>liste.sort()</code> endrer listen og gir <code>None</code>. En tekstmetode endrer aldri teksten, og gir alltid et svar.</p>
      <SlaOpp>Metodene på tekst står under <PyDok sti="library/stdtypes.html#string-methods">strengmetoder</PyDok>. Sjekk der hva metoden gir tilbake, før du bruker den.</SlaOpp>
      <VanligFeil>Å skrive <code>s.replace("a", "b")</code> alene på en linje. Skriv <code>s = s.replace("a", "b")</code>.</VanligFeil>

      <h3>Store og små bokstaver</h3>
      <p>Den andre kolonnen viser at <code>s</code> er uendret etter hvert kall. Her er <code>s = "God Dag"</code>:</p>
      <Metoder navn="s" start={METODER.form.start} kall={METODER.form.kall} />

      <h3>Fjern tegn i endene, eller overalt</h3>
      <p><code>strip</code> fjerner bare i <i>endene</i>. Uten noe i parentesen fjerner den mellomrom og linjeskift. Med en tekst i parentesen fjerner den tegnene som står i den, men også bare i endene. <code>replace</code> bytter overalt.</p>
      <Metoder navn="s" start={METODER.rens.start} kall={METODER.rens.kall} />

      <h3>Bytt ut med replace</h3>
      <KodeMedUtskrift kode={PROGRAM.byttAlle} />
      <p>Alle treffene byttes ut, ikke bare det første. Bytter du med en tom tekst, blir tegnene borte. Finnes ikke teksten du leter etter, får du den samme teksten tilbake uten feil.</p>

      <h3>Flere metoder etter hverandre</h3>
      <p>Svaret fra en brukers tastatur er sjelden helt rent. Her vaskes det i tre steg:</p>
      <Sporing kode={PROGRAM.rens} />
      <p>Siden hver metode gir en ny tekst, kan den neste metoden stå rett etter. Python regner fra venstre:</p>
      <Utregning uttrykk={"'  Ja!  '.strip().strip('!').lower()"} />
      <Husk>Tekstmetoder gir en ny tekst. Ta vare på svaret med <code>s = s.metode()</code>.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov3} />
        <p>Linje 3 lager teksten <code>'Kanan'</code>, men svaret forsvinner. <code>s</code> har beholdt den store B-en hele veien.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
      <LectureFold title="Flere metoder på funksjonsarket" tag="Kan slå opp" ownTag>
        <Tabell
          kolonner={["Uttrykk", "Svar", "Hva den gjør"]}
          rader={[
            [<code>"hei".center(9, "*")</code>, <Svar uttrykk={'"hei".center(9, "*")'} />, "Fyller på begge sider til teksten er 9 tegn"],
            [<code>{'"a\\nb".splitlines()'}</code>, <Svar uttrykk={'"a\\nb".splitlines()'} />, "Deler på linjeskift"],
          ]}
        />
        <p><code>{'"{} er {} år".format(navn, alder)'}</code> er en eldre måte å sette verdier inn i tekst på. Du så den vanlige måten, f-strenger, i forelesning 2. <code>format</code> setter verdiene inn der krøllparentesene står, i samme rekkefølge.</p>
      </LectureFold>
    </div>
  );
}
