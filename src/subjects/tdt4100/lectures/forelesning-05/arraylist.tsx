import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurListe } from "./figurer";

// Tema 5.2: ArrayList. En liste med plasser som har indeks, og som kan vokse. Typen i <> sier hva listen kan holde.
export function TemaArrayList() {
  return (
    <>
      <p>En <code>ArrayList</code> er Javas versjon av en Python-liste. Den ligger i <code>java.util</code>, så du må importere den. Typen i <code>&lt;&gt;</code> sier hva listen inneholder, for eksempel <code>String</code>.</p>

      <LessonTable label="Python-liste og Java-ArrayList" columns={["Python", "Java"]} rows={[
        ["lst = []", "new ArrayList<>()"],
        ["lst.append(x)", "lst.add(x)"],
        ["len(lst)", "lst.size()"],
        ["lst[0]", "lst.get(0)"],
        ["for x in lst:", "for (T x : lst)"],
      ]} />

      <LessonCode language="java" code={`import java.util.ArrayList;

public class Main {
  public static void main(String[] args) {
    ArrayList<String> navn = new ArrayList<>();
    navn.add("Ola");
    navn.add("Kari");
    System.out.println(navn.size());
    System.out.println(navn.get(0));
    for (String n : navn) {
      System.out.println(n);
    }
  }
}`} />
      <LessonOutput output={"2\nOla\nOla\nKari"} />

      <p>Det er vanlig å deklarere variabelen med et grensesnitt i stedet for klassen, for eksempel <code>List&lt;String&gt; navn = new ArrayList&lt;&gt;();</code>. Da kan du senere bytte til en annen liste uten å endre resten av koden. <code>List</code> har <code>get</code>, mens <code>Collection</code> bare har metodene som er felles for alle samlinger, for eksempel <code>add</code> og <code>size</code>.</p>

      <FigurListe />

      <Reminder>Typeparameteren <code>&lt;T&gt;</code> er samme mekanisme som i <code>Comparable&lt;T&gt;</code> og <code>Iterable&lt;T&gt;</code> i forelesning 7. <code>T</code> er typen du setter når du bruker klassen.</Reminder>

      <Reminder>Plassene er nummerert fra 0. Den første plassen har indeks 0, og den siste har <code>size() - 1</code>.</Reminder>

      <CommonMistake several>
        <p>Å bruke en primitiv type i <code>&lt;&gt;</code>, for eksempel <code>ArrayList&lt;int&gt;</code>, gir <i>unexpected type; required: reference, found: int</i>. Bruk den tilsvarende klassen, for eksempel <code>Integer</code>.</p>
        <p>Å hente en plass som ikke finnes, for eksempel <code>navn.get(2)</code> når listen har to plasser, gir <i>IndexOutOfBoundsException</i>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`import java.util.ArrayList;

public class Main {
  public static void main(String[] args) {
    ArrayList<Integer> tall = new ArrayList<>();
    tall.add(4);
    tall.add(9);
    tall.add(1);
    int sum = 0;
    for (Integer t : tall) {
      sum = sum + t;
    }
    System.out.println(sum);
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>14</b>. Løkken legger sammen 4, 9 og 1. <code>Integer</code> er klassen for heltall, og den kan brukes i en liste.</p>
      </LectureFold>
    </>
  );
}
