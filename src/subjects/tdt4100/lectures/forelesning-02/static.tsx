import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 2.4: static. En static-metode hører til klassen og kan kalles uten et objekt. Main er static, så den kan bare kalle static-metoder.
export function TemaStatic() {
  return (
    <>
      <p>Alle metodene du har sett så langt, står i klassen <code>Main</code>, og de er merket <code>static</code>. Det betyr at de hører til klassen, ikke til et objekt. Derfor kan <code>main</code> kalle dem direkte.</p>

      <LessonCode language="java" code={`public class Main {
  static int tredje(int n) {
    return n / 3;
  }

  public static void main(String[] args) {
    System.out.println(tredje(10));
  }
}`} />
      <LessonOutput output={"3"} />

      <p>En metode uten <code>static</code> hører til et objekt. Den kan ikke kalles fra <code>main</code> direkte, fordi <code>main</code> ikke har noe objekt. Objekter kommer i forelesning 3.</p>
      <LessonCode language="java" code={`public class Main {
  int tall() {
    return 3;
  }

  public static void main(String[] args) {
    System.out.println(tall());
  }
}`} />

      <Reminder>Static-metoder kan kalles fra hvor som helst i samme klasse. Kallet skriver du bare med navnet, for eksempel <code>tredje(10)</code>.</Reminder>
      <CommonMistake>
        Kompileringsfeilen <i>non-static method tall() cannot be referenced from a static context</i> betyr at en metode uten <code>static</code> er kalt fra <code>main</code>. Enten legger du til <code>static</code>, eller bruker et objekt (forelesning 3).
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`public class Main {
  static int legg(int a, int b) {
    return a + b;
  }

  public static void main(String[] args) {
    System.out.println(legg(2, legg(3, 4)));
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>9</b>. Det innerste kallet, <code>legg(3, 4)</code>, gir 7. Så blir <code>legg(2, 7)</code> lik 9.</p>
      </LectureFold>
    </>
  );
}
