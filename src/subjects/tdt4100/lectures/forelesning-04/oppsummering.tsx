import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 4. Svarene er lukket fra start.
export function OppsummeringF4() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Felt skal være <code>private</code>. Metoder som andre trenger, er <code>public</code>.</li>
        <li>Lag en getter for det andre trenger å lese. Lag bare en setter der verdien skal kunne endres fra utsiden, og med sjekk.</li>
        <li>En metode sjekker argumentene før den endrer feltene, og kaster <code>IllegalArgumentException</code> ved ugyldige verdier.</li>
        <li>En gyldig tilstand er en tilstand klassen selv sørger for. Konstruktøren og metodene må hjelpe hverandre med det.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Gir denne koden en feil? Hvilken?</p>
      <LessonCode language="java" code={`class Konto {
  private double saldo;
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto();
    k.saldo = 5;
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Ja, kompileringsfeil: <i>saldo has private access in Konto</i>. <code>main</code> står i en annen klasse, og kan ikke bruke et privat felt.</p>
      </LectureFold>

      <p><b>2.</b> Forklar hvorfor klassen <code>Konto</code> bør ha en metode <code>withdraw</code>, og ikke en setter for saldo.</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>En setter kan sette saldoen til en hvilken som helst verdi, også negativ, og da ser klassen ingen kontroll. <code>withdraw</code> sjekker uttaket før saldoen endres, og holder saldoen gyldig.</p>
      </LectureFold>
    </>
  );
}
