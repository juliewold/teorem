import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { FigurKompilering } from "./figurer";

// Tema 1.1: et Java-program kompileres før det kjøres. Python oversetter også koden, men det skjer automatisk og skjult.
export function TemaKjoring() {
  return (
    <>
      <p>Python oversetter koden automatisk når du kjører den. I Java gjør du det selv i to steg: først oversettes kildekoden til bytekode med <code>javac</code>, og så kjører Java-maskinen (JVM) bytekoden med <code>java</code>.</p>
      <FigurKompilering />

      <p>Det minste Java-programmet ser slik ut. Tre ting er nye for deg som kommer fra Python: klassen, <code>main</code>-metoden og <code>System.out.println</code>, som er Javas <code>print()</code>.</p>
      <LessonCode language="java" code={`public class Hello {
  public static void main(String[] args) {
    System.out.println("Hei, Teorem!");
  }
}`} />
      <LessonOutput output={"Hei, Teorem!"} />

      <p>Linjen med <code>public static void main</code> er et fast mønster. Du trenger ikke forstå alle ordene nå. Programmet skal alltid se slik ut for å kunne kjøres.</p>

      <p>Lagre programmet som <code>Hello.java</code>. Kompiler og kjør det i terminalen:</p>
      <LessonCode language="bash" code={`javac Hello.java
java Hello`} />

      <Reminder>Filnavnet må være det samme som navnet på den offentlige klassen, med filendelsen <code>.java</code>.</Reminder>
      <CommonMistake>
        Gir klassen navnet <code>Hello</code> og filen heter <code>hallo.java</code>, får du en kompileringsfeil før programmet starter. Gi filen samme navn som klassen.
      </CommonMistake>

      <p>Java skiller ikke blokker med innrykk, slik Python gjør. Klammer <code>{"{ }"}</code> samler setningene, og hver setning avslutter med semikolon <code>;</code>. Innrykket i koden gjør ingenting i Java.</p>
      <LessonCode language="java" code={`int x = 5;
if (x > 3)
  System.out.println("stor");
  System.out.println("alltid");`} />
      <LessonOutput output={"stor\nalltid"} />
      <p>Bare den første setningen etter <code>if</code> hører til betingelsen. Linjen <code>"alltid"</code> skrives ut uansett, selv om den er innrykket. Bruk klammer når flere setninger skal høre sammen: <code>if (x &gt; 3) {"{ ... }"}</code>.</p>
      <CommonMistake several>
        <p>Å glemme semikolon: <code>int x = 5</code> gir feilen <i>';' expected</i>.</p>
        <p>Å tro at innrykk styrer hvilke linjer som hører til <code>if</code>, slik det gjør i Python.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Klassen heter <code>Hello</code>, men filen heter <code>program.java</code>. Hva skjer når du kjører <code>javac program.java</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det blir en kompileringsfeil: <i>class Hello is public, should be declared in a file named Hello.java</i>. Filen må hete <code>Hello.java</code>.</p>
      </LectureFold>

      <p><b>2.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`System.out.println("Ja" + "va");`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Java</b>. <code>+</code> setter sammen to tekster til én tekst. Tekstene står i anførselstegn, så de skrives ut uten å bli regnet ut.</p>
      </LectureFold>
    </>
  );
}
