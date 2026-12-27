import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurIterator } from "./figurer";

// Tema 7.4: Iterable og Iterator. For-each-løkken er bare en pen skrivemåte for en iterator.
export function TemaIterable() {
  return (
    <>
      <p>Du har brukt <code>for (String n : navn)</code> på lister siden forelesning 5. Det fungerer fordi <code>ArrayList</code> implementerer grensesnittet <code>Iterable&lt;T&gt;</code>. Et objekt som er <code>Iterable</code>, har metoden <code>iterator()</code>, som returnerer en <code>Iterator&lt;T&gt;</code>. Iteratoren har to metoder: <code>hasNext()</code> og <code>next()</code>.</p>
      <p>Du kan lage egne klasser som kan brukes i for-each. Det er nyttig når du vil gå gjennom noe som ikke er en liste, for eksempel tall som beregnes underveis.</p>

      <LessonCode language="java" code={`import java.util.Iterator;

class Nedtelling implements Iterable<Integer> {
  private final int start;
  Nedtelling(int start) {
    this.start = start;
  }

  @Override
  public Iterator<Integer> iterator() {
    return new Iterator<Integer>() {
      private int neste = start;

      @Override
      public boolean hasNext() {
        return neste > 0;
      }

      @Override
      public Integer next() {
        int verdi = neste;
        neste = neste - 1;
        return verdi;
      }
    };
  }
}

public class Main {
  public static void main(String[] args) {
    for (int tall : new Nedtelling(3)) {
      System.out.println(tall);
    }
  }
}`} />
      <LessonOutput output={"3\n2\n1"} />

      <FigurIterator />

      <LessonSteps steps={[
        { title: "for-each ber om en iterator", lines: [{ result: "\\text{iterator()} \\Rightarrow \\text{neste = 3}", reason: "Nedtelling(3) lager en iterator der neste starter på 3." }] },
        { title: "Første runde", lines: [{ result: "\\text{hasNext()} = \\text{true}, \\quad \\text{next()} = 3", reason: "neste er 3, som er større enn 0. next() returnerer 3 og gjør neste til 2." }], answer: "3" },
        { title: "Andre og tredje runde", lines: [{ result: "\\text{next()} = 2, \\quad \\text{next()} = 1", reason: "Hver runde går neste ned med én." }], answer: "2, 1" },
        { title: "Slutt", lines: [{ result: "\\text{hasNext()} = \\text{false}", reason: "neste er 0, og løkken stopper." }] },
      ]} />

      <Reminder>Iteratoren husker hvor den er. Hvis du kjører for-each to ganger på samme objekt, må iteratoren lages på nytt. Det er grunnen til at <code>iterator()</code> lager en ny iterator hver gang.</Reminder>
      <CommonMistake>
        Å implementere <code>Iterable</code> uten å skrive <code>iterator()</code>, gir <i>is not abstract and does not override abstract method iterator()</i>. Å returnere <code>null</code> fra <code>iterator()</code> gir NullPointerException når for-each prøver å bruke den.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva blir summen? Klassen <code>Nedtelling</code> er den samme som i eksemplet over.</p>
      <LessonCode language="java" code={`import java.util.Iterator;

class Nedtelling implements Iterable<Integer> {
  private final int start;
  Nedtelling(int start) {
    this.start = start;
  }

  @Override
  public Iterator<Integer> iterator() {
    return new Iterator<Integer>() {
      private int neste = start;

      @Override
      public boolean hasNext() {
        return neste > 0;
      }

      @Override
      public Integer next() {
        int verdi = neste;
        neste = neste - 1;
        return verdi;
      }
    };
  }
}

public class Main {
  public static void main(String[] args) {
    int sum = 0;
    for (int t : new Nedtelling(4)) {
      sum = sum + t;
    }
    System.out.println(sum);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>10</b>. Iteratoren gir 4, 3, 2 og 1, og 4 + 3 + 2 + 1 = 10.</p>
      </LectureFold>
    </>
  );
}
