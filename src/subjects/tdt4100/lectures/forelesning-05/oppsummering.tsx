import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 5. Svarene er lukket fra start.
export function OppsummeringF5() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Et felt kan ha en klasse som type. Det holder en referanse, og starter som <code>null</code>.</li>
        <li><code>ArrayList&lt;T&gt;</code> har <code>add</code>, <code>get</code>, <code>size</code> og for-each. Plassene starter på 0.</li>
        <li>En liste holder referanser. Flere lister kan holde samme objekt, og endringer i objektet synes overalt.</li>
        <li><code>==</code> sammenligner referanser. <code>equals</code> sammenligner innhold, men må overstyres i egen klasse.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`import java.util.ArrayList;

class Punkt {
  int x;
  Punkt(int x) {
    this.x = x;
  }
}

public class Main {
  public static void main(String[] args) {
    Punkt p = new Punkt(3);
    ArrayList<Punkt> liste = new ArrayList<>();
    liste.add(p);
    Punkt q = new Punkt(3);
    liste.add(q);
    p.x = 7;
    System.out.println(liste.get(0).x);
    System.out.println(liste.get(1).x);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>7</b> og <b>3</b>. Listen holder to ulike objekter. <code>p</code> peker til det første, og endringen av <code>p.x</code> påvirker bare det.</p>
      </LectureFold>

      <p><b>2.</b> Forklar hvorfor <code>liste.contains(new Student("Kari"))</code> kan gi <code>false</code>, selv om listen har en Student med navnet Kari.</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Uten egen <code>equals</code> sammenligner <code>contains</code> referanser. Det nye objektet er et annet objekt, så svaret er <code>false</code>. Overstyr <code>equals</code> i klassen for å sammenligne innholdet.</p>
      </LectureFold>
    </>
  );
}
