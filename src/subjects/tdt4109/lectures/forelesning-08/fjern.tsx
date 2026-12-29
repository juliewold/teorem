import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { FJERN_ALLE } from "./oppgaver";

// Tema 8.8: fjerne elementer uten å hoppe over noen.
export function TemaFjern() {
  return (
    <div className="itgk-tema">
      <p>Alle enerne skal bort. Koden ser riktig ut, men én ener blir igjen:</p>
      <Runder kode={PROGRAM.hopperOver} linje={2} variabler={["t", "tall"]} />
      <p>Python husker hvilken <b>plass</b> den er kommet til. I runde 1 er det plass 0. Når eneren der blir fjernet, flytter resten seg ett hakk frem. Den neste eneren havner på plass 0, men Python går videre til plass 1. Der står 2.</p>
      <Tabell
        kolonner={["Runde", "Plass", "Listen når runden starter", "Hentes", "Listen etterpå"]}
        rader={[
          ["1", "0", <code>[1, 1, 2, 1]</code>, "1", <code>[1, 2, 1]</code>],
          ["2", "1", <code>[1, 2, 1]</code>, "2", <code>[1, 2, 1]</code>],
          ["3", "2", <code>[1, 2, 1]</code>, "1", <code>[2, 1]</code>],
        ]}
      />
      <p>I runde 3 er det dessuten den <i>første</i> eneren som forsvinner, for <code>remove</code> leter forfra. Den bakerste blir igjen.</p>

      <h3>Med plassnummer går det også galt</h3>
      <KodeMedUtskrift kode={PROGRAM.forLangt} />
      <p><code>range(len(tall))</code> regnes ut én gang, før første runde. Da var lengden 3. Etter at 7 er fjernet, er lengden 2, og plass 2 finnes ikke lenger.</p>
      <Husk>Fjern aldri elementer fra en liste mens en <code>for</code>-løkke går forover gjennom den.</Husk>

      <h3>Løsning 1: behold det du vil ha</h3>
      <KodeMedUtskrift kode={PROGRAM.beholdResten} />
      <p>Snu spørsmålet. I stedet for å fjerne enerne samler du alt som <i>ikke</i> er 1, i en ny liste. Dette er enklest og passer i de fleste oppgaver.</p>

      <h3>Løsning 2: <code>while</code>, og gå bare videre når du ikke fjerner</h3>
      <Runder kode={PROGRAM.medWhile} linje={3} variabler={["i", "tall"]} />
      <p>Når et element er fjernet, står det et nytt element på samme plass. Derfor økes <code>i</code> bare i <code>else</code>. Betingelsen regner ut lengden på nytt i hver runde.</p>

      <h3>Løsning 3: gå baklengs</h3>
      <Sporing kode={PROGRAM.baklengs} />
      <p>Går du bakfra, er det bare elementene du allerede har sjekket, som flytter seg.</p>

      <h3>Når du skal fjerne alle like verdier</h3>
      <KodeMedUtskrift kode={PROGRAM.sletteAlle} />
      <p>Kort og lesbart. Løkken fortsetter så lenge det finnes en ener igjen.</p>
      <VanligFeil>Slike feil er lette å overse, fordi koden virker når de like verdiene ikke står ved siden av hverandre. Test alltid med to like etter hverandre.</VanligFeil>

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov8} linje={2} variabler={["t", "tall"]} />
        <p>Løkken får bare tre runder. 4 blir hoppet over, fordi den flyttet seg til plass 0 da 2 ble fjernet.</p>
      </>}>
        <p>Funksjonen skal fjerne partallene. Hva skrives ut egentlig?</p>
        <Kode kode={PROGRAM.prov8} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Nå skal du fjerne elementer selv, uten å hoppe over noen. Testene viser om du gjør det riktig.</p>
      <KodeOppgave oppgave={FJERN_ALLE} />
    </div>
  );
}
