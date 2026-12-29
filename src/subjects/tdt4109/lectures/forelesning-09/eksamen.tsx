import { Kode, KodeMedUtskrift } from "../shared/kode";
import { ProvSelv } from "../shared/innhold";
import { PROGRAM } from "./eksempler";

// Eksamensnivå: oppgaver med rutenett. Lik form som på eksamen: lese, følge og skrive.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Oppgavene under er i samme form som på eksamen. Les koden, følg den for hånd, og svar før du åpner løsningen.</p>

      <h3>Oppgave 1: Hva skrives ut?</h3>
      <Kode kode={PROGRAM.eksamen1} />
      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.eksamen1} />}>
        <p>Følg hver løkke og lag en liste over verdiene som kommer med i summen.</p>
      </ProvSelv>

      <h3>Oppgave 2: Hvilken rad har størst sum?</h3>
      <p>Funksjonen skal returnere radnummeret til raden med størst sum. Hvis to rader har lik sum, skal den første vinne.</p>
      <Kode kode={PROGRAM.eksamen2} />
      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.eksamen2} />}>
        <p>Lag en tabell med en rad for hver rad i rutenettet. Hvilken sum er størst? Når du bytter, må du bruke <code>&gt;</code> og ikke <code>&gt;=</code>.</p>
      </ProvSelv>
    </div>
  );
}
