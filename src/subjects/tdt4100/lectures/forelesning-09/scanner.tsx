import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurTekstFlyt } from "./figurer";

// Tema 9.1: lese tekst linje for linje. Scanner leser fra en kilde, og kilden kan være en fil, en tekst i minnet eller en annen Reader.
export function TemaScanner() {
  return (
    <>
      <p>Tekst fra en fil kommer inn i programmet som en strøm av tegn. <code>Scanner</code> gir deg én linje om gangen. Når du har lest en linje, går markøren videre til neste. I Python ville du skrevet <code>for linje in fil:</code>. I Java skriver du en <code>while</code>-løkke som sjekker om det finnes flere linjer.</p>
      <p>Eksemplet bruker en tekst i minnet i stedet for en fil. Scanner leser den på samme måte. Hvordan du kobler Scanner til en fil, vises i tema 9.4.</p>

      <LessonCode language="java" code={`import java.io.StringReader;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    String tekst = "Ola 25\\nKari 31\\nPer 19";
    Scanner scanner = new Scanner(new StringReader(tekst));
    while (scanner.hasNextLine()) {
      String linje = scanner.nextLine();
      System.out.println(linje.toUpperCase());
    }
    scanner.close();
  }
}`} />
      <LessonOutput output={"OLA 25\nKARI 31\nPER 19"} />

      <FigurTekstFlyt />

      <p><code>hasNextLine()</code> sjekker om det finnes en linje til. <code>nextLine()</code> returnerer hele linjen som tekst, og flytter markøren forbi den. Når du er ferdig, lukker du Scanner med <code>close()</code>.</p>

      <Reminder>Et <code>Reader</code> er et felles grensesnitt for tekst som kommer inn. Scanner bryr seg ikke om kilden er en fil, en String eller noe annet, så lenge den er en Reader.</Reminder>
      <CommonMistake several>
        <p><code>next()</code> leser ett ord, ikke en linje. Med <code>next()</code> på "Ola 25" får du "Ola", og "25" leses neste gang. Bruk <code>nextLine()</code> når du vil ha hele linjen.</p>
        <p>Å bruke <code>nextLine()</code> uten å sjekke <code>hasNextLine()</code> først gir <i>NoSuchElementException</i> når teksten er slutt.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut, når teksten er <code>"a b\nc"</code> og programmet bruker <code>nextLine()</code> to ganger og skriver ut hver linje?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>a b</b> og <b>c</b>. Første <code>nextLine()</code> gir hele første linje, inkludert mellomrommet. Den andre gir den siste linjen.</p>
      </LectureFold>
    </>
  );
}
