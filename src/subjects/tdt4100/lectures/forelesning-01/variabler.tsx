import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { FigurTilordning } from "./figurer";

// Tema 1.3: deklarasjon og tilordning. Typen skrives én gang, ved deklarasjonen. Senere tilordninger bruker bare navnet.
export function TemaVariabler() {
  return (
    <>
      <p>En <b>deklarasjon</b> lager variabelen og oppgir typen. En <b>tilordning</b> gir den en ny verdi. Typen skrives bare i deklarasjonen.</p>
      <LessonCode language="java" code={`// deklarasjon og tilordning
int x = 5;
System.out.println(x);
// tilordning, uten typen
x = 7;
System.out.println(x);`} />
      <LessonOutput output={"5\n7"} />

      <FigurTilordning />

      <p>En variabel som ikke skal endres, får nøkkelordet <code>final</code>. Da gir en tilordning en kompileringsfeil.</p>
      <LessonCode language="java" code={`final int MAKS = 10;
// feil: MAKS er final
MAKS = 11;`} />

      <Reminder>Les <code>x = 7;</code> som «sett x til 7». Det er ikke en likning, og <code>x</code> er ikke lik 7 etterpå hvis den blir endret igjen.</Reminder>
      <CommonMistake>
        Å skrive <code>x = 5;</code> som første linje, uten typen, gir feilen <i>cannot find symbol</i>. Variabelen må deklareres før den brukes.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut?</p>
      <LessonCode language="java" code={`int a = 2;
int b = a;
a = 5;
System.out.println(b);`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>2</b>. Linjen <code>int b = a;</code> kopierer verdien 2 til <code>b</code>. Å endre <code>a</code> etterpå endrer ikke <code>b</code>.</p>
      </LectureFold>
    </>
  );
}
