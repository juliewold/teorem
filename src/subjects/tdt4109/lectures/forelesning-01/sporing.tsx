import { Forutsi } from "../shared/aktiv";
import { Husk } from "../shared/innhold";
import { Kodesporing, Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 1.3: følge et program for hånd. Metoden er den samme som i tema 1.2, bare med flere linjer.
export function TemaSporing() {
  return (
    <div className="itgk-tema">
      <p>På eksamen skal du finne svaret uten å kjøre koden. Da gjør du jobben til Python selv, med sporingstabellen fra forrige tema.</p>
      <Sporing kode={PROGRAM.sporing1} />
      <p>Linje 2 gir <code>y</code> verdien 2, fordi <code>x - 4</code> er 2. På linje 3 bruker <code>x</code> verdien 6 fra raden over, og får 8. Utskriften viser verdiene som står i siste rad.</p>

      <h3>Prøv selv</h3>
      <Forutsi
        sporsmal="1. Hva skrives ut?"
        kode={PROGRAM.sporingProv1}
        valg={[
          { linjer: ["9 2"], forklaring: <>Riktig. Linje 2 gir <code>b</code> verdien 6. Linje 3 bruker den og gir <code>a</code> verdien 9. Linje 4 gir <code>b</code> verdien 2.</> },
          { linjer: ["9 6"], forklaring: <>Linje 4 endrer <code>b</code>. Den siste verdien er 2, ikke 6.</> },
          { linjer: ["3 6"], forklaring: <><code>a</code> får en ny verdi på linje 3, så den er ikke 3 lenger.</> },
          { linjer: ["6 2"], forklaring: <><code>a</code> får verdien 9 på linje 3, ikke 6.</> },
        ]}
      />
      <Forutsi
        sporsmal="2. Hva skrives ut?"
        kode={PROGRAM.sporingProv2}
        valg={[
          { linjer: ["8 1"], forklaring: <>Riktig. Linje 4 bruker den nye <code>t</code>, som er 8, og den gamle <code>u</code>, som er 7. Det gir 1.</> },
          { linjer: ["8 7"], forklaring: <>Linje 4 endrer <code>u</code>. Etter linje 4 er den 1.</> },
          { linjer: ["10 7"], forklaring: <><code>t</code> endres på linje 3, og er 8 etter det.</> },
          { linjer: ["8 8"], forklaring: <><code>u</code> blir ikke lik <code>t</code>. Linje 4 gir <code>u</code> verdien 8 - 7, som er 1.</> },
        ]}
      />
      <p>Kontroller svaret steg for steg:</p>
      <Kodesporing kode={PROGRAM.sporingProv2} />

      <Husk>Når du er usikker, skriv hele tabellen. Det tar lengre tid, men det er metoden du bruker på eksamen.</Husk>
    </div>
  );
}
