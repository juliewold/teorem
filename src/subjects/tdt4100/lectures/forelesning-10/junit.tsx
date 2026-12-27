import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 10.3: enhetstester med JUnit. JUnit kjører hver metode merket @Test og rapporterer hvilke som feiler.
export function TemaJUnit() {
  return (
    <>
      <p>I øving 3 bruker du JUnit til å teste <code>CoffeeCup</code>. JUnit kjører hver metode merket med <code>@Test</code>. Den sjekker påstandene med <code>assertEquals</code>, <code>assertTrue</code> og <code>assertThrows</code>. Hver testmetode skal teste én ting og kunne kjøres alene.</p>
      <p>Testene kjøres i utviklingsmiljøet du bruker, for eksempel VS Code eller IntelliJ, som har JUnit innebygd. Det er vanlig å ha én testklasse per klasse, med navn som <code>KoppTest</code>. Klassen <code>Kopp</code> er den samme som i tema 10.2.</p>

      <LessonCode language="java" code={`import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class Kopp {
  private final double kapasitet;
  private double innhold;

  Kopp(double kapasitet) {
    this.kapasitet = kapasitet;
    this.innhold = 0;
  }

  void fyll(double mengde) {
    innhold = Math.min(kapasitet, innhold + mengde);
  }

  double getInnhold() {
    return innhold;
  }
}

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
      <p><b>1.</b> Hva forteller JUnit hvis klassen <code>Kopp</code> har en feil og bruker <code>Math.max</code> i stedet for <code>Math.min</code> i <code>fyll</code>? Hvilke tester feiler?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>To tester feiler: <b>fyllStopperVedKapasitet</b> og <b>fyllMedNullGirTom</b>. Med <code>Math.max</code> blir innholdet 5.0 i stedet for 2.0, og 2.0 i stedet for 0.0. Testen <b>nyKoppErTom</b> består fortsatt, siden den ikke kaller <code>fyll</code>. JUnit viser forventet og faktisk verdi for hver feilende test.</p>
      </LectureFold>
    </>
  );
}
