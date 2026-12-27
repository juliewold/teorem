import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { FigurKompilering } from "./figurer";

// Tema 1.1: et Java-program kompileres før det kjøres. Python kjører kildekoden direkte.
export function TemaKjoring() {
  return (
    <>
      <p>Python leser kildekoden og kjører den linje for linje. I Java skjer det i to steg: først oversettes kildekoden til bytekode, og så kjører Java-maskinen (JVM) bytekoden.</p>
      <FigurKompilering />

      <p>Det minste Java-programmet ser slik ut. Legg merke til klassen, <code>main</code>-metoden og utskriften.</p>
      <LessonCode language="java" code={`public class Hello {
  public static void main(String[] args) {
    System.out.println("Hei, Teorem!");
  }
}`} />
      <LessonOutput output={"Hei, Teorem!"} />

      <p>Lagre programmet som <code>Hello.java</code>. Kompiler og kjør det i terminalen:</p>
      <LessonCode language="bash" code={`javac Hello.java
java Hello`} />

      <Reminder>Filnavnet må være det samme som navnet på den offentlige klassen, med filendelsen <code>.java</code>.</Reminder>
      <CommonMistake>
        Gir klassen navnet <code>Hello</code> og filen heter <code>hallo.java</code>, får du en kompileringsfeil før programmet starter. Gi filen samme navn som klassen.
      </CommonMistake>
    </>
  );
}
