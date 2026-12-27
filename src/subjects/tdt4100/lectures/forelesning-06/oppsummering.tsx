import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 6. Svarene er lukket fra start.
export function OppsummeringF6() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li><code>extends</code> arver felt og metoder. <code>super(...)</code> kaller superklassens konstruktør først.</li>
        <li>En overstyring har samme navn og parametere som i superklassen. Bruk <code>@Override</code>.</li>
        <li>Variabeltypen bestemmer hvilke metoder du kan kalle. Objekttypen bestemmer hvilken versjon som kjøres.</li>
        <li>Abstrakte klasser kan ikke lages med <code>new</code>. Abstrakte metoder må overstyres i underklassene.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Figur {
  String navn() {
    return "figur";
  }
  String presentasjon() {
    return "Dette er en " + navn();
  }
}

class Trekant extends Figur {
  @Override
  String navn() {
    return "trekant";
  }
}

public class Main {
  public static void main(String[] args) {
    Figur f = new Trekant();
    System.out.println(f.presentasjon());
    System.out.println(f.navn());
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Dette er en trekant</b> og <b>trekant</b>. <code>presentasjon()</code> er arvet, men den kaller <code>navn()</code>, og objektet er en <code>Trekant</code>. Derfor brukes overstyringen.</p>
      </LectureFold>

      <p><b>2.</b> Hvorfor kan ikke <code>Figur</code> i eksemplet være abstrakt med en abstrakt metode <code>navn()</code>? Hva ville endret seg?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det kan den, og det er et vanlig mønster. Med <code>abstract</code> må hver underklasse overstyre <code>navn()</code>, og <code>new Figur()</code> blir ulovlig. Da kan du ikke glemme å gi navn til en figur.</p>
      </LectureFold>
    </>
  );
}
