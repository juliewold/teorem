import { Tabell } from "../shared/innhold";
import { Metoder } from "../shared/samlinger";
import { Svar } from "../shared/verdier";
import { METODER } from "./eksempler";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF6() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>Plassene i en liste går fra 0 til <code>len(liste) - 1</code>. Utenfor får du <code>IndexError</code>.</li>
        <li>En liste kan endres. Tekst og tupler kan ikke.</li>
        <li>Metoder som endrer listen, gir <code>None</code>. Unntaket er <code>pop</code>, som gir elementet.</li>
        <li><code>for t in liste</code> gir verdiene. Skal du endre listen, trenger du plassene.</li>
        <li>I et utdrag er starten med, men ikke stoppen. Et utdrag gir aldri <code>IndexError</code>.</li>
        <li><code>b = a</code> gir to navn på samme liste. <code>a.copy()</code> gir en ny.</li>
        <li>En funksjon kan endre listen den får inn. En ny verdi til parameteren merkes ikke utenfor.</li>
        <li>Fjern ikke elementer mens en <code>for</code>-løkke går forover gjennom listen.</li>
        <li>Verdier som hører sammen, passer i et tuppel: <code>liste.append((navn, poeng))</code>.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("[1, 2] + 3", "Begge sidene må være lister"),
          rad("[1, 2] + [3]", "Gir en ny liste"),
          rad("[1, 2].append(3)", "Endrer listen og gir None"),
          rad("len([1, 2, [3, 4]])", "Den indre listen teller som ett element"),
          rad("[1, 2, 3][3]", "Siste plass er 2"),
          rad("[1, 2, 3][3:]", "Et utdrag blir tomt i stedet for å gi feil"),
          rad("[1, 2, 3][:2]", "De to første"),
          rad("[1, 2, 3][::-1]", "Baklengs"),
          rad("[1, 2, 3][1:2]", "Et utdrag er alltid en liste"),
          rad("(5)", "Uten komma er det ikke et tuppel"),
          rad("(5,)", "Et tuppel med ett element"),
          rad("[[1, 2], [3, 4]][1][0]", "Rad 1, plass 0"),
        ]}
      />

      <h3>Metodene</h3>
      <p>Hver rad starter med <code>tall = [5, 2, 8, 2]</code>.</p>
      <Metoder navn="tall" start={METODER.start} kall={[...METODER.endrer.slice(0, 5), METODER.gir[0], METODER.gir[2], METODER.gir[3]]} />

      <h3>Er du klar for forelesning 7?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Skrive opp en liste etter hver linje i et program med <code>append</code>, <code>pop</code> og <code>+=</code>.</li>
        <li>Si om to navn viser til samme liste, og hva som skjer når du endrer den ene.</li>
        <li>Finne et utdrag med start, stopp og steg, også baklengs.</li>
        <li>Skrive en funksjon som går gjennom en liste med rader og returnerer en ny liste med tupler.</li>
      </ul>
    </div>
  );
}
