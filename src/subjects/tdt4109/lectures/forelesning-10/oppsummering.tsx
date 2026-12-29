// Kompakt repetisjon av forelesning 10. Introduserer ikke noe nytt.
export function OppsummeringF10() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li><code>d[nøkkel]</code> gir verdien. Nøkkelen må finnes, ellers stopper programmet med en feil. Ny nøkkel lager du med tilordning.</li>
        <li><code>d.get(nøkkel, standard)</code> gir standardverdien når nøkkelen mangler. <code>in</code> sjekker nøklene.</li>
        <li>En mengde har ingen dubletter og ingen orden. Snitt (<code>&amp;</code>), union (<code>|</code>) og differanse (<code>-</code>) gir nye mengder.</li>
        <li>Velg samlingen etter spørsmålet: liste for rekkefølge, ordbok for oppslag på en nøkkel, mengde for unike verdier.</li>
      </ul>

      <h3>Er du klar for forelesning 11?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Slå opp, endre og telle med en ordbok, og forutsi hva som skjer når nøkkelen mangler.</li>
        <li>Gå gjennom en ordbok og en nøstet ordbok med løkker.</li>
        <li>Velge riktig samling til en oppgave, og begrunne valget.</li>
      </ul>
    </div>
  );
}
