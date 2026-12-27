import { useId, useState, type ReactNode } from "react";
import { Button } from "../../../../components/ui/Button/Button";
import { fasit, lesUttrykk, PythonFeil } from "./python";
import { Utregning } from "./utregning";
import { FeilTekst } from "./verdier";

// Oppgave i samme form som på eksamen: hvert uttrykk skal ha ett kryss. Fasiten regnes ut av tolken, så den kan ikke
// komme i utakt med uttrykkene. `svar` sier om det spørres etter verdien eller typen.
// Radene står stille når svarene sjekkes: riktig og galt markeres på hvert svaralternativ, og utregningene vises bare
// når studenten selv åpner dem med «Vis utregninger».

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
  const [visUtregninger, setVisUtregninger] = useState(false);
  const id = useId();
  const riktige = uttrykk.filter((u, i) => kryss[i] === fasit(u.regn ?? u.vis, svar, med)).length;
  const alle = uttrykk.every((_, i) => kryss[i]);

  return (
    <section className="itgk-kryss">
      {intro}
      {uttrykk.map((u, i) => {
        const riktig = fasit(u.regn ?? u.vis, svar, med);
        return (
          <fieldset key={u.vis}>
            <legend><code>{u.vis}</code></legend>
            <div className="itgk-kryss-valg">
              {valg.map(v => {
                const merke = !sjekket ? null : v === riktig ? "riktig" : kryss[i] === v ? "galt" : null;
                return (
                  <label key={v} className={[kryss[i] === v && "is-valgt", merke === "riktig" && "is-riktig", merke === "galt" && "is-galt"].filter(Boolean).join(" ") || undefined}>
                    <input type="radio" name={`${id}-${i}`} value={v} checked={kryss[i] === v} disabled={sjekket} onChange={() => setKryss({ ...kryss, [i]: v })} />
                    <code>{v}</code>
                    {/* Plassen er alltid der, så valgene ikke flytter seg når merket kommer. */}
                    <span className="itgk-kryss-merke" aria-hidden="true">{merke === "riktig" ? "✓" : merke === "galt" ? "✕" : ""}</span>
                    {merke && <span className="itgk-skjult">{merke === "riktig" ? "Riktig" : "Galt"}</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
      <div className="itgk-knapper">
        {sjekket
          ? <Button variant="quiet" onClick={() => { setKryss({}); setSjekket(false); setVisUtregninger(false); }}>Prøv på nytt</Button>
          : <Button variant="primary" disabled={!alle} onClick={() => setSjekket(true)}>Sjekk svarene</Button>}
        {/* Knappen har alltid plass, men vises først når svarene er sjekket. Det er studenten som åpner utregningene. */}
        <Button variant="quiet" size="small" className={`itgk-kryss-vis${sjekket ? " is-synlig" : ""}`} disabled={!sjekket} aria-expanded={visUtregninger} onClick={() => setVisUtregninger(!visUtregninger)}>
          {visUtregninger ? "Skjul utregninger" : "Vis utregninger"}
        </Button>
        <span role="status">{sjekket ? `${riktige} av ${uttrykk.length} riktige` : alle ? "" : `${Object.keys(kryss).length} av ${uttrykk.length} besvart`}</span>
      </div>
      {sjekket && visUtregninger && (
        <div className="itgk-kryss-utregninger">
          {uttrykk.map(u => (
            <div key={u.vis} className="itgk-kryss-forklaring-rad">
              <code>{u.vis}</code>
              <div className="itgk-kryss-svar">
                <Forklaring uttrykk={u.regn ?? u.vis} med={med} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
