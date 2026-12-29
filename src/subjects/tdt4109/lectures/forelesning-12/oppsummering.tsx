// Kompakt repetisjon av forelesning 12. Introduserer ikke noe nytt.
export function OppsummeringF12() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>Lineært søk ser på alle verdiene. Binærsøk halverer, men krever en sortert liste.</li>
        <li>Hver rekursiv funksjon trenger et grunntilfelle, som stopper kallene, og et steg som gjør problemet mindre.</li>
        <li>Et rekursivt kall må få et svar tilbake, og det svaret må brukes i funksjonen, ellers blir svaret feil.</li>
        <li>Ved rekursjon med lister er det vanlig å lage kallet på resten av listen. Kall aldri med samme liste uten endring.</li>
      </ul>

      <h3>Er du klar for forelesning 13?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Følge et rekursivt kall, og si hva som kommer tilbake fra hvert nivå.</li>
        <li>Skrive en rekursiv funksjon med grunntilfelle og steg, ut fra en beskrivelse.</li>
        <li>Forklare forskjellen på binærsøk og lineært søk, og når binærsøk kan brukes.</li>
      </ul>
    </div>
  );
}
