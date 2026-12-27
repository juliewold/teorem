import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 12.4: fallgruver og delegering. Den vanligste feilen er å endre listen av lyttere mens den varsles.
export function TemaFallgruver() {
  return (
    <>
      <p>Lytteren i eksempelet under fjerner seg selv når den får varselet. Det virker opplagt, men programmet skriver bare ut én linje. Skjermen får aldri varselet.</p>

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

  void fjernLytter(Lytter l) {
    lyttere.remove(l);
  }

  void settPris(double ny) {
    for (Lytter l : lyttere) {
      l.prisEndret(navn, ny);
    }
  }
}

class Engangslytter implements Lytter {
  private final Aksje aksje;

  Engangslytter(Aksje aksje) {
    this.aksje = aksje;
  }

  @Override
  public void prisEndret(String navn, double ny) {
    System.out.println("Engang: " + ny);
    aksje.fjernLytter(this);
  }
}

class Skjerm implements Lytter {
  @Override
  public void prisEndret(String navn, double ny) {
    System.out.println("Skjerm: " + ny);
  }
}

public class Main {
  public static void main(String[] args) {
    Aksje a = new Aksje("EQNR");
    a.leggTilLytter(new Engangslytter(a));
    a.leggTilLytter(new Skjerm());
    a.settPris(10.0);
  }
}`} />
      <LessonOutput output={"Engang: 10.0"} />

      <p>Når den første lytteren fjerner seg selv, flyttes den andre opp til samme plass. Løkken regner med at neste plass er neste lytter, og antar at listen er ferdig. Skjerm blir hoppet over, uten noen feilmelding. Hvis du fjerner en lytter som ikke er den siste i listen, kan Java i stedet kaste <code>ConcurrentModificationException</code>.</p>

      <h3>Løsningen: gå gjennom en kopi, og deleger lyttelisten</h3>
      <p>Lyttelisten og varslingen er et eget ansvar. <code>Aksje</code> delegerer derfor til en egen klasse, <code>Varslingsliste</code>. Aksje beholder ansvaret for prisen og kaller listen. Varslingsklassen tar seg av lyttere, og går gjennom en kopi av listen når den varsler. Da kan en lytter fjerne seg selv uten at løkken går i stykk.</p>

      <LessonCode language="java" code={`import java.util.ArrayList;

interface Lytter {
  void prisEndret(String aksje, double ny);
}

class Varslingsliste {
  private final ArrayList<Lytter> lyttere = new ArrayList<>();

  void leggTil(Lytter l) {
    lyttere.add(l);
  }

  void fjern(Lytter l) {
    lyttere.remove(l);
  }

  void varsle(String aksje, double ny) {
    for (Lytter l : new ArrayList<>(lyttere)) {
      l.prisEndret(aksje, ny);
    }
  }
}

class Aksje {
  private final String navn;
  private final Varslingsliste varsling = new Varslingsliste();

  Aksje(String navn) {
    this.navn = navn;
  }

  void leggTilLytter(Lytter l) {
    varsling.leggTil(l);
  }

  void fjernLytter(Lytter l) {
    varsling.fjern(l);
  }

  void settPris(double ny) {
    varsling.varsle(navn, ny);
  }
}

class Engangslytter implements Lytter {
  private final Aksje aksje;

  Engangslytter(Aksje aksje) {
    this.aksje = aksje;
  }

  @Override
  public void prisEndret(String navn, double ny) {
    System.out.println("Engang: " + ny);
    aksje.fjernLytter(this);
  }
}

class Skjerm implements Lytter {
  @Override
  public void prisEndret(String navn, double ny) {
    System.out.println("Skjerm: " + ny);
  }
}

public class Main {
  public static void main(String[] args) {
    Aksje a = new Aksje("EQNR");
    a.leggTilLytter(new Engangslytter(a));
    a.leggTilLytter(new Skjerm());
    a.settPris(10.0);
  }
}`} />
      <LessonOutput output={"Engang: 10.0\nSkjerm: 10.0"} />

      <Reminder>Når en lytter skal endre lyttelisten, gjør den det gjennom den observerte klassen. Lytteren skal ikke vite hvordan listen er laget.</Reminder>
      <CommonMistake>
        Å gå gjennom originallisten og fjerne elementer fra den i samme løkke er den vanligste feilen. Løsningen er å gå gjennom en kopi, eller å bruke <code>removeIf</code> etter at varslene er sendt.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut hvis <code>Engangslytter</code> legges til etter <code>Skjerm</code>, og <code>settPris(10.0)</code> kalles med den første varianten, uten kopi?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Skjerm: 10.0</b> og <b>Engang: 10.0</b>. Når Engangslytter er sist, fjerner den seg fra listen etter at den har varslet. Løkken prøver deretter å hente et neste element, og Java kaster <b>ConcurrentModificationException</b>. Det er grunnen til at kopien må brukes når lytterne kan fjerne seg selv.</p>
      </LectureFold>
    </>
  );
}
