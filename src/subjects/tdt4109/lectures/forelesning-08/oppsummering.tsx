import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF8() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>En array regner element for element. En liste setter sammen og gjentar.</li>
        <li>En array har én type og fast lengde. <code>np.append</code> gir en ny array.</li>
        <li><code>arange</code> tar steget og er uten stoppverdien. <code>linspace</code> tar antallet og har den med.</li>
        <li><code>m[rad, kolonne]</code>. <code>m[:, 2]</code> er kolonne 2, og <code>m[2]</code> er rad 2.</li>
        <li><code>len(m)</code> er antall rader, og <code>len(m[0])</code> er antall kolonner.</li>
        <li>Det du vil ha ett svar per, står i den ytre løkken.</li>
        <li>Et utdrag av en array viser de samme tallene. Bruk <code>.copy()</code> for en egen utgave.</li>
        <li><code>reshape</code> gir en ny form av de samme tallene, og deler dem med den gamle arrayen. <code>a.resize</code> endrer <code>a</code> og gir <code>None</code>. <code>np.resize</code> gir en ny array.</li>
        <li>Graf: x med <code>linspace</code>, y med formelen, <code>ax.plot(x, y)</code> og <code>plt.show()</code>.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("[1, 2] * 2", "Listen gjentas"),
          rad("np.array([1, 2]) * 2", "Tallene ganges"),
          rad("[1, 2] - 1", "Lister har ikke minus"),
          rad("np.array([1, 2]) + [3, 4]", "En array på den ene siden er nok"),
          rad("np.array([1, 2.5])", "Alle blir float"),
          rad("np.arange(0, 6, 2)", "Tallet til slutt er steget"),
          rad("np.linspace(0, 6, 2)", "Tallet til slutt er antallet"),
          rad("np.array([[1, 2], [3, 4]])[:, 0]", "Kolonne 0"),
          rad("np.array([[1, 2], [3, 4]])[:][0]", "Rad 0"),
          rad("[[1, 2], [3, 4]][1, 0]", "Komma virker ikke på lister"),
          rad("np.arange(4).reshape(2, 2)", "Fylles rad for rad"),
          rad("np.arange(4).reshape(2, 3)", "Antallet må stemme"),
          rad("np.zeros((2, 3)).shape", "Rader først"),
        ]}
      />

      <h3>Er du klar for forelesning 9?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Si hva <code>+</code> og <code>*</code> gir for en liste og for en array.</li>
        <li>Hente en rad, en kolonne og en blokk ut av et rutenett.</li>
        <li>Skrive to løkker som summerer hver kolonne i en liste med lister.</li>
        <li>Forklare hvorfor en endring i et utdrag kan endre hele arrayen.</li>
      </ul>
    </div>
  );
}
