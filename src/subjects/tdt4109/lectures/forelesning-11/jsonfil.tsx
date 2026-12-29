import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Ordbokfigur } from "../shared/ordboker";
import { FILER_JSON, PROGRAM } from "./eksempler";
import { POENG_PER_NAVN } from "./oppgaver";

const fil = (navn: keyof typeof FILER_JSON) => Object.values(FILER_JSON[navn] ?? {})[0];

// Tema 11.11: JSON i filer, og store datasett.
export function TemaJsonfil() {
  return (
    <div className="itgk-tema">
      <p>Med <code>json.dump</code> skriver du dataene rett til en fil:</p>
      <Kode kode={PROGRAM.skriv} />
      <p><code>with open(…) as fil:</code> åpner filen og gir den navnet <code>fil</code>. <code>"w"</code> betyr at det skal skrives. Bruk linjen som en oppskrift nå. Mer om filer kommer i denne forelesningen.</p>
      <p>Etterpå inneholder <code>lager.json</code> denne teksten:</p>
      <pre className="itgk-fil">{fil("les")}</pre>
      <p>Et annet program kan lese den med <code>json.load</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.les} filer={FILER_JSON.les} />
      <Tabell
        kolonner={["", "Data ut", "Data inn"]}
        rader={[["Tekst i programmet", <code>tekst = json.dumps(data)</code>, <code>data = json.loads(tekst)</code>], ["Fil", <code>json.dump(data, fil)</code>, <code>data = json.load(fil)</code>]]}
      />

      <h3>Les, endre, skriv</h3>
      <p>Å endre data i en fil har alltid tre steg. Følg dem i denne rekkefølgen:</p>
      <KodeMedUtskrift kode={PROGRAM.oppdater} filer={FILER_JSON.oppdater} />
      <p>Glemmer du det siste steget, er filen som før. Du har bare endret ordboken i programmet:</p>
      <KodeMedUtskrift kode={PROGRAM.glemtLagre} filer={FILER_JSON.glemtLagre} />

      <h3>Lesbar tekst og norske bokstaver</h3>
      <p>Vanligvis blir alt på én linje, og ø skrives som en kode. <code>indent=4</code> gir linjeskift og innrykk. <code>ensure_ascii=False</code> beholder æ, ø og å:</p>
      <KodeMedUtskrift kode={PROGRAM.indent} />
      <p>Innholdet er det samme for programmet som leser. Innstillingene kan du slå opp.</p>

      <h3>Finn ut hvordan dataene er bygget opp</h3>
      <p>Du får en fil noen andre har laget. Se først på filen:</p>
      <pre className="itgk-fil">{fil("struktur")}</pre>
      <Ordbokfigur uttrykk="{'eier': 'Ada', 'turer': [{'navn': 'Fjellryggen', 'km': 12.5, 'utstyr': ['staver', 'kart']}, {'navn': 'Strandstien', 'km': 4}]}" sti={["'turer'", "0", "'navn'"]} />
      <p>Svar på tre spørsmål: Er det ytterste en ordbok eller en liste? Hvilke nøkler finnes? Har alle elementene de samme nøklene? Her mangler den andre turen <code>utstyr</code>, så du må sjekke med <code>in</code> eller bruke <code>get</code>.</p>
      <KodeMedUtskrift kode={PROGRAM.struktur} filer={FILER_JSON.struktur} />
      <p>Når dataene er lest inn, er resten vanlige løkker og oppslag:</p>
      <KodeMedUtskrift kode={PROGRAM.sumKm} filer={FILER_JSON.sumKm} />
      <p>Data fra nettsider kommer ofte i det samme formatet. Hvordan du henter dem med <code>requests</code>, lærer du i tema 11.12.</p>
      <VanligFeil><code>json.load("lager.json")</code> virker ikke. <code>load</code> trenger en åpnet fil, ikke filnavnet. Og <code>dump</code> tar dataene først, så filen.</VanligFeil>
      <Husk>Les filen, endre dataene, skriv filen.</Husk>

      <KodeOppgave oppgave={POENG_PER_NAVN} />

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov10Fil} filer={FILER_JSON.prov10Fil} />
        <p>Koden finner det høyeste poenget til hver person. Utskriften har doble anførselstegn fordi den er JSON-tekst.</p>
      </>}>
        <p>Filen <code>poeng.json</code> inneholder:</p>
        <pre className="itgk-fil">{fil("prov10Fil")}</pre>
        <p>Hva er det ytterste, en liste eller en ordbok? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov10Fil} />
      </ProvSelv>
    </div>
  );
}
