import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurObjektdiagram, FigurSekvens } from "./figurer";

// Tema 11.2: objektdiagram og sekvensdiagram. Et objektdiagram viser tilstand og referanser på et bestemt tidspunkt. Et sekvensdiagram viser hvilke kall som skjer, i rekkefølge.
export function TemaObjektSekvens() {
  return (
    <>
      <p>Et <b>objektdiagram</b> viser objektene som finnes akkurat nå, med verdien i feltene og pilene til andre objekter. Det er nyttig når du skal forklare referanser, slik du gjorde i forelesning 3 og 5.</p>
      <p>Et <b>sekvensdiagram</b> viser hvordan objektene snakker sammen over tid. Hver livslinje er et objekt, og hver pil er et metodekall. Kall ned, svar opp (stiplet). Rekkefølgen fra topp til bunn er rekkefølgen i programmet.</p>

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

      <FigurSekvens />

      <p>Sekvensdiagrammet over viser de to første kallene i koden. Du ser at <code>Kontor</code> kaller <code>Skriver</code> midt i <code>skrivUt</code>, og at det er Kontor som først oppdaterer telleren. Objektdiagrammet under viser tilstanden etter de to kallene: <code>antallDokumenter = 2</code> i Kontor, og en referanse fra Kontor til en Skriver.</p>

      <FigurObjektdiagram />

      <Reminder>Et objektdiagram er et øyeblikksbilde. Et sekvensdiagram er en film av kallene. Vær tydelig på hvilket du tegner.</Reminder>
      <CommonMistake>
        Å tegne en pil fra <code>Skriver</code> til <code>Kontor</code> for å vise at Skriver er en del av Kontor. Det er en referanse fra Kontor til Skriver. Pilen skal peke dit referansen går, altså fra Kontor.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva er verdien av <code>getAntall()</code> hvis <code>skrivUt</code> kalles tre ganger, og hvor mange linjer skrives ut av <code>Skriver</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Telleren blir <b>3</b>, og <code>Skriver</code> skriver ut tre linjer. Hvert kall til <code>skrivUt</code> gjør begge delene: teller opp og delegerer utskriften.</p>
      </LectureFold>
    </>
  );
}
