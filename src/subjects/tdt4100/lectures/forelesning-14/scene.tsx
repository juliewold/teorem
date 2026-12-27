import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurVindu } from "./figurer";

// Tema 14.2: scene, layout og komponenter. Komponentene legges i en layout, som ordner dem i rader eller kolonner.
export function TemaScene() {
  return (
    <>
      <p>En <code>Scene</code> er innholdet i vinduet. Den har én rot, som er en layout eller en komponent. En layout er en beholder som ordner komponentene. <code>VBox</code> legger dem i en kolonne, og <code>HBox</code> i en rad. En <code>Label</code> viser tekst, og en <code>Button</code> kan trykkes.</p>

      <FigurVindu />

      <LessonCode language="java" code={`import javafx.geometry.Insets;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class Main extends javafx.application.Application {
  @Override
  public void start(Stage vindu) {
    Label tekst = new Label("Velkommen");
    Button knapp = new Button("Neste");

    VBox rot = new VBox(10, tekst, knapp);
    rot.setPadding(new Insets(20));

    vindu.setTitle("Velkomst");
    vindu.setScene(new Scene(rot, 300, 150));
    vindu.show();
  }

  public static void main(String[] args) {
    launch(args);
  }
}`} />

      <p>Tallet 10 i <code>new VBox(10, ...)</code> gir 10 piksler mellom komponentene. <code>Insets</code> gir avstanden fra kanten.</p>

      <Reminder>Layouten bestemmer plasseringen. Du skal ikke sette absolutte posisjoner på hver komponent, med mindre du har en god grunn. Da blir programmet vanskelig å endre.</Reminder>
      <CommonMistake>
        Å legge komponenter direkte i <code>Scene</code> uten layout. Da kan bare én komponent vises, og den andre legger seg oppå den.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvilken layout bør du bruke for å få en knapp til venstre for en tekst, på samme linje?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Bruk <code>HBox</code>, som legger komponentene i en rad. <code>new HBox(10, knapp, tekst)</code> gir knappen først, til venstre.</p>
      </LectureFold>
    </>
  );
}
