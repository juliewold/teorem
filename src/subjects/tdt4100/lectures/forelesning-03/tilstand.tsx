import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurTilstand } from "./figurer";

// Tema 3.3: metoder på objekter. En instansmetode leser eller endrer feltene til objektet den kalles på.
export function TemaTilstand() {
  return (
    <>
      <p>Et objekt har en <b>tilstand</b>, som er verdiene i feltene akkurat nå, og <b>oppførsel</b>, som er metodene. En metode som ikke er <code>static</code>, kalles på et objekt med punktum, for eksempel <code>k.deposit(100)</code>. Metoden ser da feltene til akkurat det objektet.</p>

      <LessonCode language="java" code={`class Konto {
  double saldo;

  void deposit(double amount) {
    saldo = saldo + amount;
  }

  boolean withdraw(double amount) {
    if (amount > saldo) {
      return false;
    }
    saldo = saldo - amount;
    return true;
  }

  public String toString() {
    return "Saldo: " + saldo;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto();
    k.deposit(100);
    boolean ok = k.withdraw(150);
    System.out.println(ok);
    System.out.println(k);
  }
}`} />
      <LessonOutput output={"false\nSaldo: 100.0"} />

      <p>Et <b>tilstandsdiagram</b> viser hvilke tilstander objektet kan være i, og hvilke kall som flytter det mellom dem. Øvingene i 2026 ber deg tegne ett før du skriver koden.</p>
      <FigurTilstand />

      <p><code>toString()</code> er en metode som Java kaller når et objekt skal skrives ut. Den må være <code>public</code> og returnere en <code>String</code>.</p>

      <Reminder>Når en metode endrer et felt, endrer den feltet for objektet den ble kalt på, og for ingen andre.</Reminder>
      <CommonMistake several>
        <p>Å kalle <code>deposit(100)</code> fra <code>main</code> uten et objekt gir <i>non-static method deposit(double) cannot be referenced from a static context</i>. Skriv <code>k.deposit(100)</code>.</p>
        <p>Å glemme <code>public</code> på <code>toString()</code> gir en feilmelding om at metoden ikke overstyrer metoden i <code>Object</code>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut? Legg merke til at ingen sjekker om saldo kan bli negativ.</p>
      <LessonCode language="java" code={`class Konto {
  double saldo;

  void deposit(double amount) {
    saldo = saldo + amount;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto();
    k.deposit(30);
    k.deposit(-10);
    System.out.println(k.saldo);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>20.0</b>. Metoden sjekker ikke verdien, så et negativt beløp legges til. Forelesning 4 viser hvordan en klasse kan stoppe slike verdier.</p>
      </LectureFold>
    </>
  );
}
