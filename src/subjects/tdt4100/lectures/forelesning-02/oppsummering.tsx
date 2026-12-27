import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 2. Svarene er lukket fra start.
export function OppsummeringF2() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Betingelser skrives i parenteser, og blokkene står mellom klammer. Bruk <code>&&</code>, <code>||</code> og <code>!</code>.</li>
        <li><code>for</code> har start, betingelse og oppdatering. <code>while</code> sjekker bare betingelsen.</li>
        <li>En metode har returtype, navn, parametre med typer og en kropp. <code>void</code> returnerer ingenting.</li>
        <li>Primitive verdier kopieres inn i metoder. En endring der påvirker ikke verdien utenfor.</li>
        <li><code>static</code>-metoder kan kalles fra <code>main</code>. Metoder uten <code>static</code> trenger et objekt.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`int x = 4;
if (x > 2 && x < 4) {
  System.out.println("A");
} else {
  System.out.println("B");
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>B</b>. <code>x &lt; 4</code> er usann når x er 4, så hele betingelsen er usann.</p>
      </LectureFold>

      <p><b>2.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`public class Main {
  static int dobbel(int tall) {
    return tall * 2;
  }

  public static void main(String[] args) {
    int tall = 3;
    dobbel(tall);
    System.out.println(tall);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>3</b>. <code>dobbel</code> returnerer 6, men returverdien brukes ikke. Variabelen <code>tall</code> i main er uendret.</p>
      </LectureFold>
    </>
  );
}
