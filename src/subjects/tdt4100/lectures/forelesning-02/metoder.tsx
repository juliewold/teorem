import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurKopi } from "./figurer";

// Tema 2.3: metoder. I Java må hver parameter ha en type, og metoden må si hva den returnerer.
export function TemaMetoder() {
  return (
    <>
      <p>I Python skriver du <code>def dobbel(tall):</code>. I Java skriver du returtypen og typen til hver parameter før navnet. Her er <code>int</code> både returtypen og typen til parameteren. <code>void</code> betyr at metoden ikke returnerer noe.</p>

      <LessonCode language="java" code={`public class Main {
  static int dobbel(int tall) {
    return tall * 2;
  }

  public static void main(String[] args) {
    int x = 5;
    int y = dobbel(x);
    System.out.println(y);
    System.out.println(x);
  }
}`} />
      <LessonOutput output={"10\n5"} />

      <Reminder><code>return</code> avslutter metoden og gir tilbake verdien. Koden etter <code>return</code> i samme metode kjører ikke.</Reminder>

      <h3>Verdier som sendes inn</h3>
      <p>Når du kaller en metode med en <code>int</code>, får metoden en kopi av verdien. En endring av kopien påvirker ikke variabelen i det kallende programmet.</p>
      <LessonCode language="java" code={`public class Main {
  static void endre(int tall) {
    tall = 99;
  }

  public static void main(String[] args) {
    int x = 5;
    endre(x);
    System.out.println(x);
  }
}`} />
      <LessonOutput output={"5"} />
      <FigurKopi />

      <CommonMistake several>
        <p>Glemmer du <code>return</code> i en metode som skal gi en verdi, får du feilen <i>missing return statement</i>.</p>
        <p>Å bruke en <code>void</code>-metode som verdi, for eksempel <code>int y = skrivUt();</code>, gir feilen <i>incompatible types: void cannot be converted to int</i>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`public class Main {
  static int kvadrat(int n) {
    return n * n;
  }

  public static void main(String[] args) {
    System.out.println(kvadrat(3) + 1);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>10</b>. <code>kvadrat(3)</code> gir 9, og så legges 1 til. Kallet regnes ut før pluss-operasjonen.</p>
      </LectureFold>
    </>
  );
}
