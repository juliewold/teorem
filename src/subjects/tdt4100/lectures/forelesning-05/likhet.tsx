import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurLikhet } from "./figurer";

// Tema 5.4: likhet. == sammenligner referanser. equals skal sammenligne innholdet, men det må klassen selv definere.
export function TemaLikhet() {
  return (
    <>
      <p>Det finnes to måter å sammenligne objekter på. <code>==</code> sjekker om to variabler peker til samme objekt. <code>equals</code> skal sjekke om objektene har likt innhold. Standard <code>equals</code> sjekker bare referansen, så den gir samme svar som <code>==</code>.</p>

      <LessonCode language="java" code={`class Student {
  String navn;
  Student(String navn) {
    this.navn = navn;
  }
}

public class Main {
  public static void main(String[] args) {
    Student a = new Student("Kari");
    Student b = new Student("Kari");
    System.out.println(a == b);
    System.out.println(a.equals(b));
  }
}`} />
      <LessonOutput output={"false\nfalse"} />
      <FigurLikhet />

      <p>For å få <code>equals</code> til å sammenligne innholdet, overstyrer du metoden. <code>contains</code> i en liste bruker <code>equals</code>, så uten overstyring finner ikke listen et nytt objekt med samme navn.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

class Student {
  String navn;
  Student(String navn) {
    this.navn = navn;
  }

  @Override
  public boolean equals(Object annen) {
    if (!(annen instanceof Student)) {
      return false;
    }
    Student s = (Student) annen;
    return navn.equals(s.navn);
  }
}

public class Main {
  public static void main(String[] args) {
    ArrayList<Student> kurs = new ArrayList<>();
    kurs.add(new Student("Kari"));
    System.out.println(kurs.contains(new Student("Kari")));
    System.out.println(kurs.contains(new Student("Ola")));
  }
}`} />
      <LessonOutput output={"true\nfalse"} />

      <Reminder>Når du overstyrer <code>equals</code>, bør du også overstyre <code>hashCode</code>. Det kommer du til når du bruker <code>HashSet</code> og <code>HashMap</code>.</Reminder>
      <CommonMistake>
        Å skrive <code>equals(Student annen)</code> i stedet for <code>equals(Object annen)</code> lager en ny metode med en annen parametertype. Java bruker ikke den når du kaller <code>contains</code>, og da gir sjekken ingen effekt. Skriv <code>@Override</code> for å få en feilmelding hvis signaturen er feil.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Student {
  String navn;
  Student(String navn) {
    this.navn = navn;
  }
}

public class Main {
  public static void main(String[] args) {
    Student a = new Student("Kari");
    Student b = a;
    Student c = new Student("Kari");
    System.out.println(a == b);
    System.out.println(a == c);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>true</b> og <b>false</b>. <code>a</code> og <code>b</code> peker til samme objekt. <code>a</code> og <code>c</code> er to ulike objekter, selv om navnet er likt.</p>
      </LectureFold>
    </>
  );
}
