// Kompakt repetisjon av forelesning 9. Introduserer ikke noe nytt.
export function OppsummeringF9() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>Et rutenett er en liste med lister. Rad først: <code>m[rad][kolonne]</code>, der begge tallene starter på 0.</li>
        <li><code>len(m)</code> er antall rader, og <code>len(m[0])</code> er antall kolonner.</li>
        <li>To løkker: den ytre over radene, den indre over kolonnene i den raden.</li>
        <li>Lag et tomt rutenett med en løkke, ikke med <code>[[0] * k] * n</code>. Da deler alle radene samme liste.</li>
      </ul>

      <h3>Er du klar for forelesning 10?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Følge et program med to løkker over et rutenett, og si hva som skrives ut.</li>
        <li>Finne summen av en kolonne, og radnummeret til raden med størst sum.</li>
        <li>Forklare hvorfor en kopi av et rutenett med vanlige lister kan endre flere rader samtidig.</li>
      </ul>
    </div>
  );
}
