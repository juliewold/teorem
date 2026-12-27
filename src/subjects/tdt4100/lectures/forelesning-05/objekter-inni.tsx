import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurHarEn } from "./figurer";

// Tema 5.1: objekter inni objekter. Et felt kan ha en klasse som type, og da peker det til et annet objekt.
export function TemaObjektInni() {
  return (
    <>
      <p>I forelesning 3 hadde feltene bare tall og tekst. Et felt kan også ha en klasse som type. Da holder feltet en referanse til et annet objekt. Det kalles en <b>har-en-relasjon</b>: en Bil har en Motor.</p>
      <p>Python gjør det samme, men uten å skrive typene. I Java må du skrive typen til hvert felt, og det er med på å vise hvilke objekter som hører sammen.</p>

      <LessonCode language="java" code={`class Motor {
  int hk;
  Motor(int hk) {
    this.hk = hk;
  }
}

class Bil {
  String modell;
  Motor motor;
  Bil(String modell, Motor motor) {
    this.modell = modell;
    this.motor = motor;
  }
}

public class Main {
  public static void main(String[] args) {
    Motor m = new Motor(150);
    Bil b = new Bil("Golf", m);
    System.out.println(b.motor.hk);
  }
}`} />
      <LessonOutput output={"150"} />

      <FigurHarEn />

      <LessonSteps steps={[
        { title: "Bil-objektet finnes", lines: [{ result: "\\text{b} \\rightarrow \\text{Bil}(\\text{Golf}, \\text{m})", reason: "b peker til Bil-objektet. Feltet motor i Bil peker til det samme Motor-objektet som m." }] },
        { title: "Første punktum: b.motor", lines: [{ result: "\\text{b.motor} \\rightarrow \\text{Motor}(\\text{hk} = 150)", reason: "Punktum går inn i Bil-objektet og henter referansen i feltet motor." }] },
        { title: "Andre punktum: .hk", lines: [{ result: "\\text{b.motor.hk} = 150", reason: "Punktum går inn i Motor-objektet og henter verdien i feltet hk." }], answer: "150" },
      ]} />

      <h3>Toveisrelasjoner må holde seg i takt</h3>
      <p>Ofte peker begge objektene på hverandre, for eksempel to personer som er partnere. Da må begge sider oppdateres. Ellers er objektene ikke konsistente: ola peker til kari, men kari peker ikke tilbake.</p>

      <LessonCode language="java" code={`class Person {
  String navn;
  Person partner;
  Person(String navn) {
    this.navn = navn;
  }

  void giTil(Person annen) {
    this.partner = annen;
    annen.partner = this;
  }

  void skiltes() {
    if (partner != null) {
      Person gammel = partner;
      partner = null;
      gammel.partner = null;
    }
  }
}

public class Main {
  public static void main(String[] args) {
    Person ola = new Person("Ola");
    Person kari = new Person("Kari");
    ola.giTil(kari);
    System.out.println(kari.partner.navn);
    ola.skiltes();
    System.out.println(kari.partner == null);
  }
}`} />
      <LessonOutput output={"Ola\ntrue"} />

      <LessonSteps steps={[
        { title: "Ola og Kari blir partnere", lines: [{ result: "\\text{ola.partner} = \\text{kari}", reason: "giTil setter feltet på begge sider." }, { result: "\\text{kari.partner} = \\text{ola}", reason: "Da peker hvert objekt tilbake til det andre." }] },
        { title: "Kari sjekker partneren sin", lines: [{ result: "\\text{kari.partner.navn} = \\text{Ola}", reason: "Første punktum går til Kari, neste til Ola, og feltet navn hentes." }], answer: "Ola" },
        { title: "Ola skiltes", lines: [{ result: "\\text{ola.partner} = \\text{null}", reason: "skiltes nullstiller feltet på begge sider." }, { result: "\\text{kari.partner} = \\text{null}", reason: "Da er kari.partner null, og sjekken gir true." }], answer: "true" },
      ]} />

      <CommonMistake>
        Hvis <code>giTil</code> bare skriver <code>this.partner = annen;</code>, blir ola.partner satt, men kari.partner blir fortsatt <code>null</code>. Programmet gir ingen feilmelding, men objektstrukturen er feil. Oppdater alltid begge sider, og husk å fjerne begge ved sletting.
      </CommonMistake>

      <Reminder>Hvert punktum går ett steg inn i en kjede av objekter. Du kan lese uttrykket fra venstre mot høyre, ett objekt om gangen.</Reminder>

      <CommonMistake>
        Et felt av klassetype starter som <code>null</code>, ikke som et objekt. Kaller du en metode eller et felt på <code>null</code>, stopper programmet med <i>NullPointerException</i>. Opprett objektet med <code>new</code> før du bruker det.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Motor {
  int hk;
}

class Bil {
  Motor motor;
}

public class Main {
  public static void main(String[] args) {
    Bil b = new Bil();
    System.out.println(b.motor == null);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>true</b>. <code>new Bil()</code> lager et Bil-objekt, men feltet <code>motor</code> er ikke satt til et Motor-objekt ennå, så det er <code>null</code>. Hvis du skrev <code>b.motor.hk</code>, ville programmet krasje med NullPointerException.</p>
      </LectureFold>
    </>
  );
}
