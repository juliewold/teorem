import { KodeMedUtskrift } from "../shared/kode";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 1.2: de fire grunnleggende typene, én om gangen.
export function TemaTyper() {
  return (
    <div className="itgk-tema">
      <p>Tall og tekst er eksempler på <b>verdier</b>. Alle verdier i Python har en <b>type</b>, som sier hva slags verdi det er. I denne forelesningen trenger du fire typer.</p>

      <h3>Heltall og flyttall</h3>
      <KodeMedUtskrift kode={PROGRAM.tall} />
      <p><code>42</code> er et heltall. Typen heter <b>int</b>, fra det engelske <i>integer</i>.</p>
      <p><code>42.0</code> er et flyttall, altså et tall med desimaldel. Typen heter <b>float</b>. Punktumet er nok til at det blir et flyttall, selv om desimalen er 0.</p>

      <h3>Tekst</h3>
      <KodeMedUtskrift kode={PROGRAM.tekst} />
      <p>Tekst står mellom anførselstegn. Typen heter <b>str</b>, fra <i>string</i>, og på norsk sier vi også <i>streng</i>. Derfor er <code>"42"</code> tekst, selv om den bare består av sifre.</p>

      <h3>Sant og usant</h3>
      <p>Du kan spørre Python om noe stemmer. <code>&gt;</code> betyr «større enn», og <code>&lt;</code> betyr «mindre enn». Her spør vi om 3 er større enn 2, og om 3 er mindre enn 2:</p>
      <KodeMedUtskrift kode={PROGRAM.sant} />
      <p>Svaret er enten <code>True</code> (sant) eller <code>False</code> (usant). Typen heter <b>bool</b>, og den har bare disse to verdiene. De skrives med stor forbokstav og uten anførselstegn. Vi går grundig gjennom sammenligning i forelesning 3.</p>

      <h3>Slik kjenner du dem igjen</h3>
      <Tabell
        kolonner={["Type", "Hva det er", "Eksempler", "Kjennetegn"]}
        rader={[
          [<b>int</b>, "Heltall", <><Svar uttrykk="42" utenType />, <Svar uttrykk="-3" utenType /></>, "Bare sifre, eventuelt minus foran"],
          [<b>float</b>, "Flyttall", <><Svar uttrykk="3.5" utenType />, <Svar uttrykk="42.0" utenType /></>, "Punktum (eller e, se under)"],
          [<b>str</b>, "Tekst", <><Svar uttrykk="'hei'" utenType />, <Svar uttrykk="'42'" utenType /></>, "Anførselstegn rundt"],
          [<b>bool</b>, "Sannhetsverdi", <><Svar uttrykk="True" utenType />, <Svar uttrykk="False" utenType /></>, "Bare disse to ordene"],
        ]}
      />
      <Husk>Skrivemåten avgjør typen, ikke hva verdien ligner på.</Husk>

      <h3>Hvorfor typen betyr noe</h3>
      <p>Tegnet <code>*</code> betyr gange. Her ganger vi tre verdier som ligner på hverandre, hver for seg med 3:</p>
      <KodeMedUtskrift kode={PROGRAM.gange} />
      <p>Heltallet gir et heltall, og flyttallet gir et flyttall. Teksten blir gjentatt tre ganger. Typen bestemmer altså hva Python gjør.</p>

      <h3>Spør Python om typen</h3>
      <p>Funksjonen <code>type()</code> gir typen til en verdi. Ordet <i>class</i> i utskriften kan du lese som «type».</p>
      <KodeMedUtskrift kode={PROGRAM.type} />

      <h3>Slik skriver du tall</h3>
      <Tabell
        kolonner={["På papir", "I Python", "Regel"]}
        rader={[
          ["3,5", <code>3.5</code>, "Punktum, ikke komma"],
          ["10 000", <code>10000</code>, "Ingen mellomrom"],
          ["2,5 · 10⁶", <code>2.5e6</code>, "e betyr «ganger 10 opphøyd i»"],
          ["4 · 10⁻³", <code>4e-3</code>, "Tall med e er alltid float"],
        ]}
      />
      <VanligFeil>Skriver du <code>3,5</code>, leser Python to tall, 3 og 5. Du får ingen feilmelding, men heller ikke tallet du mente.</VanligFeil>

      <h3>Slik skriver du tekst</h3>
      <p>Enkle og doble anførselstegn virker likt, men du må avslutte med samme tegn som du startet med. Skal det stå anførselstegn inne i teksten, bruker du den andre typen utenpå:</p>
      <KodeMedUtskrift kode={PROGRAM.anforsel} />
      <p>De ytterste anførselstegnene viser hvor teksten starter og slutter. De er ikke en del av teksten, så <code>print</code> viser dem ikke.</p>

      <ProvSelv svar={
        <Tabell kolonner={["Verdi", "Type", "Hvorfor"]} rader={[
          [<code>-8</code>, "int", "Heltall med minus foran"],
          [<code>"3.14"</code>, "str", "Anførselstegn rundt"],
          [<code>1e2</code>, "float", "Tallet har e. Verdien er 100.0"],
          [<code>False</code>, "bool", "Uten anførselstegn"],
          [<code>'False'</code>, "str", "Med anførselstegn"],
        ]} />
      }>
        <p>Hvilken type har <code>-8</code>, <code>"3.14"</code>, <code>1e2</code>, <code>False</code> og <code>'False'</code>?</p>
      </ProvSelv>
    </div>
  );
}
