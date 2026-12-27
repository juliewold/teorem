import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurDeltObjekt } from "./figurer";

// Tema 5.3: referanser i samlinger. En liste holder referanser til objektene, ikke kopier av dem.
export function TemaReferanserISamlinger() {
  return (
    <>
      <p>Når du legger et objekt i en liste, legges en referanse til objektet i listen. Det er ikke en kopi. Det betyr at to lister kan holde samme objekt, og en endring i objektet synes i begge.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

class Student {
  String navn;
  Student(String navn) {
    this.navn = navn;
  }
}

public class Main {
  public static void main(String[] args) {
    Student ola = new Student("Ola");
    ArrayList<Student> kurs = new ArrayList<>();
    kurs.add(ola);
    ArrayList<Student> gruppe = new ArrayList<>();
    gruppe.add(ola);

    ola.navn = "Ola Nordmann";
    System.out.println(kurs.get(0).navn);
    System.out.println(gruppe.get(0) == kurs.get(0));
  }
}`} />
      <LessonOutput output={"Ola Nordmann\ntrue"} />

      <h3>Følg programmet linje for linje</h3>
      <LessonTable label="Hva variablene og listene peker til" columns={["Linje", "ola", "kurs", "gruppe", "Objektet"]} rows={[
        ["Student ola = new Student(\"Ola\");", "S1", "", "", "S1: navn = Ola"],
        ["kurs.add(ola);", "S1", "[S1]", "", "S1: navn = Ola"],
        ["gruppe.add(ola);", "S1", "[S1]", "[S1]", "S1: navn = Ola"],
        ["ola.navn = \"Ola Nordmann\";", "S1", "[S1]", "[S1]", "S1: navn = Ola Nordmann"],
      ]} />
      <FigurDeltObjekt />

      <Reminder>Endrer du et felt i et objekt, endres det i alle listene som holder objektet. Du trenger ikke å oppdatere listene.</Reminder>

      <CommonMistake several>
        <p>Å tro at <code>ArrayList&lt;Student&gt; kopi = kurs;</code> lager en ny liste. Det gjør det ikke. Begge variablene peker til samme liste, og endringer i den ene synes i den andre.</p>
        <p>Å tro at en ny liste med <code>new ArrayList&lt;&gt;(kurs)</code> gir nye objekter. Den nye listen holder de samme objektene som før. Den er en ny liste, men objektene er de samme.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`import java.util.ArrayList;

class Teller {
  int antall;
}

public class Main {
  public static void main(String[] args) {
    Teller t = new Teller();
    ArrayList<Teller> liste = new ArrayList<>();
    liste.add(t);
    liste.add(t);
    t.antall = 2;
    System.out.println(liste.get(1).antall);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>2</b>. Listen har to plasser, men begge peker til det samme <code>Teller</code>-objektet. Endringen <code>t.antall = 2</code> synes derfor også i <code>liste.get(1)</code>.</p>
      </LectureFold>
    </>
  );
}
