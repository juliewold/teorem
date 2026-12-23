import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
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
