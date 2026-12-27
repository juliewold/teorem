import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";

// Oppsummering av forelesning 13. Svarene er lukket fra start.
export function OppsummeringF13() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Et funksjonelt grensesnitt har én abstrakt metode, og kan implementeres med en lambda.</li>
        <li>En lambda skrives med parametere, pil og kropp. Variabler fra omgivelsene må være effektivt endelige.</li>
        <li>Strategi gir en klasse oppførselen gjennom et grensesnitt i konstruktøren. Oppførselen kan byttes uten at klassen endres.</li>
        <li>Velg arv når objektet er en type av superklassen, delegering når du gjenbruker funksjonalitet, og strategi når oppførselen skal kunne byttes ved kjøring.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`@FunctionalInterface
interface Avgift {
  double beregn(double belop);
}

class Konto {
  private final Avgift avgift;

  Konto(Avgift avgift) {
    this.avgift = avgift;
  }

  double trekk(double belop) {
    return belop + avgift.beregn(belop);
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto(b -> b / 10);
    System.out.println(k.trekk(50));
  }
}`} />
      <LessonOutput output={"55.0"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>55.0</b>. Avgiften er 10 prosent av 50, som er 5.0, og trekk legger den til beløpet.</p>
      </LectureFold>
    </>
  );
}
