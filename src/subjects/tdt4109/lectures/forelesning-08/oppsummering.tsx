// Kompakt repetisjon av forelesning 8. Introduserer ikke noe nytt.
export function OppsummeringF8() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>En liste er ordnet og kan endres. Plass 0 er første verdi, og negative plasser teller fra slutten.</li>
        <li><code>append</code> og <code>remove</code> endrer listen og gir <code>None</code>. <code>sort</code> endrer listen, mens <code>sorted</code> lager en ny.</li>
        <li>To navn kan peke på samme liste. Lag en kopi med <code>liste[:]</code> eller <code>liste.copy()</code> hvis den andre ikke skal endres.</li>
        <li>Slicing <code>liste[start:stopp:steg]</code> gir en ny liste. Stoppet er ikke med.</li>
        <li>Et tuppel kan ikke endres. Bruk det når verdiene hører sammen og ikke skal endres.</li>
      </ul>

      <h3>Er du klar for forelesning 9?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Lage en liste, hente ut verdier med plass og utdrag, og forutsi hva som skjer når to navn peker på samme liste.</li>
        <li>Endre en liste i en løkke uten å hoppe over noen verdier.</li>
        <li>Skrive en funksjon med en liste som argument, og forklare når den endrer listen.</li>
      </ul>
    </div>
  );
}
