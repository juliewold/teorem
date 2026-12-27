import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurReferanse } from "./figurer";

// Tema 3.4: referanser. En variabel av klassetype holder en referanse til objektet, ikke selve objektet.
export function TemaReferanser() {
  return (
    <>
      <p>Når du skriver <code>Konto b = a;</code>, lager du ikke et nytt objekt. Begge variablene peker nå til samme objekt. Det er den vanligste feilen med objekter, og den er viktig å forstå før du skriver metoder som endrer felt.</p>

      <LessonCode language="java" code={`class Konto {
  double saldo;
}

public class Main {
  public static void main(String[] args) {
    Konto a = new Konto();
    Konto b = a;
    b.saldo = 50;
    System.out.println(a.saldo);

    Konto c = new Konto();
    c.saldo = 50;
    System.out.println(a == b);
    System.out.println(a == c);
  }
}`} />
      <LessonOutput output={"50.0\ntrue\nfalse"} />

      <h3>Følg programmet linje for linje</h3>
      <p>Tabellen viser hvilket objekt hver variabel peker til. O1 og O2 er to ulike <code>Konto</code>-objekter.</p>
      <LessonTable label="Hva variablene peker til, linje for linje" columns={["Linje", "a", "b", "c", "Objektene"]} rows={[
        ["Konto a = new Konto();", "O1", "", "", "O1: saldo 0.0"],
        ["Konto b = a;", "O1", "O1", "", "O1: saldo 0.0"],
        ["b.saldo = 50;", "O1", "O1", "", "O1: saldo 50.0"],
        ["Konto c = new Konto();", "O1", "O1", "O2", "O1: saldo 50.0, O2: saldo 0.0"],
        ["c.saldo = 50;", "O1", "O1", "O2", "O1: saldo 50.0, O2: saldo 50.0"],
      ]} />
      <FigurReferanse />

      <Reminder><code>b = a</code> kopierer referansen, ikke objektet. Endrer du <code>b.saldo</code>, endres også <code>a.saldo</code>.</Reminder>
      <CommonMistake several>
        <p>Å tro at <code>Konto b = a;</code> lager en kopi. Da forventer du at <code>a.saldo</code> er uendret etter <code>b.saldo = 50;</code>, men den er 50.0.</p>
        <p><code>==</code> sjekker om to variabler peker til samme objekt. Det sjekker ikke om feltene har samme verdi. To ulike objekter med saldo 50.0 gir <code>false</code>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Konto {
  double saldo;
}

public class Main {
  public static void main(String[] args) {
    Konto x = new Konto();
    Konto y = new Konto();
    x.saldo = 20;
    y = x;
    y.saldo = 70;
    System.out.println(x.saldo);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>70.0</b>. Etter <code>y = x</code> peker både <code>x</code> og <code>y</code> til objektet med saldo 20.0. Så endres saldoen til 70.0, og x ser endringen.</p>
      </LectureFold>
    </>
  );
}
