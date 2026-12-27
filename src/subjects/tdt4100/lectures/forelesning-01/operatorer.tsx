import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonSteps } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";

// Tema 1.4: resultatet av et uttrykk avhenger av typene. To heltall gir et heltall, også ved deling.
export function TemaOperatorer() {
  return (
    <>
      <p>Java har de samme operatorene som Python, med én viktig forskjell. Python gir <code>7 / 2</code> svaret 3.5. I Java gir <code>/</code> mellom to heltall alltid et heltall, og desimaldelen forsvinner.</p>
      <LessonTable
        label="Resultatet av noen uttrykk"
        rowNames
        columns={["Uttrykk", "Resultat", "Type"]}
        rows={[
          ["7 / 2", "3", "int"],
          ["7.0 / 2", "3.5", "double"],
          ["7 % 2", "1", "int (resten)"],
          ["2 + 3 * 4", "14", "int"],
          ["\"Svar: \" + 3", "Svar: 3", "String"],
        ]}
      />

      <LessonSteps steps={[
        {
          title: "Regn ut 7 / 2 * 2.0 fra venstre",
          lines: [
            { result: "7 / 2 = 3", reason: "Begge er heltall, så svaret er et heltall. Desimaldelen (0,5) forsvinner." },
            { result: "3 * 2.0 = 6.0", reason: "Et heltall ganget med et desimaltall gir et desimaltall." },
          ],
          answer: "6.0",
        },
      ]} />

      <LessonCode language="java" code={`int halvt = 7 / 2;
double riktig = 7.0 / 2;
System.out.println(halvt);
System.out.println(riktig);`} />
      <LessonOutput output={"3\n3.5"} />

      <CommonMistake>
        <p>Å tro at <code>7 / 2</code> gir 3,5 fordi det ser slik ut i matematikk. I Java er det heltallsdivisjon. Skriv <code>7.0 / 2</code> hvis du vil ha desimaltall.</p>
        <p>Å lese <code>1 + 2 + "3"</code> som <code>"123"</code>. Uttrykket regnes fra venstre: <code>1 + 2</code> blir 3, og <code>3 + "3"</code> blir <code>"33"</code>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`System.out.println(9 % 4);
System.out.println(9 / 4.0);`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>1</b> og <b>2.25</b>. <code>%</code> gir resten etter divisjon: 9 = 2 · 4 + 1. Når ett av tallene er <code>4.0</code>, blir divisjonen et desimaltall.</p>
      </LectureFold>
    </>
  );
}
