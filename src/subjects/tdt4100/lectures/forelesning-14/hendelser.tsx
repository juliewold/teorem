import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurHendelse } from "./figurer";

// Tema 14.3: hendelser. En knapp kaller en lambda når den trykkes. Lambdaen er en implementasjon av EventHandler.
export function TemaHendelser() {
  return (
    <>
      <p>En hendelse er noe som skjer i programmet, for eksempel at en knapp trykkes. Du registrerer hva som skal skje med <code>setOnAction</code>. Det tar en lambda, og lambdaen kalles hver gang knappen trykkes. Det er det samme mønsteret som i forelesning 13: et funksjonelt grensesnitt, implementert med en lambda.</p>

      <FigurHendelse />

      <LessonCode language="java" code={`import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class Main extends Application {
  @Override
  public void start(Stage vindu) {
    Label tekst = new Label("Ikke trykket");
    Button knapp = new Button("Trykk");

    knapp.setOnAction(e -> tekst.setText("Trykket"));

    vindu.setScene(new Scene(new VBox(10, tekst, knapp), 300, 150));
    vindu.show();
  }

  public static void main(String[] args) {
    launch(args);
  }
}`} />

      <p>Lambdaen tar en hendelse <code>e</code>, og du trenger den ikke i dette eksemplet. Variabelen <code>tekst</code> er effektivt endelig, siden du endrer innholdet i Label, ikke variabelen. Derfor kan lambdaen bruke den.</p>

      <Reminder>Du endrer innholdet i en komponent med metoder som <code>setText</code>. Du endrer ikke variabelen som peker på komponenten.</Reminder>
      <CommonMistake>
        Å kalle en metode i lambdaen som tar tid, for eksempel en lesing fra fil, mens den er i brukergrensesnittets tråd. Da fryser vinduet til metoden er ferdig.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvordan endrer du programmet over slik at teksten vises som <i>Trykket 1 gang</i> første gang, og <i>Trykket flere ganger</i> deretter? Hint: lagre antallet i et felt utenfor lambdaen.</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Lag et felt <code>int antall = 0</code> i klassen. I lambdaen øker du feltet med <code>antall++</code> og velger tekst med en <code>if</code>. Feltet kan endres fordi det er et felt i klassen og ikke en lokal variabel. Lambdaen kan endre felt, men ikke lokale variabler.</p>
      </LectureFold>
    </>
  );
}
