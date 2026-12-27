import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurTryCatch } from "./figurer";

// Tema 8.2: try og catch. try-blokken er koden som kan feile. catch-blokken er koden som kjøres hvis den feiler.
export function TemaTryCatch() {
  return (
    <>
      <p>Med <code>try</code> markerer du koden som kan gi et unntak. Hvis et unntak oppstår, hoppes resten av <code>try</code>-blokken over, og <code>catch</code>-blokken kjøres. Deretter fortsetter programmet etter den. Python har tilsvarende <code>try</code> og <code>except</code>.</p>

      <LessonCode language="java" code={`public class Main {
  public static void main(String[] args) {
    String[] verdier = {"12", "abc", "7"};
    int sum = 0;
    for (String v : verdier) {
      try {
        sum = sum + Integer.parseInt(v);
      } catch (NumberFormatException e) {
        System.out.println("Hopper over: " + v);
      }
    }
    System.out.println(sum);
  }
}`} />
      <LessonOutput output={"Hopper over: abc\n19"} />

      <FigurTryCatch />

      <LessonSteps steps={[
        { title: "Første verdi: \"12\"", lines: [{ result: "\\text{sum} = 0 + 12 = 12", reason: "parseInt gir 12. Ingen feil, så catch-blokken hoppes over." }] },
        { title: "Andre verdi: \"abc\"", lines: [{ result: "\\text{parseInt}(\\text{\"abc\"}) \\Rightarrow \\text{NumberFormatException}", reason: "Teksten kan ikke gjøres om til et tall. Linjen med sum hoppes over, og catch skriver ut meldingen." }] },
        { title: "Tredje verdi: \"7\"", lines: [{ result: "\\text{sum} = 12 + 7 = 19", reason: "Løkken fortsetter. Programmet stopper ikke." }], answer: "19" },
      ]} />

      <Reminder>Bare linjene inne i <code>try</code> kan hoppes over. Linjene etter <code>catch</code> kjøres alltid, med mindre unntaket ikke er fanget.</Reminder>
      <CommonMistake several>
        <p>Å ha en tom <code>catch</code>-blokk, for eksempel <code>catch (Exception e) {"{ }"}</code>, skjuler feilen. Du ser ikke at noe gikk galt, og det er vanskelig å finne. Skriv i det minste en melding.</p>
        <p>Å fange en generell klasse som <code>Exception</code> der du egentlig vil fange en bestemt feil, kan skjule andre feil du ikke har tenkt på.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut? Løkken kjører for hver verdi i listen.</p>
      <LessonCode language="java" code={`public class Main {
  public static void main(String[] args) {
    String[] verdier = {"4", "x", "x", "5"};
    int antallFeil = 0;
    int sum = 0;
    for (String v : verdier) {
      try {
        sum = sum + Integer.parseInt(v);
      } catch (NumberFormatException e) {
        antallFeil = antallFeil + 1;
      }
    }
    System.out.println(sum);
    System.out.println(antallFeil);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>9</b> og <b>2</b>. Summen blir 4 + 5 = 9. Hver av de to <code>"x"</code>-verdiene gir en feil og øker telleren.</p>
      </LectureFold>
    </>
  );
}
