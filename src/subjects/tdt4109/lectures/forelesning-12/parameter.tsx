import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 12.11: funksjon som argument.
export function TemaParameter() {
  return (
    <div className="itgk-tema">
      <p>Siden en funksjon er en verdi, kan den også sendes inn til en annen funksjon:</p>
      <KodeMedUtskrift kode={PROGRAM.toGanger} />
      <p>I kallet står <code>dobbel</code> uten parenteser. Inne i <code>to_ganger</code> heter den <code>f</code>, på samme måte som 3 heter <code>x</code>. Når Python kommer til <code>f(x)</code>, er det <code>dobbel</code> som kalles:</p>
      <Sporing kode={PROGRAM.toGanger} utenKode />
      <p>Det innerste kallet gjøres først: <code>f(3)</code> gir 6, og så gir <code>f(6)</code> 12.</p>

      <h3>Hva er vitsen?</h3>
      <p>Du kan skrive løkken én gang, og velge hva som skal skje med hvert element når du kaller:</p>
      <KodeMedUtskrift kode={PROGRAM.alle} />
      <p><code>alle</code> vet ikke hva <code>f</code> gjør. Den trenger bare å vite at <code>f</code> tar imot én verdi og gir én tilbake.</p>
      <p>Gir funksjonen True eller False, kan den bestemme hva som skal være med:</p>
      <KodeMedUtskrift kode={PROGRAM.utvalgF} />

      <h3>Send funksjonen, ikke svaret</h3>
      <KodeMedUtskrift kode={PROGRAM.kallerForst} />
      <p><code>dobbel(3)</code> regnes ut før kallet, og er 6. Da er <code>f</code> tallet 6, og <code>f(x)</code> prøver å kalle et tall. Meldingen «object is not callable» betyr nettopp det: Du satte parenteser bak noe som ikke er en funksjon.</p>
      <Tabell
        kolonner={["Kallet", "f blir", "Resultat"]}
        rader={[[<code>to_ganger(dobbel, 3)</code>, "funksjonen", "riktig"], [<code>to_ganger(dobbel(3), 3)</code>, "tallet 6", "TypeError"]]}
      />
      <VanligFeil>Å skrive navnet på en bestemt funksjon inne i <code>alle</code>, for eksempel <code>rabatt(v)</code>. Da virker den bare for rabatt. Bruk parameteren.</VanligFeil>
      <Husk>I kallet: navnet alene. Inne i funksjonen: navnet på parameteren, med parenteser.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov11} />
        <p>I det første kallet er <code>h</code> funksjonen <code>f</code>: 5 · 3. I det andre er <code>h</code> <code>abs</code>: 4 · 1.</p>
      </>}>
        <p>Hvilken funksjon er <code>h</code> i hvert av kallene? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov11} />
      </ProvSelv>
    </div>
  );
}
