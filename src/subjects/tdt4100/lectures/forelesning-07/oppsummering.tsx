import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 7. Svarene er lukket fra start.
export function OppsummeringF7() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Et grensesnitt er en kontrakt. Klassen bruker <code>implements</code> og må ha alle metodene som <code>public</code>.</li>
        <li>Et grensesnitt kan være type for variabler og elementer i samlinger. Løkken trenger ikke kjenne de konkrete klassene.</li>
        <li><code>Comparable</code> gir én rekkefølge i klassen. Fortegnet på <code>compareTo</code> bestemmer plassen.</li>
        <li><code>Comparator</code> er en rekkefølge utenfra, og den kan byttes ut uten å endre klassen.</li>
        <li><code>Iterable&lt;T&gt;</code> gir <code>iterator()</code>. For-each bruker <code>hasNext()</code> og <code>next()</code> til det ikke er flere verdier.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`interface Lyd {
  String lyd();
}

class Katt implements Lyd {
  @Override
  public String lyd() {
    return "Mjau";
  }
}

public class Main {
  public static void main(String[] args) {
    Lyd a = new Katt();
    Lyd b = a;
    System.out.println(b.lyd());
    System.out.println(Integer.compare(9, 2));
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Mjau</b> og <b>1</b>. <code>a</code> og <code>b</code> peker til samme <code>Katt</code>. Når første tall er større enn det andre, er returverdien positiv.</p>
      </LectureFold>

      <p><b>2.</b> Hvorfor kan løkken i tema 7.1 kalle <code>pris()</code> på et objekt den ikke kjenner til?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Fordi alle objektene i listen har typen <code>Betalbar</code> og implementerer <code>pris()</code>. Kontrakten garanterer at metoden finnes, og polymorfi velger riktig versjon ved kjøring.</p>
      </LectureFold>
    </>
  );
}
