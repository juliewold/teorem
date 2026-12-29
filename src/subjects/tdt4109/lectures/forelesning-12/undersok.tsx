import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { VOKSER } from "./oppgaver";

// Tema 12.12: undersøk en matematisk funksjon i en liste med x-verdier.
export function TemaUndersok() {
  return (
    <div className="itgk-tema">
      <p>Funksjoner som parameter brukes ofte til matematikk: Du får en funksjon <code>f</code> og en liste med x-verdier, og skal svare på noe om <code>f</code>. Du trenger ikke vite formelen. Du kan bare regne ut <code>f(x)</code> i punktene.</p>
      <KodeMedUtskrift kode={PROGRAM.tabell} />
      <p>Verdiene går ned til −4 og så opp igjen. Hvordan kan en funksjon finne ut det?</p>

      <h3>Gjelder det i alle punktene?</h3>
      <p>Er <code>f</code> større enn <code>g</code> overalt? Let etter ett punkt der det <i>ikke</i> stemmer:</p>
      <KodeMedUtskrift kode={PROGRAM.overalt} />
      <p>I <i>x</i> = 1 er begge 2, så den andre listen gir False. Mønsteret er det samme som i forelesning 6: <code>return False</code> i løkken, <code>return True</code> etter.</p>

      <h3>Sammenlign med neste punkt</h3>
      <p>Om <code>f</code> synker, kan du ikke se i ett punkt. Du må sammenligne to som ligger ved siden av hverandre:</p>
      <KodeMedUtskrift kode={PROGRAM.synker} />
      <Runder kode={PROGRAM.synkerSpor} linje={5} variabler={["i", "naa", "neste", "synker"]} utenKode />
      <p>Med fire punkter er det tre sammenligninger. Derfor <code>range(len(x_verdier) - 1)</code>. Uten <code>- 1</code> prøver den siste runden å hente et punkt som ikke finnes:</p>
      <KodeMedUtskrift kode={PROGRAM.synkerFeil} />

      <KodeOppgave oppgave={VOKSER} />

      <h3>Tell krysninger</h3>
      <p>To grafer krysser hverandre når <code>f</code> er størst i ett punkt og ikke i det neste, eller omvendt. Spørsmålet «er <code>f</code> størst?» skal altså få <i>ulikt</i> svar i de to punktene:</p>
      <KodeMedUtskrift kode={PROGRAM.krysser} />
      <p><code>!=</code> mellom to sannhetsverdier betyr «ulikt svar». Det er kortere enn å skrive begge mulighetene med <code>or</code>.</p>

      <h3>Lengste strekning</h3>
      <p>Hvor mange timer på rad var det over 5 grader? Da trengs to tellere: strekningen du er i <b>nå</b>, og den <b>beste</b> til nå.</p>
      <KodeMedUtskrift kode={PROGRAM.lengst} />
      <Runder kode={PROGRAM.lengstSpor} linje={4} variabler={["v", "naa", "best"]} utenKode />
      <p><code>best</code> oppdateres med en gang <code>naa</code> blir større. Da er svaret riktig også når den lengste strekningen går helt til slutten.</p>
      <Tabell
        kolonner={["Spørsmål", "Løkke", "Trenger"]}
        rader={[
          ["gjelder det overalt?", <code>for x in x_verdier</code>, "return False ved første brudd"],
          ["hvor er den størst?", <code>for x in x_verdier</code>, "beste x til nå"],
          ["synker den?", <code>range(len(x_verdier) - 1)</code>, "punkt i og i + 1"],
          ["topp eller bunn?", <code>range(1, len(x_verdier) - 1)</code>, "punkt i − 1, i og i + 1"],
        ]}
      />
      <VanligFeil>Å sammenligne x-verdiene i stedet for funksjonsverdiene. <code>x_verdier[i]</code> er <i>hvor</i>. <code>f(x_verdier[i])</code> er <i>hvor høyt</i>.</VanligFeil>
      <Husk>To naboer: stopp ett hakk før. Naboer på begge sider: start på 1 også.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov12} />
        <p><code>storst_ved</code> gir <i>x</i>-verdien der <code>f</code> er størst, ikke hvor stor den er. <code>f(3)</code> er 9. I det andre kallet er −7 og 7 like gode, og <code>&gt;</code> beholder den første.</p>
      </>}>
        <p>Gir funksjonen en x-verdi eller en funksjonsverdi? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov12} />
      </ProvSelv>
    </div>
  );
}
