import { useId, useState } from "react";
import { lesUttrykk, minneFra, PythonFeil, regnUt, type Feil, type Steg, type Utregning as Resultat } from "./python";
import { FeilTekst, VerdiTekst } from "./verdier";

// Utregning av et uttrykk, én operasjon per linje. Delen som regnes ut på linjen, er understreket. Grunnen står til høyre.

function StegRad({ steg }: { steg: Steg }) {
  return (
    <li>
      <code className="itgk-uttrykk">
        {steg.bits.map((bit, i) => (
          <span key={i} className={[bit.aktiv && (steg.feil ? "is-markert is-feil" : "is-markert"), bit.type && (bit.type === "str" ? "is-tekst" : bit.type === "bool" ? "is-bool" : ["int", "float"].includes(bit.type) && "is-tall")].filter(Boolean).join(" ") || undefined}>{bit.tekst}</span>
        ))}
      </code>
      <span className="itgk-grunn">{steg.feil ? steg.feil.forklaring : steg.grunn}</span>
    </li>
  );
}

function Stige({ resultat }: { resultat: Resultat }) {
  return (
    <ol className="itgk-utregning">
      {resultat.steg.map((steg, i) => <StegRad key={i} steg={steg} />)}
      <li className="itgk-utregning-svar">
        {resultat.svar ? <VerdiTekst verdi={resultat.svar} /> : <FeilTekst feil={resultat.feil as Feil} />}
        <span className="itgk-grunn">{resultat.svar ? "Svaret." : "Python stopper her."}</span>
      </li>
    </ol>
  );
}

/** Hele utregningen, klar til å leses. `med` gir variablene verdier, for eksempel «x = 5; y = 2». */
export function Utregning({ uttrykk, med }: { uttrykk: string; med?: string }) {
  return <Stige resultat={regnUt(uttrykk, minneFra(med))} />;
}

/** Leseren skriver sitt eget uttrykk og får hele utregningen. */
export function EgetUttrykk({ start }: { start: string }) {
  const [uttrykk, setUttrykk] = useState(start);
  const id = useId();
  let resultat: Resultat | undefined;
  let feil: Feil | undefined;
  try {
    lesUttrykk(uttrykk, true);
    resultat = regnUt(uttrykk);
  } catch (e) {
    if (!(e instanceof PythonFeil)) throw e;
    feil = e.feil;
  }
  return (
    <div className="itgk-eget">
      <label htmlFor={id}>Uttrykk</label>
      <input id={id} type="text" value={uttrykk} maxLength={60} spellCheck={false} autoCapitalize="off" autoCorrect="off" onChange={e => setUttrykk(e.target.value)} />
      <div aria-live="polite">
        {resultat && <Stige resultat={resultat} />}
        {feil && <p><FeilTekst feil={feil} /> {feil.forklaring}</p>}
      </div>
    </div>
  );
}
