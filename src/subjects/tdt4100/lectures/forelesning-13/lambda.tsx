import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurLambda } from "./figurer";

// Tema 13.2: lambdaer. En lambda er en kort måte å skrive oppførselen til et funksjonelt grensesnitt.
export function TemaLambda() {
  return (
    <>
      <p>En lambda skrives med parametere til venstre for pilen <code>-&gt;</code> og en kropp til høyre. Typen til parametrene settes av grensesnittet, så du skriver ikke typer i lambdaen.</p>

      <FigurLambda />

      <p>En lambda kan bruke variabler fra der den er laget, men bare hvis variablene er <b>effektivt endelige</b>. Det betyr at de ikke endres etter at lambdaen er laget. Lambdaen tar en kopi av verdien, og Java forbyr endring for å unngå at to steder ser ulike verdier.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

@FunctionalInterface
interface Sjekk {
  boolean oppfyller(int tall);
}

public class Main {
  public static void main(String[] args) {
    ArrayList<Integer> tall = new ArrayList<>();
    tall.add(1);
    tall.add(5);
    tall.add(2);
    tall.add(7);

    int terskel = 3;
    Sjekk storre = t -> t > terskel;

    for (int t : tall) {
      if (storre.oppfyller(t)) {
        System.out.println(t);
      }
    }
  }
}`} />
      <LessonOutput output={"5\n7"} />

      <LessonSteps steps={[
        { title: "Lambda laget", lines: [{ result: "\\text{storre}: \\; t \\mapsto t > 3", reason: "Lambdaen tar en kopi av terskel, som er 3 og ikke endres." }] },
        { title: "Første tall", lines: [{ result: "1 > 3 \\text{ er usann}", reason: "1 skrives ikke ut." }] },
        { title: "Andre tall", lines: [{ result: "5 > 3 \\text{ er sann}", reason: "5 skrives ut." }], answer: "5" },
        { title: "Siste tall", lines: [{ result: "7 > 3 \\text{ er sann}", reason: "7 skrives ut. Utskriften er 5 og 7." }], answer: "7" },
      ]} />

      <Reminder>Du kan skrive en metodereferanse, for eksempel <code>Math::abs</code>, når lambdaen bare kaller én eksisterende metode med de samme parameterne. Det er en annen skrivemåte for det samme.</Reminder>
      <CommonMistake>
        Å endre <code>terskel</code> etter at lambdaen er laget gir kompileringsfeil, fordi variabelen ikke lenger er effektivt endelig. Lag en ny variabel i stedet.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis lambdaen endres til <code>t -&gt; t % 2 == 0</code>, og listen er den samme?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>2</b>. Bare partall er sanne. Listen er 1, 5, 2, 7, så det er bare 2 som oppfyller kravet.</p>
      </LectureFold>
    </>
  );
}
