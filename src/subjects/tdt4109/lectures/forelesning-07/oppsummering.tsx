// Kompakt repetisjon av forelesning 7. Introduserer ikke noe nytt.
export function OppsummeringF7() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>En tekst er en rekke tegn med plassnummer, og den kan ikke endres. Metoder som <code>upper</code> og <code>replace</code> gir en ny tekst.</li>
        <li><code>find</code> og <code>index</code> er ulike når teksten ikke finnes: <code>find</code> gir -1, og <code>index</code> gir feil.</li>
        <li><code>in</code> svarer bare ja eller nei. <code>split</code> gir en liste, og <code>join</code> setter en liste sammen til en tekst.</li>
        <li>Tekst sammenlignes tegn for tegn, og store bokstaver kommer før små.</li>
      </ul>

      <h3>Er du klar for forelesning 8?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Hente ett tegn eller et utdrag fra en tekst, også baklengs, og forutsi når det gir feil.</li>
        <li>Bygge en ny tekst med en løkke og forutsi resultatet.</li>
        <li>Dele en tekst med <code>split</code>, gjøre tall av delene, og sette sammen igjen med <code>join</code>.</li>
      </ul>
    </div>
  );
}
