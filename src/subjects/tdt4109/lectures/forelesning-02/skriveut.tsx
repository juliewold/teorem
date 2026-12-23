import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 2.1: hva print gjør med verdiene den får.
export function TemaSkriveUt() {
  return (
    <div className="itgk-tema">
      <p>Du kan allerede skrive ut én verdi. Ofte vil du blande fast tekst med verdier fra variabler. Da gir du <code>print</code> flere verdier med komma mellom:</p>
      <KodeMedUtskrift kode={PROGRAM.flereVerdier} />
      <p>Verdiene inne i parentesen kalles <b>argumenter</b>. Her får <code>print</code> fem argumenter: tre faste tekster og to variabler. Den skriver dem etter hverandre med ett mellomrom mellom. Derfor trenger du ikke å skrive mellomrommet selv.</p>
      <p><code>by</code> og <code>grader</code> står uten anførselstegn. Da slår Python opp verdien. Med anførselstegn hadde du fått ordet «grader» i stedet for 14.</p>

      <h3>Komma eller pluss?</h3>
      <KodeMedUtskrift kode={PROGRAM.kommaPluss} />
      <p>Med komma får <code>print</code> to verdier og ordner resten: mellomrommet, og at tallet vises som tekst. Med <code>+</code> må Python lage <b>én</b> verdi før <code>print</code> får noe. Da kommer det ikke noe mellomrom, og tekst pluss tall gir TypeError.</p>
      <Husk>Komma skiller argumenter. Pluss regner ut en ny verdi.</Husk>

      <h3>Linjeskift</h3>
      <p>Hver <code>print</code> avslutter linjen sin, så neste utskrift begynner på en ny. <code>print()</code> uten argumenter gir en tom linje:</p>
      <KodeMedUtskrift kode={PROGRAM.tomLinje} />
      <p>Inne i en tekst skriver du linjeskift som <code>\n</code>. De to tegnene i koden blir til ett linjeskift i teksten:</p>
      <KodeMedUtskrift kode={PROGRAM.linjeskift} />

      <h3>Endre det som står mellom og bak</h3>
      <p>Mellomrommet og linjeskiftet er bare standardvalg. Med <code>sep</code> bestemmer du hva som skal stå mellom verdiene:</p>
      <KodeMedUtskrift kode={PROGRAM.sep} />
      <p>Med <code>end</code> bestemmer du hva som skal stå til slutt, i stedet for linjeskiftet:</p>
      <KodeMedUtskrift kode={PROGRAM.end} />
      <p>Den andre utskriften fortsetter på samme linje, fordi den første ikke avsluttet den.</p>
      <Tabell
        kolonner={["Navn", "Bestemmer", "Uten at du sier noe"]}
        rader={[
          [<code>sep</code>, "Det som står mellom verdiene", "Et mellomrom"],
          [<code>end</code>, "Det som står etter den siste", "Et linjeskift"],
        ]}
      />
      <VanligFeil>Komma inne i anførselstegnene er bare et tegn i teksten. <code>print("Alder, alder")</code> har ett argument og slår ikke opp noen variabel.</VanligFeil>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov1} />
        <p>På linje 2 er bare den midterste <code>a</code> en variabel. De to andre er tekst, og <code>"a + 1"</code> regnes ikke ut. Linje 3 bytter mellomrommet med <code>/</code> og linjeskiftet med <code>!</code>, så «Slutt» havner på samme linje.</p>
      </>}>
        <p>Hva skrives ut? Pass på mellomrom og linjeskift.</p>
        <Kode kode={PROGRAM.prov1} />
      </ProvSelv>
      <LectureFold title="Tekst over flere linjer" tag="Kan slå opp" ownTag>
        <p>Med tre anførselstegn, <code>"""</code>, kan en tekst gå over flere linjer i koden. Linjeskiftene du skriver, blir med i teksten.</p>
      </LectureFold>
    </div>
  );
}
