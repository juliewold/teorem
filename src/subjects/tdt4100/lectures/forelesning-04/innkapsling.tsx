import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurInnkapsling } from "./figurer";

// Tema 4.1: innkapsling. Feltene skjules, og objektet endres bare gjennom metodene sine.
export function TemaInnkapsling() {
  return (
    <>
      <p><b>Innkapsling</b> betyr at et objekt skjuler sine felt, og at andre bare bruker metodene klassen tilbyr. Da kan klassen sørge for at feltene aldri får ugyldige verdier. Det er gjort med nøkkelordet <code>private</code>.</p>

      <LessonCode language="java" code={`class Konto {
  private double saldo;

  void deposit(double amount) {
    saldo = saldo + amount;
  }

  double getBalance() {
    return saldo;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto();
    k.deposit(200);
    System.out.println(k.getBalance());
    // k.saldo = -1000;   // kompileringsfeil: saldo er private
  }
}`} />
      <LessonOutput output={"200.0"} />

      <LessonTable label="Synlighet i Java" columns={["Nøkkelord", "Hvem kan bruke det", "Brukes til"]} rows={[
        ["private", "bare koden i samme klasse", "felt, og metoder som bare klassen trenger"],
        ["public", "alle", "metoder andre skal kalle"],
      ]} />
      <p>Regelen er å bruke minst mulig tilgang. Gjør alle felt <code>private</code>, og gjør metodene <code>public</code> bare når andre trenger dem.</p>

      <FigurInnkapsling />

      <Reminder><code>private</code> gjelder klassen, ikke objektet. Metoder i <code>Konto</code> kan lese feltet til et annet <code>Konto</code>-objekt. Det er klassen som bestemmer hvordan feltene brukes.</Reminder>
      <CommonMistake>
        Å gjøre alle felt <code>public</code> for å slippe å skrive metoder gir kode der alle andre kan sette saldo til en hvilken som helst verdi. Feilene oppstår da på steder der du ikke ser dem.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvilken feilmelding gir <code>k.saldo = -1000;</code> i koden over, og hvorfor?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Feilmeldingen er <i>saldo has private access in Konto</i>. Feltet er privat, så koden utenfor klassen har ikke lov til å se det. Bruk <code>deposit</code> i stedet.</p>
      </LectureFold>
    </>
  );
}
