import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Flytskjema } from "../shared/flyt";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";

// Tema 11.1: hva en algoritme er, og to enkle strategier.
export function TemaAlgoritme() {
  return (
    <div className="itgk-tema">
      <p>Du skal gi 37 kroner i veksel med færrest mulig mynter. Du har 20, 10, 5 og 1. Uten å tenke over det følger du kanskje en fast fremgangsmåte:</p>
      <ol>
        <li>Ta den største mynten.</li>
        <li>Så lenge den er mindre enn eller lik beløpet som gjenstår: gi den, og trekk den fra.</li>
        <li>Gå til neste mynt og gjør det samme.</li>
      </ol>
      <p>Dette er en <b>algoritme</b>: en oppskrift med tydelige steg som alltid blir ferdig med et svar. Den er skrevet på norsk. Når stegene er klare, er koden nesten en oversettelse:</p>
      <KodeMedUtskrift kode={PROGRAM.veksle} />
      <p>Steg 1 og 3 ble til <code>for</code>, og «så lenge» ble til <code>while</code>. Skriv gjerne stegene med ord først, også på eksamen. Da løser du problemet og skriver Python i to omganger, ikke samtidig.</p>

      <h3>To måter å skrive en algoritme på</h3>
      <p>Her er en annen algoritme, som finner det største tallet i en liste. <b>Pseudokode</b> er stegene skrevet nesten som kode, men med vanlige ord. Det finnes ingen faste regler, og Python kan ikke kjøre den. Innrykkene betyr det samme som før:</p>
      <pre className="itgk-fil">{`sett størst til det første tallet
for hvert tall t i listen:
    hvis t er større enn størst:
        sett størst til t
returner størst`}</pre>
      <p>Et <b>flytskjema</b> viser de samme stegene som en tegning. Følg pilene fra start:</p>
      <Flytskjema
        bredde={420} hoyde={424} tittel="Rektangler er steg, og romber er spørsmål med ja eller nei. Start og slutt er avrundet."
        bokser={[
          { x: 110, y: 22, tekst: "Start", form: "ende" }, { x: 110, y: 88, tekst: "størst = første tall", form: "steg" },
          { x: 110, y: 170, tekst: "Flere tall igjen?", form: "valg" }, { x: 330, y: 170, tekst: "Returner størst", form: "ende" },
          { x: 110, y: 252, tekst: "t = neste tall", form: "steg" }, { x: 110, y: 334, tekst: "t > størst?", form: "valg" },
          { x: 330, y: 334, tekst: "størst = t", form: "steg" },
        ]}
        piler={[
          [[110, 41], [110, 69]], [[110, 107], [110, 136]], [[202, 170], [246, 170]], [[110, 204], [110, 233]], [[110, 271], [110, 300]],
          [[202, 334], [246, 334]], [[330, 353], [330, 404], [6, 404], [6, 170], [18, 170]], [[110, 368], [110, 404]],
        ]}
        ord={[{ x: 224, y: 158, tekst: "nei" }, { x: 128, y: 218, tekst: "ja" }, { x: 224, y: 322, tekst: "ja" }, { x: 132, y: 382, tekst: "nei" }]}
      />
      <p>Pilen som går tilbake til et spørsmål lenger opp, er en løkke. Et spørsmål uten vei tilbake er en <code>if</code>. Flytskjemaer blir fort store, så de passer best når det er veivalgene du vil vise.</p>

      <h3>Riktig for alle inndata?</h3>
      <p>En algoritme er først riktig når den virker for <i>alt</i> den kan få inn. I et land med myntene 4, 3 og 1 skal du veksle 6 kroner:</p>
      <KodeMedUtskrift kode={PROGRAM.veksleFeil} />
      <p>Tre mynter. Men 3 + 3 er bare to. Koden gjør nøyaktig det oppskriften sier, så feilen ligger i ideen: Den største mynten er ikke alltid det beste valget. Slike feil finner du bare ved å prøve flere tilfeller.</p>

      <h3>Prøv alle muligheter</h3>
      <p>Finner du ingen lur idé, kan datamaskinen ofte bare prøve alt. Hvilke to varer koster 100 kroner til sammen?</p>
      <KodeMedUtskrift kode={PROGRAM.proevAlle} />
      <p>Den indre løkken starter på <code>i + 1</code>. Da blir hvert par prøvd én gang, og en vare blir aldri lagt sammen med seg selv. Slike løsninger er enkle å få riktige, og på eksamen er det nok. Der får du ikke trekk for at koden er treg.</p>

      <h3>Størst til nå</h3>
      <p>Mange algoritmer husker det beste svaret så langt og bytter det ut når noe bedre dukker opp. Du har brukt mønsteret siden forelesning 4. Her husker funksjonen to ting samtidig:</p>
      <Runder kode={PROGRAM.prov1} linje={4} variabler={["t", "a", "b"]} utenKode />
      <VanligFeil>Å begynne å skrive kode før du vet hva stegene er. Klarer du ikke å løse et lite eksempel for hånd, klarer du heller ikke å skrive det i Python.</VanligFeil>
      <Husk>Løs et lite eksempel for hånd. Skriv ned hva du gjorde. Oversett.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov1} />
        <p>Forskjellen mellom det største og det minste tallet. <code>a</code> er det minste til nå, og <code>b</code> er det største. Tabellen over viser det første kallet. Med bare ett tall er svaret 0.</p>
      </>}>
        <p>Tabellen over hører til denne funksjonen. Beskriv med én setning hva den regner ut. Hva gir de to kallene?</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
    </div>
  );
}
