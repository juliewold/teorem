import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 4.1: gi en variabel en ny verdi ut fra den gamle.
export function TemaOppdater() {
  return (
    <div className="itgk-tema">
      <p>En løkke gjentar kode. For at noe skal skje i hver runde, må en variabel endre seg. Derfor begynner vi med å endre en variabel ut fra verdien den har:</p>
      <Sporing kode={PROGRAM.okning} />
      <p>Python regner alltid ut høyre side først. På linje 2 er <code>poeng</code> fortsatt 10, så høyre side blir 15. Etterpå får <code>poeng</code> den nye verdien. I matematikk er <i>x = x + 5</i> umulig. I Python betyr det «gi x en ny verdi, som er fem mer enn den gamle».</p>

      <h3>Kortformen <code>+=</code></h3>
      <p>Dette gjøres så ofte at det har fått en egen skrivemåte:</p>
      <KodeMedUtskrift kode={PROGRAM.kortform} />
      <p><code>poeng += 5</code> betyr det samme som <code>poeng = poeng + 5</code>. Alle regneoperatorene har en slik form:</p>
      <Sporing kode={PROGRAM.alleOperatorer} />
      <p>Legg merke til at hver linje bygger på resultatet fra linjen over. Det er akkurat det en løkke skal utnytte.</p>

      <h3>Hele høyre side regnes ut først</h3>
      <KodeMedUtskrift kode={PROGRAM.helehoyre} />
      <p>Svaret er 50, ikke 23. Python regner ut 2 + 3 og ganger så <code>x</code> med 5. <code>x *= 2 + 3</code> betyr altså <code>x = x * (2 + 3)</code>.</p>

      <h3>Det virker også med tekst</h3>
      <KodeMedUtskrift kode={PROGRAM.medTekst} />
      <p>Her skjøter <code>+=</code> tekst bakerst. Slik kan du bygge en tekst bit for bit.</p>

      <h3>Variabelen må finnes fra før</h3>
      <KodeMedUtskrift kode={PROGRAM.finnesIkke} />
      <p>Python prøver å lese den gamle verdien av <code>besok</code>, men den finnes ikke. Gi variabelen en startverdi først, for eksempel <code>besok = 0</code>.</p>
      <Husk><code>x += 1</code> leser den gamle verdien, regner, og lagrer den nye. Derfor må <code>x</code> ha en verdi før linjen kjøres.</Husk>
      <VanligFeil>Rekkefølgen på tegnene betyr noe. <code>x =+ 5</code> er lov, men betyr <code>x = 5</code>. Da er den gamle verdien borte, og Python sier ikke fra.</VanligFeil>

      <ProvSelv svar={<>
        <p>På linje 4 er <code>a</code> allerede 9. Derfor blir <code>b</code> 2 · 9 = 18, ikke 2 · 7. At <code>a</code> endres på linje 5, påvirker ikke <code>b</code>.</p>
        <SporingSvar kode={PROGRAM.prov1} />
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
      <h3>Oversikt</h3>
      <Tabell
        kolonner={["Kortform", "Betyr", "Brukes ofte til"]}
        rader={[
          [<code>x += y</code>, <code>x = x + y</code>, "telle opp, summere, bygge tekst"],
          [<code>x -= y</code>, <code>x = x - y</code>, "telle ned"],
          [<code>x *= y</code>, <code>x = x * y</code>, "prosentvis vekst, produkter"],
          [<code>x /= y</code>, <code>x = x / y</code>, "halvere, svaret blir float"],
          [<code>x //= y</code>, <code>x = x // y</code>, "fjerne det siste sifferet i et heltall"],
          [<code>x %= y</code>, <code>x = x % y</code>, "beholde resten"],
        ]}
      />
    </div>
  );
}
