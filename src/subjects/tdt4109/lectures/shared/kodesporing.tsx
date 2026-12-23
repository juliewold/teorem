import { useState, type ReactNode } from "react";
import { Kode, KodeMedUtskrift, Utskrift } from "./kode";
import { kjorProgram, repr, type MinneRad as Rad, type ProgramSteg } from "./python";
import { MinneRad, VerdiTekst } from "./verdier";

// Viser hva som skjer når et program kjører. `Sporing` er en ferdig figur som kan leses, og er standardvalget.
// `Kodesporing` lar leseren gå linje for linje, og brukes bare når leseren skal kontrollere sitt eget svar.

/** Utregningen på linjen, for eksempel «pris * antall → 50 * 3 → 150». Tom når linjen bare har ferdige verdier. */
function regnet(steg: ProgramSteg): string {
  return steg.utregninger.filter(u => u.steg.length > 0)
    .map(u => [...u.steg.map(s => s.bits.map(bit => bit.tekst).join("")), u.svar ? repr(u.svar) : ""].filter(Boolean).join(" → "))
    .join(", ");
}

function forklar(steg: ProgramSteg): ReactNode {
  const regning = regnet(steg);
  const utregning = regning && <><code>{regning}</code><br /></>;
  if (steg.feil) return <>{steg.feil.navn}: {steg.feil.forklaring}</>;
  if (steg.slag === "print") return <>{utregning}Skriver ut <code>{steg.utskrift[steg.utskrift.length - 1]}</code></>;
  if (steg.slag === "uttrykk") return <>{utregning}Verdien blir ikke lagret eller vist.</>;
  const rad = steg.minne.find(r => r.endret) as Rad;
  return <>{utregning}<code>{rad.navn}</code> får verdien <code>{repr(rad.verdi)}</code></>;
}

/** Koden med utskrift, og en sporingstabell under. Verdier som er nye på linjen, er uthevet. */
export function Sporing({ kode }: { kode: string }) {
  const { steg } = kjorProgram(kode);
  const navn = [...new Set(steg.flatMap(s => s.minne.map(rad => rad.navn)))];
  return (
    <div className="itgk-sporing">
      <KodeMedUtskrift kode={kode} />
      <div className="itgk-tabell">
        <table>
          <thead><tr><th scope="col">Linje</th><th scope="col">Hva som skjer</th>{navn.map(n => <th key={n} scope="col"><code>{n}</code></th>)}</tr></thead>
          <tbody>
            {steg.map((s, i) => (
              <tr key={i}>
                <td>{s.linje}</td>
                <td>{forklar(s)}</td>
                {navn.map(n => {
                  const rad = s.minne.find(r => r.navn === n);
                  return <td key={n} className={rad?.endret ? "is-ny" : "is-uendret"}>{rad && <VerdiTekst verdi={rad.verdi} utenType />}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Forrige, Neste og Nullstill styrer koden, minnet og utskriften samlet. */
export function Kodesporing({ kode }: { kode: string }) {
  const [nr, setNr] = useState(0);
  const { steg, utskrift } = kjorProgram(kode);
  const na: ProgramSteg | undefined = steg[nr - 1];
  const variabler = Math.max(1, ...steg.map(s => s.minne.length));
  return (
    <section className="itgk-kjor" aria-label="Kjør koden linje for linje">
      <Kode kode={kode} aktiv={na?.linje} ferdig={na?.linje ?? 0} feilLinje={na?.feil ? na.linje : undefined}
        utskrift={<Utskrift linjer={na?.utskrift ?? []} feil={na?.feil} reserver={utskrift.length + (steg.some(s => s.feil) ? 1 : 0)} />} />
      <div className="itgk-knapper">
        <button type="button" disabled={nr === 0} onClick={() => setNr(nr - 1)}>Forrige</button>
        <button type="button" className="primary" disabled={nr === steg.length} onClick={() => setNr(nr + 1)}>Neste</button>
        <button type="button" disabled={nr === 0} onClick={() => setNr(0)}>Nullstill</button>
        <span aria-live="polite">Steg {nr}/{steg.length}</span>
      </div>
      <div className="itgk-kjor-steg">
        <p aria-live="polite">{na ? forklar(na) : "Programmet har ikke startet."}</p>
        <div className="itgk-minnefigur" style={{ minHeight: `${variabler * 2.2}rem` }}>
          {na?.minne.map(rad => <MinneRad key={rad.navn} navn={rad.navn}><VerdiTekst verdi={rad.verdi} /></MinneRad>)}
        </div>
      </div>
    </section>
  );
}
