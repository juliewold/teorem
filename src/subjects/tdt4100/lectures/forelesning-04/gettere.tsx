import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 4.2: gettere og settere. En getter lar andre lese et felt. En setter lar andre endre det, og da bør den validere verdien.
export function TemaGettere() {
  return (
    <>
      <p>Når feltene er private, trenger andre en måte å lese dem på. Det er en <b>getter</b>: en metode som returnerer feltet, for eksempel <code>getSaldo()</code>. En <b>setter</b> endrer feltet, for eksempel <code>setEier(...)</code>.</p>

      <LessonCode language="java" code={`class Konto {
  private String eier;
  private double saldo;

  Konto(String eier) {
    this.eier = eier;
  }

  void deposit(double amount) {
    saldo = saldo + amount;
  }

  String getEier() {
    return eier;
  }

  double getSaldo() {
    return saldo;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto("Ola");
    k.deposit(100);
    System.out.println(k.getEier() + " har " + k.getSaldo());
  }
}`} />
      <LessonOutput output={"Ola har 100.0"} />

      <p>Legg merke til at <code>saldo</code> har en getter, men ingen setter. Saldoen endres bare med <code>deposit</code>, som sjekker beløpet. En setter for saldo ville gjort det mulig å hoppe over kontrollen.</p>

      <LessonTable label="Hvilke felt skal ha get og set" columns={["Felt", "Getter", "Setter", "Begrunnelse"]} rows={[
        ["eier", "ja", "ja, med sjekk", "kan byttes, men ikke være tomt"],
        ["saldo", "ja", "nei", "endres bare med deposit og withdraw"],
      ]} />

      <Reminder>Lag ikke en setter for hvert felt av vane. Hver setter er en åpning inn i objektet, og den må validere verdien.</Reminder>
      <CommonMistake>
        En setter som bare skriver <code>this.saldo = saldo;</code> uten sjekk gjør feltet like åpent som et <code>public</code>-felt. Setteren gir ingen beskyttelse hvis den ikke kontrollerer verdien.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Konto {
  private double saldo;

  void deposit(double amount) {
    saldo = saldo + amount;
  }

  double getSaldo() {
    return saldo;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto();
    k.deposit(25);
    double s = k.getSaldo();
    s = s + 100;
    System.out.println(k.getSaldo());
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>25.0</b>. <code>getSaldo()</code> returnerer en kopi av verdien. Å endre <code>s</code> endrer ikke feltet, fordi <code>double</code> er en primitiv verdi.</p>
      </LectureFold>
    </>
  );
}
