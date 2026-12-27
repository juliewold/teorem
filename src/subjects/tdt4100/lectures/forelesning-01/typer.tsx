import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";

// Tema 1.2: Java krever at typen skrives. Det gir feil før programmet kjører, ikke først når det kjører.
export function TemaTyper() {
  return (
    <>
      <p>I Python bestemmes typen av verdien. I Java skriver du typen selv, og kompilatoren sjekker at den passer.</p>
      <LessonTable
        label="Python og Java: variabler"
        rowNames
        columns={["", "Python", "Java"]}
        rows={[
          ["Lage en variabel", "x = 5", "int x = 5;"],
          ["Typen er kjent", "Når programmet kjører", "Før programmet kjører"],
          ["Typen må skrives", "Nei", "Ja"],
        ]}
      />

      <p>De viktigste typene er disse:</p>
      <LessonTable
        label="De viktigste typene i Java"
        rowNames
        columns={["Type", "Brukes til", "Eksempel"]}
        rows={[
          ["int", "Heltall", "int alder = 20;"],
          ["double", "Desimaltall", "double pris = 49.90;"],
          ["boolean", "Sant eller usant", "boolean ferdig = false;"],
          ["char", "Ett tegn, med enkle anførselstegn", "char karakter = 'A';"],
          ["String", "Tekst, med doble anførselstegn", "String kurs = \"TDT4100\";"],
        ]}
      />

      <Reminder><code>int</code>, <code>double</code>, <code>boolean</code> og <code>char</code> er primitive typer. <code>String</code> er ikke primitiv: den er en klasse, og den skrives med stor S.</Reminder>

      <LessonCode language="java" code={`int antall = 3;
double pris = 49.90;
boolean ferdig = true;
String kurs = "TDT4100";`} />

      <CommonMistake several>
        <p>Å skrive <code>int x = 5.5;</code> gir kompileringsfeil, fordi <code>5.5</code> er et desimaltall og ikke får plass i en <code>int</code>.</p>
        <p>Å glemme anførselstegn rundt tekst: <code>String kurs = TDT4100;</code> finner ikke variabelen <code>TDT4100</code>. Riktig er <code>"TDT4100"</code>.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvilken type passer best: <code>int</code>, <code>double</code>, <code>boolean</code> eller <code>String</code>?</p>
      <ul>
        <li>Antall studenter på et kull</li>
        <li>Gjennomsnittlig karakter, for eksempel 4.3</li>
        <li>Om kurset er bestått</li>
        <li>Navnet ditt</li>
      </ul>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Antall er <code>int</code>. Gjennomsnitt med desimaler er <code>double</code>. Bestått er <code>boolean</code>. Navn er <code>String</code>.</p>
      </LectureFold>
    </>
  );
}
