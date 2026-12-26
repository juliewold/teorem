import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Forutsi } from "../shared/aktiv";
import { Husk, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 2.1: hva print gjør med verdiene den får.
export function TemaSkriveUt() {
  return (
    <div className="itgk-tema">
      <p>Ofte vil du blande fast tekst med verdier fra variabler. Da gir du <code>print</code> flere argumenter, med komma mellom dem:</p>
      <KodeMedUtskrift kode={PROGRAM.flereVerdier} />
      <p>Verdiene i parentesen er <b>argumentene</b>. Her får <code>print</code> fem argumenter. Den skriver dem etter hverandre med ett mellomrom mellom.</p>
      <p><code>by</code> og <code>grader</code> står uten anførselstegn, så Python henter verdien til variabelen. Med anførselstegn hadde det stått ordet «grader» i stedet for 14.</p>

      <h3>Komma eller pluss?</h3>
      <KodeMedUtskrift kode={PROGRAM.kommaPluss} />
      <p>Med komma får <code>print</code> to argumenter, og den gjør tallet til tekst og setter inn mellomrommet. Med <code>+</code> lager Python først <b>én</b> verdi, og da finnes det ikke noe mellomrom. Tekst pluss tall gir TypeError.</p>
      <Husk>Komma skiller argumentene. Pluss regner ut en ny verdi.</Husk>

      <h3>Linjeskift</h3>
      <p>Hver <code>print</code> avslutter linjen sin, så neste utskrift starter på en ny linje. <code>print()</code> uten argumenter gir en tom linje:</p>
      <KodeMedUtskrift kode={PROGRAM.tomLinje} />
      <p>Inne i en tekst skriver du et linjeskift som <code>\n</code>. De to tegnene i koden blir ett linjeskift i teksten:</p>
      <KodeMedUtskrift kode={PROGRAM.linjeskift} />

      <h3>Endre mellomrom og linjeskift</h3>
      <p>Mellomrommet og linjeskiftet er standardvalg. Med <code>sep</code> bestemmer du hva som skal stå mellom verdiene, og med <code>end</code> hva som skal stå til slutt:</p>
      <KodeMedUtskrift kode={PROGRAM.sep} />
      <KodeMedUtskrift kode={PROGRAM.end} />
      <p>Den andre utskriften fortsetter på samme linje, fordi den første ikke avsluttet med linjeskift.</p>
      <Tabell
        kolonner={["Navn", "Bestemmer", "Standard"]}
        rader={[
          [<code>sep</code>, "Det som står mellom verdiene", "Ett mellomrom"],
          [<code>end</code>, "Det som står til slutt", "Et linjeskift"],
        ]}
      />
      <VanligFeil>Komma inne i anførselstegnene er bare et tegn i teksten. <code>print("Alder, alder")</code> har ett argument og slår ikke opp noen variabel.</VanligFeil>

      <h3>Prøv selv</h3>
      <Forutsi
        sporsmal="1. Hva skrives ut? Pass på mellomrom og linjeskift."
        kode={PROGRAM.prov1}
        valg={[
          { linjer: ["a 5 a + 1", "5/6!Slutt"], forklaring: <>Linje 2 er tekst, så <code>"a + 1"</code> skrives ut som den står. Linje 3 bruker <code>sep="/"</code> og <code>end="!"</code>. Derfor står «Slutt» på samme linje som 5/6.</> },
          { linjer: ["a 5 a + 1", "5 6 Slutt"], forklaring: <>Linje 3 har <code>sep="/"</code>, så tallene skilles med skråstrek og ikke mellomrom. Verdien 5/6 er ikke bare 5 og 6 side om side.</> },
          { linjer: ["a 5 a + 1", "5/6!", "Slutt"], forklaring: <><code>end="!"</code> erstatter linjeskiftet, så «Slutt» kommer på samme linje som 5/6!.</> },
          { linjer: ["a 5 a + 1", "5 / 6 ! Slutt"], forklaring: <>Det står ingen mellomrom rundt skråstreken og utropstegnet. <code>sep</code> og <code>end</code> legger bare inn det du skriver, så det blir <code>5/6!</code>.</> },
        ]}
      />

      <LectureFold title="Tekst over flere linjer" tag="Kan slå opp" ownTag>
        <p>Med tre anførselstegn, <code>"""</code>, kan teksten gå over flere linjer. Linjeskiftene du skriver, blir med i teksten:</p>
        <KodeMedUtskrift kode={PROGRAM.flerlinjet} />
      </LectureFold>
    </div>
  );
}
