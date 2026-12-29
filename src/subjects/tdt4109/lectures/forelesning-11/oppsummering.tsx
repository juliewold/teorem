// Kompakt repetisjon av forelesning 11. Introduserer ikke noe nytt.
export function OppsummeringF11() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li><code>with open(...) as fil</code> lukker filen av seg selv. Lesing gir tekst, og hver linje har en linjeskift til slutt.</li>
        <li><code>split</code> og <code>int</code> gjør tekstlinjer om til data. Sjekk at linjene har riktig form før du gjør det.</li>
        <li><code>try</code> og <code>except</code> fanger en feil. Fang den konkrete feilen, og ikke alle feil.</li>
        <li><code>json.load(fil)</code> leser en fil. <code>json.loads(tekst)</code> leser en tekst. Begge gir ordbøker og lister.</li>
        <li><code>requests.get(adresse)</code> henter data fra nettet. Sjekk statuskoden før du bruker svaret.</li>
      </ul>

      <h3>Er du klar for forelesning 12?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Lese en fil linje for linje, og forutsi hva som skjer når en linje har feil form.</li>
        <li>Fange en konkret feil med try og except, og si fra selv med raise.</li>
        <li>Lese og skrive JSON, og forklare forskjellen på load og loads.</li>
      </ul>
    </div>
  );
}
