import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurDelegering } from "./figurer";

// Tema 11.3: delegering. En klasse kan ta imot et kall og sende selve arbeidet videre til et internt objekt, men beholde ansvaret for hva som skjer.
export function TemaDelegering() {
  return (
    <>
      <p>Ved <b>delegering</b> har en klasse et internt objekt, og den sender deler av jobben til det. Klassen som mottar kallet, bestemmer hva som skal gjøres og når. Det interne objektet gjør det konkrete arbeidet. Det er en av de mest brukte teknikkene i objektorientert design, og øving 6 bruker den i oppgaven The Office.</p>

      <FigurDelegering />

      <p>I eksemplet under er <code>Kontor</code> ansvarlig for å telle dokumenter. Selve utskriften gjøres av <code>Skriver</code>. <code>Kontor</code> bruker en referanse til en Skriver, og er ikke en undertype av den.</p>

      <LessonSteps steps={[
        { title: "Kontor tar imot kallet", lines: [{ result: "\\text{kontor.skrivUt(\"Brev 1\")}", reason: "Kontor er den som kalles. Den har ansvaret for kallet." }] },
        { title: "Kontor oppdaterer seg selv", lines: [{ result: "\\text{antallDokumenter} = 0 + 1 = 1", reason: "Telleren er en del av Kontor, så den endres i Kontor." }] },
        { title: "Kontor delegerer", lines: [{ result: "\\text{skriver.skriv(\"Brev 1\")}", reason: "Kontor sender teksten til Skriver. Skriver skriver ut linjen." }], answer: "Skriver: Brev 1" },
      ]} />

      <LessonCode language="java" code={`class Skriver {
  void skriv(String tekst) {
    System.out.println("Skriver: " + tekst);
  }
}

class Kontor {
  private final Skriver skriver = new Skriver();
  private int antallDokumenter = 0;

  void skrivUt(String tekst) {
    antallDokumenter = antallDokumenter + 1;
    skriver.skriv(tekst);
  }

  int getAntall() {
    return antallDokumenter;
  }
}

public class Main {
  public static void main(String[] args) {
    Kontor kontor = new Kontor();
    kontor.skrivUt("Brev 1");
    kontor.skrivUt("Brev 2");
    System.out.println(kontor.getAntall());
  }
}`} />
      <LessonOutput output={"Skriver: Brev 1\nSkriver: Brev 2\n2"} />

      <Reminder>Delegering gjør det mulig å bytte ut det interne objektet uten å endre klassen som kalles. Hvis du senere vil ha en annen skriver, endrer du bare hvilket objekt feltet peker til.</Reminder>
      <CommonMistake>
        Å la <code>Kontor</code> bare videresende alt uten å ha noe eget ansvar, gjør klassen meningsløs. Delegering gir mening når den kalles klassen har en oppgave som den selv skal utføre eller kontrollere, for eksempel telling.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Kontor er laget. Hva skrives ut, i rekkefølge, av disse linjene?</p>
      <LessonCode language="java" code={`class Skriver {
  void skriv(String tekst) {
    System.out.println("Skriver: " + tekst);
  }
}

class Kontor {
  private final Skriver skriver = new Skriver();
  private int antallDokumenter = 0;

  void skrivUt(String tekst) {
    antallDokumenter = antallDokumenter + 1;
    skriver.skriv(tekst);
  }

  int getAntall() {
    return antallDokumenter;
  }
}

public class Main {
  public static void main(String[] args) {
    Kontor kontor = new Kontor();
    System.out.println(kontor.getAntall());
    kontor.skrivUt("A");
    System.out.println(kontor.getAntall());
  }
}`} />
      <LessonOutput output={"0\nSkriver: A\n1"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>0</b>, deretter <b>Skriver: A</b>, og til slutt <b>1</b>. Telleren endres bare når <code>skrivUt</code> kalles, og utskriften gjøres av Skriver.</p>
      </LectureFold>
    </>
  );
}
