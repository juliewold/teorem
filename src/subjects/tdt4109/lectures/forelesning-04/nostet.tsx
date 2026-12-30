import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { KodeMedUtskrift } from "../shared/kode";
import { Utregning } from "../shared/utregning";
import { Betingelser, Veier } from "../shared/valg";
import { PROGRAM, VEIER } from "./eksempler";

// Tema 4.3: if inni if. Valg i funksjoner kommer i forelesning 6.
export function TemaNostet() {
  return (
    <div className="itgk-tema">
      <p>En blokk kan inneholde en ny <code>if</code>. Det indre spørsmålet blir bare stilt hvis det ytre er sant:</p>
      <Veier kode={VEIER.nostet.kode} starter={VEIER.nostet.starter.slice(1)} />
      <p>Innrykket viser hvor du er. Den innerste blokken har åtte mellomrom, for den ligger inne i to blokker. <code>else</code> på linje 4 hører til <code>if</code>-en med samme innrykk, altså <code>timer &gt; 2</code>.</p>
      <p>Tabellen viser alle de tre utfallene. Uten medlemskap blir antall timer aldri sjekket:</p>
      <Betingelser {...VEIER.nostet} />

      <h3>Nøstet <code>if</code> eller <code>and</code>?</h3>
      <p>Når den indre <code>if</code>-en er alt som står i den ytre, kan du like godt bruke <code>and</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.nostetEllerAnd} />
      <p>De to delene gjør det samme. Velg <code>and</code> når det bare er ett utfall. Velg nøsting når det skal skje ulike ting avhengig av hvilket krav som ikke er oppfylt.</p>

      <LectureFold title="Velg verdi på én linje" tag="Kan slå opp" ownTag>
        <p><code>a if betingelse else b</code> gir <code>a</code> når betingelsen er sann, og <code>b</code> ellers:</p>
        <Utregning uttrykk="'partall' if tall % 2 == 0 else 'oddetall'" med="tall = 7" />
        <p>Den er kort, men vanlig <code>if</code> og <code>else</code> gjør samme nytte.</p>
      </LectureFold>
    </div>
  );
}
