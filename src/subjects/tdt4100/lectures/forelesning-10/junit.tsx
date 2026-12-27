import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 10.3: enhetstester med JUnit. JUnit kjører hver metode merket @Test og rapporterer hvilke som feiler.
export function TemaJUnit() {
  return (
    <>
      <p>I øving 3 bruker du JUnit til å teste <code>CoffeeCup</code>. JUnit kjører hver metode merket med <code>@Test</code>. Den sjekker påstandene med <code>assertEquals</code>, <code>assertTrue</code> og <code>assertThrows</code>. Hver testmetode skal teste én ting og kunne kjøres alene.</p>
      <p>Eksemplet vises uten kjøring her, siden JUnit ligger i utviklingsmiljøet du bruker, for eksempel VS Code eller IntelliJ. Det er vanlig å ha én testklasse per klasse, med navn som <code>KoppTest</code>.</p>

      <LessonCode language="java" code={`import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

public class KoppTest {
  @Test
  void nyKoppErTom() {
    assertEquals(0.0, new Kopp(2.0).getInnhold(), 0.001);
  }

  @Test
  void fyllStopperVedKapasitet() {
    Kopp kopp = new Kopp(2.0);
    kopp.fyll(5.0);
    assertEquals(2.0, kopp.getInnhold(), 0.001);
  }

  @Test
  void fyllMedNullGirTom() {
    Kopp kopp = new Kopp(2.0);
    kopp.fyll(0);
    assertEquals(0.0, kopp.getInnhold(), 0.001);
  }
}`} />

      <p><code>assertEquals(forventet, faktisk, toleranse)</code> sammenligner to tall. Rekkefølgen er viktig: forventet verdi først. Den tredje verdien er toleransen for desimaltall. <code>assertThrows</code> sjekker at kallet kaster riktig unntak, for eksempel når en klasse skal avvise ugyldig input.</p>

      <Reminder>Testene skal være uavhengige. Hver test lager sine egne objekter, slik at rekkefølgen ikke betyr noe.</Reminder>
      <CommonMistake several>
        <p>Å ha <code>assertEquals(faktisk, forventet)</code> med feil rekkefølge gir feil melding når testen feiler, men den godkjenner fortsatt riktige verdier. Skriv forventet verdi først.</p>
        <p>Å glemme <code>@Test</code> gjør at JUnit ikke kjører metoden. Testen ser ut til å være laget, men den kjøres aldri.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva forteller JUnit hvis testen <code>fyllStopperVedKapasitet</code> over er riktig, men klassen har en feil og bruker <code>Math.max</code> i stedet for <code>Math.min</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Testen feiler. Med <code>Math.max</code> blir innholdet 5.0 i stedet for 2.0, og <code>assertEquals</code> rapporterer forventet 2.0 og faktisk 5.0. Det er den rapporten du leser for å finne feilen.</p>
      </LectureFold>
    </>
  );
}
