import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurSortering } from "./figurer";

// Tema 7.4: Comparator. En egen rekkefølge som ikke hører til klassen, og som kan byttes ut uten å endre klassen.
export function TemaComparator() {
  return (
    <>
      <p><code>Comparable</code> gir én rekkefølge, og den ligger i klassen. Du vil ofte sortere etter noe annet, for eksempel navn i stedet for poeng. Da lager du en <b>Comparator</b>: et eget objekt som vet hvordan to objekter sammenlignes. Du sender det inn til <code>Collections.sort</code>.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;

class Student {
  String navn;
  int poeng;
  Student(String navn, int poeng) {
    this.navn = navn;
    this.poeng = poeng;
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
    Collections.sort(liste, new Comparator<Student>() {
      @Override
      public int compare(Student a, Student b) {
        return a.navn.compareTo(b.navn);
      }
    });
    System.out.println(liste);
  }
}`} />
      <LessonOutput output={"[Kari (80), Ola (55), Per (67)]"} />

      <FigurSortering />

      <p>Skrivemåten <code>new Comparator&lt;Student&gt;() {"{ ... }"}</code> lager et objekt av en klasse uten navn, som implementerer grensesnittet på stedet. Det kalles en <b>anonym klasse</b>. Du trenger ikke vite mer om den nå. Lambda-uttrykk, som er kortere, kommer i forelesning 13.</p>

      <Reminder>En klasse kan ha flere Comparator-objekter, ett for hver rekkefølge. <code>compareTo</code> i klassen er bare den rekkefølgen som gjelder når du sorterer uten Comparator.</Reminder>
      <CommonMistake>
        Å skrive <code>a.navn - b.navn</code> i stedet for <code>a.navn.compareTo(b.navn)</code> gir en feil. Subtraksjon er ikke definert for tekst, og Java stopper med en kompileringsfeil.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis Comparator i eksemplet over sammenligner navnene i omvendt rekkefølge, altså <code>b.navn.compareTo(a.navn)</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>[Per (67), Ola (55), Kari (80)]</b>. Ved å bytte plass på a og b sorteres navnene synkende, fra Per til Kari.</p>
      </LectureFold>
    </>
  );
}
