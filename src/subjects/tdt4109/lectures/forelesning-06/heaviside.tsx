import { ProvSelv } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";

// Eksamensnivå: en funksjon med tre tilfeller. Forslagene må prøves på alle tre tilfellene.
export function TemaHeaviside() {
  return (
    <div className="itgk-tema">
      <h3>Hvilke forslag er riktige?</h3>
      <p>Funksjonen <code>g(x)</code> skal returnere −1 når <code>x</code> er negativ, 0 når <code>x</code> er 0, og 1 når <code>x</code> er positiv. Her er fire forslag. For hvilke tilfeller virker hvert av dem?</p>
      <p>Forslag 1:</p>
      <Kode kode={PROGRAM.trinn1} />
      <p>Forslag 2:</p>
      <Kode kode={PROGRAM.trinn2} />
      <p>Forslag 3:</p>
      <Kode kode={PROGRAM.trinn3} />
      <p>Forslag 4:</p>
      <Kode kode={PROGRAM.trinn4} />
      <ProvSelv svar={<>
        <p><b>Forslag 1</b> er riktig for alle. Hver <code>return</code> avslutter, så siste linje nås bare av positive tall.</p>
        <Testtabell kode={PROGRAM.trinn1} tester={TESTER.trinn} />
        <p><b>Forslag 2</b> mangler et tilfelle. For 0 er begge betingelsene usanne, og svaret blir <code>None</code>.</p>
        <Testtabell kode={PROGRAM.trinn2} tester={TESTER.trinn} />
        <p><b>Forslag 3</b> fanger 0 i den første betingelsen. Betingelsen <code>x == 0</code> blir aldri sann når Python kommer dit.</p>
        <Testtabell kode={PROGRAM.trinn3} tester={TESTER.trinn} />
        <p><b>Forslag 4</b> starter med riktig svar for 0, men <code>else</code> gjelder også 0 og skriver over det.</p>
        <Testtabell kode={PROGRAM.trinn4} tester={TESTER.trinn} />
      </>}>
        <p>Lag en tabell med ett negativt tall, 0 og ett positivt tall. Følg hvert forslag for alle tre.</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>

    </div>
  );
}
