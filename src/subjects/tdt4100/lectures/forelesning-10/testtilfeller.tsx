import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 10.2: testtilfeller. Velg tilfeller som dekker vanlige bruk, grensene for gyldige verdier og det ugyldige.
export function TemaTesttilfeller() {
  return (
    <>
      <p>Du kan ikke teste alle mulige verdier. Velg i stedet noen tilfeller som representerer hver gruppe. En <b>grensetilfelle</b> er verdien akkurat på grensen, for eksempel nøyaktig full kopp, tom kopp eller null krus.</p>

      <LessonTable label="Testtilfeller for en kopp med kapasitet 2.0" columns={["Tilfelle", "Inndata", "Forventet"]} rows={[
        ["Vanlig", "fyll med 0.5", "0.5"],
        ["Nøyaktig full", "fyll med 2.0", "2.0"],
        ["Over kapasitet", "fyll med 5.0", "2.0"],
        ["Ingenting", "fyll med 0", "0.0"],
      ]} />

      <LessonCode language="java" code={`class Kopp {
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

public class Main {
  static void sjekk(String navn, double faktisk, double forventet) {
    if (faktisk == forventet) {
      System.out.println("OK: " + navn);
    } else {
      System.out.println("FEIL: " + navn + " ga " + faktisk);
    }
  }

  public static void main(String[] args) {
    Kopp kopp = new Kopp(2.0);
    kopp.fyll(0.5);
    sjekk("vanlig", kopp.getInnhold(), 0.5);
    kopp.fyll(5.0);
    sjekk("over kapasitet", kopp.getInnhold(), 2.0);
    Kopp tom = new Kopp(2.0);
    tom.fyll(0);
    sjekk("ingenting", tom.getInnhold(), 0.0);
  }
}`} />
      <LessonOutput output={"OK: vanlig\nOK: over kapasitet\nOK: ingenting"} />

      <p>Tallene 0.5 og 2.0 kan representeres nøyaktig i <code>double</code>. For andre desimaltall, for eksempel 0.1 + 0.2, er ikke sammenligning med <code>==</code> trygg. Da sjekker du at forskjellen er mindre enn en liten toleranse.</p>

      <Reminder>Test også ugyldig input der klassen skal kaste et unntak. Det er ofte her feil oppdages sent.</Reminder>
      <CommonMistake>
        Å teste bare de tilfellene du tenkte på når du skrev koden, gir en falsk trygghet. Gå gjennom grensene og tenk: hva skjer med null, med negative tall og med en verdi som er akkurat for stor?
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Legg til et testtilfelle der koppen fylles to ganger med 1.5. Hva skrives ut for det tilfellet, med forventet verdi 2.0?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>OK</b>. Første påfyll gir 1.5. Andre gir <code>Math.min(2.0, 3.0)</code>, altså 2.0, så koppen er full og ikke overfylt.</p>
      </LectureFold>
    </>
  );
}
