import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurHandlekurv } from "./figurer";

// Tema 7.2: grensesnitt som type. En liste av et grensesnitt kan holde alle klasser som implementerer det.
export function TemaKontrakt() {
  return (
    <>
      <p>Et grensesnitt kan brukes som variabeltype og som elementtype i en liste. Da kan listen holde objekter fra ulike klasser, så lenge de alle oppfyller kontrakten. Det er polymorfi (forelesning 6) med et grensesnitt i stedet for en superklasse.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

interface Betalbar {
  double pris();
}

class Bok implements Betalbar {
  @Override
  public double pris() {
    return 299.0;
  }
}

class Kaffe implements Betalbar {
  @Override
  public double pris() {
    return 35.5;
  }
}

public class Main {
  public static void main(String[] args) {
    ArrayList<Betalbar> handlekurv = new ArrayList<>();
    handlekurv.add(new Bok());
    handlekurv.add(new Kaffe());
    double sum = 0;
    for (Betalbar b : handlekurv) {
      sum = sum + b.pris();
    }
    System.out.println(sum);
  }
}`} />
      <LessonOutput output={"334.5"} />

      <FigurHandlekurv />

      <LessonSteps steps={[
        { title: "Løkken tar ett element om gangen", lines: [{ result: "\\text{b} \\in \\text{handlekurv}", reason: "Variabelen b har typen Betalbar. Kompilatoren vet bare at b kan svare på pris()." }] },
        { title: "Første runde: Bok", lines: [{ result: "\\text{sum} = 0 + 299.0", reason: "Det kjørende objektet er en Bok, så Bok-versjonen av pris() brukes." }] },
        { title: "Andre runde: Kaffe", lines: [{ result: "\\text{sum} = 299.0 + 35.5 = 334.5", reason: "Det kjørende objektet er en Kaffe, så Kaffe-versjonen brukes." }], answer: "334.5" },
      ]} />

      <Reminder>Løkken trenger ikke vite hvilke klasser som finnes. Den vet bare at hvert element oppfyller kontrakten. Nye klasser som implementerer <code>Betalbar</code> fungerer uten å endre løkken.</Reminder>
      <CommonMistake>
        Du kan ikke kalle en metode som bare finnes i <code>Bok</code>, for eksempel <code>b.forfatter()</code>, når <code>b</code> er av typen <code>Betalbar</code>. Grensesnittet bestemmer hvilke metoder du kan kalle, akkurat som variabeltypen i forelesning 6.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis <code>Kaffe</code> kostet 40.0 i stedet for 35.5?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>339.0</b>. 299.0 + 40.0 = 339.0. Bare prisen i <code>Kaffe</code> endres, og løkken er den samme.</p>
      </LectureFold>
    </>
  );
}
