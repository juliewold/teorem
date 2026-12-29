// Kompakt repetisjon av forelesning 5. Introduserer ikke noe nytt.
export function OppsummeringF5() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li><code>while</code> sjekker betingelsen før hver runde. Er den usann med en gang, kjøres ikke løkken.</li>
        <li><code>for</code> går gjennom hver verdi i en samling. <code>range(start, stopp)</code> går til stopp, men tar ikke med stopp.</li>
        <li>En variabel utenfor løkken kan samle opp et svar: summen, antallet eller det største tallet.</li>
        <li><code>break</code> avslutter løkken. <code>continue</code> hopper til neste runde. <code>return</code> avslutter også funksjonen.</li>
        <li>En nøstet løkke gjentas hele veien for hver runde i den ytre.</li>
      </ul>

      <h3>Er du klar for forelesning 6?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Si hvor mange runder en løkke gjør, og hva variablene er etterpå.</li>
        <li>Skrive en løkke som summerer, teller eller finner største verdi.</li>
        <li>Velge mellom <code>for</code> og <code>while</code>, og si hvorfor.</li>
      </ul>
    </div>
  );
}
