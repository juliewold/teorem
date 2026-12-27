import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 8.4: finally og hvor feilen fanges. finally kjører uansett om det oppstår unntak eller ikke.
export function TemaFinally() {
  return (
    <>
      <p>Blokken <code>finally</code> kjører etter <code>try</code> og eventuell <code>catch</code>, enten det gikk bra, det ble kastet et unntak, eller metoden returnerte tidlig. Den brukes til opprydding, for eksempel å lukke en fil.</p>

      <LessonCode language="java" code={`public class Main {
  static int deler(int a, int b) {
    try {
      return a / b;
    } catch (ArithmeticException e) {
      System.out.println("Deling på null");
      return 0;
    } finally {
      System.out.println("Ferdig");
    }
  }

  public static void main(String[] args) {
    System.out.println(deler(10, 2));
    System.out.println(deler(1, 0));
  }
}`} />
      <LessonOutput output={"Ferdig\n5\nDeling på null\nFerdig\n0"} />

      <LessonSteps steps={[
        { title: "Første kall: deler(10, 2)", lines: [{ result: "\\text{return } 5 \\Rightarrow \\text{finally kjøres}", reason: "Ingen unntak, men metoden vil returnere. finally skrives ut først, og deretter skrives verdien 5 ut i main." }] },
        { title: "Andre kall: deler(1, 0)", lines: [{ result: "\\text{a / b} \\Rightarrow \\text{ArithmeticException}", reason: "Catch-blokken skrives ut og returnerer 0. finally kjøres likevel, før verdien skrives ut." }], answer: "Ferdig, 0" },
      ]} />

      <Reminder>Hvis <code>finally</code> har en <code>return</code>, overstyrer den returverdien fra <code>try</code>. Unngå det, fordi det skjuler feilen.</Reminder>
      <CommonMistake>
        Å skrive koden etter en <code>try</code>-blokk som om den alltid kjøres, er feil når <code>try</code> kan avbrytes. Legg opprydding i <code>finally</code>, ikke etter blokken.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut av kallet <code>deler(6, 0)</code> i programmet over?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Deling på null</b>, <b>Ferdig</b> og <b>0</b>. Catch-blokken fanger feilen, og <code>finally</code> kjører før verdien 0 skrives ut.</p>
      </LectureFold>
    </>
  );
}
