import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { FigurKlasseboks, FigurKlassediagram } from "./figurer";

// Tema 11.1: klassediagram i UML. UML er et standard språk for å tegne klasser og relasjoner, og det samme språket brukes på papir og i verktøy.
export function TemaKlassediagram() {
  return (
    <>
      <p>Et klassediagram viser klassene i et program, hvilke felt og metoder de har, og hvordan de henger sammen. Du bruker det før du skriver koden, og for å forklare et program til andre. Øving 4 krever at du lager et klassediagram for en av oppgavene.</p>

      <FigurKlasseboks />

      <LessonTable label="Vanlige symboler i et klassediagram" columns={["Symbol", "Betydning", "Eksempel"]} rows={[
        ["-", "privat felt eller metode", "- saldo: double"],
        ["+", "offentlig metode", "+ getSaldo(): double"],
        ["linje", "har en: én klasse har referanse til en annen", "Kontor har en Skriver"],
        ["tall ved enden", "antall objekter i relasjonen", "1 og 0..*"],
        ["hul trekant", "arv: underklassen peker mot superklassen", "Hund til Dyr"],
        ["stiplet med hul trekant", "klassen implementerer et grensesnitt", "Bok til Betalbar"],
      ]} />

      <FigurKlassediagram />

      <Reminder>Ett klassediagram skal ikke vise alle detaljer i koden. Ta med det som forklarer strukturen, og skriv de viktigste metodene. Synlighet (+ og -) er nyttig, fordi den viser hva som er innkapslet.</Reminder>
      <CommonMistake several>
        <p>Å tegne arv med en vanlig pil, og ikke med hul trekant, gir en tvetydig figur. Bruk den symbolet som gjelder for arv.</p>
        <p>Å glemme tall ved relasjonen gjør det uklart om en klasse har ett objekt eller mange. Skriv <code>1</code> eller <code>0..*</code> ved enden.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Tegn et klassediagram for en Bibliotek som har mange Bok-objekter, og hver Bok har et tittel-felt. Hvilke symboler trenger du?</p>
      <p>Løsningsforslag: en boks Bibliotek, en boks Bok, og en linje mellom dem med <code>1</code> ved Bibliotek og <code>0..*</code> ved Bok. I Bok står <code>- tittel: String</code> og en offentlig metode for å hente tittelen.</p>
    </>
  );
}
