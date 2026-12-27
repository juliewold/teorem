import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 4.3: validering. En metode sjekker argumentene sine før den endrer tilstanden. Ugyldige verdier gir et unntak.
export function TemaValidering() {
  return (
    <>
      <p>En <b>gyldig tilstand</b> er en tilstand som objektet skal kunne være i. For en konto betyr det at saldoen ikke er negativ. Klassen må sørge for det selv, for ingen andre kan gjøre det for den.</p>

      <LessonCode language="java" code={`class Konto {
  private double saldo;

  void deposit(double amount) {
    if (amount <= 0) {
      throw new IllegalArgumentException("Beløpet må være positivt");
    }
    saldo = saldo + amount;
  }

  double getBalance() {
    return saldo;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto();
    k.deposit(100);
    System.out.println(k.getBalance());
  }
}`} />
      <LessonOutput output={"100.0"} />

      <LessonSteps steps={[
        { title: "Sjekken kjører først", lines: [{ result: "\\text{amount} \\le 0", reason: "Metoden sjekker verdien før den gjør noe med saldo." }] },
        { title: "Ugyldig verdi kaster et unntak", lines: [{ result: "\\text{throw new IllegalArgumentException(...)}", reason: "Metoden stopper med en gang. Feltet saldo er ikke endret." }] },
        { title: "Gyldig verdi endrer feltet", lines: [{ result: "\\text{saldo} = \\text{saldo} + \\text{amount}", reason: "Bare når verdien er god, skjer endringen." }], answer: "saldo er aldri negativ" },
      ]} />

      <p>Kall <code>k.deposit(-5)</code> i koden over, og programmet stopper med en melding som starter med <code>Exception in thread "main" java.lang.IllegalArgumentException</code>. Unntak håndterer du i forelesning 8.</p>

      <Reminder><code>throw</code> stopper metoden der den står. Det som kommer etter linjen, kjøres ikke.</Reminder>
      <CommonMistake>
        Å bare skrive ut en feilmelding og legge til beløpet likevel, gir en ugyldig tilstand. Melding er ikke validering. Verdien må stoppes før den endrer feltet.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Skrives det ut noe? Hvorfor?</p>
      <LessonCode language="java" code={`class Konto {
  private double saldo;

  void deposit(double amount) {
    if (amount <= 0) {
      throw new IllegalArgumentException("Beløpet må være positivt");
    }
    saldo = saldo + amount;
  }

  double getBalance() {
    return saldo;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto();
    k.deposit(40);
    k.deposit(0);
    System.out.println(k.getBalance());
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Nei, ingenting skrives ut. <code>k.deposit(0)</code> kaster et unntak, fordi 0 er ikke positivt. Linjen med <code>println</code> nås aldri.</p>
      </LectureFold>
    </>
  );
}
