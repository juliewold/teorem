import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 3. Svarene er lukket fra start.
export function OppsummeringF3() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>En klasse beskriver felt og metoder. <code>new</code> lager et objekt, og en variabel av klassetypen peker til det.</li>
        <li>Konstruktøren har klassens navn, ingen returtype, og setter startverdier. <code>this</code> peker på objektet.</li>
        <li>Instansmetoder kalles med punktum og endrer feltene til objektet de ble kalt på.</li>
        <li>Når to variabler peker til samme objekt, ser de samme felt. <code>==</code> sammenligner referanser.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Konto {
  double saldo;

  void deposit(double amount) {
    saldo = saldo + amount;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto a = new Konto();
    a.deposit(20);
    Konto b = new Konto();
    b.deposit(5);
    b = a;
    b.deposit(1);
    System.out.println(a.saldo);
    System.out.println(b.saldo);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>21.0</b> to ganger. Etter <code>b = a</code> peker <code>b</code> til objektet til <code>a</code>. Innskuddet på 1 går derfor til det samme objektet, og både <code>a</code> og <code>b</code> viser 21.0.</p>
      </LectureFold>

      <p><b>2.</b> Hva er forskjellen på <code>a == b</code> og <code>a.saldo == b.saldo</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p><code>a == b</code> sjekker om de to variablene peker til samme objekt. <code>a.saldo == b.saldo</code> sjekker om de to feltene har samme verdi. To ulike objekter kan ha samme saldo uten at <code>a == b</code> er sant.</p>
      </LectureFold>
    </>
  );
}
