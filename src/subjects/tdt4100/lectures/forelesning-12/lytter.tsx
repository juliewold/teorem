import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurVarsling } from "./figurer";

// Tema 12.2: et lytter-grensesnitt. Den observerte klassen har en liste av lyttere, og varsler dem med en metode fra grensesnittet.
export function TemaLytter() {
  return (
    <>
      <p>Først lager du et grensesnitt for observatøren, her <code>Lytter</code>. Den observerte klassen holder en liste av <code>Lytter</code>-objekter. Når prisen endres, går den gjennom listen og kaller metoden på hver av dem.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

interface Lytter {
  void prisEndret(String aksje, double ny);
}

class Aksje {
  private final String navn;
  private double pris;
  private final ArrayList<Lytter> lyttere = new ArrayList<>();

  Aksje(String navn, double pris) {
    this.navn = navn;
    this.pris = pris;
  }

  void leggTilLytter(Lytter l) {
    lyttere.add(l);
  }

  void settPris(double ny) {
    pris = ny;
    for (Lytter l : lyttere) {
      l.prisEndret(navn, ny);
    }
  }

  double getPris() {
    return pris;
  }
}

class Skjerm implements Lytter {
  @Override
  public void prisEndret(String aksje, double ny) {
    System.out.println(aksje + " er nå " + ny);
  }
}

public class Main {
  public static void main(String[] args) {
    Aksje a = new Aksje("EQNR", 300.0);
    a.leggTilLytter(new Skjerm());
    a.settPris(312.5);
    System.out.println("Pris: " + a.getPris());
  }
}`} />
      <LessonOutput output={"EQNR er nå 312.5\nPris: 312.5"} />

      <LessonSteps steps={[
        { title: "Registrering", lines: [{ result: "\\text{lyttere} = [\\text{Skjerm}]", reason: "leggTilLytter legger Skjerm-objektet inn i listen. Aksjen vet ikke hva Skjerm gjør." }] },
        { title: "Endring", lines: [{ result: "\\text{pris} = 312.5", reason: "settPris setter feltet først, og varsler deretter." }] },
        { title: "Varsling", lines: [{ result: "\\text{Skjerm får } 312.5", reason: "Løkken kaller prisEndret på hver lytter. Skjerm skriver ut linjen." }], answer: "EQNR er nå 312.5" },
      ]} />

      <FigurVarsling />

      <Reminder>Rekkefølgen i listen er rekkefølgen varslene kommer i. Du kan ikke regne med en annen rekkefølge uten å kode for det.</Reminder>
      <CommonMistake>
        Å sette <code>pris = ny</code> etter varslingen i stedet for før, gir observatørene en gammel verdi hvis de leser <code>getPris()</code>. Oppdater tilstanden først, og varsle etterpå.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis <code>settPris(301.0)</code> kalles i stedet for 312.5?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>EQNR er nå 301.0</b> og <b>Pris: 301.0</b>. Samme kode kjører, bare verdien er en annen.</p>
      </LectureFold>
    </>
  );
}
