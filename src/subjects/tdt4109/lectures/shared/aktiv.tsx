import { useId, useState, type ReactNode } from "react";
import { Kode } from "./kode";
import { kjorProgram } from "./python";

// Aktive oppgaver med tilbakemelding. Leseren velger et svar, og forklaringen til det valget vises med én gang. Svaret
// åpnes ikke som en fasit under. Den som velger galt, får se hvorfor, og kan velge på nytt.

export type Alternativ = { tekst: ReactNode; riktig: boolean; forklaring: ReactNode };

const BOKSTAV = "ABCDEFGH";

/** Et spørsmål med flere alternativer. `kode` vises over valgene, én gang. */
export function Flervalg({ sporsmal, kode, valg }: { sporsmal: ReactNode; kode?: ReactNode; valg: Alternativ[] }) {
  const [valgt, setValgt] = useState<number | undefined>(undefined);
  const id = useId();
  const svar = valgt === undefined ? undefined : valg[valgt];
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
      {/* Tilbakemeldingen har sin egen plass under alle alternativene. Alternativene flytter seg aldri når den vises. */}
      <div className="itgk-tilbake-plass" role="status" aria-live="polite">
        {svar ? (
          <p className={`itgk-tilbake ${svar.riktig ? "is-riktig" : "is-galt"}`}>
            <span className="itgk-tilbake-ikon" aria-hidden="true">{svar.riktig ? "✓" : "✕"}</span>
            <span><strong>{svar.riktig ? "Riktig." : "Ikke riktig."}</strong> {svar.forklaring}</span>
          </p>
        ) : (
          <p className="itgk-tilbake-tom">Velg et svar for å se om det stemmer.</p>
        )}
      </div>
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
 * Hver verdi skal plasseres i riktig type. Hver rad gir sin egen tilbakemelding, så leseren ser hva som var riktig for
 * akkurat den verdien, og kan velge på nytt.
 */
export function Klassifisering({ sporsmal, rader, typer }: { sporsmal: ReactNode; rader: Klassifisert[]; typer: string[] }) {
  const [valgt, setValgt] = useState<Record<number, string>>({});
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
                      onClick={() => setValgt({ ...valgt, [i]: t })}>{t}</button>
                  ))}
                </div>
              </div>
              {svar && (
                <p className={`itgk-tilbake ${riktig ? "is-riktig" : "is-galt"}`} role="status">
                  <span className="itgk-tilbake-ikon" aria-hidden="true">{riktig ? "✓" : "✕"}</span>
                  <span><strong>{riktig ? "Riktig." : `Ikke riktig, det er ${rad.riktig}.`}</strong> {rad.forklaring}</span>
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
