import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

// Tema 6.8: standardverdier og navngitte argumenter.
export function TemaStandardverdier() {
  return (
    <div className="itgk-tema">
      <p>En parameter kan ha en verdi som brukes når kallet ikke gir noen. Det kalles en <b>standardverdi</b>:</p>
      <KodeMedUtskrift kode={PROGRAM.standard} />
      <p>Første kall gir bare ett argument. Da blir <code>hilsen</code> lik <code>"Hei"</code>. Andre kall gir to, og da brukes ikke standardverdien. <code>navn</code> har ingen standardverdi og må alltid være med.</p>

      <h3>Navngitte argumenter</h3>
      <p>I kallet kan du skrive navnet på parameteren. Da spiller ikke plassen noen rolle:</p>
      <KodeMedUtskrift kode={PROGRAM.navngitt} />
      <Tabell
        kolonner={["Kall", "belop", "rabatt", "frakt"]}
        rader={[
          [<code>pris(200)</code>, "200", "0 (standard)", "49 (standard)"],
          [<code>pris(200, 0.1)</code>, "200", "0.1", "49 (standard)"],
          [<code>pris(200, frakt=0)</code>, "200", "0 (standard)", "0"],
          [<code>pris(frakt=0, belop=200, rabatt=0.5)</code>, "200", "0.5", "0"],
        ]}
      />
      <p>Det tredje kallet viser hvorfor dette er nyttig. Du kan endre <code>frakt</code> uten å måtte skrive noe for <code>rabatt</code>.</p>
      <Husk>Python fordeler argumentene i tre steg: først etter plass, så etter navn, og til slutt fylles resten med standardverdier.</Husk>

      <h3>Når det går galt</h3>
      <KodeMedUtskrift kode={PROGRAM.mangler} />
      <p><code>belop</code> har ingen standardverdi, og kallet gir den ikke. Når du lager funksjonen, må parametrene med standardverdi stå <b>sist</b>:</p>
      <KodeMedUtskrift kode={PROGRAM.feilRekkefolge} />
      <p>Ellers kunne ikke Python vite om <code>hils("Ada")</code> mente navnet eller hilsenen. I kallet gjelder det samme: Argumenter uten navn må stå før dem med navn.</p>

      <h3>En bryter som slås på ved behov</h3>
      <p>Ofte brukes en parameter som er <code>False</code> til vanlig, og som endrer oppførselen når den er <code>True</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.bryter} />
      <p>Betingelsen på linje 4 krever begge deler: Bryteren må være på, <i>og</i> tallet må være negativt.</p>

      <h3>Du har brukt dette allerede</h3>
      <Tabell
        kolonner={["Kall", "Svar", "Parameteren"]}
        rader={[
          [<code>round(7.86)</code>, <Svar uttrykk="round(7.86)" utenType />, "uten antall desimaler blir det et heltall"],
          [<code>round(7.86, 1)</code>, <Svar uttrykk="round(7.86, 1)" utenType />, "ndigits er gitt etter plass"],
          [<code>sorted([3, 1, 2])</code>, <Svar uttrykk="sorted([3, 1, 2])" utenType />, "reverse er False som standard"],
          [<code>sorted([3, 1, 2], reverse=True)</code>, <Svar uttrykk="sorted([3, 1, 2], reverse=True)" utenType />, "reverse er gitt med navn"],
        ]}
      />
      <p><code>sep</code> og <code>end</code> i <code>print</code> er også navngitte argumenter med standardverdier: et mellomrom og et linjeskift.</p>
      <VanligFeil><code>frakt=0</code> i et kall er ikke en vanlig tilordning. Den lager ingen variabel i programmet ditt. Den sier bare hvilken parameter 0 skal gå til.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov4} />
        <Tabell
          kolonner={["Kall", "a", "b", "c", "Utregning"]}
          rader={[
            [<code>f(1)</code>, "1", "2", "3", "1 + 2 · 3"],
            [<code>f(1, 5)</code>, "1", "5", "3", "1 + 5 · 3"],
            [<code>f(1, c=10)</code>, "1", "2", "10", "1 + 2 · 10"],
            [<code>f(c=1, a=4)</code>, "4", "2", "1", "4 + 2 · 1"],
          ]}
        />
      </>}>
        <p>Hvilke fire tall skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
      <h3>Typehint: hva står det i funksjonshodet?</h3>
      <p>Du vil se funksjoner der det står et ekstra navn etter parameteren og en pil før kolonet, for eksempel <code>def summer(tall: list) -&gt; int:</code>. Det er typehint. <code>tall: list</code> sier at parameteren forventes å være en liste, og <code>-&gt; int</code> sier at funksjonen returnerer et heltall.</p>
      <p>Python bryr seg ikke om typehintene. Gir du en verdi av feil type, sier ikke Python fra med en gang. Feilen dukker først opp hvis koden senere gjør noe som ikke passer med typen. Hintene er først og fremst en beskrivelse for den som leser koden, og du må kunne lese dem.</p>
      <Husk><code>-&gt; list</code> betyr at funksjonen gir tilbake en liste. Parameteren <code>tall: list</code> skal være en liste når funksjonen kalles.</Husk>
    </div>
  );
}
