import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 6.4: abstrakte klasser. En abstrakt klasse beskriver felles oppførsel, men har en metode som hver underklasse må fylle inn selv.
export function TemaAbstrakt() {
  return (
    <>
      <p>Noen ganger gir det ikke mening å lage et objekt av superklassen. En <b>abstrakt klasse</b> markeres med <code>abstract</code>, og kan ikke brukes med <code>new</code>. En <b>abstrakt metode</b> har ingen kropp. Hver ikke-abstrakt underklasse må overstyre den.</p>

      <LessonCode language="java" code={`abstract class Form {
  abstract double areal();

  String beskrivelse() {
    return "Form med areal " + areal();
  }
}

class Sirkel extends Form {
  double r;
  Sirkel(double r) {
    this.r = r;
  }
  @Override
  double areal() {
    return 3.0 * r * r;
  }
}

public class Main {
  public static void main(String[] args) {
    Form f = new Sirkel(2);
    System.out.println(f.beskrivelse());
  }
}`} />
      <LessonOutput output={"Form med areal 12.0"} />

      <p><code>beskrivelse()</code> finnes i <code>Form</code>, og den er ikke abstrakt. Den kaller <code>areal()</code>, som bare er deklarert der. Når <code>f</code> er en <code>Sirkel</code>, kjøres <code>Sirkel</code>-versjonen. Her ser du dynamisk metodebinding (tema 6.3) i praksis.</p>

      <Reminder>En klasse med en abstrakt metode må selv være abstrakt. Du kan ikke ha en abstrakt metode i en vanlig klasse.</Reminder>
      <CommonMistake several>
        <p>Å skrive <code>new Form()</code> gir <i>Form is abstract; cannot be instantiated</i>. Lag en underklasse, for eksempel <code>Sirkel</code>, og bruk den.</p>
        <p>Å glemme å overstyre en abstrakt metode i en ikke-abstrakt underklasse gir <i>is not abstract and does not override abstract method areal() in Form</i>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut? Bruk klassene fra eksemplet over.</p>
      <LessonCode language="java" code={`abstract class Form {
  abstract double areal();

  String beskrivelse() {
    return "Form med areal " + areal();
  }
}

class Sirkel extends Form {
  double r;
  Sirkel(double r) {
    this.r = r;
  }
  @Override
  double areal() {
    return 3.0 * r * r;
  }
}

public class Main {
  public static void main(String[] args) {
    Form f = new Sirkel(1);
    System.out.println(f.beskrivelse());
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Form med areal 3.0</b>. Med radius 1 blir <code>3.0 * 1 * 1</code> lik 3.0. Det er <code>Sirkel</code>-versjonen av <code>areal()</code> som brukes.</p>
      </LectureFold>
    </>
  );
}
