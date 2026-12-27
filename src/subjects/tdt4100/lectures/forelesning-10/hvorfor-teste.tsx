import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurTest } from "./figurer";

// Tema 10.1: hvorfor teste. Et program er bare riktig for de tilfellene du har sjekket. En test skriver ned hva du forventer, så du kan sjekke det igjen senere.
export function TemaHvorforTeste() {
  return (
    <>
      <p>Hvis du bare kjører programmet og ser på utskriften, sjekker du det du tilfeldigvis tenkte på. Når du endrer koden senere, kan en gammel feil komme tilbake uten at du merker det. En <b>test</b> skriver ned inndata og forventet resultat. Den kan kjøres på nytt hver gang du endrer koden.</p>
      <p>Å teste én klasse eller én metode alene kalles <b>enhetstesting</b>. Testen trenger ikke resten av programmet, og den feiler bare hvis akkurat den delen er feil.</p>

      <FigurTest />

      <LessonCode language="java" code={`class Kaffe {
  static int pris(int antallKopp) {
    return antallKopp * 35;
  }
}

public class Main {
  static void sjekk(String navn, int faktisk, int forventet) {
    if (faktisk == forventet) {
      System.out.println("OK: " + navn);
    } else {
      System.out.println("FEIL: " + navn + " ga " + faktisk);
    }
  }

  public static void main(String[] args) {
    sjekk("ett krus", Kaffe.pris(1), 35);
    sjekk("tre krus", Kaffe.pris(3), 105);
    sjekk("ingen krus", Kaffe.pris(0), 0);
  }
}`} />
      <LessonOutput output={"OK: ett krus\nOK: tre krus\nOK: ingen krus"} />

      <p>Hjelpemetoden <code>sjekk</code> er en enkel testmetode. Hver linje i <code>main</code> har inndata, forventet resultat og en sammenligning. Det er den samme tanken som JUnit bruker i tema 10.3.</p>

      <Reminder>En test som alltid sier OK, er verdiløs. Sjekk at testen faktisk kan feile, for eksempel ved å endre forventet verdi med vilje en gang.</Reminder>
      <CommonMistake>
        Å skrive forventet verdi ved å kopiere resultatet fra programmet, i stedet for å regne ut hva riktig svar er, gjør at testen godkjenner en feil. Regn ut forventet verdi for hånd først.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis <code>Kaffe.pris</code> i eksemplet over har en feil og bruker <code>antallKopp * 30</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>FEIL: ett krus ga 30</b>, <b>FEIL: tre krus ga 90</b> og <b>OK: ingen krus</b>. Testen for null krus går fortsatt, siden 0 * 30 er 0. Det er grunnen til at du trenger flere testtilfeller.</p>
      </LectureFold>
    </>
  );
}
