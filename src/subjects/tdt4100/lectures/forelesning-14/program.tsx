import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 14.1: et JavaFX-program. Programmet utvider Application, og start-metoden får vinduet.
export function TemaProgram() {
  return (
    <>
      <p><b>JavaFX</b> er et bibliotek for grafiske brukergrensesnitt i Java. Et program bygger en scene med komponenter og viser den i et vindu. Det er ikke et tekstgrensesnitt: programmet venter på brukerens handlinger og reagerer på dem.</p>
      <p>Et JavaFX-program har en klasse som utvider <code>Application</code>. Metoden <code>start</code> får et <code>Stage</code>-objekt, som er vinduet. Programmet startes med <code>launch</code> i <code>main</code>, som kaller <code>start</code> for deg.</p>

      <LessonCode language="java" code={`import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.stage.Stage;

public class Main extends Application {
  @Override
  public void start(Stage vindu) {
    Label tekst = new Label("Hei");
    vindu.setTitle("Min app");
    vindu.setScene(new Scene(tekst, 300, 150));
    vindu.show();
  }

  public static void main(String[] args) {
    launch(args);
  }
}`} />

      <p>Legg merke til at <code>main</code> ikke lager vinduet selv. JavaFX lager <code>Stage</code> og kaller <code>start</code>. Du setter opp innholdet i <code>start</code> og kaller <code>show</code> til slutt.</p>

      <Reminder>JavaFX må ligge på klassestien i tillegg til Java. Det er ikke med i standardbiblioteket. Utviklingsmiljøet kan legge det til for deg, eller du kan oppgi modulene med <code>--module-path</code>.</Reminder>
      <CommonMistake>
        Å lage en <code>Stage</code> eller en <code>Scene</code> i <code>main</code>, og ikke i <code>start</code>. Da kan programmet starte uten at vinduet vises, eller feile med en melding om at JavaFX ikke er startet.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva må endres for at vinduet skal få tittelen <i>Notater</i> og være 200 piksler bredt, med høyde 100?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Sett <code>vindu.setTitle("Notater")</code>, og endre <code>new Scene(tekst, 300, 150)</code> til <code>new Scene(tekst, 200, 100)</code>. Resten av koden er uendret.</p>
      </LectureFold>
    </>
  );
}
