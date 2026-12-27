import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 9.4: feil ved filer og try med ressurser. En fil som ikke finnes, gir et checked unntak. try med ressurser lukker filen av seg selv.
export function TemaFeilFiler() {
  return (
    <>
      <p>Å åpne en fil kan mislykkes, for eksempel hvis filen ikke finnes. Java krever at du håndterer feilen, siden <code>FileNotFoundException</code> er et checked unntak fra forelesning 8.</p>
      <p>Scanner, PrintWriter og andre ressurser må lukkes. Med <b>try med ressurser</b> skriver du ressursen i parentes etter <code>try</code>. Java lukker den når blokken er ferdig, også hvis det oppstår et unntak. Det svarer til Pythons <code>with open(...)</code>.</p>

      <LessonCode language="java" code={`import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    try (Scanner scanner = new Scanner(new File("finnes-ikke.txt"))) {
      System.out.println(scanner.nextLine());
    } catch (FileNotFoundException e) {
      System.out.println("Fant ikke filen");
    }
    System.out.println("Ferdig");
  }
}`} />
      <LessonOutput output={"Fant ikke filen\nFerdig"} />

      <LessonSteps steps={[
        { title: "Åpne filen", lines: [{ result: "\\text{new File}(\\text{\"finnes-ikke.txt\"})", reason: "Filen finnes ikke, så Scanner kan ikke åpnes." }] },
        { title: "Unntaket fanges", lines: [{ result: "\\text{FileNotFoundException} \\Rightarrow \\text{catch}", reason: "Hele try-blokken hoppes over. catch skriver ut meldingen." }] },
        { title: "Etter try", lines: [{ result: "\\text{Ferdig}", reason: "Programmet fortsetter etter catch, akkurat som i forelesning 8." }], answer: "Fant ikke filen, Ferdig" },
      ]} />

      <Reminder>Ressursen i try-parentesen må implementere <code>AutoCloseable</code>. Scanner og PrintWriter gjør det, så du kan bruke dem direkte.</Reminder>
      <CommonMistake several>
        <p>Å bruke <code>new Scanner(new File(...))</code> uten try eller throws gir <i>unreported exception FileNotFoundException</i>. Java krever at du håndterer feilen.</p>
        <p>Å bruke en fil med relativ sti uten å tenke på hvor programmet kjører, gir ofte FileNotFoundException selv om filen finnes et annet sted. Sjekk hvilken mappe programmet kjører fra.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut, hvis filen ikke finnes og catch-blokken skriver ut <code>"Feil"</code> i stedet?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>Feil</b> og <b>Ferdig</b>. Unntaket fanges på samme måte, og programmet fortsetter etter try-blokken.</p>
      </LectureFold>
    </>
  );
}
