import { Tabell } from "../shared/innhold";

// Kompakt repetisjon av forelesning 1. Introduserer ikke noe nytt.
export function OppsummeringF1() {
  return (
    <div className="itgk-tema">
      <h3>Kjøring og feil</h3>
      <ul>
        <li>Python kjører én linje om gangen, ovenfra og ned. Alt etter <code>#</code> på en linje hoppes over.</li>
        <li>Tekst i anførselstegn vises som den står. Uten anførselstegn regnes uttrykket ut.</li>
        <li><b>SyntaxError</b> stopper programmet før det starter. <b>NameError</b> stopper det der linjen kjøres. En logisk feil gir ingen melding.</li>
      </ul>

      <h3>Variabler</h3>
      <ul>
        <li><code>=</code> regner ut høyre side først, og gir så navnet verdien.</li>
        <li>To navn kan vise til samme verdi. Når ett av dem får ny verdi, endres ikke det andre.</li>
      </ul>

      <h3>Sporing</h3>
      <ul>
        <li>En kolonne for hver variabel, og en rad for hver linje. Skriv bare inn den nye verdien når en linje endrer en variabel.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Kode", "Utskrift", "Regel"]}
        rader={[
          [<code>print("3 + 4")</code>, <code>3 + 4</code>, "Anførselstegn gjør det til tekst"],
          [<code>print(3 + 4)</code>, <code>7</code>, "Uten anførselstegn regnes det ut"],
          [<code>print(Hei)</code>, "NameError", "Navnet Hei finnes ikke. Tekst må stå i anførselstegn"],
        ]}
      />

      <h3>Er du klar for forelesning 2?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Si hva hver linje i et kort program skriver ut, uten å kjøre det.</li>
        <li>Skille syntaksfeil, kjørefeil og logisk feil.</li>
        <li>Lage en sporingstabell for et program med fem linjer.</li>
      </ul>
    </div>
  );
}
