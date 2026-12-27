import { useId, useState, type ReactNode } from "react";
import { Kode } from "./kode";
import { kjorProgram } from "./python";

// Aktive oppgaver med tilbakemelding. Leseren velger et svar, og forklaringen til det valget vises med én gang. Svaret
// åpnes ikke som en fasit under. Den som velger galt, får se hvorfor, og kan velge på nytt.

export type Alternativ = { tekst: ReactNode; riktig: boolean; forklaring: ReactNode };

const BOKSTAV = "ABCDEFGH";

type Melding = { nokkel: string; synlig: boolean; innhold: ReactNode };

/**
 * Ett tilbakemeldingsområde under oppgaven. Alle meldingene ligger stablet oppå hverandre i samme rutenett, og bare den
 * synlige vises. Området er alltid like høyt som den høyeste meldingen, så svaralternativer og oppgaver under flytter seg
 * aldri når et svar velges. Skjulte meldinger er fortsatt i layouten, men ikke synlige eller lesbare for hjelpemidler.
 */
function Tilbakemeldingsplass({ meldinger }: { meldinger: Melding[] }) {
  return (
    <div className="itgk-tilbake-plass" role="status" aria-live="polite">
      <div className="itgk-tilbake-stabel">
        {meldinger.map(m => (
          <div key={m.nokkel} className={m.synlig ? "is-synlig" : undefined}>{m.innhold}</div>
        ))}
      </div>
    </div>
  );
}

/** Et spørsmål med flere alternativer. `kode` vises over valgene, én gang. */
export function Flervalg({ sporsmal, kode, valg }: { sporsmal: ReactNode; kode?: ReactNode; valg: Alternativ[] }) {
  const [valgt, setValgt] = useState<number | undefined>(undefined);
  const id = useId();
  const meldinger: Melding[] = [
    { nokkel: "tom", synlig: valgt === undefined, innhold: <p className="itgk-tilbake-tom">Velg et svar for å se om det stemmer.</p> },
    ...valg.map((alt, i) => ({
      nokkel: String(i),
      synlig: valgt === i,
      innhold: (
        <p className={`itgk-tilbake ${alt.riktig ? "is-riktig" : "is-galt"}`}>
          <span className="itgk-tilbake-ikon" aria-hidden="true">{alt.riktig ? "✓" : "✕"}</span>
          <span><strong>{alt.riktig ? "Riktig." : "Ikke riktig."}</strong> {alt.forklaring}</span>
        </p>
      ),
    })),
  ];
  return (
    <section className="itgk-aktiv">
      <fieldset>
        <legend className="itgk-sporsmal">{sporsmal}</legend>
        {kode}
        <ul className="itgk-alternativer">
          {valg.map((alt, i) => {
            const erValgt = valgt === i;
            return (
              <li key={i} className={["itgk-alt", erValgt && (alt.riktig ? "is-riktig" : "is-galt")].filter(Boolean).join(" ")}>
                <label>
                  <input type="radio" name={id} checked={erValgt} onChange={() => setValgt(i)} />
                  <span className="itgk-bokstav" aria-hidden="true">{BOKSTAV[i]}</span>
                  <span className="itgk-alt-tekst">{alt.tekst}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <Tilbakemeldingsplass meldinger={meldinger} />
    </section>
  );
}

/**
 * Spørsmål om hva som skrives ut. Riktig svar er den utskriften tolken lager for `kode`, så svaret kan ikke komme i utakt
 * med programmet. Hvert alternativ har én linje per utskrevet linje.
 */
export function Forutsi({ kode, valg, sporsmal }: {
  kode: string;
  valg: { linjer: string[]; forklaring: ReactNode }[];
  sporsmal: ReactNode;
}) {
  const riktig = JSON.stringify(kjorProgram(kode).utskrift);
  return (
    <Flervalg
      sporsmal={sporsmal}
      kode={<Kode kode={kode} />}
      valg={valg.map(v => ({
        tekst: <pre className="itgk-valg-utskrift">{v.linjer.length ? v.linjer.join("\n") : " "}</pre>,
        riktig: JSON.stringify(v.linjer) === riktig,
        forklaring: v.forklaring,
      }))}
    />
  );
}

export type Klassifisert = { kode: string; riktig: string; forklaring: ReactNode };

/**
 * Hver verdi skal plasseres i riktig type. Riktig og galt markeres med en gang på knappen. Forklaringen vises i ett felles
 * område under alle radene, for den raden som sist ble besvart, så ingen rader flytter seg.
 */
export function Klassifisering({ sporsmal, rader, typer }: { sporsmal: ReactNode; rader: Klassifisert[]; typer: string[] }) {
  const [valgt, setValgt] = useState<Record<number, string>>({});
  const [sisteRad, setSisteRad] = useState<number | undefined>(undefined);
  const meldinger: Melding[] = [
    { nokkel: "tom", synlig: sisteRad === undefined, innhold: <p className="itgk-tilbake-tom">Velg en type for en verdi for å se om det stemmer.</p> },
    ...rader.flatMap((rad, i) => {
      const svar = valgt[i];
      const aktiv = sisteRad === i && svar !== undefined;
      const riktig = svar === rad.riktig;
      return [
        {
          nokkel: `${i}-riktig`,
          synlig: aktiv && riktig,
          innhold: (
            <p className="itgk-tilbake is-riktig">
              <span className="itgk-tilbake-ikon" aria-hidden="true">✓</span>
              <span><strong>Riktig.</strong> <code>{rad.kode}</code> {rad.forklaring}</span>
            </p>
          ),
        },
        {
          nokkel: `${i}-galt`,
          synlig: aktiv && !riktig,
          innhold: (
            <p className="itgk-tilbake is-galt">
              <span className="itgk-tilbake-ikon" aria-hidden="true">✕</span>
              <span><strong>Ikke riktig, det er {rad.riktig}.</strong> <code>{rad.kode}</code> {rad.forklaring}</span>
            </p>
          ),
        },
      ];
    }),
  ];
  return (
    <section className="itgk-aktiv">
      <p className="itgk-sporsmal">{sporsmal}</p>
      <ul className="itgk-klassifisering">
        {rader.map((rad, i) => {
          const svar = valgt[i];
          const riktig = svar === rad.riktig;
          return (
            <li key={i} className="itgk-klass-rad">
              <div className="itgk-klass-hode">
                <code className="itgk-klass-kode">{rad.kode}</code>
                <div className="itgk-typevalg" role="group" aria-label={`Type for ${rad.kode}`}>
                  {typer.map(t => (
                    <button key={t} type="button" aria-pressed={svar === t} className={svar === t ? (riktig ? "is-riktig" : "is-galt") : undefined}
                      onClick={() => { setValgt({ ...valgt, [i]: t }); setSisteRad(i); }}>{t}</button>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <Tilbakemeldingsplass meldinger={meldinger} />
    </section>
  );
}
