import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";
import { Kjor } from "./kjor";

// Tema 10.8: si fra om feil med raise.
export function TemaRaise() {
  return (
    <div className="itgk-tema">
      <p>Python vet ikke hva som er fornuftig i ditt program. Her setter noen inn et negativt beløp i banken, og det går helt fint:</p>
      <Kjor navn="stille" />
      <p>Funksjonen bør nekte. Med <code>raise</code> lager du unntaket selv:</p>
      <Kjor navn="raise" />
      <p><code>raise</code> avslutter funksjonen med en gang, akkurat som <code>return</code>. Forskjellen er at den ikke gir noe svar. I stedet stopper programmet, hvis ingen fanger feilen. Teksten i parentesen er meldingen den som leser får se.</p>

      <h3>Den som kaller, bestemmer</h3>
      <p>Funksjonen sier <i>at</i> noe er galt. Koden som kaller den, bestemmer hva som skal skje da:</p>
      <Kjor navn="raiseFanget" />
      <p>Feilen oppstår på linje 3, inne i funksjonen. Python går ut av funksjonen og tilbake til linjen med kallet. Den står i en <code>try</code>, så <code>except</code> tar over. <code>saldo</code> beholder verdien sin, for tilordningen på linje 9 ble aldri ferdig.</p>
      <Sporing kode={PROGRAM.raiseFanget} utenKode />

      <h3>Velg feiltype</h3>
      <Tabell
        kolonner={["Type", "Bruk den når"]}
        rader={[
          [<code>ValueError</code>, "argumentet har en verdi som ikke går"],
          [<code>TypeError</code>, "argumentet er av feil type"],
          [<code>KeyError</code>, "noe som slås opp, finnes ikke"],
          [<code>RuntimeError</code>, "argumentet er greit, men det passer ikke nå"],
        ]}
      />
      <p>På eksamen står typen i oppgaven. Funksjonen under har to regler og én feiltype til hver:</p>
      <Kjor navn="meldPaa" />
      <p>Legg merke til rekkefølgen: <b>Alle sjekkene står først, og endringen kommer til slutt.</b> Er noe galt, er listen urørt.</p>

      <h3>Unntak eller <code>None</code>?</h3>
      <p>Begge deler kan si at det ikke finnes noe svar. <code>None</code> passer når det er en vanlig situasjon, for eksempel at et søk ikke gir treff. <code>raise</code> passer når kallet aldri burde vært gjort. Står det i oppgaven hva du skal gjøre, gjør du det.</p>
      <VanligFeil><code>return ValueError("…")</code> stopper ingenting. Da er unntaket bare en verdi som returneres. Det må stå <code>raise</code>. Å skrive <code>print("Feil")</code> stopper heller ikke funksjonen.</VanligFeil>
      <Husk>Sjekk først, <code>raise</code> ved feil, og gjør endringen til slutt.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov8" />
        <p><code>rom(14)</code> bruker <code>raise</code>. Feilen fanges ikke i <code>rom</code>, men i <code>etasje</code>, som kalte den. <code>etasje("x")</code> gir meldingen fra <code>int</code>, for det er også en ValueError.</p>
      </>}>
        <p>Hva skrives ut? Hva ville <code>etasje("x")</code> gitt?</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
    </div>
  );
}
