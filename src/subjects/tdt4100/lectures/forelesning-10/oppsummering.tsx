import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 10. Svarene er lukket fra start.
export function OppsummeringF10() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>En test har inndata og et forventet resultat. Regn ut det forventede svaret før du kjører programmet.</li>
        <li>Velg testtilfeller for vanlige verdier, grensetilfeller og ugyldig input.</li>
        <li>JUnit: <code>@Test</code>, <code>assertEquals(forventet, faktisk)</code>, og <code>assertThrows</code>. Testene skal være uavhengige.</li>
        <li>Feilsøk ved å følge verdiene steg for steg med debugger eller spor, og finn det første steget der verdien blir feil.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`public class Main {
  static int antallPartall(int[] tall) {
    int antall = 0;
    for (int t : tall) {
      if (t % 2 == 0) {
        antall = antall + 1;
      }
    }
    return antall;
  }

  public static void main(String[] args) {
    System.out.println(antallPartall(new int[] {2, 3, 4, 7, 8}));
    System.out.println(antallPartall(new int[] {}));
  }
}`} />
      <LessonOutput output={"3\n0"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>3</b> og <b>0</b>. Tallene 2, 4 og 8 er partall. Den tomme tabellen gir 0, og løkken kjører aldri. Det er et godt testtilfelle, siden det er et grensetilfelle.</p>
      </LectureFold>

      <p><b>2.</b> Hvilket testtilfelle ville du legge til for en metode som beregner snitt av en tom tabell?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Tom tabell er et grensetilfelle. Du må bestemme hva metoden skal gjøre: kaste et unntak eller returnere noe fast. Testen skal sjekke den valgte oppførselen, for eksempel med <code>assertThrows</code>.</p>
      </LectureFold>
    </>
  );
}
