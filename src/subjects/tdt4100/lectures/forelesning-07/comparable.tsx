import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurSortering } from "./figurer";

// Tema 7.3: Comparable. Klassen definerer én naturlig rekkefølge med compareTo. Fortegnet på returverdien forteller hvem som er først.
export function TemaComparable() {
  return (
    <>
      <p>For å sortere objekter må Java vite hvilket som kommer først. Klassen sier det ved å implementere <code>Comparable&lt;T&gt;</code> og skrive <code>compareTo</code>. Metoden får et annet objekt og returnerer et tall:</p>
      <ul>
        <li>Negativt tall: <code>this</code> kommer før det andre objektet.</li>
        <li>0: de er like i rekkefølgen.</li>
        <li>Positivt tall: <code>this</code> kommer etter.</li>
      </ul>

      <LessonCode language="java" code={`import java.util.ArrayList;
import java.util.Collections;

class Student implements Comparable<Student> {
  String navn;
  int poeng;
  Student(String navn, int poeng) {
    this.navn = navn;
    this.poeng = poeng;
  }

  @Override
  public int compareTo(Student annen) {
    return Integer.compare(this.poeng, annen.poeng);
  }

  @Override
  public String toString() {
    return navn + " (" + poeng + ")";
  }
}

public class Main {
  public static void main(String[] args) {
    ArrayList<Student> liste = new ArrayList<>();
    liste.add(new Student("Kari", 80));
    liste.add(new Student("Ola", 55));
    liste.add(new Student("Per", 67));
    Collections.sort(liste);
    System.out.println(liste);
  }
}`} />
      <LessonOutput output={"[Ola (55), Per (67), Kari (80)]"} />

      <LessonSteps steps={[
        { title: "Sortering sammenligner to og to", lines: [{ result: "\\text{compareTo}(\\text{Kari}, \\text{Ola})", reason: "Collections.sort kaller compareTo for par av studenter. Kari har 80 poeng og Ola har 55." }] },
        { title: "Fortegnet avgjør plassen", lines: [{ result: "\\text{Integer.compare}(80, 55) = 1", reason: "Positivt tall betyr at Kari kommer etter Ola, så Ola står først." }] },
        { title: "Resultatet", lines: [{ result: "\\text{Ola} < \\text{Per} < \\text{Kari}", reason: "Listen sorteres etter poeng, stigende." }], answer: "[Ola (55), Per (67), Kari (80)]" },
      ]} />

      <FigurSortering />

      <Reminder>Bruk <code>Integer.compare</code> i stedet for subtraksjon, for eksempel <code>this.poeng - annen.poeng</code>. Subtraksjon kan gi feil resultat når tallene er svært store eller negative.</Reminder>
      <CommonMistake>
        Å kalle <code>Collections.sort(liste)</code> på en liste av en klasse som ikke implementerer <code>Comparable</code>, gir en kompileringsfeil. Java må vite hvordan objektene sammenlignes.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut av <code>Integer.compare(3, 7)</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>-1</b>. Første tall er mindre enn det andre, så returverdien er negativ. Java bruker -1, men det er bare fortegnet som betyr noe.</p>
      </LectureFold>
    </>
  );
}
