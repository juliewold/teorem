// Tema 7.13: indeksering i en tekst, med svar som kan være et tegn eller Error.
import { Kode } from "../shared/kode";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { EKSAMEN_INDEKS } from "./eksempler";

// Eksamensnivå: indeksering i en tekst, med svar som kan være et tegn eller Error.
export function TemaIndeksering() {
  return (
    <div className="itgk-tema">
      <h3>Hva gir indekseringen?</h3>
      <p>Hva gir hvert uttrykk?</p>
      <Kode kode={'t = "katta"'} />
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN_INDEKS.indeksering} med="t = 'katta'" valg={["'k'", "'a'", "'t'", "Error"]} />
      <p className="itgk-merk">Laget av Teorem.</p>

    </div>
  );
}
