// Kompakt repetisjon av forelesning 6. Introduserer ikke noe nytt.
export function OppsummeringF6() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li><code>def</code> lager funksjonen, og kallet kjører den. Parametrene får verdi fra argumentene.</li>
        <li><code>return</code> gir svaret tilbake og avslutter funksjonen. <code>print</code> viser bare noe, og gir ikke verdien videre.</li>
        <li>Variabler i en funksjon er lokale. En global variabel kan leses, men en tilordning lager en ny lokal variabel.</li>
        <li>Flere verdier pakkes i et tuppel, og pakkes ut med <code>a, b = funksjon()</code>.</li>
        <li>Alle veier gjennom en funksjon må ende i <code>return</code>. Ellers får noen kall <code>None</code>.</li>
      </ul>

      <h3>Er du klar for forelesning 7?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Følge et program der funksjoner kaller hverandre, og si hva som skrives ut.</li>
        <li>Skrive en funksjon med parametre og <code>return</code> ut fra en beskrivelse.</li>
        <li>Finne en testverdi som avslører at en funksjon med valg er feil.</li>
      </ul>
    </div>
  );
}
