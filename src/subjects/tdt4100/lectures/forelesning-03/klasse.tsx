import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurObjekt } from "./figurer";

// Tema 3.1: klasse og objekt. En klasse er en beskrivelse. Et objekt er en konkret ting laget etter beskrivelsen.
export function TemaKlasse() {
  return (
    <>
      <p>En <b>klasse</b> beskriver hva slags ting det er, med felt og metoder. Et <b>objekt</b> er én konkret ting laget etter klassen. En klasse kan ha mange objekter, og hvert objekt har sine egne verdier i feltene.</p>
      <p>Du har sett klasser før: <code>Main</code> er en klasse. I denne forelesningen lager du klasser som beskriver andre ting. I eksemplene står klassen og <code>main</code> i samme fil. I øvingene har hver klasse sin egen fil.</p>

      <LessonCode language="java" code={`class Konto {
  double saldo;
}

public class Main {
  public static void main(String[] args) {
    Konto a = new Konto();
    a.saldo = 100;
    System.out.println(a.saldo);
  }
}`} />
      <LessonOutput output={"100.0"} />

      <p>Linjen <code>Konto a = new Konto();</code> gjør tre ting. Den lager et nytt objekt med <code>new</code>. Den lager en variabel <code>a</code> som peker til objektet. Og den setter inn standardverdier i feltene. <code>saldo</code> er et tall, så startverdien er 0.0.</p>
      <FigurObjekt />

      <p>Feltet i <code>a.saldo</code> hører til objektet <code>a</code>. Punktum forteller hvilket objekt du vil bruke.</p>

      <Reminder>I Python ligger feltene i <code>__init__</code>. I Java står feltene rett under klassens navn, og <code>new</code> lager objektet.</Reminder>
      <CommonMistake>
        Å skrive <code>saldo = 100;</code> uten <code>a.</code> i <code>main</code> gir <i>cannot find symbol</i>. <code>saldo</code> finnes bare inne i et objekt, og da må du si hvilket.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`class Konto {
  double saldo;
}

public class Main {
  public static void main(String[] args) {
    Konto a = new Konto();
    Konto b = new Konto();
    a.saldo = 30;
    System.out.println(b.saldo);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>0.0</b>. <code>a</code> og <code>b</code> er to ulike objekter. Endringen av <code>a.saldo</code> påvirker ikke <code>b</code>.</p>
      </LectureFold>
    </>
  );
}
