import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";

// Tema 9.3: to løkker over et rutenett, den ytre over rader og den indre over kolonner.
export function TemaLokker() {
  return (
    <div className="itgk-tema">
      <p>For å se alle verdiene i et rutenett trenger du to løkker. Den ytre går gjennom radene, og den indre går gjennom kolonnene i den raden:</p>
      <KodeMedUtskrift kode={PROGRAM.lokker} />
      <Runder kode={PROGRAM.lokker} linje={4} variabler={["r", "k", "antall"]} />
      <p>Den indre løkken må være inni den ytre. Hvis du setter den utenfor, får du bare én rad, eller bare én kolonne.</p>
      <VanligFeil>Å bruke <code>len(m)</code> i begge løkker. Den indre må bruke <code>len(m[r])</code>.</VanligFeil>

      <h3>Når du ikke trenger tall</h3>
      <p>Hvis du bare vil ha verdiene, kan du gå gjennom radene og så verdiene i hver rad:</p>
      <KodeMedUtskrift kode={PROGRAM.verdier} />
      <Husk>Bruk tall (<code>range</code>) når du trenger plassen. Bruk verdiene direkte når du bare trenger innholdet.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.provLokker} />}>
        <p>Hva skrives ut? Følg løkkene og telleren.</p>
        <Kode kode={PROGRAM.provLokker} />
      </ProvSelv>
    </div>
  );
}
