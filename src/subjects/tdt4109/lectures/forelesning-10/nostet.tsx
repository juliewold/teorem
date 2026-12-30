import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Ordbokfigur } from "../shared/ordboker";
import { PROGRAM } from "./eksempler";

const VAER = "{'Oslo': {'temp': 4, 'vind': 2}, 'Bodø': {'temp': -1, 'vind': 9}}";
const KURS = "{'kurs': [{'kode': 'ABC1', 'studenter': ['Ada', 'Bo']}]}";

// Tema 10.5: ordbøker inni ordbøker og lister.
export function TemaNostet() {
  return (
    <div className="itgk-tema">
      <p>Verdien i en ordbok kan selv være en ordbok. Her gir hver by en ny ordbok med målinger:</p>
      <KodeMedUtskrift kode={PROGRAM.nostet} />
      <Ordbokfigur uttrykk={VAER} sti={["'Bodø'", "'vind'"]} nokler="By" verdier="Målinger" />
      <p>Les oppslaget fra venstre. <code>vaer["Bodø"]</code> gir den indre ordboken. <code>["vind"]</code> slår så opp i den. Ett par klammer går ett nivå inn.</p>
      <p>Du endrer på samme måte. En ny by trenger en hel ordbok som verdi:</p>
      <KodeMedUtskrift kode={PROGRAM.nostetEndre} />
      <p>Det ytterste nivået må finnes før du kan sette inn noe på det neste:</p>
      <KodeMedUtskrift kode={PROGRAM.nostetFeil} />

      <h3>Gå gjennom alle byene</h3>
      <p>I løkken er <code>maaling</code> den indre ordboken. Da er det bare ett nivå igjen:</p>
      <KodeMedUtskrift kode={PROGRAM.nostetLokke} />

      <h3>En liste med ordbøker</h3>
      <p>Har du mange ting av samme slag, er en liste med ordbøker vanlig. Her er hver bok en ordbok med de samme nøklene:</p>
      <KodeMedUtskrift kode={PROGRAM.listeAv} />
      <Ordbokfigur uttrykk="[{'tittel': 'Fjord', 'år': 2019}, {'tittel': 'Tinde', 'år': 2024}]" sti={["1", "'tittel'"]} nokler="Plass" verdier="Bok" />
      <p>Først velger du plassen i listen med et tall, så nøkkelen i ordboken med en tekst.</p>

      <h3>Finn frem i ukjente data</h3>
      <p>Blir det mange nivåer, går du ett steg om gangen og gir hvert mellomsvar et navn:</p>
      <KodeMedUtskrift kode={PROGRAM.steg} />
      <Ordbokfigur uttrykk={KURS} sti={["'kurs'", "0", "'studenter'"]} />
      <Tabell
        kolonner={["Uttrykk", "Type", "Neste klammer trenger"]}
        rader={[[<code>data</code>, "dict", "en nøkkel"], [<code>data["kurs"]</code>, "list", "et plassnummer"], [<code>data["kurs"][0]</code>, "dict", "en nøkkel"], [<code>data["kurs"][0]["studenter"]</code>, "list", "et plassnummer"], [<code>data["kurs"][0]["studenter"][1]</code>, "str", "–"]]}
      />
      <VanligFeil>Å bruke en nøkkel på en liste: <code>data["kurs"]["kode"]</code> gir TypeError. Spør alltid: Er dette en liste eller en ordbok?</VanligFeil>
      <Husk>Krøllparentes i dataene: slå opp med nøkkel. Klammer i dataene: slå opp med tall.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov5} />}>
        <p>Tegn ordboken med nivåer. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
    </div>
  );
}
