import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Plott } from "../shared/plott";
import { Deler } from "../shared/verdier";
import { PLOTT } from "./eksempler";

// Tema 8.12: grafer med Matplotlib.
export function TemaGrafer() {
  return (
    <div className="itgk-tema">
      <p>En graf er punkter med streker mellom. Du gir Matplotlib en liste med x-verdier og en liste med y-verdier:</p>
      <Kode kode={PLOTT.enkel} />
      <Plott kode={PLOTT.enkel} slag="linjer" serier={[{ x: "dag", y: "temp" }]} />
      <p>Det første punktet er (1, 4), det neste er (2, 7), og så videre. De to listene må være like lange. <code>plt.show()</code> viser figuren, og står til slutt.</p>

      <h3>Tittel og navn på aksene</h3>
      <p>Pensum bruker en litt lengre form. <code>plt.subplots()</code> gir to ting: hele figuren <code>fig</code> og tegneflaten <code>ax</code>. Alt du tegner, legger du på <code>ax</code>:</p>
      <Kode kode={PLOTT.medTekst} />
      <Plott kode={PLOTT.medTekst} slag="linjer" tittel="Temperatur i uke 15" x="Dag" y="Grader" serier={[{ x: "dag", y: "temp" }]} />

      <h3>Tegn en funksjon</h3>
      <p>For en funksjon lager du x-verdiene selv. Oppskriften har tre steg: x med <code>linspace</code>, y ved å regne på hele arrayen, og så <code>plot</code>.</p>
      <Kode kode={PLOTT.funksjon} />
      <Plott kode={PLOTT.funksjon} slag="linjer" serier={[{ x: "x", y: "y" }]} />
      <p>Med bare fem punkter ser du at kurven egentlig er rette streker:</p>
      <Plott kode={PLOTT.grov} slag="linjer" serier={[{ x: "x", y: "y" }]} />
      <p>Femti til hundre punkter gir en jevn kurve.</p>

      <h3>To grafer i samme figur</h3>
      <p>Kall <code>plot</code> én gang per graf. <code>label</code> gir grafen et navn, og <code>ax.legend()</code> viser navnene. Matplotlib plasserer dem selv der det er plass:</p>
      <Kode kode={PLOTT.to} />
      <Plott kode={PLOTT.to} slag="linjer" serier={[{ x: "x", y: "y1", navn: "sin" }, { x: "x", y: "y2", navn: "cos", stil: "stiplet", farge: 2 }]} />
      <Deler deler={[{ kode: 'ax.plot(x, y2, "', navn: "x og y" }, { kode: "g", navn: "farge" }, { kode: "--", navn: "strek" }, { kode: '", label="cos")', navn: "navnet i figuren" }]} />
      <Tabell
        kolonner={["Kode", "Farge", "Kode", "Strek"]}
        rader={[[<code>b</code>, "blå", <code>-</code>, "hel strek"], [<code>g</code>, "grønn", <code>--</code>, "stiplet"], [<code>r</code>, "rød", <code>:</code>, "prikket"], [<code>k</code>, "svart", <code>o</code>, "bare punkter"]]}
      />
      <VanligFeil>Uten <code>ax.legend()</code> vises ikke navnene, selv om du har skrevet <code>label</code>.</VanligFeil>
      <Husk>x med <code>linspace</code>, y med formelen, <code>ax.plot(x, y)</code>, <code>plt.show()</code>.</Husk>

      <ProvSelv svar={<>
        <Kode kode={PLOTT.oppgave} />
        <Plott kode={PLOTT.oppgave} slag="linjer" x="Tid (s)" y="Høyde (m)" serier={[{ x: "t", y: "h", farge: 3 }]} />
      </>}>
        <p>En ball kastes opp fra 20 meter. Høyden etter t sekunder er 20 + 5t − 4,9t². Skriv et program som tegner høyden fra 0 til 2,5 sekunder med rød strek og navn på aksene.</p>
      </ProvSelv>
    </div>
  );
}
