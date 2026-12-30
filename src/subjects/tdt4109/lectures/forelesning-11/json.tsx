import { SlaOpp, PyDok, Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Jsonvei } from "../shared/ordboker";
import { PROGRAM } from "./eksempler";

// Tema 11.10: JSON som tekst.
export function TemaJson() {
  return (
    <div className="itgk-tema">
      <p>En ordbok finnes bare så lenge programmet kjører. Skal du lagre den eller sende den til et annet program, må den gjøres om til tekst. <b>JSON</b> er en vanlig måte å skrive slike data som tekst på.</p>
      <SlaOpp><code>json.dumps</code> og <code>json.loads</code> står i <PyDok sti="library/json.html">json-modulen</PyDok>. Der står tabellen over hvilke Python-typer som blir til hva i JSON.</SlaOpp>
      <KodeMedUtskrift kode={PROGRAM.dumps} />
      <p>Utskriften ligner på en ordbok, men typen er <code>str</code>. <b>JSON er alltid tekst.</b> Derfor kan du ikke slå opp i den:</p>
      <KodeMedUtskrift kode={PROGRAM.tekstIndeks} />
      <p>Plass 0 er tegnet <code>{"{"}</code>, ikke det første paret.</p>

      <h3>Fra tekst til data</h3>
      <p><code>json.loads</code> leser teksten og bygger ordboken. Først da kan du slå opp:</p>
      <KodeMedUtskrift kode={PROGRAM.loads} />
      <p>Bokstaven <code>s</code> i <code>dumps</code> og <code>loads</code> står for «string». Uten <code>s</code> gjelder det en fil, og det er neste tema.</p>
      <Jsonvei />

      <h3>JSON er ikke Python</h3>
      <p>Skrivemåten ligner, men er strengere og litt annerledes:</p>
      <Tabell
        kolonner={["Python", "JSON", "Kommer tilbake som"]}
        rader={[
          [<code>'Ada'</code>, <code>"Ada"</code>, "str"],
          [<code>21</code>, <code>21</code>, "int"],
          [<code>2.5</code>, <code>2.5</code>, "float"],
          [<><code>True</code>, <code>False</code></>, <><code>true</code>, <code>false</code></>, "bool"],
          [<code>None</code>, <code>null</code>, "None"],
          [<code>[1, 2]</code>, <code>[1, 2]</code>, "list"],
          [<code>(1, 2)</code>, <code>[1, 2]</code>, "list, ikke tuppel"],
          [<code>{'{"a": 1}'}</code>, <code>{'{"a": 1}'}</code>, "dict"],
          [<code>{"{1: 2}"}</code>, <code>{'{"1": 2}'}</code>, "dict med tekst som nøkkel"],
          [<code>{"{1, 2}"}</code>, "går ikke", "TypeError"],
        ]}
      />
      <KodeMedUtskrift kode={PROGRAM.verdier} />
      <p>I JSON må tekst stå i <i>doble</i> anførselstegn. Enkle gir JSONDecodeError:</p>
      <KodeMedUtskrift kode={PROGRAM.loadsFeil} />

      <h3>Du får ikke alltid tilbake det samme</h3>
      <p>Nøkler blir alltid til tekst, og tupler blir til lister:</p>
      <KodeMedUtskrift kode={PROGRAM.rundtur} />
      <p>Dette gir lett feil svar uten feilmelding. Her er nøklene tekst, så <code>* 2</code> gjentar dem:</p>
      <KodeMedUtskrift kode={PROGRAM.nokkelTekst} />
      <p>Gjør nøkkelen om med <code>int</code> når du trenger tallet. Verdiene har beholdt typen sin.</p>
      <VanligFeil>Å skrive <code>true</code> i Python eller <code>True</code> i JSON. Det første gir NameError, det andre JSONDecodeError.</VanligFeil>
      <Husk><code>dumps</code>: data til tekst. <code>loads</code>: tekst til data. Regn bare med dataene.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.jsonProv9} />
        <p><code>a</code> er tekst, og mellomrommet teller med i lengden. <code>b</code> er en liste med to tall.</p>
      </>}>
        <p>Hvilken type har <code>a</code>, og hvilken har <code>b</code>? Hva skrives ut?</p>
        <Kode kode={PROGRAM.jsonProv9} />
      </ProvSelv>
    </div>
  );
}
