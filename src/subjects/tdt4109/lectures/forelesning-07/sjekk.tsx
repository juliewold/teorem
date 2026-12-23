import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const ja = (tekst: string, forklaring: string, a: string, b: string, c: string) => [<code>{tekst}</code>, <Svar uttrykk={a} utenType />, <Svar uttrykk={b} utenType />, <Svar uttrykk={c} utenType />, forklaring];

// Tema 7.5: spør hva slags tegn teksten har.
export function TemaSjekk() {
  return (
    <div className="itgk-tema">
      <p><code>int("fire")</code> stopper programmet. Med <code>isdigit</code> kan du sjekke teksten først:</p>
      <KodeMedUtskrift kode={PROGRAM.siffer} />
      <p>Slike metoder starter med <code>is</code> og gir <code>True</code> eller <code>False</code>. De krever at <b>alle</b> tegnene passer, og at teksten ikke er tom:</p>
      <Tabell
        kolonner={["Tekst", <code>isdigit</code>, <code>isalpha</code>, <code>isalnum</code>, "Hvorfor"]}
        rader={[
          ja("'42'", "Bare siffer", "'42'.isdigit()", "'42'.isalpha()", "'42'.isalnum()"),
          ja("'blå'", "Bare bokstaver", "'blå'.isdigit()", "'blå'.isalpha()", "'blå'.isalnum()"),
          ja("'B12'", "Bokstav og siffer", "'B12'.isdigit()", "'B12'.isalpha()", "'B12'.isalnum()"),
          ja("'to ord'", "Mellomrom er ingen av delene", "'to ord'.isdigit()", "'to ord'.isalpha()", "'to ord'.isalnum()"),
          ja("'-42'", "Minustegnet er ikke et siffer", "'-42'.isdigit()", "'-42'.isalpha()", "'-42'.isalnum()"),
          ja("'3.5'", "Punktumet er ikke et siffer", "'3.5'.isdigit()", "'3.5'.isalpha()", "'3.5'.isalnum()"),
          ja("''", "Tom tekst gir alltid False", "''.isdigit()", "''.isalpha()", "''.isalnum()"),
        ]}
      />
      <p><code>isupper</code> og <code>islower</code> spør på samme måte om store og små bokstaver.</p>
      <VanligFeil><code>isdigit</code> sier nei til negative tall og desimaltall, selv om <code>float("-3.5")</code> virker.</VanligFeil>

      <h3>Sjekk hver del for seg</h3>
      <p>En kode skal ha to bokstaver og fire siffer. Del teksten med slicing, og spør om hver del:</p>
      <KodeMedUtskrift kode={PROGRAM.kode} />
      <p>Lengden sjekkes først. Da vet du at begge delene har riktig antall tegn.</p>

      <h3>Finnes det minst ett?</h3>
      <p><code>isdigit</code> på hele teksten spør om <i>alle</i> tegnene. Vil du vite om det finnes <i>minst ett</i> siffer, må du gå gjennom tegnene:</p>
      <KodeMedUtskrift kode={PROGRAM.minstEtt} />
      <p>Det første sifferet avgjør svaret, så <code>return True</code> står inne i løkken. <code>False</code> kan du først svare når alle tegnene er sjekket. Derfor står den etter løkken. Her er feilen de fleste gjør:</p>
      <KodeMedUtskrift kode={PROGRAM.forTidlig} />
      <p>Med <code>else</code> svarer funksjonen allerede etter det første tegnet.</p>
      <Husk>«Minst ett»: <code>return True</code> i løkken, <code>return False</code> etter. «Alle»: omvendt.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov5} />
        <p>Det andre passordet mangler stor bokstav. Det tredje har både siffer og stor bokstav, men er for kort.</p>
      </>}>
        <p>Hva skrives ut, og hvorfor?</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
    </div>
  );
}
