import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurDynamisk } from "./figurer";

// Tema 6.3: dynamisk metodebinding. Kompilatoren sjekker at metoden finnes i variabeltypen. Versjonen som kjøres velges ved kjøring, etter objekttypen.
export function TemaDynamisk() {
  return (
    <>
      <p>Dette er det viktigste å forstå i denne forelesningen. Når du kaller <code>d.lyd()</code>, skjer det to ting. Først sjekker kompilatoren at <code>lyd()</code> finnes i variabeltypen. Deretter, ved kjøring, velger Java versjonen som hører til objektet som faktisk finnes. Det kalles <b>dynamisk metodebinding</b>.</p>

      <LessonCode language="java" code={`class Dyr {
  String lyd() {
    return "...";
  }
}

class Hund extends Dyr {
  @Override
  String lyd() {
    return "Voff";
  }
}

public class Main {
  static void skrivLyd(Dyr d) {
    System.out.println(d.lyd());
  }

  public static void main(String[] args) {
    skrivLyd(new Hund());
    skrivLyd(new Dyr());
  }
}`} />
      <LessonOutput output={"Voff\n..."} />

      <FigurDynamisk />

      <LessonSteps steps={[
        { title: "Kompilatoren sjekker typen", lines: [{ result: "\\text{d: Dyr} \\Rightarrow \\text{lyd() finnes i Dyr}", reason: "Kallet godtas, fordi metoden finnes i variabeltypen Dyr. Kompilatoren vet ikke hvilket objekt som kommer inn." }] },
        { title: "Ved kjøring: første kall", lines: [{ result: "\\text{objektet er en Hund}", reason: "skrivLyd fikk new Hund(). Hund overstyrer lyd(), så Hund-versjonen velges." }], answer: "Voff" },
        { title: "Ved kjøring: andre kall", lines: [{ result: "\\text{objektet er et Dyr}", reason: "skrivLyd fikk new Dyr(). Det finnes ingen overstyring, så Dyr-versjonen brukes." }], answer: "..." },
      ]} />

      <Reminder>Det er objekttypen som avgjør hvilken versjon som kjøres. Variabeltypen avgjør hvilke metoder du har lov til å kalle.</Reminder>
      <CommonMistake>
        Hvis <code>d</code> er av typen <code>Dyr</code>, kan du ikke kalle en metode som bare finnes i <code>Hund</code>, for eksempel <code>d.apport()</code>. Kompilatoren stopper det med <i>cannot find symbol</i>, selv om objektet faktisk er en Hund. Skriv om variabelen til <code>Hund</code>, eller bruk en metode som finnes i <code>Dyr</code>.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut? Kjør hvert steg i hodet før du svarer.</p>
      <LessonCode language="java" code={`class Dyr {
  String lyd() {
    return "...";
  }
}

class Katt extends Dyr {
  @Override
  String lyd() {
    return "Mjau";
  }
}

public class Main {
  static void skrivLyd(Dyr d) {
    System.out.println(d.lyd());
  }

  public static void main(String[] args) {
    Dyr x = new Katt();
    skrivLyd(x);
    x = new Dyr();
    skrivLyd(x);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Mjau</b> og <b>...</b>. Første gang peker <code>x</code> til en <code>Katt</code>. Deretter tilordnes <code>x</code> et nytt <code>Dyr</code>-objekt, og det uten overstyring gir <code>...</code>.</p>
      </LectureFold>
    </>
  );
}
