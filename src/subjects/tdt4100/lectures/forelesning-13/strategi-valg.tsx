import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 13.4: strategi, arv og delegering. Velg etter om oppførselen skal kunne byttes mens programmet kjører.
export function TemaStrategiValg() {
  return (
    <>
      <p>Det er tre måter å gi en klasse ulik oppførsel på, og de passer til ulike situasjoner.</p>
      <ul>
        <li><b>Arv</b> gir oppførselen til en underklasse. Oppførselen er fast for hvert objekt av den klassen.</li>
        <li><b>Delegering</b> gir arbeidet til et fast internt objekt. Oppførselen er den til objektet som er laget.</li>
        <li><b>Strategi</b> gir oppførselen utenfra, gjennom et grensesnitt. Den kan byttes ved å lage et nytt objekt med en annen strategi.</li>
      </ul>

      <p>Comparator i forelesning 7 er et eksempel på strategi. Samme liste kan sorteres på ulike måter, uten at listen endres:</p>

      <LessonCode language="java" code={`import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;

public class Main {
  public static void main(String[] args) {
    ArrayList<String> ord = new ArrayList<>();
    ord.add("banan");
    ord.add("is");
    ord.add("kake");

    Comparator<String> etterLengde = (a, b) -> a.length() - b.length();
    Collections.sort(ord, etterLengde);
    System.out.println(ord);

    Collections.sort(ord);
    System.out.println(ord);
  }
}`} />
      <LessonOutput output={"[is, kake, banan]\n[banan, is, kake]"} />

      <Reminder>Strategi passer når du vil velge oppførsel ved kjøring. Arv passer når objektet er en type av en annen klasse. Delegering passer når du bare trenger å gjenbruke funksjonalitet, slik som i forelesning 11.</Reminder>
      <CommonMistake>
        Å bruke arv for å bytte regler, for eksempel <code>class Medlemskasse extends Kasse</code>, når regelen bare er en av flere ting du vil bytte. Bruk strategi for oppførselen som skal bytte, og arv bare når objektet faktisk er en type av superklassen.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis lambdaen byttes til <code>(a, b) -&gt; b.length() - a.length()</code>, og listen starter som i eksempelet over, med <code>Collections.sort(ord, etterLengde)</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>[banan, kake, is]</b>. Lengste ord kommer først, fordi tallet er positivt når det andre ordet er lengst.</p>
      </LectureFold>
    </>
  );
}
