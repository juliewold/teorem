import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { FigurLokke } from "./figurer";

// Tema 2.2: løkker. En for-løkke har start, betingelse og oppdatering på samme linje.
export function TemaLokker() {
  return (
    <>
      <p>I Python skriver du <code>for i in range(3):</code>. I Java står de tre tingene du trenger, på samme linje: hvor telleren starter, når løkken skal fortsette, og hvordan telleren endres etter hver runde.</p>

      <LessonCode language="java" code={`for (int i = 0; i < 3; i++) {
  System.out.println(i);
}`} />
      <LessonOutput output={"0\n1\n2"} />

      <LessonTable label="Sporing av for-løkken" columns={["i før sjekk", "i < 3?", "Skriver ut"]} rows={[
        ["0", "ja", "0"],
        ["1", "ja", "1"],
        ["2", "ja", "2"],
        ["3", "nei", "ingenting, løkken stopper"],
      ]} />
      <FigurLokke />

      <p>En <code>while</code>-løkke sjekker bare betingelsen. Du må selv sørge for at den til slutt blir usann.</p>
      <LessonCode language="java" code={`int teller = 3;
while (teller > 0) {
  System.out.println(teller);
  teller--;
}
System.out.println("Ferdig");`} />
      <LessonOutput output={"3\n2\n1\nFerdig"} />

      <Reminder><code>i++</code> er det samme som <code>i = i + 1</code>. <code>teller--</code> trekker fra 1.</Reminder>
      <CommonMistake several>
        <p>Av-by-én: <code>i &lt; 3</code> gir tre runder, med i fra 0 til 2. <code>i &lt;= 3</code> gir fire runder, med i fra 0 til 3. Når du teller fra 1, må du huske at <code>i &lt;= 3</code> gir 1, 2 og 3.</p>
        <p>Glemmer du å endre telleren i en <code>while</code>-løkke, blir betingelsen alltid sann, og programmet kjører til det avbrytes. Skriv alltid ned hvordan løkken stopper før du kjører den.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`int sum = 0;
for (int i = 1; i <= 4; i++) {
  sum = sum + i;
}
System.out.println(sum);`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>10</b>. Løkken legger til 1, 2, 3 og 4 i tur og orden: 1 + 2 + 3 + 4 = 10.</p>
      </LectureFold>
    </>
  );
}
