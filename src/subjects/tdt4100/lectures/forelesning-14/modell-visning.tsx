import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 14.4: modell og visning. Visningen er en lytter til modellen, slik som i forelesning 12.
export function TemaModellVisning() {
  return (
    <>
      <p>Et godt JavaFX-program skiller <b>modellen</b> fra <b>visningen</b>. Modellen er klassene som holder dataene, for eksempel aksjen og prisen. Visningen er komponentene som viser dataene. Modellen vet ikke om vinduet. Visningen registrerer seg som lytter til modellen, og oppdaterer komponentene når modellen varsler.</p>
      <p>Her er modellen og en visning som kan kjøres uten JavaFX. Den viser hvordan varslingen fungerer. I et vindu er <code>Label</code> visningen. Der gjør <code>setText</code> det samme som <code>tekst = ...</code> i <code>prisEndret</code> nedenfor.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

interface Lytter {
  void prisEndret(String aksje, double ny);
}

class Aksje {
  private final String navn;
  private final ArrayList<Lytter> lyttere = new ArrayList<>();

  Aksje(String navn) {
    this.navn = navn;
  }

  void leggTilLytter(Lytter l) {
    lyttere.add(l);
  }

  void settPris(double ny) {
    for (Lytter l : new ArrayList<>(lyttere)) {
      l.prisEndret(navn, ny);
    }
  }
}

class EtikettVisning implements Lytter {
  private String tekst = "";

  @Override
  public void prisEndret(String aksje, double ny) {
    tekst = aksje + ": " + ny;
  }

  String getTekst() {
    return tekst;
  }
}

public class Main {
  public static void main(String[] args) {
    Aksje a = new Aksje("EQNR");
    EtikettVisning visning = new EtikettVisning();
    a.leggTilLytter(visning);
    a.settPris(12.5);
    System.out.println(visning.getTekst());
  }
}`} />
      <LessonOutput output={"EQNR: 12.5"} />

      <Reminder>Modellen skal ikke kjenne til <code>Label</code> eller <code>Button</code>. Da kan du teste modellen uten vinduet, og endre utseendet uten å endre dataene.</Reminder>
      <CommonMistake>
        Å la modellen kalle <code>label.setText</code> direkte. Da er ikke modellen lenger uavhengig av brukergrensesnittet, og du kan ikke teste den uten JavaFX.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis <code>settPris(9.0)</code> kalles to ganger etter hverandre, med den samme visningen?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>EQNR: 9.0</b>. Visningen oppdateres ved hvert varsel, og den siste verdien står igjen i teksten.</p>
      </LectureFold>
    </>
  );
}
