import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurSkriver } from "./figurer";

// Tema 9.3: skrive tekst. PrintWriter skriver til en Writer, og Writer kan være en fil eller tekst i minnet.
export function TemaSkrive() {
  return (
    <>
      <p><code>PrintWriter</code> har de samme metodene som <code>System.out</code>: <code>println</code> og <code>print</code>. Forskjellen er hvor teksten havner. Du gir PrintWriter en <code>Writer</code>, og den kan være en fil eller et objekt som holder tekst i minnet.</p>

      <LessonCode language="java" code={`import java.io.PrintWriter;
import java.io.StringWriter;

public class Main {
  public static void main(String[] args) {
    StringWriter lager = new StringWriter();
    PrintWriter skriver = new PrintWriter(lager);
    skriver.println("Ola;25");
    skriver.println("Kari;31");
    skriver.close();
    System.out.print(lager.toString());
  }
}`} />
      <LessonOutput output={"Ola;25\nKari;31"} />

      <FigurSkriver />

      <p>Med en fil bruker du <code>new PrintWriter("liste.txt")</code>. Konstruktøren kaster <code>FileNotFoundException</code>, som er et checked unntak. Metoden som skriver, må derfor fange det eller erklære det med <code>throws</code>. Dette vises ikke i kjøreeksemplet, siden det ville skrevet en fil på datamaskinen din.</p>

      <LessonCode language="java" code={`import java.io.FileNotFoundException;
import java.io.PrintWriter;

public class Main {
  static void lagreListe() throws FileNotFoundException {
    PrintWriter skriver = new PrintWriter("liste.txt");
    skriver.println("Ola;25");
    skriver.println("Kari;31");
    skriver.close();
  }

  public static void main(String[] args) {
    System.out.println("Metoden lagres, men kalles ikke her.");
  }
}`} />
      <LessonOutput output={"Metoden lagres, men kalles ikke her."} />

      <Reminder>Lukk alltid skriveren med <code>close()</code>. Teksten kan ligge i en buffer, og den blir ikke skrevet før den er tømt eller lukket.</Reminder>
      <CommonMistake>
        Å glemme <code>close()</code> kan gjøre at filen blir tom eller ufullstendig. Løsningen i tema 9.4 gjør dette automatisk.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`import java.io.PrintWriter;
import java.io.StringWriter;

public class Main {
  public static void main(String[] args) {
    StringWriter lager = new StringWriter();
    PrintWriter skriver = new PrintWriter(lager);
    skriver.print("A");
    skriver.print("B");
    skriver.close();
    System.out.println(lager.toString() + "!");
  }
}`} />
      <LessonOutput output={"AB!"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>AB!</b>. <code>print</code> legger til tekst uten linjeskift, så de to bokstavene havner på samme linje.</p>
      </LectureFold>
    </>
  );
}
