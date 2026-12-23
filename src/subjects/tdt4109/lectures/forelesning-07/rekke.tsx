import { Husk, ProvSelv } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Plasser, Utdrag } from "../shared/samlinger";
import { PROGRAM } from "./eksempler";

// Tema 7.1: tekst som en rekke tegn. Plassnumrene er de samme som i lister.
export function TemaRekke() {
  return (
    <div className="itgk-tema">
      <p>En tekst kalles også en <b>streng</b>. Den er en rekke tegn, og du henter tegn og utdrag på samme måte som i en liste:</p>
      <KodeMedUtskrift kode={PROGRAM.rekke} />
      <Plasser uttrykk="'fjellet'" />
      <p>Det første tegnet har plass 0, og det siste har plass −1. I et utdrag er starten med, men ikke stoppen. <code>ord[0:5]</code> gir derfor tegnene på plass 0 til 4.</p>

      <h3>Klipp fra begynnelsen eller slutten</h3>
      <p>Negative tall er nyttige når du vet hvor mange tegn som skal bort bak, men ikke hvor lang teksten er:</p>
      <KodeMedUtskrift kode={PROGRAM.klipp} />
      <p>Her er flere utdrag av samme ord. Tegnene som er med, er understreket:</p>
      <Utdrag navn="s" uttrykk="'fjellet'" utdrag={["2:", ":2", "-3:", ":-3", "1:6:2", "::-1", "5:2:-1"]} />
      <p>Med negativt steg går Python baklengs. <code>s[5:2:-1]</code> starter på plass 5 og stopper før plass 2.</p>

      <h3>En tekst kan ikke endres</h3>
      <p>Her er den store forskjellen fra lister. Du kan lese et tegn, men ikke bytte det ut:</p>
      <KodeMedUtskrift kode={PROGRAM.kanIkke} />
      <p>Du lager i stedet en <i>ny</i> tekst av delene du vil beholde, og gir navnet til den:</p>
      <KodeMedUtskrift kode={PROGRAM.nyTekst} />
      <p>Mønsteret «det første tegnet for seg, og resten for seg» kommer igjen ofte:</p>
      <KodeMedUtskrift kode={PROGRAM.storForbokstav} />
      <Husk>Lister kan endres. Tekst kan ikke. Alt som ser ut som en endring av en tekst, lager en ny tekst.</Husk>

      <ProvSelv svar={<>
        <Plasser uttrykk="'nordlys'" />
        <KodeMedUtskrift kode={PROGRAM.prov1} />
        <p><code>s[5:0:-1]</code> går fra plass 5 og bakover. Plass 0 er stoppen, så <code>n</code> er ikke med.</p>
      </>}>
        <p>Skriv plassnumrene over ordet først. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
