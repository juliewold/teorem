import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 11.4: delegering eller arv. Arv gjør subtypen til en type av superklassen. Delegering er riktig når du bare vil bruke funksjonaliteten.
export function TemaDelegeringEllerArv() {
  return (
    <>
      <p>Både arv og delegering kan gi gjenbruk av kode. Forskjellen er hva objektet er. Med arv er <code>Kontor</code> en <code>Skriver</code>, og alle offentlige metoder i Skriver blir også offentlige i Kontor. Med delegering har Kontor en Skriver, og bare det Kontor velger å vise, er synlig utenfra.</p>

      <LessonCode language="java" code={`class Teller {
  int antall = 0;
  void oeks() {
    antall = antall + 1;
  }
}

class Kasse {
  private final Teller teller = new Teller();
  void leggTil() {
    teller.oeks();
  }
  int antall() {
    return teller.antall;
  }
}

public class Main {
  public static void main(String[] args) {
    Kasse kasse = new Kasse();
    kasse.leggTil();
    kasse.leggTil();
    kasse.leggTil();
    System.out.println(kasse.antall());
  }
}`} />
      <LessonOutput output={"3"} />

      <p>Hvis <code>Kasse</code> hadde arvet fra <code>Teller</code>, kunne en bruker kalt <code>oeks()</code> direkte, og telleren ble endret utenom <code>leggTil</code>. Med delegering er det bare <code>Kasse</code> som bestemmer hvordan telleren brukes.</p>

      <Reminder>Bruk arv når objektet skal kunne brukes der superklassen forventes, og når du vil bruke polymorfi (forelesning 6 og 7). Bruk delegering når du bare trenger funksjonaliteten, og vil bestemme selv hva som skal vises.</Reminder>
      <h3>Prøv selv</h3>
      <p><b>1.</b> Anta at <code>Kasse</code> hadde vært skrevet med <code>class Kasse extends Teller</code>, og at programmet kaller <code>kasse.oeks()</code> to ganger. Hva er <code>kasse.antall</code> etterpå, og hvorfor er det et problem for designet?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Verdien blir <b>2</b>. Kallet går direkte til <code>oeks()</code> i Kasse, uten om <code>leggTil</code>. Kasse har da ingen kontroll over hvordan telleren brukes, og det er akkurat det delegering unngår.</p>
      </LectureFold>

      <CommonMistake>
        Å bruke <code>extends</code> for å spare noen linjer kode gjør at klassen arver mer enn den trenger. Spør deg selv: er dette virkelig en type av den andre klassen? Hvis svaret er nei, bruk delegering.
      </CommonMistake>
    </>
  );
}
