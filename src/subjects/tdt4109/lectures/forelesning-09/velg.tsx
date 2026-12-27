import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 9.11: velg riktig samling.
export function TemaVelg() {
  return (
    <div className="itgk-tema">
      <p>Du kjenner nå fem måter å samle verdier på. Spør hva du skal <i>gjøre</i> med dataene, så gir valget ofte seg selv.</p>
      <Tabell
        kolonner={["", "Liste", "Tuppel", "Mengde", "Ordbok", "Array"]}
        rader={[
          ["Skrives", <code>[1, 2]</code>, <code>(1, 2)</code>, <code>{"{1, 2}"}</code>, <code>{'{"a": 1}'}</code>, <code>np.array([1, 2])</code>],
          ["Tom", <code>[]</code>, <code>()</code>, <code>set()</code>, <code>{"{}"}</code>, "–"],
          ["Slå opp med", "plass", "plass", "bare in", "nøkkel", "plass"],
          ["Kan endres", "ja", "nei", "ja", "ja", "ja, men ikke lengden"],
          ["Like verdier", "ja", "ja", "nei", "ja, men ikke nøkler", "ja"],
          ["Kan være nøkkel", "nei", "ja", "nei", "nei", "nei"],
        ]}
      />

      <h3>Fire spørsmål</h3>
      <ol>
        <li>Skal du slå opp på et navn, en kode eller noe annet enn et plassnummer? Bruk en <b>ordbok</b>.</li>
        <li>Vil du vite hva som er ulikt, felles eller mangler? Bruk en <b>mengde</b>.</li>
        <li>Skal du regne på mange tall? Bruk en <b>array</b>.</li>
        <li>Hører et fast antall verdier sammen, som et koordinat? Bruk en <b>tuppel</b>. Ellers er en <b>liste</b> som regel riktig.</li>
      </ol>

      <h3>Hvorfor ikke alltid en liste?</h3>
      <p>Valget avgjør hvor mye kode du må skrive etterpå. Når ble Liv medlem? Med en liste må du lete:</p>
      <KodeMedUtskrift kode={PROGRAM.somListe} />
      <p>Med navnet som nøkkel forsvinner løkken:</p>
      <KodeMedUtskrift kode={PROGRAM.somOrdbok} />
      <p>I en liste må Python se på ett element om gangen til den finner det rette. I en ordbok eller mengde går den nesten rett til svaret, også når det er en million elementer. Du trenger ikke vite hvordan det virker, men du bør kunne si at fordelen med en ordbok er <b>raskt oppslag på en nøkkel som betyr noe</b>.</p>

      <h3>Gjør om til noe som passer</h3>
      <p>Dataene kommer ikke alltid slik du ønsker. Da lønner det seg å bygge om først, og svare etterpå:</p>
      <KodeMedUtskrift kode={PROGRAM.gjorOm} />
      <p>Nå kan du slå opp på navn. Det <i>du har</i> når du spør, bør være nøkkelen. To medlemmer kan ha samme navn. Da havner turene deres under samme nøkkel, og verdien blir en liste med begge. Du må derfor vite at verdien er en liste.</p>
      <VanligFeil>To lister som må holdes i samme rekkefølge, for eksempel navn og telefonnumre. Sorterer du den ene, stemmer ikke parene lenger. Bruk en ordbok.</VanligFeil>
      <Husk>Oppslag: ordbok. Unike: mengde. Regning: array. Rekkefølge: liste.</Husk>

      <ProvSelv svar={<>
        <p>1: Ordbok, med registreringsnummeret som nøkkel. 2: Mengde, for bare ulike e-postadresser skal telles. 3: Liste, for rekkefølgen betyr noe. 4: Array, for du skal regne på alle tallene. 5: Ordbok med en tuppel som nøkkel, for eksempel <code>brett[(2, 3)] = "tårn"</code>.</p>
      </>}>
        <p>Hvilken samling passer best?</p>
        <ol>
          <li>Finn eieren av en bil ut fra registreringsnummeret.</li>
          <li>Tell hvor mange ulike e-postadresser som har besøkt en side.</li>
          <li>En kø der den første som kommer, får hjelp først.</li>
          <li>Tusen temperaturer som skal gjøres om fra celsius til fahrenheit.</li>
          <li>Hvilken brikke som står på hver rute i et stort brett der de fleste rutene er tomme.</li>
        </ol>
      </ProvSelv>
      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.gjester} />
        <p>Den ytre ordboken har navnet som nøkkel, så du kan slå opp en gjest. Hver gjest er en ordbok med maten og en liste over allergiene, for noen har ingen og noen har flere. Antallet per rett telles i en egen ordbok. Alle allergiene samles i en mengde fordi hver skal nevnes én gang.</p>
      </>}>
        <p>Gjester svarer på hvilken mat de vil ha, og hvilke allergier de har. Du skal kunne slå opp en gjest, telle hvor mange som vil ha hver rett, og lage en liste over alle allergiene uten gjentakelser. Hvordan lagrer du svarene?</p>
      </ProvSelv>
    </div>
  );
}
