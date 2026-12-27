import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";

// Tema 1.5: konvertering. I Python bruker vi int(), float() og str(). I Java skrives konverteringen ut i koden.
export function TemaKonvertering() {
  return (
    <>
      <LessonTable
        label="Konvertering i Python og Java"
        rowNames
        columns={["Fra", "Til", "Python", "Java"]}
        rows={[
          ["double", "int", "int(3.9)", "(int) 3.9"],
          ["String", "int", "int(\"42\")", "Integer.parseInt(\"42\")"],
          ["int", "String", "str(42)", "String.valueOf(42)"],
        ]}
      />

      <LessonCode language="java" code={`double d = 3.9;
// kutter desimaldelen
int i = (int) d;
// tekst blir til tall
int n = Integer.parseInt("42");
// tall blir til tekst
String s = String.valueOf(n);

System.out.println(i);
System.out.println(n + 1);
System.out.println(s + "1");`} />
      <LessonOutput output={"3\n43\n421"} />

      <Reminder>Ved <code>(int)</code> kuttes desimaldelen, det avrundes ikke. <code>(int) 3.9</code> gir 3, ikke 4.</Reminder>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`int k = (int) 7.99;
System.out.println(k + 1);`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>8</b>. <code>(int) 7.99</code> blir 7, fordi desimaldelen kuttes av. Så legges 1 til.</p>
      </LectureFold>
    </>
  );
}
