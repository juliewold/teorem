import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 8.3: egne unntak. En metode som kan kaste et unntak, må si det i signaturen med throws, hvis unntaket er checked.
export function TemaEgneUnntak() {
  return (
    <>
      <p>Du kan lage egne unntak som beskriver feil i din egen logikk. Arv fra <code>Exception</code>, og kall superkonstruktøren med meldingen. For å kaste unntaket bruker du <code>throw new</code>. Metoden som kaster det, erklærer det med <code>throws</code> i signaturen.</p>
      <p>Det finnes to hovedtyper. <b>Checked</b> unntak arver fra <code>Exception</code>, og kompilatoren krever at de enten fanges eller erklæres med <code>throws</code>. <b>Unchecked</b> unntak arver fra <code>RuntimeException</code>, og de krever ingen erklæring. <code>IllegalArgumentException</code> fra forelesning 4 er unchecked.</p>

      <LessonCode language="java" code={`class ForLiteSaldo extends Exception {
  ForLiteSaldo(String melding) {
    super(melding);
  }
}

class Konto {
  double saldo;
  Konto(double saldo) {
    this.saldo = saldo;
  }

  void trekk(double belop) throws ForLiteSaldo {
    if (belop > saldo) {
      throw new ForLiteSaldo("Saldo er for lav: " + saldo);
    }
    saldo = saldo - belop;
  }
}

public class Main {
  public static void main(String[] args) {
    Konto k = new Konto(100);
    try {
      k.trekk(30);
      k.trekk(150);
      System.out.println("Ok");
    } catch (ForLiteSaldo e) {
      System.out.println(e.getMessage());
    }
    System.out.println(k.saldo);
  }
}`} />
      <LessonOutput output={"Saldo er for lav: 70.0\n70.0"} />

      <p>Legg merke til at <code>trekk(150)</code> aldri fullfører. Når <code>throw</code> kjøres, hoppes resten av metoden over, og <code>saldo</code> endres ikke. Det er en fordel: objektet blir i en gyldig tilstand.</p>

      <Reminder>Ved checked unntak må kalleren enten fange det med <code>try</code> eller erklære det med <code>throws</code> i sin egen signatur. Det tvinger deg til å tenke på feilen.</Reminder>
      <CommonMistake several>
        <p>Å kalle <code>k.trekk(30)</code> uten <code>try</code> og uten <code>throws</code> i <code>main</code> gir <i>unreported exception ForLiteSaldo; must be caught or declared to be thrown</i>.</p>
        <p>Å glemme <code>throws</code> i signaturen til metoden som kaster, gir samme feil, fordi <code>throw</code> krever det for checked unntak.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut? Bruk klassene fra eksemplet over, men endre startsaldo til 20.</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Saldo er for lav: 20.0</b> og <b>20.0</b>. Første uttrekk på 30 feiler allerede, så <code>trekk(150)</code> kjøres aldri. Saldoen er uendret.</p>
      </LectureFold>
    </>
  );
}
