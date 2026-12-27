import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 3.2: felt, konstruktør og this. En konstruktør kjører når et objekt lages, og setter startverdier.
export function TemaKonstruktor() {
  return (
    <>
      <p>En <b>konstruktør</b> har samme navn som klassen og ingen returtype. Den kjøres én gang, når du skriver <code>new</code>. Her setter den startverdiene for objektet.</p>

      <LessonCode language="java" code={`class Konto {
  String eier;
  double saldo;

  Konto(String eier, double startsaldo) {
    this.eier = eier;
    this.saldo = startsaldo;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto("Ola", 250.0);
    System.out.println(k.eier + ": " + k.saldo);
  }
}`} />
      <LessonOutput output={"Ola: 250.0"} />

      <p><code>this</code> betyr «dette objektet». <code>this.saldo</code> er feltet i objektet, og <code>startsaldo</code> er parameteren som ble sendt inn. Navnene er ulike, så det er lett å se hva som er hva. Å kalle parameteren <code>saldo</code> er vanlig, men da må du bruke <code>this</code> for feltet.</p>

      <Reminder>Når en klasse har en konstruktør, må du gi den alle argumentene. Har du ingen konstruktør skrevet selv, får klassen en tom konstruktør som Java lager.</Reminder>
      <CommonMistake several>
        <p>Å skrive <code>saldo = saldo;</code> i konstruktøren gjør ingenting. Den tilordner parameteren til seg selv, og feltet forblir 0.0. Bruk <code>this.saldo = saldo;</code>.</p>
        <p>Å skrive <code>new Konto()</code> når konstruktøren krever to argumenter, gir <i>constructor Konto in class Konto cannot be applied to given types</i>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Konto {
  double saldo;

  Konto(double startsaldo) {
    saldo = startsaldo * 2;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto(40);
    System.out.println(k.saldo);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>80.0</b>. Konstruktøren får 40, ganger med 2 og setter feltet <code>saldo</code>. Her er ikke <code>this</code> nødvendig, fordi parameteren har et annet navn.</p>
      </LectureFold>
    </>
  );
}
