import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";

// Tema 1.6: følg programmet linje for linje og skriv verdiene ned. Det er slik du leser kode på eksamen.
export function TemaSporing() {
  return (
    <>
      <p>En sporingstabell viser verdien hver variabel har etter hver linje. Du fyller den ut én linje om gangen.</p>
      <LessonCode language="java" code={`int a = 3;
int b = a * 2;
a = a + b;
System.out.println(a);
System.out.println(b);`} />

      <LessonTable
        label="Sporing av programmet linje for linje"
        columns={["Linje", "a", "b", "Utskrift"]}
        rows={[
          ["1: int a = 3;", "3", "–", ""],
          ["2: int b = a * 2;", "3", "6", ""],
          ["3: a = a + b;", "9", "6", ""],
          ["4: println(a)", "9", "6", "9"],
          ["5: println(b)", "9", "6", "6"],
        ]}
      />
      <LessonOutput output={"9\n6"} />

      <h3>Prøv selv</h3>
      <p><b>1.</b> Følg koden linje for linje. Hva skrives ut?</p>
      <LessonCode language="java" code={`int x = 1;
x = x + 4;
x = x * 2;
System.out.println(x);`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>10</b>. Etter linje 1 er <code>x</code> 1. Etter linje 2 er <code>x</code> 5. Etter linje 3 er <code>x</code> 10.</p>
      </LectureFold>
    </>
  );
}
