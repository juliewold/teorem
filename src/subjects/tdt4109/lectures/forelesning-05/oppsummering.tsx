import { Tabell } from "../shared/innhold";

export function OppsummeringF5() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>Parametre og variabler som får verdi i en funksjon, er lokale. De forsvinner når funksjonen er ferdig.</li>
        <li>Like navn i to funksjoner er to ulike variabler. Hvert kall starter på nytt.</li>
        <li>En funksjon kan lese en global variabel. En tilordning lager en lokal, med mindre du skriver <code>global</code>.</li>
        <li><code>return a, b</code> gir et tuppel. <code>x, y = f()</code> pakker det ut, og antallet må stemme.</li>
        <li>Parametre med standardverdi står sist. Navngitte argumenter kan stå i hvilken som helst rekkefølge, men etter argumenter uten navn.</li>
        <li><code>return</code> avslutter funksjonen, også midt i en løkke. Uten <code>return</code> blir svaret <code>None</code>.</li>
        <li>Send inn det funksjonen trenger, og returner svaret. La helst én funksjon gjøre én ting.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Kode", "Hva skjer", "Gjør i stedet"]}
        rader={[
          [<><code>poeng += 1</code> i en funksjon, der <code>poeng</code> er global</>, <code>UnboundLocalError</code>, <>send inn <code>poeng</code>, og returner den nye verdien</>],
          [<><code>dobbel(x)</code> på en egen linje</>, "svaret forsvinner", <code>x = dobbel(x)</code>],
          [<><code>a, b, c = f()</code> når <code>f</code> gir to verdier</>, <code>ValueError</code>, "bruk like mange navn"],
          [<code>def f(a=1, b)</code>, <code>SyntaxError</code>, <code>def f(b, a=1)</code>],
          [<><code>return</code> inne i <code>for</code></>, "bare første runde blir med", "rykk return ut"],
          [<>en gren uten <code>return</code></>, <>svaret blir <code>None</code></>, "return for alle tilfeller"],
          [<code>if er_primtall:</code>, "alltid sant", <code>if er_primtall(n):</code>],
        ]}
      />

      <h3>Slik løser du en oppgave</h3>
      <ol>
        <li>Finn navnet, parametrene og hva som skal returneres.</li>
        <li>Regn ut ett eksempel for hånd.</li>
        <li>Ta spesialtilfellene først, med tidlig <code>return</code>.</li>
        <li>Skriv resten. Bruk funksjoner du allerede har.</li>
        <li>Prøv en vanlig verdi, en grenseverdi og den minste verdien.</li>
      </ol>

      <h3>Er du klar for forelesning 6?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Følge et program der to funksjoner og hovedprogrammet bruker samme variabelnavn.</li>
        <li>Si hvilken parameter hvert argument havner i.</li>
        <li>Skrive en funksjon som returnerer to verdier, og ta imot begge.</li>
        <li>Dele en oppgavetekst i to eller tre funksjoner, og si hva hver av dem får inn og gir ut.</li>
      </ul>
      <p>Det er én ting igjen å lære om funksjoner: Når argumentet er en <i>liste</i>, kan funksjonen endre den. Det kommer i neste forelesning.</p>
    </div>
  );
}
