import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { TELL_BOKSTAVER } from "./oppgaver";

// Tema 10.3: get, in og telling.
export function TemaMangler() {
  return (
    <div className="itgk-tema">
      <p>Ofte vet du ikke om nøkkelen finnes. <code>get</code> slår opp uten å stoppe programmet. Du sier selv hva svaret skal være når nøkkelen mangler:</p>
      <KodeMedUtskrift kode={PROGRAM.get} />
      <p>Uten en reserveverdi blir svaret <code>None</code>. Den siste linjen viser at <code>get</code> bare leser. Den setter ikke inn noe.</p>
      <p>Skal du gjøre noe helt annet når nøkkelen mangler, er <code>if</code> tydeligere:</p>
      <KodeMedUtskrift kode={PROGRAM.sjekk} />

      <h3>Tell hvor mange det er av hver</h3>
      <p>Dette er det viktigste mønsteret i forelesningen. Nøkkelen er det du teller, og verdien er antallet. Første gang du møter en bokstav, finnes den ikke i ordboken ennå:</p>
      <Runder kode={PROGRAM.tell} linje={2} variabler={["tegn", "antall"]} />
      <p>Med <code>get</code> blir de fire linjene til én. «Hent det gamle antallet, eller 0, og legg til 1»:</p>
      <KodeMedUtskrift kode={PROGRAM.tellGet} />
      <p>Det samme mønsteret summerer. Bytt 1 med det som skal legges til:</p>
      <KodeMedUtskrift kode={PROGRAM.summer} />
      <Tabell
        kolonner={["Uttrykk", "Nøkkelen finnes", "Nøkkelen mangler"]}
        rader={[[<code>d[k]</code>, "verdien", "KeyError"], [<code>d.get(k)</code>, "verdien", "None"], [<code>d.get(k, 0)</code>, "verdien", "0"], [<code>k in d</code>, "True", "False"]]}
      />
      <VanligFeil><code>d.get(k, 0) + 1</code> alene endrer ingenting. Du må lagre svaret: <code>d[k] = d.get(k, 0) + 1</code>.</VanligFeil>
      <Husk>Telle: <code>d[k] = d.get(k, 0) + 1</code>. Skriv den til den sitter.</Husk>

      <h3>Start alle nøklene med samme verdi</h3>
      <p>Vil du ha en nøkkel for hvert element før du teller, kan du bruke <code>dict.fromkeys(nøkler, startverdi)</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.fromkeys} />
      <VanligFeil>Startverdien er det samme objektet for alle nøklene. Med tall og tekst går det bra, for de kan ikke endres. Med en liste får alle nøklene den samme listen, og <code>append</code> legger til i alle sammen.</VanligFeil>

      <KodeOppgave oppgave={TELL_BOKSTAVER} />

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov3} linje={2} variabler={["ordet", "d"]} />
        <KodeMedUtskrift kode={PROGRAM.prov3} />
      </>}>
        <p>Hva er <code>d</code> etter løkken, og hva skrives ut?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
    </div>
  );
}
