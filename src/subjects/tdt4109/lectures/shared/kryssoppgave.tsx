import { useId, useState, type ReactNode } from "react";
import { fasit, lesUttrykk, PythonFeil } from "./python";
import { Utregning } from "./utregning";
import { FeilTekst } from "./verdier";

// Oppgave i samme form som på eksamen: hvert uttrykk skal ha ett kryss. Fasiten regnes ut av tolken, så den kan ikke
// komme i utakt med uttrykkene. `svar` sier om det spørres etter verdien eller typen.

/** Utregningen når uttrykket er lov Python, ellers forklaringen på syntaksfeilen. */
function Forklaring({ uttrykk, med }: { uttrykk: string; med?: string }) {
  try {
    lesUttrykk(uttrykk, true);
  } catch (e) {
    if (e instanceof PythonFeil) return <p><FeilTekst feil={e.feil} /> {e.feil.forklaring}</p>;
    throw e;
  }
  return <Utregning uttrykk={uttrykk} med={med} />;
}

export function Kryssoppgave({ intro, svar, uttrykk, med, valg }: { intro?: ReactNode; svar: "verdi" | "type"; uttrykk: { vis: string; regn?: string }[]; med?: string; valg: string[] }) {
  const [kryss, setKryss] = useState<Record<number, string>>({});
  const [sjekket, setSjekket] = useState(false);
  const id = useId();
  const riktige = uttrykk.filter((u, i) => kryss[i] === fasit(u.regn ?? u.vis, svar, med)).length;
  const alle = uttrykk.every((_, i) => kryss[i]);

  return (
    <section className="itgk-kryss">
      {intro}
      {uttrykk.map((u, i) => {
        const riktig = fasit(u.regn ?? u.vis, svar, med);
        const ok = kryss[i] === riktig;
        return (
          <fieldset key={u.vis}>
            <legend><code>{u.vis}</code></legend>
            <div className="itgk-kryss-valg">
              {valg.map(v => (
                <label key={v} className={[kryss[i] === v && "is-valgt", sjekket && v === riktig && "is-riktig", sjekket && kryss[i] === v && !ok && "is-galt"].filter(Boolean).join(" ") || undefined}>
                  <input type="radio" name={`${id}-${i}`} value={v} checked={kryss[i] === v} disabled={sjekket} onChange={() => setKryss({ ...kryss, [i]: v })} />
                  <code>{v}</code>{sjekket && v === riktig && <span aria-label="riktig">✓</span>}{sjekket && kryss[i] === v && !ok && <span aria-label="galt">✗</span>}
                </label>
              ))}
            </div>
            {sjekket && (
              <div className="itgk-kryss-svar">
                <Forklaring uttrykk={u.regn ?? u.vis} med={med} />
              </div>
            )}
          </fieldset>
        );
      })}
      <div className="itgk-knapper">
        {sjekket
          ? <button type="button" onClick={() => { setKryss({}); setSjekket(false); }}>Prøv på nytt</button>
          : <button type="button" className="primary" disabled={!alle} onClick={() => setSjekket(true)}>Sjekk svarene</button>}
        <span role="status">{sjekket ? `${riktige} av ${uttrykk.length} riktige` : alle ? "" : `${Object.keys(kryss).length} av ${uttrykk.length} besvart`}</span>
      </div>
    </section>
  );
}
