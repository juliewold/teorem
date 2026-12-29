// Kompakt repetisjon av forelesning 13. Introduserer ikke noe nytt.
export function OppsummeringF13() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>En array har fast lengde og fast type. En liste kan vokse og blande typer, en array kan ikke.</li>
        <li>Regning med et tall gjelder for hvert element. En sammenligning gir en array med <code>True</code> og <code>False</code>.</li>
        <li><code>shape</code> er (rader, kolonner). <code>reshape</code> gir en ny form med de samme tallene.</li>
        <li>Matplotlib tegner med <code>plt.plot</code>, <code>plt.bar</code>, <code>plt.pie</code> eller <code>plt.hist</code>. <code>plt.show()</code> viser figuren.</li>
      </ul>

      <h3>Er du klar for forelesning 14?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Regne med arrays uten løkke, og forklare hva en sammenligning gir.</li>
        <li>Endre formen til en array, og finne rader og kolonner med <code>shape</code>.</li>
        <li>Lese tall fra en fil og tegne en graf eller et diagram av dem.</li>
      </ul>
    </div>
  );
}
