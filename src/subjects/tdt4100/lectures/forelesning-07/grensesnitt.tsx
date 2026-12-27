import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurGrensesnitt } from "./figurer";

// Tema 7.1: grensesnitt. Et grensesnitt beskriver hva en klasse kan gjøre, ikke hvordan. Klassene som implementerer det, lover å gjøre det.
export function TemaGrensesnitt() {
  return (
    <>
      <p>Et <b>grensesnitt</b> er en kontrakt: en liste over metoder som en klasse må ha. Det sier hva som skal kunne gjøres, men ingenting om hvordan. Python har tilsvarende med abstrakte basisklasser, men i Java er grensesnitt en egen konstruksjon med <code>interface</code>.</p>

      <LessonCode language="java" code={`interface Betalbar {
  double pris();
}

class Bok implements Betalbar {
  @Override
  public double pris() {
    return 299.0;
  }
}

class Kaffe implements Betalbar {
  @Override
  public double pris() {
    return 35.5;
  }
}

public class Main {
  public static void main(String[] args) {
    Betalbar b = new Bok();
    System.out.println(b.pris());
  }
}`} />
      <LessonOutput output={"299.0"} />

      <FigurGrensesnitt />

      <p>Metodene i et grensesnitt er automatisk <code>public</code> og abstrakte. I klassen som implementerer grensesnittet må metodene derfor være <code>public</code>. En klasse kan implementere flere grensesnitt, og det er forskjellen mot arv, der en klasse bare kan utvide én superklasse.</p>

      <Reminder>Et grensesnitt kan ikke lages med <code>new</code>. Du lager et objekt av en klasse som implementerer det.</Reminder>
      <CommonMistake several>
        <p>Å skrive <code>double pris()</code> uten <code>public</code> i klassen gir <i>attempting to assign weaker access privileges; was public</i>. Metoden må være <code>public</code>.</p>
        <p>Å implementere grensesnittet, men glemme en av metodene, gir <i>is not abstract and does not override abstract method</i>. Alle metodene må være med.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`interface Dyrelyd {
  String lyd();
}

class Hund implements Dyrelyd {
  @Override
  public String lyd() {
    return "Voff";
  }
}

public class Main {
  public static void main(String[] args) {
    Dyrelyd d = new Hund();
    System.out.println(d.lyd());
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Voff</b>. Variabeltypen er grensesnittet <code>Dyrelyd</code>, og objektet er en <code>Hund</code>, som oppfyller kontrakten med sin egen versjon av <code>lyd()</code>.</p>
      </LectureFold>
    </>
  );
}
