import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Ordbokfigur } from "../shared/ordboker";
import { Deler } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { Kjor, Svartekst } from "./kjor";

const VAER = "{'sted': 'Toppen', 'varsel': [{'dag': 'mandag', 'temp': -4}, {'dag': 'tirsdag', 'temp': -9}, {'dag': 'onsdag', 'temp': 1}]}";

// Tema 11.13: adresser, parametre og data med ukjent oppbygning.
export function TemaApi() {
  return (
    <div className="itgk-tema">
      <p>Et <b>API</b> er et sett med adresser der programmer kan be om bestemte data. Det er en avtale: Spør du slik, får du svar på denne formen. Hvilke adresser som finnes, står i dokumentasjonen til den som eier det.</p>
      <p>For hyttene våre kunne den sett slik ut:</p>
      <Tabell
        kolonner={["Adresse", "Gir"]}
        rader={[
          [<code>/hytter</code>, "en liste med alle hyttene"],
          [<code>/hytter/2</code>, "hytta med nummer 2"],
          [<code>/hytter?fylke=Troms</code>, "bare hyttene i Troms"],
          [<code>/hytter/2/vaer</code>, "værvarselet for hytte 2"],
        ]}
      />

      <h3>Delene av en adresse</h3>
      <Deler deler={[{ kode: "https://hytter.example", navn: "tjeneren" }, { kode: "/api/hytter", navn: "hvilke data" }, { kode: "?", navn: "her starter valgene" }, { kode: "fylke=Troms", navn: "første valg" }, { kode: "&", navn: "og" }, { kode: "maks=2", navn: "neste valg" }]} />
      <p>Først spør vi om alle. Svaret er en <i>liste</i> med ordbøker, så her går en løkke rett gjennom den:</p>
      <Kjor navn="liste" />

      <h3>Én bestemt ting</h3>
      <p>Nummeret er en del av adressen. Da er en f-streng praktisk:</p>
      <Kjor navn="sti" />

      <h3>Valg etter spørsmålstegnet</h3>
      <p>Valgene kan du gi som en ordbok i <code>params</code>. <code>requests</code> setter inn <code>?</code>, <code>=</code> og <code>&amp;</code>:</p>
      <Kjor navn="params" />
      <p>Du kunne skrevet hele adressen selv. Men en adresse kan ikke inneholde mellomrom eller norske bokstaver, og det ordner <code>params</code> også:</p>
      <Kjor navn="norskeTegn" />
      <p>Svaret er en tom liste. Det er ikke en feil. Tjeneren forsto spørsmålet, og det finnes ingen hytter der.</p>
      <Tabell
        kolonner={["Du vil ha", "Skriv"]}
        rader={[["én bestemt ting", <code>{'requests.get(f"{adresse}/{nummer}")'}</code>], ["et utvalg", <code>{'requests.get(adresse, params={"fylke": "Troms"})'}</code>]]}
      />

      <h3>Finn ut hvordan svaret er bygget opp</h3>
      <p>Dette svaret har flere nivåer:</p>
      <Svartekst adresse="https://hytter.example/api/hytter/2/vaer" />
      <p>På én linje er det vanskelig å lese. <code>json.dumps</code> med <code>indent</code> gir det samme med innrykk:</p>
      <Kjor navn="dumps" />
      <p>Nå ser du at det ytterste er en ordbok, og at <code>"varsel"</code> er en liste med ordbøker. Gå ett nivå om gangen, og gi hvert nivå et navn:</p>
      <Ordbokfigur uttrykk={VAER} sti={["'varsel'", "1", "'temp'"]} />
      <Kjor navn="steg" />
      <p>Resten av programmet handler ikke om nettet lenger. Å finne den kaldeste dagen er det samme mønsteret som i forelesning 8 og 10.</p>
      <VanligFeil>Å gjette nøklene. Skriv ut svaret én gang først, og se etter: Er det en liste eller en ordbok? Hva heter nøklene helt nøyaktig?</VanligFeil>
      <Husk><code>/</code> går til én ting. <code>?</code> velger ut.</Husk>

      <ProvSelv svar={<>
        <Kjor navn="prov11" />
        <p>Adressen blir <code>/hytter?fylke=Troms&amp;maks=2</code>. Bare Toppen har minst 20 senger av de to.</p>
      </>}>
        <p>Hvilken adresse spør programmet etter? Tjeneren svarer med teksten under. Hva skrives ut?</p>
        <Svartekst adresse="https://hytter.example/api/hytter?fylke=Troms&maks=2" />
        <Kode kode={PROGRAM.prov11} />
      </ProvSelv>
    </div>
  );
}
