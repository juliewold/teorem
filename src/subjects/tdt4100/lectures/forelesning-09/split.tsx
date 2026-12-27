import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 9.2: dele opp linjer og gjøre om til tall. Når tall står i en tekst, må du dele teksten først og så gjøre om hver del.
export function TemaSplit() {
  return (
    <>
      <p>En linje i en tekstfil er ofte flere felt med et skilletegn imellom, for eksempel <code>Ola;25</code>. <code>split(";")</code> deler linjen i en tabell av tekst, <code>String[]</code>. En tabell i Java kalles en <b>array</b>. Den har fast lengde, plassene nummereres fra 0, og lengden leses med <code>.length</code> uten parenteser. Deretter gjør du om feltet som skal være et tall, med <code>Integer.parseInt</code> eller <code>Double.parseDouble</code>.</p>

      <LessonCode language="java" code={`import java.io.StringReader;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    String tekst = "Ola;25\\nKari;31\\nPer;19\\nLise;20";
    Scanner scanner = new Scanner(new StringReader(tekst));
    int sum = 0;
    int antall = 0;
    while (scanner.hasNextLine()) {
      String[] deler = scanner.nextLine().split(";");
      int alder = Integer.parseInt(deler[1]);
      sum = sum + alder;
      antall = antall + 1;
    }
    scanner.close();
    System.out.println("Totalt: " + sum);
    System.out.println("Snitt: " + (double) sum / antall);
  }
}`} />
      <LessonOutput output={"Totalt: 95\nSnitt: 23.75"} />

      <LessonSteps steps={[
        { title: "Første linje: Ola;25", lines: [{ result: "\\text{split}(\\text{\";\"}) \\Rightarrow [\\text{Ola}, 25]", reason: "deler[0] er \"Ola\" og deler[1] er \"25\". Teksten \"25\" må gjøres om før du kan regne med den." }, { result: "\\text{parseInt}(\\text{\"25\"}) = 25", reason: "sum blir 25, og antall blir 1." }] },
        { title: "Alle fire linjene", lines: [{ result: "\\text{sum} = 25 + 31 + 19 + 20 = 95", reason: "Løkken legger sammen alderen i hver linje." }, { result: "\\text{antall} = 4", reason: "Det er fire linjer." }], answer: "95 / 4" },
      ]} />

      <p>Legg merke til parentesen i <code>(double) sum / antall</code>. Cast gjelder <code>sum</code>, så divisjonen blir mellom et desimaltall og et heltall. Uten cast blir det heltallsdivisjon, og svaret blir 23 i stedet for 23.75.</p>

      <Reminder>Teksten <code>"25"</code> og tallet <code>25</code> er ulike ting i Java. Du kan ikke regne med teksten før den er gjort om med <code>parseInt</code>.</Reminder>
      <CommonMistake several>
        <p>Å skrive <code>sum / antall</code> der både <code>sum</code> og <code>antall</code> er <code>int</code>, gir heltallsdivisjon. Det samme skjedde i forelesning 2.</p>
        <p>Feil skilletegn, for eksempel <code>split(",")</code> på en linje med semikolon, gir ett felt. Da får du <i>ArrayIndexOutOfBoundsException</i> når du leser <code>deler[1]</code>.</p>
        <p>Hvis feltet ikke er et tall, for eksempel <code>"abc"</code>, gir <code>parseInt</code> <i>NumberFormatException</i>. Det er et unntak som du kan fange, slik du gjorde i forelesning 8.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`public class Main {
  public static void main(String[] args) {
    String[] deler = "7;hei;3".split(";");
    System.out.println(deler[1] + deler.length);
  }
}`} />
      <LessonOutput output={"hei3"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>hei3</b>. <code>split</code> gir tre deler, så <code>deler.length</code> er 3. Feltet <code>deler[1]</code> er teksten <code>"hei"</code>, og de to settes sammen med <code>+</code>.</p>
      </LectureFold>
    </>
  );
}
