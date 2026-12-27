import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 8. Svarene er lukket fra start.
export function OppsummeringF8() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Et unntak er et objekt som beskriver en feil. Det går opp gjennom kallene til det fanges.</li>
        <li><code>try</code> og <code>catch</code>: resten av <code>try</code> hoppes over når feilen oppstår, og catch kjøres.</li>
        <li>Egne unntak arver fra <code>Exception</code> (checked) eller <code>RuntimeException</code> (unchecked). Checked må fanges eller erklæres med <code>throws</code>.</li>
        <li><code>finally</code> kjører alltid. Velg der feilen skal fanges: der du vet hva som skal gjøres.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`public class Main {
  static void sjekk(int x) {
    if (x < 0) {
      throw new IllegalArgumentException("Negativ: " + x);
    }
    System.out.println("OK " + x);
  }

  public static void main(String[] args) {
    int[] verdier = {3, -1, 4};
    for (int v : verdier) {
      try {
        sjekk(v);
      } catch (IllegalArgumentException e) {
        System.out.println(e.getMessage());
      }
    }
    System.out.println("Slutt");
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>OK 3</b>, <b>Negativ: -1</b>, <b>OK 4</b> og <b>Slutt</b>. Løkken fortsetter etter at feilen er fanget, så også verdien 4 blir behandlet.</p>
      </LectureFold>

    </>
  );
}
