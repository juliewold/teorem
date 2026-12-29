import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 6.6: lese og endre variabler utenfor funksjonen.
export function TemaGlobale() {
  return (
    <div className="itgk-tema">
      <p>En variabel som er laget i hovedprogrammet, er <b>global</b>. En funksjon kan <i>lese</i> den:</p>
      <KodeMedUtskrift kode={PROGRAM.lese} />
      <p><code>MVA</code> får ingen verdi inne i funksjonen. Da leter Python utenfor og finner 0.25. Store bokstaver er en vane mange har for verdier som aldri skal endres. Slike faste verdier er den vanligste gode bruken av globale variabler.</p>

      <h3>En tilordning lager en lokal variabel</h3>
      <Sporing kode={PROGRAM.lagerLokal} />
      <p>Linje 4 endrer ikke den globale <code>poeng</code>. Den lager en ny, lokal variabel med samme navn. Den globale er fortsatt 10 etterpå.</p>

      <h3>Hvorfor gir dette feil?</h3>
      <KodeMedUtskrift kode={PROGRAM.ubundet} />
      <p>Python bestemmer hva som er lokalt ut fra <b>hele</b> funksjonen, før den kjøres. <code>poeng += 5</code> er en tilordning, så <code>poeng</code> er lokal i hele <code>gi_bonus</code>. Men <code>+=</code> må lese den gamle verdien først, og den lokale variabelen har ingen verdi ennå.</p>
      <Tabell
        kolonner={["Inne i funksjonen", "Hva skjer med den globale?"]}
        rader={[
          [<code>print(poeng)</code>, "Den leses. Dette går fint"],
          [<code>poeng = 99</code>, "Ingenting. Det lages en lokal variabel"],
          [<code>poeng += 5</code>, <><code>UnboundLocalError</code></>],
          [<><code>global poeng</code> og så <code>poeng += 5</code></>, "Den endres"],
        ]}
      />

      <h3><code>global</code></h3>
      <p>Med <code>global</code> sier du at funksjonen skal bruke variabelen utenfor:</p>
      <Sporing kode={PROGRAM.medGlobal} />
      <p>Det virker, men det er sjelden lurt. Kallet <code>gi_bonus()</code> avslører ikke at <code>poeng</code> blir endret. I et stort program blir det vanskelig å finne ut hvem som endret hva.</p>

      <h3>Bedre: inn som argument, ut med <code>return</code></h3>
      <KodeMedUtskrift kode={PROGRAM.medRetur} />
      <p>Nå viser linje 5 nøyaktig hva som skjer. Funksjonen kan også brukes på andre variabler og er lett å teste.</p>
      <Husk>Send inn det funksjonen trenger, og returner det den finner ut. Bruk <code>global</code> bare når oppgaven ber om det.</Husk>
      <VanligFeil>Det er lett å glemme å ta imot svaret. Skriver du bare <code>med_bonus(poeng)</code>, regnes 15 ut og kastes. <code>poeng</code> er fortsatt 10.</VanligFeil>

      <ProvSelv svar={<>
        <p>Kallet <code>f(b)</code> sender inn 2. Funksjonen endrer bare sin egen <code>a</code> og <code>b</code>.</p>
        <SporingSvar kode={PROGRAM.prov2} />
      </>}>
        <p>Hvilke tre tall skrives ut?</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
    </div>
  );
}
