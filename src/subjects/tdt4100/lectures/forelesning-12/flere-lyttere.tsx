import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 12.3: flere observatører og avmelding. En observert klasse kan ha mange lyttere, og en lytter kan fjernes igjen.
export function TemaFlereLyttere() {
  return (
    <>
      <p>En observert klasse kan ha så mange observatører som du vil. Hver registreres med <code>leggTilLytter</code>. For å slutte å få varsler, må observatøren fjernes med <code>fjernLytter</code>. Det er vanlig å trenge begge metodene, for eksempel når et vindu lukkes.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

interface Lytter {
  void prisEndret(String aksje, double ny);
}

class Aksje {
  private final String navn;
  private final ArrayList<Lytter> lyttere = new ArrayList<>();

  Aksje(String navn) {
    this.navn = navn;
  }

  void leggTilLytter(Lytter l) {
    lyttere.add(l);
  }

  void fjernLytter(Lytter l) {
    lyttere.remove(l);
  }

  void settPris(double ny) {
    for (Lytter l : lyttere) {
      l.prisEndret(navn, ny);
    }
  }
}

class Skjerm implements Lytter {
  @Override
  public void prisEndret(String aksje, double ny) {
    System.out.println(aksje + " er nå " + ny);
  }
}

class Teller implements Lytter {
  private int antall = 0;

  @Override
  public void prisEndret(String aksje, double ny) {
    antall = antall + 1;
  }

  int getAntall() {
    return antall;
  }
}

public class Main {
  public static void main(String[] args) {
    Aksje a = new Aksje("EQNR");
    Skjerm skjerm = new Skjerm();
    Teller teller = new Teller();
    a.leggTilLytter(skjerm);
    a.leggTilLytter(teller);
    a.settPris(312.5);
    a.fjernLytter(skjerm);
    a.settPris(330.0);
    System.out.println(teller.getAntall());
  }
}`} />
      <LessonOutput output={"EQNR er nå 312.5\n2"} />

      <p>Legg merke til at <code>skjerm</code> ble laget først og lagret i en variabel. Hvis du bare sender <code>new Skjerm()</code> inn, får du ingen referanse til å fjerne den igjen senere.</p>

      <Reminder>En observatør fjernes med samme objekt som ble lagt til. To ulike <code>Skjerm</code>-objekter er ikke like for <code>remove</code>, med mindre du overstyrer <code>equals</code> (forelesning 5).</Reminder>
      <CommonMistake>
        Å glemme <code>fjernLytter</code> gjør at en lytter fortsetter å motta varsler etter at den ikke trenger dem. Det gir lekkasje av minne, og uventet oppførsel når en gammel lytter fortsatt endrer tilstand.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut, hvis <code>a.leggTilLytter(teller)</code> kalles to ganger med den samme teller før det første <code>settPris</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Teller får to varsler per endring, siden den står to ganger i listen. Hvis det bare er ett <code>settPris</code>, skrives det ut <b>2</b>. Listen tillater duplikater, så du må sjekke selv om du vil unngå det.</p>
      </LectureFold>
    </>
  );
}
