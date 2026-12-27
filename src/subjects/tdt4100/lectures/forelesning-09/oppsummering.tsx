import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 9. Svarene er lukket fra start.
export function OppsummeringF9() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li><code>Scanner</code> leser én linje om gangen med <code>hasNextLine()</code> og <code>nextLine()</code>.</li>
        <li><code>split(skilletegn)</code> gir en tabell av tekst. Gjør om felt med <code>parseInt</code> eller <code>parseDouble</code>.</li>
        <li><code>PrintWriter</code> skriver til en <code>Writer</code>, som kan være en fil eller tekst i minnet.</li>
        <li><code>FileNotFoundException</code> er et checked unntak. Bruk <code>try (...)</code> for å lukke ressurser automatisk.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`import java.io.StringReader;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    String tekst = "3,4\\n5,6\\n";
    Scanner scanner = new Scanner(new StringReader(tekst));
    int sum = 0;
    while (scanner.hasNextLine()) {
      String[] deler = scanner.nextLine().split(",");
      sum = sum + Integer.parseInt(deler[0]) * Integer.parseInt(deler[1]);
    }
    scanner.close();
    System.out.println(sum);
  }
}`} />
      <LessonOutput output={"42"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>42</b>. Første linje gir 3 * 4 = 12, og andre gir 5 * 6 = 30. Summen er 42. Den tomme linjen etter det siste linjeskiftet gir ingen <code>nextLine()</code>, siden <code>hasNextLine()</code> er false.</p>
      </LectureFold>
    </>
  );
}
