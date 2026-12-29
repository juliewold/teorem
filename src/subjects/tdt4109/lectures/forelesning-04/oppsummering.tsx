// Kompakt repetisjon av forelesning 4. Introduserer ikke noe nytt.
export function OppsummeringF4() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>Blokken under <code>if</code> kjøres bare når betingelsen er sann. Innrykket viser hva som hører til.</li>
        <li>I en kjede med <code>if</code>, <code>elif</code> og <code>else</code> vinner den første sanne betingelsen. Flere <code>if</code>-er etter hverandre sjekkes hver for seg.</li>
        <li>En nøstet <code>if</code> er bare aktuell inni den ytre. Er det bare ett utfall, kan du bruke <code>and</code>.</li>
        <li>En ferdig kjede må gi svar for alle tilfeller. Test grensene og et tilfelle som ingen av betingelsene dekker.</li>
      </ul>

      <h3>Er du klar for forelesning 5?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Oversette en regel med ord til en <code>if</code>-kjede, og velge riktig rekkefølge.</li>
        <li>Finne verdien til en variabel etter en <code>if</code>-kjede, uten å kjøre den.</li>
        <li>Finne en verdi som avslører at en kjede er feil.</li>
      </ul>
    </div>
  );
}
