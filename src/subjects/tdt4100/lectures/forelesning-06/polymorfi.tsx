import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 6.2: polymorfi og overstyring. En underklasse kan endre oppførselen til en arvet metode. Samme variabeltype kan peke til ulike objekter.
export function TemaPolymorfi() {
  return (
    <>
      <p>En <b>overstyring</b> er en metode i underklassen med samme navn og samme parametere som i superklassen. Den erstatter den arvede versjonen for objekter av underklassen. Skriv <code>@Override</code> over metoden. Da får du en feilmelding hvis du ikke overstyrer noe.</p>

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

class Katt extends Dyr {
  @Override
  String lyd() {
    return "Mjau";
  }
}

public class Main {
  public static void main(String[] args) {
    Dyr d1 = new Hund();
    Dyr d2 = new Katt();
    Dyr d3 = new Dyr();
    System.out.println(d1.lyd());
    System.out.println(d2.lyd());
    System.out.println(d3.lyd());
  }
}`} />
      <LessonOutput output={"Voff\nMjau\n..."} />

      <p>Variabelen <code>d1</code> er deklarert som <code>Dyr</code>, men objektet er en <code>Hund</code>. Det kalles <b>polymorfi</b>: én variabeltype, flere mulige objekttyper.</p>
      <LessonTable label="Variabeltype og objekttype" columns={["Variabel", "Variabeltype", "Objekttype", "lyd() gir"]} rows={[
        ["d1", "Dyr", "Hund", "Voff"],
        ["d2", "Dyr", "Katt", "Mjau"],
        ["d3", "Dyr", "Dyr", "..."],
      ]} />

      <Reminder>Variabeltypen bestemmer hvilke metoder du kan kalle. Objekttypen bestemmer hvilken versjon av metoden som kjøres. Det er forklart i tema 6.3.</Reminder>
      <CommonMistake several>
        <p>Å skrive <code>String lyd(int x)</code> i stedet for <code>String lyd()</code> i underklassen gir en ny metode, ikke en overstyring. Da kjører <code>d.lyd()</code> den gamle versjonen, og <code>@Override</code> gir feilen <i>method does not override or implement a method from a supertype</i>.</p>
        <p>Å gjøre en overstyring <code>private</code> eller med svakere tilgang enn i superklassen gir kompileringsfeil. En overstyring må være minst like synlig.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut? Bruk klassene fra eksemplet over.</p>
      <LessonCode language="java" code={`import java.util.ArrayList;

class Dyr {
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

class Katt extends Dyr {
  @Override
  String lyd() {
    return "Mjau";
  }
}

public class Main {
  public static void main(String[] args) {
    ArrayList<Dyr> dyr = new ArrayList<>();
    dyr.add(new Katt());
    dyr.add(new Hund());
    for (Dyr d : dyr) {
      System.out.println(d.lyd());
    }
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Mjau</b> og <b>Voff</b>. Listen er av typen <code>Dyr</code>, men hvert element kjører sin egen versjon av <code>lyd()</code>.</p>
      </LectureFold>
    </>
  );
}
