import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";

// Oppsummering av forelesning 12. Svarene er lukket fra start.
export function OppsummeringF12() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Observatør-observert: den observerte klassen kjenner bare til et grensesnitt, og observatørene registrerer seg selv.</li>
        <li>Den observerte klassen holder en liste av lyttere og kaller metoden fra grensesnittet på hver av dem, i rekkefølge.</li>
        <li>En lytter fjernes med samme objekt som ble lagt til. Listen tillater duplikater, så samme lytter kan varsles flere ganger.</li>
        <li>Ikke fjern elementer fra listen mens du går gjennom den. Gå gjennom en kopi, eller deleger listen til en egen klasse.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`import java.util.ArrayList;

interface Lytter {
  void prisEndret(String aksje, double ny);
}

class Teller implements Lytter {
  int antall = 0;

  @Override
  public void prisEndret(String aksje, double ny) {
    antall = antall + 1;
  }
}

class Aksje {
  private final ArrayList<Lytter> lyttere = new ArrayList<>();

  void leggTilLytter(Lytter l) {
    lyttere.add(l);
  }

  void settPris(double ny) {
    for (Lytter l : lyttere) {
      l.prisEndret("EQNR", ny);
    }
  }
}

public class Main {
  public static void main(String[] args) {
    Aksje a = new Aksje();
    Teller t = new Teller();
    a.leggTilLytter(t);
    a.leggTilLytter(t);
    a.settPris(1.0);
    a.settPris(2.0);
    System.out.println(t.antall);
  }
}`} />
      <LessonOutput output={"4"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>4</b>. Teller står to ganger i listen, så den får to varsler per <code>settPris</code>. Det er to kall, så tallet blir 4.</p>
      </LectureFold>

      <p><b>2.</b> Hvorfor er det ikke nødvendig å endre <code>Aksje</code> når du legger til en ny lytter, og hva er det som må finnes for at det skal fungere?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Aksje kjenner bare til grensesnittet <code>Lytter</code>. Den nye lytteren må implementere grensesnittet, og må være registrert med <code>leggTilLytter</code>. Da varsles den som de andre.</p>
      </LectureFold>
    </>
  );
}
