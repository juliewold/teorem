import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Mutering og tilordning side om side. Samme kall, to ulike resultater. Hvert eksempel viser hele programmet og utskriften.
function MutasjonOgTilordning() {
  return (
    <div className="itgk-sammenligning">
      <figure className="itgk-sam">
        <figcaption>Mutering: <code>append</code> endrer listen</figcaption>
        <KodeMedUtskrift kode={PROGRAM.endrer} />
        <svg viewBox="0 0 300 130" role="img" aria-label="handel og kurv viser til samme liste, som nå har to verdier">
          <text x="150" y="12" className="is-etikett">Listen</text>
          <rect x="150" y="18" width="140" height="58" rx="8" />
          <rect x="222" y="36" width="64" height="26" rx="5" className="is-ny" />
          <text x="160" y="54">'melk'</text>
          <text x="230" y="54">'egg'</text>
          <text x="150" y="98" className="is-etikett">samme liste</text>
          <text x="8" y="43" className="is-navn">handel</text>
          <text x="8" y="112" className="is-navn">kurv</text>
          <path d="M66 39 C100 39, 116 40, 146 44" markerEnd="url(#itgk-sam-pil-a)" />
          <path d="M50 108 C92 108, 116 84, 146 62" markerEnd="url(#itgk-sam-pil-a)" />
          <defs>
            <marker id="itgk-sam-pil-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" /></marker>
          </defs>
        </svg>
        <p>Inne i funksjonen peker både <code>handel</code> og <code>kurv</code> til samme liste. Endringen synes på begge navnene.</p>
      </figure>
      <figure className="itgk-sam">
        <figcaption>Tilordning: <code>kurv = []</code> flytter navnet</figcaption>
        <KodeMedUtskrift kode={PROGRAM.bytterNavn} />
        <svg viewBox="0 0 300 130" role="img" aria-label="handel viser fortsatt til den gamle listen, kurv viser til en ny, tom liste">
          <text x="150" y="12" className="is-etikett">Listen</text>
          <rect x="150" y="18" width="140" height="58" rx="8" />
          <text x="160" y="54">'melk'</text>
          <text x="230" y="54">'egg'</text>
          <text x="150" y="98" className="is-etikett">ny, tom liste</text>
          <rect x="150" y="104" width="140" height="22" rx="8" className="is-ny" />
          <text x="160" y="119">[]</text>
          <text x="8" y="43" className="is-navn">handel</text>
          <text x="8" y="112" className="is-navn">kurv</text>
          <path d="M66 39 C100 39, 116 40, 146 44" markerEnd="url(#itgk-sam-pil-b)" />
          <path d="M50 108 C92 108, 116 112, 146 115" markerEnd="url(#itgk-sam-pil-b)" />
          <defs>
            <marker id="itgk-sam-pil-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" /></marker>
          </defs>
        </svg>
        <p>Inne i funksjonen peker <code>kurv</code> til en ny, tom liste. <code>handel</code> peker fortsatt til den gamle, som ikke er endret.</p>
      </figure>
    </div>
  );
}

// Tema 6.7: lister som argumenter til funksjoner.
export function TemaArgumenter() {
  return (
    <div className="itgk-tema">
      <p>I forelesning 5 så du at en funksjon ikke kan endre et tall i hovedprogrammet. Med en liste er det annerledes. Her er to funksjoner med samme kall og ulik virkning. Funksjonen trenger verken <code>return</code> eller <code>global</code>, for navnene viser til den samme listen.</p>
      <MutasjonOgTilordning />

      <h3>Slik tømmer du listen</h3>
      <p>Når <code>kurv = []</code> bare flytter navnet, er <code>handel</code> uendret. For å tømme listen må du endre selve listen:</p>
      <KodeMedUtskrift kode={PROGRAM.tommer} />
      <Husk>Spør deg selv: Står parameteren alene til venstre for <code>=</code>? Da merkes det ikke utenfor. Endres listen med en metode eller en plass? Da merkes det.</Husk>

      <h3>Endre listen, eller returner en ny?</h3>
      <p>De to funksjonene returnerer det samme, men se på <code>a</code>:</p>
      <div className="itgk-sammenligning">
        <KodeMedUtskrift kode={PROGRAM.returnererNy} />
        <KodeMedUtskrift kode={PROGRAM.returnererSamme} />
      </div>
      <p>Den andre endrer listen til den som kalte. Sier ikke oppgaven at listen skal endres, er det tryggest å lage en ny.</p>
      <Tabell
        kolonner={["", "Endrer listen", "Returnerer en ny"]}
        rader={[
          ["Oppgaven sier", "«endre», «oppdater», «fjern fra listen»", "«returner en liste med …»"],
          ["Funksjonen bruker", <><code>tall[i] = …</code>, <code>append</code>, <code>pop</code></>, <><code>ny = []</code> og <code>ny.append(…)</code></>],
          ["Kallet ser slik ut", <code>dobbelt(a)</code>, <code>b = dobbelt(a)</code>],
        ]}
      />
      <VanligFeil><code>a = legg_til(a, "egg")</code> gjør at <code>a</code> blir <code>None</code>, fordi funksjonen ikke har <code>return</code>. Listen er endret, men ingen navn viser til den lenger.</VanligFeil>

      <ProvSelv svar={<>
        <p>Svaret er <code>[0, 9] [2] [0, 9]</code>. Linje 2 legger 9 bakerst i listen <code>a</code>. Linje 3 og 4 endrer den samme listen, så <code>a</code> blir <code>[0, 9]</code>. <code>b</code> er ikke rørt, og <code>c</code> er samme liste som <code>a</code>.</p>
        <LectureFold title="Se sporingen linje for linje">
          <Sporing kode={PROGRAM.prov7} />
        </LectureFold>
      </>}>
        <p>Hvilke tre lister skrives ut?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
    </div>
  );
}
