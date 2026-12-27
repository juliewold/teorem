import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 13.1: funksjonelle grensesnitt. Et grensesnitt med nøyaktig én abstrakt metode kan implementeres med en lambda.
export function TemaFunksjonelt() {
  return (
    <>
      <p>Et grensesnitt som bare har én abstrakt metode kalles et <b>funksjonelt grensesnitt</b>. Da trenger du ikke en egen klasse for å implementere det. Du kan skrive oppførselen direkte, med en lambda. Annoteringen <code>@FunctionalInterface</code> er valgfri, men den gjør at kompilatoren gir feilmelding hvis du legger til en metode til.</p>

      <LessonCode language="java" code={`import java.util.function.Function;
import java.util.function.Predicate;

@FunctionalInterface
interface Prisregel {
  double pris(double grunnpris);
}

public class Main {
  public static void main(String[] args) {
    Prisregel rabatt = p -> p * 0.8;
    System.out.println(rabatt.pris(100));

    Predicate<String> lang = s -> s.length() > 3;
    System.out.println(lang.test("Java"));

    Function<Integer, Integer> dobbel = x -> x * 2;
    System.out.println(dobbel.apply(21));
  }
}`} />
      <LessonOutput output={"80.0\ntrue\n42"} />

      <p>Java har ferdige funksjonelle grensesnitt i pakken <code>java.util.function</code>. <code>Predicate</code> svarer ja eller nei, <code>Function</code> gjør om en verdi til en annen, og <code>Consumer</code> tar imot en verdi uten å returnere noe. Du trenger ikke å kjenne alle, men du bør kjenne igjen formen.</p>

      <Reminder>Et grensesnitt med to abstrakte metoder kan ikke brukes med lambda. Da må du bruke en klasse som implementerer begge metodene.</Reminder>
      <CommonMistake>
        Å tro at en lambda kan implementere et hvilket som helst grensesnitt. Typen på variabelen må være et funksjonelt grensesnitt, og lambdaen må ha samme antall parametere og returtype som metoden.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hva skrives ut av <code>rabatt.pris(50)</code> hvis lambdaen er <code>p -&gt; p - 10</code>?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det skrives ut <b>40.0</b>. Lambdaen tar parameteren <code>p</code>, trekker fra 10, og returnerer resultatet som <code>double</code>.</p>
      </LectureFold>
    </>
  );
}
