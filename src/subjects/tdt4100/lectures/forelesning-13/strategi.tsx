import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurStrategi } from "./figurer";

// Tema 13.3: strategi. En klasse får en oppførsel utenfra, og kan bruke en annen oppførsel uten å endres.
export function TemaStrategy() {
  return (
    <>
      <p>I <b>strategi-mønsteret</b> har en klasse et felt av et grensesnitt. Grensesnittet beskriver én oppgave, for eksempel å regne ut rabatt. Den som lager objektet velger hvilken implementasjon som skal brukes. Klassen selv endres ikke når du bytter strategi.</p>

      <FigurStrategi />

      <LessonCode language="java" code={`@FunctionalInterface
interface Rabattregel {
  double rabatt(double pris);
}

class Kasse {
  private final Rabattregel regel;

  Kasse(Rabattregel regel) {
    this.regel = regel;
  }

  double betal(double pris) {
    return regel.rabatt(pris);
  }
}

public class Main {
  public static void main(String[] args) {
    Kasse medlem = new Kasse(p -> p * 0.9);
    Kasse kupong = new Kasse(p -> p - 50);
    System.out.println(medlem.betal(200));
    System.out.println(kupong.betal(200));
  }
}`} />
      <LessonOutput output={"180.0\n150.0"} />

      <p>Kasse vet ikke hvordan rabatten regnes ut. Den kaller bare <code>regel.rabatt</code>. Hvis du vil ha en rabatt som må huskes, kan du lage en egen klasse, for eksempel <code>Medlemsrabatt implements Rabattregel</code>, og gi den til konstruktøren på samme måte.</p>

      <Reminder>Strategien gis til objektet, og kan byttes ved å lage et nytt Kasse-objekt. Den trenger ikke være en ny klasse for hver regel.</Reminder>
      <CommonMistake>
        Å lage en ny underklasse av Kasse for hver rabatt. Da må du endre klasseoppsettet hver gang reglene endres, og du kan ikke bruke to rabatter i samme program uten å lage to klasser.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis <code>medlem</code> bruker lambdaen <code>p -&gt; p / 2</code>, og <code>betal(50)</code> kalles?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>25.0</b>. Kasse kaller strategien, og strategien deler prisen på 2. Kasse endres ikke.</p>
      </LectureFold>
    </>
  );
}
