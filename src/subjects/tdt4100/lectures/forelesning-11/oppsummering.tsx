import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";

// Oppsummering av forelesning 11. Svarene er lukket fra start.
export function OppsummeringF11() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Et klassediagram viser klasser, synlighet, felt, metoder og relasjoner. Tall ved enden viser antall.</li>
        <li>Et objektdiagram viser tilstanden og referansene på et tidspunkt. Et sekvensdiagram viser metodekallene i rekkefølge.</li>
        <li>Ved delegering sender en klasse arbeidet til et internt objekt, men beholder ansvaret for kallet.</li>
        <li>Velg delegering når du bare vil gjenbruke funksjonalitet. Velg arv når objektet er en type av superklassen.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Lager {
  int antall = 5;
  void ta(int n) {
    antall = antall - n;
  }
}

class Butikk {
  private final Lager lager = new Lager();
  void selg(int n) {
    lager.ta(n);
  }
  int igjen() {
    return lager.antall;
  }
}

public class Main {
  public static void main(String[] args) {
    Butikk butikk = new Butikk();
    butikk.selg(2);
    butikk.selg(1);
    System.out.println(butikk.igjen());
  }
}`} />
      <LessonOutput output={"2"} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>2</b>. Lageret starter på 5, og de to salgene tar 2 og 1. Butikk delegerer til Lager, og Lager endrer sin egen tilstand.</p>
      </LectureFold>

      <p><b>2.</b> Hvilket diagram ville du tegnet for å vise at <code>Butikk</code> bruker en <code>Lager</code>, og hvilket for å vise hva som skjer når <code>selg(2)</code> kalles?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Et klassediagram viser at Butikk har en Lager. Et sekvensdiagram viser at <code>selg</code> kaller <code>ta</code> på Lager.</p>
      </LectureFold>
    </>
  );
}
