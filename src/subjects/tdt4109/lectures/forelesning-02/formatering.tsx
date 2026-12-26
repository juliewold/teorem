import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Deler, Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";
import { KVITTERINGSLINJE } from "./oppgaver";

const rad = (uttrykk: string, forklaring: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, forklaring];

// Tema 2.4: antall desimaler, prosent og bredde.
export function TemaFormatering() {
  return (
    <div className="itgk-tema">
      <p>Divisjon gir ofte lange desimaltall. I en f-streng kan du bestemme hvordan tallet skal se ut:</p>
      <KodeMedUtskrift kode={PROGRAM.utenAvrunding} />
      <p>Forskjellen er <code>:.2f</code>. Kolonet betyr «vis verdien slik», og resten er oppskriften:</p>
      <Deler deler={[{ kode: "sum_kr / 3", navn: "verdien" }, { kode: ":", navn: "vis den slik" }, { kode: ".2", navn: "to desimaler" }, { kode: "f", navn: "som desimaltall" }]} />
      <p>Tallet før <code>f</code> er antall desimaler. Python runder av til så mange desimaler:</p>
      <Tabell
        kolonner={["Uttrykk", "Tekst", "Forklaring"]}
        rader={[
          rad("f'{3.14159:.2f}'", "To desimaler"),
          rad("f'{3.14159:.4f}'", "Fire desimaler. Den siste er rundet opp"),
          rad("f'{3.14159:.0f}'", "Ingen desimaler og ikke noe punktum"),
          rad("f'{5:.2f}'", "Et heltall får også desimaler"),
        ]}
      />

      <h3>Verdien endres ikke</h3>
      <KodeMedUtskrift kode={PROGRAM.uendret} />
      <p>Formateringen lager en ny tekst til utskriften. Variabelen <code>x</code> har fortsatt alle desimalene, så du kan regne videre uten å miste nøyaktighet.</p>

      <h3><code>round</code> eller <code>.2f</code>?</h3>
      <KodeMedUtskrift kode={PROGRAM.roundEllerF} />
      <Tabell
        kolonner={["", <code>round(pris, 2)</code>, <code>{'f"{pris:.2f}"'}</code>]}
        rader={[
          ["Gir deg", "et tall", "en tekst"],
          ["Nuller til slutt", "vises ikke", "vises alltid"],
          ["Bruk den når", "du skal regne videre", "noen skal lese svaret"],
        ]}
      />
      <Husk>Regn med hele tallet, og rund av først når du skriver ut.</Husk>

      <h3>En kvittering</h3>
      <p>Her er alt satt sammen. Tegnet <code>%</code> ganger med 100 og setter på prosenttegnet, så 0.15 blir 15 %:</p>
      <KodeMedUtskrift kode={PROGRAM.kvittering} />

      <h3>Kolonner som står rett</h3>
      <p>Tallet i formatkoden etter kolonet er en <b>bredde</b>: hvor mange plasser verdien skal ha. <code>&lt;</code> skyver verdien til venstre, og <code>&gt;</code> skyver den til høyre. Python fyller resten med mellomrom.</p>
      <KodeMedUtskrift kode={PROGRAM.kolonner} />
      <p>Strekene viser hvor plassen begynner og slutter. Du må kunne lese slik kode når du ser den. Kodene for bredde og justering kan du slå opp.</p>
      <VanligFeil><code>.2f</code> virker bare på tall. Er verdien tekst, for eksempel rett fra <code>input()</code>, får du ValueError.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov4} />
        <p>9.876 rundes opp til 9.9 med én desimal og til 10 uten desimaler. <code>tid</code> er uendret på siste linje.</p>
      </>}>
        <p>Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
      <h3>Skriv selv</h3>
      <p>Her skal du bruke f-strenger med to desimaler og et regnestykke inni krøllparentesene.</p>
      <KodeOppgave oppgave={KVITTERINGSLINJE} />

      <LectureFold title="Flere formatkoder" tag="Kan slå opp" ownTag>
        <Tabell
          kolonner={["Uttrykk", "Tekst", "Forklaring"]}
          rader={[
            rad("f'{1234567:,}'", "Komma mellom hvert tredje siffer"),
            rad("f'{1234567:_}'", "Understrek mellom hvert tredje siffer"),
            rad("f'{0.0375:.1%}'", "Prosent med én desimal"),
            rad("f'{1234567:.2e}'", "Vitenskapelig notasjon"),
            rad("f'{7:03}'", "Tre plasser, fylt med nuller"),
            rad("f'{\"hei\":^9}'", "Midtstilt på ni plasser"),
            rad("f'{\"hei\":*^9}'", "Midtstilt og fylt med stjerner"),
            rad("f'{9.5:8.2f}'", "Åtte plasser og to desimaler. Tall står til høyre"),
          ]}
        />
      </LectureFold>
    </div>
  );
}
