import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurArv } from "./figurer";

// Tema 6.1: arv. En underklasse får alle feltene og metodene til superklassen, og kan legge til sine egne.
export function TemaArv() {
  return (
    <>
      <p>Med <code>extends</code> sier du at en klasse er en utvidelse av en annen. <code>Hund</code> <i>er et</i> <code>Dyr</code>, og får derfor feltene og metodene til <code>Dyr</code>. Python skriver <code>class Hund(Dyr):</code>, og Java skriver <code>class Hund extends Dyr</code>.</p>

      <LessonCode language="java" code={`class Dyr {
  String navn;
  Dyr(String navn) {
    this.navn = navn;
  }
  String lyd() {
    return "...";
  }
}

class Hund extends Dyr {
  Hund(String navn) {
    super(navn);
  }
}

public class Main {
  public static void main(String[] args) {
    Hund h = new Hund("Bella");
    System.out.println(h.navn);
    System.out.println(h.lyd());
  }
}`} />
      <LessonOutput output={"Bella\n..."} />

      <FigurArv />

      <p><code>super(navn)</code> kaller konstruktøren i <code>Dyr</code>. Kallet må stå først i konstruktøren i <code>Hund</code>. Feltet <code>navn</code> blir satt av <code>Dyr</code>, og det finnes i <code>Hund</code>-objektet.</p>

      <p>Synlighet har betydning ved arv. <code>private</code> felt er ikke synlige i underklassen, selv om de finnes i objektet. <code>protected</code> gjør feltet synlig for underklasser, og i samme pakke. Bruk <code>protected</code> bare når underklassen virkelig trenger tilgang. Ellers er <code>private</code> med gettere og settere det tryggeste.</p>

      <Reminder>En underklasse er en type superklassen. Du kan bruke en <code>Hund</code> der det forventes et <code>Dyr</code>, men ikke omvendt.</Reminder>
      <CommonMistake>
        Hvis superklassen bare har en konstruktør med argumenter, må underklassen kalle den med <code>super(...)</code>. Gjør den ikke det, gir Java feilen <i>constructor Dyr in class Dyr cannot be applied to given types</i>.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Dyr {
  String navn;
  Dyr(String navn) {
    this.navn = navn;
  }
}

class Hund extends Dyr {
  Hund(String navn) {
    super(navn);
  }
}

public class Main {
  public static void main(String[] args) {
    Hund h = new Hund("Bella");
    System.out.println(h.navn.length());
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>5</b>. Feltet <code>navn</code> er arvet fra <code>Dyr</code>, og teksten <code>"Bella"</code> har 5 tegn.</p>
      </LectureFold>
    </>
  );
}
